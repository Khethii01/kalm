/**
 * Single source of truth for company facts and site-wide constants.
 * Only verified details from the client brief are included here — no
 * fabricated phone numbers, addresses, histories or customer claims.
 */
export const SITE = {
  name: "KALM Group (Pty) Ltd",
  shortName: "KALM Group",
  registrationNumber: "2026 / 160149 / 07",
  domain: "kalmafrica.co.za",
  url: "https://kalmafrica.co.za",
  email: "info@kalmafrica.co.za",
  location: "South Africa",
  partner: "Puma Energy",
} as const;

export type NavLinkItem = { label: string; to: string; description?: string };
export type NavGroup = { label: string; children: NavLinkItem[] };
export type NavItem = NavLinkItem | NavGroup;

/**
 * Primary navigation. Groups render as dropdowns on desktop and expandable
 * sections in the mobile menu. Keep the top level to about six items; put new
 * pages inside an existing group where they fit.
 */
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", to: "/" },
  {
    label: "Fuel & Lubricants",
    children: [
      {
        label: "Fuel Supply Solutions",
        to: "/fuel-supply-solutions",
        description: "Bulk and commercial diesel and petrol supply",
      },
      {
        label: "Fuel Prices",
        to: "/fuel-prices",
        description: "This month's diesel and petrol prices",
      },
      {
        label: "Lubricants",
        to: "/lubricants",
        description: "The full Puma lubricants range",
      },
    ],
  },
  { label: "Commodity Trading", to: "/commodity-trading" },
  { label: "Industries", to: "/industries" },
  {
    label: "Company",
    children: [
      {
        label: "About Us",
        to: "/about",
        description: "Who we are and how we work",
      },
      {
        label: "Insights",
        to: "/insights",
        description: "Articles on commercial fuel supply",
      },
      {
        label: "Supplier Enquiries",
        to: "/supplier-enquiries",
        description: "Onboarding for procurement teams",
      },
    ],
  },
  { label: "Contact", to: "/contact" },
];

export function isNavGroup(item: NavItem): item is NavGroup {
  return "children" in item;
}

/** Every page in the menu as a flat list (used by the footer and 404 page). */
export const NAV_LINKS: NavLinkItem[] = NAV_ITEMS.flatMap((item) =>
  isNavGroup(item) ? item.children : [item]
);
