# Copy to review

English copy drafted on 2026-10-19 to replace `TODO_COPY` placeholders. Every string lives in
`src/i18n/en.json`; edit it there. Tick a line once you have approved or rewritten it.

**All 144 items were approved on 2026-10-26, and the 38 added since on 2026-10-27.** New drafts are added below as unticked lines.
Hindi (`src/i18n/hi.json`) is still `TODO_COPY_HI` everywhere except the site name and the language
switch.

## Things to check before approving

- **Principle "Post-tax and inflation-aware"** (`principle.realTerms.body`): the car fuel tool charges
  interest on the extra price but does not adjust for inflation or tax. The draft says "time value of
  money" to stay accurate today. Tighten it once rent vs buy and solar exist.
- **Principle "No product recommendations"** (`principle.noProducts.body`): says nothing about how the
  site earns money, because that isn't decided. Add a line if you want one.
- **Disclaimers** (`footer.disclaimer`, `tool.disclaimer`): the "not registered with SEBI or IRDAI"
  wording comes from your spec. Have someone qualified check the legal pages in M6.
- **Worked example** (`carFuel.workedExample.intro`): cites the Lucknow prices from your workbook
  (September 2026). Update it when the data file changes.

## Strings

| Key                                                                                                                                                                                                                            | Where it shows                                                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [x] `site.description`                                                                                                                                                                                                         | Meta description for the home page                                                                                                                                                                                      |
| [x] `home.intro`                                                                                                                                                                                                               | Home hero, under the headline                                                                                                                                                                                           |
| [x] `tool.rentVsBuy.question`                                                                                                                                                                                                  | Home decisions list (coming soon)                                                                                                                                                                                       |
| [x] `tool.solar.question`                                                                                                                                                                                                      | Home decisions list (coming soon)                                                                                                                                                                                       |
| [x] `principle.assumptions.body`                                                                                                                                                                                               | Home, "How we work"                                                                                                                                                                                                     |
| [x] `principle.conservative.body`                                                                                                                                                                                              | Home, "How we work"                                                                                                                                                                                                     |
| [x] `principle.realTerms.body`                                                                                                                                                                                                 | Home, "How we work" (see note above)                                                                                                                                                                                    |
| [x] `principle.noProducts.body`                                                                                                                                                                                                | Home, "How we work" (see note above)                                                                                                                                                                                    |
| [x] `footer.disclaimer`                                                                                                                                                                                                        | Footer on every page                                                                                                                                                                                                    |
| [x] `assumptions.intro`                                                                                                                                                                                                        | Top of the assumptions panel                                                                                                                                                                                            |
| [x] `tool.disclaimer`                                                                                                                                                                                                          | Under every tool's question                                                                                                                                                                                             |
| [x] `carFuel.metaDescription`                                                                                                                                                                                                  | Meta description for the car fuel tool                                                                                                                                                                                  |
| [x] `carFuel.explanation`                                                                                                                                                                                                      | Car fuel tool, "How this works"                                                                                                                                                                                         |
| [x] `carFuel.workedExample.intro`                                                                                                                                                                                              | Car fuel tool, "Worked example"                                                                                                                                                                                         |
| [x] `carFuel.faq.1.q` – `carFuel.faq.4.a`                                                                                                                                                                                      | Car fuel tool, "Questions" (4 pairs)                                                                                                                                                                                    |
| [x] `home.tools.upcomingHeading`                                                                                                                                                                                               | Home, heading above upcoming decisions                                                                                                                                                                                  |
| [x] `tool.prepay.*`, `tool.carLoan.*`, `tool.ac.*`, `tool.taxRegime.*`                                                                                                                                                         | Home, upcoming decisions (title and question)                                                                                                                                                                           |
| [x] `solar.*` (labels, notes, verdicts, working, flips, checklist, explanation, FAQ)                                                                                                                                           | Rooftop solar tool                                                                                                                                                                                                      |
| [x] `solar.metaDescription`                                                                                                                                                                                                    | Meta description for the solar tool                                                                                                                                                                                     |
| [x] `tool.carFuel.question`, `nav.carFuel`, `carFuel.metaDescription`, `site.description`                                                                                                                                      | Updated for EV                                                                                                                                                                                                          |
| [x] EV labels and notes (`input.ev*`, `note.ev*`, `input.homeRate`, `input.publicRate`, `checklist.ev.*`)                                                                                                                      | Car tool, EV option                                                                                                                                                                                                     |
| [x] `hero.*`                                                                                                                                                                                                                   | Home hero live example and its tabs                                                                                                                                                                                     |
| [x] `rentBuy.*` (labels, notes, verdicts, working, flips, checklist, explanation, FAQ)                                                                                                                                         | Rent vs buy tool                                                                                                                                                                                                        |
| [x] `prepay.*`, `page.methodology.prepay.*` (labels, notes, verdicts, working, flips, checklist, explanation, FAQ, methodology)                                                                                                | Prepay or invest tool (drafted 2026-10-20)                                                                                                                                                                              |
| [x] `carLoan.*`, `page.methodology.carLoan.*`, shared `detail.chartReturns*`, `returns.*`                                                                                                                                      | Cash or car loan tool (drafted 2026-10-20). Note on the loan rate says dealers may quote a flat rate; check you are happy stating that                                                                                  |
| [x] `ac.*`, `page.methodology.ac.*`                                                                                                                                                                                            | AC payback tool (drafted 2026-10-21). Mentions the star label's yearly units; no BEE rules or figures are stated                                                                                                        |
| [x] `taxRegime.*`, `page.methodology.taxRegime.*`                                                                                                                                                                              | Old or new tax regime tool (drafted 2026-10-21). States the scope (tax year 2026-27, under 60, no surcharge above ₹50 lakh); the checklist says the new regime is the default and switching rules differ by income type |
| [x] `tool.plotVs.*`, `plotVs.*`, `page.methodology.plotVs.*`                                                                                                                                                                   | Plot vs FD vs mutual fund tool (drafted 2026-10-21). Scope line, checklist and FAQ; tax rates come from `src/data/incomeTax.json`                                                                                       |
| [x] `tool.saving.*`, `saving.*`, `page.methodology.saving.*`                                                                                                                                                                   | SIP vs PPF vs RD tool (drafted 2026-10-21). PPF rules and rate come from `src/data/smallSavings.json`; the checklist mentions the old-regime PPF deduction without stating its limit                                    |
| [x] `equityTax.*`, `saving.taxNote.*`, `plotVs.taxNote.*`                                                                                                                                                                      | Tax shown under each comparison bar, and a "How equity gains are taxed" note (2026-10-22). Rates come from `src/data/incomeTax.json`; the 9.1% example is tested                                                        |
| [x] `hero.rentLocked`, `hero.rentCta`                                                                                                                                                                                          | Home hero, Rent vs buy tab                                                                                                                                                                                              |
| [x] `page.methodology.*`                                                                                                                                                                                                       | Methodology page (formulas checked against the code)                                                                                                                                                                    |
| [x] `page.changelog.*`, `src/data/changelog.json` entries                                                                                                                                                                      | Assumptions changelog                                                                                                                                                                                                   |
| [x] `page.about.*` (author section is still `TODO_COPY`)                                                                                                                                                                       | About page                                                                                                                                                                                                              |
| [x] `page.disclaimer.*`                                                                                                                                                                                                        | Disclaimer page (needs review by someone qualified)                                                                                                                                                                     |
| [x] `page.terms.*` (governing-law line ends in `TODO_COPY`: add courts or city if you want one)                                                                                                                                | Terms page (needs review by someone qualified)                                                                                                                                                                          |
| [x] `page.privacy.*`                                                                                                                                                                                                           | Privacy page; update the analytics section before switching analytics on                                                                                                                                                |
| [x] `page.trademarks.*`                                                                                                                                                                                                        | Trademark notice                                                                                                                                                                                                        |
| [x] `page.notFound.*`                                                                                                                                                                                                          | 404 page                                                                                                                                                                                                                |
| [x] `footer.link.*`, `footer.nav`, `site.description` (now names all three tools)                                                                                                                                              | Footer and meta description                                                                                                                                                                                             |
| [x] `footer.group.tools` ("Calculators"), `footer.group.learn` ("Learn"), `footer.legal` ("Legal")                                                                                                                             | Compact footer (drafted 2026-10-20)                                                                                                                                                                                     |
| [x] `home.cta` ("See the calculators"), `home.intro` ("Pick a calculator, …")                                                                                                                                                  | Home hero button renamed (2026-10-20)                                                                                                                                                                                   |
| [x] `home.tools.heading` ("Calculators", was "Decisions")                                                                                                                                                                      | Home section heading renamed (2026-10-21)                                                                                                                                                                               |
| [x] `home.group.*` (Your car; Your home and loans; Saving, investing and tax; Your power bill), `tool.*.gives` (one line per calculator on what the answer tells you)                                                          | Home calculators grouped by area (2026-10-22)                                                                                                                                                                           |
| [x] `resultBar.cta`, `example.useMine` ("Use my numbers"), `compare.*`, `carLoan.side.*`, `prepay.side.*`, `rentBuy.side.*`                                                                                                    | Answer cards: comparison bars, phone answer bar on every tool, link from the example note to the inputs (2026-10-21)                                                                                                    |
| [x] `tier.*`, `refine.title` ("Filled in for you"), `*.summary`, `ac.in.basic*`/`ac.in.efficient*`, `rentBuy.group.costs`, `taxRegime.group.more`, `plotVs.group.assumed`, `saving.group.assumed`                              | Inputs in three tiers: Your numbers, Check these, Filled in for you (2026-10-21)                                                                                                                                        |
| [x] `assumptionsTable.fdRate`, `.inflation`, `.equityReturn`, `.energyPriceRise`                                                                                                                                               | Assumptions changelog table                                                                                                                                                                                             |
| [x] `fuel.all`, `inputs.quickLegend`, `inputs.group.*` (essentials, mileage, money, extras), `refine.title`, `carFuel.refineHint`, `carFuel.needPricesAll`                                                                     | Car tool: quick mode and "All three"                                                                                                                                                                                    |
| [x] `input.insurance`, `input.resale`, `input.*OneOff*`, `note.insurance`, `note.resale`, `note.*OneOff*`, `note.oneOffYear`                                                                                                   | Car tool extras                                                                                                                                                                                                         |
| [x] `verdict.resale`, `verdict.resaleDetail`, `stat.resaleCar`, `stat.netHelpResale`, `carSet.*`, `chart.setTitle`, `chart.setLine`                                                                                            | Car tool results                                                                                                                                                                                                        |
| [x] `scenarios.*`                                                                                                                                                                                                              | Save, compare and print (all tools)                                                                                                                                                                                     |
| [x] `rentBuy.group.essentials`, `rentBuy.refineHint`, `rentBuy.in.prepayYearly`, `rentBuy.in.monthlyIncome` (+ notes), `rentBuy.stat.interestPaid`, `.loanEnds`, `.loanYear`, `.loanAfter`, `.emiShare`, `rentBuy.col.prepaid` | Rent vs buy: quick mode and loan extras                                                                                                                                                                                 |
| [x] `solar.group.essentials`, `solar.refineHint`, `solar.stat.coverage`, `solar.stat.lifetimeSaving`                                                                                                                           | Solar: quick mode and new figures                                                                                                                                                                                       |

