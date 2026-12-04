#!/usr/bin/env node
/**
 * Updates src/data/fuel-prices.json from the official DMPR monthly price files.
 *
 *   node scripts/update-fuel-prices.mjs           # check and update
 *   node scripts/update-fuel-prices.mjs --dry     # check only, write nothing
 *   node scripts/update-fuel-prices.mjs --from=3500   # rescan from an item id
 *
 * How it works
 *   The department attaches each month's "Fuel Prices" bundle (a zip holding the
 *   Fuel Price Schedule workbook) to its file store under an increasing ItemId.
 *   We remember the highest id seen, probe the ids after it, download any fuel
 *   price bundle we find, and read the Diesel sheet for every pricing zone.
 *
 * Safety
 *   - Nothing is written unless a NEWER effective date is found and validated.
 *   - If a new bundle fails validation the script exits with an error and leaves
 *     the existing data untouched (the site then shows its "out of date" notice
 *     rather than wrong figures).
 *   - Exit 0 = nothing to do or updated; exit 1 = a new bundle was found but
 *     could not be trusted. Either way the live site is never broken.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  parseSchedule,
  nextFirstWednesday,
  probeItem,
  downloadItem,
} from "./lib/dmpr.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FILE = path.join(root, "src/data/fuel-prices.json");

const args = process.argv.slice(2);
const DRY = args.includes("--dry");
const fromArg = args.find((a) => a.startsWith("--from="));

const CONCURRENCY = 6;
const MAX_MISS_RUN = 60; // stop after this many consecutive empty ids
const MAX_AHEAD = 500; // hard cap on ids scanned in one run

const data = JSON.parse(fs.readFileSync(FILE, "utf8"));
const start = fromArg ? Number(fromArg.split("=")[1]) : data.scan.highestItemId + 1;

/* ----------------------------------------------------------- scan ids */

async function scan() {
  const hits = [];
  let id = start;
  let lastHit = start - 1;

  while (id < start + MAX_AHEAD && id - lastHit <= MAX_MISS_RUN) {
    const batch = Array.from({ length: CONCURRENCY }, (_, i) => id + i);
    const names = await Promise.all(batch.map(probeItem));
    batch.forEach((n, i) => {
      if (names[i]) {
        hits.push({ id: n, name: names[i] });
        lastHit = Math.max(lastHit, n);
      }
    });
    id += CONCURRENCY;
  }
  return { hits, highest: lastHit };
}

/* ----------------------------------------------------------- validate */

function validate(parsed) {
  const problems = [];
  const zones = parsed.zones;
  if (Object.keys(zones).length < 40) problems.push("fewer than 40 zones found");

  for (const [zone, v] of Object.entries(zones)) {
    for (const g of ["d500", "d50"]) {
      const p = v[g];
      if (p === undefined) problems.push(`zone ${zone} is missing ${g}`);
      else if (p < 10 || p > 60) problems.push(`zone ${zone} ${g} out of range: ${p}`);
    }
    if (v.d50 !== undefined && v.d500 !== undefined && v.d50 < v.d500) {
      problems.push(`zone ${zone}: 50 ppm cheaper than 500 ppm`);
    }
  }
  for (const key of ["1A", "9C"]) if (!zones[key]) problems.push(`reference zone ${key} missing`);
  if (zones["1A"] && zones["9C"]) {
    for (const g of ["d500", "d50", "p95"]) {
      if (zones["1A"][g] === undefined || zones["9C"][g] === undefined) {
        problems.push(`reference zones are missing ${g}`);
      } else if (zones["1A"][g] > zones["9C"][g]) {
        problems.push(`coastal ${g} is above Gauteng ${g}`);
      }
    }
    if (zones["9C"].p93 === undefined) problems.push("Gauteng petrol 93 missing");
    else if (zones["9C"].p93 > zones["9C"].p95) problems.push("petrol 93 is dearer than petrol 95");
  }
  // Petrol is optional for other zones, but any figure present must be plausible.
  for (const [zone, v] of Object.entries(zones)) {
    for (const g of ["p95", "p93"]) {
      if (v[g] !== undefined && (v[g] < 10 || v[g] > 60)) problems.push(`zone ${zone} ${g} out of range: ${v[g]}`);
    }
  }
  return problems;
}

