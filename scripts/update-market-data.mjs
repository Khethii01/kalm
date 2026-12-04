#!/usr/bin/env node
/**
 * Updates src/data/market.json for the market strip.
 *
 *   node scripts/update-market-data.mjs         # fetch and update
 *   node scripts/update-market-data.mjs --dry   # fetch and print, write nothing
 *
 * Sources (both free, no API key):
 *   - Exchange rates: European Central Bank daily reference rates, via the
 *     Frankfurter API (https://frankfurter.dev). Published around 16:00 CET on
 *     ECB working days.
 *   - Commodities: World Bank Commodity Price Data ("Pink Sheet"), monthly
 *     average prices in US dollars, published early each month.
 *
 * Each source is updated independently. If one fails or returns implausible
 * figures, its previous data is kept and the script exits with code 1 so the
 * GitHub Action reports it, while the other source is still saved.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readXlsx } from "./lib/dmpr.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FILE = path.join(root, "src/data/market.json");
const DRY = process.argv.includes("--dry");
const UA = { "User-Agent": "KALM-website-market-data/1.0 (info@kalmafrica.co.za)" };

/* ------------------------------------------------------------- config */

/** Rand pairs, shown as rand per one unit of the foreign currency. */
const ZAR_PAIRS = ["USD", "EUR", "GBP", "CNY", "JPY", "CHF", "AUD", "CAD", "INR", "HKD", "SGD"];

/** Major pairs relevant to commodity markets. [base, quote] */
const MAJOR_PAIRS = [
  ["EUR", "USD"],
  ["GBP", "USD"],
  ["USD", "CNY"],
  ["USD", "JPY"],
  ["AUD", "USD"],
];

/** World Bank series to show: [column header in the sheet, display label, unit]. */
const COMMODITIES = [
  ["Crude oil, Brent", "Brent crude", "$/bbl"],
  ["Coal, South African **", "Coal, Richards Bay", "$/t"],
  ["Coal, Australian", "Coal, Newcastle", "$/t"],
  ["Natural gas, Europe", "Natural gas, Europe", "$/MMBtu"],
  ["Copper", "Copper", "$/t"],
  ["Aluminum", "Aluminium", "$/t"],
  ["Iron ore, cfr spot", "Iron ore", "$/dmtu"],
  ["Nickel", "Nickel", "$/t"],
  ["Zinc", "Zinc", "$/t"],
  ["Lead", "Lead", "$/t"],
  ["Tin", "Tin", "$/t"],
  ["Gold", "Gold", "$/oz"],
  ["Platinum", "Platinum", "$/oz"],
  ["Silver", "Silver", "$/oz"],
];

/** Plausible ranges, to catch a broken or changed source before it reaches the site. */
const FX_RANGE = { USD: [8, 40], EUR: [8, 45], GBP: [10, 50] };
const COMMODITY_RANGE = { "Brent crude": [10, 300], Copper: [2000, 40000], Gold: [500, 15000] };

const WB_PAGE = "https://www.worldbank.org/en/research/commodity-markets";
const WB_FALLBACK =
  "https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/related/CMO-Historical-Data-Monthly.xlsx";

/* ------------------------------------------------------------ helpers */

async function getJson(url) {
  const res = await fetch(url, { headers: UA, redirect: "follow" });
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
  return res.json();
}

const round = (n, dp) => Math.round(n * 10 ** dp) / 10 ** dp;

function isoDaysAgo(days) {
  return new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);
}

/* ----------------------------------------------------- exchange rates */

async function fetchFx() {
  const symbols = [...new Set([...ZAR_PAIRS, ...MAJOR_PAIRS.flat(), "ZAR"])].filter((c) => c !== "USD");
  // A 14-day window always contains at least two ECB working days.
  const url = `https://api.frankfurter.dev/v1/${isoDaysAgo(14)}..?base=USD&symbols=${symbols.join(",")}`;
  const json = await getJson(url);
  const dates = Object.keys(json.rates || {}).sort();
  if (dates.length < 2) throw new Error("fewer than two days of exchange rates returned");

  const [prevDate, date] = dates.slice(-2);
  // Units of each currency per 1 USD, with USD itself = 1.
  const perUsd = (d) => ({ USD: 1, ...json.rates[d] });
  const now = perUsd(date);
  const before = perUsd(prevDate);
  // Price of 1 unit of `base` in `quote`.
  const cross = (r, base, quote) => r[quote] / r[base];

  const items = [];
  for (const c of ZAR_PAIRS) {
    const v = cross(now, c, "ZAR");
    const p = cross(before, c, "ZAR");
    items.push({ label: `${c}/ZAR`, value: round(v, 4), prev: round(p, 4), dp: 4 });
  }
  for (const [b, q] of MAJOR_PAIRS) {
    const v = cross(now, b, q);
    const p = cross(before, b, q);
    const dp = v > 20 ? 2 : 4;
    items.push({ label: `${b}/${q}`, value: round(v, dp), prev: round(p, dp), dp });
  }

  for (const [c, [lo, hi]] of Object.entries(FX_RANGE)) {
    const it = items.find((i) => i.label === `${c}/ZAR`);
    if (!it || !(it.value > lo && it.value < hi)) throw new Error(`${c}/ZAR out of range: ${it?.value}`);
  }
  return {
    date,
    prevDate,
    source: "European Central Bank reference rates",
    sourceUrl: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html",
    items,
  };
}

