---
title: Payment Instruments
short: Payment instruments
---

:::objectives
After studying this chapter you should be able to:

- Rank the main methods of payment in international trade by risk to the seller and to the buyer.
- Explain how a documentary letter of credit works, the parties involved, and the principle of independence.
- Distinguish sight, deferred payment, acceptance and negotiation credits, and confirmed, transferable, back-to-back, revolving and standby credits.
- Apply key UCP 600 rules on examination periods, presentation, tolerances and original documents.
- Explain documentary collections, demand guarantees and standby letters of credit, and the rules that govern them.
- Calculate LC costs, tolerances and the margin structure of transferable and back-to-back credits.
:::

## The risk spectrum

The method of payment allocates the risk that one party performs and the other does not.

Table: Payment methods ranked from most secure for the seller to most secure for the buyer

| Method | How it works | Risk to seller | Risk to buyer |
|---|---|---|---|
| Cash in advance (prepayment) | Buyer pays before shipment | Lowest | Highest: buyer may not receive goods |
| Documentary letter of credit, confirmed | Banks undertake to pay against compliant documents; a bank in the seller's country adds its undertaking | Very low, if documents comply | Low to moderate: pays on documents, not goods |
| Documentary letter of credit, unconfirmed | Issuing bank undertakes to pay | Issuing bank and country risk | As above |
| Documentary collection (D/P or D/A) | Banks exchange documents for payment or acceptance, without undertaking to pay | Moderate: buyer may refuse documents | Low |
| Open account | Seller ships and invoices; buyer pays on terms | Highest | Lowest |

Security instruments can be added to any method: a **demand guarantee** or **standby LC** can secure an open account payment or a seller's performance, and **credit insurance** can protect a seller on open account.

## Documentary letters of credit

A **documentary letter of credit (LC)** is a bank's irrevocable undertaking to pay the beneficiary (the seller) against presentation of documents that comply with the credit's terms. Most LCs are subject to the ICC's **Uniform Customs and Practice for Documentary Credits, UCP 600** [@ucp600].

#### Parties

- **Applicant**: the buyer, who asks its bank to issue the credit.
- **Issuing bank**: the buyer's bank, which issues the credit and undertakes to pay.
- **Beneficiary**: the seller, who is paid.
- **Advising bank**: a bank in the seller's country that authenticates and advises the credit to the seller.
- **Confirming bank**: a bank that adds its own undertaking to pay, at the issuing bank's request.
- **Nominated bank**: the bank authorised to pay, accept or negotiate.

#### How it works

1. Buyer and seller agree in the sale contract that payment will be by LC, with its main terms.
2. The buyer applies to its bank, which issues the LC (by SWIFT MT700, Chapter 16) to the advising bank.
3. The advising bank advises the seller and, if requested and willing, confirms the credit.
4. The seller checks the LC and requests amendments to any unworkable terms.
5. The seller ships and presents the required documents to the nominated or confirming bank.
6. The bank examines the documents and, if they comply, pays (or accepts or incurs a deferred payment undertaking).
7. The documents pass to the issuing bank, which reimburses the paying bank and releases the documents to the buyer against payment or under its credit arrangements.
8. The buyer uses the documents, especially the bill of lading, to take delivery of the goods.

#### The principle of independence

Under UCP 600, a credit is separate from the sale contract on which it may be based, and banks deal with **documents and not with goods** [@ucp600]. The bank does not check whether the goods arrived or met specification; it checks only whether the documents comply on their face. This makes the LC valuable to sellers, because payment cannot be blocked by a dispute about the goods, and is also why buyers must specify the documents carefully (for example an independent inspection certificate) to protect themselves. The main exception, in most legal systems, is **fraud**: a court may stop payment where the beneficiary has presented documents it knows to be fraudulent.

#### Key UCP 600 rules

- **Irrevocability**: a credit is irrevocable even if it does not say so, and cannot be amended or cancelled without the agreement of the issuing bank, any confirming bank and the beneficiary.
- **Examination period**: a bank has a maximum of **five banking days** following the day of presentation to determine whether a presentation complies.
- **Presentation period**: where a credit requires transport documents, they must be presented not later than **21 calendar days after the date of shipment**, unless the credit states otherwise, and in any case not later than the expiry date.
- **Tolerances**: the words "about" or "approximately" before an amount, quantity or unit price allow a tolerance of **10% more or less**. If the credit does not state a quantity in packing units or individual items and does not prohibit it, a tolerance of **5% more or less** in the quantity of goods is allowed, provided the drawing does not exceed the credit amount.
- **Original documents**: at least one original of each stipulated document must be presented.
- **Refusal**: a bank that refuses documents must give a single notice stating all discrepancies.

:::example Applying UCP 600 tolerances
An LC is for "about **US$2,700,000**", covering "about **10,000 metric tonnes**" of chrome concentrate at **US$270 per tonne**.

**Tolerance on amount and quantity:** "about" allows ±10%, so the seller may draw between US$2,430,000 and US$2,970,000 and ship between 9,000 and 11,000 tonnes.

