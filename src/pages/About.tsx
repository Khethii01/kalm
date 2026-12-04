import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import PageHeader from "../components/PageHeader";
import AppImage from "../components/AppImage";
import { SITE } from "../site";
import { breadcrumbLd } from "../seo";
import "./About.css";

const MODEL = [
  {
    title: "Fuel Supply & Lubricants",
    text: "Bulk supply of diesel, petrol, industrial fuels and lubricants to commercial and industrial customers, supported by a strategic commercial relationship with Puma Energy.",
    to: "/fuel-supply-solutions",
  },
  {
    title: "Commodity Trading",
    text: "Sourcing, marketing and trading bulk mineral commodities. KALM acts as an intermediary that connects qualified upstream supply with commercial and downstream buyers, and coordinates the transaction between them.",
    to: "/commodity-trading",
  },
];

const TODAY = {
  existing: [
    "Registered South African company",
    "Commercial focus on bulk petroleum supply",
    "Strategic commercial relationship with Puma Energy supporting fuel supply",
    "Supply of the Puma lubricants range",
  ],
  developing: [
    "Minerals and metals trading in chrome, copper, manganese and coal",
    "Relationships with qualified producers and buyers",
    "Logistics, inspection and finance partnerships for commodity transactions",
    "Strategic supply relationships in the South African energy market",
  ],
};

const RELATIONSHIPS = [
  {
    title: "Producers",
    text: "Mines, processors and established sellers that can supply verified product consistently.",
  },
  {
    title: "Buyers",
    text: "Smelters, refiners, traders and manufacturers with defined commodity requirements.",
  },
  {
    title: "Industrial customers",
    text: "Mining, transport, construction and industrial operations that rely on dependable energy supply.",
  },
  {
    title: "Logistics partners",
    text: "Road, rail, port, shipping and inspection providers that move product from source to market.",
  },
];

