---
title: Units, Weights and Quality
short: Units, weights and quality
---

:::objectives
After studying this chapter you should be able to:

- Use the units of mass, volume, energy and grade found in commodity trade, and convert between them accurately.
- Explain why ores and concentrates are traded on dry weight, and convert wet to dry tonnes.
- Distinguish percentages from percentage points, and express grade as per cent, ppm, g/t or units.
- Calculate contained and payable metal.
- Correct a liquid fuel volume to a reference temperature and convert between volume and mass using density.
- Explain how weight is determined (weighbridge, belt scale, draft survey, tank measurement) and the accuracy of each.
- Explain the principles of sampling and analysis, splitting limits and umpire procedures, and apply a typical umpire rule.
- Recognise common unit errors and how they are exploited in fraudulent offers.
:::

## Why units matter

A large share of the disputes and losses in commodity trading starts with a unit. A buyer who thinks a price is per dry tonne pays for water if it is per wet tonne. A trader who quotes "6,000 kcal" without stating gross or net, or the basis, can be out by hundreds of kilocalories. A fuel buyer who receives litres at 30 °C but pays for litres at a reference temperature loses fuel it has paid for. Precision with units is not pedantry; it is money.

## Mass

Table: Units of mass used in commodity trade

| Unit | Equivalent | Where used |
|---|---|---|
| Metric tonne (t) | 1,000 kg = 2,204.62 lb | Almost all international bulk trade |
| Short ton (US ton) | 2,000 lb = 907.185 kg | Some United States statistics and contracts |
| Long ton (imperial ton) | 2,240 lb = 1,016.05 kg | Historical; some shipping contexts |
| Pound (lb) | 0.453592 kg | Copper (COMEX), ferrochrome (per lb Cr), vanadium, uranium |
| Troy ounce (oz t) | 31.1035 g | Gold, silver, PGMs |
| Kilogram (kg) | | Cobalt, lithium chemicals, minor metals |
| Metric tonne unit (mtu) | 1% of a metric tonne = 10 kg | Tungsten, manganese and other ores |

:::mistake Confusing tons and tonnes
A "ton" in an American document may be a short ton, which is about 9% lighter than a metric tonne. Always confirm "metric tonne" in contracts. A price of US$100 per short ton is equivalent to 100 ÷ 0.907185 = US$110.23 per metric tonne.
:::

## Wet and dry weight

Bulk ores and concentrates contain moisture, from mining, processing, rain and dust suppression. Water has no value to the buyer, adds freight cost, and varies from lot to lot. Ores and concentrates are therefore usually priced on **dry metric tonnes (dmt)**, while their physical weight is measured in **wet metric tonnes (wmt)**.

:::formula Wet and dry tonnes
dmt = wmt × (1 − moisture)

wmt = dmt ÷ (1 − moisture)

Moisture is expressed as a decimal: 8% = 0.08. The moisture used must be on the same basis as the weight, normally **as-received free (or total) moisture** determined from the contractual sample.
:::

:::example Converting wet to dry tonnes
A draft survey shows 52,340 wmt of manganese ore loaded. The certificate of analysis reports moisture of 2.6%.

dmt = 52,340 × (1 − 0.026) = 52,340 × 0.974 = **50,979.16 dmt**.

If a costing is per wet tonne (for example freight at US$18 per wmt) but the price is per dry tonne, convert the cost: per dmt cost = 18 ÷ 0.974 = **US$18.48 per dmt**.
:::

Thermal coal is a notable exception: it is usually priced per tonne **as received**, including moisture, with the calorific value adjusted for moisture instead (Chapter 10). Refined metals such as cathode contain no moisture and are priced on actual weight.

#### Free moisture and total moisture

- **Free (surface) moisture** is water on the surface of particles, lost on drying in air or at a low temperature.
- **Inherent or combined moisture** is held within the mineral structure.
- **Total moisture** is the sum.

Contracts must state which moisture is used for the dry weight calculation and the method of determination (usually drying a sample at a stated temperature, such as 105 °C, until its mass is constant). Different methods give different results.

## Grade

#### Percentages and percentage points

Grade is usually expressed as a percentage of mass. When grades are compared, the difference is in **percentage points**, not per cent. A change from 40% to 42% Cr₂O₃ is an increase of **2 percentage points**, which is an increase of 2 ÷ 40 = **5%** in the grade. Contracts that say "US$8 per 1%" almost always mean per percentage point (per unit); if there is any doubt, the contract should say "per 1.00 percentage point (unit)".

