---
title: Price Formation
short: Price formation
---

:::objectives
After studying this chapter you should be able to:

- Explain how commodity prices are discovered on exchanges and by price reporting agencies, and the strengths and limits of each.
- Describe the main benchmarks for the commodities in this guide.
- Explain how physical prices are built from a benchmark plus premiums, differentials and quality adjustments.
- Calculate export parity and import parity prices and explain why domestic prices tend to lie between them.
- Calculate an averaged price over a quotational period and a fixed price from a forward curve.
- Explain the effect of the US dollar and the rand on South African netbacks, and calculate it.
- Identify the fundamental and market factors that drive commodity prices.
:::

## Where prices come from

A commodity price is a number agreed between a buyer and a seller. For most physical transactions, however, that number is not negotiated from nothing. It is built from a **reference price** that the market accepts as representative, plus or minus adjustments for the particular product, place, time and terms. Understanding where reference prices come from, and how adjustments are built, is the basis of all commodity pricing.

There are three main sources of reference prices:

1. **Exchanges**, where standardised contracts are traded openly and prices are published continuously.
2. **Price reporting agencies (PRAs)**, which assess prices for products that are not exchange-traded, from surveys and reported transactions.
3. **Negotiated benchmarks and posted prices**, set by agreement between major producers and consumers (such as the annual copper TC/RC benchmark), by producers' published price lists, or by regulation (such as South Africa's regulated fuel prices, Part V).

## Exchanges

A commodity exchange provides a marketplace for **futures** and other standardised contracts. A futures contract is an agreement to buy or sell a standard quantity and quality of a commodity at a set price for delivery (or cash settlement) at a future date. Because contracts are standardised and traded by many participants, prices are transparent, and a **clearing house** stands between buyers and sellers, guaranteeing performance and requiring **margin** (collateral) that is adjusted daily as prices move.

Table: Main exchanges and contracts relevant to this guide

| Exchange | Main relevant contracts | Price unit |
|---|---|---|
| London Metal Exchange (LME) | Copper, aluminium, zinc, nickel, lead, tin, cobalt | US$ per tonne |
| CME Group (COMEX, NYMEX) | Copper, gold, silver, platinum, palladium; WTI crude oil, heating oil (ULSD), RBOB gasoline | US cents per lb (copper); US$ per troy oz; US$ per barrel or per gallon |
| ICE (Intercontinental Exchange) | Brent crude oil, low-sulphur gasoil, API2 and API4 coal futures | US$ per barrel; US$ per tonne |
| Shanghai Futures Exchange (SHFE) | Copper, aluminium, zinc, nickel, steel products | Chinese yuan per tonne |
| Dalian Commodity Exchange (DCE) | Iron ore, coking coal, coke | Chinese yuan per tonne |
| Singapore Exchange (SGX) | Iron ore swaps and futures, freight | US$ per tonne |

#### The structure of the LME

The LME has features that differ from other exchanges and matter to physical traders:

- It trades contracts for **daily prompt dates** out to three months, then weekly and monthly dates further out, rather than only monthly contracts.
- The **cash** price is for delivery two business days ahead, and the **three-month** price is the most actively traded.
- The **official prices**, set during a defined trading period each day, are the references used in most physical contracts.
- Physical delivery is made by transferring **warrants**, documents of title to metal held in LME-approved warehouses.

#### Strengths and limits of exchange prices

Exchange prices are transparent, liquid and hedgeable, which is why physical contracts use them wherever possible. Their limits are that they apply to a standard product at a standard location, and that short-term prices can be moved by financial flows, not only by physical supply and demand.

## Price reporting agencies

Many commodities, including chrome ore, manganese ore, ferroalloys, most coal grades and many petroleum products, have no liquid futures market. Their reference prices are **assessments** published by PRAs such as Argus, S&P Global Commodity Insights (Platts), Fastmarkets, CRU, McCloskey and others.

PRAs typically:

- **Define a product precisely**: grade, size, delivery basis, location and timing, for example "UG2 chrome concentrate, 40 to 42% Cr₂O₃, CIF China".
- **Collect information** on transactions, bids and offers from producers, traders and consumers.
- **Apply a published methodology** to assess a price, giving priority to verified transactions.
- **Publish** the assessment daily, weekly or monthly to subscribers.

