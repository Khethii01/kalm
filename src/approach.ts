/**
 * KALM's intended commercial framework for commodity transactions.
 * Presented as a framework, not a claim that every stage is already operating
 * at scale.
 */
export type ApproachStage = {
  n: number;
  title: string;
  summary: string;
  activities: string[];
  counterparty: string;
};

export const APPROACH_STAGES: ApproachStage[] = [
  {
    n: 1,
    title: "Market identification and commodity sourcing",
    summary:
      "We identify commodities and markets where supply and demand can be matched on sound commercial terms.",
    activities: [
      "Monitoring demand from smelters, manufacturers and traders",
      "Identifying producing regions and potential sources of supply",
      "Assessing price, logistics and market access for each opportunity",
    ],
    counterparty: "Market and demand information, and a clear buyer requirement.",
  },
  {
    n: 2,
    title: "Producer and supplier engagement",
    summary:
      "We engage directly with mines, processors and established sellers to understand what they can supply.",
    activities: [
      "Introductory engagement and company information",
      "Understanding product, capacity and consistency of supply",
      "Confirming the seller's authority to sell the product",
    ],
    counterparty: "Company registration details and evidence of the right to sell.",
  },
  {
    n: 3,
    title: "Product specifications and verification",
    summary:
      "No transaction proceeds on description alone. Product is verified before it is offered.",
    activities: [
      "Reviewing recent assay and quality certificates",
      "Independent sampling and analysis where appropriate",
      "Confirming that the specification matches the buyer requirement",
    ],
    counterparty: "Specification sheets and independent assay or analysis results.",
  },
  {
    n: 4,
    title: "Buyer requirements and commercial alignment",
    summary:
      "We align product, volume, price basis and delivery terms with the buyer's requirements.",
    activities: [
      "Confirming the buyer's specification, volume and timing",
      "Agreeing price basis, payment terms and delivery basis",
      "Structuring terms that work for both producer and buyer",
    ],
    counterparty: "A defined requirement: specification, volume, delivery point and timing.",
  },
  {
    n: 5,
    title: "Contractual arrangements and due diligence",
    summary:
      "Every counterparty and transaction goes through due diligence before contracts are signed.",
    activities: [
      "Know-your-customer and counterparty checks",
      "Verifying permits, ownership and export or sale documentation",
      "Written contracts setting out specification, inspection and payment",
    ],
    counterparty: "Documents needed for due diligence and the relevant regulatory approvals.",
  },
  {
    n: 6,
    title: "Logistics, delivery and transaction coordination",
    summary:
      "We coordinate the movement of product and documents from loading point to delivery.",
    activities: [
      "Planning road, rail, port and shipping logistics with partners",
      "Coordinating inspection at loading and discharge",
      "Managing shipping and payment documentation through to completion",
    ],
    counterparty: "Logistics, inspection and shipping partners for each transaction.",
  },
];

/** Principles applied across every stage. */
export const PRINCIPLES = [
  {
    title: "Verification before commitment",
    text: "Product, counterparties and documentation are checked before any commercial commitment is made.",
  },
  {
    title: "Compliance and due diligence",
    text: "We work within South African and international law, including anti-money-laundering, sanctions and export requirements.",
  },
  {
    title: "Transparency",
    text: "We are clear about what is confirmed and what is still subject to verification or agreement.",
  },
  {
    title: "Long-term relationships",
    text: "We aim for repeatable supply and offtake relationships rather than one-off transactions.",
  },
];