## Blog posts (drafts for your review)

Each post's numbers are recomputed by `src/content/blogNumbers.test.ts`; if a price or model changes, that test fails and the post needs updating. Examples are labelled illustrative in the text.

| Post                                                             | Kind           | Check especially                                                                                                                        |
| ---------------------------------------------------------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| [x] `src/content/blog/when-does-a-cng-car-pay-back.md`           | Decision       | Uses Lucknow prices of 19 Oct 2026 and the illustrative 18 km/L, 26 km/kg car                                                           |
| [x] `src/content/blog/is-rooftop-solar-worth-it.md`              | Decision       | Made-up 3 kW example; no subsidy or tariff figures until those are verified                                                             |
| [x] `src/content/blog/rent-or-buy-the-maths-people-skip.md`      | Decision       | Made-up ₹50 lakh example; 7% stamp duty is illustrative, not the UP rate                                                                |
| [x] `src/content/blog/where-your-emi-goes.md`                    | Money idea     | Mentions prepayment charges and tax benefits only as things to check                                                                    |
| [x] `src/content/blog/break-even-the-number-to-ask-for.md`       | Money idea     |                                                                                                                                         |
| [x] `src/content/blog/todays-rupees.md`                          | Money idea     |                                                                                                                                         |
| [x] `src/content/blog/lucknow-cng-107-october-2026.md`           | Price update   | Mentions ₹95.75, the price the tool used before the update                                                                              |
| [x] `src/content/blog/old-or-new-tax-regime-2026-27.md`          | Decision       | Drafted 2026-10-22. Three salaries worked through; rules from `incomeTax.json`; advice to tell the employer early                       |
| [x] `src/content/blog/is-12-lakh-income-tax-free.md`             | Money idea     | Drafted 2026-10-22. Rebate and marginal relief, with the ₹13 lakh example                                                               |
| [x] `src/content/blog/how-mutual-fund-gains-are-taxed.md`        | Money idea     | Drafted 2026-10-22. Says shares and equity funds follow the same rates, and that selling across years uses the exemption more than once |
| [x] `src/content/blog/sip-vs-ppf-15-years.md`                    | Decision       | Drafted 2026-10-22. PPF loan and withdrawal years and the old-regime deduction from the NSI page                                        |
| [x] `src/content/blog/prepay-home-loan-or-invest.md`             | Decision       | Drafted 2026-10-22. The ₹2 lakh interest limit is labelled illustrative, not stated as the rule                                         |
| [x] `src/content/blog/lower-emi-or-shorter-loan.md`              | Money idea     | Drafted 2026-10-22. Same ₹40 lakh loan both ways                                                                                        |
| [x] `src/content/blog/plot-vs-mutual-fund.md`                    | Decision       | Drafted 2026-10-22. 7% stamp duty is illustrative; says rates differ by state                                                           |
| [x] `src/content/blog/fd-real-return-after-tax-and-inflation.md` | Money idea     | Drafted 2026-10-22. Real return by slab at 6% inflation; says FD interest is taxed with your income each year                           |
| [x] `src/content/blog/is-a-5-star-ac-worth-it.md`                | Decision       | Drafted 2026-10-22. Made-up AC figures, not any real model; describes the star label's units a year only in general terms               |
| [x] `src/content/blog/car-loan-or-cash.md`                       | Decision       | Drafted 2026-10-22. Explains flat rates with a computed 9.15% equivalent                                                                |
| [x] `blog.*`, `nav.blog`, `footer.link.blog`, `home.notes.*`     | Blog interface |                                                                                                                                         |
| [x] `takeaway` in the three decision guides' front matter        | Guide cards    | Figure and label for each listing card, taken from the guide's own example (a test checks the figure appears in the text)               |

