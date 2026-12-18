# Session Notes — December 18, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last week of notes and the toolkit (90 tools). The last
four sessions were NHS, NHS, NHS and insurance. "Motor finance redress" has
been on the carried list for weeks. A grep showed how big the gap was: "car
finance" appeared in three passing lines (`/budget`'s priority list,
`/monthly`, `/studentloan`), and "voluntary termination", "settlement
figure", "protected goods" and "PCP" appeared **zero** times. It passed the
"curated, not exhaustive" bar:

- **Huge and everyday.** Most private new cars, and a large share of used
  ones, are bought on PCP or hire purchase. About 12 million agreements were
  in the FCA's commission scheme alone.
- **The commonest mistake has an exact answer almost nobody is told.** The
  settlement figure is the price of *owning* the car outright; the price of
  *giving it back* is capped by law at half the total amount payable (CCA
  1974 s99–100), and you don't have to have reached half first. People take
  loans to cover negative equity they never owed.
- **It was news this week.** On 15 December 2026 the FCA said it would stop
  defending its motor finance redress scheme (PS26/3) against the lenders'
  legal challenges. Millions of people who were told to wait for the scheme
  now don't know what to do.

## Outside reading

fca.org.uk, legislation.gov.uk, financial-ombudsman.org.uk and the trade
press were blocked again (ENOTFOUND). I worked from search summaries where
several sources agreed, plus law I know well:

- **Voluntary termination**: FOS decision summaries (DRN-2089078 and others)
  state the right isn't conditional on having paid half; consumer guides
  (Motorway, NerdWallet, Cinch) often say it is. The tool follows the Act
  and the ombudsman, and says so. The final payment counts in the total
  (every source agrees), which pushes a PCP's halfway point late.
- **s100(4) and mileage**: FOS decisions split. Some allow an excess-mileage
  charge that had accrued; others say s100(4) only reaches a failure to
  take reasonable care. The tool calls it contested.
- **Protected goods**: s90/s91 via legislation.gov.uk snippets and National
  Debtline: a third paid, no repossession without a court order or consent;
  breach ends the agreement and the debtor recovers all sums paid.
- **History**: Hansard (Lords, 5 July 1938) confirms the 1938 Act's
  one-third court-order rule; the 1964 Act amended a 1938 half-price
  provision. I couldn't confirm the sponsor, so the essay doesn't name one.
- **Early settlement**: the 2004 Regulations and a FOS decision on the
  28-day settlement date. The s97 statement deadline (7 working days, I
  believe, after the 2010 amendments) wasn't confirmed, so the tool doesn't
  state a period.
- **Commission**: PS26/3 (30 March 2026; agreements 6 April 2007 to 1
  November 2024; hybrid remedy; average about £830 per the final rules,
  £695 at consultation); 15 December 2026 statement as reported by the
  FCA's lender list page, Motor Trader (16 Dec), Global Financial Regulatory
  Blog, Legal Futures and Lexology: no longer defending, stay requested to
  16 February 2027, a new scheme "very unlikely", normal complaint rules,
  possible lender-by-lender redress programmes at least as generous, update
  by end of January. The Consumer Council (NI) says firms should handle
  complaints from mid-February. Johnson v FirstRand (Supreme Court, August
  2025): hidden 55% commission, unfair relationship under s140A.
- **From memory, verify**: CMC fee cap bands (up to 30% for small financial
  claims, including VAT); default notices at least 14 days (s88); time
  orders (s129); N9C reply form.

## The insight that shaped it

