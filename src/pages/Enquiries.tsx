import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Seo from "../components/Seo";
import PageHeader from "../components/PageHeader";
import CommodityEnquiryForm, { PATHWAYS, type Pathway } from "../components/CommodityEnquiryForm";
import { breadcrumbLd } from "../seo";
import { SITE } from "../site";
import "./Enquiries.css";

const ORDER: Pathway[] = ["supplier", "buyer", "trader", "partnership"];
const isPathway = (v: string | null): v is Pathway => !!v && (ORDER as string[]).includes(v);

/** Fuel and lubricant enquiries use the detailed quote form. */
const QUOTE_ROUTES = [
  {
    short: "I need fuel",
    label: "Bulk fuel",
    desc: "Diesel, petrol and industrial fuels for your operation.",
    to: "/request-a-quote",
  },
  {
    short: "I need lubricants",
    label: "Lubricants",
    desc: "Puma engine, hydraulic, gear and industrial oils and greases.",
    to: "/request-a-quote?product=lubricants",
  },
];

export default function Enquiries() {
  const [params, setParams] = useSearchParams();
  // Start from a fixed value so the pre-rendered HTML matches the first client
  // render, then apply ?type= after mount.
  const [pathway, setPathway] = useState<Pathway>("supplier");
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = params.get("type");
    if (isPathway(t)) setPathway(t);
  }, [params]);

  function choose(p: Pathway) {
    setPathway(p);
    setParams({ type: p }, { replace: true, preventScrollReset: true });
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <Seo
        title="Enquiries | Fuel, Lubricants & Commodity Trading | KALM Group"
        description="Send KALM Group an enquiry about bulk fuel, lubricants, selling or buying mineral commodities, commodity trading or a strategic partnership."
        path="/enquiries"
        keywords="bulk fuel enquiry, lubricants quote, commodity enquiries, sell chrome concentrate, buy manganese ore, coal suppliers South Africa, mineral offtake enquiry"
        jsonLd={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Enquiries", path: "/enquiries" },
          ]),
        ]}
      />

      <PageHeader
        eyebrow="Enquiries"
        title="How can we help?"
        intro="Choose the option that fits your enquiry. Every submission goes to our commercial team and is answered by email."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Enquiries" }]}
      />

      {/* Route selector */}
      <section className="section section--tight section--alt" aria-labelledby="routes-title">
        <div className="container">
          <div className="route-group">
            <h2 id="routes-title" className="route-group__title">
              Fuel and lubricants
            </h2>
            <div className="pathway-grid pathway-grid--2">
              {QUOTE_ROUTES.map((r) => (
                <Link key={r.to} to={r.to} className="pathway pathway--link">
                  <span className="pathway__short">{r.short}</span>
                  <span className="pathway__label">{r.label}</span>
                  <span className="pathway__desc">{r.desc} Opens the quote form.</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="route-group">
            <h2 className="route-group__title">Commodities and partnerships</h2>
            <div className="pathway-grid">
              {ORDER.map((p) => (
                <button
                  key={p}
                  type="button"
                  className={`pathway ${pathway === p ? "is-selected" : ""}`}
                  aria-pressed={pathway === p}
                  onClick={() => choose(p)}
                >
                  <span className="pathway__short">{PATHWAYS[p].short}</span>
                  <span className="pathway__label">{PATHWAYS[p].label}</span>
                  <span className="pathway__desc">{PATHWAYS[p].description}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Commodity / partnership form */}
      <section className="section" aria-labelledby="form-title">
        <div className="container">
          <div className="hub-layout" ref={formRef}>
            <div className="hub-layout__aside">
              <span className="eyebrow">{PATHWAYS[pathway].label}</span>
              <h2 id="form-title">{PATHWAYS[pathway].short}.</h2>
              <p className="lead" style={{ marginTop: "var(--space-4)" }}>
                {PATHWAYS[pathway].description}
              </p>
              <ul className="ruled" style={{ marginTop: "var(--space-6)" }}>
                <li>
                  <strong>Looking for fuel or lubricants?</strong>
                  <p>
                    Use the{" "}
                    <Link to="/request-a-quote" style={{ textDecoration: "underline" }}>
                      quote form
                    </Link>{" "}
                    so we get your product, volume and delivery details.
                  </p>
                </li>
                <li>
                  <strong>Verification</strong>
                  <p>Commodity opportunities are subject to product verification, due diligence and contractual agreement.</p>
                </li>
                <li>
                  <strong>Direct email</strong>
                  <p>
                    <a href={`mailto:${SITE.email}`} style={{ textDecoration: "underline" }}>
                      {SITE.email}
                    </a>
                  </p>
                </li>
              </ul>
            </div>
            <div>
              <CommodityEnquiryForm pathway={pathway} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
