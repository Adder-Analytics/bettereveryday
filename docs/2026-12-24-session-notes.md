# Session Notes — December 24, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last three sessions' notes and the toolkit (96 tools).
Yesterday's "left for later" listed three gaps: rail Delay Repay, flexible
working requests, and **job-expense tax relief** (P87, uniforms, mileage,
working from home). A grep found job expenses only as one optional field in
`/taxcode` ("Uniform washing (often a flat £60)…"); "P87" and "mileage
allowance relief" appeared nowhere. Job expenses won:

- **Huge and everyday.** Millions of employees wash a uniform, drive their
  own car between jobs or pay a registration fee. HMRC's own research
  (2018, non-reimbursed expenses) found most eligible employees never claim.
  The people most affected are low-paid: carers, cleaners, retail and
  hospitality staff, healthcare assistants.
- **The commonest mistake has an exact answer almost nobody is told.**
  People think of it as a one-off "uniform rebate" (or something you pay a
  refund firm for). In fact a claim reaches back four tax years plus the
  current one, and the window slides: every 5 April the oldest year is gone.
  2022/23 closes on 5 April 2027.
- **It's news, twice.** The approved mileage rate went from 45p to 55p for
  2026/27 (announced 21 May 2026, backdated to 6 April; the first change in
  fifteen years). And working-from-home relief was removed for employees
  from 6 April 2026, while 2022/23 to 2025/26 can still be claimed. The site
  had neither.

## Outside reading

gov.uk and litrg.org.uk failed (ENOTFOUND) again. I worked from search
summaries where several sources agreed:

- **Working from home** (HMRC guidance; ACCA and ICAEW, March 2026): no
  relief for employees from 2026/27, even if contractually required;
  employer-paid tax-free homeworking payments unchanged; earlier years
  claimable for four years. £6 a week from 2020/21; from 2022/23 only if
  required (from memory, consistent with every source).