The **IOSCO Principles for Oil Price Reporting Agencies** (2012), issued by the International Organization of Securities Commissions, set expectations for methodology, governance and transparency, and many PRAs apply them across commodities [@iosco2012].

Because assessments in thin markets rest on a limited number of reported deals, they can lag the market or be influenced by the participants who report. Contracts that reference an assessment should name the publication, the exact assessment, the averaging period, and a fallback if the assessment is discontinued.

## Benchmarks for the commodities in this guide

Table: Common price references (illustrative list)

| Commodity | Common reference | Basis |
|---|---|---|
| Copper cathode | LME Grade A cash or three-month official price; COMEX; SHFE | US$/t; US c/lb; CNY/t |
| Copper concentrate | LME price for payable copper less TC/RC; annual benchmark TC/RC | US$/dmt TC, US c/lb RC |
| Chrome ore and concentrate | PRA assessments, for example South African UG2 concentrate CIF China | US$/dmt |
| Ferrochrome | PRA assessments; European benchmark price; Chinese tender prices | US c/lb Cr; CNY/t |
| Manganese ore | PRA assessments for 44% and 37% Mn CIF China | US$/dmtu |
| Iron ore | 62% Fe fines CFR China indices; DCE and SGX futures | US$/dmt |
| Thermal coal | API4 (FOB Richards Bay), API2 (CIF ARA), NEWC (FOB Newcastle) | US$/t |
| Crude oil | Brent (ICE), WTI (NYMEX), Dubai/Oman | US$/bbl |
| Refined fuels | PRA assessments (for example Singapore, Arab Gulf, Mediterranean, North-West Europe) and ICE gasoil futures | US$/bbl or US$/t |
| Gold and PGMs | LBMA gold and silver prices; LPPM platinum and palladium prices; COMEX and NYMEX futures | US$/oz |

## Building a physical price

A physical price is usually built from components:

**Physical price = reference price ± location adjustment ± quality adjustment ± timing adjustment ± premium or discount for terms**

- **Location**: freight and logistics between the reference location and the actual delivery point. A price "FOB Maputo" can be derived from "CIF China" by deducting freight and insurance.
- **Quality**: adjustments for grade and impurities relative to the reference specification.
- **Timing**: the difference between the reference period and the delivery period, which in a forward market is the contango or backwardation.
- **Terms**: payment terms, credit, volume, flexibility, the reliability of the counterparty and the brand.

#### Parity pricing

Two concepts are central to pricing in a country like South Africa, which both exports and imports commodities.

:::definition Export parity and import parity
**Export parity price** is the price a domestic seller could obtain by exporting: the international price at the export port less the costs of getting the product from the seller to that port. It is the minimum a seller should accept domestically.

**Import parity price** is the cost to a domestic buyer of importing: the international price delivered to the import port plus port costs, duties and inland transport to the buyer. It is the maximum a buyer should pay domestically.
:::

Domestic prices tend to settle between export parity and import parity. Where a country is a large net exporter (as South Africa is in coal, chrome and manganese), domestic prices tend towards export parity. Where it is a net importer (as South Africa is for most refined fuels), domestic prices tend towards import parity. South Africa's regulated fuel prices are based on an import parity concept, the Basic Fuel Price (Part V).

:::assumption Inputs for worked example 18.1
Invented figures for teaching only. A Mpumalanga colliery sells thermal coal of 6,000 kcal/kg NAR. A domestic industrial buyer in Gauteng wants to buy.

- API4 (FOB Richards Bay, 6,000 NAR): US$95 per tonne.
- Rail and terminal costs from the colliery to FOB Richards Bay: US$22 per tonne.
- Exchange rate: R18.00 per US dollar.
- Import alternative for the buyer: coal CIF Richards Bay at US$110 per tonne, plus port handling US$6 per tonne, plus rail or road from Richards Bay to the buyer US$30 per tonne.
- Road transport from the colliery to the buyer: R250 per tonne.
:::

:::example Export parity and import parity for domestic coal
**Export parity at the mine gate:** 95 − 22 = US$73 per tonne × 18.00 = **R1,314 per tonne**. The colliery should not sell domestically, at the mine gate, for less than this if it has export capacity, because exporting would earn more.

**Delivered export parity at the buyer:** 1,314 + 250 = **R1,564 per tonne** delivered.

**Import parity delivered to the buyer:** (110 + 6 + 30) = US$146 × 18.00 = **R2,628 per tonne**.

