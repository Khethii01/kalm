/**
 * Helpers for reading the Department of Mineral and Petroleum Resources (DMPR)
 * monthly fuel price files. Zero dependencies: a minimal zip reader (zlib),
 * an .xlsx reader, and a parser for the "Fuel Price Schedule" workbook.
 */
import zlib from "node:zlib";

const MONTHS = [
  "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY",
  "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER",
];

/* ------------------------------------------------------------------ zip */

export function readZip(buf) {
  let eocd = -1;
  const min = Math.max(0, buf.length - 65557);
  for (let i = buf.length - 22; i >= min; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error("Not a zip file");

  const count = buf.readUInt16LE(eocd + 10);
  let off = buf.readUInt32LE(eocd + 16);
  const files = new Map();

  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(off) !== 0x02014b50) throw new Error("Bad zip directory");
    const method = buf.readUInt16LE(off + 10);
    const csize = buf.readUInt32LE(off + 20);
    const nlen = buf.readUInt16LE(off + 28);
    const elen = buf.readUInt16LE(off + 30);
    const clen = buf.readUInt16LE(off + 32);
    const lho = buf.readUInt32LE(off + 42);
    const name = buf.toString("utf8", off + 46, off + 46 + nlen);
    files.set(name, { method, csize, lho });
    off += 46 + nlen + elen + clen;
  }

  return {
    names: [...files.keys()],
    read(name) {
      const f = files.get(name);
      if (!f) throw new Error(`Missing in zip: ${name}`);
      const nl = buf.readUInt16LE(f.lho + 26);
      const el = buf.readUInt16LE(f.lho + 28);
      const start = f.lho + 30 + nl + el;
      const data = buf.subarray(start, start + f.csize);
      return f.method === 0 ? Buffer.from(data) : zlib.inflateRawSync(data);
    },
  };
}

/* ----------------------------------------------------------------- xlsx */

function unescapeXml(s) {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

/** Returns { [sheetName]: [{ row: number, cells: { A: "...", B: "..." } }] } */
export function readXlsx(buf) {
  const zip = readZip(buf);

  const shared = [];
  if (zip.names.includes("xl/sharedStrings.xml")) {
    const x = zip.read("xl/sharedStrings.xml").toString("utf8");
    for (const si of x.match(/<si>[\s\S]*?<\/si>/g) || []) {
      const parts = [...si.matchAll(/<t(?: [^>]*)?>([\s\S]*?)<\/t>/g)].map((m) => m[1]);
      shared.push(unescapeXml(parts.join("")));
    }
  }

  const wb = zip.read("xl/workbook.xml").toString("utf8");
  const relXml = zip.read("xl/_rels/workbook.xml.rels").toString("utf8");
  const rels = {};
  for (const m of relXml.matchAll(/<Relationship\b[^>]*>/g)) {
    const id = /Id="([^"]+)"/.exec(m[0])?.[1];
    const target = /Target="([^"]+)"/.exec(m[0])?.[1];
    if (id && target) rels[id] = target;
  }

  const sheets = {};
  for (const m of wb.matchAll(/<sheet\b[^>]*>/g)) {
    const name = unescapeXml(/name="([^"]+)"/.exec(m[0])?.[1] ?? "");
    const rid = /r:id="([^"]+)"/.exec(m[0])?.[1];
    let target = rels[rid];
    if (!target) continue;
    target = target.replace(/^\//, "");
    if (!target.startsWith("xl/")) target = `xl/${target}`;

    const xml = zip.read(target).toString("utf8");
    const rows = [];
    for (const r of xml.matchAll(/<row\b[^>]*?r="(\d+)"[^>]*>([\s\S]*?)<\/row>/g)) {
      const cells = {};
      for (const c of r[2].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
        const attrs = c[1];
        const inner = c[2] || "";
        const ref = /r="([A-Z]+)\d+"/.exec(attrs)?.[1];
        if (!ref) continue;
        let value;
        if (/t="inlineStr"/.test(attrs)) {
          value = unescapeXml(
            [...inner.matchAll(/<t(?: [^>]*)?>([\s\S]*?)<\/t>/g)].map((x) => x[1]).join("")
          );
        } else {
          const v = /<v>([\s\S]*?)<\/v>/.exec(inner)?.[1];
          if (v === undefined) continue;
          value = /t="s"/.test(attrs) ? shared[Number(v)] : unescapeXml(v);
        }
        cells[ref] = value;
      }
      if (Object.keys(cells).length) rows.push({ row: Number(r[1]), cells });
    }
    sheets[name] = rows;
  }
  return sheets;
}

/* ------------------------------------------------------- fuel schedule */

