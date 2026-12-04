import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import PageHeader from "../components/PageHeader";
import MarketStrip from "../components/MarketStrip";
import AppImage from "../components/AppImage";
import FuelPriceCard from "../components/FuelPriceCard";
import { PumaLogo } from "../components/Logo";
import { breadcrumbLd, faqLd, serviceLd, MINING_FAQ } from "../seo";
import "./FuelSupplySolutions.css";
import "./Industries.css";

const PRODUCTS = [
  {
    name: "Diesel",
    text: "Bulk diesel in the applicable sulphur specifications, including 10 ppm, 50 ppm and 500 ppm, subject to availability.",
  },
  {
    name: "Petrol",
    text: "Unleaded petrol (93 and 95) for commercial and fleet requirements, subject to confirmed availability.",
  },
  {
    name: "Industrial fuels",
    text: "Fuels for industrial plant, boilers, generators and backup power, matched to the application.",
  },
  {
    name: "Lubricants",
    text: "The Puma lubricants range: engine, hydraulic, gear, industrial and marine oils and greases.",
    to: "/lubricants",
  },
];

const MARKETS = [
  "Mining companies and mining contractors",
  "Transport and logistics fleets",
  "Construction and civil engineering",
  "Industrial operations",
  "Independent fuel retailers",
  "Other commercial fuel consumers",
];

const SUPPLY_TYPES = [
  {
    title: "Recurring supply",
    text: "Ongoing bulk supply for operations with steady consumption, structured around delivery frequency and site requirements.",
  },
  {
    title: "Once-off orders",
    text: "Single commercial orders for projects, shutdowns or peak demand.",
  },
  {
    title: "Tender and RFQ responses",
    text: "Responses to formal procurement processes, with supplier onboarding documentation available on request.",
  },
];

const FACTORS = [
  "Product and specification",
  "Volume and frequency",
  "Delivery location",
  "Prevailing pricing",
  "Product availability",
  "Agreed commercial terms",
];

