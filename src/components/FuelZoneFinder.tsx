import { useId, useState } from "react";
import { Link } from "react-router-dom";
import {
  FUEL_BASIS,
  FUEL_PRICES,
  GAUTENG_ZONE,
  GRADES,
  ZONE_TOWNS,
  formatDate,
  formatRand,
  zonePrice,
} from "../fuelPrices";
import "./FuelZoneFinder.css";

/**
 * "Price for your area": the department prices diesel by zone, so a mine in
 * Limpopo pays a different list price from one in Gauteng. Pick a town to see
 * its zone's wholesale list price.
 */
export default function FuelZoneFinder() {
  const [query, setQuery] = useState("");
  const inputId = useId();
  const listId = useId();

  const q = query.trim().toLowerCase();
  const match = ZONE_TOWNS.find((t) => t.town.toLowerCase() === q);
  const price = match ? zonePrice(match.zone) : undefined;
  const gauteng = zonePrice(GAUTENG_ZONE)!;

  return (
    <div className="zone-finder">
      <label htmlFor={inputId} className="zone-finder__label">
        Find the price for your area
      </label>
      <input
        id={inputId}
        className="input"
        type="search"
        list={listId}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Start typing a town, e.g. Rustenburg"
        autoComplete="off"
        aria-describedby={`${inputId}-hint`}
      />
      <datalist id={listId}>
        {ZONE_TOWNS.map((t) => (
          <option key={`${t.town}-${t.zone}`} value={t.town} />
        ))}
      </datalist>
      <p id={`${inputId}-hint`} className="zone-finder__hint">
        Prices are set by pricing zone, using the department's list of districts.
        Choose the town nearest your site, or{" "}
        <Link to="/contact">ask us</Link> if yours is not listed.
      </p>

      <div className="zone-finder__result" aria-live="polite">
        {match && price ? (
          <>
            <div className="zone-finder__place">
              <strong>{match.town}</strong>
              <span>Pricing zone {match.zone}</span>
            </div>
            <table className="zone-finder__table">
              <thead>
                <tr>
                  <th scope="col">Grade</th>
                  <th scope="col">List price</th>
                  <th scope="col">Compared with Gauteng</th>
                </tr>
              </thead>
              <tbody>
                {GRADES.map((g) => {
                  const value = price[g.key];
                  const base = gauteng[g.key];
                  const diff =
                    value !== undefined && base !== undefined ? value - base : null;
                  return (
                    <tr key={g.key}>
                      <th scope="row">
                        {g.short}
                        <span>
                          {g.label}, {FUEL_BASIS[g.fuel].toLowerCase()}
                        </span>
                      </th>
                      <td className="zone-finder__price">
                        {value === undefined ? "—" : formatRand(value)}
                      </td>
                      <td>
                        {diff === null
                          ? "—"
                          : match.zone === GAUTENG_ZONE || Math.abs(diff) < 0.005
                          ? "Same as Gauteng"
                          : `R${Math.abs(diff).toFixed(2)} ${diff > 0 ? "higher" : "lower"}`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="zone-finder__foot">
              Official prices effective {formatDate(FUEL_PRICES.effective)}. Diesel
              is the wholesale list price. Petrol is the regulated pump price,
              and 93 is generally sold inland only. Not a KALM quotation.
            </p>
          </>
        ) : q.length >= 3 ? (
          <p className="zone-finder__empty">
            No exact match yet. Pick a town from the suggestions as you type.
          </p>
        ) : null}
      </div>
    </div>
  );
}