export default function About() {
  return (
    <>
      <Seo
        title="About KALM Group | African Commodity Trading & Strategic Supply"
        description="KALM Group (Pty) Ltd is a South African registered company developing commercial opportunities across minerals and metals trading, and energy and petroleum supply."
        path="/about"
        image="/photos/port-saldanha.jpg"
        keywords="KALM Group, African commodity trading company, South African commodity trader, minerals and metals trading, energy supply South Africa"
        jsonLd={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about" },
          ]),
        ]}
      />

      <PageHeader
        eyebrow="About us"
        title="An emerging African commodity trading and strategic supply company."
        intro="KALM Group is a South African registered company developing commercial opportunities across commodity trading, energy and industrial supply."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "About Us" }]}
        image="/photos/port-saldanha.jpg"
      />

      {/* Overview */}
      <section className="section">
        <div className="container">
          <div className="split split--wide-text">
            <div className="reveal">
              <span className="eyebrow">Company overview</span>
              <h2>From energy supply to commodity trading.</h2>
            </div>
            <div className="reveal">
              <p className="lead">
                KALM began with a commercial focus on bulk petroleum supply for
                mining, transport and industrial customers. We are now expanding
                into the sourcing, marketing and trading of bulk mineral
                commodities.
              </p>
              <p style={{ marginTop: "var(--space-4)", color: "var(--text-muted)" }}>
                The two activities serve the same ecosystem. The operations that
                consume fuel are the same mines, smelters and industrial
                businesses that produce and buy mineral commodities. Building
                both divisions lets us engage across that value chain.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Business model */}
      <section className="section section--alt" aria-labelledby="model-title">
        <div className="container">
          <div className="section-intro reveal">
            <div>
              <span className="eyebrow">Business model</span>
              <h2 id="model-title">Two divisions.</h2>
            </div>
            <p>
              In commodities, KALM is a trading intermediary: we do not own mines
              or consume the commodities we trade. In energy, we supply fuel and
              lubricants to commercial customers.
            </p>
          </div>
          <div className="model reveal">
            {MODEL.map((m, i) => (
              <Link key={m.title} to={m.to} className="model__item">
                <span className="index-num">DIVISION {String(i + 1).padStart(2, "0")}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
                <span className="card__link">Learn more</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Where we are today */}
      <section className="section" aria-labelledby="today-title">
        <div className="container">
          <div className="section-intro reveal">
            <div>
              <span className="eyebrow">Where we are today</span>
              <h2 id="today-title">What is in place, and what we are building.</h2>
            </div>
            <p>
              We are clear about the difference between our existing activities
              and our planned expansion.
            </p>
          </div>
          <div className="today reveal">
            <div className="today__col">
              <h3>
                <span className="tag tag--active">In place</span>
              </h3>
              <ul>
                {TODAY.existing.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="today__col">
              <h3>
                <span className="tag tag--developing">Developing</span>
              </h3>
              <ul>
                {TODAY.developing.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic direction + African focus */}
      <section className="section section--dark" aria-labelledby="direction-title">
        <div className="container">
          <div className="split">
            <div className="reveal">
              <span className="eyebrow">Strategic direction</span>
              <h2 id="direction-title">Focused on Africa's resource economy.</h2>
              <p className="lead" style={{ marginTop: "var(--space-5)" }}>
                Southern Africa is a leading global source of chrome, manganese,
                copper and coal. We want to help that supply reach regional and
                international buyers through structured, verifiable transactions.
              </p>
              <p style={{ marginTop: "var(--space-4)" }}>
                Our focus is on commodities with deep and established demand,
                supporting intra-African trade, local beneficiation and access to
                international markets.
              </p>
            </div>
            <div className="reveal">
              <AppImage
                className="media"
                src="/photos/ore-rail.jpg"
                alt="Loaded ore trains and conveyors at a mine in the Northern Cape, South Africa."
                ratio="4 / 3"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy + relationships */}
      <section className="section" aria-labelledby="philosophy-title">
        <div className="container">
          <div className="section-intro reveal">
            <div>
              <span className="eyebrow">Commercial philosophy</span>
              <h2 id="philosophy-title">Relationships before transactions.</h2>
            </div>
            <p>
              Commodity trading depends on trust between people who may never
              meet. We build it through verification, transparency and doing what
              we say we will do.
            </p>
          </div>
          <div className="relationships reveal">
            {RELATIONSHIPS.map((r) => (
              <div key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="section section--alt" aria-labelledby="vision-title">
        <div className="container container--narrow text-center reveal">
          <span className="eyebrow" style={{ justifyContent: "center" }}>
            Long-term vision
          </span>
          <h2 id="vision-title">
            To become a trusted African partner connecting the continent's
            resources and energy with the markets that need them.
          </h2>
          <p className="lead" style={{ marginTop: "var(--space-5)" }}>
            We will grow deliberately, one verified relationship at a time.
          </p>
        </div>
      </section>

      {/* Registered details */}
      <section className="section">
        <div className="container container--narrow">
          <div className="section-head section-head--center">
            <span className="eyebrow">Company information</span>
            <h2>Registered details</h2>
          </div>
          <dl className="registered">
            {[
              ["Registered name", SITE.name],
              ["Registration number", SITE.registrationNumber],
              ["Country of registration", SITE.location],
              ["Website", SITE.domain],
              ["Email", SITE.email],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>
                  {k === "Email" ? (
                    <a href={`mailto:${v}`}>{v}</a>
                  ) : k === "Website" ? (
                    <a href={SITE.url}>{v}</a>
                  ) : (
                    v
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div style={{ marginTop: "var(--space-7)", display: "flex", gap: "var(--space-4)", flexWrap: "wrap", justifyContent: "center" }}>
            <Link to="/enquiries" className="btn btn--primary">
              Make an enquiry
            </Link>
            <Link to="/contact" className="btn btn--secondary">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
