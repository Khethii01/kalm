/**
 * The enquiry routes, linked from the homepage, Contact and the Enquiries hub.
 * Fuel and lubricant enquiries use the detailed quote form; the rest use the
 * commodity/partnership form on the Enquiries page.
 */
export type EnquiryPath = {
  id: string;
  title: string;
  text: string;
  to: string;
  cta: string;
};

export const ENQUIRY_PATHS: EnquiryPath[] = [
  {
    id: "fuel",
    title: "Bulk fuel",
    text: "Diesel, petrol and industrial fuels for mining, transport, construction and industrial operations.",
    to: "/request-a-quote",
    cta: "Request a fuel quote",
  },
  {
    id: "lubricants",
    title: "Lubricants",
    text: "Puma engine, hydraulic, gear and industrial oils and greases for your equipment.",
    to: "/request-a-quote?product=lubricants",
    cta: "Request a lubricants quote",
  },
  {
    id: "supplier",
    title: "Mineral suppliers",
    text: "Mines, producers and processors with chrome, copper, manganese, coal or other commodities to offer.",
    to: "/enquiries?type=supplier",
    cta: "Offer product",
  },
  {
    id: "buyer",
    title: "Commodity buyers",
    text: "Smelters, refiners, manufacturers and industrial users with a commodity requirement.",
    to: "/enquiries?type=buyer",
    cta: "Submit a requirement",
  },
  {
    id: "trader",
    title: "Trading partners",
    text: "Trading houses and intermediaries interested in structured commodity transactions.",
    to: "/enquiries?type=trader",
    cta: "Discuss trading",
  },
  {
    id: "partnership",
    title: "Strategic partnerships",
    text: "Logistics, port, finance and industrial partners interested in working with KALM.",
    to: "/enquiries?type=partnership",
    cta: "Propose partnership",
  },
];
