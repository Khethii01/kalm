import { useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import PageHeader from "../components/PageHeader";
import MarketStrip from "../components/MarketStrip";
import AppImage from "../components/AppImage";
import CommodityEnquiryForm, { type Pathway } from "../components/CommodityEnquiryForm";
import { COMMODITIES, STATUS_INFO, type CommodityStatus } from "../commodities";
import { breadcrumbLd, serviceLd } from "../seo";
import "./CommodityTrading.css";

const ROLES = [
  {
    title: "For producers",
    text: "Mines, processors and established sellers looking for reliable, long-term offtake relationships with buyers who know what they need.",
  },
  {
    title: "For buyers",
    text: "Smelters, refiners, manufacturers and industrial users looking for verified supply that matches their specification.",
  },
  {
    title: "For trading partners",
    text: "Trading houses and intermediaries interested in co-operating on structured transactions in African commodities.",
  },
];

export default function CommodityTrading() {
  const [pathway, setPathway] = useState<Pathway>("supplier");

  return (
    <>
      <Seo
        title="Commodity Trading | Chrome, Copper, Manganese & Coal | KALM Group"
        description="KALM Group's Minerals & Metals division sources, markets and trades bulk mineral commodities: chrome concentrate, copper concentrate and cathodes, manganese ore, and thermal and industrial coal."
        path="/commodity-trading"
        keywords="minerals and metals trading, chrome concentrate suppliers, copper trading Africa, manganese ore trading, bulk commodity sourcing, mining commodity supply, coal trading South Africa, African commodity trading company"
        jsonLd={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Commodity Trading", path: "/commodity-trading" },
          ]),
          serviceLd({
            name: "Minerals and metals trading",
            description:
              "Sourcing, marketing and trading of bulk mineral commodities, including chrome concentrate, copper concentrate and cathodes, manganese ore, and thermal and industrial coal, connecting upstream producers with commercial and downstream buyers.",
            serviceType: "Commodity trading",
            area: "Africa",
          }),
        ]}
      />

      <PageHeader
        eyebrow="Commodity Trading · Minerals & Metals"
        title="Sourcing and trading Africa's bulk mineral commodities."
        intro="KALM Group is expanding into the sourcing, marketing, trading and supply of bulk mineral commodities. We intend to facilitate structured transactions that connect upstream producers with commercial and downstream buyers."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Commodity Trading" }]}
        image="/photos/open-pit-mine.jpg"
      >
        <a href="#enquiry" className="btn btn--on-dark btn--lg">
          Submit a commodity enquiry
        </a>
        <a href="#commodities" className="btn btn--ghost-on-dark btn--lg">
          View commodities
        </a>
      </PageHeader>

      <MarketStrip lead="commodities" />

      {/* Role in the value chain */}
      <section className="section">
        <div className="container">
          <div className="section-intro reveal">
            <div>
              <span className="eyebrow">Our role</span>
              <h2>Connecting supply with demand.</h2>
            </div>
            <p>
              We act as a commodity trading intermediary. We are not a mine
              owner or an end user of these commodities. Our role is to match
              qualified supply with genuine demand, and to structure and
              coordinate the transaction between them.
            </p>
          </div>

          <div className="roles reveal">
            {ROLES.map((r) => (
              <div key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commodity status legend */}
      <section className="section section--alt section--tight" id="commodities">
        <div className="container">
          <div className="status-legend reveal">
            <div>
              <span className="eyebrow">Where we stand</span>
              <h2 className="status-legend__title">Commodity status</h2>
              <p>
                Each commodity below is labelled so that you can see where KALM
                stands today.
              </p>
            </div>
            <dl>
              {(Object.keys(STATUS_INFO) as CommodityStatus[]).map((k) => (
                <div key={k}>
                  <dt>
                    <span className={`tag ${STATUS_INFO[k].tagClass}`}>{STATUS_INFO[k].label}</span>
                  </dt>
                  <dd>{STATUS_INFO[k].description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Commodity sections */}
      {COMMODITIES.map((c, i) => {
        const s = STATUS_INFO[c.status];
        return (
          <section
            key={c.id}
            id={c.id}
            className={`section commodity ${i % 2 ? "section--alt" : ""}`}
            aria-labelledby={`${c.id}-title`}
          >
            <div className="container">
              <div className={`split ${i % 2 ? "split--reverse" : ""}`}>
                <div className="reveal">
                  <AppImage className="media" src={c.photo} alt={c.alt} ratio="4 / 3" />
                </div>
                <div className="reveal">
                  <div className="commodity__meta">
                    <span className="index-num">{String(i + 1).padStart(2, "0")} / {String(COMMODITIES.length).padStart(2, "0")}</span>
                    <span className={`tag ${s.tagClass}`}>{s.label}</span>
                  </div>
                  <h2 id={`${c.id}-title`}>{c.name}</h2>
                  <p className="lead" style={{ marginTop: "var(--space-4)" }}>
                    {c.summary}
                  </p>
                  <p style={{ marginTop: "var(--space-4)", color: "var(--text-muted)" }}>
                    {c.overview}
                  </p>
                </div>
              </div>

              <div className="commodity__details reveal">
                <div>
                  <h3>Typical applications</h3>
                  <ul>
                    {c.applications.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Potential buyer markets</h3>
                  <ul>
                    {c.buyerMarkets.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Sourcing and procurement</h3>
                  <p>{c.sourcing}</p>
                </div>
                <div>
                  <h3>Specifications for an enquiry</h3>
                  <ul>
                    {c.specifications.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Other commodities + verification note */}
      <section className="section section--dark section--tight">
        <div className="container">
          <div className="split split--wide-text">
            <div className="reveal">
              <span className="eyebrow">Other commodities</span>
              <h2>Other commercially viable mineral commodities.</h2>
            </div>
            <div className="reveal">
              <p>
                Our initial focus is on the four commodities above. We will
                consider other mineral commodities as opportunities develop,
                where there is verifiable supply and genuine buyer demand.
              </p>
              <p style={{ marginTop: "var(--space-4)" }}>
                All commodity opportunities are subject to product verification,
                due diligence and contractual agreement. KALM does not publish
                commodity prices, stock or available volumes.{" "}
                <Link to="/our-approach" className="link-arrow">
                  Our approach
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry form */}
      <section className="section" id="enquiry" aria-labelledby="enquiry-title">
        <div className="container">
          <div className="enquiry-layout">
            <div className="enquiry-layout__aside reveal">
              <span className="eyebrow">Commodity enquiry</span>
              <h2 id="enquiry-title">Tell us what you have, or what you need.</h2>
              <p className="lead" style={{ marginTop: "var(--space-5)" }}>
                Producers, buyers and trading partners can use this form.
                Indicative details are enough to start.
              </p>
              <ul className="ruled" style={{ marginTop: "var(--space-6)" }}>
                <li>
                  <strong>What happens next</strong>
                  <p>We review the enquiry and respond by email, usually with questions about specification, volumes or documentation.</p>
                </li>
                <li>
                  <strong>Verification</strong>
                  <p>We may ask for assay results, company registration and evidence of the right to sell, or a buyer's specification.</p>
                </li>
                <li>
                  <strong>Bulk fuel instead?</strong>
                  <p>
                    Use the <Link to="/request-a-quote" style={{ textDecoration: "underline" }}>fuel quote form</Link>.
                  </p>
                </li>
              </ul>
            </div>
            <div className="reveal">
              <CommodityEnquiryForm pathway={pathway} onPathwayChange={setPathway} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