**Negotiating range:** a delivered price between about R1,564 and R2,628 per tonne. In practice, because South Africa exports coal, competition among collieries pushes domestic prices towards the lower end, adjusted for quality, reliability and whether the colliery actually has export allocation. A colliery without rail or terminal allocation cannot realise export parity, so its true alternative is a lower domestic price.

**Commercial meaning.** Parity analysis tells both parties where the walls of the negotiation are. A seller asking above import parity, or a buyer offering below export parity to a seller with export access, is unlikely to succeed.
:::

## Averaging and fixing prices

#### Averaging over a quotational period

Many contracts price at the **average of a reference over a period** (the quotational period, Chapter 8), which reduces the effect of a single day's price and makes hedging straightforward.

:::example Calculating an averaged price
Illustrative LME copper cash official prices for a five-day quotational period:

| Day | Price (US$/t) |
|---|---:|
| Monday | 9,612.00 |
| Tuesday | 9,580.50 |
| Wednesday | 9,655.00 |
| Thursday | 9,701.50 |
| Friday | 9,688.00 |
| **Sum** | **48,237.00** |

**Average:** 48,237.00 ÷ 5 = **US$9,647.40 per tonne**.

Contracts define which days count (exchange business days), which price (cash, three-month, settlement), how missing days are handled, and how the average is rounded.
:::

#### Fixed prices and the forward curve

A buyer or seller can convert an averaged or future price into a **fixed price** by agreeing a price now for future delivery. The fair fixed price reflects the market's **forward curve**: the prices for delivery at future dates. A trader agreeing to fix a price for a customer hedges by trading the corresponding forward or futures contract, and charges for the service and the risk.

:::example Offering a customer a fixed price
A cable manufacturer wants to buy 200 tonnes of copper cathode for delivery in three months at a fixed price. The LME three-month price is **US$9,700**. The trader's agreed premium for the brand and delivery is **US$140**, and it charges **US$15** for fixing the price and carrying the hedge.

**Fixed price offered:** 9,700 + 140 + 15 = **US$9,855 per tonne**, for 200 t = **US$1,971,000**.

The trader buys 200 t of LME three-month copper to hedge. If copper rises to US$10,200 by delivery, the trader buys physical metal at the higher price but gains on the LME position, and its margin is protected (Chapter 33).
:::

## Currency

Almost all internationally traded commodities are priced in **US dollars**. South African producers' costs, however, are mainly in **rand**, and domestic buyers pay in rand. The exchange rate therefore directly affects producers' revenues and domestic prices.

- A **weaker rand** (more rand per dollar) increases the rand value of dollar-priced exports and the rand cost of dollar-priced imports.
- A **stronger rand** does the reverse.

:::example The effect of the rand on a producer's netback
A manganese producer's netback is US$100 per dmt at the mine gate. Its cash cost of production is R1,500 per dmt.

| Exchange rate (R/US$) | Netback (R/dmt) | Cash margin (R/dmt) | Margin change |
|---|---:|---:|---:|
| 17.00 | 1,700 | 200 | |
| 18.00 | 1,800 | 300 | +50% |
| 19.00 | 1,900 | 400 | +100% |

A 5.9% weakening of the rand from R17 to R18 raises the cash margin by 50%, because costs are in rand and revenue is in dollars.

Illustrative figures only.
:::

The same leverage works in reverse. A strong rand, combined with weak dollar prices, can push marginal South African producers into losses. Exchange rate risk is managed with forward contracts and other instruments (Chapter 33), and in South Africa is subject to exchange control rules administered by the South African Reserve Bank through authorised dealers.

:::practice Where to find exchange rates
Use a single, stated source of exchange rates in calculations, such as the South African Reserve Bank's published rates or a named bank's rate at a stated time, and record it. For contracts that convert dollar prices into rand, specify the source, the date and the time of the rate.
:::

## What drives prices

Prices move because of changes in fundamentals and in market conditions.

#### Fundamentals

