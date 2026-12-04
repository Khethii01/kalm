import { useState } from "react";

/**
 * KALM mark — a faithful, geometric interpretation of the interlocking
 * "X" motif from the supplied logo, used ONLY as a fallback/accent when the
 * real raster logo is not present. The real logo is always preferred.
 */
function KalmMark({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <g
        fill="none"
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeWidth="7"
      >
        <path d="M18 18 L46 46" stroke="#8998A7" />
        <path d="M46 18 L18 46" stroke="#aab6c2" />
      </g>
    </svg>
  );
}

type Variant = "on-dark" | "on-light";

/** Width ÷ height of /logos/kalm-logo.png (1092 × 510). */
const LOGO_RATIO = 1092 / 510;

/**
 * Primary KALM brand lockup. Loads /logos/kalm-logo.png (transparent) if present; otherwise
 * renders an accessible mark + wordmark so the layout never looks broken.
 */
export function KalmLogo({
  variant = "on-dark",
  height = 40,
}: {
  variant?: Variant;
  height?: number;
}) {
  const [imgOk, setImgOk] = useState(true);
  const wordColor = variant === "on-dark" ? "#ffffff" : "#172A3B";

  if (imgOk) {
    // kalm-logo.png is the supplied logo with its navy background removed and
    // cropped to the artwork, so it sits directly on the page with no box.
    // The "GROUP" wordmark is white, so this version is for dark surfaces.
    return (
      <img
        src="/logos/kalm-logo.png"
        alt="KALM Group"
        width={Math.round(height * LOGO_RATIO)}
        height={height}
        style={{ display: "block", height, width: "auto" }}
        onError={() => setImgOk(false)}
        decoding="async"
      />
    );
  }

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.6rem",
      }}
    >
      <KalmMark size={height} />
      <span
        style={{
          fontFamily: "var(--font-head)",
          fontWeight: 600,
          letterSpacing: "0.06em",
          fontSize: height * 0.52,
          color: wordColor,
          lineHeight: 1,
        }}
      >
        KALM GROUP
      </span>
    </span>
  );
}

/**
 * Puma Energy partner logo. Restrained usage; original colours preserved.
 * Loads /logos/puma-energy.png if present; otherwise an accessible text label.
 */
export function PumaLogo({ height = 48 }: { height?: number }) {
  const [imgOk, setImgOk] = useState(true);

  if (imgOk) {
    return (
      <img
        src="/logos/puma-energy.png"
        alt="Puma Energy"
        height={height}
        style={{ height, width: "auto" }}
        onError={() => setImgOk(false)}
        decoding="async"
      />
    );
  }

  return (
    <span
      aria-label="Puma Energy"
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: 1.1,
        fontFamily: "var(--font-body)",
        fontWeight: 700,
      }}
    >
      <span style={{ color: "var(--puma-red)", fontSize: height * 0.42 }}>
        PUMA
      </span>
      <span
        style={{
          color: "var(--puma-green)",
          fontSize: height * 0.2,
          letterSpacing: "0.22em",
        }}
      >
        ENERGY
      </span>
    </span>
  );
}
