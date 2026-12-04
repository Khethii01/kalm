/**
 * Minerals & Metals division: commodity content.
 *
 * Everything here is general market information plus the specification
 * parameters KALM needs to assess an enquiry. It deliberately contains NO
 * grades on offer, available tonnages, mine relationships, mandates or
 * confirmed supply.
 *
 * COMMODITY STATUS
 * Each commodity carries a status so visitors can see exactly where KALM
 * stands. Update `status` below as the business develops:
 *   "sourcing"   — KALM is actively sourcing this commodity for an identified
 *                  buyer requirement.
 *   "buyers"     — KALM has qualified supply under discussion and is seeking
 *                  buyers / offtake.
 *   "developing" — KALM intends to trade this commodity and is building
 *                  producer and buyer relationships.
 * Only change a status when it is true and you could evidence it if asked.
 */

export type CommodityStatus = "sourcing" | "buyers" | "developing";

export const STATUS_INFO: Record<
  CommodityStatus,
  { label: string; tagClass: string; description: string }
> = {
  sourcing: {
    label: "Actively sourcing",
    tagClass: "tag--active",
    description:
      "We are sourcing this commodity against an identified buyer requirement and want to hear from qualified producers.",
  },
  buyers: {
    label: "Seeking buyers",
    tagClass: "tag--buyers",
    description:
      "We have qualified supply under discussion, subject to verification, and want to hear from buyers and offtakers.",
  },
  developing: {
    label: "Developing interest",
    tagClass: "tag--developing",
    description:
      "We intend to trade this commodity and are building relationships with both producers and buyers.",
  },
};

export type Commodity = {
  id: string;
  name: string;
  shortName: string;
  status: CommodityStatus;
  photo: string;
  alt: string;
  summary: string;
  overview: string;
  applications: string[];
  buyerMarkets: string[];
  sourcing: string;
  specifications: string[];
};

