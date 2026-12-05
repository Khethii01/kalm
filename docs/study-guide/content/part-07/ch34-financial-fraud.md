---
title: Financial and Documentary Fraud
short: Financial fraud
---

:::objectives
After studying this chapter you should be able to:

- Describe the main types of financial and documentary fraud that target commodity traders and their banks.
- Explain why bank instrument "leasing", "monetisation" and "trading programmes" are fraudulent.
- Analyse major real cases (the Mercuria copper fraud, the Trafigura nickel fraud, the Qingdao warehouse fraud and the Hin Leong collapse) and the controls that would have prevented them.
- Recognise business email compromise and payment diversion, and apply payment controls.
- Apply a set of anti-fraud controls to a trading business.
- Explain what to do, and what the law requires, when fraud is suspected.
:::

## Why commodity trade attracts fraud

Commodity trade involves large sums, international counterparties, documents that represent goods located far away, and a long tradition of transactions based on trust. Fraudsters exploit each of these:

- **Distance**: the goods are in another country, so the buyer relies on documents.
- **Documents**: bills of lading, warehouse receipts and certificates can be forged or duplicated.
- **Speed and pressure**: legitimate deals sometimes move fast, so urgency does not seem unusual.
- **Intermediaries**: long chains obscure who is who.
- **Complex finance**: bank instruments are poorly understood outside banks, so false claims about them are hard for newcomers to challenge.

Fraud ranges from crude advance-fee schemes that target newcomers to sophisticated, long-running schemes that defraud the world's largest traders and banks. A company like KALM will encounter the first kind frequently and must be able to resist the second.

## Types of fraud

Table: Main types of fraud in commodity trade

| Type | How it works | Typical victims |
|---|---|---|
| Advance-fee fraud | Victim pays "fees" (proof of product, tank storage, dip test, inspection, legalisation, export permits) for a deal that does not exist | Newcomers, small traders, intermediaries |
| Bank instrument fraud | Fake or worthless SBLCs, bank guarantees, MT760s, MT799s, "proof of funds", "leasing" and "monetisation" | Newcomers, investors, intermediaries |
| Documentary fraud | Forged or altered bills of lading, warehouse receipts, inspection and assay certificates | Buyers, traders, banks |
| Cargo substitution | Goods replaced with worthless material before or after inspection | Traders, buyers |
| Duplicate financing | The same goods pledged or sold to several financiers or buyers | Banks, traders |
| Hidden losses and false accounting | A trader conceals trading losses with false documents and financing | Banks, investors |
| Business email compromise | Fraudster impersonates a supplier or customer and diverts payments to its own account | Any business |
| Impersonation | Fraudsters pose as well-known mining companies, refiners, traders or government agencies | Buyers, intermediaries |

## Bank instrument fraud

Some of the most common frauds in commodity networks involve bank instruments described in ways that sound technical but have no basis in banking practice.

#### Claims that are always false

- **"Leased" or "rented" SBLCs or bank guarantees** that can be "monetised" (turned into cash or credit lines) or used to "back" trades. Banks issue guarantees and standby credits only on behalf of their own customers, against the customer's credit or collateral, for a defined underlying obligation. They are not leased to third parties.
- **"Private placement" or "trading programmes"** that promise very high returns from trading bank instruments. No such legitimate market exists.
- **"MT799 ready, willing and able" (RWA)** messages that supposedly commit a bank to fund a deal. An MT799 is a free-format message; a bank that sends one commits to nothing unless the message itself contains a clear undertaking, which banks do not give in this way.
- **"Proof of funds" as a precondition of seeing a seller's product.** A buyer's bank balance on a given day is irrelevant to whether a seller's product exists, and the request is usually aimed at harvesting information or extracting fees.
- **"Blocked funds", "MT760 SBLC from a top 25 bank", "bank-to-bank only"** and other formulas presented as if they were standard procedures.

:::redflag Bank instrument red flags
- Any request to pay a fee to obtain, lease, verify or "activate" a bank instrument.
- Any instrument issued by a bank you cannot verify directly through the bank's official channels, or that your own bank cannot authenticate.
- Instruments "issued" by banks in unusual jurisdictions, or by entities whose names imitate real banks.
- Insistence on "bank-to-bank" contact only, with no direct verification allowed.
- Promises of extraordinary returns or risk-free profits.
:::

## Documentary and cargo fraud: four cases

#### Painted rocks instead of copper (Mercuria, 2020)

In 2020 the trading house Mercuria agreed to buy about US$36 million of blister copper from a Turkish supplier. When containers arrived in China, they were found to contain paving stones painted to resemble copper. By then Mercuria had paid more than US$30 million [@mercuria2021].

**What would have prevented it:** independent supervision of the stuffing and sealing of each container by the buyer's own inspector; verification of seal numbers at discharge against the stuffing records; payment structures that released funds only against documents verified with their issuers; and sampling and weighing of the goods, not just of documents.

