#!/usr/bin/env node
/**
 * Builds the KALM Study Guide into screen HTML and print-quality PDF.
 *
 *   node build/build.mjs                 # every volume that has content, plus the complete edition
 *   node build/build.mjs --volume=1      # one volume
 *   node build/build.mjs --complete      # complete edition only
 *   node build/build.mjs --html          # HTML only (fast, for proofreading)
 *
 * PDF pipeline
 *   1. Render the volume's HTML (contents pages, front matter, parts, chapters, back matter).
 *   2. Print a draft PDF with headless Chrome and read each page's text.
 *   3. Hidden markers placed at every part, chapter and section tell us the
 *      page each one landed on; the contents pages are re-rendered with those
 *      page numbers and printed again (the page count does not change).
 *   4. Chrome builds PDF bookmarks from the heading hierarchy. The cover is
 *      printed separately (full bleed, no running header) and joined in front
 *      as an incremental update (build/pdfjoin.mjs), so the body is untouched.
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { escapeHtml, inline, markerHtml, parseFrontMatter, renderBlocks, slug } from "./markdown.mjs";
import { launchChrome } from "./chrome.mjs";
import { joinCover } from "./pdfjoin.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT = path.join(ROOT, "content");
const DIST = path.join(ROOT, "dist");
const HTML_DIR = path.join(DIST, "html");
const TMP = path.join(DIST, ".tmp");

const args = process.argv.slice(2);
const HTML_ONLY = args.includes("--html");
const ONLY_COMPLETE = args.includes("--complete");
const ONE_VOLUME = args.find((a) => a.startsWith("--volume="))?.split("=")[1];

const book = JSON.parse(fs.readFileSync(path.join(CONTENT, "book.json"), "utf8"));
const references = JSON.parse(fs.readFileSync(path.join(CONTENT, "references.json"), "utf8"));
// The glossary is split into one file per part (content/glossary/*.json) and merged here.
const glossary = (() => {
  const dir = path.join(CONTENT, "glossary");
  const merged = new Map();
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json")).sort()) {
    for (const e of JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"))) {
      if (merged.has(e.term.toLowerCase())) {
        console.warn(`Duplicate glossary term "${e.term}" in ${f}`);
        continue;
      }
      merged.set(e.term.toLowerCase(), e);
    }
  }
  return [...merged.values()];
})();
const warnings = [];

/* ------------------------------------------------------------- chapters */

let markerSeq = 0;
const markerKeys = new Map(); // token -> key
function newMarker(key) {
  const token = `KSGM${String(++markerSeq).padStart(5, "0")}X`;
  markerKeys.set(token, key);
  return token;
}

/** Load and render every chapter once; chapter numbers are global across the book. */
function loadChapters() {
  const chapters = [];
  let n = 0;
  for (const part of book.parts) {
    for (const file of part.chapters) {
      n++;
      const full = path.join(CONTENT, file);
      if (!fs.existsSync(full)) continue; // not yet written: never rendered as a placeholder
      const { meta, body } = parseFrontMatter(fs.readFileSync(full, "utf8"));
      const ctx = {
        chapter: n,
        file,
        references,
        warnings,
        cited: new Set(),
        figuresDir: path.join(ROOT, "figures"),
        counters: { section: 0, subsection: 0, table: 0, figure: 0 },
        toc: [],
        marker: newMarker,
      };
      const html = renderBlocks(body.split("\n"), ctx);
      chapters.push({
        num: n,
        part: part.id,
        title: meta.title || file,
        short: meta.short || meta.title || file,
        file,
        html,
        sections: ctx.toc,
        cited: ctx.cited,
        marker: newMarker(`ch:${n}`),
        words: body.split(/\s+/).length,
      });
    }
  }
  return chapters;
}

function renderMd(file, extraCtx = {}) {
  const full = path.join(CONTENT, file);
  const { meta, body } = parseFrontMatter(fs.readFileSync(full, "utf8"));
  const ctx = {
    chapter: 0,
    file,
    references,
    warnings,
    cited: new Set(),
    figuresDir: path.join(ROOT, "figures"),
    counters: { section: 0, subsection: 0, table: 0, figure: 0 },
    toc: [],
    marker: () => null,
    ...extraCtx,
  };
  return { meta, html: renderBlocks(body.split("\n"), ctx), cited: ctx.cited };
}

