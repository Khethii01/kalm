/**
 * A small, dependency-free Markdown dialect for the KALM Study Guide.
 *
 * Block syntax
 *   ## Heading                 numbered section   (7.1)
 *   ### Heading                numbered subsection (7.1.1)
 *   #### Heading               unnumbered minor heading
 *   ##### Label                small label heading (e.g. Annotations)
 *   paragraphs, - / * bullets, 1. numbered lists (nesting by 2+ spaces)
 *   | a | b |  pipe tables; an optional "Table: caption" line directly above
 *   > quote
 *   ---                        horizontal rule
 *   ![[figure-file|Caption]]   inline SVG from figures/, numbered Figure 7.1
 *   :::type Optional title     callout box, closed by a line containing only :::
 *                              (boxes may nest; see BOX_TYPES below)
 *
 * Inline syntax
 *   **bold**  *italic*  `code`  [text](url)
 *   [@refId]  or  [@refId, p. 12]   Harvard-style citation from references.json
 *   ^^text^^  superscript      ,,text,,  subscript
 */
import fs from "node:fs";
import path from "node:path";

export const BOX_TYPES = {
  objectives: { label: "Learning objectives" },
  definition: { label: "Definition" },
  keyterms: { label: "Key terminology" },
  example: { label: "Worked example", numbered: true },
  formula: { label: "Formula" },
  assumption: { label: "Illustrative assumptions" },
  risk: { label: "Commercial risk" },
  redflag: { label: "Red flag" },
  mistake: { label: "Common mistake" },
  kalm: { label: "Application to KALM" },
  practice: { label: "In practice" },
  context: { label: "South African context" },
  note: { label: "Note" },
  sample: { label: "Educational sample document", numbered: true },
  dialogue: { label: "Conversation" },
  summary: { label: "Chapter summary" },
  questions: { label: "Revision questions" },
  answers: { label: "Answers to revision questions" },
};

export function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function slug(s) {
  return String(s)
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}

/* --------------------------------------------------------------- inline */