#### Nickel that was not nickel (Trafigura, 2023)

In February 2023 Trafigura announced that it had discovered a "systematic fraud" by a group of companies connected to and apparently controlled by Mr Prateek Gupta, including TMT Metals and companies owned by UD Trading Group, and that it had started legal proceedings [@trafigura2023nickel]. Containers that were supposed to hold nickel were found to contain lower-value material. Trafigura booked a charge of US$577 million.

**What would have prevented it:** inspection of the contents of containers, not only the documents, at loading and at regular intervals; limits on exposure to a single counterparty and a single type of cargo; and escalation when counterparties delay or resist inspection.

#### Duplicate warehouse receipts (Qingdao, 2014)

In 2014, Chinese authorities investigated whether the metals trader Decheng Mining had used fake warehouse receipts at Qingdao and Penglai to obtain multiple loans secured against the same cargoes of metal [@reuters2014qingdao]. Banks and traders found that others claimed the same collateral (Chapter 32).

**What would have prevented it:** independent warehouses unrelated to the borrower; verification of receipts with issuers; pledge registration; physical inspection; and checks for prior claims on the same goods.

#### Hidden losses at an oil trader (Hin Leong, 2020)

The Singapore oil trader Hin Leong collapsed in 2020 owing large sums to banks, after it emerged that trading losses had been concealed and that financing had been obtained on the basis of false documents. In November 2024 its founder was sentenced to 17½ years in prison for cheating and forgery, in what prosecutors described as one of the most serious cases of trade financing fraud prosecuted in Singapore [@hinleong2024].