/* ------------------------------------------------------------ volumes */

function volumeContent(vol, chapters) {
  const parts = book.parts
    .filter((p) => vol.parts.includes(p.id))
    .map((p) => ({ ...p, chapters: chapters.filter((c) => c.part === p.id) }))
    .filter((p) => p.chapters.length);
  return parts;
}

/* ----------------------------------------------------------------- HTML */

function page(title, bodyHtml, { cover = false } = {}) {
  return `<!doctype html>
<html lang="en-ZA">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(title)}</title>
<link rel="stylesheet" href="../../styles/fonts.css" />
<link rel="stylesheet" href="../../styles/book.css" />
</head>
<body class="${cover ? "is-cover" : "is-book"}">
${bodyHtml}
</body>
</html>`;
}

function coverHtml(edition) {
  return `<section class="cover">
  <div class="cover__top">
    <img class="cover__logo" src="../../assets/kalm-logo.png" alt="KALM Group" />
    <span class="cover__kind">Internal study manual</span>
  </div>
  <div class="cover__main">
    <p class="cover__series">${escapeHtml(edition.label)}</p>
    <h1 class="cover__title">${escapeHtml(book.coverTitle)}</h1>
    <p class="cover__subtitle">${escapeHtml(book.subtitle)}</p>
    ${edition.volumeTitle ? `<p class="cover__volume">${escapeHtml(edition.volumeTitle)}</p>` : ""}
  </div>
  <div class="cover__foot">
    <span>${escapeHtml(book.publisher)}</span>
    <span>${escapeHtml(book.edition)} · ${escapeHtml(book.date)}</span>
  </div>
</section>`;
}

function copyrightHtml(edition) {
  const html = renderMd(book.copyright).html;
  return `<section class="frontpage copyright">
  <p class="copyright__title">${escapeHtml(book.title)}</p>
  <p class="copyright__edition">${escapeHtml(edition.label)}${edition.volumeTitle ? `: ${escapeHtml(edition.volumeTitle)}` : ""}</p>
  ${html}
</section>`;
}

function tocHtml(parts, pages, edition, backMatter) {
  const pg = (marker) => `<span class="toc__page">${pages?.get(marker) ?? ""}</span>`;
  const rows = [];
  for (const f of edition.front) {
    rows.push(`<li class="toc__front"><a href="#${f.id}">${escapeHtml(f.title)}</a>${pg(f.marker)}</li>`);
  }
  for (const p of parts) {
    rows.push(
      `<li class="toc__part"><a href="#part-${p.id}"><span class="toc__partnum">Part ${p.id}</span> ${escapeHtml(p.title)}</a>${pg(p.marker)}</li>`
    );
    for (const c of p.chapters) {
      rows.push(
        `<li class="toc__chapter"><a href="#ch-${c.num}"><span class="toc__num">${c.num}</span>${escapeHtml(c.title)}</a>${pg(c.marker)}</li>`
      );
      for (const s of c.sections) {
        rows.push(
          `<li class="toc__section"><a href="#${s.id}"><span class="toc__num">${s.num}</span>${escapeHtml(s.title)}</a>${pg(s.marker)}</li>`
        );
      }
    }
  }
  for (const b of backMatter) {
    rows.push(`<li class="toc__front"><a href="#${b.id}">${escapeHtml(b.title)}</a>${pg(b.marker)}</li>`);
  }
  return `<section class="frontpage toc" id="contents">
  <h1 class="front__title">Contents</h1>
  <ol class="toc__list">${rows.join("\n")}</ol>
</section>`;
}

function partHtml(p) {
  const intro = p.intro && fs.existsSync(path.join(CONTENT, p.intro)) ? renderMd(p.intro).html : "";
  const list = p.chapters
    .map((c) => `<li><span class="part__chnum">${c.num}</span><a href="#ch-${c.num}">${escapeHtml(c.title)}</a></li>`)
    .join("");
  return `<section class="part" id="part-${p.id}">
  <p class="part__label">Part ${p.id}${markerHtml(p.marker)}</p>
  <h1 class="part__title">${escapeHtml(p.title)}</h1>
  <div class="part__intro">${intro}</div>
  <ol class="part__chapters">${list}</ol>
</section>`;
}

