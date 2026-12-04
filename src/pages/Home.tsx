import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import AppImage from "../components/AppImage";
import { PumaLogo } from "../components/Logo";
import FuelPriceCard from "../components/FuelPriceCard";
import MarketStrip from "../components/MarketStrip";
import { COMMODITIES, STATUS_INFO } from "../commodities";
import { SECTORS } from "../sectors";
import { APPROACH_STAGES } from "../approach";
import { ENQUIRY_PATHS } from "../enquiryPaths";
import { SITE } from "../site";
import "./Home.css";

const DIVISIONS = [
  {
    index: "01",
    name: "Fuel Supply Solutions",
    status: "Established",
    photo: "/photos/mining.jpg",
    alt: "A haul truck working in an open-pit mine.",
    text: "Bulk diesel, petrol and industrial fuels for mining, transport, construction and industrial customers, supported by a strategic commercial relationship with Puma Energy.",
    items: ["Diesel", "Petrol", "Industrial fuels", "Recurring and once-off supply"],
    to: "/fuel-supply-solutions",
    cta: "Explore Fuel Supply",
  },
  {
    index: "02",
    name: "Lubricants",
    status: "Puma range",
    photo: "/photos/construction.jpg",
    alt: "Earthmoving equipment at work on a construction site.",
    text: "Engine, hydraulic, gear, industrial and marine lubricants and greases from the Puma range, matched to your equipment and application.",
    items: ["Engine oils", "Hydraulic oils", "Gear oils", "Greases"],
    to: "/lubricants",
    cta: "Explore Lubricants",
  },
  {
    index: "03",
    name: "Commodity Trading",
    status: "Expanding",
    photo: "/photos/open-pit-mine.jpg",
    alt: "The Palabora open-pit copper mine in Limpopo, South Africa.",
    text: "Sourcing, marketing and trading of bulk mineral commodities, connecting upstream producers with commercial and downstream buyers.",
    items: ["Chrome concentrate", "Copper", "Manganese ore", "Coal"],
    to: "/commodity-trading",
    cta: "Explore Commodity Trading",
  },
];