## Phase 1: answer first, plain words (drafted 2026-10-20)

Example values the tools now open with. They are labelled "Example" on the page and are illustrations, not market data. Approve or replace each.

| Tool                          | Example values                                                                                                                                                                                                                                                                                                                    |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [x] Car                       | Petrol car ₹7,00,000, CNG car ₹7,90,000 (the spec's ₹90,000 premium), EV ₹12,00,000; EV 7 km a kWh, 80% charged at home at ₹8 a unit, the rest at ₹20; 1,800 km a month; 18 km/L and 26 km/kg. Fuel prices: Lucknow (verified) until the visitor picks a city                                                                     |
| [x] Rent vs buy               | Home ₹50,00,000, rent ₹15,000 a month, loan 9%, stamp duty and registration 7%, maintenance 0.5% a year, selling cost 2%, return 8% after tax, other costs ₹50,000, property tax ₹6,000 a year, deposit ₹45,000 (the blog post's illustration); keys `rentBuy.verdict.flipBuy`, `rentBuy.verdict.flipRent`, `rentBuy.exampleNote` |
| [x] Prepay or invest          | Loan ₹40,00,000 at 9% with 20 years left (the "Where your EMI goes" guide's loan), ₹5,00,000 to put in, return 8% after tax, EMI kept; no charge or tax entered. Keys `prepay.exampleNote`, `prepay.verdict.*`                                                                                                                    |
| [x] Cash or car loan          | On-road price ₹10,00,000, processing fee ₹5,000, return 7% after tax; loan rate 9% from the car-loan default, 20% down over 5 years. Keys `carLoan.exampleNote`, `carLoan.verdict.*`                                                                                                                                              |
| [x] AC payback                | Cheaper AC ₹35,000 and 1,100 units a year; efficient AC ₹45,000 and 750 units a year; ₹7 a unit; use 100% of the label. Made-up figures, not any real model. Keys `ac.exampleNote`, `ac.verdict.*`                                                                                                                                |
| [x] Old or new tax regime     | Salary ₹15,00,000, old-regime deductions ₹2,50,000. Tax rules are not examples: they come from `src/data/incomeTax.json` (verified, sources listed there)                                                                                                                                                                         |
| [x] Plot vs FD vs mutual fund | Plot ₹20,00,000, stamp duty and registration 7%, other buying costs ₹20,000, yearly costs ₹5,000, selling 2%, FD 7%, tax rate 31.2%; plot growth 5% and fund return 10% from the scenario table                                                                                                                                   |
| [x] SIP vs PPF vs RD          | ₹10,000 a month for 15 years, RD 7%, tax rate 31.2%; fund return 10% from the scenario table; PPF at the verified 7.1%                                                                                                                                                                                                            |
| [x] Solar                     | 3 kW for ₹1,80,000, no subsidy, 300 units a month at ₹7 average, 4 units per kW a day, 0.5% panel loss a year (the blog post's illustration); keys `solar.verdict.payback`, `solar.verdict.paybackDetail`, `solar.exampleNote`                                                                                                    |

| Key                                                                                                                                                                                                                                                                                                                                  | Where it shows             |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------- |
| [x] `inputs.example`, `carFuel.exampleNote`, `detail.*`, `duration.*`                                                                                                                                                                                                                                                                | All tools                  |
| [x] `verdict.paysBack`, `verdict.plain.*`, `verdict.range`                                                                                                                                                                                                                                                                           | Car verdict in plain words |
| [x] Renamed: `stat.monthlySaving`, `stat.totalCost`, `chart.netTitle`, `chart.netWithInterest`, `chart.netNoInterest`, `scenario.*`, `working.result1`, `working.result2`, `working.months`, `working.km`, `working.years`, `working.longRun`, `solar.stat.irr`, `solar.stat.net`, `rentBuy.stat.neededAppreciation`, `note.horizon` | Plain-language pass        |

## Home page sentence card (drafted 2026-10-20)

| Key                                                                                                                                                    | Where it shows                                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------- |
| [x] `hero.tab.*`, `hero.tablist`, `hero.ask.*`, `hero.answer.invalid`, `hero.open`                                                                     | Home hero card: tabs, blank labels, answer                      |
| [x] `hero.car.*`, `hero.solar.*`, `hero.home.*`                                                                                                        | The three sentences, their answers and the example-figures line |
| [x] `hero.rotate.pause`, `hero.rotate.play`                                                                                                            | Home hero card: pause and play button for the rotating examples |
| [x] `blog.title`, `blog.description`, `blog.intro`, `blog.kind.basics`, `blog.disclaimer`, `blog.more`, `nav.blog`, `footer.link.blog`, `home.notes.*` | "Notes" renamed to "Guides", "Money ideas" to "Money basics"    |

## Guide tables, charts and calculators (drafted 2026-10-25)

All 17 guides now have an "In short" box, tables, charts and a small calculator each. Every number comes from the tool models (`src/content/guideFigures.ts`); only the words need review.

| Key or file                                                                                                                                                                                                                                                                                      | Where it shows                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------- |
| [x] `guide.inShort`, `guide.seeNumbers`, `guide.tryIt`, `guide.fullTool`, `guide.nil`, `guide.taxFree`, `guide.afterTax`, `guide.salary`, `guide.loanRate`, `guide.inflation`                                                                                                                    | Shared labels on guide figures and calculators |
| [x] `guide.regime.*`, `guide.rebate.*`, `guide.gain.*`, `guide.sip.*`, `guide.lowerEmi.*`, `guide.prepay.*`, `guide.plot.*`, `guide.fd.*`, `guide.ac.*`, `guide.flat.*`, `guide.solar.*`, `guide.cng.*`, `guide.breakEven.*`, `guide.rentBuy.*`, `guide.emi.*`, `guide.todays.*`, `guide.months` | The calculators, one per guide                 |
| [x] Row and series labels in `src/content/guideFigures.ts`                                                                                                                                                                                                                                       | Table headings, chart legends, breakdown steps |
| [x] "In short" bullets, figure titles and footnotes in the 17 `.mdx` guides (the Lucknow update has no In short box)                                                                                                                                                                             | Each guide                                     |

## Nav Calculators menu and footer (drafted 2026-10-25)

| Key                                 | Where it shows                                                                                  |
| ----------------------------------- | ----------------------------------------------------------------------------------------------- |
| [x] `nav.calculators`               | Top nav: replaces "Petrol, CNG or EV" (and "Tools" on phones); opens a list of every calculator |
| [x] `nav.allCalculators`            | Last line of that list, linking to the home page's calculators section                          |
| [x] Footer uses `principle.*.title` | The four working principles under the logo, ticked (already approved copy, new place)           |

## Governing law and market-risk notes (drafted 2026-10-25)

| Key or file                                                                                  | Where it shows                                                                               |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| [x] `page.terms.law.body`                                                                    | Terms: governing law, no city named (replaces the TODO_COPY placeholder)                     |
| [x] `page.disclaimer.markets.title`, `page.disclaimer.markets.body`                          | Disclaimer: "Market-linked returns can fall"                                                 |
| [x] `marketRisk.fund`                                                                        | SIP vs PPF vs RD and plot vs FD vs fund tools, above "How equity gains are taxed"            |
| [x] `marketRisk.savings`                                                                     | Prepay or invest, cash or car loan and rent vs buy tools, above "How equity gains are taxed" |
| [x] "Fund (or Investment) returns are assumed, not promised. Markets can fall." in footnotes | Guides: SIP vs PPF (two figures), mutual fund tax, plot vs fund, prepay or invest            |

## Contact email (drafted 2026-10-25)

| Key                                                   | Where it shows                                          |
| ----------------------------------------------------- | ------------------------------------------------------- |
| [x] `footer.contact`                                  | Footer, above support@capitalverdict.com: "Write to us" |
| [x] `page.about.email.title`, `page.about.email.body` | About: "Write to us" section with the address           |

## SIP, lumpsum and SWP calculators (drafted 2026-10-25)

Three new tools on one model (`src/models/fund.ts`), a "Mutual funds" group on the home page, and two guides.

| Key or file                                                                                                                              | Where it shows                                             |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| [x] `tool.sip.*`, `tool.lumpsum.*`, `tool.swp.*`, `home.group.funds`                                                                     | Tool titles, questions and home tiles; nav menu and footer |
| [x] `fund.*` (inputs, notes, headlines, bars, working, checklists, chart, table, FAQs, explanations, meta descriptions)                  | The three calculator pages                                 |
| [x] Example values: SIP ₹10,000 a month for 15 years; lumpsum ₹5 lakh for 10 years; SWP ₹50 lakh, ₹30,000 a month rising 6% for 25 years | Labelled "Example" on each tool                            |
| [x] `page.methodology.fund.*`                                                                                                            | Methodology page                                           |
| [x] `guide.stepUp.*`, `guide.swp.*`                                                                                                      | The two guide calculators                                  |
| [x] `src/content/blog/step-up-sip.mdx`, `src/content/blog/swp-in-retirement.mdx`                                                         | New guides; figure labels in `src/content/guideFigures.ts` |

## Plan return calculator (drafted 2026-10-26)

A new tool at `/tools/plan-return/` (`src/models/planReturn.ts`), in the "Saving, investing and tax" group. No plan or company is named.

| Key or file                                                                                                                                                                                                                                                                                                        | Where it shows                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| [x] `tool.planReturn.*`                                                                                                                                                                                                                                                                                            | Tool title, question and home tile; nav and footer |
| [x] `plan.*` (shapes, steps, inputs, notes, headline, comparison lines, bars, timeline, checklist, working, chart, table, FAQs, explanation, meta description)                                                                                                                                                     | The calculator page                                |
| [x] Example shapes: ₹50,000 a year for 15 years then ₹8,000 a month for 20 years and ₹5 lakh at the end; ₹1 lakh a year for 12 years then ₹20 lakh in year 20; ₹10 lakh once, ₹5,000 a month for 25 years and the ₹10 lakh back; ₹40,000 a year for 15 years, ₹1 lakh in years 5, 10 and 15 and ₹6 lakh in year 20 | Labelled "Example" on the tool; not any real plan  |
| [x] `page.methodology.planReturn.*`                                                                                                                                                                                                                                                                                | Methodology page                                   |

## Plan return guide (drafted 2026-10-26)

| Key or file                                                                                     | Where it shows                                                |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| [x] `src/content/blog/plan-pays-back-3-times.mdx`                                               | New guide; figure labels in `guideFigures.ts` (`planFigures`) |
| [x] `guide.plan.*`                                                                              | The guide's calculator                                        |
| [x] Example: ₹50,000 a year for 15 years, ₹5,000 a month for 25 years, premiums back in year 40 | Labelled as an example in the guide; not any real plan        |

## Review fixes (drafted 2026-10-26)

| Key or file                                                                                              | Where it shows                                                              |
| -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| [x] `carFuel.workedExample.intro`                                                                        | Car tool worked example; prices, city and dates now filled in from the data |
| [x] `carFuel.faq.3.a`                                                                                    | Car tool FAQ: resale, insurance and one-off costs can be entered            |
| [x] `checklist.carFuel.3`, `checklist.ev.4`                                                              | "Not modelled" lists: replace "Resale value difference"                     |
| [x] `source` of the scenario variables and car rate in `src/data/defaults.json`, and the changelog entry | Assumptions tables on every tool; assumptions changelog                     |
| [x] `assumptions.cityNotVerified`                                                                        | Removed 2026-10-28: unverified cities are no longer listed                  |

## EMI calculator (drafted 2026-10-26)

A new tool at `/tools/emi-calculator/` (`src/models/emi.ts`), in the "Your home and loans" group. The "Where your EMI goes" guide now links to it.

| Key or file                                                                                         | Where it shows                                     |
| --------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| [x] `tool.emi.*`                                                                                    | Tool title, question and home tile; nav and footer |
| [x] `emi.*` (inputs, notes, headline, verdict lines, bars, tables, checklist, working, chart, FAQs) | The calculator page                                |
| [x] Example: ₹40 lakh at 9% for 20 years (the guide's loan)                                         | Labelled "Example" on the tool                     |
| [x] `page.methodology.emi.*`                                                                        | Methodology page                                   |

## Tax regime tool, item by item (drafted 2026-10-26)

| Key or file                                                                                                                                                    | Where it shows                                                               |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| [x] `taxRegime.mode.*`, `taxRegime.groups.*`, `taxRegime.group.*` (claim chips)                                                                                | Tax regime tool: "Deductions: Item by item / One total I know" and the chips |
| [x] `taxRegime.in.*` and `taxRegime.note.*` for basic pay, HRA, rent, 80C, health, home loan, NPS, education loan, savings interest                            | The itemised fields                                                          |
| [x] `taxRegime.check.*`, `taxRegime.hraResult`, `taxRegime.cap.*`                                                                                              | City, senior and government-employer ticks; HRA result; limit lines          |
| [x] `taxRegime.verdict.itemsTotal`, `.roomFlips`, `.roomStays`, `.roomMore`                                                                                    | Answer card                                                                  |
| [x] `taxRegime.w.*` (itemised working), `taxRegime.item.*`, `taxRegime.a.limit*`, `taxRegime.a.hra*`                                                           | Working and assumptions table                                                |
| [x] Changed: `taxRegime.scope`, `taxRegime.note.salary` (now gross salary), `taxRegime.note.oldDeductions`, `taxRegime.faq.1.a`, `taxRegime.exampleNote`       | Tax regime tool                                                              |
| [x] Example: ₹15 lakh salary, basic ₹6 lakh, HRA ₹2.4 lakh, rent ₹3 lakh in a large city, 80C ₹1.5 lakh, health ₹25,000                                        | Labelled "Example"                                                           |
| [x] `src/content/blog/old-or-new-tax-regime-2026-27.mdx`: link after the calculator, the itemised "What counts as a deduction" list, and the closing paragraph | Old or new tax regime guide                                                  |

## Guides pages (drafted 2026-10-26)

| Key                                                 | Where it shows                                      |
| --------------------------------------------------- | --------------------------------------------------- |
| [x] `blog.topics`                                   | /guides/: the topic chips' label for screen readers |
| [x] `blog.kindShort.decision`, `.basics`, `.update` | The small badge on each guide card                  |
| [x] `home.notes.allCount`                           | Home page: "All 20 guides" link                     |

## Delhi as the default city (drafted 2026-10-26)

| Key                                             | Where it shows                                                                             |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------ |
| [x] `hero.car.contextCng`, `hero.car.contextEv` | Home page car card: now names the city ("Delhi fuel prices of …")                          |
| [x] `assumptions.stateNote`, `state.DL`         | Assumptions panel: "State: Delhi. Set by your city. Tools use Delhi until you choose one." |

## Delhi on the solar and AC tools (drafted 2026-10-26)

| Key                                                                                                                                                                                            | Where it shows                                                   |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| [x] `solar.in.subsidyOptIn`, `solar.note.subsidyOptIn`, `solar.note.subsidySized`, `solar.subsidyNote`                                                                                         | Solar tool: subsidy opt-in, sized subsidy note, answer card line |
| [x] `solar.in.ppac`, `solar.note.ppac`, `solar.in.gbiYears`, `solar.note.gbiYears` (now: 5 years, counted by default), `solar.w.incentive`, `solar.col.incentive`                              | Solar tool: PPAC and generation incentive                        |
| [x] `ac.in.otherUnits`, `ac.note.otherUnits`, `ac.unit.unitsMonth`, `ac.in.load`, `ac.note.load`, `ac.note.subsidyOptIn`, `ac.w.firstYearBill`, `ac.verdict.perUnit`, `ac.verdict.flipUsageUp` | AC tool on a real bill                                           |
| [x] Changed: `solar.note.averageRate`, `solar.faq.2.*`, `solar.explanation`, `ac.explanation`, `ac.exampleNote`                                                                                | Solar and AC tools                                               |
| [x] `hero.solar.sentence`, `hero.solar.context`, `hero.ask.units` (changed: asks for units, not rupees)                                                                                        | Home page solar card                                             |
| [x] `assumptionsTable.dl*`, `assumptionsTable.upPricePerUnit`                                                                                                                                  | Solar and AC assumptions tables                                  |
| [x] Example: 250 other units a month and a 3 kW load (AC); 300 units, 3 kW at ₹1.8 lakh (solar)                                                                                                | Labelled "Example"                                               |

## Term plus investing vs a plan (drafted 2026-10-26)

| Key                                                                                                                                                                                                                                 | Where it shows                                              |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| [x] `tool.termPlan.title`, `.question`, `.gives`, `term.metaDescription`                                                                                                                                                            | Page title, menus, home page list, search snippet           |
| [x] `term.scope`, `term.step.cover`, `term.step.coverHint`, `term.in.*`, `term.note.*`, `term.group.plan`, `term.summary`                                                                                                           | Inputs: the life cover step and the tax and inflation panel |
| [x] `term.headline.*`, `term.sub`, `term.getQuote`, `term.today`, `term.tie`, `term.tiePlan`, `term.short`, `term.exampleNote`, `term.coverNote`                                                                                    | Answer card                                                 |
| [x] `term.rates.*`, `term.checklist.1` to `.4`                                                                                                                                                                                      | "At other returns" list and "Not modelled"                  |
| [x] `term.w.*`, `term.chart.*`, `term.table.*`, `term.tableNote`, `term.col.*`, `term.monthNote`                                                                                                                                    | Working, chart, year and month tables                       |
| [x] `term.explanation`, `term.a.ppf`, `term.faq.1` to `.3`                                                                                                                                                                          | How this works, assumptions table, questions                |
| [x] `page.methodology.termPlan.*`                                                                                                                                                                                                   | Methodology page                                            |
| [x] Example covers: ₹10 lakh for 20 years (endowment), ₹5 lakh for 35 years (income), ₹12.5 lakh for 25 years (single premium), ₹4 lakh for 20 years (money back). Example return: PPF's rate. The term premium is never filled in. | Labelled "Example"                                          |

## Which debt to pay off first (drafted 2026-10-26)

| Key                                                                                                                                                                                                               | Where it shows                                                                                  |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| [x] `tool.debtOrder.title`, `.question`, `.gives`, `debt.metaDescription`                                                                                                                                         | Page title, menus, home page list, search snippet                                               |
| [x] `debt.scope`, `debt.slot.*`, `debt.in.*`, `debt.note.*`, `debt.kindLabel.*`, `debt.step.*`                                                                                                                    | Inputs: each debt and the spare money                                                           |
| [x] `debt.headline`, `debt.headline.never`, `debt.kind.*`, `debt.kindNth`, `debt.sub`, `debt.vsWorst`, `debt.vsNow`, `debt.vsNowNever`, `debt.notCovering`, `debt.exampleNote`                                    | Answer card                                                                                     |
| [x] `debt.orderTitle`, `debt.cleared*`, `debt.never`, `debt.compare`, `debt.bar.note`, `debt.order.*`, `debt.orderShort.*`, `debt.needTwo`, `debt.needInputs`                                                     | Answer card: the order and the interest bars                                                    |
| [x] `debt.checklist.1` to `.4`                                                                                                                                                                                    | "Not modelled" (`.3` mentions the old regime's home-loan interest relief in general terms only) |
| [x] `debt.w.*`, `debt.chart.*`, `debt.col.*`, `debt.monthNote`                                                                                                                                                    | Working, chart, month table                                                                     |
| [x] `debt.explanation`, `debt.faq.1` to `.3`                                                                                                                                                                      | How this works, questions                                                                       |
| [x] `page.methodology.debtOrder.*`                                                                                                                                                                                | Methodology page                                                                                |
| [x] Example: home loan ₹30 lakh at 9% (EMI ₹30,428, for 15 years), personal loan ₹60,000 at 14% paying ₹5,000, credit card ₹1.5 lakh at 36% paying ₹6,000, ₹10,000 a month spare. Illustrative, not market rates. | Labelled "Example"                                                                              |

## Guide: what a 1% rate rise does to your EMI (drafted 2026-10-26)

| Item                                                                                                                                                          | Where it shows                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| [x] `src/content/blog/what-a-1-percent-rate-rise-does-to-your-emi.mdx` (title, description, takeaway, all text)                                               | /guides/what-a-1-percent-rate-rise-does-to-your-emi/ |
| [x] Chart and table labels in `rateRise` in `src/content/guideFigures.ts`                                                                                     | The guide's bars and table                           |
| [x] The guide makes no claim about how lenders handle rate changes or how long fixed rates last; it tells readers to ask. Add a sourced line if you want one. | "Before you choose"                                  |

## Site search (drafted 2026-10-26)

| Key                                                                                                                                                | Where it shows                             |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| [x] `search.open`, `search.title`, `search.close`, `search.label`, `search.placeholder`                                                            | Header search button and the search dialog |
| [x] `search.hint`, `search.loading`, `search.searching`, `search.unavailable`, `search.none`, `search.count`, `search.countOne`, `search.countTop` | Search dialog status line                  |
| [x] `search.kind.tool`, `.guide`, `.other`                                                                                                         | The label above each result                |

## Compact footer (drafted 2026-10-26)

| Key                                               | Where it shows                                    |
| ------------------------------------------------- | ------------------------------------------------- |
| [x] `footer.link.calculators` ("All calculators") | Footer on phones, in place of the full tool lists |

## Electric or petrol scooter (drafted 2026-10-26)

| Key                                                                                                                                                                                                                                  | Where it shows                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------- |
| [x] `tool.scooter.title`, `.question`, `.gives`, `scooter.metaDescription`                                                                                                                                                           | Page title, menus, home page list, search snippet |
| [x] Changed: `home.group.car` is now "Your vehicle" (chosen by you)                                                                                                                                                                  | Home page, Calculators menu, footer               |
| [x] `scooter.step.*`, `scooter.group.*`, `scooter.summary`, `scooter.unit.*`, `scooter.unitsValue`, `scooter.in.*`, `scooter.note.*`, `scooter.centralNote`                                                                          | Inputs                                            |
| [x] `scooter.verdict.*`, `scooter.exampleNote`, `scooter.compare`, `scooter.compareNote`, `scooter.bar.*`, `scooter.stat.*`, `scooter.needInputs`                                                                                    | Answer card                                       |
| [x] `scooter.distance.*`, `scooter.checklist.1` to `.4`                                                                                                                                                                              | "By distance" list and "Not modelled"             |
| [x] `scooter.w.*`, `scooter.chart.title`, `scooter.col.*`                                                                                                                                                                            | Working, chart, month table                       |
| [x] `scooter.explanation`, `scooter.faq.1` to `.3`                                                                                                                                                                                   | How this works, questions                         |
| [x] `page.methodology.scooter.*`                                                                                                                                                                                                     | Methodology page                                  |
| [x] `assumptionsTable.pmEdrive*`, `assumptionsTable.dlEv2w*`, `assumptionsTable.dlScrapping`, `assumptionsTable.dlRoadTax*`, `assumptionsTable.dlPetrol`                                                                             | Scooter assumptions table                         |
| [x] Example: 750 km a month for 7 years; a ₹95,000 petrol scooter at 45 km/L against a ₹1.3 lakh e-scooter at 30 km a unit with a 3 kWh battery; a home using 250 other units on a 3 kW load. Illustrative, not any model's figures. | Labelled "Example"                                |

## Group heading (changed 2026-10-26)

| Key                                                       | Where it shows                      |
| --------------------------------------------------------- | ----------------------------------- |
| [x] `home.group.home` is now "Your loans" (chosen by you) | Home page, Calculators menu, footer |

## Assumptions panel (drafted 2026-10-26)

| Key                                                                        | Where it shows                                     |
| -------------------------------------------------------------------------- | -------------------------------------------------- |
| [x] Changed: `assumptions.intro`                                           | Top of the panel                                   |
| [x] `assumptions.what.city`, `.inflation`, `.carLoanRate`, `.homeLoanRate` | One line under each setting on what it changes     |
| [x] `assumptions.usedByCount`, `assumptions.usedByOne`                     | The folded list of calculators under each setting  |
| [x] `assumptions.stateFromCity`, `assumptions.stateDefault`                | Under the city, in place of the separate State row |

## Tool pages: guides and related tools (drafted 2026-10-27)

| Key                                                   | Where it shows                                                  |
| ----------------------------------------------------- | --------------------------------------------------------------- |
| [ ] `tool.section.guides` ("Guides on this question") | New section on tool pages that have guides, above Related tools |

## More cities (drafted 2026-10-28)

| Key                                                                                                                                         | Where it shows                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| [ ] `city.mumbai`, `.pune`, `.bengaluru`, `.hyderabad`, `.chennai`, `.kolkata`, `.ahmedabad`; `state.MH`, `.KA`, `.TS`, `.TN`, `.WB`, `.GJ` | City dropdown and the state line in Assumptions |
| [ ] Changed: `solar.note.averageRate`, `solar.faq.2.*`, `note.homeRate` no longer name UP as the only state without a tariff                | Solar and car tools                             |

## Guide: ₹1 lakh a year in 80C (drafted 2026-11-01)

| Item                                                                                                                                                      | Where it shows                          |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| [ ] `src/content/blog/elss-ppf-or-insurance-for-80c.mdx` (title, description, takeaway, all text)                                                         | /guides/elss-ppf-or-insurance-for-80c/  |
| [ ] Bar and table labels in `eightyC` in `src/content/guideFigures.ts`                                                                                    | The guide's bars and side-by-side table |
| [ ] The ELSS figure uses an illustrative 10% a year, labelled as not guaranteed; the insurance figures are the plan return calculator's endowment example | Labelled in the text and chart notes    |

## Guide: HRA in the 8 cities (drafted 2026-11-01)

| Item                                                                                                 | Where it shows               |
| ---------------------------------------------------------------------------------------------------- | ---------------------------- |
| [ ] `src/content/blog/hra-in-the-8-cities.mdx` (title, description, takeaway, all text)              | /guides/hra-in-the-8-cities/ |
| [ ] Table labels in `hraFigures` in `src/content/guideFigures.ts`                                    | The guide's table            |
| [ ] Example: ₹8 lakh basic pay and DA, ₹4 lakh HRA, rents of ₹20,000 to ₹50,000; tax at the 30% rate | Labelled in the text         |

## Guide: money-back plans vs PPF (drafted 2026-11-02)

| Item                                                                                                              | Where it shows                  |
| ----------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| [ ] `src/content/blog/money-back-plan-vs-ppf.mdx` (title, description, takeaway, all text)                        | /guides/money-back-plan-vs-ppf/ |
| [ ] Table and bar labels in `moneyBackFigures` in `src/content/guideFigures.ts`                                   | The guide's table and bars      |
| [ ] Uses the plan return calculator's money-back example; says PPF's withdrawal rules differ without stating them | Labelled in the text            |

## Guide: how much to save to retire at 55 (drafted 2026-11-02)

| Item                                                                                                                        | Where it shows                            |
| --------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| [ ] `src/content/blog/how-much-to-save-to-retire-at-55.mdx` (title, description, takeaway, all text)                        | /guides/how-much-to-save-to-retire-at-55/ |
| [ ] Table labels in `retire55` in `src/content/guideFigures.ts`                                                             | The guide's table                         |
| [ ] Example: age 30, retire at 55, to 85; ₹50,000 a month in today's money; 6% inflation; illustrative 8%, 10%, 12% returns | Labelled in the text and table note       |

## Guide: what a ₹10 lakh car really costs (drafted 2026-11-02)

| Item                                                                                                                                                            | Where it shows                           |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| [ ] `src/content/blog/what-a-10-lakh-car-really-costs.mdx` (title, description, takeaway, all text)                                                             | /guides/what-a-10-lakh-car-really-costs/ |
| [ ] Bar and table labels in `carCost` in `src/content/guideFigures.ts`                                                                                          | The guide's bars and value table         |
| [ ] Uses the insurers' IDV schedule as a stand-in for resale, labelled as such; counts only third-party insurance; 7% after-tax return as in the car loan guide | Labelled in the text and notes           |

## Guides page (drafted 2026-11-02)

| Key                                                                                                         | Where it shows                                           |
| ----------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| [ ] `blog.all` ("All"), `blog.loadMore` ("Show more guides"), `blog.showing` ("Showing {shown} of {total}") | /guides/: the topic filter and the button below the list |

## Price check dates (drafted 2026-11-02)

| Key                                               | Where it shows                                                                         |
| ------------------------------------------------- | -------------------------------------------------------------------------------------- |
| [ ] `assumptionsTable.checked` ("checked {date}") | Assumptions tables, under a value's date when it was checked later than it took effect |

## How we check every number, and Contact (drafted 2026-11-02)

| Key                                                                                                                                                                                                   | Where it shows                                                                                     |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| [ ] `page.checks.*`                                                                                                                                                                                   | /how-we-check/: sources, disagreements, unverified figures, dates, testing, limits, corrections    |
| [ ] `page.contact.*`, `contact.*`                                                                                                                                                                     | /contact/: three email cards with pre-filled subjects, the privacy line (repeats the privacy page) |
| [ ] `footer.link.checks`, `footer.link.contact`                                                                                                                                                       | Footer, and the "How we check every number" link on every tool page                                |
| [ ] Commitments stated: fuel prices re-checked at least once a month; corrections logged in the changelog; tests run before every deploy (the deploy script now runs them). No response-time promise. | /how-we-check/                                                                                     |

## Home page: trust cards and questions (drafted 2026-11-02)

| Key                                             | Where it shows                                                                                            |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [ ] `principle.device.*`, `principle.checked.*` | Home page "How we work": two new cards, the second linking to /how-we-check/                              |
| [ ] `home.faq.heading`, `home.faq.1` to `.7`    | Home page questions, also FAQPage structured data. The cities answer lists verified cities from the data. |

## HRA exemption calculator (drafted 2026-11-02)

| Key                                                                                          | Where it shows                                                             |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| [ ] `tool.hra.*`, `hra.metaDescription`, `hra.explanation`                                   | /tools/hra-calculator/: title, search snippet, the plain-words explanation |
| [ ] `hra.step.*`, `hra.in.*`, `hra.note.*`, `hra.unit.*`, `hra.city.other`                   | The inputs and their notes                                                 |
| [ ] `hra.limit.*`, `hra.least`, `hra.verdict.*`, `hra.newRegime`, `hra.exampleNote`          | The answer card: the three amounts, the least marked, the new-regime line  |
| [ ] `hra.w.*`, `hra.checklist.*`, `hra.faq.1` to `.3`, `page.methodology.hra.*`              | Working, checklist, questions (also FAQPage data), the methodology entry   |
| [ ] The HRA guide's "Run your numbers" link now goes to this calculator, not the regime tool | /guides/hra-in-the-8-cities/                                               |

## PPF calculator (drafted 2026-11-02)

| Key                                                                                                  | Where it shows                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [ ] `tool.ppf.*`, `ppf.metaDescription`, `ppf.explanation`                                           | /tools/ppf-calculator/: title, search snippet, the plain-words explanation                              |
| [ ] `ppf.step.*`, `ppf.in.*`, `ppf.frequency.*`, `ppf.unit.*`, `ppf.note.*`, `ppf.years`             | The inputs and their notes                                                                              |
| [ ] `ppf.verdict.headline`, `ppf.stat.*`, `ppf.taxFree`, `ppf.timing.*`, `ppf.exampleNote`           | The answer card, and what paying by 5 April instead of monthly is worth                                 |
| [ ] `ppf.w.*`, `ppf.chart*`, `ppf.table.*`, `ppf.checklist.*`, `page.methodology.ppf.*`              | Working, chart, year-by-year and monthly tables, checklist, methodology                                 |
| [ ] `ppf.faq.1` to `.3`                                                                              | Questions (also FAQPage data). The worked example's figures are computed from the model at today's rate |
| [ ] "The rate can change each quarter": from the quarterly rate announcement cited in the PPF source | Rate note and checklist                                                                                 |

## Income tax calculator (drafted 2026-11-03)

| Key                                                                                                      | Where it shows                                                                                                                          |
| -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| [ ] `tool.incomeTax.*`, `itax.metaDescription`, `itax.explanation`                                       | /tools/income-tax-calculator/: title, search snippet, the plain-words explanation                                                       |
| [ ] `itax.step.*`, `itax.in.regime`, `itax.regime.*`, `itax.unit.year`                                   | Inputs. Salary, other income and deductions reuse the regime tool's labels and notes                                                    |
| [ ] `itax.verdict.*`, `itax.stat.*`, `itax.rebate`, `itax.relief`, `itax.other.*`, `itax.exampleNote`    | The answer card: tax a month, of income, on the next ₹100; the rebate or marginal relief; the other regime's tax with a link to compare |
| [ ] `itax.slabs.*`, `itax.w.*`, `itax.checklist.*`, `itax.faq.1` to `.3`, `page.methodology.incomeTax.*` | Slab table, working, checklist, questions (figures computed from the data), methodology                                                 |
| [ ] New icons: a receipt (income tax), a key (HRA), a lock (PPF)                                         | Calculators menu, home page list, related tools                                                                                         |

## New or used car (drafted 2026-11-08)

| Key                                                                                                                                                 | Where it shows                                                                                              |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| [ ] `tool.newVsUsed.*`, `nvu.metaDescription`, `nvu.explanation`                                                                                    | /tools/new-or-used-car/: title, search snippet, the plain-words explanation                                 |
| [ ] `nvu.step.*`, `nvu.in.*`, `nvu.note.*`, `nvu.engine.*`, `nvu.payment.*`, `nvu.ageYears`, `nvu.unit.year`                                        | Inputs and their notes                                                                                      |
| [ ] `nvu.auto.*`                                                                                                                                    | Notes on fields filled from the data: Delhi road tax, the insurers' value schedule, the third-party premium |
| [ ] `nvu.verdict.*`, `nvu.compare*`, `nvu.idvNote`, `nvu.exampleNote`, `nvu.car*`                                                                   | The answer card                                                                                             |
| [ ] `nvu.w.*`, `nvu.chart.*`, `nvu.col.*`, `nvu.checklist.*`, `nvu.faq.1` to `.3`, `nvu.a.idv`, `nvu.related.guide`, `page.methodology.newVsUsed.*` | Working, chart, monthly table, checklist, questions (shares computed from the data), methodology            |
| [ ] Examples: ₹10 lakh new price, 7% return, and ₹3 lakh used resale while the car is past the insurers' schedule                                   | Labelled "Example" in the inputs                                                                            |
| [ ] Guide link: "Our new or used car calculator compares the two for your prices."                                                                  | /guides/what-a-10-lakh-car-really-costs/, "Consider a used car"                                             |
| [ ] New icon: a price tag                                                                                                                           | Calculators menu, home page list, related tools                                                             |

## Gold: physical, digital, ETF or SGB (drafted 2026-11-11)

| Key                                                                                                                                                       | Where it shows                                                                                        |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| [ ] `tool.gold.*`, `gold.metaDescription`, `gold.explanation`                                                                                             | /tools/gold-etf-sgb-or-physical/: title, search snippet, the plain-words explanation                  |
| [ ] `gold.step.*`, `gold.in.*`, `gold.note.*`, `gold.unit.gram`, `gold.option*`                                                                           | Inputs and their notes                                                                                |
| [ ] `gold.verdict.*`, `gold.compare`, `gold.bar.*`, `gold.sgbNote`, `gold.digitalNote`, `gold.exampleNote`                                                | The answer card, with the SGB tax rule and SEBI's digital gold caution                                |
| [ ] `gold.w.*`, `gold.chart.*`, `gold.col.kept`, `gold.checklist.*`, `gold.faq.1` to `.3`, `gold.a.*`, `page.methodology.gold.*`                          | Working, chart, monthly table, checklist, questions (figures from the data), assumptions, methodology |
| [ ] Examples: ₹1 lakh, 8% gold price rise, 20% slab, 10% making, 5% buyback cut, 3% spread, 0.5% expense ratio, SGB issue ₹5,000 and today ₹10,000 a gram | Labelled "Example" in the inputs; no prices or costs are data                                         |
| [ ] New icon: a gold bar                                                                                                                                  | Calculators menu, home page list, related tools                                                       |

## Bank deposit rates (drafted 2026-11-15)

| Key                                                                                                                                                                                      | Where it shows                                                  |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| [ ] `fund.note.fdRate`, `plan.note.fdRate`: "Starts at SBI's 1-year FD rate; change it to your bank's. The FD comparison shows once you enter your tax rate below."                      | Lumpsum calculator and plan return tool, the FD rate field      |
| [ ] The FD rate now starts at 6.25% (SBI's 1-year card rate) in the SIP vs PPF vs RD tool (as the RD rate), the plot vs FD vs fund tool, the lumpsum calculator and the plan return tool | Those tools' inputs; the source shows in each assumptions table |

## Emergency fund calculator (drafted 2026-11-15)

| Key                                                                                                                                                                                           | Where it shows                                                                         |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| [ ] `tool.emergency.*`, `emergency.metaDescription`, `emergency.explanation`                                                                                                                  | /tools/emergency-fund-calculator/: title, search snippet, the plain-words explanation  |
| [ ] `emergency.step.*`, `emergency.in.*`, `emergency.note.*`, `emergency.unit.*`                                                                                                              | Inputs and their notes                                                                 |
| [ ] `emergency.verdict.target`, `emergency.progress.*`, `emergency.compare`, `emergency.place.*`, `emergency.bar.note`, `emergency.inflationLine`, `emergency.exampleNote`                    | The answer card: target, time to build, three places to keep it, against rising prices |
| [ ] `emergency.w.*`, `emergency.chart.*`, `emergency.col.*`, `emergency.checklist.*` (80TTA figure from the data), `emergency.faq.1` to `.3`, `emergency.a.*`, `page.methodology.emergency.*` | Working, chart, monthly table, checklist, questions, assumptions, methodology          |
| [ ] "There is no rule" for how many months (no 3-6 month rule is stated)                                                                                                                      | Question 1                                                                             |
| [ ] Examples: ₹50,000 a month, 6 months, ₹1 lakh saved, ₹20,000 a month, 1 month in savings, 20% slab                                                                                         | Labelled "Example" in the inputs                                                       |
| [ ] New icon: an umbrella                                                                                                                                                                     | Calculators menu, home page list, related tools                                        |
