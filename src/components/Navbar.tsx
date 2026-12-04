import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { MENU_GROUPS, NAV_CTA, NAV_ITEMS, SITE } from "../site";
import { KalmLogo } from "./Logo";
import "./Navbar.css";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Site header.
 *  - Desktop: the logo, six centred tabs (plain links, no dropdowns) and the
 *    Enquiries button. A menu button on the left opens the full menu.
 *  - Below 1200px the tabs hide and the menu button is the main navigation.
 * The menu is a modal panel: it traps focus, closes on Escape, on the backdrop
 * and on navigation, and returns focus to the menu button.
 */
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  // Close the menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Subtle elevation once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While open: lock page scroll, move focus into the panel, trap Tab, close on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const panel = panelRef.current;
    const toggle = toggleRef.current;
    document.body.style.overflow = "hidden";
    // Wait a frame so the panel is visible (and therefore focusable).
    const raf = requestAnimationFrame(() =>
      panel?.querySelector<HTMLElement>("[data-menu-close]")?.focus()
    );

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      toggle?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="container nav__inner">
        <div className="nav__start">
          <button
            ref={toggleRef}
            type="button"
            className="nav__menu-btn"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label="Open the full site menu"
            onClick={() => setMenuOpen(true)}
          >
            <span className="nav__burger" aria-hidden="true" />
          </button>
          <Link to="/" className="nav__brand" aria-label="KALM Group, home">
            <KalmLogo variant="on-dark" height={46} />
          </Link>
        </div>

        <nav className="nav__tabs" aria-label="Primary">
          <ul className="nav__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) => `nav__link ${isActive ? "is-active" : ""}`}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <Link to={NAV_CTA.to} className="btn btn--on-dark nav__cta">
          {NAV_CTA.label}
        </Link>
      </div>

      {/* Full site menu */}
      <div className={`menu ${menuOpen ? "is-open" : ""}`}>
        <div className="menu__backdrop" onClick={() => setMenuOpen(false)} aria-hidden="true" />
        <div
          id="site-menu"
          ref={panelRef}
          className="menu__panel"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="menu__head">
            <span className="menu__title">Menu</span>
            <button
              type="button"
              className="menu__close"
              data-menu-close
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <nav aria-label="Full site menu" className="menu__body">
            {MENU_GROUPS.map((group) => (
              <section key={group.heading} className="menu__group">
                <h2 className="menu__heading">{group.heading}</h2>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.to}>
                      <NavLink
                        to={link.to}
                        end={link.to === "/"}
                        className={({ isActive }) => `menu__link ${isActive ? "is-active" : ""}`}
                        onClick={() => setMenuOpen(false)}
                      >
                        <span className="menu__label">{link.label}</span>
                        {link.description && (
                          <span className="menu__desc">{link.description}</span>
                        )}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </nav>

          <div className="menu__foot">
            <Link to={NAV_CTA.to} className="btn btn--on-dark btn--block" onClick={() => setMenuOpen(false)}>
              {NAV_CTA.label}
            </Link>
            <a href={`mailto:${SITE.email}`} className="menu__email">
              {SITE.email}
            </a>
            <div className="menu__legal">
              <Link to="/privacy-policy" onClick={() => setMenuOpen(false)}>
                Privacy Policy
              </Link>
              <Link to="/terms" onClick={() => setMenuOpen(false)}>
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