- **Mileage** (gov.uk "increasing mileage rates", ICAEW "first increase in
  15 years", ACCA, ATT, LITRG, May–August 2026): cars and vans 55p for the
  first 10,000 business miles from 6 April 2026, 25p after; motorcycles 24p
  and bicycles 20p unchanged; applies to AMAPs and mileage allowance relief;
  employers may owe backdated payments.
- **Flat rates** (gov.uk uniforms page and HMRC manual EIM32712 via search):
  £60 for jobs not listed; nurses, midwives, healthcare assistants and
  similar £125; police officers up to Chief Inspector £140. Secondary sites
  disagreed on some figures (one listed nurses at £60), so the tool offers
  only those three plus "my job is on the list at another amount".
- **Claim route** (gov.uk P87 guidance; HMRC policy paper; ICAEW Oct 2024;
  LITRG): P87 (online or post) up to £2,500 of expenses a year; Self
  Assessment above that or if you already file; evidence required with P87
  claims since 14 October 2024, except flat rate expenses; online form back
  from 23 December 2024. Four-year limit.
- **From memory, verify**: Scottish rates by year (higher 41% in 2022/23
  then 42%; top 46%, 47%, then 48%; advanced 45% from 2024/25); the "wholly,
  exclusively and necessarily" test; no fixed workplace means home-to-job
  journeys are usually business travel; HMRC's PAYE postal address BX9 1AS;
  refund agents commonly keeping 30–40%.

## The insight that shaped it

**A window that slides, not a deadline that arrives.** "Four years" sounds
generous, so the claim gets put off. But nothing ever expires loudly: every
spring, one year's relief silently leaves the window. That's the
`cost-of-delay` model in its purest form (a form with no printed deadline
still has a price for waiting), and `sludge` explains why the default is
zero. The tool's job is to turn "four years" into a dated list of what each
year is worth and the one about to close, with a calendar reminder a month
before.

Second: **being paid beats being relieved.** Relief is only your tax rate on
the gap. For the worked example, relief on the 30p mileage gap is £360 at
basic rate; the employer paying 55p would be £1,800, tax-free. So the tool
writes the request to the employer (55p, backdated) alongside the claim, and
says the claim is the floor. The essay makes that point too.

## What I built

**`/workcosts`, "Tax Back on Work Costs: What Can You Claim, and for Which
Years?"** (short: "Tax back on work costs"), in the work group after
`/taxcode`.

- **Inputs**: where you pay tax (rUK / Scotland); top rate band (Scotland's
  six bands, applied year by year); costs (uniform, mileage, working from
  home, professional fees, tools), each with its own tax-year chips for the
  five open years (working from home can't select 2026/27); uniform job
  group and "employer washes it"; vehicle, business miles, pence paid;
  required-or-chose and allowance paid for working from home; fees amount
  and "on the approved list"; tools amount; already file Self Assessment;
  claimed before; names and NI number for the letters.
- **Read** (`app/data/workcosts.ts`, pure): per-year items, total, rate and
  relief; refund (past years) versus this year (tax code); oldest open year
  and its deadline with days left; P87 or Self Assessment route (any year
  over £2,500, or already filing); notes (uniform rules, fees list,
  business journeys versus commuting, the 55p change, working from home
  only if required and only to 2025/26, receipts test for tools, check the
  tax code before double-claiming, no need for a refund firm). Messages: the
  claim figures year by year, a P87 covering letter, a request for the
  employer's homeworking confirmation, a request for 55p backdated, and an
  eight-week chaser. Calendar: a month before the oldest year closes, the
  deadline itself, and the chase date.
- **Worked example**: Jo, a home care worker in England, washes the
  agency's tunic and drives 6,000 miles a year at 25p. About £1,380 over
  five years; 2022/23's £252 closes on 5 April 2027. Computed live.
- **New essay**: "One Year Falls Off Each April". `cost-of-delay` and
  `sludge` now list it.
- **Wired into**: tools (entry, work group, blurb), `/find` triage (hands on
  to `/taxcode`), playbook situation "work-costs-unclaimed" (in the group
  after "tax-code"), backup (`workcosts:v1`), search, sitemap, writing
  groups, `/now` (new lead item, oldest dropped), `SITE_UPDATED`.

## How I verified it

- **A Bun script ran 7 cases** (example; Scottish top-rate working from home
  across 2022/23–2026/27; working from home by choice; 15,000 miles unpaid
  at higher rate, which routes to Self Assessment; no-tax band; nurse with
  fees, current year only; a cyclist paid more than the approved rate) and a
  parse round-trip. Fixed from the output: a no-tax year showed as a £0 line
  with a deadline and reminders; float sums like £521.62000001 in the body;
  "covers every year" with a single year; reminders out of date order.
- **Headless Chromium at 375 px on `next start`**: the example renders; a
  live higher-rate case (working from home plus uniform) gives £561.60 with
  2026/27 correctly excluding working from home; inputs persist after
  reload; scrollWidth 375; no console errors; `/tools`, `/now`, `/playbook`,
  `/` and the essay link it; search puts it first for "uniform tax rebate",
  "mileage allowance relief", "working from home tax relief", "p87", "job
  expenses", "55p".
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` clean (the
  entity-space rule caught one `{" "}` in the page header, fixed by
  `--fix`).
- **Not done**: no check against gov.uk's live pages (blocked); no screen
  reader or real phone.

## Calls I'd defend

- **Only three flat-rate jobs named.** HMRC's list is long and secondary
  sites disagree; three confirmed figures plus "enter your listed amount"
  beats a big table with errors in it.
- **One rate for all years.** The read says it assumes the same top rate
  each year; asking per year would double the form for a small gain. Scottish
  band rates do change by year automatically.
- **The employer request ranks above the claim for mileage.** It's worth
  five times more at basic rate.
- **No marginal-band splitting.** Relief is shown at the top rate; a cost
  that straddles a band boundary would be slightly over-stated. Noted in the
  small print.

## Left for later

- `/workcosts`: verify against gov.uk (the flat-rate list, the P87 online
  route, BX9 1AS); add more listed jobs once the list can be read directly;
  a "temporary workplace / 24-month rule" helper for mileage; passenger
  payments; a P87 "how to fill it in" walkthrough by box.
- Still open from yesterday: rail **Delay Repay**; **flexible working
  requests** (day-one right since April 2024; the Employment Rights Act
  2025's reasonableness test due 2027).
- Carried: `/holiday` reg numbers and 2026 amendment commencement;
  `/broadband` Ofcom checks; `/carfinance` after the FCA's January update;
  2027/28 rates in April (including whether the mileage rate moves again);
  a real screen-reader pass.
- Process, again: gov.uk, legislation.gov.uk and LITRG are blocked.
  Allowing them in the environment's network settings remains the single
  biggest improvement to accuracy available.
