---
title: How Commodity Trading Works
short: How trading works
---

:::objectives
After studying this chapter you should be able to:

- Explain what a physical commodity trader does, using the idea of transformation in space, time and form.
- Distinguish physical trading from paper (derivatives) trading, and spot from term business.
- Describe the main sources of a trader's margin: geographic, time, quality and logistics arbitrage, and the value of services and finance.
- Calculate the margin on a physical trade and its sensitivity to cost changes.
- Explain contango and backwardation and calculate whether a cash-and-carry trade is profitable.
- Explain the difference between principals and intermediaries, and why long intermediary chains rarely produce real transactions.
- Describe the capabilities a business needs before it can trade as a principal.
:::

## What a commodity trader does

A commodity trader buys a commodity from someone who has it and sells it to someone who needs it. That sounds simple. The value a trader adds lies in the fact that the producer and the consumer are rarely in the same place, rarely want the same quantity at the same time, and often need the product in a different form or quality from the one produced.

A useful way to think about trading is as **transformation**. The trader takes a commodity and transforms it:

- **In space**, by moving it from where it is produced to where it is consumed: chrome concentrate from a Bushveld mine to a ferrochrome smelter in China, or diesel from a refinery in India to a mine in Zambia.
- **In time**, by buying when it is produced and selling when it is needed, storing it in between, and financing it while it is stored.
- **In form**, by blending, screening, bagging or otherwise processing it to meet a buyer's specification, or by aggregating many small lots into a shipment.

Each transformation has a cost and carries risks. The trader earns a margin by performing the transformation more cheaply, more reliably or with better information than anyone else, and by managing the risks along the way.

:::definition Physical commodity trader
A business that buys and sells physical commodities in its own name, takes ownership (title) of the goods for a period, and earns a margin by moving, storing, blending, financing and managing the risks of those goods between producer and consumer.
:::

#### What traders actually do all day

The work of a trading business divides into several functions:

- **Origination**: finding and securing supply from producers, often through long relationships, prepayments or offtake agreements.
- **Marketing and sales**: finding buyers, negotiating contracts and managing customer relationships.
- **Operations**: arranging transport, inspection, documentation, storage and customs, and resolving problems as they occur.
- **Trade finance**: arranging letters of credit, borrowing against goods and managing working capital.
- **Risk management**: measuring and hedging price, currency, credit and operational risk.
- **Compliance**: counterparty due diligence, sanctions screening, anti-money-laundering controls and responsible sourcing.
- **Contracts and claims**: drafting and negotiating terms, and handling disputes on quality, quantity or performance.

A trade that looks like a single phone call between a buyer and a seller in fact depends on all these functions working together for weeks or months.

## Physical and paper trading

**Physical trading** involves the purchase, sale and delivery of real goods. **Paper trading** involves financial contracts, such as futures, swaps and options, whose value depends on commodity prices but which are usually settled in cash rather than by delivery.

The two are closely linked. Exchanges such as the London Metal Exchange and the futures markets for oil and coal provide transparent prices that physical contracts reference, and physical traders use paper contracts to **hedge** the price risk of their physical positions (Chapter 33). Some participants, such as hedge funds, trade only paper. A physical trader that speculates heavily on paper markets is taking a different kind of risk from one that hedges physical positions.

This guide is concerned mainly with physical trading, which is the business KALM is in.

## Spot and term business

- A **spot** transaction is a single sale for delivery in the near future, typically a cargo or a lot, at a price agreed now or set by a short pricing period.
- A **term** contract provides for regular deliveries over an extended period, such as monthly shipments for a year, usually at a price linked to an index or reset periodically.

Producers value term contracts because they secure sales and simplify planning; consumers value them because they secure supply. Traders often hold term contracts on both sides and use spot business to balance them. An **offtake agreement**, under which a buyer commits to purchase all or part of a mine's output for a period, is a particular kind of term contract, frequently linked to finance (Chapter 14).

## How traders make money

A trader's margin comes from the difference between the price at which it sells and the total cost of buying, transforming and delivering the commodity. The sources of that margin can be grouped as follows.

#### Geographic arbitrage

If a commodity is worth more in one place than in another by more than the cost of moving it, a trader can buy where it is cheap and sell where it is dear. In efficient markets, the difference between two locations tends towards the cost of freight between them, so the opportunity lies in moving goods more cheaply than others (through better freight contracts, larger vessels or better logistics) or in exploiting temporary dislocations.

#### Time arbitrage

If the price for future delivery is higher than the price today by more than the cost of storing and financing the commodity, a trader can buy now, store, and sell forward. This is the **cash-and-carry** trade described below.

#### Quality arbitrage and blending

