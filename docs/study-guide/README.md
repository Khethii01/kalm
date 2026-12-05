# KALM Group: The Commodity Trading & Mining Industry Study Guide

An internal study manual for KALM Group (Pty) Ltd. It is written as a textbook: 12 parts and 46 chapters, published as five volumes and a complete edition, in print-ready PDF and screen HTML.

This folder is internal and is not part of the public website build.

## Structure

| Volume | Parts | Chapters |
|---|---|---|
| I | I Mining Industry Foundations; II Minerals and Metals | 1–11 |
| II | III Commodity Trading and International Markets; IV Commodity Pricing and Commercial Calculations | 12–20 |
| III | V Petroleum and Energy Trading; VI Logistics, Shipping and Incoterms | 21–29 |
| IV | VII Commodity Finance and Trade Finance; VIII Regulation, Compliance and Due Diligence | 30–38 |
| V | IX Commercial Strategy and Negotiation; X African Commodity Markets and Geopolitics; XI Mining Indaba Stakeholder Preparation; XII Practical Commercial Case Studies | 39–46 |

Every volume includes the front matter, a detailed contents list, the full glossary, abbreviations, and the references cited in that volume.

## Building

Requirements: Node.js 18 or later and Google Chrome (used headless to print the PDFs). No npm packages are needed.

```sh
cd docs/study-guide
node build/build.mjs              # all five volumes and the complete edition
node build/build.mjs --volume=3   # one volume
node build/build.mjs --complete   # the complete edition only
node build/build.mjs --html       # HTML only, no PDFs
node build/build.mjs --keep       # keep intermediate files in dist/.tmp
```

The output goes to `dist/`: the PDFs, plus `dist/html/` for screen reading. Each PDF is printed twice, so that the contents page shows real page numbers. Chrome builds the PDF bookmarks from the heading hierarchy. The cover is printed separately and joined by `build/pdfjoin.mjs`.

## Folders

- `content/book.json` sets out the title, the volumes, the parts and their chapter files in order, and the extra abbreviations.
- `content/front/` holds the copyright page, preface and "How to use this guide".
- `content/part-NN/` holds the part introduction (`intro.md`) and one Markdown file per chapter.
- `content/glossary/*.json` holds the glossary entries. All files are merged, and duplicate terms trigger a warning.
- `content/references.json` holds the reference list, keyed by citation id.
- `figures/*.svg` holds the figures, which are embedded inline.
- `styles/` holds the print and screen CSS and the generated `fonts.css`. The local fonts are in `assets/fonts`.
- `research/` holds dated extracts from the main sources (USGS, Minerals Council, RBCT, DMPR, SARS and others), which support the facts in the text.

## Writing conventions

The converter (`build/markdown.mjs`) supports a small Markdown dialect.

| Syntax | Result |
|---|---|
| `---` front matter with `title:` and `short:` | Chapter title and running header |
| `## Heading` / `### Heading` | Numbered section (7.1) or subsection (7.1.1) |
| `#### Heading` / `##### Label` | Unnumbered minor heading or small label (e.g. "Annotations") |
| `Table: Caption` followed by a pipe table | Numbered table |
| `![[figure-name\|Caption]]` | Numbered figure from `figures/figure-name.svg` |
| `[@key]` | Citation, e.g. "(USGS, 2026)", added to the volume's references |
| `^^sup^^`, `,,sub,,` | Superscript and subscript |
| `- [ ] item` | Printable checklist box |
| `:::type Title` … `:::` | Box |

Box types:

- `objectives`, `definition`, `keyterms`
- `example`: numbered worked example
- `formula`, `assumption`, `risk`, `redflag`, `mistake`, `kalm`, `practice`, `context`, `note`
- `sample`: numbered, with an automatic "for education only" disclaimer
- `dialogue`: written as `**Speaker:** text`
- `summary`, `questions`, `answers`

To add a chapter:

1. Create the Markdown file.
2. Add its path to `book.json`.
3. Add its glossary terms and references.
4. Build, and fix any warnings.

## Editorial standard

- **Facts are sourced and dated.** Prices, statistics, laws and company information must come from a cited, dated source. Record the source extract in `research/`.
- **Illustrative figures are labelled.** Every invented price, cost or term must sit in an `assumption` box or carry an explicit "illustrative" label.
- **Never fabricate.** No invented licences, credentials, partnerships, volumes or commercial terms for KALM or any real company. The supplier case study (Chapter 25) uses only publicly documented facts.
- **Stay lawful.** The guide must not suggest unlicensed or unlawful activity. In particular, KALM must not wholesale fuel without a petroleum wholesale licence (Chapter 24).
- **Internal certificates are not accreditations.** Completion of this guide must never be represented as an accredited qualification.
- **Every chapter is complete.** Each one has objectives, key terms, explanations, worked examples, risks, the KALM application, a summary, revision questions and answers.
- **House style.** Plain, precise English. British spelling. No em dashes in prose. Units and bases always stated (dmt or wmt, NAR or GAR, Incoterm and named place).

## Keeping it current

Figures change, and they should be refreshed at least once a year:

- USGS *Mineral Commodity Summaries*, published each February
- Minerals Council *Facts and Figures*
- RBCT annual report
- DMPR monthly fuel price statements
- SARS levy and refund notices
- Transnet results
- Mining Indaba dates

When a figure changes, update the text, the research extract and the reference entry, then rebuild. Change the edition date in `content/book.json` when a new edition is issued.