export const COMMODITIES: Commodity[] = [
  {
    id: "chrome",
    name: "Chrome concentrate",
    shortName: "Chrome",
    status: "developing",
    photo: "/photos/chrome-chromitite.jpg",
    alt: "Dark bands of chromitite exposed in rock of the Bushveld Complex, South Africa.",
    summary:
      "Chromite concentrate, the feed for ferrochrome and, through it, stainless steel.",
    overview:
      "Chrome concentrate is beneficiated chromite ore, upgraded to a higher chromium oxide content for smelting. South Africa's Bushveld Complex holds most of the world's known chromite resources, and the country is the world's largest producer of chrome ore. Concentrate is traded both into local smelters and through export ports.",
    applications: [
      "Ferrochrome production for stainless and alloy steels",
      "Foundry sand and refractory products",
      "Chemical-grade applications",
    ],
    buyerMarkets: [
      "Ferrochrome smelters in South Africa and abroad",
      "International commodity traders",
      "Stainless steel and alloy producers",
      "Foundry and refractory manufacturers",
    ],
    sourcing:
      "We engage with mines, beneficiation and tailings-retreatment plants, and other qualified producers. Each opportunity is assessed against independent assay results, consistent volumes, export or delivery logistics, and the commercial terms required by the buyer.",
    specifications: [
      "Cr₂O₃ content (%)",
      "Chromium-to-iron (Cr:Fe) ratio",
      "SiO₂, Al₂O₃, MgO and other impurities",
      "Particle size distribution",
      "Moisture content",
      "Origin, loading point and delivery basis",
      "Monthly volume and contract period",
    ],
  },
  {
    id: "copper",
    name: "Copper concentrate and copper cathodes",
    shortName: "Copper",
    status: "developing",
    photo: "/photos/copper-cathodes.jpg",
    alt: "Strapped bundles of copper cathode sheets laid out in a storage yard.",
    summary:
      "Copper in concentrate form for smelters, and refined cathode for manufacturers.",
    overview:
      "Copper moves through two main trading forms. Concentrate is the output of a mine's flotation plant and is sold to smelters, priced on its payable copper and any precious-metal content. Cathode is refined copper, traded against recognised quality standards. Southern and Central Africa, particularly the Copperbelt, is an important source of both.",
    applications: [
      "Electrical wire, cable and power infrastructure",
      "Construction and plumbing",
      "Electric vehicles, renewable energy and electronics",
      "Industrial machinery and alloys",
    ],
    buyerMarkets: [
      "Copper smelters and refiners (concentrate)",
      "Wire, cable and rod manufacturers (cathode)",
      "International commodity traders",
      "Industrial and advanced manufacturers",
    ],
    sourcing:
      "We engage with producers, processors and established sellers that can provide verifiable documentation of origin and quality. Cathode opportunities are assessed against brand and quality certification; concentrate against assay, payable content and deleterious elements.",
    specifications: [
      "Product form: concentrate or cathode",
      "Concentrate: Cu content (%), Au and Ag content, deleterious elements (As, Bi, Pb, Zn, Hg)",
      "Cathode: copper purity, brand and quality standard",
      "Moisture content (concentrate)",
      "Packing and certificates of origin and analysis",
      "Loading point and delivery basis",
      "Monthly volume and contract period",
    ],
  },
  {
    id: "manganese",
    name: "Manganese ore",
    shortName: "Manganese",
    status: "developing",
    photo: "/photos/manganese-ore.jpg",
    alt: "A specimen of pyrolusite, a dark crystalline manganese oxide ore.",
    summary:
      "Manganese ore for steelmaking alloys and battery and energy materials.",
    overview:
      "Manganese is essential to steelmaking, where it is used mainly in the form of ferromanganese and silicomanganese alloys. South Africa's Kalahari Manganese Field in the Northern Cape holds most of the world's known land-based manganese resources, and the country is the world's largest producer of manganese ore.",
    applications: [
      "Ferromanganese and silicomanganese alloys for steel",
      "Battery and energy-storage materials",
      "Chemicals, fertilisers and other industrial uses",
    ],
    buyerMarkets: [
      "Manganese alloy smelters",
      "Steel producers",
      "Battery precursor and chemical producers",
      "International commodity traders",
    ],
    sourcing:
      "We engage with producers and established sellers in South Africa and the region. Opportunities are assessed against grade consistency, lump or fines sizing, rail and port logistics, and the quality requirements of the end buyer.",
    specifications: [
      "Mn content (%)",
      "Fe, SiO₂, Al₂O₃ and P content",
      "Product type: lumpy or fines, and size range",
      "Moisture content",
      "Origin, loading point and delivery basis",
      "Monthly volume and contract period",
    ],
  },
  {
    id: "coal",
    name: "Thermal and industrial coal",
    shortName: "Coal",
    status: "developing",
    photo: "/photos/coal-terminal.jpg",
    alt: "A bulk carrier berthed at Richards Bay Coal Terminal, KwaZulu-Natal.",
    summary:
      "Thermal coal for power and process heat, and coal for industrial users.",
    overview:
      "South Africa is one of the world's major coal producers and exporters, with mining concentrated in Mpumalanga and Limpopo and exports moving mainly through Richards Bay. Coal is traded on its calorific value and quality parameters, both into the domestic industrial market and to export buyers.",
    applications: [
      "Power generation",
      "Steam raising and process heat for industry",
      "Cement and lime production",
      "Metallurgical and other industrial processes",
    ],
    buyerMarkets: [
      "Industrial users and manufacturers",
      "Power producers",
      "Cement and lime producers",
      "Export buyers and international commodity traders",
    ],
    sourcing:
      "We engage with collieries and established sellers. Opportunities are assessed against independent quality analysis, consistency of supply, road, rail or port logistics, and the specification needed by the buyer.",
    specifications: [
      "Calorific value (kcal/kg, stating NAR or GAR basis)",
      "Ash, volatile matter and fixed carbon (%)",
      "Total sulphur (%)",
      "Total moisture and inherent moisture (%)",
      "Hardgrove Grindability Index (HGI)",
      "Size range",
      "Origin, loading point and delivery basis",
      "Monthly volume and contract period",
    ],
  },
];

/** Options for the commodity field on enquiry forms. */
export const COMMODITY_OPTIONS = [
  { value: "Chrome concentrate", label: "Chrome concentrate" },
  { value: "Copper concentrate", label: "Copper concentrate" },
  { value: "Copper cathodes", label: "Copper cathodes" },
  { value: "Manganese ore", label: "Manganese ore" },
  { value: "Thermal or industrial coal", label: "Thermal or industrial coal" },
  { value: "Other mineral commodity", label: "Other mineral commodity" },
];