#### Other ways of expressing grade

Table: Ways of expressing grade and concentration

| Expression | Meaning | Typical use |
|---|---|---|
| Per cent (%) | Parts per hundred by mass | Main elements: Cr₂O₃, Mn, Cu, Fe, ash |
| Unit | One percentage point | Payables and deductions; dmtu pricing |
| Parts per million (ppm) | Parts per million by mass; 1% = 10,000 ppm | Trace elements and impurities (As, Hg, Cl) |
| Grams per tonne (g/t) | Grams per metric tonne; 1 g/t = 1 ppm | Precious metals in ore and concentrate |
| Ounces per tonne | Troy ounces per metric tonne; 1 oz/t = 31.1035 g/t | Some precious metal reporting |
| Kilograms per tonne | 1 kg/t = 0.1% | Additives, reagents |

:::example Converting grade expressions
- 0.35% arsenic = 0.35 × 10,000 = **3,500 ppm**.
- 450 ppm mercury = 450 ÷ 10,000 = **0.045%**.
- A gold content of 3.2 g/t in a copper concentrate means 3.2 grams per dry tonne. In 9,200 dmt: 9,200 × 3.2 = 29,440 g = 29,440 ÷ 31.1035 = **946.5 troy ounces**.
:::

#### Element and oxide

Some grades are expressed as the element (Cu, Mn, Fe), others as the oxide (Cr₂O₃, Al₂O₃, SiO₂, V₂O₅, Li₂O). To convert an oxide grade to the element, multiply by the mass fraction of the element in the oxide.

Table: Element content of common oxides

| Oxide | Element fraction | Example |
|---|---:|---|
| Cr₂O₃ | 0.684 Cr | 42% Cr₂O₃ ≈ 28.7% Cr |
| Fe₂O₃ | 0.699 Fe | 90% Fe₂O₃ ≈ 62.9% Fe |
| V₂O₅ | 0.560 V | 98% V₂O₅ ≈ 54.9% V |
| Li₂O | 0.464 Li | 6% Li₂O ≈ 2.79% Li |
| MnO | 0.774 Mn | |
| Al₂O₃ | 0.529 Al | |

Fractions are calculated from atomic masses and rounded to three decimal places.

## Contained and payable metal

**Contained metal** is the total quantity of an element in a lot. **Payable metal** is the part the buyer pays for under the contract (Chapter 8).

:::formula Contained and payable metal
Contained metal (t) = dmt × grade (as a decimal)

Payable metal (t) = dmt × payable grade (as a decimal)

where payable grade = grade − the greater of (grade × (1 − payable %)) and the minimum deduction, for formulas of the form "pay X% subject to a minimum deduction of Y units".
:::

:::example Contained and payable zinc
A zinc concentrate lot of 5,000 dmt grades 52.0% Zn. Payable terms: 85% of zinc content, subject to a minimum deduction of 8 units.

- Contained zinc: 5,000 × 0.520 = 2,600 t.
- Deduction at 85%: 52.0 × 0.15 = 7.8 units, less than the minimum of 8 units, so 8 units apply.
- Payable grade: 52.0 − 8.0 = 44.0%.
- **Payable zinc: 5,000 × 0.440 = 2,200 t**, which is 84.6% of the contained zinc.

Illustrative terms only.
:::

## Energy

Table: Units of energy

| Unit | Equivalent |
|---|---|
| Kilocalorie (kcal) | 4.1868 kJ |
| Megajoule (MJ) | 238.85 kcal; 0.2778 kWh |
| Gigajoule (GJ) | 1,000 MJ; 0.9478 MMBtu |
| Million British thermal units (MMBtu) | 1.0551 GJ |
| Kilowatt-hour (kWh) | 3.6 MJ |
| Megawatt-hour (MWh) | 3.6 GJ |

For fuels, **calorific value per kg** times **mass** gives total energy. Coal at 25 MJ/kg contains 25 GJ per tonne. Diesel has a net calorific value of roughly 43 MJ/kg, or about 36 MJ per litre at a density of about 0.84 kg/l (indicative values; actual values depend on the fuel).

## Volume, density and temperature for liquids

Liquid fuels are traded by **volume** (litres, cubic metres, barrels) or by **mass** (metric tonnes), depending on the market and the stage of the supply chain. International cargoes are often priced per metric tonne; inland and retail sales per litre.