export default function Home() {
  return (
    <>
      <Seo
        title="KALM Group | Bulk Fuel, Lubricants & Commodity Trading South Africa"
        description="KALM Group supplies bulk diesel, petrol, industrial fuels and Puma lubricants to South African industry, and trades chrome, copper, manganese and coal."
        path="/"
        keywords="bulk fuel supply South Africa, industrial fuel supply South Africa, Puma lubricants supplier, African commodity trading company, minerals and metals trading, bulk commodity sourcing, mining commodity supply, chrome concentrate suppliers, industrial fuel supply South Africa, African energy supply"
      />

      {/* Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__media" aria-hidden="true">
          <img
            src="/photos/port-saldanha.jpg"
            alt=""
            loading="eager"
            decoding="async"
          />
        </div>
        <div className="container hero__inner">
          <span className="eyebrow">Fuel Supply · Lubricants · Commodity Trading</span>
          <h1 id="hero-title">Connecting African Resources to Global Markets.</h1>
          <p className="hero__sub">
            Bulk fuel and lubricants supply for industry, and minerals and metals
            trading across African and international markets.
          </p>
          <div className="hero__actions">
            <Link to="/enquiries" className="btn btn--on-dark btn--lg">
              Make an enquiry
            </Link>
            <Link to="/fuel-supply-solutions" className="btn btn--ghost-on-dark btn--lg">
              Fuel Supply
            </Link>
            <Link to="/commodity-trading" className="btn btn--ghost-on-dark btn--lg">
              Commodity Trading
            </Link>
          </div>
        </div>

        <div className="container">
          <dl className="hero__facts">
            <div>
              <dt>Fuel &amp; Lubricants</dt>
              <dd>Diesel · Petrol · Industrial fuels · Puma lubricants</dd>
            </div>
            <div>
              <dt>Commodity Trading</dt>
              <dd>Chrome · Copper · Manganese · Coal</dd>
            </div>
            <div>
              <dt>Registered in South Africa</dt>
              <dd>Reg. No. {SITE.registrationNumber}</dd>
            </div>
          </dl>
        </div>
        <p className="hero__credit">Saldanha Bay bulk ore terminal, Western Cape</p>
      </section>

      <MarketStrip lead="fx" />

      {/* Who we are */}
      <section className="section">
        <div className="container">
          <div className="split split--wide-text">
            <div className="reveal">
              <span className="eyebrow">Who we are</span>
              <h2>A South African fuel supply and commodity trading company.</h2>
            </div>
            <div className="reveal">
              <p className="lead">
                KALM Group supplies bulk fuel and lubricants to industry and is
                building a minerals and metals trading business that connects
                producers with buyers.
              </p>
              <p style={{ marginTop: "var(--space-4)", color: "var(--text-muted)" }}>
                Our existing commercial focus is bulk fuel and lubricant supply
                for mining, transport, construction and industrial customers.
                Our commodity trading activity is expanding, and every commodity
                opportunity is subject to product verification, due diligence
                and contractual agreement.
              </p>
              <Link to="/about" className="link-arrow" style={{ marginTop: "var(--space-6)" }}>
                About KALM Group
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Divisions */}
      <section className="section section--alt" aria-labelledby="divisions-title">
        <div className="container">
          <div className="section-intro reveal">
            <div>
              <span className="eyebrow">What we do</span>
              <h2 id="divisions-title">Fuel, lubricants and commodities.</h2>
            </div>
            <p>
              All three serve the same customers: the mining, industrial and
              energy operations that drive African economies.
            </p>
          </div>

          <div className="divisions">
            {DIVISIONS.map((d) => (
              <article key={d.index} className="division reveal">
                <AppImage className="division__media" src={d.photo} alt={d.alt} ratio="16 / 9" />
                <div className="division__body">
                  <div className="division__meta">
                    <span className="index-num">DIVISION {d.index}</span>
                    <span className="division__status">{d.status}</span>
                  </div>
                  <h3>{d.name}</h3>
                  <p>{d.text}</p>
                  <ul className="division__items">
                    {d.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                  <Link to={d.to} className="link-arrow">
                    {d.cta}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Fuel prices */}
      <section className="section" aria-labelledby="prices-title">
        <div className="container">
          <div className="price-band">
            <div className="reveal">
              <span className="eyebrow">Fuel prices</span>
              <h2 id="prices-title">This month's official fuel prices.</h2>
              <p className="lead" style={{ marginTop: "var(--space-5)" }}>
                The market reference, updated on the first Wednesday of every
                month. Ask us for a quotation that reflects your volume and
                delivery location.
              </p>
              <div className="price-band__actions">
                <Link to="/request-a-quote" className="btn btn--primary">
                  Request a fuel quote
                </Link>
                <Link to="/fuel-prices" className="link-arrow">
                  Price history and your area
                </Link>
              </div>
            </div>
            <div className="reveal">
              <FuelPriceCard compact />
            </div>
          </div>
        </div>
      </section>

      {/* Commodity portfolio */}
      <section className="section section--alt" aria-labelledby="portfolio-title">
        <div className="container">
          <div className="section-intro reveal">
            <div>
              <span className="eyebrow">Commodity portfolio</span>
              <h2 id="portfolio-title">Our initial commodity interests.</h2>
            </div>
            <p>
              We focus on bulk commodities where southern Africa is a leading
              global source. Other commercially viable mineral commodities will
              be considered as opportunities develop.
            </p>
          </div>

          <div className="portfolio">
            {COMMODITIES.map((c) => {
              const s = STATUS_INFO[c.status];
              return (
                <Link
                  key={c.id}
                  to={`/commodity-trading#${c.id}`}
                  className="portfolio__item reveal"
                >
                  <AppImage className="portfolio__media" src={c.photo} alt={c.alt} ratio="4 / 3" />
                  <div className="portfolio__body">
                    <span className={`tag ${s.tagClass}`}>{s.label}</span>
                    <h3>{c.name}</h3>
                    <p>{c.summary}</p>
                    <span className="card__link">Commodity profile</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section" aria-labelledby="industries-title">
        <div className="container">
          <div className="section-intro reveal">
            <div>
              <span className="eyebrow">Industries served</span>
              <h2 id="industries-title">Across the mining, metals and energy value chain.</h2>
            </div>
            <p>
              From the producers we source from to the smelters, manufacturers
              and industrial operations we aim to supply.
            </p>
          </div>

          <ul className="sector-list reveal">
            {SECTORS.map((s, i) => (
              <li key={s.id}>
                <Link to={`/industries#${s.id}`} className="sector-list__link">
                  <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="sector-list__name">{s.name}</span>
                  <span className="sector-list__text">{s.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Commercial approach */}
      <section className="section section--dark" aria-labelledby="approach-title">
        <div className="container">
          <div className="section-intro reveal">
            <div>
              <span className="eyebrow">Our commercial approach</span>
              <h2 id="approach-title">A structured framework for every transaction.</h2>
            </div>
            <p>
              Our intended commercial framework takes each opportunity from
              sourcing through verification, contracting and delivery.
            </p>
          </div>

          <ol className="approach-strip reveal">
            {APPROACH_STAGES.map((s) => (
              <li key={s.n}>
                <span className="index-num">{String(s.n).padStart(2, "0")}</span>
                <span className="approach-strip__title">{s.title}</span>
              </li>
            ))}
          </ol>
          <Link to="/our-approach" className="link-arrow" style={{ marginTop: "var(--space-7)" }}>
            Our approach in detail
          </Link>
        </div>
      </section>

      {/* Strategic partnerships */}
      <section className="section" aria-labelledby="partners-title">
        <div className="container">
          <div className="split">
            <div className="reveal">
              <span className="eyebrow">Strategic partnerships</span>
              <h2 id="partners-title">Built on long-term commercial relationships.</h2>
              <p className="lead" style={{ marginTop: "var(--space-5)" }}>
                We are seeking qualified producer and buyer partnerships, and
                developing strategic supply relationships with logistics,
                finance and industrial partners.
              </p>
            </div>
            <div className="partner-panel reveal">
              <div className="partner-panel__logo">
                <PumaLogo height={56} />
              </div>
              <div>
                <span className="index-num">ENERGY &amp; PETROLEUM</span>
                <h3 style={{ marginTop: "var(--space-2)" }}>Puma Energy</h3>
                <p>
                  KALM Group has a strategic commercial relationship with Puma
                  Energy that supports its fuel supply activities. KALM is an
                  independent company, and the relationship operates within the
                  scope agreed with Puma Energy.
                </p>
                <Link to="/fuel-supply-solutions" className="card__link">
                  Fuel Supply Solutions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Market connectivity band */}
      <section className="connect-band" aria-labelledby="connect-title">
        <div className="connect-band__media" aria-hidden="true">
          <img src="/photos/container-port.jpg" alt="" decoding="async" />
        </div>
        <div className="container connect-band__inner reveal">
          <span className="eyebrow">Market connectivity</span>
          <h2 id="connect-title">From African producers to regional and international buyers.</h2>
          <p>
            Commodities create value when they reach the right market. We work to
            align product, specification, logistics and buyer requirements so
            that supply can move with confidence.
          </p>
        </div>
      </section>

      {/* Enquiry pathways */}
      <section className="section section--alt" aria-labelledby="enquire-title">
        <div className="container">
          <div className="section-intro reveal">
            <div>
              <span className="eyebrow">Commercial enquiries</span>
              <h2 id="enquire-title">How to engage with KALM.</h2>
            </div>
            <p>
              Choose the route that fits your enquiry. Each one goes directly to
              our commercial team at {SITE.email}.
            </p>
          </div>

          <div className="paths reveal">
            {ENQUIRY_PATHS.map((p) => (
              <Link key={p.id} to={p.to} className="paths__item">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <span className="card__link">{p.cta}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