/**
 * Parse a "Fuel Price Schedule" workbook (or a zip that contains one).
 * Returns { effective: "YYYY-MM-DD", zones: { "9C": { d500: 30.86, d50: 31.6 } } }
 * with prices in rand per litre.
 */
function findWorkbook(buf, depth = 0) {
  const zip = readZip(buf);
  if (zip.names.includes("xl/workbook.xml")) return buf; // already an .xlsx
  const direct = zip.names.find((n) => /fuel price schedule.*\.xlsx$/i.test(n));
  if (direct) return zip.read(direct);
  if (depth < 2) {
    for (const n of zip.names.filter((x) => /\.zip$/i.test(x))) {
      const found = findWorkbook(zip.read(n), depth + 1);
      if (found) return found;
    }
  }
  return null;
}

export function parseSchedule(buf) {
  const xlsx = findWorkbook(buf);
  if (!xlsx) throw new Error("No Fuel Price Schedule workbook in archive");

  const sheets = readXlsx(xlsx);
  const diesel = sheets["Diesel"];
  if (!diesel) throw new Error('No "Diesel" sheet in workbook');

  let effective = null;
  let grade = null;
  const zones = {};

  for (const { cells } of diesel) {
    const a = (cells.A ?? "").trim();
    const b = (cells.B ?? "").trim();

    const eff = /EFFECTIVE\s+(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/i.exec(a);
    if (eff && !effective) {
      const mi = MONTHS.indexOf(eff[2].toUpperCase());
      if (mi >= 0) {
        effective = `${eff[3]}-${String(mi + 1).padStart(2, "0")}-${String(eff[1]).padStart(2, "0")}`;
      }
    }

    if (/sul(f|ph)ur/i.test(b)) {
      grade = /0\.005/.test(b) ? "d50" : /0\.05/.test(b) ? "d500" : null;
      continue;
    }

    const z = /^(\d+[ABCJ])\b/.exec(a);
    if (grade && z && cells.D !== undefined) {
      const cents = Number(cells.D);
      if (Number.isFinite(cents)) {
        // Keep sub-cent precision (cents per litre to 2 d.p.) so month-on-month
        // differences match the department's own c/l figures. Display rounds to 2 d.p.
        (zones[z[1]] ??= {})[grade] = Math.round(cents * 100) / 10000;
      }
    }
  }

  // Petrol: regulated pump prices by zone (column K = actual pump price, c/l).
  // Blocks: "93 RON unleaded and lead replacement", "95 RON unleaded",
  // "95 RON lead replacement" (ignored: same price as 95 unleaded).
  const petrol = sheets["Petrol"];
  if (petrol) {
    let pg = null;
    for (const { cells } of petrol) {
      const text = Object.values(cells).join(" ");
      if (/95\s*RON\s+LEAD\s+REPLACEMENT/i.test(text)) pg = null;
      else if (/95\s*RON\s+UNLEADED/i.test(text)) pg = "p95";
      else if (/93\s*RON/i.test(text)) pg = "p93";

      const z = /^(\d+[ABCJ])\b/.exec((cells.A ?? "").trim());
      if (pg && z && cells.K !== undefined) {
        const cents = Number(cells.K);
        if (Number.isFinite(cents)) (zones[z[1]] ??= {})[pg] = Math.round(cents * 100) / 10000;
      }
    }
  }

  if (!effective) throw new Error("Could not read the effective date");
  return { effective, zones };
}

/** First Wednesday of the month after the given ISO date. */
export function nextFirstWednesday(iso) {
  const [y, m] = iso.split("-").map(Number);
  const d = new Date(Date.UTC(y, m, 1)); // first day of next month
  while (d.getUTCDay() !== 3) d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

/* ------------------------------------------------------------- network */

const UA = "Mozilla/5.0 (compatible; KALM-price-sync/1.0; +https://kalmafrica.co.za)";
const BASE = "https://www.dmpr.gov.za/API/Evotiva-UserFiles/FileActionsServices/DownloadFile";

export const itemUrl = (id) => `${BASE}?ItemId=${id}&ModuleId=2305&TabId=154`;

/** Returns the file name for an item, or null when no such file exists. */
export async function probeItem(id) {
  try {
    const res = await fetch(itemUrl(id), {
      headers: { "User-Agent": UA, Range: "bytes=0-31" },
      signal: AbortSignal.timeout(20000),
    });
    const cd = res.headers.get("content-disposition") || "";
    await res.arrayBuffer().catch(() => {});
    const m = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(cd);
    return m ? decodeURIComponent(m[1].trim()) : null;
  } catch {
    return null;
  }
}

export async function downloadItem(id) {
  const res = await fetch(itemUrl(id), {
    headers: { "User-Agent": UA },
    signal: AbortSignal.timeout(60000),
  });
  if (!res.ok) throw new Error(`Download failed for item ${id}: HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}