**What would have prevented it (from a lender's perspective):** independent verification of the underlying sales and inventory; checks that the same cargo was not financed by several banks; scrutiny of financial statements and related-party transactions; and attention to a borrower's reluctance to provide information.

:::note The lesson of the cases
These frauds were committed against some of the largest and most sophisticated participants in commodity markets, not only against newcomers. Size and experience do not protect a business; controls do. The common failures were reliance on documents without verifying the goods, reliance on counterparties' assurances, and exposure concentrated on single counterparties.
:::

## Business email compromise and payment diversion

**Business email compromise (BEC)** is one of the most common frauds affecting all businesses, including traders. A fraudster gains access to, or imitates, the email of a supplier, customer or senior executive, and sends a convincing request:

- to **change bank details** for an upcoming payment ("our bank account has changed due to an audit");
- to **make an urgent payment** to a new account ("the CEO needs this paid today, confidentially").

Because commodity payments are large and often international, a single diverted payment can be catastrophic.

:::practice Payment controls
1. **Never change a supplier's bank details on the strength of an email.** Confirm any change by telephone using a number already on file, not one in the email, and require written confirmation on the supplier's letterhead verified by a second person.
2. **Dual authorisation** for all payments above a threshold, by two people who are not under the same reporting line.
3. **Payee verification**: check that the account name matches the supplier's legal name; South African banks offer account verification services.
4. **Hold new payees**: delay the first payment to a new account until it has been independently verified.
5. **Train staff** to recognise urgency, secrecy and authority as pressure tactics.
6. **Secure email**: multi-factor authentication, domain protection (SPF, DKIM, DMARC) and alerts for look-alike domains.
:::

:::example Calculating the value of a control
Illustrative figures. A trading business makes about 120 supplier payments a year, averaging US$400,000. Industry experience suggests that, without controls, a business of this kind might face a successful payment diversion attempt once every few years.

If the probability of one successful diversion in a year without controls is **5%**, the expected annual loss is 0.05 × 400,000 = **US$20,000**. Telephone verification of bank detail changes and dual authorisation cost a few hours of staff time a month. Even ignoring the possibility of much larger payments and of reputational damage, the controls are worth far more than they cost.
:::

## Impersonation

Fraudsters frequently impersonate real organisations: well-known mining companies and their marketing arms, refineries, national oil companies, ports, inspection companies, banks and government departments. Common signs include:

- email addresses on free webmail services or look-alike domains (for example an extra letter, or a different country domain);
- letterheads copied from websites, with telephone numbers that do not match the organisation's official numbers;
- documents signed by people who do not appear in the organisation's published leadership;
- offers that the real organisation would never make (for example a major producer selling spot cargoes through an unknown intermediary at a large discount).

Verify every such approach directly with the organisation through its official website and switchboard.

## Anti-fraud controls for a trading business

Table: Core anti-fraud controls

| Control | What it prevents |
|---|---|
| Counterparty due diligence before any commitment | Dealing with fictitious, sanctioned or fraudulent parties |
| Direct verification of all documents with issuers | Forged and recycled documents |
| Own or approved independent inspection, including container stuffing and sealing | Cargo substitution and non-existent goods |
| Payment only after verification of goods and documents | Advance-fee and cargo fraud |
| No fees for proof of product, instruments or "procedures" | Advance-fee fraud |
| Payment controls (verification of bank details, dual authorisation) | Business email compromise |
| Exposure limits by counterparty, commodity and country | Concentration of losses |
| Segregation of duties and independent reporting | Internal fraud and hidden losses |
| Checks for prior pledges and duplicate sales | Duplicate financing |
| Complete transaction files | Inability to investigate and recover |

## When fraud is suspected

1. **Stop**: do not pay, sign or ship anything further.
2. **Preserve evidence**: emails with full headers, documents, call records, payment records.
3. **Inform your bank immediately** if a payment has been made; early recall requests sometimes succeed.
4. **Report** to the police (in South Africa, the South African Police Service, including its commercial crime units) and, where relevant, to the organisation being impersonated.
5. **Consider your reporting obligations.** Under section 29 of the Financial Intelligence Centre Act 38 of 2001, any person who carries on a business, or is in charge of, manages or is employed by a business, must report to the Financial Intelligence Centre if they know or suspect certain matters, including that the business has received or is about to receive the proceeds of unlawful activities or has been used, or is about to be used, for money laundering, and must not disclose the report to the persons involved [@fica2001]. Obtain legal advice on how the obligation applies.
6. **Review controls** to understand how the attempt happened and to prevent a repeat.

:::kalm Fraud resistance as a KALM capability
Because KALM is visible at events such as the Mining Indaba and on the internet, it will receive many fraudulent offers and requests. Its strongest defence is discipline: verify counterparties and documents directly, never pay fees to see product or obtain instruments, inspect goods before paying, control payments, limit exposures, and keep complete records. KALM's reputation for refusing to engage with fraudulent "procedures" will itself make it more attractive to genuine producers, buyers and banks.
:::

:::summary
- Commodity trade attracts fraud because of distance, documents, speed, intermediaries and complex finance.
- Main types: advance-fee, bank instrument, documentary, cargo substitution, duplicate financing, hidden losses, business email compromise and impersonation.
- Leased or monetised SBLCs, trading programmes, "RWA" MT799s and proof-of-funds preconditions are fraudulent ideas with no basis in banking.
- The Mercuria copper (2020), Trafigura nickel (2023), Qingdao warehouse (2014) and Hin Leong (2020) cases show that large, experienced firms are vulnerable when they rely on documents and assurances instead of verification and controls.
- Payment controls defeat business email compromise: verify bank detail changes by telephone on known numbers, use dual authorisation and payee verification.
- When fraud is suspected: stop, preserve evidence, inform the bank, report to the police, and consider the duty under section 29 of the FIC Act to report suspicious and unusual transactions.
:::

:::questions
1. Why does commodity trade attract fraud?
2. List eight types of fraud in commodity trade.
3. Why is an offer to lease an SBLC for monetisation always fraudulent?
4. What does an MT799 "ready, willing and able" message commit a bank to?
5. Describe the Mercuria copper fraud and three controls that would have prevented it.
6. What did Trafigura announce in February 2023?
7. What is business email compromise, and list four controls against it.
8. Using the example, what is the expected annual loss if the probability of a diversion is 8% and the average payment US$650,000?
9. List the steps to take when fraud is suspected.
10. Which provision of South African law requires businesses to report suspicious and unusual transactions, and to whom?
:::

:::answers
1. Large sums, international counterparties, goods located far away and represented by documents, pressure to move quickly, long intermediary chains, and complex finance that newcomers do not understand.
2. Advance-fee fraud; bank instrument fraud; documentary fraud; cargo substitution; duplicate financing; hidden losses and false accounting; business email compromise; impersonation.
3. Because banks issue guarantees and standby credits only for their own customers, against their credit or collateral, for defined obligations; they are not leased to third parties or monetised, and no legitimate market for such instruments exists.
4. Nothing, unless it contains a clear undertaking, which banks do not give in that form. An MT799 is a free-format message.
5. Mercuria agreed to buy about US$36 million of blister copper from a Turkish supplier; containers arriving in China contained painted paving stones, after more than US$30 million had been paid [@mercuria2021]. Controls: independent supervision of container stuffing and sealing; verification of seal numbers at discharge; payment only against documents verified with issuers; physical sampling and weighing.
6. That it had discovered a systematic fraud by a group of companies connected to and apparently controlled by Mr Prateek Gupta, including TMT Metals and UD Trading Group companies, relating to nickel cargoes, and that it had begun legal proceedings [@trafigura2023nickel].
7. Business email compromise is impersonation or compromise of a supplier's, customer's or executive's email to divert payments. Controls (any four): telephone verification of bank detail changes on known numbers; dual authorisation; payee account verification; holding first payments to new accounts; staff training; email security (multi-factor authentication, SPF, DKIM, DMARC).
8. 0.08 × 650,000 = **US$52,000**.
9. Stop; preserve evidence; inform the bank immediately; report to the police and the impersonated organisation; consider reporting obligations under the FIC Act; review controls.
10. Section 29 of the Financial Intelligence Centre Act 38 of 2001 requires reports to the Financial Intelligence Centre.
:::