Table: Units of volume

| Unit | Equivalent |
|---|---|
| Litre (l) | 0.001 m³ |
| Cubic metre (m³) | 1,000 litres |
| US barrel (bbl) | 158.987 litres; 42 US gallons |
| US gallon | 3.78541 litres |
| Imperial gallon | 4.54609 litres |

#### Density

**Density** links volume and mass: mass (kg) = volume (litres) × density (kg/l). Diesel density is typically around 0.82 to 0.85 kg/l and petrol around 0.72 to 0.77 kg/l at the reference temperature, depending on the product and specification (indicative ranges). The **API gravity** used in the oil industry is an inverse measure of density: higher API means lighter oil.

#### Temperature correction

Liquids expand when warm and contract when cool. A litre of diesel at 35 °C contains less product than a litre at 15 °C. Trade volumes are therefore corrected to a **standard reference temperature**, commonly 15 °C internationally, although some markets and contracts use 20 °C. The contract must state the reference temperature and the correction method. Corrections are made with the **volume correction factors (VCF)** in the petroleum measurement tables of the American Petroleum Institute and ASTM (API MPMS Chapter 11.1, also published as ASTM D1250).

:::formula Approximate temperature correction (for illustration)
V(ref) ≈ V(observed) × [1 − α × (T(observed) − T(ref))]

where α is the expansion coefficient of the product. For diesel, α is roughly 0.0008 per °C. Real transactions use the official tables, which depend on the product's density.
:::

:::example Correcting a diesel delivery to the reference temperature
A road tanker delivers **38,000 litres** of diesel at an observed temperature of **30 °C**. The contract reference temperature is **20 °C**. Use α = 0.00083 per °C (illustrative).

V(20 °C) ≈ 38,000 × [1 − 0.00083 × (30 − 20)] = 38,000 × 0.9917 = **37,684.6 litres**.

The difference is about 315 litres. At an illustrative R22 per litre, that is about **R6,940** on one tanker load. On 1,000,000 litres a month, a consistent 10 °C difference between observed and reference temperature would represent about **8,300 litres** a month.

**Commercial meaning.** Whether fuel is invoiced at observed or reference temperature is a material commercial term, not a technicality. Buyers should know which basis applies and check it; sellers should invoice on the contracted basis consistently.
:::

:::example Converting fuel volume to mass
A cargo of diesel is quoted at US$700 per metric tonne. The buyer wants a price per litre. Density at the reference temperature is 0.835 kg/l.

Litres per tonne = 1,000 ÷ 0.835 = 1,197.6 litres.

Price per litre = 700 ÷ 1,197.6 = **US$0.5845 per litre**.

Price per barrel = 0.5845 × 158.987 = **US$92.93 per barrel**.

Illustrative figures only.
:::

## Determining weight

The weight on which a commodity is invoiced is determined in one of several ways, each with its own accuracy and risks.

Table: Methods of determining weight

| Method | How it works | Typical accuracy | Main risks |
|---|---|---|---|
| Weighbridge | Trucks or rail wagons weighed full and empty | Good, if calibrated (often within a few tenths of a per cent per vehicle) | Uncalibrated scales; manipulation of tare weights; substitution of tickets |
| Belt scale | Continuous weighing on a conveyor | Within about 0.25 to 1%, depending on calibration and maintenance | Calibration drift; material bypassing the scale |
| Draft survey | Vessel's draft read before and after loading, corrected for ballast, fuel, water and constant | Usually within about 0.5% under good conditions | Weather and swell; errors in ballast soundings; inexperienced surveyors |
| Tank measurement (shore tanks) | Tank level measured (gauged) before and after transfer, with temperature and sample density | Good, with calibrated tanks and correct procedure | Incorrect tables; water in tanks; temperature errors |
| Flow meters | Metered transfer from tank to vessel or truck | Good, if proved and calibrated | Meter error; air in lines |
| Counting and weighing units | Bundles or bags counted and weighed (cathode, bagged products) | High | Substitution; tampering with bundles |

Accuracy ranges are indicative. Contracts specify the method and, often, a tolerance between load and discharge results within which no adjustment is made.

#### Transit loss

Bulk cargoes may lose weight in transit through dust, spillage, drying or residues left in holds; liquid cargoes through evaporation, clingage and measurement differences. Contracts often allow a **transit loss tolerance** (sometimes called a franchise), for example 0.5%, within which the seller is not liable for the difference between load and discharge quantities.

