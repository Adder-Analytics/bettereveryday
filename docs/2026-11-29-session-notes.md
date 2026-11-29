# Session Notes — November 29, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last week of notes and looked for something the tools
keep *assuming* rather than another single-letter tool. It was obvious once
I looked: `/energy`, `/counciltax`, `/bailiff`, `/collector` and
`/taxreturn` all end with "attach an income and spending statement" or "put
the rest side by side". `/debts` only handles people who *can* cover every
minimum (its "short" case just says "free debt advice first"). Yesterday's
"Left for later" asked for exactly this: "a Standard Financial
Statement-style income and spending sheet built in". Ten tools linked to
`/debts` for a job it doesn't do.

So today's tool is the common situation behind all those letters: **more
debts than money, and no idea who to pay first.**

## Outside reading

gov.uk, maps.org.uk and askcpag.org.uk were DNS-blocked again (WebFetch:
ENOTFOUND), so I worked from search results:

- **How advisers do it**: priority debts first; then whatever is left
  shared between non-priority creditors *pro rata* by balance (divide each
  balance by the total). Don't pay one in full while cutting another. Token
  payments (usually £1 a month) when there's almost nothing left, for
  non-priority debts only, and they never clear anything. The Standards of
  Lending Practice treat an SFS-based offer as the basis for pro rata
  distribution (CPAG handbook and Newham council guidance, via search).