/* --------------------------------------------------------------- run */

const { hits, highest } = await scan();
console.log(`Scanned from item ${start}: ${hits.length} file(s) found, highest id ${highest}.`);

const candidates = hits.filter(
  (h) => /\.(zip|xlsx)$/i.test(h.name) && /(fuel[ _-]?prices?|price[ _-]?schedule)/i.test(h.name)
);
console.log(`Price bundle candidates: ${candidates.map((c) => `${c.id} ${c.name}`).join(" | ") || "none"}`);

let best = null;
for (const c of candidates) {
  try {
    const parsed = parseSchedule(await downloadItem(c.id));
    console.log(`  item ${c.id}: effective ${parsed.effective}, ${Object.keys(parsed.zones).length} zones`);
    // A provisional month (applied from the media statement) is replaced by
    // the department's own schedule for the same effective date.
    const newer =
      parsed.effective > data.current.effective ||
      (data.current.provisional && parsed.effective === data.current.effective);
    if (newer && (!best || parsed.effective > best.parsed.effective)) {
      best = { c, parsed };
    }
  } catch (e) {
    console.log(`  item ${c.id}: could not read (${e.message})`);
  }
}

if (!best) {
  console.log(`No newer schedule than ${data.current.effective}. Nothing to update.`);
  if (!DRY && highest > data.scan.highestItemId) {
    data.scan.highestItemId = highest;
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2) + "\n");
    console.log(`Scan position advanced to item ${highest}.`);
  }
  process.exit(0);
}

const problems = validate(best.parsed);
if (problems.length) {
  console.error(`\nNew schedule (${best.parsed.effective}) FAILED validation, data left unchanged:`);
  for (const p of problems.slice(0, 15)) console.error(`  - ${p}`);
  process.exit(1);
}

const { parsed, c } = best;
const month = parsed.effective.slice(0, 7);
const entry = {
  month,
  d500: { coastal: parsed.zones["1A"].d500, inland: parsed.zones["9C"].d500 },
  d50: { coastal: parsed.zones["1A"].d50, inland: parsed.zones["9C"].d50 },
  p95: { coastal: parsed.zones["1A"].p95, inland: parsed.zones["9C"].p95 },
  // 93 is an inland grade: the department's history lists it for inland only.
  p93: { coastal: null, inland: parsed.zones["9C"].p93 },
};

data.current = {
  effective: parsed.effective,
  nextAdjustment: nextFirstWednesday(parsed.effective),
  source: { itemId: c.id, file: c.name },
};
data.zones = parsed.zones;
data.history = [...data.history.filter((h) => h.month !== month), entry].sort((a, b) =>
  a.month.localeCompare(b.month)
);
data.scan.highestItemId = Math.max(highest, data.scan.highestItemId);

console.log(
  `\nNew schedule effective ${parsed.effective}: Gauteng 500 ppm R${entry.d500.inland.toFixed(2)}, ` +
    `50 ppm R${entry.d50.inland.toFixed(2)}; coastal 500 ppm R${entry.d500.coastal.toFixed(2)}, ` +
    `50 ppm R${entry.d50.coastal.toFixed(2)}; petrol 95 Gauteng R${entry.p95.inland.toFixed(2)}, ` +
    `coastal R${entry.p95.coastal.toFixed(2)}; petrol 93 Gauteng R${entry.p93.inland.toFixed(2)}.`
);

if (DRY) {
  console.log("--dry: not writing.");
} else {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2) + "\n");
  console.log(`Wrote ${path.relative(root, FILE)}.`);
}
