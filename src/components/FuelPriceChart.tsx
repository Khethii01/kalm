import { useId, useState } from "react";
import {
  FUEL_BASIS,
  FUEL_HISTORY,
  GRADES,
  describeChange,
  formatRand,
  monthLong,
  monthShort,
  type GradeKey,
} from "../fuelPrices";
import "./FuelPriceChart.css";

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const W = 720;
const H = 340;
const PAD = { l: 58, r: 44, t: 28, b: 44 };

type Pt = { month: string; value: number | null };

function buildPath(points: { x: number; y: number | null }[]): string {
  let d = "";
  let pen = false;
  for (const p of points) {
    if (p.y === null) {
      pen = false;
      continue;
    }
    d += `${pen ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)} `;
    pen = true;
  }
  return d.trim();
}

/**
 * Line chart of monthly wholesale diesel prices (Gauteng vs coastal).
 * Plain SVG, no chart library. Includes a text summary and a data table so the
 * information is available without sight of the graphic.
 */
export default function FuelPriceChart() {
  const [grade, setGrade] = useState<GradeKey>("d500");
  const titleId = useId();
  const history = FUEL_HISTORY.slice(-12);
  const meta = GRADES.find((g) => g.key === grade)!;

  const inland: Pt[] = history.map((h) => ({
    month: h.month,
    value: h[grade]?.inland ?? null,
  }));
  const coastal: Pt[] = history.map((h) => ({
    month: h.month,
    value: h[grade]?.coastal ?? null,
  }));
  const hasCoastal = coastal.some((p) => p.value !== null);

  const all = [...inland, ...coastal].map((p) => p.value).filter((v): v is number => v !== null);
  const lo = Math.floor(Math.min(...all) / 2) * 2 - 2;
  const hi = Math.ceil(Math.max(...all) / 2) * 2 + 2;
  const ticks: number[] = [];
  for (let t = lo; t <= hi; t += 2) ticks.push(t);

  const plotW = W - PAD.l - PAD.r;
  const plotH = H - PAD.t - PAD.b;
  const x = (i: number) => PAD.l + (history.length === 1 ? plotW / 2 : (i / (history.length - 1)) * plotW);
  const y = (v: number) => PAD.t + (1 - (v - lo) / (hi - lo)) * plotH;

  const toXY = (s: Pt[]) => s.map((p, i) => ({ x: x(i), y: p.value === null ? null : y(p.value) }));
  const inlandXY = toXY(inland);
  const coastalXY = toXY(coastal);

  // Summary figures for Gauteng, selected grade
  const known = inland.filter((p) => p.value !== null) as { month: string; value: number }[];
  const latest = known[known.length - 1];
  const previous = known[known.length - 2];
  const first = known[0];
  const peak = known.reduce((a, b) => (b.value > a.value ? b : a), known[0]);
  const missingEarly = inland.some((p) => p.value === null);

  const lastIdx = history.length - 1;

  return (
    <div className="chart-card">
      <div className="chart-card__head">
        <div>
          <span className="chart-card__eyebrow">Price history</span>
          <h3 id={titleId} className="chart-card__title">
            Fuel prices, rand per litre
          </h3>
          <p className="chart-card__basis">
            {meta.label}: {FUEL_BASIS[meta.fuel].toLowerCase()}
          </p>
        </div>
        <div className="chart-toggle" role="group" aria-label="Fuel grade">
          {GRADES.map((g) => (
            <button
              key={g.key}
              type="button"
              className={`chart-toggle__btn ${grade === g.key ? "is-active" : ""}`}
              aria-pressed={grade === g.key}
              onClick={() => setGrade(g.key)}
            >
              {g.short}
            </button>
          ))}
        </div>
      </div>

      <div className="chart-legend" aria-hidden="true">
        <span><i className="chart-legend__swatch chart-legend__swatch--inland" /> Gauteng (zone 9C)</span>
        {hasCoastal && (
          <span><i className="chart-legend__swatch chart-legend__swatch--coastal" /> Coastal (zone 1A)</span>
        )}
      </div>

      <svg
        className="chart-svg"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby={titleId}
        aria-describedby={`${titleId}-desc`}
      >
        <desc id={`${titleId}-desc`}>
          Line chart of {meta.label} ({FUEL_BASIS[meta.fuel].toLowerCase()}) by month
          for Gauteng{hasCoastal ? " and the coast" : ""}. Latest: Gauteng {formatRand(latest.value)}.
          Full figures are in the table below the chart.
        </desc>

        {ticks.map((t) => (
          <g key={t}>
            <line className="chart-grid" x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} />
            <text className="chart-axis" x={PAD.l - 10} y={y(t) + 4} textAnchor="end">
              R{t}
            </text>
          </g>
        ))}

        {history.map((h, i) => (
          <text key={h.month} className="chart-axis" x={x(i)} y={H - 16} textAnchor="middle">
            {monthShort(h.month)}
          </text>
        ))}

        <path className="chart-line chart-line--coastal" d={buildPath(coastalXY)} />
        <path className="chart-line chart-line--inland" d={buildPath(inlandXY)} />

        {coastal.map((p, i) =>
          p.value === null ? null : (
            <circle key={`c${p.month}`} className="chart-dot chart-dot--coastal" cx={x(i)} cy={y(p.value)} r={3.5}>
              <title>{`Coastal, ${monthLong(p.month)}: ${formatRand(p.value)}`}</title>
            </circle>
          )
        )}
        {inland.map((p, i) =>
          p.value === null ? null : (
            <circle key={`i${p.month}`} className="chart-dot chart-dot--inland" cx={x(i)} cy={y(p.value)} r={4}>
              <title>{`Gauteng, ${monthLong(p.month)}: ${formatRand(p.value)}`}</title>
            </circle>
          )
        )}

        {inland[lastIdx].value !== null && (
          <text className="chart-label chart-label--inland" x={x(lastIdx)} y={y(inland[lastIdx].value!) - 12} textAnchor="middle">
            {formatRand(inland[lastIdx].value)}
          </text>
        )}
        {coastal[lastIdx].value !== null && (
          <text className="chart-label chart-label--coastal" x={x(lastIdx)} y={y(coastal[lastIdx].value!) + 20} textAnchor="middle">
            {formatRand(coastal[lastIdx].value)}
          </text>
        )}
      </svg>

      <dl className="chart-stats">
        <div>
          <dt>Last month to now</dt>
          <dd>
            {previous ? cap(describeChange(latest.value - previous.value)) : "—"}
            <span>Gauteng, {meta.short}</span>
          </dd>
        </div>
        <div>
          <dt>Since {monthLong(first.month)}</dt>
          <dd>
            {cap(describeChange(latest.value - first.value))}
            <span>Gauteng, {meta.short}</span>
          </dd>
        </div>
        <div>
          <dt>Highest in this period</dt>
          <dd>
            {formatRand(peak.value)}
            <span>{monthLong(peak.month)}</span>
          </dd>
        </div>
      </dl>

      {missingEarly && (
        <p className="chart-note">
          {meta.short} history is shown from {monthLong(first.month)}, the earliest
          month for which we hold the official schedule.
        </p>
      )}

      <details className="chart-data">
        <summary>View the figures</summary>
        <table>
          <caption className="visually-hidden">
            {meta.label}, {FUEL_BASIS[meta.fuel].toLowerCase()} by month, rand per litre
          </caption>
          <thead>
            <tr>
              <th scope="col">Month</th>
              <th scope="col">Gauteng</th>
              {hasCoastal && <th scope="col">Coastal</th>}
            </tr>
          </thead>
          <tbody>
            {history.map((h, i) => (
              <tr key={h.month}>
                <th scope="row">{monthLong(h.month)}</th>
                <td>{formatRand(inland[i].value)}</td>
                {hasCoastal && <td>{formatRand(coastal[i].value)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}