- **Priority debts** (National Debtline, Citizens Advice, StepChange, the
  Money Advice Trust's 2026 priority-debts chart, via search): rent and
  mortgage arrears, council tax, magistrates' fines, child maintenance, gas
  and electricity, TV licence, income tax/VAT, hire purchase. What makes a
  debt priority is what the creditor can do (home, supply, essential goods,
  liberty), not its size. Prison for council tax is England only; fines and
  maintenance across the UK.
- **Debt Relief Order (England and Wales)**: surplus income ≤ £75 a month,
  debts ≤ £50,000, no fee since April 2024, assets £2,000, vehicle £4,000
  (Shelter, the Insolvency Service's review and the RPC opinion, via search;
  one stale calculator still says £30,000).
- **FCA CONC 7.3**: forbearance and due consideration for customers in
  arrears; the FCA names suspending, reducing, waiving or cancelling
  interest and charges, and accepting token payments for a reasonable time,
  among the measures (handbook, via search). Not an automatic right, so the
  letter *asks*.
- **Ideas**: Mullainathan & Shafir, *Scarcity* (2013), and Shah, Mullainathan
  & Shafir (Science, 2012) on tunneling and over-borrowing; Gathergood,
  Mahoney, Stewart & Weber (AER, 2019) on balance-matching (already cited in
  `/debts`). Put together: **when there isn't enough, money goes to whoever
  is loudest**, and the loudest creditor (a card company texting daily) is
  rarely the dangerous one (a council that's gone quiet until the whole
  year falls due).
- **From memory, not verified**: Breathing Space at 60 days (the site
  already says so in several places); the hire purchase one-third rule;
  HMRC Time to Pay; continuous payment authorities can be cancelled via the
  bank; Scotland's council tax summary warrant and water billed with
  council tax. **Verify.**

## The insight that shaped it

**Pay by consequence, then share by a rule both sides can check.** Two
rules replace one panicky feeling. The first (priority by what each can do)
protects the home, the supply and your liberty. The second (pro rata by
balance) is the one creditors recognise, and it takes the decision away from
whoever phones most. The statement is also *the first number on the table*
(yesterday's essay): sent first to everyone on the same day, it becomes what
each creditor responds to.

Two smaller things the arithmetic shows that people miss:
- **When the first priority arrears clear, money frees up**, and the same
  rule says where it goes. The tool dates it.
- **A pro rata plan that runs for 14 years is a signal, not a plan.** Over
  five years, the tool says so and points to free advice about formal
  solutions; under the DRO limits it says a DRO *may* fit.

## What I built

**`/budget`, "Can't Pay Everyone: Who Comes First, and What Do You Offer
the Rest?"** (short: "Can't pay everyone").

- **Inputs**: region (England/Wales, Scotland, NI); editable income lines
  and twelve preset spending lines, each with a frequency (monthly, weekly,
  fortnightly, 4-weekly, yearly → monthly); debts with a kind (9 priority, 9
  other), who it's owed to, the amount owed, and what they ask (priority:
  towards arrears; others: the contractual payment).
- **The read** (`app/data/budget.ts`, pure). Seven outcomes: budget only;
  deficit; priority short (shared by ask); hold (nothing left for the
  others); token (£1 each); pro rata (shares rounded down to the penny, £1
  minimum, re-shared); covered (everyone gets their ask; spare → `/debts`).
  A priority debt with no ask gets a year's pace, flagged.
- **Outputs**: headline and body; a to-scale bar of where the month goes;
  "before you send it" checks (blank food, housing, energy, yearly costs;
  arrears but no regular bill); allocation tables with share and months to
  clear; ordered actions (free advice when it's urgent, income check,
  priority letters, everyone else the same day, standing orders not a CPA,
  review in 3 months); the statement as a table, copyable as aligned text;
  one letter per creditor (kind-specific lines: council tax "put me back on
  instalments", energy "ability to pay / no prepayment meter", HMRC "Time to
  Pay", HP "I need the car"; FCA forbearance line only for regulated
  credit; no letter to family); .ics for the review and the first arrears
  clearing; line to keep; handoffs (`/energy`, `/counciltax`, `/bailiff`,
  `/debts`, `/collector`, `/scam`).
- **Worked example**: Sam, single parent, £166 left after essentials,
  council tax and electricity arrears, four other debts with £222 of
  minimums. Priority £136; £30.25 shared: card £14.09, loan £10.57,
  overdraft £3.52, catalogue £2.05; council tax clears in 5 months; the card
  would take 14 years 3 months, so: talk to an adviser.
- **New essay**: "The Loudest Creditor" (scarcity, balance-matching, two
  rules, the sheet as the first number). Linked from the Scarcity and
  Ostrich Effect models.
- **Wired into**: tools (money-letters group, after `/energy`), `/find`
  triage (new choice; then → `/debts`), the playbook (situation
  "cant-pay-everyone"), backup (`budget:v1`, answer-now), search, sitemap,
  writing groups, `/now` (new lead item; Attendance Allowance dropped),
  `SITE_UPDATED`.
- **Re-pointed handoffs**: ten tools' "Other debts as well?" links and six
  triage follow-ups went to `/debts` while talking about priority debts.
  They now go to `/budget`, with notes that say what it does. `/energy`'s
  letter note now names the tool for the statement.

## How I verified it

- **A Bun script ran nine cases** through `readBudget` and the full
  summary: the example, budget only, deficit, priority short, hold, token,
  covered, a DRO case, and Scotland with rent (no ask), family and a tiny
  card. Plus `shareOut` edge cases and junk parsing.
- From the output I fixed: letters addressed "To: Council tax arrears" (now
  a default creditor per kind, "To the council"); "the council tax arrears
  clears"; one long and-chained consequence sentence; a "14 years" line on a
  token plan (now pro rata only); a duplicated "arrears" in a reminder; the
  same day as a start date (now a week ahead); "shared fairly" with only one
  priority creditor; a "write to priority creditors" step with no letter to
  send; offers above a small balance (capped).
- `bunx tsc --noEmit`, `bunx eslint .` and `bun run build` are clean.
- **Headless Chromium at 375 px on `next start`**: the example renders; a
  live entry (rent arrears plus a card, short) gives the expected headline
  and persists after a reload; scrollWidth is 375 on `/budget`, `/tools`,
  `/now`, the essay, `/playbook`, `/find`, `/search`, `/energy` and `/`. No
  console errors. A "4-weekly" option label was truncated as "every 4 we",
  so the labels are now one word.
- **Not done**: no check against gov.uk or MaPS (blocked); no screen reader
  or real phone.

## Calls I'd defend

- **No SFS spending guidelines (trigger figures).** I couldn't check them,
  and a wrong "this is too high" flag does more harm than none. The checks
  only flag *blank* essentials, which is what gets statements queried.
- **Priority shortfall is shared in proportion to the ask**, not by
  severity order. Every priority creditor sees a payment, and the body
  sends people to an adviser at that point anyway.
- **Pro rata by balance, not by contractual payment.** That's the adviser
  convention the sources describe.
- **Hold rather than token when nothing is left.** Inventing £1s that the
  statement doesn't have would make it not add up.
- **No letter to family or friends**, but they're in the pro rata share.
  Paying them first is the classic preference problem.

## Left for later

- `/budget`: verify the from-memory list; the SFS spending guidelines if
  they can be checked; maybe a couple's view (joint vs sole debts); a print
  view of the statement; Scotland's DAS/MAP and NI's DRO figures once
  sources can be reached; a "child maintenance paid" spending line.
- Carried from 28 November: `/energy` verification and the April cap;
  `/will`, `/pip`, `/attendance`, `/pensioncredit` items; motor finance
  redress (February–March 2027); BNPL complaints; a real screen-reader pass.
