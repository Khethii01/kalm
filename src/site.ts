/**
 * Single source of truth for company facts and site-wide constants.
 * Only verified details from the client are included here: no fabricated
 * phone numbers, addresses, histories, licences or customer claims.
 */
export const SITE = {
  name: "KALM Group (Pty) Ltd",
  shortName: "KALM Group",
  tagline: "Fuel Supply, Lubricants & Commodity Trading",
  registrationNumber: "2026 / 160149 / 07",
  domain: "kalmafrica.co.za",
  url: "https://kalmafrica.co.za",
  email: "info@kalmafrica.co.za",
  location: "South Africa",
  partner: "Puma Energy",
} as const;

export type NavLinkItem = { label: string; to: string; description?: string };
export type MenuGroup = { heading: string; links: NavLinkItem[] };

/** The header call to action. */
export const NAV_CTA = { label: "Enquiries", to: "/enquiries" };

/**
 * Header tabs: plain links, no dropdowns. Six tabs is the maximum that fits
 * the centred desktop header. Every other page belongs in MENU_GROUPS, which
 * the burger menu shows in full.
 */
export const NAV_ITEMS: NavLinkItem[] = [
  { label: "Home", to: "/" },
  { label: "Fuel Supply Solutions", to: "/fuel-supply-solutions" },
  { label: "Commodity Trading", to: "/commodity-trading" },
  { label: "Lubricants", to: "/lubricants" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

/** The full site map shown in the burger menu (and reused by the footer). */
export const MENU_GROUPS: MenuGroup[] = [
  {
    heading: "Fuel & Lubricants",
    links: [
      {
        label: "Fuel Supply Solutions",
        to: "/fuel-supply-solutions",
        description: "Bulk diesel, petrol and industrial fuels",
      },
      {
        label: "Fuel Prices",
        to: "/fuel-prices",
        description: "This month's official prices",
      },
      {
        label: "Lubricants",
        to: "/lubricants",
        description: "The Puma lubricants range",
      },
      {
        label: "Request a Fuel Quote",
        to: "/request-a-quote",
        description: "Bulk and commercial fuel enquiries",
      },
    ],
  },
  {
    heading: "Commodity Trading",
    links: [
      {
        label: "Commodity Trading",
        to: "/commodity-trading",
        description: "Chrome, copper, manganese and coal",
      },
      {
        label: "Our Approach",
        to: "/our-approach",
        description: "How we structure transactions",
      },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Home", to: "/" },
      { label: "About Us", to: "/about", description: "Who we are and where we are going" },
      { label: "Industries", to: "/industries", description: "The sectors we serve" },
      { label: "Insights", to: "/insights", description: "Articles and market notes" },
    ],
  },
  {
    heading: "Get in touch",
    links: [
      {
        label: "Enquiries",
        to: "/enquiries",
        description: "Fuel, lubricants, commodities and partnerships",
      },
      { label: "Contact", to: "/contact", description: "General enquiries" },
      {
        label: "Supplier Onboarding",
        to: "/supplier-enquiries",
        description: "For procurement teams",
      },
    ],
  },
];

/** Footer columns: the menu groups without descriptions or duplicates of Home. */
export const FOOTER_GROUPS: MenuGroup[] = MENU_GROUPS.map((g) => ({
  heading: g.heading,
  links: g.links.filter((l) => l.to !== "/").map(({ label, to }) => ({ label, to })),
}));

/** Every page link as a flat list (used by the 404 page). */
export const NAV_LINKS: NavLinkItem[] = FOOTER_GROUPS.flatMap((g) => g.links);