:::example Transit loss
A cargo of 50,000 wmt is loaded according to the load-port draft survey and 49,620 wmt is found at discharge. The contract makes the load-port weight final but allows the buyer to claim for losses above a 0.5% tolerance caused by the seller.

Difference: 50,000 − 49,620 = 380 wmt = 0.76%.

Tolerance: 0.5% × 50,000 = 250 wmt.

Claimable difference (if caused by the seller): 380 − 250 = **130 wmt**.
:::

## Sampling and analysis

Payment for bulk commodities depends on the grade and moisture of a small sample that must represent a very large lot. Sampling is a science with its own international standards for each commodity.

#### Principles of representative sampling

1. **Many increments.** A sample is built up from many small portions (increments) taken systematically throughout the lot, for example at regular intervals from a conveyor during loading, so that every part of the lot has an equal chance of being included.
2. **Correct equipment and position.** Taking increments from the surface of a stockpile or the top of a truck is unrepresentative, because material segregates by size and density. Mechanical cross-belt or falling-stream samplers give better samples than manual methods.
3. **Correct preparation.** The gross sample is dried, crushed and divided in stages using splitters, so that each final portion is representative of the whole.
4. **Duplicate portions.** The final sample is divided into identical sealed portions for the seller, the buyer, the umpire and a reserve.
5. **Chain of custody.** Samples are sealed, labelled and recorded so that no one can substitute or alter them.

Most of the error in a quality determination comes from sampling and preparation, not from the laboratory analysis. A precise analysis of an unrepresentative sample is precisely wrong.

#### Exchange of results and umpire

In many contracts, the seller's and buyer's laboratories each analyse a sealed portion, and the results are exchanged on an agreed date. If the difference is within the **splitting limit**, the average of the two is final. If it is larger, the umpire sample is sent to an agreed independent laboratory.

:::formula A typical umpire rule
Rules vary by contract. A common form is:

1. If the umpire result lies **between** the two parties' results, the final result is the **average of the umpire result and the party result nearer to it**.
2. If the umpire result lies **outside** the two parties' results, the final result is the **party result nearer to the umpire**.
3. The umpire's cost is borne by the party whose result is further from the umpire, or shared.

Some contracts simply make the umpire result final. Always read the contract.
:::

:::example Applying the umpire rule
Copper concentrate. Splitting limit: 0.20% Cu. Seller's result 25.40% Cu; buyer's result 25.05% Cu. Difference 0.35%, which exceeds the splitting limit, so the umpire sample is analysed.

**Case A: umpire result 25.30%.** It lies between the two results. The nearer party result is the seller's (25.40%, difference 0.10% against the buyer's 0.25%). Final = (25.30 + 25.40) ÷ 2 = **25.35% Cu**. The buyer pays the umpire's cost.

**Case B: umpire result 24.95%.** It lies outside the range, below the buyer's result. The nearer party result is the buyer's. Final = **25.05% Cu**. The seller pays the umpire's cost.

**Case C: the difference had been 0.15%** (for example 25.20% and 25.05%). That is within the splitting limit, so final = (25.20 + 25.05) ÷ 2 = **25.125% Cu**, with no umpire.
:::

#### Load-port final or discharge-port final

Contracts specify whether **load-port** or **discharge-port** weights and analyses are final, or a combination (for example load-port weight and discharge-port quality). Load-port final suits sellers (they know the result before the goods leave) and is common in FOB sales; discharge-port final suits buyers. In a back-to-back trade, a trader who buys load-port final and sells discharge-port final carries the risk of any difference (Chapter 14).

## Rounding and precision

Contracts should state how results and prices are rounded: for example grades to two decimal places, weights to three decimal places of a tonne, and prices to two decimal places of a US dollar. Small rounding conventions matter on large cargoes: a difference of 0.01% Cu on 10,000 dmt of 25% concentrate is one tonne of copper, worth thousands of dollars.

:::redflag Unit tricks in offers
- Prices "per ton" without stating metric, short or long.
- Prices per wet tonne compared with competitors' prices per dry tonne.
- Calorific values quoted on an air-dried or gross basis presented as net as received.
- Grades in percentage of oxide presented as if they were element content (or the reverse).
- Fuel volumes at ambient temperature invoiced as if at the reference temperature.
- Specifications with "typical" values only and no guaranteed limits.
:::