export function inline(text, ctx) {
  const stash = [];
  const keep = (html) => `\u0000${stash.push(html) - 1}\u0000`;

  let s = String(text);
  // Code spans first, so nothing inside them is interpreted.
  s = s.replace(/`([^`]+)`/g, (_, c) => keep(`<code>${escapeHtml(c)}</code>`));
  // Citations.
  s = s.replace(/\[@([a-z0-9_-]+)(?:,\s*([^\]]+))?\]/gi, (_, id, loc) => keep(cite(id, loc, ctx)));
  // Links.
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) =>
    keep(`<a href="${escapeHtml(u)}">${inline(t, ctx)}</a>`)
  );

  s = escapeHtml(s);
  s = s.replace(/\*\*(?=\S)([\s\S]*?\S)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/(^|[^*\w])\*(?=\S)([^*]*?\S)\*(?!\w)/g, "$1<em>$2</em>");
  s = s.replace(/\^\^(.+?)\^\^/g, "<sup>$1</sup>");
  s = s.replace(/,,(.+?),,/g, "<sub>$1</sub>");
  // Typographic niceties.
  s = s.replace(/(\d) x (\d)/g, "$1 × $2");
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => stash[Number(i)]);
}

function cite(id, loc, ctx) {
  const ref = ctx.references?.[id];
  if (!ref) {
    ctx.warnings?.push(`Unknown reference [@${id}] in ${ctx.file}`);
    return `<span class="cite cite--missing">[${escapeHtml(id)}?]</span>`;
  }
  ctx.cited?.add(id);
  const where = loc ? `, ${escapeHtml(loc)}` : "";
  return `<a class="cite" href="#ref-${escapeHtml(id)}">(${escapeHtml(ref.short)}${where})</a>`;
}

/* ---------------------------------------------------------------- blocks */

const RE = {
  heading: /^(#{2,5})\s+(.+?)\s*(?:\{#([a-z0-9-]+)\})?\s*$/,
  boxOpen: /^:::([a-z]+)\s*(.*)$/,
  boxClose: /^:::\s*$/,
  figure: /^!\[\[([^|\]]+)(?:\|([^\]]*))?\]\]\s*$/,
  tableCaption: /^Table:\s*(.+)$/,
  tableRow: /^\s*\|.*\|\s*$/,
  tableSep: /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/,
  list: /^(\s*)([-*]|\d+[.)])\s+(.*)$/,
  quote: /^>\s?(.*)$/,
  hr: /^-{3,}\s*$/,
};

function isBlockStart(line) {
  return (
    RE.heading.test(line) ||
    RE.boxOpen.test(line) ||
    RE.boxClose.test(line) ||
    RE.figure.test(line) ||
    RE.tableCaption.test(line) ||
    RE.tableRow.test(line) ||
    RE.list.test(line) ||
    RE.quote.test(line) ||
    RE.hr.test(line)
  );
}

export function renderBlocks(lines, ctx) {
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i++;
      continue;
    }

    // Headings
    let m = RE.heading.exec(line);
    if (m) {
      out.push(heading(m[1].length, m[2], m[3], ctx));
      i++;
      continue;
    }

    // Callout boxes (nestable)
    m = RE.boxOpen.exec(line);
    if (m) {
      let depth = 1;
      let j = i + 1;
      for (; j < lines.length; j++) {
        if (RE.boxOpen.test(lines[j])) depth++;
        else if (RE.boxClose.test(lines[j]) && --depth === 0) break;
      }
      if (depth !== 0) ctx.warnings?.push(`Unclosed :::${m[1]} in ${ctx.file}`);
      out.push(box(m[1], m[2].trim(), lines.slice(i + 1, j), ctx));
      i = j + 1;
      continue;
    }

    // Figures
    m = RE.figure.exec(line);
    if (m) {
      out.push(figure(m[1].trim(), (m[2] || "").trim(), ctx));
      i++;
      continue;
    }

    // Tables (with optional caption line)
    let caption = null;
    m = RE.tableCaption.exec(line);
    if (m) {
      // The caption may be separated from its table by blank lines.
      let k = i + 1;
      while (k < lines.length && !lines[k].trim()) k++;
      if (RE.tableRow.test(lines[k] || "")) {
        caption = m[1];
        i = k;
      }
    }
    if (RE.tableRow.test(lines[i] || "") && RE.tableSep.test(lines[i + 1] || "")) {
      const rows = [];
      while (i < lines.length && RE.tableRow.test(lines[i])) rows.push(lines[i++]);
      out.push(table(rows, caption, ctx));
      continue;
    }

    // Lists
    if (RE.list.test(line)) {
      const block = [];
      while (i < lines.length && (RE.list.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && block.length))) {
        block.push(lines[i++]);
        // allow one blank line inside a list if the next line continues it
        if (!lines[i]?.trim() && RE.list.test(lines[i + 1] || "")) i++;
      }
      out.push(list(block, ctx));
      continue;
    }

    // Quotes
    if (RE.quote.test(line)) {
      const q = [];
      while (i < lines.length && RE.quote.test(lines[i])) q.push(RE.quote.exec(lines[i++])[1]);
      out.push(`<blockquote>${renderBlocks(q, ctx)}</blockquote>`);
      continue;
    }

    if (RE.hr.test(line)) {
      out.push("<hr />");
      i++;
      continue;
    }

    // Paragraph
    const para = [];
    while (i < lines.length && lines[i].trim() && !(para.length && isBlockStart(lines[i]))) {
      para.push(lines[i++].trim());
      if (isBlockStart(lines[i] || "")) break;
    }
    // Consecutive "**Label:** value" lines (as in sample documents) keep their line breaks.
    const fieldLines = para.length > 1 && para.every((l) => /^\*\*[^*]+\*\*/.test(l.trim()));
    out.push(
      fieldLines
        ? `<p>${para.map((l) => inline(l.trim(), ctx)).join("<br>")}</p>`
        : `<p>${inline(para.join(" "), ctx)}</p>`
    );
  }
  return out.join("\n");
}

function heading(level, raw, explicitId, ctx) {
  const text = inline(raw, ctx);
  if (level === 2) {
    ctx.counters.section++;
    ctx.counters.subsection = 0;
    const num = `${ctx.chapter}.${ctx.counters.section}`;
    const id = explicitId || `s${num.replace(/\./g, "-")}`;
    const marker = ctx.marker(`sec:${num}`);
    ctx.toc.push({ level: 2, num, title: raw.replace(/\*\*|\*/g, ""), id, marker });
    return `<h3 id="${id}" class="sec"><span class="num">${num}</span> ${text}${markerHtml(marker)}</h3>`;
  }
  if (level === 3) {
    ctx.counters.subsection++;
    const num = `${ctx.chapter}.${ctx.counters.section}.${ctx.counters.subsection}`;
    return `<h4 id="s${num.replace(/\./g, "-")}" class="subsec"><span class="num">${num}</span> ${text}</h4>`;
  }
  if (level === 5) return `<p class="label-heading">${text}</p>`;
  return `<h5>${text}</h5>`;
}

export function markerHtml(marker) {
  return marker ? `<span class="pdf-marker" aria-hidden="true">${marker}</span>` : "";
}

function box(type, title, lines, ctx) {
  const def = BOX_TYPES[type];
  if (!def) ctx.warnings?.push(`Unknown box type :::${type} in ${ctx.file}`);
  let label = def?.label || type;
  if (def?.numbered) {
    ctx.counters[type] = (ctx.counters[type] || 0) + 1;
    label += ` ${ctx.chapter}.${ctx.counters[type]}`;
  }
  const inner = type === "dialogue" ? dialogue(lines, ctx) : renderBlocks(lines, ctx);
  const head = `<div class="box__head"><span class="box__label">${escapeHtml(label)}</span>${
    title ? `<span class="box__title">${inline(title, ctx)}</span>` : ""
  }</div>`;
  const disclaimer =
    type === "sample"
      ? `<p class="box__disclaimer">For education only. This is not a valid commercial instrument and must not be used as a transaction document. Real documents must be drafted or reviewed by qualified legal advisers.</p>`
      : "";
  return `<aside class="box box--${type}">${head}<div class="box__body">${inner}${disclaimer}</div></aside>`;
}

function dialogue(lines, ctx) {
  // Lines of the form "Speaker: words" become a conversation; other lines render normally.
  const out = [];
  let buf = [];
  const flush = () => {
    if (buf.length) out.push(renderBlocks(buf, ctx));
    buf = [];
  };
  for (const l of lines) {
    const m = /^\*\*([^*]+):\*\*\s*(.*)$/.exec(l.trim());
    if (m) {
      flush();
      out.push(
        `<div class="turn"><span class="turn__who">${inline(m[1], ctx)}</span><span class="turn__said">${inline(m[2], ctx)}</span></div>`
      );
    } else buf.push(l);
  }
  flush();
  return out.join("\n");
}

function figure(name, caption, ctx) {
  ctx.counters.figure++;
  const num = `${ctx.chapter}.${ctx.counters.figure}`;
  const file = path.join(ctx.figuresDir, name.endsWith(".svg") ? name : `${name}.svg`);
  let svg = "";
  try {
    svg = fs.readFileSync(file, "utf8").replace(/<\?xml[^>]*>\s*/, "");
  } catch {
    ctx.warnings?.push(`Missing figure ${file}`);
    svg = `<div class="fig-missing">Figure file not found: ${escapeHtml(name)}</div>`;
  }
  return `<figure class="fig"><div class="fig__art">${svg}</div><figcaption><span class="fig__num">Figure ${num}</span> ${inline(
    caption,
    ctx
  )}</figcaption></figure>`;
}

function splitRow(row) {
  return row
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split(/(?<!\\)\|/)
    .map((c) => c.trim().replace(/\\\|/g, "|"));
}

function table(rows, caption, ctx) {
  const header = splitRow(rows[0]);
  const align = splitRow(rows[1]).map((c) =>
    /^:-+:$/.test(c) ? "center" : /-+:$/.test(c) ? "right" : "left"
  );
  const body = rows.slice(2).map(splitRow);
  let cap = "";
  if (caption) {
    ctx.counters.table++;
    cap = `<caption><span class="tbl__num">Table ${ctx.chapter}.${ctx.counters.table}</span> ${inline(caption, ctx)}</caption>`;
  }
  const th = header
    .map((h, k) => `<th style="text-align:${align[k] || "left"}">${inline(h, ctx)}</th>`)
    .join("");
  const tr = body
    .map(
      (r) =>
        `<tr>${r
          .map((c, k) => `<td style="text-align:${align[k] || "left"}">${inline(c, ctx)}</td>`)
          .join("")}</tr>`
    )
    .join("\n");
  return `<div class="tbl"><table>${cap}<thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>`;
}

function list(lines, ctx) {
  // Build a tree from indentation.
  const items = [];
  for (const l of lines) {
    const m = RE.list.exec(l);
    if (m) items.push({ indent: m[1].length, ordered: /\d/.test(m[2]), text: m[3], children: [] });
    else if (items.length) items[items.length - 1].text += " " + l.trim();
  }
  const render = (arr, start) => {
    const out = [];
    let k = start;
    const base = arr[start]?.indent ?? 0;
    const ordered = arr[start]?.ordered;
    const tag = ordered ? "ol" : "ul";
    out.push(`<${tag}>`);
    while (k < arr.length && arr[k].indent >= base) {
      if (arr[k].indent > base) {
        const [html, next] = render(arr, k);
        out[out.length - 1] = out[out.length - 1].replace(/<\/li>$/, `${html}</li>`);
        k = next;
        continue;
      }
      // "- [ ] text" renders as a printable checklist item.
      const box = /^\[ \]\s+/.exec(arr[k].text);
      out.push(
        box
          ? `<li class="check"><span class="check__box" aria-hidden="true"></span>${inline(arr[k].text.slice(box[0].length), ctx)}</li>`
          : `<li>${inline(arr[k].text, ctx)}</li>`
      );
      k++;
    }
    out.push(`</${tag}>`);
    return [out.join(""), k];
  };
  return render(items, 0)[0];
}

/* ------------------------------------------------------------ front matter */

export function parseFrontMatter(src) {
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(src);
  if (!m) return { meta: {}, body: src };
  const meta = {};
  for (const line of m[1].split("\n")) {
    const kv = /^([a-zA-Z_]+):\s*(.*)$/.exec(line);
    if (kv) meta[kv[1]] = kv[2].replace(/^["']|["']$/g, "");
  }
  return { meta, body: src.slice(m[0].length) };
}
