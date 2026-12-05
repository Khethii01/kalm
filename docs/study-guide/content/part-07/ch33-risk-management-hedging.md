---
title: Risk Management and Hedging
short: Risk management and hedging
---

:::objectives
After studying this chapter you should be able to:

- Identify the main financial and operational risks in commodity trading.
- Explain how futures, swaps, options and currency forwards are used to hedge price and exchange rate risk.
- Calculate the result of a hedged and an unhedged physical position, including a quotational period mismatch.
- Explain basis risk and why a hedge may not perfectly offset a physical exposure.
- Design a simple producer collar with options and calculate its outcomes.
- Set and manage credit limits, and describe the elements of a trading risk policy.
:::

## The risks of commodity trading

Table: Main risks in commodity trading

| Risk | Description | Example |
|---|---|---|
| Flat price risk | Loss from a change in the outright price of a commodity | Copper falls while a trader holds unsold cathode |
| Basis risk | Loss from a change in the difference between the physical price and the hedging instrument | Chrome assessment and hedging proxy move differently |
| Spread and timing risk | Loss from changes in price differences between periods, locations or qualities | Purchase priced on May average, sale on June average |
| Currency risk | Loss from exchange rate movements | Rand costs, dollar revenues |
| Interest rate risk | Change in financing costs | Rising rates increase the cost of carry |
| Credit risk | A counterparty fails to pay | Buyer insolvent after delivery on open account |
| Performance risk | A counterparty fails to deliver | Supplier fails to load |
| Country and political risk | Government action, war, inconvertibility, export bans | DRC cobalt export ban in 2025 |
| Operational risk | Errors, failures of process, people or systems, including fraud | Incorrect documents, theft, forged certificates |
| Liquidity risk | Inability to fund positions or margin calls | Margin call on a hedge during a price spike |
| Legal and compliance risk | Breach of law, sanctions or contract | Trading in sanctioned goods |

Risk management does not mean eliminating risk; a trader takes risk to earn a return. It means **choosing** which risks to take, **measuring** them, **limiting** them, and **transferring** those the business is not paid to bear.

## Hedging price risk

A **hedge** is a position that gains when the physical position loses, and vice versa. A trader who owns copper is "long" copper and loses if the price falls; it hedges by selling copper futures (going "short"), which gain if the price falls.

#### Futures

Futures contracts (Chapter 18) are standardised, exchange-traded and cleared. Examples include LME copper, aluminium, zinc and nickel; COMEX copper and gold; ICE Brent, low-sulphur gasoil and coal (API2, API4); and SGX and DCE iron ore. Futures require **initial margin** and daily **variation margin**, so a hedger must have liquidity to meet margin calls even when the physical position is gaining.

:::assumption Inputs for worked example 33.1
Invented figures for teaching only. A trader buys **500 t** of copper cathode from a Zambian producer, priced at the **LME cash average for May**, and sells it to a buyer in Europe priced at the **LME cash average for July**, plus premiums that are fixed. The averages turn out to be:

- May average: **US$9,600**.
- July average: **US$9,150**.

The trader hedges by selling 500 t of LME futures (20 lots of 25 t) at prices averaging **US$9,600** during May and buying them back at prices averaging **US$9,150** during July.
:::

:::example A quotational period mismatch, unhedged and hedged
**Unhedged.** The trader pays US$9,600 and receives US$9,150, a loss of US$450 per tonne on the metal, or **US$225,000** on 500 t, before premiums and costs. A gross margin of, say, US$80 per tonne (US$40,000) is wiped out several times over.

**Hedged.** The futures were sold at US$9,600 and bought back at US$9,150, a gain of US$450 per tonne, or **US$225,000**, which offsets the physical loss exactly. The trader keeps its US$40,000 margin, less hedging costs (commissions and the cost of financing margin).

**If prices had risen** to US$10,050 in July, the physical position would have gained US$225,000 and the hedge lost US$225,000. The hedge removes upside as well as downside.

**Commercial meaning.** The trader's business is to earn the premium and logistics margin, not to bet on copper. A mismatch between purchase and sale pricing periods creates a flat price exposure as large as the full value of the metal; hedging converts the transaction back into the margin business the trader intended.
:::

#### Swaps

A **commodity swap** is an over-the-counter agreement to exchange a fixed price for a floating (index-linked) price over a period, settled in cash. A coal producer selling at the monthly API4 average can fix its price by entering a swap in which it receives a fixed price and pays the API4 average. Swaps are used for coal, iron ore, fuels and freight, and are documented under ISDA agreements with banks.

:::example Fixing a coal price with a swap
A coal producer expects to sell **100,000 t** in each of the next three months at the API4 monthly average. It enters a swap to **receive US$95 fixed** and **pay the API4 monthly average** on 100,000 t a month.