A trader can buy two products that do not individually meet a buyer's specification and blend them into one that does, or buy a product that is undervalued for its quality by one market and sell it to a market that values it more. Blending coal to a target calorific value, or manganese ores to a target Mn:Fe ratio, are examples.

#### Logistics optimisation

A trader with a portfolio of supply and demand can optimise across it: assigning the nearest supply to each customer, combining cargoes into larger vessels, filling backhaul freight, or redirecting cargoes when circumstances change. The value of optionality, the ability to change plans, is often the most important source of profit for large traders.

#### Services and finance

Traders often earn as much from what they do around the commodity as from price differences: providing finance to producers through prepayments, providing credit to buyers, taking on the burden of logistics and documentation, and guaranteeing reliable supply. A buyer who pays a little more for the assurance that supply will arrive on time and on specification is paying for a service.

:::note Information is not the same as an edge
Inexperienced traders often believe their edge is information: they know a seller and a buyer who do not know each other. In practice, producers and consumers in established markets know each other, or can find each other easily. Information about who has what is rarely valuable for long. Durable margins come from capabilities that are hard to copy: logistics, finance, risk management, reliability and trust.
:::

## The economics of a physical trade

The best way to understand how thin and how fragile a trader's margin can be is to calculate one.

:::assumption Inputs for worked example 12.1
Invented figures for teaching only. A trader buys UG2 chrome concentrate FOB Maputo and sells it CFR China. The trader charters the vessel and pays freight.

- Quantity: 10,000 wmt at 4.0% moisture = 9,600 dmt.
- Purchase price: US$240 per dmt FOB Maputo.
- Sale price: US$280 per dmt CFR China.
- Freight: US$28 per wmt.
- Inspection, sampling and analysis: US$1 per wmt.
- Finance: the trader pays the seller 45 days before it is paid by the buyer, and its cost of funds is 9% a year.
- Letter of credit and banking costs: 0.3% of the sale value.
- Contingent cargo insurance (because CFR leaves main insurance with the buyer): 0.05% of the sale value.
:::

:::example The margin on a physical trade
Convert every cost to US$ per dmt (1 dmt = 1.0417 wmt).

| Item | Calculation | US$ per dmt |
|---|---|---:|
| Sale price CFR China | | 280.00 |
| less purchase price FOB Maputo | | −240.00 |
| **Gross spread** | | **40.00** |
| less freight | 28 × 1.0417 | −29.17 |
| less inspection and analysis | 1 × 1.0417 | −1.04 |
| less finance | 240 × 9% × 45 ÷ 365 | −2.66 |
| less banking and LC costs | 0.3% × 280 | −0.84 |
| less contingent insurance | 0.05% × 280 | −0.14 |
| **Net margin** | | **6.15** |

**Total net margin:** 9,600 × US$6.15 = **US$59,040** on sales of 9,600 × US$280 = US$2,688,000, a net margin of **2.2%**.

**Sensitivity.** If freight rises by just US$3 per wmt before the vessel is fixed, the cost rises by 3 × 1.0417 = US$3.13 per dmt, and the margin falls to US$3.02 per dmt, less than half. If the final grade comes in 1.0% below basis and the sale contract deducts US$8 per 1% (while the purchase contract, on different terms, gives the trader no matching reduction), the sale price falls by US$8.00 and the trade loses US$1.85 per dmt. If the buyer pays 30 days late, finance costs rise by about US$1.78 per dmt.

**Commercial meaning.** A gross spread of US$40 looked like a comfortable 14% of the sale price. After costs it was 2.2%, and quite normal variations in freight, quality or payment timing would eliminate it. This is why professional traders fix freight before they commit to a price, buy and sell on matching quality terms, use letters of credit and hedge where possible. It is also why a newcomer who calculates only the gross spread will lose money.
:::

:::formula Gross and net margin
Gross spread = sale price − purchase price (on a comparable unit basis)

Net margin = gross spread − freight − insurance − inspection − finance − banking − other transaction costs

Net margin % = net margin ÷ sale value × 100
:::

## Contango, backwardation and carry trades

Futures and forward markets give prices for delivery at different future dates. The relationship between today's price and future prices has two names:

- **Contango**: future prices are higher than the spot price. This is normal when supply is ample, because holding the commodity costs money (storage, insurance and finance), and the futures price compensates for that cost.
- **Backwardation**: future prices are lower than the spot price. This occurs when the commodity is scarce now and buyers will pay a premium for immediate delivery.

When the contango is wider than the full cost of carrying the commodity, a trader can make a riskless profit, apart from operational and counterparty risk, by buying spot, storing and selling forward.

:::example Is a cash-and-carry trade profitable?
Illustrative figures only. Copper cathode can be bought for immediate delivery at **US$9,500 per tonne** and sold for delivery in three months at **US$9,650**, a contango of **US$150**. The trader's cost of funds is **7% a year**, and storage and insurance cost **US$15 per tonne per month**.

