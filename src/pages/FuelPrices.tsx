import Seo from "../components/Seo";
import PageHeader from "../components/PageHeader";
import MarketStrip from "../components/MarketStrip";
import Icon from "../components/Icon";
import CtaBand from "../components/CtaBand";
import FuelPriceCard from "../components/FuelPriceCard";
import FuelPriceChart from "../components/FuelPriceChart";
import FuelZoneFinder from "../components/FuelZoneFinder";
import { breadcrumbLd } from "../seo";
import { FUEL_PRICES, formatDate } from "../fuelPrices";

const EXPLAINERS = [
  {
    icon: "doc" as const,
    title: "What the list price is",
    body: "Each month the Department of Mineral and Petroleum Resources publishes wholesale list prices for diesel and regulated pump prices for petrol, by pricing zone. They are a reference point for the market, not an offer from any supplier.",
  },
  {
    icon: "truck" as const,
    title: "Prices are set by zone",
    body: "Fuel costs more the further it travels from the coast, so the list price depends on the pricing zone of the delivery location. The headline figures show Gauteng and the coast. Use the area finder below for your own town.",
  },
  {
    icon: "handshake" as const,
    title: "Why your price will differ",
    body: "A KALM quotation reflects your volume, delivery location, product availability, frequency and agreed terms. Tell us what you need and we will review it against the current schedule.",
  },
];

export default function FuelPrices() {
  return (
    <>
      <Seo
        title="Diesel and Petrol Prices South Africa This Month | KALM Group"
        description={`Current diesel wholesale list prices and regulated petrol pump prices for South Africa, effective ${formatDate(
          FUEL_PRICES.effective
        )}. 500 ppm and 50 ppm diesel, petrol 93 and 95, Gauteng and coastal, updated on the first Wednesday of each month.`}
        path="/fuel-prices"
        keywords="wholesale diesel price South Africa, diesel price this month, petrol price this month, 50ppm diesel price, 500ppm diesel price, bulk diesel price South Africa"
        jsonLd={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Fuel Prices", path: "/fuel-prices" },
          ]),
        ]}
      />

      <PageHeader
        eyebrow="Fuel prices"
        title="Diesel and petrol prices, updated every month."
        intro="The official diesel and petrol prices for South Africa, so you can see where the market stands before you request a quotation."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Fuel Supply Solutions", to: "/fuel-supply-solutions" }, { label: "Fuel Prices" }]}
      />

      <MarketStrip lead="fuel" />

      <section className="section">
        <div className="container container--narrow">
          <FuelPriceCard />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container container--narrow">
          <div className="section-head">
            <span className="eyebrow">Trend</span>
            <h2>How the price has moved this year.</h2>
          </div>
          <div style={{ marginTop: "var(--space-6)" }}>
            <FuelPriceChart />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <div className="section-head">
            <span className="eyebrow">Your area</span>
            <h2>The price where you operate.</h2>
          </div>
          <div style={{ marginTop: "var(--space-6)" }}>
            <FuelZoneFinder />
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How to read these prices</span>
            <h2>A reference point, not a quotation.</h2>
          </div>
          <div className="grid grid--3" style={{ marginTop: "var(--space-7)" }}>
            {EXPLAINERS.map((e) => (
              <div key={e.title} className="card">
                <span className="card__icon">
                  <Icon name={e.icon} />
                </span>
                <h3>{e.title}</h3>
                <p>{e.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <div className="section-head">
            <span className="eyebrow">Why prices move</span>
            <h2>Three things drive the monthly change.</h2>
          </div>
          <ul className="stack" style={{ marginTop: "var(--space-6)" }}>
            {[
              [
                "International product prices.",
                "South Africa imports most of its fuel, so the local price follows what refined diesel and petrol cost on the international market.",
              ],
              [
                "The rand against the US dollar.",
                "Oil trades in dollars, so a weaker rand pushes the local price up even when the oil price is flat.",
              ],
              [
                "Taxes and levies.",
                "The fuel levy and other levies are part of the price, and government can change them, including through temporary relief measures.",
              ],
            ].map(([lead, rest]) => (
              <li
                key={lead}
                style={{
                  display: "flex",
                  gap: "var(--space-3)",
                  alignItems: "flex-start",
                  padding: "var(--space-3) 0",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <span style={{ color: "var(--navy)", flexShrink: 0 }}>
                  <Icon name="check" size={20} />
                </span>
                <span>
                  <strong style={{ color: "var(--navy)" }}>{lead}</strong>{" "}
                  {rest}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Want a price for your operation?"
        text="Send us your grade, volume and delivery location and we will review your enquiry against the current schedule."
        secondaryLabel="Fuel Supply Solutions"
        secondaryTo="/fuel-supply-solutions"
      />
    </>
  );
}