/* -------------------------------------------------------- commodities */

async function findWorldBankFile() {
  try {
    const html = await (await fetch(WB_PAGE, { headers: { ...UA, Accept: "text/html" } })).text();
    const m = html.match(/https:\/\/thedocs\.worldbank\.org\/[^"'\s]+CMO-Historical-Data-Monthly\.xlsx/);
    if (m) return m[0];
  } catch {
    /* fall back below */
  }
  return WB_FALLBACK;
}

async function fetchCommodities() {
  const url = await findWorldBankFile();
  const res = await fetch(url, { headers: UA, redirect: "follow" });
  if (!res.ok) throw new Error(`World Bank file -> HTTP ${res.status}`);
  const rows = readXlsx(Buffer.from(await res.arrayBuffer()))["Monthly Prices"];
  if (!rows) throw new Error('no "Monthly Prices" sheet');

  const updated = rows.map((r) => r.cells.A || "").find((a) => /^Updated on /.test(a))?.replace("Updated on ", "");
  const header = rows.find((r) => Object.values(r.cells).includes("Crude oil, Brent"))?.cells;
  if (!header) throw new Error("header row not found");
  const data = rows.filter((r) => /^\d{4}M\d{2}$/.test(r.cells.A || ""));

  const num = (v) => (v === undefined || !/^-?\d/.test(String(v)) ? null : Number(v));
  // The most recent month that has a Brent price is the latest complete month.
  const brentCol = Object.entries(header).find(([, v]) => v === "Crude oil, Brent")[0];
  const withData = data.filter((r) => num(r.cells[brentCol]) !== null);
  const [prevRow, lastRow] = withData.slice(-2);
  const toMonth = (a) => `${a.slice(0, 4)}-${a.slice(5, 7)}`;

  const items = [];
  for (const [heading, label, unit] of COMMODITIES) {
    const col = Object.entries(header).find(([, v]) => v === heading)?.[0];
    if (!col) throw new Error(`column "${heading}" not found`);
    const value = num(lastRow.cells[col]);
    const prev = num(prevRow.cells[col]);
    if (value === null) continue; // skip series not yet published for the month
    const dp = value >= 1000 ? 0 : value >= 100 ? 1 : 2;
    items.push({ label, unit, value: round(value, dp), prev: prev === null ? null : round(prev, dp), dp });
  }

  for (const [label, [lo, hi]] of Object.entries(COMMODITY_RANGE)) {
    const it = items.find((i) => i.label === label);
    if (!it || !(it.value > lo && it.value < hi)) throw new Error(`${label} out of range: ${it?.value}`);
  }
  return {
    month: toMonth(lastRow.cells.A),
    prevMonth: toMonth(prevRow.cells.A),
    updated: updated || null,
    source: "World Bank Commodity Price Data (Pink Sheet)",
    sourceUrl: WB_PAGE,
    items,
  };
}

/* ---------------------------------------------------------------- run */

const current = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : {};
const next = { ...current };
let failed = false;

for (const [key, fn] of [
  ["fx", fetchFx],
  ["commodities", fetchCommodities],
]) {
  try {
    next[key] = await fn();
    const d = next[key];
    console.log(`${key}: ${d.date || d.month}, ${d.items.length} items`);
    for (const i of d.items) console.log(`  ${i.label.padEnd(22)} ${String(i.value).padStart(10)}  (prev ${i.prev})`);
  } catch (e) {
    failed = true;
    console.error(`${key}: FAILED (${e.message}); keeping previous data${current[key] ? ` from ${current[key].date || current[key].month}` : ""}.`);
  }
}

if (DRY) {
  console.log("--dry: not writing.");
} else if (JSON.stringify(next) !== JSON.stringify(current)) {
  fs.writeFileSync(FILE, JSON.stringify(next, null, 2) + "\n");
  console.log(`Wrote ${path.relative(root, FILE)}.`);
} else {
  console.log("No changes.");
}
process.exit(failed ? 1 : 0);
