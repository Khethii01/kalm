import Seo from "../components/Seo";
import PageHeader from "../components/PageHeader";
import Icon from "../components/Icon";
import CtaBand from "../components/CtaBand";
import { breadcrumbLd, serviceLd } from "../seo";
import { SITE } from "../site";

/** The mined commodities KALM Group sources and trades. */
const COMMODITIES = [
  {
    id: "chrome",
    name: "Chrome concentrate",
    body: "Chromite concentrate is the primary feed for ferrochrome, the alloy that gives stainless steel its corrosion resistance.",
  },
  {
    id: "coal",
    name: "Coal",
    body: "Thermal and industrial coal used for energy, steam raising and process heat in industrial and manufacturing operations.",
  },
  {
    id: "copper",
    name: "Copper",
    body: "Copper concentrate and cathode for electrical, construction, energy and advanced manufacturing value chains.",
  },
  {
    id: "manganese",
    name: "Manganese",
    body: "Manganese ore, an essential input for steelmaking and a growing raw material for battery and energy technologies.",
  },
] as const;

const ACTIVITIES = [
  {
    icon: "pickaxe",
    title: "Mined commodity procurement & trading",
    body: "We source and purchase bulk industrial commodities, including chrome concentrate, coal, copper and manganese, as foundational raw inputs for our commercial portfolio.",
  },
  {
    icon: "factory",
    title: "Industrial application & trading",
    body: "These raw commodities are used directly within our downstream operations, our industrial logistics supply chains and our bulk commodity trading activities.",
  },
  {
    icon: "handshake",
    title: "Value-chain relevance",
    body: "We aim to establish formal off-take agreements, secure supply chain stability and connect directly with upstream producers, supporting African mineral beneficiation and intra-continental trade.",
  },
] as const;

/** What a producer should send us so we can assess an off-take opportunity. */
const PRODUCER_DETAILS = [
  "Commodity and grade or specification",
  "Recent assay or quality certificate",
  "Available monthly volume",
  "Mine or stockpile location",
  "Collection point or delivery terms",
  "Contract length you are looking for",
];

const MAILTO = `mailto:${SITE.email}?subject=${encodeURIComponent(
  "Commodity trading enquiry"
)}`;

export default function CommodityTrading() {
  return (
    <>
      <Seo
        title="Commodity Trading | Chrome, Coal, Copper & Manganese | KALM Group"
        description="KALM Group is a downstream buyer and trader of mined commodities in South Africa, sourcing chrome concentrate, coal, copper and manganese and seeking off-take agreements with upstream producers."
        path="/commodity-trading"
        keywords="commodity trading South Africa, chrome concentrate buyer, coal buyer South Africa, manganese ore buyer, copper concentrate buyer, mineral off-take agreements, downstream industrial buyer"
        jsonLd={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Commodity Trading", path: "/commodity-trading" },
          ]),
          serviceLd({
            name: "Mined commodity procurement and trading",
            description:
              "Procurement and trading of bulk industrial commodities, including chrome concentrate, coal, copper and manganese, through off-take agreements with upstream producers.",
            serviceType: "Commodity trading",
            area: "Africa",
          }),
        ]}
      />

      <PageHeader
        eyebrow="Commodity trading"
        title="A downstream buyer and trader of mined commodities."
        intro="KALM Group acts directly as a downstream consumer and trader of mined materials. We source bulk industrial commodities from upstream producers for use in our operations, supply chains and trading activities."
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Commodity Trading" },
        ]}
      />

      {/* What we do */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What we do</span>
            <h2>Our place on the demand side of the mining value chain.</h2>
          </div>
          <div className="grid grid--3" style={{ marginTop: "var(--space-7)" }}>
            {ACTIVITIES.map((a) => (
              <div key={a.title} className="card">
                <span className="card__icon">
                  <Icon name={a.icon} />
                </span>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commodities */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Commodities</span>
            <h2>The mined materials we buy and trade.</h2>
            <p>
              We focus on four bulk industrial commodities that feed steel,
              energy, construction and manufacturing value chains.
            </p>
          </div>
          <div className="grid grid--4" style={{ marginTop: "var(--space-7)" }}>
            {COMMODITIES.map((c) => (
              <div key={c.id} id={c.id} className="card">
                <h3>{c.name}</h3>
                <p>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For producers */}
      <section className="section">
        <div className="container">
          <div className="section-head" style={{ maxWidth: 720 }}>
            <span className="eyebrow">For producers</span>
            <h2>Looking for an off-take partner?</h2>
            <p className="lead" style={{ marginTop: "var(--space-5)" }}>
              We want to build long-term, formal off-take relationships with
              mines and upstream producers. Tell us about your product and we
              will review the opportunity.
            </p>
          </div>

          <ul
            className="grid grid--3"
            style={{ gap: "var(--space-4)", marginTop: "var(--space-7)" }}
            aria-label="Details to include in a producer enquiry"
          >
            {PRODUCER_DETAILS.map((d) => (
              <li
                key={d}
                className="card"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--space-3)",
                  padding: "var(--space-5)",
                }}
              >
                <span
                  style={{
                    color: "var(--navy)",
                    display: "inline-flex",
                    flexShrink: 0,
                  }}
                >
                  <Icon name="check" size={20} />
                </span>
                <span style={{ fontWeight: 600, color: "var(--navy)" }}>
                  {d}
                </span>
              </li>
            ))}
          </ul>

          <p
            style={{
              marginTop: "var(--space-7)",
              padding: "var(--space-5)",
              borderLeft: "3px solid var(--slate)",
              background: "var(--cool-grey)",
              borderRadius: "var(--radius)",
              color: "var(--text-muted)",
              fontSize: "0.98rem",
            }}
          >
            Every purchase is subject to product specification and independent
            assay, available volumes, logistics, compliance and due diligence
            checks, and agreed commercial terms. We do not publish purchase
            prices on this website. Send your details to{" "}
            <a href={MAILTO} style={{ textDecoration: "underline" }}>
              {SITE.email}
            </a>
            .
          </p>
        </div>
      </section>

      <CtaBand
        title="Supplying chrome, coal, copper or manganese?"
        text="Share your commodity, specification, volumes and location and we will come back to you about a potential off-take arrangement."
        primaryLabel="Contact us"
        primaryTo="/contact"
      />
    </>
  );
}
