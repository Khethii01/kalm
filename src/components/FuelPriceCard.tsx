import { Link } from "react-router-dom";
import {
  DMPR_PRICES_URL,
  FUEL_BASIS,
  FUEL_PRICES,
  formatDate,
  formatRand,
  pricesAreStale,
} from "../fuelPrices";
import "./FuelPriceCard.css";

const FUELS = ["diesel", "petrol"] as const;

/**
 * Diesel and petrol reference prices. Shown on the home page (compact) and the
 * /fuel-prices page (full). Figures come from src/data/fuel-prices.json, which
 * is refreshed from the official DMPR schedule.
 *
 * Diesel is a wholesale list price. Petrol is a regulated pump price (it includes
 * the retailer's margin), so the two are shown in separate, labelled groups.
 */
export default function FuelPriceCard({
  compact = false,
}: {
  compact?: boolean;
}) {
  const stale = pricesAreStale();

  return (
    <div className={`price-card ${compact ? "price-card--compact" : ""}`}>
      <div className="price-card__head">
        <div>
          <span className="price-card__eyebrow">Official fuel prices</span>
          <h3 className="price-card__title">Diesel and petrol, rand per litre</h3>
        </div>
        <dl className="price-card__dates">
          <div>
            <dt>Effective</dt>
            <dd>{formatDate(FUEL_PRICES.effective)}</dd>
          </div>
          <div>
            <dt>Next update</dt>
            <dd>{formatDate(FUEL_PRICES.nextAdjustment)}</dd>
          </div>
        </dl>
      </div>

      <table className="price-table">
        <caption className="visually-hidden">
          Diesel wholesale list prices and petrol regulated pump prices in rand
          per litre for Gauteng and the coast, effective{" "}
          {formatDate(FUEL_PRICES.effective)}.
        </caption>
        <thead>
          <tr>
            <th scope="col">Grade</th>
            <th scope="col">
              Gauteng
              <span className="price-table__zone">Zone 9C</span>
            </th>
            <th scope="col">
              Coastal
              <span className="price-table__zone">Zone 1A</span>
            </th>
          </tr>
        </thead>
        {FUELS.map((fuel) => (
          <tbody key={fuel}>
            <tr className="price-table__group">
              <th colSpan={3} scope="colgroup">
                {fuel === "diesel" ? "Diesel" : "Petrol"}
                <span>{FUEL_BASIS[fuel]}</span>
              </th>
            </tr>
            {FUEL_PRICES.rows
              .filter((r) => r.fuel === fuel)
              .map((row) => (
                <tr key={row.key}>
                  <th scope="row">
                    <span className="price-table__grade">{row.label}</span>
                    <span className="price-table__ppm">{row.detail}</span>
                  </th>
                  <td className="price-table__value">{formatRand(row.inland)}</td>
                  <td
                    className={`price-table__value ${
                      row.coastal === null ? "is-empty" : ""
                    }`}
                  >
                    {formatRand(row.coastal)}
                    {row.coastal === null && (
                      <span className="visually-hidden"> (inland grade only)</span>
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        ))}
      </table>

      {stale && (
        <p className="price-card__notice price-card__notice--stale" role="status">
          A new price schedule was due on {formatDate(FUEL_PRICES.nextAdjustment)}.
          These figures may be out of date, so please confirm current pricing with
          us.
        </p>
      )}

      <div className="price-card__foot">
        <p>
          {compact ? (
            <>
              Official figures from the Department of Mineral and Petroleum
              Resources, adjusted on the first Wednesday of each month. Diesel is
              the wholesale list price and petrol is the regulated pump price.
              Not a KALM quotation. Your price depends on volume, delivery
              location, availability and agreed terms.
            </>
          ) : (
            <>
              Source:{" "}
              <a href={DMPR_PRICES_URL} target="_blank" rel="noreferrer">
                Department of Mineral and Petroleum Resources
              </a>{" "}
              official fuel price schedule, adjusted on the first Wednesday of
              each month. Diesel shows the wholesale list price. Petrol is price
              regulated and the figure shown is the pump price, which includes
              the retailer's margin. Petrol 93 is generally sold inland only.
              Gauteng is zone 9C and the coast is zone 1A (Cape Town and
              Durban). None of this is a KALM quotation. Your price depends on
              volume, delivery location, availability and agreed terms.
            </>
          )}
        </p>
        {compact ? (
          <Link to="/fuel-prices" className="card__link">
            History and your area
          </Link>
        ) : (
          <Link to="/request-a-quote" className="btn btn--primary">
            Request a Fuel Quote
          </Link>
        )}
      </div>
    </div>
  );
}
