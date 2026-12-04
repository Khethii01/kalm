import { Link } from "react-router-dom";
import { FOOTER_GROUPS, NAV_CTA, SITE } from "../site";
import { KalmLogo } from "./Logo";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        {/* Closing call to action */}
        <div className="footer__cta">
          <div>
            <span className="footer__cta-kicker">Commercial enquiries</span>
            <p className="footer__cta-title">
              Fuel buyers, producers and trading partners: start a
              conversation with KALM Group.
            </p>
          </div>
          <div className="footer__cta-actions">
            <Link to={NAV_CTA.to} className="btn btn--on-dark">
              {NAV_CTA.label}
            </Link>
            <a href={`mailto:${SITE.email}`} className="btn btn--ghost-on-dark">
              {SITE.email}
            </a>
          </div>
        </div>

        <div className="footer__grid">
          <div className="footer__brand">
            <KalmLogo variant="on-dark" height={54} />
            <p className="footer__tagline">{SITE.tagline}</p>
            <p>
              A South African registered company supplying bulk fuel and
              lubricants, and developing minerals and metals trading.
            </p>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <nav key={group.heading} aria-label={`Footer: ${group.heading}`}>
              <h2 className="footer__heading">{group.heading}</h2>
              <ul className="footer__links">
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="footer__heading">Registered details</h2>
            <address className="footer__contact">
              {SITE.name}
              <br />
              Reg. No. {SITE.registrationNumber}
              <br />
              {SITE.location}
              <br />
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </address>
          </div>
        </div>

        <div className="footer__bottom">
          <span className="footer__reg">
            © {year} {SITE.name}. All rights reserved.
          </span>
          <div className="footer__legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
            <a href="/photos/CREDITS.md" target="_blank" rel="noreferrer">
              Image Credits
            </a>
          </div>
        </div>

        <p className="footer__credit">Developed by Modura Technologies</p>
      </div>
    </footer>
  );
}
