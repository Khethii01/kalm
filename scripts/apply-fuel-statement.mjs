#!/usr/bin/env node
/**
 * Applies the monthly adjustments from the Minister's official fuel price
 * media statement when the department has announced new prices but has not
 * yet uploaded the full Fuel Price Schedule bundle that
 * update-fuel-prices.mjs reads.
 *
 *   node scripts/apply-fuel-statement.mjs --effective=2026-12-02 \
 *     --petrol=-352 --d500=-48.19 --d50=-94.19 \
 *     --statement="Media statement released 27 November 2026" [--dry]
 *
 * Changes are in cents per litre (negative = decrease), exactly as printed in
 * section 1 of the statement. The department applies the same c/l change in
 * every pricing zone, so each zone's previous price plus the change gives the
 * new price.
 *
 * The result is marked `provisional`. When the official schedule for the same
 * effective date appears, update-fuel-prices.mjs replaces it with the
 * department's own zone-by-zone figures.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { nextFirstWednesday } from "./lib/dmpr.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FILE = path.join(root, "src/data/fuel-prices.json");

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, ...v] = a.replace(/^--/, "").split("=");
    return [k, v.length ? v.join("=") : true];
  })
);

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const effective = args.effective;
if (!/^\d{4}-\d{2}-\d{2}$/.test(effective || "")) fail("--effective=YYYY-MM-DD is required");

const change = {};
for (const [flag, grades] of [
  ["d500", ["d500"]],
  ["d50", ["d50"]],
  ["petrol", ["p95", "p93"]],
]) {
  const n = Number(args[flag]);
  if (args[flag] === undefined || !Number.isFinite(n)) fail(`--${flag}=<cents per litre> is required`);
  if (Math.abs(n) > 500) fail(`--${flag}=${n} looks wrong (more than R5.00 a litre)`);
  for (const g of grades) change[g] = n;
}

const data = JSON.parse(fs.readFileSync(FILE, "utf8"));
if (effective <= data.current.effective) {
  fail(`Data is already effective ${data.current.effective}; nothing to apply for ${effective}.`);
}

// cents/l change -> rand/l, keeping the 4 d.p. precision the schedule uses.
const apply = (rand, cents) => Math.round((rand + cents / 100) * 10000) / 10000;

const zones = {};
for (const [zone, prices] of Object.entries(data.zones)) {
  zones[zone] = {};
  for (const [g, rand] of Object.entries(prices)) {
    zones[zone][g] = change[g] === undefined ? rand : apply(rand, change[g]);
  }
}

const month = effective.slice(0, 7);
const ref = (g, zone) => zones[zone]?.[g] ?? null;
const entry = {
  month,
  d500: { coastal: ref("d500", "1A"), inland: ref("d500", "9C") },
  d50: { coastal: ref("d50", "1A"), inland: ref("d50", "9C") },
  p95: { coastal: ref("p95", "1A"), inland: ref("p95", "9C") },
  p93: { coastal: null, inland: ref("p93", "9C") },
};

data.current = {
  effective,
  nextAdjustment: nextFirstWednesday(effective),
  provisional: true,
  source: { statement: args.statement || "Official fuel price media statement" },
};
data.zones = zones;
data.history = [...data.history.filter((h) => h.month !== month), entry].sort((a, b) =>
  a.month.localeCompare(b.month)
);

const r = (n) => `R${n.toFixed(2)}`;
console.log(
  `Effective ${effective} (provisional):\n` +
    `  Diesel 500 ppm  Gauteng ${r(entry.d500.inland)}  coastal ${r(entry.d500.coastal)}\n` +
    `  Diesel 50 ppm   Gauteng ${r(entry.d50.inland)}  coastal ${r(entry.d50.coastal)}\n` +
    `  Petrol 95       Gauteng ${r(entry.p95.inland)}  coastal ${r(entry.p95.coastal)}\n` +
    `  Petrol 93       Gauteng ${r(entry.p93.inland)}\n` +
    `  ${Object.keys(zones).length} zones updated. Next adjustment ${data.current.nextAdjustment}.`
);

if (args.dry) {
  console.log("--dry: not writing.");
} else {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2) + "\n");
  console.log(`Wrote ${path.relative(root, FILE)}.`);
}
