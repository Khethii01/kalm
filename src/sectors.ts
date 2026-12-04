/**
 * Sectors served, as presented on the Industries page and the homepage.
 * Each explains how KALM's two divisions relate to the sector. The fuel quote
 * form keeps its own customer list in data.tsx (INDUSTRIES).
 */
export type Sector = {
  id: string;
  name: string;
  photo: string;
  alt: string;
  summary: string;
  minerals: string;
  energy: string;
};

export const SECTORS: Sector[] = [
  {
    id: "mining",
    name: "Mining and mineral processing",
    photo: "/photos/open-pit-mine.jpg",
    alt: "The terraced walls of the Palabora open-pit copper mine in Limpopo, South Africa.",
    summary:
      "Producers and processors at the start of the value chain, and the operations that keep them running.",
    minerals:
      "Mines, beneficiation plants and tailings-retreatment operations are the producers we aim to work with. We seek reliable offtake relationships for qualified chrome, copper, manganese and coal production.",
    energy:
      "Mining fleets, plant and generators run on diesel. We engage with mines and mining contractors on bulk fuel and lubricant requirements.",
  },
  {
    id: "metals",
    name: "Metals and metallurgy",
    photo: "/photos/steelworks.jpg",
    alt: "A steel works on the West Coast of South Africa.",
    summary:
      "Smelters, refiners and steel producers that turn mineral concentrates into metal.",
    minerals:
      "Ferrochrome and manganese alloy smelters, copper refiners and steel producers are natural buyers of the commodities we focus on. We aim to connect them with verified supply.",
    energy:
      "Metallurgical operations use industrial fuels for plant, mobile equipment and process support.",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    photo: "/photos/copper-cathodes.jpg",
    alt: "Bundles of copper cathode ready for dispatch to manufacturers.",
    summary:
      "Manufacturers that use refined metals and mineral products as production inputs.",
    minerals:
      "Wire, cable, electrical and advanced manufacturers rely on copper cathode and other refined inputs. We engage with manufacturers on commodity requirements and sourcing.",
    energy:
      "Factories and distribution operations need fuel for backup power, materials handling and logistics.",
  },
  {
    id: "energy",
    name: "Energy",
    photo: "/photos/coal-terminal.jpg",
    alt: "A bulk carrier being loaded at Richards Bay Coal Terminal.",
    summary:
      "Power producers and energy users, from coal-fired generation to battery materials.",
    minerals:
      "Thermal coal remains a key fuel for power and process heat, and manganese and copper are central to batteries and electrification. We follow both traditional and transition-metal demand.",
    energy:
      "Our Energy & Petroleum division supplies diesel, petrol, industrial fuels and lubricants, and is developing strategic supply relationships in the South African energy market.",
  },
  {
    id: "transport",
    name: "Transport and logistics",
    photo: "/photos/ore-rail.jpg",
    alt: "Loaded ore trains and conveyors at a mine in the Northern Cape.",
    summary:
      "The road, rail, port and shipping operators that move bulk commodities to market.",
    minerals:
      "Bulk commodities only have value once they reach the buyer. We work with logistics, port and shipping partners to plan how product moves from loading point to delivery.",
    energy:
      "Transport fleets and heavy-vehicle operators are core bulk fuel customers. We engage on fuel supply aligned with their routes and depots.",
  },
  {
    id: "construction",
    name: "Construction and infrastructure",
    photo: "/photos/construction.jpg",
    alt: "A construction site with cranes and earthmoving equipment at work.",
    summary:
      "Contractors and infrastructure projects that consume steel, copper and fuel.",
    minerals:
      "Construction drives demand for steel, which relies on chrome and manganese, and for copper in electrical and building systems.",
    energy:
      "Civil engineering and construction contractors need dependable diesel supply that can follow the phases of a project.",
  },
  {
    id: "industrial",
    name: "Industrial operations",
    photo: "/photos/industrial.jpg",
    alt: "An industrial processing plant with storage tanks and pipework.",
    summary:
      "Plants and facilities that use coal, fuel and mineral inputs in production.",
    minerals:
      "Cement, lime, chemicals and other industrial producers use coal and mineral inputs. We engage on supply that meets their specifications.",
    energy:
      "Industrial sites need fuel for machinery, boilers and backup power, plus lubricants for their equipment.",
  },
];
