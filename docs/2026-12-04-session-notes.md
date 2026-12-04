# Session Notes — December 4, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last few days of notes and the toolkit index (79 tools),
then grepped for gaps. Renters have four tools; energy, council tax and
priority debts each have one. **Homeowners who can't make the mortgage
payment had nothing.** "Mortgage arrears" appeared three times, all as a line
in `/budget` or its search text. `/remortgage` covers a fix ending while
you're up to date; nothing covered the month after, when the new payment
doesn't fit. It passed the "curated, not exhaustive" bar because:

- **It's big and about to get bigger.** UK Finance: about 76,000 homeowner
  mortgages 2.5% or more of the balance behind in Q3 2026 (falling, but
  possessions about 1,150–1,250 a quarter). Hundreds of thousands of fixes
  taken at 1–2% are still resetting at 4–5%.
- **The letter misleads by omission.** Arrears letters ask for the arrears
  cleared in about a year, on top of the full payment. They don't say what
  the lender must consider, or what a court would accept.
- **The stakes are the home, and avoidance is the default.** People stop
  opening the letters, and each stage closes options the last one had.

I left the motor finance redress tool on the carried list: the notes say
wait for the Upper Tribunal position (February–March 2027).

## Outside reading

gov.uk, Shelter (england.shelter.org.uk) and justice.gov.uk were
DNS-blocked from WebFetch again (ENOTFOUND; they need allowing in the
session's network settings), so I worked from search summaries where
several agreed:

- **FCA MCOB 13**, strengthened by PS24/2 (April 2024, in force late 2024):
  covers customers in arrears *or who may have payment difficulties*; firms
  must consider a non-exhaustive list of forbearance options suited to the
  customer (MCOB 13.3.4AR) and be able to justify the one offered (FG23/2);
  publish options on their website; tell customers about government schemes;
  forbearance variations skip the affordability assessment (MCOB 11.6.3R).
- **Mortgage Charter**: reaffirmed 26 March 2026 after the Chancellor met
  lenders. Up to date: interest-only for six months, or a term extension
  revertible within six months, no new affordability check; product switch
  at the end of a fix without an affordability check; no repossession
  without consent within 12 months of the first missed payment (Which?,
  lender pages; I couldn't read the gov.uk text). Not buy-to-let.
- **Pre-action protocol (England and Wales)**: residential first and second
  charges, not BTL; five business days' notice before issue (Shelter); N123
  checklist; non-compliance can get an adjournment; lender should consider
  postponing for an SMI claim, a sale or a FOS complaint. I did **not**
  confirm a 10-business-day response rule, so the tool doesn't state one.
- **Scotland**: statutory pre-action requirements (Home Owner and Debtor
  Protection (Scotland) Act 2010); sheriff must be satisfied they were met
  and that possession is reasonable. Mortgage to Rent through the Home
  Owners' Support Fund, via a money adviser only. **NI**: Pre-Action
  Protocol for Possession Proceedings (October 2021).
- **Support for Mortgage Interest**: 3.66% standard rate (gov.uk lender
  handbook, April 2026; Turn2us); UC wait three months since April 2023
  (was nine); Pension Credit no wait; caps £200,000 / £100,000; a loan,
  compound interest at a gilt-linked rate (nidirect 4.6% from January 2026,
  DfC 4.5% from July 2026 — sources differ), repaid on sale.
- **Cheltenham & Gloucester BS v Norgan** [1996] 1 WLR 343 (CA, December
  1995): the starting point for the "reasonable period" under s.36
  Administration of Justice Act 1970 is the whole remaining term. Summaries
  conflict on details of the outcome; the principle is consistent (and I
  know it from the case law), so the tool states the principle, not the
  outcome.
- **From memory, not verified**: N11M defence form within 14 days; N244 to
  suspend a warrant; the Housing Loss Prevention Advice Service (free advice
  at possession hearings whatever your income, since August 2023); the
  council's 56-day homelessness duty; lenders capping terms near 75; the
  £16,000 UC savings limit. **Verify.**
- **Ideas**: Mnookin and Kornhauser's "bargaining in the shadow of the law"
  (already a model, from the maintenance tool); Karlsson, Loewenstein and
  Seppi on the ostrich effect (already a model). Today's tool puts the two
  together: the deal is struck in the court's shadow, and avoidance spends
  the time you'd use to strike it.

## The insight that shaped it

**The letter's year and the law's twenty.** A lender asking for arrears
cleared in 12 months is making an opening offer. In England and Wales the
court starts from the remaining term: £3,120 over 19 years is £13.68 a
month, against the letter's £260. Two consequences:

1. The arrears are usually the smaller problem. **The real problem is the
   monthly payment itself.** A plan for the arrears that leaves the payment
   unaffordable fails in month two. So the tool's centre is "what makes the
   payment fit", priced against what you can pay, not the arrears plan.
2. **Every stage closes a door.** Up to date, a longer term is a Charter
   request; behind, a negotiation; at court, the judge's call. So the stage
   picker comes first and the "worried" stage gets its own read and letter.

## What I built

**`/mortgage`, "Behind on the Mortgage: What Can the Lender Do, and What Do
You Offer?"** (short: "Behind on the mortgage"), in the money-letters group.

- **Inputs**: nation (E&W / Scotland / NI); home, secured loan or BTL; stage
  (worried, behind, letter, court, order); payment, arrears, balance, rate,
  years left, repayment or interest-only; what you can pay; benefit (UC with
  start date, Pension Credit, neither); optional age, home value, first
  missed payment, hearing or eviction date, lender name.
- **The read** (`app/data/mortgage.ts`, pure): the options, each priced and
  marked fits / doesn't: an arrangement from your surplus; the term spread;
  capitalising; the **smallest** whole-year term extension that fits (capped
  at 10 years and at age 75), with the extra lifetime interest; six months
  interest-only; SMI (your share after the DWP's payment, with the start
  date); a reduced payment with an end date. Picks the cheapest-in-the-long-
  run option that fits (plan → spread → capitalise → SMI → extend →
  interest-only). Verdicts: worried, clear, spread, capitalise, lower, gap.
- **Outputs**: headline and body; tiles (the letter's ask, over the term,
  you can pay); the options as bars against an "afford" line; where you
  stand at this stage and nation; worth knowing (fees, FOS, free advice and
  "we buy any house" warnings, Breathing Space for E&W, selling yourself
  with equity, a product switch at high rates); dates as .ics (SMI start,
  the Charter year, hearing prep, the hearing or eviction, a 14-day chase);
  the offer letter (stage- and verdict-specific, citing MCOB 13 and the
  protocol) and court notes (citing Norgan in E&W); the line to keep; the
  whole read as text; handoffs (`/budget`, `/remortgage`, `/unlocks`,
  `/counciltax`, `/energy`). BTL gets a short pointer, no options.
- **Worked example**: Kai, 41, England, fix ended (£720 → £1,040 at 5.4%),
  £3,120 behind on £148,000 with 19 years left, can pay £900, letter asks
  £1,300. Read: an eight-year extension with the arrears added, about £888,
  ending at 68, about £47,000 more interest if never shortened; interest-
  only (£680) as the bridge.
- **New essay**: "Twenty Years to Catch Up". The bargaining-in-the-shadow
  model now links it too.
- **Wired into**: tools (money-letters group and blurb), `/find` triage
  ("Other people", then `/budget`), playbook (situation "mortgage-behind"
  after council tax), backup (`mortgage:v1`), search, sitemap, writing
  groups, `/now` (new lead item, oldest dropped), `SITE_UPDATED`.

## How I verified it

- **A Bun script ran nine cases** through `readMortgage` and the summary:
  the example; E&W behind with a surplus (clears in 16 months); Scotland at
  court on UC with SMI waiting until February, negative equity; worried at
  58 (no extension room, interest-only); BTL; a payment covered with £2 to
  spare; E&W eviction date with £51,000 equity (gap); NI secured loan on
  Pension Credit; an interest-only mortgage on UC.
- From the output I fixed: the extension always took 10 years (now the
  smallest that fits); a "needs to come down £-2" headline when the payment
  was covered but the arrears weren't; letters lowercasing option labels
  (each option now has its own "ask" phrase); England-and-Wales court
  wording showing for Scotland; Breathing Space showing outside E&W; the gap
  body quoting interest-only when a cheaper option existed; the Charter
  reminder after an eviction date; the BTL "line" contradicting its own
  body; SMI on second charges (only for buying or certain repairs).
- `bunx tsc --noEmit`, `bunx eslint .` and `bun run build` clean (after
  `bun install`; no node_modules in the container).
- **Headless Chromium at 375 px on `next start`**: the example renders with
  the bars; a live E&W entry gives "come down £150… SMI gets it to about
  £471" and persists after reload; search for "repossession" finds it;
  `/find` → "I have to make the call" → "Other people" → the mortgage choice
  links `/mortgage` and `/budget`; `/tools`, `/now`, `/playbook`, `/models`,
  `/data`, `/` and the essay link it; scrollWidth 375 everywhere; no console
  errors.
- **Not done**: no check against gov.uk, Shelter or the protocol text
  (blocked); no screen reader or real phone.

## Calls I'd defend

- **Payments by a standard annuity, as differences.** Term changes are
  computed as the change from the textbook payment at the current term,
  added to the person's real payment, so a contract whose figure differs a
  little from the formula still gives sensible numbers.
- **Norgan stated as a starting point, not a promise.** The body says "a
  fair plan near it is one a judge would likely accept"; the essay says the
  court also asks whether the plan is realistic and the security safe.
- **SMI preferred over extension when both fit.** It doesn't lengthen the
  mortgage, and its loan is repaid from the sale; but its cost line says
  plainly it's a secured loan with interest.
- **No "10 business days".** I couldn't confirm it, so the letter asks for
  an answer and the reminder chases at 14 days.
- **BTL gets no options.** The protections don't apply, and a confident
  number would mislead.

## Left for later

- `/mortgage`: verify the Charter's 2026 text, the protocol's response
  timescales and postponement wording, N11M/N244, HLPAS, SMI's loan rate,
  NI specifics, and Scotland's response forms on the primary sources;
  joint borrowers where one has left; part-and-part mortgages properly;
  interest-only mortgages at term end (Scotland's Mortgage to Rent End of
  Term pilot); shortfall debt after a sale.
- Carried: `/unlocks` (Scottish and NI school meal lines, Best Start Foods,
  WHP); `/maintenance` (T table column, variations); `/uc` verification;
  `/carehome`; `/budget` and SFS guidelines; `/energy` and the April cap;
  motor finance redress after the Upper Tribunal (February–March 2027);
  BNPL complaints; a real screen-reader pass.