function chapterHtml(c, partTitle) {
  return `<section class="chapter" id="ch-${c.num}">
  <header class="chapter__opener">
    <p class="chapter__part">Part ${escapeHtml(c.part)} · ${escapeHtml(partTitle)}</p>
    <p class="chapter__num">Chapter ${c.num}${markerHtml(c.marker)}</p>
    <h2 class="chapter__title">${escapeHtml(c.title)}</h2>
  </header>
  <div class="chapter__body">
${c.html}
  </div>
</section>`;
}

function glossaryHtml(marker) {
  const entries = [...glossary].sort((a, b) => a.term.localeCompare(b.term, "en", { sensitivity: "base" }));
  const byLetter = new Map();
  for (const e of entries) {
    const L = e.term[0].toUpperCase().replace(/[^A-Z]/, "#");
    if (!byLetter.has(L)) byLetter.set(L, []);
    byLetter.get(L).push(e);
  }
  const ctx = { references, warnings, cited: new Set(), file: "glossary.json" };
  const groups = [...byLetter]
    .map(
      ([L, list]) => `<div class="gloss__group"><h2 class="gloss__letter">${L}</h2>${list
        .map(
          (e) => `<div class="gloss__entry" id="g-${slug(e.term)}">
  <p class="gloss__term">${escapeHtml(e.term)}${e.abbr ? ` <span class="gloss__abbr">(${escapeHtml(e.abbr)})</span>` : ""}</p>
  <p class="gloss__def">${inline(e.definition, ctx)}</p>
  ${e.plain ? `<p class="gloss__plain"><span>In plain English:</span> ${inline(e.plain, ctx)}</p>` : ""}
  ${e.example ? `<p class="gloss__ex"><span>Example:</span> ${inline(e.example, ctx)}</p>` : ""}
  ${e.related?.length ? `<p class="gloss__rel"><span>Related:</span> ${e.related.map((r) => escapeHtml(r)).join(", ")}</p>` : ""}
</div>`
        )
        .join("")}</div>`
    )
    .join("");
  return `<section class="backmatter glossary" id="glossary">
  <h1 class="front__title">Glossary${markerHtml(marker)}</h1>
  <p class="front__lead">Terms used in this guide, with a formal definition, a plain-English explanation, a practical example and related terms. Abbreviations are listed separately after the glossary.</p>
  <div class="gloss">${groups}</div>
</section>`;
}

function abbreviationsHtml(marker) {
  const list = glossary
    .filter((e) => e.abbr)
    .map((e) => ({ abbr: e.abbr, term: e.term }))
    .concat(book.extraAbbreviations || [])
    .sort((a, b) => a.abbr.localeCompare(b.abbr));
  const seen = new Set();
  const rows = list
    .filter((x) => (seen.has(x.abbr) ? false : seen.add(x.abbr)))
    .map((x) => `<tr><th>${escapeHtml(x.abbr)}</th><td>${escapeHtml(x.term)}</td></tr>`)
    .join("");
  return `<section class="backmatter abbreviations" id="abbreviations">
  <h1 class="front__title">Abbreviations${markerHtml(marker)}</h1>
  <div class="tbl tbl--abbr"><table><tbody>${rows}</tbody></table></div>
</section>`;
}

