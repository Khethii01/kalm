import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import "./PageHeader.css";

type Crumb = { label: string; to?: string };

export default function PageHeader({
  eyebrow,
  title,
  intro,
  breadcrumbs,
  image,
  imagePosition = "center",
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  breadcrumbs?: Crumb[];
  /** Optional decorative background photograph (behind a dark overlay). */
  image?: string;
  imagePosition?: string;
  /** Optional actions rendered under the intro. */
  children?: ReactNode;
}) {
  return (
    <header className={`page-header section--dark ${image ? "page-header--image" : ""}`}>
      {image && (
        <div className="page-header__media" aria-hidden="true">
          <img src={image} alt="" decoding="async" style={{ objectPosition: imagePosition }} />
        </div>
      )}
      <div className="container page-header__inner">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="page-header__crumbs" aria-label="Breadcrumb">
            <ol>
              {breadcrumbs.map((c, i) => (
                <li key={`${c.label}-${i}`}>
                  {c.to ? (
                    <Link to={c.to}>{c.label}</Link>
                  ) : (
                    <span aria-current="page">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {intro && <p className="lead page-header__intro">{intro}</p>}
        {children && <div className="page-header__actions">{children}</div>}
      </div>
    </header>
  );
}
