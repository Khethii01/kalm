import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import PageHeader from "../components/PageHeader";
import { APPROACH_STAGES, PRINCIPLES } from "../approach";
import { breadcrumbLd } from "../seo";
import "./OurApproach.css";

export default function OurApproach() {
  return (
    <>
      <Seo
        title="Our Approach | Commodity Transaction Framework | KALM Group"
        description="KALM Group's intended commercial framework for commodity transactions: sourcing, producer engagement, product verification, buyer alignment, due diligence and contracts, and logistics coordination."
        path="/our-approach"
        image="/photos/coal-terminal.jpg"
        keywords="commodity transaction process, commodity trading due diligence, mineral offtake process, bulk commodity sourcing, product verification assay"
        jsonLd={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Our Approach", path: "/our-approach" },
          ]),
        ]}
      />

      <PageHeader
        eyebrow="Our approach"
        title="A structured approach to commodity transactions."
        intro="We take each opportunity through a defined sequence, from identifying the market to delivering the product. The emphasis throughout is on verification, due diligence and clear contracts."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Our Approach" }]}
        image="/photos/coal-terminal.jpg"
      />

      <section className="section section--tight section--alt">
        <div className="container">
          <p className="note reveal" style={{ maxWidth: 900 }}>
            This is KALM Group's intended commercial framework as we build our
            minerals and metals trading activity. It describes how we will
            approach transactions; it is not a statement that every stage is
            already operating at scale, or that any particular transaction has
            been completed.
          </p>
        </div>
      </section>

      {/* Stages */}
      <section className="section" aria-labelledby="stages-title">
        <div className="container">
          <div className="section-intro reveal">
            <div>
              <span className="eyebrow">The framework</span>
              <h2 id="stages-title">Six stages, from sourcing to delivery.</h2>
            </div>
            <p>
              Each stage has a clear purpose and a clear set of information we
              need from the counterparties involved.
            </p>
          </div>

          <ol className="stages">
            {APPROACH_STAGES.map((s) => (
              <li key={s.n} className="stage reveal">
                <div className="stage__num" aria-hidden="true">
                  {String(s.n).padStart(2, "0")}
                </div>
                <div className="stage__main">
                  <h3>
                    <span className="visually-hidden">Stage {s.n}: </span>
                    {s.title}
                  </h3>
                  <p>{s.summary}</p>
                </div>
                <div className="stage__detail">
                  <h4>What this involves</h4>
                  <ul>
                    {s.activities.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                  <h4>What we need from counterparties</h4>
                  <p>{s.counterparty}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Principles */}
      <section className="section section--dark" aria-labelledby="principles-title">
        <div className="container">
          <div className="section-intro reveal">
            <div>
              <span className="eyebrow">Principles</span>
              <h2 id="principles-title">What we hold to at every stage.</h2>
            </div>
          </div>
          <div className="principles reveal">
            {PRINCIPLES.map((p, i) => (
              <div key={p.title}>
                <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Energy note + CTA */}
      <section className="section">
        <div className="container">
          <div className="split split--wide-text">
            <div className="reveal">
              <span className="eyebrow">Fuel supply</span>
              <h2>Bulk fuel follows a simpler path.</h2>
              <p className="lead" style={{ marginTop: "var(--space-5)" }}>
                Fuel enquiries are reviewed against product, volume, delivery
                location, prevailing pricing, availability and agreed terms,
                and answered with a direct quotation.
              </p>
              <Link to="/fuel-supply-solutions" className="link-arrow" style={{ marginTop: "var(--space-6)" }}>
                Fuel Supply Solutions
              </Link>
            </div>
            <div className="approach-cta reveal">
              <h3>Ready to discuss an opportunity?</h3>
              <p>
                Tell us whether you are supplying, buying or proposing a
                partnership, and we will start at the right stage.
              </p>
              <Link to="/enquiries" className="btn btn--primary btn--lg btn--block">
                Make an enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