**If the words "about" were omitted** from the quantity and amount, the 5% quantity tolerance would apply to the bulk cargo (because it is not counted in units), allowing shipment between 9,500 and 10,500 tonnes, but the drawing could not exceed US$2,700,000. A shipment of 10,400 tonnes worth US$2,808,000 could be presented only for US$2,700,000, unless the credit was amended.

**Commercial meaning.** The LC's tolerance must match the contract's quantity tolerance (Chapter 14). Otherwise, the seller may ship a quantity it is entitled to ship under the contract but be unable to draw the full value under the LC.
:::

#### Types of credit

Table: Types of letter of credit

| Type | Feature | Use |
|---|---|---|
| Sight | Paid on presentation of compliant documents | Standard for many commodity sales |
| Deferred payment | Bank undertakes to pay at a future date, for example 60 days after B/L date | Gives the buyer credit; seller can discount |
| Acceptance | Bank accepts a draft (bill of exchange) payable at a future date | Similar to deferred payment, using a draft |
| Negotiation | Nominated bank may purchase (negotiate) the documents or draft before reimbursement | Gives the seller early funds |
| Confirmed | A second bank adds its undertaking | Protects against issuing bank and country risk |
| Transferable | Beneficiary (first beneficiary) can transfer the credit to a supplier (second beneficiary) | Used by intermediaries and traders |
| Back-to-back | A second, separate LC issued to the supplier on the strength of the first | Used by traders with bank facilities |
| Revolving | Amount reinstates after each drawing | Regular shipments |
| Red clause | Allows an advance to the beneficiary before shipment | Rare; pre-shipment finance |
| Standby (SBLC) | Payable on a demand stating default | Security, not normal payment (see below) |

#### Transferable credits

A **transferable credit** allows the first beneficiary, typically a trader, to transfer all or part of the credit to its supplier (the second beneficiary). The transferred credit is on the same terms except that the amount and unit price can be reduced, and the expiry, presentation and shipment dates shortened. When documents are presented, the first beneficiary substitutes its own invoice (at the higher sale price) for the supplier's and receives the difference.

:::example The margin in a transferable credit
A trader holds a transferable LC for **US$2,688,000** (9,600 dmt at US$280 per dmt). It transfers **US$2,304,000** (9,600 dmt at US$240) to its supplier.

On presentation, the supplier's documents are presented under the transferred credit; the trader substitutes its own invoice for US$2,688,000. The bank pays the supplier US$2,304,000 and the trader **US$384,000**, from which the trader must pay freight (if it chartered the vessel), insurance and its other costs.

**Commercial meaning.** A transferable credit lets a trader without its own bank facilities trade without funding the purchase. But the supplier sees the buyer's identity and the transferred terms unless the transfer is structured carefully, the supplier must present documents that comply with the original credit, and many banks are reluctant to issue or transfer such credits for traders they do not know.
:::

#### Back-to-back credits

In a **back-to-back** arrangement, the trader's bank issues a new LC to the supplier, using the buyer's LC to the trader as security. The two credits are legally separate. The trader's bank takes the risk that documents under the second credit will not comply with the first, so it issues back-to-back credits only for customers with facilities and experience.

## Documentary collections

In a **documentary collection**, the seller's bank sends the shipping documents to the buyer's bank with instructions to release them only:

- **against payment** (**D/P**, documents against payment); or
- **against acceptance** of a bill of exchange payable later (**D/A**, documents against acceptance).

Collections are governed by the ICC's **Uniform Rules for Collections (URC 522)**. Banks act only as agents and do not undertake to pay. If the buyer refuses to pay or accept, the seller still controls the goods through the bill of lading but must find another buyer or bring the goods back, often at a loss. Collections are cheaper than LCs and suit trusted relationships.

## Guarantees and standby credits

#### Demand guarantees

A **demand guarantee** (bank guarantee) is a bank's undertaking to pay the beneficiary on presentation of a complying demand, usually stating that the applicant has failed to perform. Common types in commodity and industrial supply are:

- **Performance guarantees**, securing a seller's or contractor's performance (often 5 to 10% of contract value).
- **Advance payment guarantees**, securing the refund of an advance or prepayment.
- **Payment guarantees**, securing a buyer's payment on open account.
- **Bid bonds**, securing a bidder's commitment in a tender.

Demand guarantees are usually subject to the ICC's **Uniform Rules for Demand Guarantees (URDG 758)**.

#### Standby letters of credit

A **standby letter of credit (SBLC)** works in the same way as a guarantee: it is payable on a demand stating default. Standbys are subject to UCP 600 or to the **International Standby Practices (ISP98)**. They are widely used in the United States and in international trade as security for payment or performance.

:::redflag Standby credits as "payment"
In legitimate trade, an SBLC secures payment or performance; it is not normally the way a cargo is paid for, and it is never "monetised", "leased" or "rented" for trading purposes. Offers to provide or require SBLCs or "bank guarantees" for leasing, monetisation or "trading programmes", or demands that a buyer issue an SBLC before any product is verified, are hallmarks of fraud (Chapter 34).
:::

## The cost of payment instruments