- **Demand**: economic growth, construction and industrial activity, especially in China; steel production for chrome, manganese, iron ore and coking coal; electricity demand and policy for thermal coal; vehicle and electronics production for copper and battery metals.
- **Supply**: mine output, new projects, mine closures and disruptions (strikes, accidents, floods, power cuts), smelter capacity, and logistics constraints.
- **Inventories**: stocks at exchanges, ports (for example chrome ore stocks at Chinese ports) and consumers. Rising stocks signal oversupply; falling stocks signal tightness.
- **Costs**: the **cost curve** (Chapter 1). Prices below the costs of a large share of producers tend to cause cutbacks, which support prices; high prices encourage new supply.
- **Policy**: export bans, quotas and taxes (such as the DRC's 2025 cobalt export ban and quotas), import tariffs (such as US tariffs on copper products), environmental policy and sanctions.

#### Market factors

- **The US dollar**: a weaker dollar tends to raise dollar commodity prices, and vice versa.
- **Interest rates**: higher rates raise the cost of holding inventory and reduce speculative demand.
- **Financial flows**: investment and speculative positions in futures markets.
- **Freight rates**: which change the delivered cost and the spreads between regions.
- **Sentiment and expectations**: markets price expected future conditions, not only current ones.

:::mistake Forecasting with conviction
No one forecasts commodity prices reliably. A trader's job is not to predict prices but to manage exposure to them: to buy and sell on matching price terms, hedge where possible, and avoid positions that a price move could make fatal. Treat any counterparty who promises a certain future price, or a "guaranteed" margin, with caution.
:::

:::kalm Pricing discipline for KALM
KALM should base every quotation on a named reference price, a written build-up of adjustments (location, quality, timing, terms), and stated sources and dates for all inputs, including the exchange rate. For domestic sales of export commodities, it should calculate export and import parity so that it knows the realistic range. It should subscribe to, or obtain access to, the price assessments it needs before it negotiates contracts that reference them.
:::

:::summary
- Reference prices come from exchanges, price reporting agencies, and negotiated, posted or regulated benchmarks.
- Exchanges offer transparent, hedgeable prices for standard contracts; the LME has daily prompts, cash and three-month prices, official prices and warrant-based delivery.
- PRAs assess prices for products without liquid futures, using published methodologies; contracts should name the assessment and provide fallbacks.
- A physical price is a reference price adjusted for location, quality, timing and terms.
- Export parity (international price less costs to the export port) and import parity (international delivered price plus costs to the buyer) bound domestic prices.
- Averaging over a quotational period, or fixing from the forward curve with a hedge, determines the final price.
- Commodity prices are in US dollars; rand movements strongly affect South African producers' margins.
- Prices are driven by demand, supply, inventories, costs and policy, and by the dollar, interest rates, financial flows, freight and sentiment.
:::

:::questions
1. Name the three main sources of reference prices.
2. What does a clearing house do on a futures exchange?
3. Describe four features of the LME that matter to physical traders.
4. What should a contract that references a PRA assessment specify?
5. Write the general formula for building a physical price.
6. Define export parity and import parity.
7. In worked example 18.1, recalculate export and import parity if the exchange rate is R19.00 per dollar.
8. Calculate the average of these five prices: US$9,450, US$9,505, US$9,480, US$9,530 and US$9,560.
9. In the rand example, what is the cash margin at R16.50 per dollar?
10. List five fundamental and three market factors that drive commodity prices.
:::

:::answers
1. Exchanges; price reporting agencies; negotiated, posted or regulated benchmarks.
2. It stands between buyers and sellers, guaranteeing the performance of contracts, and requires margin that is adjusted daily as prices move.
3. Daily prompt dates to three months; the cash (two business days) and three-month prices; official prices used in physical contracts; physical delivery by warrants for metal in approved warehouses.
4. The publication, the exact assessment (product and basis), the averaging period and rules, and a fallback if the assessment is unavailable or discontinued.
5. Physical price = reference price ± location adjustment ± quality adjustment ± timing adjustment ± premium or discount for terms.
6. Export parity is the price obtainable by exporting: the international price at the export port less the seller's costs to that port. Import parity is the cost of importing: the international delivered price plus port costs, duties and inland transport to the buyer.
7. Export parity at the mine gate = 73 × 19 = **R1,387**; delivered = 1,387 + 250 = **R1,637**. Import parity delivered = 146 × 19 = **R2,774**.
8. Sum = 47,525; average = **US$9,505.00**.
9. Netback = 100 × 16.50 = R1,650; margin = 1,650 − 1,500 = **R150 per dmt**.
10. Fundamentals (any five): demand, supply, inventories, production costs and the cost curve, policy (export restrictions, tariffs, sanctions), logistics constraints. Market factors (any three): the US dollar, interest rates, financial flows, freight rates, sentiment and expectations.
:::
