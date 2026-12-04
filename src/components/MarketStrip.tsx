import { useEffect, useRef, useState } from "react";
import market from "../data/market.json";
import { FUEL_HISTORY, GRADES, monthShort } from "../fuelPrices";
import "./MarketStrip.css";

/**
 * A slow-scrolling strip of reference market data:
 *   - SA fuel: official DMPR prices (Gauteng), change on the previous month
 *   - Exchange rates: ECB daily reference rates, change on the previous day
 *   - Commodities: World Bank monthly average prices, change on the previous month
 *
 * Data is baked in at build time (src/data/market.json, refreshed daily by
 * scripts/update-market-data.mjs), so there is no third-party script.
 *
 * Accessibility: the motion pauses on mouse hover, while the strip has
 * keyboard focus, and on a tap for touch screens. It stops entirely for
 * prefers-reduced-motion, where the strip becomes a horizontally scrollable
 * row. The duplicate copy used for the seamless loop is hidden from assistive
 * technology.
 */

type Item = { label: string; value: string; change: number | null; changeText: string };
type Group = { key: Lead; title: string; source: string; items: Item[] };
export type Lead = "fx" | "commodities" | "fuel";

const usd = (dp: number) =>
  new Intl.NumberFormat("en-US", { minimumFractionDigits: dp, maximumFractionDigits: dp });

const MONTH = (m: string) => `${monthShort(m)} ${m.slice(0, 4)}`;
const DAY = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`)
  );

function pct(value: number, prev: number | null): { change: number | null; changeText: string } {
  if (prev === null || prev === 0) return { change: null, changeText: "" };
  const c = ((value - prev) / prev) * 100;
  return { change: c, changeText: `${Math.abs(c).toFixed(2)}%` };
}

function buildGroups(): Group[] {
  const fx: Group = {
    key: "fx",
    title: "Exchange rates",
    source: `ECB · ${DAY(market.fx.date)}`,
    items: market.fx.items.map((i) => ({
      label: i.label,
      value: usd(i.dp).format(i.value),
      ...pct(i.value, i.prev),
    })),
  };

  const commodities: Group = {
    key: "commodities",
    title: "Commodities",
    source: `World Bank · ${MONTH(market.commodities.month)} avg`,
    items: market.commodities.items.map((i) => ({
      label: i.label,
      value: `$${usd(i.dp).format(i.value)}${i.unit.replace("$", "")}`,
      ...pct(i.value, i.prev),
    })),
  };

  const [prev, last] = FUEL_HISTORY.slice(-2);
  const fuelItems: Item[] = GRADES.flatMap((g) => {
    const now = last?.[g.key]?.inland;
    if (now == null) return [];
    const before = prev?.[g.key]?.inland ?? null;
    const delta = before == null ? null : now - before;
    return [
      {
        label: `${g.short}, Gauteng`,
        value: `R${now.toFixed(2)}/l`,
        change: delta,
        changeText: delta == null ? "" : `R${Math.abs(delta).toFixed(2)}`,
      },
    ];
  });
  const fuel: Group = {
    key: "fuel",
    title: "SA fuel prices",
    source: `DMPR · ${last ? MONTH(last.month) : ""}`,
    items: fuelItems,
  };

  return [fx, commodities, fuel];
}

const GROUPS = buildGroups();

function Change({ value, text }: { value: number | null; text: string }) {
  if (value === null) return null;
  const dir = Math.abs(value) < 0.005 ? "flat" : value > 0 ? "up" : "down";
  return (
    <span className={`market__change market__change--${dir}`}>
      <span aria-hidden="true">{dir === "up" ? "▲" : dir === "down" ? "▼" : "■"}</span>
      <span className="visually-hidden">{dir === "up" ? "up" : dir === "down" ? "down" : "unchanged"} </span>
      {dir === "flat" ? "0.00%" : text}
    </span>
  );
}

function Track({ groups, hidden }: { groups: Group[]; hidden?: boolean }) {
  return (
    <ul className="market__list" aria-hidden={hidden || undefined}>
      {groups.map((g) => (
        <li key={g.key} className="market__group">
          <span className="market__group-title">
            {g.title}
            <span className="market__group-source">{g.source}</span>
          </span>
          <ul>
            {g.items.map((i) => (
              <li key={i.label} className="market__item">
                <span className="market__label">{i.label}</span>
                <span className="market__value">{i.value}</span>
                <Change value={i.change} text={i.changeText} />
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

/** Scroll speed in pixels per second. */
const SPEED = 38;

export default function MarketStrip({ lead = "fx" }: { lead?: Lead }) {
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  // Put the page's most relevant group first.
  const ordered = [...GROUPS].sort((a, b) => (a.key === lead ? -1 : b.key === lead ? 1 : 0));

  // Keep the speed constant whatever the content width.
  useEffect(() => {
    const el = trackRef.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const set = () => el.style.setProperty("--market-duration", `${Math.round(first.scrollWidth / SPEED)}s`);
    set();
    const ro = "ResizeObserver" in window ? new ResizeObserver(set) : null;
    ro?.observe(first);
    return () => ro?.disconnect();
  }, []);

  // Pausing without a visible button:
  //  - mouse: hovering pauses it (CSS)
  //  - keyboard: Tab onto the strip pauses it while focused (CSS :focus-within)
  //  - touch: a tap toggles pause, since touch screens cannot hover
  return (
    <section
      className={`market ${paused ? "is-paused" : ""}`}
      aria-label="Market reference data. Scrolling pauses while hovered, focused or tapped."
      tabIndex={0}
      onPointerUp={(e) => {
        if (e.pointerType === "touch") setPaused((p) => !p);
      }}
    >
      <div className="market__viewport">
        <div className="market__track" ref={trackRef}>
          <Track groups={ordered} />
          <Track groups={ordered} hidden />
        </div>
      </div>
      <p className="visually-hidden">
        Indicative reference figures only, not a quotation. Exchange rates are European Central Bank
        reference rates; commodity prices are World Bank monthly averages in US dollars; fuel prices are
        official Department of Mineral and Petroleum Resources prices for Gauteng.
      </p>
    </section>
  );
}
