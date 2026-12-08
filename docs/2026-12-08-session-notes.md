# Session Notes — December 8, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last week of notes and the toolkit (83 tools), then
grepped for gaps. The money-letters group answered nearly every letter that
wants money except the most consequential one: **the county court claim
form.** `/collector` dated a claim's response deadline, but only as a side
note for old debts; nothing covered what to *do* with a claim, or a judgment
after one. It passed the "curated, not exhaustive" bar easily:

- **It's huge and growing.** About 1.16 million county court judgments were
  registered in England and Wales in 2025, up about 10% and the most since
  2019 (Registry Trust). 1.7 million money and damages claims were issued in
  2025, up 14% (MoJ).
- **Almost all of it is silence.** In every quarter of 2025, 92–94% of
  county court judgments were *default* judgments (MoJ Civil Justice
  Statistics Quarterly): nobody answered. In Q1 2026, 45% of consumer
  judgments were under £500; the most common amount was £283.
- **The fixes are mechanical and cheap:** a date, a form that admits
  nothing, a letter, and one rule almost nobody is told (a judgment paid in
  full within a calendar month of its date is cancelled and removed).

## Outside reading

gov.uk, shelter.org.uk and registry-trust.org.uk were blocked from WebFetch
again (ENOTFOUND; they need allowing in the session's network settings). I
worked from search summaries where several sources agreed:

- **Statistics**: Registry Trust 2025 totals (1,163,903 E&W; consumer
  996,261) and Q1 2026 (266,120 consumer judgments, £478.6m, 45% under £500,
  mode £283); MoJ quarterly bulletins (92%, 93%, 94% default judgments in
  Q1, Q2, Q4 2025).
- **Response times**: 14 days from service; acknowledgment moves the
  defence to 28; online claims show their own date and allow one 28-day
  extension by agreement (gov.uk MyHMCTS guidance, which counts from issue
  rather than service; hence the tool takes the printed date for online
  claims rather than computing it).
- **Small Claims Mediation Service**: mandatory free one-hour telephone
  mediation for defended money claims up to £10,000 since 22 May 2024.
- **Pre-Action Protocol for Debt Claims**: letter of claim with reply form,
  30 days to reply (since 1 October 2017).
- **One-month rule**: paid in full within a calendar month of judgment, the
  entry is cancelled and removed; later, marked satisfied for six years
  (Registry Trust guides, gov.uk). N443 fee sources conflicted (£15–£19), so
  the tool says "small fee"; N244 fee reported as £303, so the tool says
  "a fee" with help with fees.
- **From memory, not verified this session**: CPR 6.14 (second business day),
  CPR 2.8 (closed-day rule), CPR 12.3 (late response before a request still
  blocks default judgment), CPR 13.2/13.3 (mandatory and discretionary set
  aside, promptness), CPR 15.5 (28 days by agreement, notify the court),
  CPR 31.14, CCA s.77–78 and s.78(6), N245 for varying, the track limits
  (£10k / £25k / £100k), possession defence forms (N11R/N11M/N11B),
  Scotland's simple procedure (£5,000) and NI small claims (£5,000), Advice
  NI 0800 915 4604, Shelter 0808 800 4444. **Verify.**
- **Ideas**: the site already had *penalty defaults* (whose explanation names
  undefended court claims) and an essay on speeding letters, *When Silence Is
  the Worst Answer*. So I looked for a different angle and found it in the
  most common real story: not someone who disputes the debt, but someone who
  owes it and means to pay — *the drawer plan*. It runs on their clock; the
  claim runs on the court's; and the one-month rule means the outcome is a
  bet on which clock is faster, made without knowing there's a bet. The
  *ostrich effect* explains the drawer; *cost of delay* explains why this is
  the rare letter that can't wait.

## The insight that shaped it

**Show where each door ends.** People choose among answers to a court claim
without seeing outcomes, so they drift into the one nobody chooses. The read:

1. **Leads with the clock**: deemed service, the 14-day date with days left,
   the 28-day defence date, the latest agreed extension, and the first day
   judgment can be asked for. Late but before judgment is handled ("a
   response still counts: send it today").
2. **Lays the four doors side by side** (pay, admit, defend, do nothing),
   each with the form, where it leads, and what it does to the credit file,
   with the fit for this case marked.
3. **A credit-file table by outcome**, with "your route" marked — where the
   one-month rule sits in plain view.
4. **Writes the words** for the fit: pay-in-full letter; the "put the claim
   on hold" (stay) letter, which is the only way to avoid a CCJ when paying
   over time; admission wording; a documents + 28-day extension letter; a
   numbered starting defence assembled from the ticked reasons; a set-aside
   witness statement; the certificate-of-cancellation letter.

## What I built

**`/claim`, "A Court Claim Form: Pay, Admit, Defend, or Do Nothing?"**
(short: "Court claim form"), in the money-letters group after `/collector`.

- **Inputs**: what it's about, claimant, total; nation; money or possession;
  paper or online (E&W); stage (new, acknowledged, defended, judgment); issue
  date / respond-by date / judgment date; owe all/some/none/unsure; can pay
  now / in a few weeks / monthly / nothing; monthly amount; part owed; eight
  dispute reasons; for judgments, never saw it / dispute / owe.
- **Doors** (`app/data/claim.ts`, pure): pay, payby, instal, token, part,
  defend, ack, possession, defended, setaside, cancel, vary. Bank holidays
  come from `uc.ts` (now exported) so service skips them.
- **Worked example**: Alex, £1,276 for an old catalogue account, sister's
  loan at the end of the month, planning to wait — the tool says answer by
  the date and ask for a stay.
- **New essay**: "The Drawer Plan". Linked from penalty defaults, ostrich
  effect and cost of delay.
- **Wired into**: tools (entry, money-letters group and blurb), `/find`
  triage (new choice; `/collector`'s follow-on now points to `/claim`),
  playbook (situation "court-claim-form"), backup (`claim:v1`), search,
  sitemap, writing groups, `/now` (new lead item, oldest dropped),
  `SITE_UPDATED`.

## How I verified it

- **A Bun script ran eleven cases** through `readClaim` and the summary
  (example; pay in full; instalments due today; late and unsure; part
  admission over £10k online; acknowledged with statute-barred, protocol and
  agreement reasons; set aside; cancel within the month; Scotland with
  nothing to pay; possession; defended parking). From the output I fixed:
  "by Tuesday 8 December" when the deadline was today (now "today"); a late
  case whose defence date had also passed being told to acknowledge (now
  "file a defence today"); the small-claims sentence shown for a £12,500
  claim; the extension date shown for doors where it didn't apply; the
  cancellation date shown for set-aside; "consent order" in Scotland; the
  stay letter saying "while the payments are made" for a pay-in-full-by-date
  offer; the example's issue date landing on a Sunday; and the "pay by a
  date" advice, which now says to offer a date weeks, not months, away so a
  quick judgment can still be wiped within its month.
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` clean.
- **Headless Chromium at 375 px on `next start`**: the worked example
  renders; a live entry (paper claim issued 1 December, unsure, not mine +
  over six years) gives "Acknowledge the claim by Thursday 17 December… until
  Thursday 31 December" and persists after reload; search finds it for
  "county court judgment"; `/tools`, `/now`, `/playbook`, `/models`, `/` and
  the essay link it; scrollWidth 375 everywhere; no console errors.
- **Not done**: no check against gov.uk or the CPR text (blocked); my
  Playwright click-through of `/find` failed on a selector, so the new triage
  choice was checked only by the build's validation, not visually; no screen
  reader or real phone.

## Calls I'd defend

- **Online claims take the printed date, not a computed one.** Sources
  disagree on whether the online service counts from issue or service, and
  a wrong computed date is worse than none.
- **The plain deadline, flagged on closed days.** CPR 2.8 would let a
  Christmas Day deadline slide to the next open day; the tool shows the plain
  date and says don't rely on the slide.
- **"Put it on hold" letter for every admit door.** Many claimants refuse,
  but it's the only route to no CCJ when paying over time, and it costs a
  letter.
- **No court fee figures.** They change and sources conflicted; "a fee, with
  help with fees" is honest.
- **Possession claims get a pointer, not a read.** Different forms, and the
  hearing date matters more than any deadline; `/notice` and `/mortgage` are
  the handoffs.

## Left for later

- `/claim`: verify the from-memory list on the CPR and gov.uk once allowed;
  current N244/N245/N443 fees; the online service's exact timings; a
  Scotland simple procedure mode (time to pay directions, the Response Form);
  NI's time limits; Welsh-language forms; a "hearing coming up" mode (what to
  bring, witness statements); interest maths (8% statutory, daily rate);
  maybe hand a monthly figure in from `/budget`.
- Carried: `/dla` verification and 2027/28 rates in April; `/ehcp`
  verification and the SEND reform response (early 2027); school exclusions;
  school transport for SEND; `/homeless` and `/mortgage` verification;
  `/unlocks`; `/maintenance`; `/uc`; `/carehome`; `/budget` and SFS
  guidelines; `/energy` and the April cap; motor finance redress after the
  Upper Tribunal (February–March 2027); BNPL complaints; UC health element /
  WCA form (big, but its figures are volatile); a real screen-reader pass.