function referencesHtml(cited, marker) {
  const fmt = (id) => {
    const r = references[id];
    const url = r.url ? ` <a href="${escapeHtml(r.url)}">${escapeHtml(r.url)}</a>` : "";
    const acc = r.accessed ? ` Accessed ${escapeHtml(r.accessed)}.` : "";
    return `<li id="ref-${escapeHtml(id)}"><span class="ref__short">${escapeHtml(r.short)}</span> ${inline(r.full, {
      references,
      warnings,
      cited: new Set(),
    })}${url}${acc}</li>`;
  };
  const citedIds = [...cited].sort((a, b) => references[a].full.localeCompare(references[b].full));
  const further = Object.keys(references)
    .filter((id) => references[id].further && !cited.has(id))
    .sort((a, b) => references[a].full.localeCompare(references[b].full));
  return `<section class="backmatter references" id="references">
  <h1 class="front__title">References and further reading${markerHtml(marker)}</h1>
  <p class="front__lead">Sources cited in this volume, in author–date form. Time-sensitive figures carry the publication date of their source; check for newer editions before relying on them commercially.</p>
  <h2 class="refs__head">References</h2>
  <ol class="refs">${citedIds.map(fmt).join("")}</ol>
  ${further.length ? `<h2 class="refs__head">Further reading</h2><ol class="refs">${further.map(fmt).join("")}</ol>` : ""}
</section>`;
}

/* ---------------------------------------------------------------- build */

function buildEdition(edition, chapters, pages) {
  const parts = volumeContent(edition, chapters);
  // Markers must be identical in both passes, so keep them on the edition.
  edition.partMarkers = edition.partMarkers || {};
  for (const p of parts) p.marker = edition.partMarkers[p.id] ||= newMarker(`part:${p.id}`);

  // Front matter (each edition gets its own preface pages).
  edition.front =
    edition.front ||
    book.front.map((f) => {
      const { meta } = parseFrontMatter(fs.readFileSync(path.join(CONTENT, f), "utf8"));
      return { file: f, title: meta.title, id: slug(meta.title), marker: newMarker(`front:${f}`) };
    });
  edition.back = edition.back || [
    { id: "glossary", title: "Glossary", marker: newMarker("back:glossary") },
    { id: "abbreviations", title: "Abbreviations", marker: newMarker("back:abbreviations") },
    { id: "references", title: "References and further reading", marker: newMarker("back:references") },
  ];

  const cited = new Set();
  parts.forEach((p) => p.chapters.forEach((c) => c.cited.forEach((id) => cited.add(id))));

  const front = edition.front
    .map((f) => {
      const r = renderMd(f.file);
      r.cited.forEach((id) => cited.add(id));
      return `<section class="frontpage" id="${f.id}"><h1 class="front__title">${escapeHtml(f.title)}${markerHtml(f.marker)}</h1>${r.html}</section>`;
    })
    .join("\n");

  const body = [
    copyrightHtml(edition),
    tocHtml(parts, pages, edition, edition.back),
    front,
    ...parts.flatMap((p) => [partHtml(p), ...p.chapters.map((c) => chapterHtml(c, p.title))]),
    glossaryHtml(edition.back[0].marker),
    abbreviationsHtml(edition.back[1].marker),
    referencesHtml(cited, edition.back[2].marker),
  ].join("\n");

  return { parts, html: page(`${book.shortTitle} · ${edition.label}`, body) };
}

function headerTemplate(edition) {
  return `<div style="width:100%;padding:0 20mm;font-family:Helvetica,Arial,sans-serif;font-size:6.5pt;letter-spacing:.08em;text-transform:uppercase;color:#8998a7;display:flex;justify-content:space-between;">
<span>${escapeHtml(book.shortTitle)}</span><span>${escapeHtml(edition.label)}</span></div>`;
}

function footerTemplate() {
  return `<div style="width:100%;padding:0 20mm;font-family:Helvetica,Arial,sans-serif;font-size:7pt;color:#8998a7;display:flex;justify-content:space-between;">
<span>${escapeHtml(book.footer)}</span><span class="pageNumber" style="color:#1f2a33;font-weight:600"></span></div>`;
}

function readPages(pdf) {
  const json = execFileSync("swift", [path.join(ROOT, "build/pdftext.swift"), pdf], { maxBuffer: 1 << 28 });
  return JSON.parse(json.toString("utf8"));
}

function locateMarkers(pageTexts) {
  const found = new Map(); // token -> 1-based page number
  pageTexts.forEach((text, i) => {
    for (const m of text.matchAll(/KSGM\d{5}X/g)) if (!found.has(m[0])) found.set(m[0], i + 1);
  });
  return found;
}

