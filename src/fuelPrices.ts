/**
 * Wholesale diesel price data for the site.
 *
 * The numbers live in src/data/fuel-prices.json and are refreshed automatically
 * from the Department of Mineral and Petroleum Resources (DMPR) monthly price
 * files by scripts/update-fuel-prices.mjs (run daily by a GitHub Action).
 * To refresh by hand:  node scripts/update-fuel-prices.mjs
 *
 * These are published wholesale LIST prices, not KALM quotations.
 */
import raw from "./data/fuel-prices.json";
import zonesRaw from "./data/fuel-zones.json";

export type GradeKey = "d500" | "d50" | "p95" | "p93";
export type ZonePrice = Partial<Record<GradeKey, number>>;
/** coastal is null for grades that are not sold at the coast (petrol 93). */
export type Region = { coastal: number | null; inland: number };
export type HistoryPoint = { month: string } & Record<GradeKey, Region | null>;

type Data = {
  current: {
    effective: string;
    nextAdjustment: string;
    /** True when applied from the media statement before the schedule was uploaded. */
    provisional?: boolean;
    source: { itemId?: number; file?: string; statement?: string };
  };
  zones: Record<string, ZonePrice>;
  history: HistoryPoint[];
};

const data = raw as unknown as Data;

/** DMPR pricing zone used for "Gauteng / inland" and for "coastal". */
export const GAUTENG_ZONE = "9C";
export const COASTAL_ZONE = "1A";

export const DMPR_PRICES_URL =
  "https://www.dmpr.gov.za/Services/Petroleum-Resources/Fuel-Prices";

export type Grade = {
  key: GradeKey;
  fuel: "diesel" | "petrol";
  /** Full product name. */
  label: string;
  /** Small qualifier shown beside the name. */
  detail: string;
  /** Compact name for toggles and summaries. */
  short: string;
};

export const GRADES: Grade[] = [
  { key: "d500", fuel: "diesel", label: "Diesel 0.05% sulphur", detail: "500 ppm", short: "Diesel 500 ppm" },
  { key: "d50", fuel: "diesel", label: "Diesel 0.005% sulphur", detail: "50 ppm", short: "Diesel 50 ppm" },
  { key: "p95", fuel: "petrol", label: "Petrol 95 unleaded", detail: "95 octane", short: "Petrol 95" },
  { key: "p93", fuel: "petrol", label: "Petrol 93 unleaded", detail: "93 octane", short: "Petrol 93" },
];

/** How each fuel's published figure should be described. */
export const FUEL_BASIS: Record<Grade["fuel"], string> = {
  diesel: "Wholesale list price",
  petrol: "Regulated pump price",
};

/** Grades that are inland-only, so have no coastal figure. */
const INLAND_ONLY: GradeKey[] = ["p93"];

export const FUEL_PRICES = {
  effective: data.current.effective,
  nextAdjustment: data.current.nextAdjustment,
  rows: GRADES.map((g) => ({
    ...g,
    inland: data.zones[GAUTENG_ZONE][g.key] ?? null,
    coastal: INLAND_ONLY.includes(g.key) ? null : data.zones[COASTAL_ZONE][g.key] ?? null,
  })),
};

export const FUEL_HISTORY: HistoryPoint[] = data.history;

export const ZONE_TOWNS = zonesRaw as { town: string; zone: string }[];

export function zonePrice(zone: string): ZonePrice | undefined {
  return data.zones[zone];
}

/* ------------------------------------------------------------ formatting */

const dateFmt = new Intl.DateTimeFormat("en-ZA", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(iso: string): string {
  return dateFmt.format(new Date(`${iso}T00:00:00Z`));
}

export function formatRand(value: number | null): string {
  return value === null ? "—" : `R${value.toFixed(2)}`;
}

const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2026-11" -> "Nov" */
export function monthShort(month: string): string {
  return MONTHS_SHORT[Number(month.slice(5, 7)) - 1];
}

/** "2026-11" -> "November 2026" */
export function monthLong(month: string): string {
  return `${MONTHS_LONG[Number(month.slice(5, 7)) - 1]} ${month.slice(0, 4)}`;
}

/** Signed rand change, e.g. "up R1.20" / "down R1.10" / "unchanged". */
export function describeChange(delta: number): string {
  const v = Math.abs(delta);
  if (v < 0.005) return "unchanged";
  return `${delta > 0 ? "up" : "down"} R${v.toFixed(2)}`;
}

/** True once the next adjustment date has passed, i.e. the figures are due a refresh. */
export function pricesAreStale(now: Date = new Date()): boolean {
  const due = new Date(`${FUEL_PRICES.nextAdjustment}T23:59:59Z`);
  return now.getTime() > due.getTime();
}