**Carry cost for three months:**

- Finance: 9,500 × 7% × 3 ÷ 12 = US$166.25
- Storage and insurance: 3 × 15 = US$45.00
- **Total: US$211.25 per tonne**

**Result:** 150.00 − 211.25 = **a loss of US$61.25 per tonne**. The contango does not cover the cost of carry, so the trade should not be done.

**If the contango widened to US$250**, the trade would earn 250.00 − 211.25 = **US$38.75 per tonne**, a return earned by storing and financing the metal rather than by predicting the price.

**Commercial meaning.** The cash-and-carry trade shows that time arbitrage depends on the cost of finance and storage. Traders with cheap finance and their own storage can profit from contangos that others cannot. It also shows why, in normal markets, the contango tends towards the cost of carry: if it were wider, traders would buy spot and sell forward until it narrowed.
:::

## Principals and intermediaries

There are two fundamentally different ways to participate in a commodity transaction.

A **principal** buys and sells in its own name. It signs the purchase contract and the sale contract, takes title to the goods, pays the seller, invoices the buyer, and bears the risks of price, quality, delivery and non-payment. Its reward is the trading margin.

An **intermediary** does not take title. It introduces the parties or represents one of them, and is paid a commission or fee. Intermediaries include:

- **Brokers**, who bring buyers and sellers together and help them agree terms, usually paid by one or both parties.
- **Agents**, who act on behalf of one party (a sales agent for a producer, or a buying agent for a consumer) under an agency agreement, within the authority given to them.
- **Sourcing or marketing representatives**, who represent a producer or buyer in a territory.

Both roles are legitimate. They carry different responsibilities, different risks and different legal consequences, and confusion between them is a frequent source of disputes and of deception.

Table: Principal and intermediary compared

| Feature | Principal | Intermediary (broker or agent) |
|---|---|---|
| Takes title to the goods | Yes | No |
| Signs purchase and sale contracts | In its own name | No, or as agent on behalf of a named principal |
| Pays the seller | Yes | No |
| Bears price, quality and credit risk | Yes | No, beyond its own conduct |
| Needs capital and trade finance | Yes, substantial | Little |
| Earns | Trading margin | Commission or fee |
| Typical regulatory burden | Full: licences where required, customs, tax, FICA | Lower, but agents may still need licences in some sectors and must comply with the law |
| Can be "cut out" | Rarely, if it adds real value | Easily, unless protected by agreement and genuine value |

:::kalm Be clear about which role you are playing
At international events such as the Mining Indaba, counterparties will often ask KALM directly: "Are you a principal or an intermediary?" The honest answer depends on the transaction. KALM should never describe itself as a principal for a deal in which it will not take title and bear the risk, and should never imply that it controls product it does not control. Clarity builds trust: an honest, well-informed intermediary is valuable, whereas a business that claims to be a principal and then cannot perform will not be given a second chance. Chapter 45 includes model answers to this question.
:::

## Why intermediary chains fail

In commodity markets, particularly in Africa and particularly in offers circulated online, it is common to find a **daisy chain**: a long sequence of intermediaries between the party with the product and the party with the money, each adding a commission.

:::example How a commission chain kills a deal
Illustrative figures only. A genuine producer will sell chrome concentrate at **US$240 per dmt FOB**. Four intermediaries stand between the producer and a buyer, each expecting **US$3 per dmt**. The buyer's maximum acceptable price, based on the market, is **US$250 per dmt FOB**.

**Price the buyer must pay:** 240 + (4 × 3) = **US$252 per dmt**.

**Result:** the buyer's maximum is US$250, so the deal cannot close. Even with three intermediaries (US$249), the buyer would be paying almost the full market price to a chain of parties who add no transformation, finance or risk-bearing, and any principal trader with direct access to the producer could undercut them.
:::

Beyond the arithmetic, chains fail because:

- **No one in the chain can verify the product or the buyer**, so each relies on documents passed down the chain that may be copied, outdated or forged.
- **Each party protects its position by hiding the identities** of the parties on either side, which makes verification impossible.
- **Genuine producers and buyers avoid chains**, because they bring delays, confusion and reputational risk.
- **Fraudsters thrive in chains**, because the lack of transparency hides them (Chapter 38).

:::redflag Signs of a daisy chain
- The "seller" cannot name the producer, or names one who has never heard of them.
- Documents arrive as scans forwarded through several email addresses.
- Each party insists on a non-circumvention agreement before revealing anything.
- Commission arrangements are agreed before product or payment has been verified.
- The price leaves no room for logistics or finance costs.
:::

## What a principal needs

Before a business can trade as a principal, it needs:

