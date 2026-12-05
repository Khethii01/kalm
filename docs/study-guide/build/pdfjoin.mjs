/**
 * Puts a one-page cover PDF in front of a body PDF, without rewriting the body.
 *
 * Both inputs are Chrome (Skia) PDFs, which use a classic cross-reference
 * table and no object streams. The cover's objects are renumbered and
 * appended to the body as a PDF incremental update, together with new
 * versions of the body's page-tree root (cover inserted first) and catalog
 * (page labels added so the viewer shows "Cover", then 1, 2, 3 ... matching
 * the printed page numbers). Everything in the body, including its fonts,
 * bookmarks and links, is left untouched, so the file does not grow beyond
 * the size of the cover.
 */
import fs from "node:fs";

function parse(buf) {
  const s = buf.toString("latin1");
  const sx = s.lastIndexOf("startxref");
  const xrefAt = Number(/startxref\s+(\d+)/.exec(s.slice(sx))[1]);
  const trailerAt = s.indexOf("trailer", xrefAt);
  const table = s.slice(xrefAt, trailerAt);
  const offsets = new Map();
  const lines = table.split(/\r?\n/).slice(1);
  let id = 0;
  let left = 0;
  for (const line of lines) {
    const t = line.trim();
    if (!t) continue;
    if (left === 0) {
      const [start, count] = t.split(/\s+/).map(Number);
      id = start;
      left = count;
      continue;
    }
    const [off, , kind] = t.split(/\s+/);
    if (kind === "n") offsets.set(id, Number(off));
    id++;
    left--;
  }
  const trailer = s.slice(trailerAt, sx);
  const num = (k) => Number(new RegExp(`/${k}\\s+(\\d+)`).exec(trailer)?.[1]);
  const sorted = [...offsets.entries()].sort((a, b) => a[1] - b[1]);
  const objects = new Map();
  sorted.forEach(([oid, off], i) => {
    const end = i + 1 < sorted.length ? sorted[i + 1][1] : xrefAt;
    const text = s.slice(off, end);
    objects.set(oid, text.slice(0, text.lastIndexOf("endobj") + "endobj".length));
  });
  return { s, xrefAt, size: num("Size"), root: num("Root"), info: num("Info"), objects };
}

/** Split an object into its dictionary part (safe to edit) and any binary stream. */
function splitStream(obj) {
  const m = /stream\r?\n/.exec(obj);
  if (!m || obj.lastIndexOf(">>", m.index) === -1) return [obj, ""];
  return [obj.slice(0, m.index), obj.slice(m.index)];
}

const body = (obj) => obj.replace(/^\d+\s+0\s+obj\s*/, "").replace(/\s*endobj\s*$/, "");
const ref = (o) => new RegExp(`/${o}\\s+(\\d+)\\s+0\\s+R`);

export function joinCover(coverFile, bodyFile, outFile, { coverLabel = "Cover" } = {}) {
  const cover = parse(fs.readFileSync(coverFile));
  const main = parse(fs.readFileSync(bodyFile));

  const coverCatalog = cover.objects.get(cover.root);
  const coverPagesId = Number(ref("Pages").exec(coverCatalog)[1]);
  const coverPages = cover.objects.get(coverPagesId);
  const coverPageId = Number(/\/Kids\s*\[\s*(\d+)\s+0\s+R/.exec(coverPages)[1]);

  const mainCatalog = main.objects.get(main.root);
  const mainPagesId = Number(ref("Pages").exec(mainCatalog)[1]);
  const mainPages = main.objects.get(mainPagesId);

  // Renumber every cover object except its catalog, page-tree root and info.
  const skip = new Set([cover.root, coverPagesId, cover.info]);
  const shift = main.size;
  const renum = (id) => id + shift;
  const appended = [];
  for (const [id, obj] of cover.objects) {
    if (skip.has(id)) continue;
    let [dict, stream] = splitStream(obj);
    dict = dict.replace(/^(\d+)(\s+0\s+obj)/, (_, n, rest) => `${renum(Number(n))}${rest}`);
    dict = dict.replace(/(\d+)(\s+0\s+R)/g, (_, n, rest) => `${renum(Number(n))}${rest}`);
    if (id === coverPageId) dict = dict.replace(/\/Parent\s+\d+\s+0\s+R/, `/Parent ${mainPagesId} 0 R`);
    appended.push([renum(id), dict + stream]);
  }

  // New version of the body's page-tree root with the cover first.
  let pages = body(mainPages);
  pages = pages.replace(/\/Kids\s*\[/, `/Kids [${renum(coverPageId)} 0 R `);
  pages = pages.replace(/\/Count\s+(\d+)/, (_, n) => `/Count ${Number(n) + 1}`);
  appended.push([mainPagesId, `${mainPagesId} 0 obj\n${pages}\nendobj`]);

  // New version of the catalog with page labels.
  let cat = body(mainCatalog).replace(/\/PageLabels\s*<<[\s\S]*?>>\s*>>/, "");
  const labels = `/PageLabels << /Nums [0 << /P (${coverLabel}) >> 1 << /S /D /St 1 >>] >>`;
  cat = cat.replace(/>>\s*$/, `\n${labels}>>`);
  appended.push([main.root, `${main.root} 0 obj\n${cat}\nendobj`]);

  // Incremental update: append objects, a cross-reference section and a trailer.
  const base = Buffer.from(main.s, "latin1");
  const chunks = [base, Buffer.from("\n", "latin1")];
  let pos = base.length + 1;
  const xref = [];
  for (const [id, text] of appended.sort((a, b) => a[0] - b[0])) {
    xref.push([id, pos]);
    const b = Buffer.from(`${text}\n`, "latin1");
    chunks.push(b);
    pos += b.length;
  }
  const newSize = Math.max(main.size, ...appended.map(([id]) => id + 1));
  let x = "xref\n";
  // One subsection per contiguous run of ids.
  for (let i = 0; i < xref.length; ) {
    let j = i;
    while (j + 1 < xref.length && xref[j + 1][0] === xref[j][0] + 1) j++;
    x += `${xref[i][0]} ${j - i + 1}\n`;
    for (let k = i; k <= j; k++) x += `${String(xref[k][1]).padStart(10, "0")} 00000 n \n`;
    i = j + 1;
  }
  x += `trailer\n<</Size ${newSize}\n/Root ${main.root} 0 R\n/Info ${main.info} 0 R\n/Prev ${main.xrefAt}>>\nstartxref\n${pos}\n%%EOF\n`;
  chunks.push(Buffer.from(x, "latin1"));
  fs.writeFileSync(outFile, Buffer.concat(chunks));
}
