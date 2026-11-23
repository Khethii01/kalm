import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { NAV_ITEMS, isNavGroup, type NavGroup } from "../site";
import { KalmLogo } from "./Logo";
import "./Navbar.css";

/** Must match the breakpoint in Navbar.css where the menu becomes a mobile panel. */
const DESKTOP_QUERY = "(min-width: 1025px)";
const isDesktop = () =>
  typeof window !== "undefined" && window.matchMedia(DESKTOP_QUERY).matches;

function Chevron() {
  return (
    <svg className="nav__chevron" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path
        d="M2 4.25 6 8l4-3.75"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * A dropdown group. A disclosure button reveals a list of links:
 *  - mouse on desktop: opens on hover
 *  - touch and keyboard: opens on click / Enter / Space
 *  - Escape and clicking elsewhere close it (handled in Navbar)
 *  - on the mobile menu it expands inline
 */
function NavDropdown({
  group,
  isOpen,
  setOpen,
}: {
  group: NavGroup;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
}) {
  const panelId = useId();
  const { pathname } = useLocation();
  const pointerType = useRef<string | null>(null);
  const usingKeyboard = useRef(false);

  const active = group.children.some(
    (c) => pathname === c.to || pathname.startsWith(`${c.to}/`)
  );

  return (
    <li
      className={`nav__item nav__item--group ${isOpen ? "is-open" : ""}`}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse" && isDesktop()) setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse" && isDesktop()) setOpen(false);
      }}
      onKeyDownCapture={() => {
        usingKeyboard.current = true;
      }}
      onPointerDownCapture={() => {
        usingKeyboard.current = false;
      }}
      onBlur={(e) => {
        // Close when keyboard focus moves out of the group. Ignored for pointer use
        // (Safari does not focus buttons on click, which would otherwise close it early).
        if (usingKeyboard.current && !e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      <button
        type="button"
        className={`nav__trigger ${active ? "is-active" : ""}`}
        data-nav-trigger
        aria-expanded={isOpen}
        aria-controls={panelId}
        onPointerDown={(e) => {
          pointerType.current = e.pointerType;
        }}
        onClick={() => {
          // With a mouse on desktop the hover already opened it; a click keeps it open.
          if (pointerType.current === "mouse" && isDesktop()) setOpen(true);
          else setOpen(!isOpen);
          pointerType.current = null;
        }}
      >
        {group.label}
        <Chevron />
      </button>

      <div id={panelId} className="nav__panel">
        <ul className="nav__panel-list">
          {group.children.map((child) => (
            <li key={child.to}>
              <NavLink
                to={child.to}
                className={({ isActive }) => `nav__sublink ${isActive ? "is-active" : ""}`}
              >
                <span className="nav__sublink-label">{child.label}</span>
                {child.description && (
                  <span className="nav__sublink-desc">{child.description}</span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();

  // Close the mobile menu and any dropdown whenever the route changes.
  useEffect(() => {
    setOpen(false);
    setOpenGroup(null);
  }, [location.pathname]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Subtle elevation once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes an open dropdown (returning focus to its button);
  // a press outside the menu closes it too.
  useEffect(() => {
    if (!openGroup) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      navRef.current
        ?.querySelector<HTMLButtonElement>('[data-nav-trigger][aria-expanded="true"]')
        ?.focus();
      setOpenGroup(null);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenGroup(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openGroup]);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="container nav__inner">
        <Link to="/" className="nav__brand" aria-label="KALM Group — home">
          <KalmLogo variant="on-dark" height={68} />
        </Link>

        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`nav__burger ${open ? "is-open" : ""}`} />
        </button>

        <nav
          id="primary-navigation"
          ref={navRef}
          className={`nav__menu ${open ? "is-open" : ""}`}
          aria-label="Primary"
        >
          <ul className="nav__list">
            {NAV_ITEMS.map((item) =>
              isNavGroup(item) ? (
                <NavDropdown
                  key={item.label}
                  group={item}
                  isOpen={openGroup === item.label}
                  setOpen={(v) =>
                    setOpenGroup((cur) => (v ? item.label : cur === item.label ? null : cur))
                  }
                />
              ) : (
                <li key={item.to} className="nav__item">
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => `nav__link ${isActive ? "is-active" : ""}`}
                    end={item.to === "/"}
                  >
                    {item.label}
                  </NavLink>
                </li>
              )
            )}
            <li className="nav__cta-wrap">
              <Link to="/request-a-quote" className="btn btn--on-dark nav__cta">
                Request a Quote
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