:::kalm A standard units sheet
KALM should adopt a one-page internal **units and conversions sheet**, based on this chapter, and require every offer, quotation and costing to state units in full: currency, unit of mass or volume, wet or dry, basis of analysis, reference temperature and Incoterm. A quotation that cannot be read unambiguously by a buyer's technical team is not a professional quotation.
:::

:::summary
- International bulk trade uses metric tonnes; copper and ferrochrome prices use pounds; precious metals use troy ounces (31.1035 g).
- Ores and concentrates are priced per dry metric tonne: dmt = wmt × (1 − moisture). Thermal coal is an exception, priced as received.
- Grade differences are in percentage points (units). 1% = 10,000 ppm; 1 g/t = 1 ppm. Oxide grades convert to element grades by fixed mass fractions.
- Contained metal = dmt × grade; payable metal applies the payable percentage and minimum deduction.
- Energy: 1 kcal = 4.1868 kJ; 1 MJ/kg = 1 GJ/t; 1 GJ = 0.9478 MMBtu.
- Liquids: 1 barrel = 158.987 litres; mass = volume × density; volumes are corrected to a stated reference temperature using official tables.
- Weight is determined by weighbridge, belt scale, draft survey, tank gauging, meters or counting, each with its own accuracy and risks; transit losses are often subject to a tolerance.
- Representative sampling, sealed duplicate samples, splitting limits and umpire rules determine final quality.
:::

:::questions
1. Convert US$85 per short ton to US$ per metric tonne.
2. A lot of 25,000 wmt has moisture of 7.5%. How many dmt does it contain, and what is a freight cost of US$24 per wmt in US$ per dmt?
3. A grade rises from 36% to 38% Mn. Express the change in percentage points and in per cent.
4. Convert 0.12% bismuth to ppm, and 2.5 g/t gold in 12,000 dmt to troy ounces.
5. What percentage of chromium does a 44% Cr₂O₃ concentrate contain?
6. A lead concentrate of 3,000 dmt grades 60% Pb. Payable terms are 95% subject to a minimum deduction of 3 units. Calculate the payable lead.
7. Convert 30,000 litres of diesel observed at 32 °C to a reference temperature of 15 °C, using α = 0.00083 per °C.
8. Convert a diesel price of US$650 per metric tonne to US$ per litre and per barrel at a density of 0.84 kg/l.
9. Explain why most error in quality determination comes from sampling rather than analysis.
10. Using the umpire rule in this chapter, find the final result if the seller reports 42.30% Cr₂O₃, the buyer 41.80%, the splitting limit is 0.30% and the umpire reports 42.20%.
:::

:::answers
1. 85 ÷ 0.907185 = **US$93.70 per metric tonne**.
2. dmt = 25,000 × 0.925 = **23,125 dmt**. Freight per dmt = 24 ÷ 0.925 = **US$25.95**.
3. **2 percentage points**, which is an increase of 2 ÷ 36 = **5.6%** in the grade.
4. 0.12% × 10,000 = **1,200 ppm**. Gold = 12,000 × 2.5 = 30,000 g ÷ 31.1035 = **964.5 troy ounces**.
5. 44 × 0.684 = **about 30.1% Cr**.
6. Deduction at 95%: 60 × 0.05 = 3.0 units, equal to the minimum, so 3.0 units apply; payable grade 57.0%. Payable lead = 3,000 × 0.57 = **1,710 t**.
7. 30,000 × [1 − 0.00083 × (32 − 15)] = 30,000 × (1 − 0.01411) = **29,576.7 litres**.
8. Litres per tonne = 1,000 ÷ 0.84 = 1,190.48. Price per litre = 650 ÷ 1,190.48 = **US$0.546**. Per barrel = 0.546 × 158.987 = **US$86.81** (using the unrounded litre price, US$86.81).
9. Because bulk lots are heterogeneous and segregate by size and density, a small sample represents the lot only if it is built from many correctly taken increments and correctly prepared. Laboratory analysis is precise, but it cannot correct a sample that does not represent the lot.
10. Difference = 0.50%, above the 0.30% splitting limit, so the umpire applies. The umpire result (42.20%) lies between the two results and is nearer the seller's (difference 0.10% against 0.40%). Final = (42.20 + 42.30) ÷ 2 = **42.25% Cr₂O₃**.
:::
