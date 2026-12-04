import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import PageHeader from "../components/PageHeader";
import AppImage from "../components/AppImage";
import { SECTORS } from "../sectors";
import { breadcrumbLd } from "../seo";
import "./Industries.css";

export default function Industries() {
  return (
    <>
      <Seo
        title="Industries Served | Mining, Metals, Energy & Industry | KALM Group"
        description="How KALM Group's minerals and metals trading and energy and petroleum supply serve mining and mineral processing, metals and metallurgy, manufacturing, energy, transport and logistics, construction and industrial operations."
        path="/industries"
        image="/photos/ore-rail.jpg"
        keywords="mining commodity supply, minerals and metals trading, industrial fuel supply South Africa, commodity supply for smelters, African energy supply, bulk commodity sourcing"
        jsonLd={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
          ]),
        ]}
      />

      <PageHeader
        eyebrow="Industries served"
        title="Serving the mining, metals and energy value chain."
        intro="Our two divisions meet the same sectors from different directions: commodities that flow from producers to industry, and the energy that keeps those operations running."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Industries" }]}
        image="/photos/ore-rail.jpg"
        imagePosition="center 30%"
      />

      {/* Index */}
      <nav className="section section--tight section--alt" aria-label="Industries on this page">
        <div className="container">
          <ul className="industry-index">
            {SECTORS.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>
                  <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section className="section">
        <div className="container">
          {SECTORS.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              className={`industry ${i % 2 ? "industry--reverse" : ""}`}
              aria-labelledby={`${s.id}-title`}
            >
              <AppImage className="industry__media reveal" src={s.photo} alt={s.alt} ratio="4 / 3" />
              <div className="reveal">
                <span className="index-num">
                  {String(i + 1).padStart(2, "0")} / {String(SECTORS.length).padStart(2, "0")}
                </span>
                <h2 id={`${s.id}-title`}>{s.name}</h2>
                <p className="industry__summary">{s.summary}</p>
                <dl className="industry__divisions">
                  <div>
                    <dt>
                      <Link to="/commodity-trading">Commodity Trading</Link>
                    </dt>
                    <dd>{s.minerals}</dd>
                  </div>
                  <div>
                    <dt>
                      <Link to="/fuel-supply-solutions">Fuel Supply Solutions</Link>
                    </dt>
                    <dd>{s.energy}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--dark section--tight">
        <div className="container">
          <div className="split split--wide-text">
            <div className="reveal">
              <h2>Operate in one of these sectors?</h2>
              <p style={{ marginTop: "var(--space-4)" }}>
                Tell us whether you are supplying commodities, buying them, or
                need bulk fuel, and we will direct your enquiry to the right
                team.
              </p>
            </div>
            <div className="reveal" style={{ display: "flex", gap: "var(--space-4)", flexWrap: "wrap" }}>
              <Link to="/enquiries" className="btn btn--on-dark btn--lg">
                Make an enquiry
              </Link>
              <Link to="/request-a-quote" className="btn btn--ghost-on-dark btn--lg">
                Bulk fuel quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