export default function FuelSupplySolutions() {
  return (
    <>
      <Seo
        title="Fuel Supply Solutions | Bulk Diesel & Industrial Fuel South Africa | KALM Group"
        description="KALM Group's Energy & Petroleum division supplies bulk diesel, petrol, industrial fuels and Puma lubricants to mining, transport, construction and industrial customers in South Africa."
        path="/fuel-supply-solutions"
        keywords="industrial fuel supply South Africa, bulk diesel supply South Africa, African energy supply, commercial fuel supplier, diesel supply for mining, Puma lubricants supplier"
        jsonLd={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Fuel Supply Solutions", path: "/fuel-supply-solutions" },
          ]),
          serviceLd({
            name: "Energy and petroleum supply",
            description:
              "Bulk diesel, petrol, industrial fuel and lubricant supply for mining, transport and logistics, construction, industrial operations and fuel retailers in South Africa.",
            serviceType: "Bulk fuel and petroleum supply",
          }),
          faqLd(MINING_FAQ),
        ]}
      />

      <PageHeader
        eyebrow="Fuel Supply Solutions · Energy & Petroleum"
        title="Bulk fuel and petroleum supply for industry."
        intro="KALM Group has an existing commercial focus on bulk petroleum supply and is developing strategic supply relationships within the South African energy market."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Fuel Supply Solutions" }]}
        image="/photos/industrial.jpg"
      >
        <Link to="/request-a-quote" className="btn btn--on-dark btn--lg">
          Request a fuel quote
        </Link>
        <Link to="/fuel-prices" className="btn btn--ghost-on-dark btn--lg">
          This month's fuel prices
        </Link>
      </PageHeader>

      <MarketStrip lead="fuel" />

      {/* Overview */}
      <section className="section">
        <div className="container">
          <div className="split split--wide-text">
            <div className="reveal">
              <span className="eyebrow">Commercial focus</span>
              <h2>Fuel procurement and supply built around the operation.</h2>
            </div>
            <div className="reveal">
              <p className="lead">
                We focus on bulk fuel procurement, supply relationships and the
                energy requirements of industrial customers.
              </p>
              <p style={{ marginTop: "var(--space-4)", color: "var(--text-muted)" }}>
                Every requirement is reviewed against the factors that shape a
                supply arrangement. We confirm prices, volumes and delivery
                terms directly with each customer rather than publishing them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section section--alt" aria-labelledby="products-title">
        <div className="container">
          <div className="section-intro reveal">
            <div>
              <span className="eyebrow">Products</span>
              <h2 id="products-title">What we supply.</h2>
            </div>
            <p>All products are subject to availability and agreed commercial terms.</p>
          </div>
          <div className="products reveal">
            {PRODUCTS.map((p) => (
              <div key={p.name} className="products__item">
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                {p.to && (
                  <Link to={p.to} className="card__link">
                    View the range
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Markets + supply types */}
      <section className="section" aria-labelledby="markets-title">
        <div className="container">
          <div className="split">
            <div className="reveal">
              <AppImage
                className="media"
                src="/photos/mining.jpg"
                alt="A haul truck working in an open-pit mine."
                ratio="4 / 3"
              />
            </div>
            <div className="reveal">
              <span className="eyebrow">Target markets</span>
              <h2 id="markets-title">The operations we supply.</h2>
              <ul className="ruled" style={{ marginTop: "var(--space-6)" }}>
                {MARKETS.map((m) => (
                  <li key={m} className="markets__item">
                    {m}
                  </li>
                ))}
              </ul>
              <Link to="/industries" className="link-arrow" style={{ marginTop: "var(--space-6)" }}>
                Industries served
              </Link>
            </div>
          </div>

          <div className="supply-types reveal">
            {SUPPLY_TYPES.map((s) => (
              <div key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Puma relationship */}
      <section className="section section--alt" aria-labelledby="puma-title">
        <div className="container">
          <div className="split">
            <div className="reveal">
              <span className="eyebrow">Strategic relationship</span>
              <h2 id="puma-title">Puma Energy</h2>
              <p className="lead" style={{ marginTop: "var(--space-5)" }}>
                KALM Group has a strategic commercial relationship with Puma
                Energy that supports its fuel supply activities.
              </p>
              <p style={{ marginTop: "var(--space-4)", color: "var(--text-muted)" }}>
                KALM Group is an independent South African company, and the
                relationship operates within the scope agreed with Puma Energy.
                The Puma Energy name and logo are used with permission.
              </p>
            </div>
            <div className="puma-panel reveal">
              <PumaLogo height={96} />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing reference */}
      <section className="section" aria-labelledby="prices-title">
        <div className="container">
          <div className="split">
            <div className="reveal">
              <span className="eyebrow">Market reference</span>
              <h2 id="prices-title">Official fuel prices.</h2>
              <p className="lead" style={{ marginTop: "var(--space-5)" }}>
                South African fuel prices are adjusted by the Department of
                Mineral and Petroleum Resources on the first Wednesday of each
                month.
              </p>
              <p style={{ marginTop: "var(--space-4)", color: "var(--text-muted)" }}>
                These official figures are a market reference, not a KALM
                quotation. Your price depends on the factors below.
              </p>
              <ul className="factors">
                {FACTORS.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link to="/fuel-prices" className="link-arrow" style={{ marginTop: "var(--space-6)" }}>
                Price history and your area
              </Link>
            </div>
            <div className="reveal">
              <FuelPriceCard compact />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">Frequently asked</span>
            <h2>Bulk fuel supply: common questions</h2>
          </div>
          <div className="faq" style={{ marginTop: "var(--space-7)" }}>
            {MINING_FAQ.map((item) => (
              <div className="faq__item" key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section--dark section--tight">
        <div className="container">
          <div className="split split--wide-text">
            <div className="reveal">
              <h2>Have a bulk fuel requirement?</h2>
              <p style={{ marginTop: "var(--space-4)" }}>
                Send us the product, volume and delivery location and we will
                review your enquiry.
              </p>
            </div>
            <div className="reveal" style={{ display: "flex", gap: "var(--space-4)", flexWrap: "wrap" }}>
              <Link to="/request-a-quote" className="btn btn--on-dark btn--lg">
                Request a fuel quote
              </Link>
              <Link to="/supplier-enquiries" className="btn btn--ghost-on-dark btn--lg">
                Supplier onboarding
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