| Month | API4 average | Physical sales (100,000 t × API4) | Swap: receive fixed − pay floating | Net revenue |
|---|---:|---:|---:|---:|
| 1 | 90 | 9,000,000 | +500,000 | 9,500,000 |
| 2 | 98 | 9,800,000 | −300,000 | 9,500,000 |
| 3 | 94 | 9,400,000 | +100,000 | 9,500,000 |

The producer receives **US$95 per tonne** each month, whatever API4 does. It still bears **basis risk** if its physical sales are priced at a differential to API4, or if its coal quality differs from the API4 specification and is adjusted.
:::

#### Options

An **option** gives its buyer the right, but not the obligation, to buy (a **call**) or sell (a **put**) at a fixed **strike price**, in exchange for a **premium**.

- A producer that buys a **put** sets a floor price while keeping the benefit of higher prices.
- A consumer that buys a **call** sets a ceiling price while keeping the benefit of lower prices.
- A **collar** combines a bought put and a sold call, with the call premium reducing or eliminating the cost of the put.

:::example A producer collar
Illustrative figures. A copper producer will sell **1,000 t** next quarter at the LME average. Copper is **US$9,500**. It buys a **put at US$9,000** (premium US$180 per tonne) and sells a **call at US$10,200** (premium US$170 per tonne). Net premium cost: **US$10 per tonne**.

| LME average | Physical revenue per t | Put payout | Call payout (owed) | Net per tonne (after US$10 premium) |
|---:|---:|---:|---:|---:|
| 8,200 | 8,200 | +800 | 0 | **8,990** |
| 9,000 | 9,000 | 0 | 0 | **8,990** |
| 9,600 | 9,600 | 0 | 0 | **9,590** |
| 10,200 | 10,200 | 0 | 0 | **10,190** |
| 11,000 | 11,000 | 0 | −800 | **10,190** |

The producer's effective price is held between **US$8,990** and **US$10,190**, at a net cost of US$10 per tonne. It gives up gains above US$10,200 in exchange for protection below US$9,000.
:::

#### Basis risk

**Basis risk** is the risk that the hedge and the physical position do not move together. It arises when:

- the physical commodity has **no exchange contract** (for example chrome ore or manganese ore) and is hedged with a related contract, or not at all;
- the physical **quality or location** differs from the contract's (South African coal of 5,500 NAR hedged with API4 at 6,000 NAR);
- the physical **pricing period** differs from the hedge's.

For commodities without liquid hedging instruments, such as chrome ore and manganese ore, traders manage price risk mainly by **back-to-back pricing**: buying and selling on the same assessment over the same period, and minimising the time they hold unpriced inventory.

## Currency risk

South African businesses with dollar revenues and rand costs (producers) or rand revenues and dollar costs (fuel importers, and buyers of imported equipment) face currency risk (Chapter 18). They manage it with:

- **Forward exchange contracts**: agreements with a bank to exchange currencies at a fixed rate on a future date.
- **Currency options**.
- **Natural hedges**: matching currencies of revenue and cost.

Under South African exchange control, forward cover is generally available through authorised dealers for genuine underlying commercial transactions.

:::example Hedging rand costs on a dollar sale
A South African exporter will receive **US$2,688,000** in 60 days and must pay rand costs of **R9 million** (trucking and port). The spot rate is **R17.00/US$**; the 60-day forward rate is **R17.15** (reflecting the interest rate difference between rand and dollars).

**Hedged:** the exporter sells US$2,688,000 forward at R17.15, receiving **R46,099,200** in 60 days, whatever the spot rate then.

**Unhedged, rand strengthens to R16.00:** receipts would be R43,008,000, **R3,091,200 less** than the hedged amount.

**Unhedged, rand weakens to R18.20:** receipts would be R48,921,600, R2,822,400 more.

Hedging fixes the rand value of the sale, so the exporter knows that its R9 million of costs and its margin are covered.
:::

## Credit risk

#### Credit limits

A trader should set a **credit limit** for each counterparty, the maximum exposure it is willing to have, based on:

- the counterparty's financial strength and payment history;
- available security (LCs, guarantees, credit insurance);
- the trader's own capital: a common discipline is that no single unsecured exposure should exceed a set percentage of the trader's equity.

:::example Setting a credit limit
A trader has equity of **R40 million**. Its policy limits any **unsecured** exposure to a single counterparty to **10% of equity** and allows exposures covered by credit insurance up to the insured limit, plus 10% of equity uninsured.

A mining customer has a credit insurance limit of **R15 million**, with **90%** indemnity.

**Uninsured component allowed:** 10% × 40,000,000 = R4,000,000.

**Insured component:** R15,000,000, of which the trader bears 10% (R1,500,000) if the customer defaults.

**Maximum credit limit:** 15,000,000 + 4,000,000 = **R19 million**, with a maximum loss on default of 1,500,000 + 4,000,000 = **R5.5 million**, or 13.75% of equity.
:::

#### Credit risk mitigants