:::example Comparing the cost of confirmed and unconfirmed LCs
Illustrative bank charges for a sight LC of **US$2,700,000** for 90 days from issue to payment.

**Buyer's costs (issuing bank):** issuance commission 0.20% per quarter = US$5,400, plus SWIFT and amendment fees, say US$300.

**Seller's costs:**

| Charge | Unconfirmed (US$) | Confirmed (US$) |
|---|---:|---:|
| Advising | 250 | 250 |
| Confirmation (0.40% per quarter) | 0 | 10,800 |
| Document examination and payment (0.125%) | 3,375 | 3,375 |
| Discrepancy fees, if any | 100 | 100 |
| **Total** | **3,725** | **14,525** |

**Is confirmation worth US$10,800?** It removes the risk that the issuing bank or its country fails to pay or prevents payment. If the seller estimates a 0.5% probability of losing the full US$2.7 million, the expected loss is US$13,500, so confirmation is worth paying for. For a first-class issuing bank in a low-risk country, the expected loss is far smaller, and confirmation may not be necessary.

Bank charges vary widely; obtain the actual tariff.
:::

:::practice Choosing a payment instrument
- **New counterparty, large cargo, unfamiliar country**: confirmed sight LC from a recognised bank.
- **Established buyer, good credit, low-risk country**: unconfirmed LC, documentary collection or insured open account.
- **Buyer wants credit**: deferred payment LC that the seller can discount, or insured open account.
- **Seller asks for an advance**: an advance payment guarantee from a bank acceptable to the buyer.
- **Domestic supply to a mine or industrial customer**: open account with credit limits, credit insurance or a payment guarantee for large exposures.
:::

:::kalm Payment discipline for KALM
KALM should insist on payment terms that match its risk appetite and capital, should never ship or release goods it controls against unconfirmed promises of payment from unknown buyers, and should never pay a supplier it has not verified on the strength of documents it has not checked. It should be particularly alert to the misuse of bank instruments: no legitimate counterparty requires KALM to obtain or pay for an SBLC, MT760 or "proof of funds" before product has been verified.
:::

:::summary
- Payment methods range from cash in advance (safest for the seller) through letters of credit and documentary collections to open account (safest for the buyer).
- An LC is a bank's irrevocable undertaking to pay against compliant documents, independent of the sale contract; banks deal with documents, not goods.
- Under UCP 600, banks have up to five banking days to examine documents, transport documents must normally be presented within 21 days of shipment, "about" allows ±10%, and bulk quantities have a 5% tolerance unless prohibited.
- LCs may be sight, deferred, acceptance or negotiation; confirmed; transferable; back-to-back; revolving or red clause.
- Documentary collections (URC 522) exchange documents for payment or acceptance without bank undertakings.
- Demand guarantees (URDG 758) and standby credits (UCP 600 or ISP98) secure performance or payment; they are not normally means of paying for cargo and are never "leased" or "monetised" in legitimate trade.
- Confirmation is worth paying for when issuing bank or country risk is significant.
:::

:::questions
1. Rank cash in advance, confirmed LC, documentary collection and open account by risk to the seller.
2. Name the parties to a confirmed documentary credit.
3. Explain the principle of independence and its main exception.
4. How many banking days does a bank have to examine documents, and what is the default presentation period for transport documents?
5. An LC for "about US$1,500,000" covers "about 5,000 tonnes". What range of quantity may be shipped and what amount drawn?
6. In the transferable credit example, what is the trader's gross receipt if the sale price is US$275 per dmt?
7. Distinguish documents against payment from documents against acceptance.
8. Name four types of demand guarantee and the rules that usually govern them.
9. In the LC cost example, at what probability of loss would confirmation exactly pay for itself?
10. Why is an offer to "lease" an SBLC for a trading programme a red flag?
:::

:::answers
1. From least to most risk for the seller: cash in advance, confirmed LC, documentary collection, open account.
2. Applicant (buyer), issuing bank, beneficiary (seller), advising bank, confirming bank, and the nominated bank (often the confirming bank).
3. The credit is separate from the sale contract, and banks deal with documents, not goods: they pay against compliant documents regardless of disputes about the goods. The main exception is fraud by the beneficiary, which may allow a court to stop payment.
4. A maximum of five banking days following the day of presentation; transport documents must be presented within 21 calendar days after shipment, and within the expiry date.
5. ±10%: 4,500 to 5,500 tonnes, and US$1,350,000 to US$1,650,000.
6. Sale value = 9,600 × 275 = US$2,640,000; less US$2,304,000 to the supplier = **US$336,000**, before freight and other costs.
7. Under D/P, the buyer's bank releases the documents only when the buyer pays. Under D/A, it releases them when the buyer accepts a bill of exchange payable at a future date.
8. Performance guarantees, advance payment guarantees, payment guarantees and bid bonds, usually governed by URDG 758.
9. The confirmation fee is US$10,800. 10,800 ÷ 2,700,000 = **0.4%**.
10. Bank instruments are not leased, rented or monetised in legitimate trade; such offers are characteristic of advance-fee fraud designed to extract fees for instruments that are worthless or do not exist.
:::