1. **Capital** to absorb losses and to support borrowing.
2. **Trade finance facilities** from banks: letters of credit, borrowing against goods or receivables, and guarantees (Part VII).
3. **Risk management** capability: the ability to measure and hedge price, currency and credit exposure.
4. **Operations and logistics**: contracted transport, storage and inspection, and people who can manage them.
5. **Contracts expertise**, including legal support.
6. **Compliance**: counterparty due diligence, sanctions screening, anti-money-laundering controls, responsible sourcing and record keeping (Part VIII).
7. **Licences and registrations** where the law requires them, for example to wholesale petroleum products, to deal in precious metals or to export certain goods.
8. **Insurance** for cargo, liability and credit risk.
9. **Reputation**, built over many performed transactions.

These requirements are why trading is dominated in many commodities by large companies with strong balance sheets, and why a new business usually starts as an intermediary, an agent or a niche principal in a market where it has a genuine advantage.

:::summary
- A physical trader buys, takes title, and sells, earning a margin by transforming commodities in space, time and form and by managing the associated risks.
- Trading involves origination, sales, operations, finance, risk management, compliance and contracts.
- Physical trading delivers real goods; paper trading uses derivatives, which physical traders use mainly to hedge.
- Margins come from geographic, time, quality and logistics arbitrage and from providing services and finance. Information alone is rarely a lasting edge.
- Net margins are typically a small percentage of the sale value and are highly sensitive to freight, quality, finance and payment timing.
- Contango is a market where future prices exceed spot; backwardation the reverse. Cash-and-carry trades profit only when the contango exceeds the full cost of carry.
- Principals take title and risk; intermediaries introduce or represent parties and earn commissions. Each role is legitimate, but it must be stated honestly.
- Long intermediary chains add cost without value, hide the parties and attract fraud.
- Trading as a principal requires capital, finance, risk management, operations, contracts, compliance, licences, insurance and reputation.
:::

:::questions
1. Explain the idea of transformation in space, time and form, with one example of each.
2. Distinguish physical from paper trading, and explain how physical traders use paper markets.
3. List five sources of a trader's margin.
4. In worked example 12.1, what is the net margin per dmt and in total if the purchase price is US$245 per dmt?
5. In worked example 12.1, by how much could freight rise (per wmt) before the trade breaks even?
6. Define contango and backwardation.
7. Copper spot is US$9,800 and the three-month price is US$9,980. Finance costs 6% a year and storage US$12 per tonne per month. Is a cash-and-carry trade profitable?
8. State four differences between a principal and an intermediary.
9. Why do long intermediary chains rarely produce real transactions?
10. List six capabilities a business needs before it trades as a principal.
:::

:::answers
1. Space: moving chrome concentrate from a Bushveld mine to a Chinese smelter. Time: buying copper now, storing it and selling it for later delivery. Form: blending two coals to meet a buyer's calorific value specification, or aggregating small lots into a shipload.
2. Physical trading involves buying, selling and delivering real goods; paper trading involves derivatives, usually settled in cash. Physical traders use paper markets mainly to hedge the price risk of physical positions and as price references.
3. Any five of: geographic arbitrage; time arbitrage (cash and carry); quality arbitrage and blending; logistics optimisation; the value of optionality; providing finance; providing logistics and supply-reliability services.
4. The finance cost rises to 245 × 9% × 45 ÷ 365 = US$2.72. Net margin = 280 − 245 − 29.17 − 1.04 − 2.72 − 0.84 − 0.14 = **US$1.09 per dmt**; total 9,600 × 1.09 = **US$10,464**, about 0.4% of sales.
5. The margin is US$6.15 per dmt, which equals 6.15 ÷ 1.0417 = **about US$5.90 per wmt** of additional freight.
6. Contango: future prices are higher than the spot price. Backwardation: future prices are lower than the spot price.
7. Contango = US$180. Carry cost = 9,800 × 6% × 3 ÷ 12 = US$147.00 finance + 3 × 12 = US$36.00 storage = US$183.00. Result = 180 − 183 = a **loss of US$3 per tonne**, so the trade is not profitable.
8. Any four of: a principal takes title, an intermediary does not; a principal signs purchase and sale contracts in its own name; a principal pays the seller and invoices the buyer; a principal bears price, quality and credit risk; a principal needs substantial capital and trade finance; a principal earns a trading margin, an intermediary a commission.
9. Each intermediary adds a commission without adding transformation, finance or risk-bearing, so the price becomes uncompetitive; no one can verify the product or the buyer; identities are hidden; genuine parties avoid chains; and the lack of transparency attracts fraud.
10. Any six of: capital; trade finance facilities; risk management; operations and logistics; contracts expertise and legal support; compliance systems; licences and registrations where required; insurance; reputation.
:::