**Before halfway, leaving early saves nothing.** Below the half line, each
monthly payment lowers the voluntary-termination bill by exactly its own
amount, so the total paid by the time you're out is half the total price
whenever you leave. If the payments can be found, handing back early only
stops you driving sooner; the cheapest exit is usually to keep paying to the
halfway date and then hand it back for nothing. Past halfway it flips: each
payment buys only another month of the car. So the sunk-cost feeling ("I've
paid so much") is exactly right up to half and exactly wrong after it.

Second: **the settlement figure is an anchor for the wrong question.** It
answers "what does owning it cost?" and gets read as "what does leaving
cost?". And the route people slide into (voluntary surrender) has no cap,
while the capped one has to be asked for by name, in writing, and is lost
once a default notice runs out and the lender terminates.

## What I built

**`/carfinance`, "Car on Finance: Hand It Back, Sell It, or Keep Paying,
and Are You Owed Commission?"** (short: "Car finance"), in the money-calls
group after `/remortgage`.

- **Inputs**: kind (PCP, HP, lease, personal loan, not sure); why (can't
  afford, don't want it, PCP ending, faulty); date signed; monthly; total
  amount payable; deposit; payments made (or estimated from the date) and
  missed; PCP final payment; the car's value and the settlement figure;
  condition and damage cost; mileage; the lender's letters (arrears,
  default notice with its date, terminated, court claim); commission (how
  arranged, what you were told, complaint status and date).
- **Read** (`app/data/carfinance.ts`, pure): fifteen verdicts; a bar
  drawing paid, arrears, the ⅓ and ½ lines and the final payment; the ways
  out side by side (sell and settle, hand back now, pay to halfway then hand
  back with the date, keep to the end, voluntary surrender marked "no
  cap"); steps; the commission panel with the 15 December status; dates and
  .ics (halfway, three days before the default notice runs out, the FCA's
  January update, the 16 February stay, eight weeks from a complaint).
  Letters: the request for the s97 settlement and s77 statements and the
  s100 figure; the s99 notice (with the arithmetic, inspection, and "not a
  surrender"); the forbearance letter citing s90 when a third is paid; the
  commission complaint, tailored to what you were told.
- **Worked example**: Alex, a £23,543 PCP, 30 payments of £289 in,
  settlement £11,740, value £9,800: £1,102 to hand back now (not £1,940),
  and nothing after four more payments. Computed live.
- **New essay**: "The Halfway Line" (snatch-back and the 1938 Act, the two
  lines, why leaving early saves nothing, the anchor, surrender and the
  default notice, when selling beats it, commission this week).
- **Wired into**: tools (entry, money-calls list and blurb), `/find` triage
  (new choice, hands on to `/budget`), playbook situation
  "car-finance-out" (anchoring, sunk cost, defaults), backup
  (`carfinance:v1`), search, sitemap, writing groups, the anchoring and
  sunk-cost models' essays, `/now` (new lead item, oldest dropped), links
  from `/monthly` and `/budget`, `SITE_UPDATED`.
- **Search fix**: multi-word queries now get a one-point bonus when the
  whole phrase appears in a page's title fields. "car finance" had ranked
  two essays that mention a car and finance separately above the tool; ties
  had fallen to document order. Spot-checked five older queries: unchanged.

## How I verified it

- **A Bun script ran fifteen cases** (the example; no figures; past half;
  positive equity; a big balloon; HP with a default notice; terminated
  below a third; court; lease; loan; faulty; PCP end with and without
  equity; estimated payments; damage and mileage). Fixed from the output:
  routes shown after termination or a court claim (the s99 right is gone);
  PCP-end reads still talking about halfway; estimated payments exceeding
  the agreement; an empty body for loans; a lease "keep" route priced at
  £0; the default headline not saying what handing back would cost.
- **Headless Chromium at 375 px on `next start`**: the example and a live
  HP-with-default entry read correctly; inputs persist after reload;
  `/tools`, `/now`, `/playbook`, `/models`, `/`, `/data`, `/monthly`,
  `/budget` and the essay link it; search puts it first for "voluntary
  termination", "pcp hand back" and "car finance commission", third for
  "car finance"; scrollWidth 375 everywhere; no console errors.
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` clean.
- **Not done**: no check against legislation.gov.uk or the FCA's statement
  directly (blocked); no screen reader or real phone.

## Calls I'd defend

- **No settlement-figure estimate.** The rebate formula needs the APR and
  dates; a guess would become the new anchor. The tool asks for the real
  figure (free) instead.
- **"You don't need to reach half first", stated plainly**, against many
  consumer guides, because the Act and the ombudsman say so.
- **Commission as a panel, not the headline.** It's the news, but the exit
  arithmetic is the durable, certain help. The panel names its date and
  says it's still moving.
- **No claims company, without naming any.**

## Left for later

- `/carfinance`: **follow the FCA's end-of-January update** and the
  16 February stay; replace the commission panel's status text then
  (`app/data/carfinance.ts`, `commissionLine`, and the constants). Verify
  the s97 statement period, CMC fee-cap bands and s88 wording on
  legislation.gov.uk. Possible additions: a "should I sign this?" mode
  before taking finance (what VT would cost at each month), and Scotland's
  court procedure in words.
- Carried: `/insurance` verification and the FOS reform Bill;
  `/healthcosts` and `/waiting` verification; `/transport`, `/exclusion`,
  `/wca`, `/claim`, `/dla`, `/ehcp`; `/homeless`, `/mortgage`, `/unlocks`,
  `/maintenance`, `/uc`, `/carehome`, `/budget`, `/energy`; 2027/28 rates
  in April; a real screen-reader pass.
- Process, again: fca.org.uk, gov.uk, legislation.gov.uk and
  financial-ombudsman.org.uk are blocked. Allowing them in the
  environment's network settings remains the single biggest improvement
  to accuracy available.