Letters of credit (confirmed where necessary), documentary collections, guarantees and standby credits, credit insurance, netting agreements, collateral, shorter payment terms and retention of title all reduce credit risk (Chapter 31).

## A trading risk policy

A written **risk policy**, approved by the board, typically covers:

1. **Risk appetite**: which risks the business takes and which it does not.
2. **Position limits**: maximum unhedged volume or value by commodity, and maximum open time.
3. **Hedging rules**: which exposures must be hedged, with which instruments, and by whom.
4. **Counterparty limits** and credit approval procedures.
5. **Country limits**.
6. **Authority**: who may commit the company to purchases, sales and hedges, and up to what amounts.
7. **Segregation of duties**: traders, operations, risk and finance are separate, so that no one person can execute, confirm, settle and record a trade.
8. **Reporting**: daily position and profit and loss reports, independent valuation, and escalation of limit breaches.
9. **Liquidity**: provision for margin calls and stress scenarios.

:::mistake Speculating while calling it hedging
A position that is larger than the physical exposure, in the wrong direction, or held after the physical exposure has ended is speculation, not hedging. Trading losses in commodity firms have often been caused by "hedges" that were in fact speculative positions, sometimes hidden. Strict limits, independent reporting and segregation of duties prevent this.
:::

:::kalm A proportionate risk framework for KALM
As an agent or intermediary, KALM bears little price risk, but it still faces credit risk on commissions, operational and fraud risk, and reputational risk. As it moves into principal activities, it should adopt a written risk policy before its first principal trade, require back-to-back pricing for commodities without hedging instruments, hedge flat price exposure where instruments exist, set credit limits by counterparty, and separate the people who commit trades from those who confirm, pay and record them.
:::

:::summary
- Trading risks include flat price, basis, spread and timing, currency, interest rate, credit, performance, country, operational, liquidity and legal risk.
- Hedges offset physical exposures: futures (exchange-traded, margined), swaps (fixed for floating, cash-settled) and options (rights to buy or sell at a strike).
- Quotational period mismatches create exposure to the full value of the commodity; hedging restores the intended margin.
- Collars set a floor and ceiling price; puts protect producers, calls protect consumers.
- Basis risk remains when hedging instruments do not match the physical commodity; for chrome and manganese, back-to-back pricing is the main tool.
- Forward exchange contracts fix the rand value of dollar flows; exchange control permits forward cover for genuine transactions.
- Credit limits should reflect counterparty strength, security and the trader's own capital.
- A written risk policy covers appetite, limits, hedging, counterparties, authority, segregation of duties, reporting and liquidity.
:::

:::questions
1. Name eight risks in commodity trading.
2. In worked example 33.1, what would the unhedged and hedged results be if the July average were US$9,900?
3. Why must a futures hedger have access to liquidity?
4. A producer receives fixed at US$102 in a coal swap and API4 averages US$110. What is the swap settlement on 50,000 t, and what is the producer's net price?
5. What does a put option give its buyer?
6. In the collar example, what is the producer's net price if the LME average is US$8,700? And US$10,500?
7. What is basis risk, and how do traders manage price risk in chrome ore?
8. In the currency example, what are the exporter's rand receipts if unhedged and the spot rate is R16.60?
9. In the credit limit example, what is the maximum limit if the trader's equity rises to R60 million?
10. List six elements of a trading risk policy.
:::

:::answers
1. Any eight of: flat price, basis, spread and timing, currency, interest rate, credit, performance, country and political, operational, liquidity, legal and compliance.
2. Unhedged: the physical position gains (9,900 − 9,600) × 500 = **US$150,000**. Hedged: the futures lose US$150,000, so the net result on the metal is **zero**, and the trader keeps its margin.
3. Because futures require initial margin and daily variation margin; a hedge losing money must be funded immediately, even though the offsetting physical gain is realised only when the goods are sold.
4. The producer receives US$102 and pays US$110: settlement = (102 − 110) × 50,000 = **−US$400,000** (paid by the producer). Its physical sales at US$110 less the swap payment give a net price of **US$102 per tonne**.
5. The right, but not the obligation, to sell at the strike price, in exchange for a premium.
6. At US$8,700: physical 8,700 + put payout 300 − 10 = **US$8,990**. At US$10,500: physical 10,500 − call payout 300 − 10 = **US$10,190**.
7. Basis risk is the risk that the hedge and the physical position do not move together, because of differences in commodity, quality, location or timing. Chrome ore has no liquid hedging instrument, so traders use back-to-back pricing on the same assessment and period and minimise unpriced inventory.
8. 2,688,000 × 16.60 = **R44,620,800**.
9. Uninsured allowance = 10% × 60,000,000 = R6,000,000. Maximum limit = 15,000,000 + 6,000,000 = **R21 million**.
10. Any six of: risk appetite; position limits; hedging rules; counterparty limits and credit approval; country limits; authority to commit; segregation of duties; reporting and independent valuation; liquidity and stress testing.
:::