async function main() {
  fs.mkdirSync(HTML_DIR, { recursive: true });
  fs.mkdirSync(TMP, { recursive: true });
  const chapters = loadChapters();
  const available = new Set(chapters.map((c) => c.part));

  const editions = [];
  for (const v of book.volumes) {
    if (ONE_VOLUME && ONE_VOLUME !== String(v.n)) continue;
    if (ONLY_COMPLETE) continue;
    if (!v.parts.some((p) => available.has(p))) continue;
    editions.push({
      key: `volume-${v.n}`,
      label: `Volume ${v.roman}`,
      volumeTitle: v.title,
      parts: v.parts,
      pdfName: `KALM-Study-Guide-Volume-${v.roman}.pdf`,
    });
  }
  if (!ONE_VOLUME) {
    editions.push({
      key: "complete",
      label: "Complete edition",
      volumeTitle: "",
      parts: book.parts.map((p) => p.id),
      pdfName: "KALM-Study-Guide-Complete-Edition.pdf",
    });
  }

  const words = chapters.reduce((s, c) => s + c.words, 0);
  console.log(`${chapters.length} chapters (${words.toLocaleString("en-ZA")} words); building ${editions.map((e) => e.label).join(", ")}`);

  let chrome = null;
  if (!HTML_ONLY) chrome = await launchChrome();
  try {
    for (const ed of editions) {
      let { parts, html } = buildEdition(ed, chapters, null);
      const htmlFile = path.join(HTML_DIR, `${ed.key}.html`);
      fs.writeFileSync(htmlFile, html);
      if (HTML_ONLY) {
        console.log(`  ${ed.label}: ${path.relative(ROOT, htmlFile)}`);
        continue;
      }
      const opts = { headerTemplate: headerTemplate(ed), footerTemplate: footerTemplate() };

      // Pass 1: draft, to find where everything landed.
      const draft = path.join(TMP, `${ed.key}.draft.pdf`);
      await chrome.printToPdf(htmlFile, draft, opts);
      const pages1 = locateMarkers(readPages(draft));

      // Pass 2: contents with page numbers. Chrome builds the PDF bookmarks
      // from the heading hierarchy (part h1 > chapter h2 > section h3).
      ({ parts, html } = buildEdition(ed, chapters, pages1));
      fs.writeFileSync(htmlFile, html);
      const bodyPdf = path.join(TMP, `${ed.key}.body.pdf`);
      await chrome.printToPdf(htmlFile, bodyPdf, opts);
      const pageTexts = readPages(bodyPdf);
      const pages2 = locateMarkers(pageTexts);
      const moved = [...pages1].filter(([k, v]) => pages2.get(k) !== v).length;
      if (moved) warnings.push(`${ed.label}: ${moved} headings moved between passes; contents may be off by a page.`);
      const missing = [...markerKeys.keys()].filter((k) => html.includes(k) && !pages2.has(k));
      if (missing.length) warnings.push(`${ed.label}: ${missing.length} markers not found in PDF text.`);
      // Cover: printed on its own (full bleed, no running header), then put in front.
      const coverFile = path.join(HTML_DIR, `${ed.key}.cover.html`);
      fs.writeFileSync(coverFile, page(`${book.shortTitle} · cover`, coverHtml(ed), { cover: true }));
      const coverPdf = path.join(TMP, `${ed.key}.cover.pdf`);
      await chrome.printToPdf(coverFile, coverPdf, { outline: false });
      const out = path.join(DIST, ed.pdfName);
      joinCover(coverPdf, bodyPdf, out);
      const mb = (fs.statSync(out).size / 1048576).toFixed(1);
      console.log(`  ${ed.label}: ${path.relative(ROOT, out)} (cover + ${pageTexts.length} pages, ${mb} MB)`);
    }
  } finally {
    await chrome?.close();
    if (!args.includes("--keep")) fs.rmSync(TMP, { recursive: true, force: true });
  }

  if (warnings.length) {
    console.log(`\n${warnings.length} warning(s):`);
    for (const w of [...new Set(warnings)]) console.log(`  - ${w}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
