# Session Notes — December 22, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last week of notes and the toolkit (94 tools). The
money-letters group covers banks, insurers, energy, councils and courts, but
not the bill nearly every household has: phone, broadband and mobile. A grep:
"mobile contract" **zero** times, "Ofcom" twice (both about social tariffs),
"exit fee" only in passing. It passed the "curated, not exhaustive" bar:

- **Everyday and seasonal.** Almost everyone has a broadband or mobile
  contract. The annual price-rise letters arrive in January and February for
  April rises, so this is the month people ask "can I get out?"
- **The commonest mistake has an exact answer almost nobody is told.** People
  see a 24-month contract as a wall and the exit fee as a penalty. In fact the
  rules put free ways out in the contract (a rise the contract didn't set out,
  a speed below the guarantee, the first 14 days, the end of the term), the
  fee is a calculable number to set against a cheaper deal, and most
  providers owe money automatically when a fault runs on or an engineer
  doesn't come.
- **It's news.** Ofcom's ban on inflation-linked mid-contract rises (17
  January 2025); its ADR change letting complaints go to the ombudsman after
  six weeks instead of eight (complaints from 8 April 2026); automatic
  compensation rates raised on 1 April 2026.

## Outside reading

ofcom.org.uk, ispreview.co.uk, gov.uk, legislation.gov.uk and the schemes'
sites all failed (ENOTFOUND / proxy 403). I worked from search summaries
where several sources agreed:

- **Automatic compensation from 1 April 2026**: £10.34 a day (delayed repair
  after two full working days), £32.31 (missed or <24h-cancelled
  appointment), £6.46 a day (late start). Ofcom's page via search, matched by
  BT, EE and Virgin Media's own pages. Rises each April with CPI; paid within
  30 days; voluntary; excludes satellite and most 4G/5G home broadband.
  Earlier sources disagreed on the 2025 rates (£9.76 vs £9.98), so the tool
  only says older faults were "slightly lower".
- **Price rises**: Ofcom statement July 2024, in force 17 January 2025:
  rises in new contracts set out in pounds and pence. Existing contracts can
  still rise by CPI plus a percentage (Vodafone mobile did so in April 2026;
  BT/EE moved pre-April-2024 customers to £4). The exit right for changes not
  to your benefit: one month's notice, exit within a month (GC C1, renumbered
  C1.14–C1.17 in 2021 per an Ofcom annex; the tool cites "Ofcom's General
  Conditions" without a number).
- **Speeds code**: minimum guaranteed speed at sale; 30 days to fix after
  report, then penalty-free exit including bundled landline and TV. MSE/BT
  cite "three consecutive days" below the minimum as the trigger; the tool
  asks for several wired tests on different days rather than stating a
  number.
- **ADR**: six weeks for complaints raised on or after 8 April 2026 (CMS,
  Lexis, Communications Ombudsman), eight before; deadlock letter for
  earlier access; Comms Ombudsman asks for disputes within 12 months of
  deadlock (CISAS not confirmed).
- **Exit fees**: no single formula; providers deduct VAT and saved costs
  (Vodafone, KCOM, NOW examples); Ofcom fined EE (and Virgin Media) in 2018
  for overcharging, EE for using the undiscounted price.
- **From memory, verify**: One Touch Switch live since September 2024 (the
  April 2023 deadline was missed); no notice charges past the switch date;
  PAC to 65075, STAC to 75075; Consumer Contracts Regulations 2013 14-day
  cancellation; end-of-contract notifications 10–40 days before (2020).
- **Also found, not used**: the DMCC Act subscription-contract regime, now
  reported as starting January 2027 (earlier "spring 2027"); whether it
  reaches telecoms contracts needs checking before it goes in anywhere.

## The insight that shaped it

**A contract has doors in it, and every door needs you to write in.** The
speed door needs a report that starts a 30-day clock; the price door needs a
message inside a month of a letter most people skim; the end of the term
needs you to notice a date on a two-year-old email. Nothing is hidden: the
cost is a few minutes of effort at the moment you least want to spend it
(sludge), and the price for staying is set on the bet that you won't
(the loyalty penalty, already a model on the site, now linked).

Second: **the fee is a number, not a wall.** Once it's the rest of the term
(less VAT), you can set it against the gap to a cheaper deal. The tool does
that sum, and is honest when staying is cheaper: the worked example's essay
shows Priya *should* stay if paying the fee, and shouldn't need to, because
the speed door opens in nine days.

## What I built

**`/broadband`, "Phone and Broadband: Can You Leave Without Paying, and What
Are You Owed?"** (short: "Phone and broadband"), in the money-letters group
after `/refund`.

- **Inputs**: kind of contract (broadband/landline/TV, mobile with a phone,
  SIM-only); the problem (price rise, slow, stopped working, missed engineer,
  late connection, want to leave, exit fee/final bill, complaint going
  nowhere; the three broadband-only ones hide for mobile); minimum term and
  start date, monthly price, a cheaper deal; per-problem details (rise terms,
  notice date, rise start and amount; guaranteed and measured speed, report
  date; fault report and fix dates; missed appointments; due and actual start;
  fee charged and switch date; complaint date and deadlock); names.
- **Read** (`app/data/broadband.ts`, pure): end of term and months left; fee
  ceiling and VAT-off estimate; cooling-off; rise exit (by a month from the
  notice), banned inflation-linked rise, rise cost to end of term; speed
  30-day date and exit-now; compensation (repair days after two England
  working days, missed visits, late days); handset paid off; stay vs leave;
  ombudsman date (six or eight weeks). For a disputed fee, the contract is
  measured on the switch date. Messages: cooling-off cancellation, exit after
  a rise, challenge to an inflation-linked rise, speed report, speed exit
  (shown ready-to-send once reported), compensation/credit claim, fee
  dispute, ombudsman text, formal complaint, SIM-only request, leaving-line
  script. Calendar file adds a "contract ends in a month" nudge.
- **Worked example**: Priya, £34/month broadband and TV, 14 months left,
  30 Mbps guaranteed, 9 delivered, reported three weeks ago, £24 deal seen.
  Computed live from today.
- **New essay**: "The Doors in the Contract". No new model: the loyalty
  penalty and sludge fit; loyalty penalty now links the essay.
- **Wired into**: tools (entry, group, blurb), `/find` triage (hands on to
  `/unlocks` for social tariffs), playbook situation "broadband-locked-in",
  backup (`broadband:v1`), search, sitemap, writing groups, `/now` (new lead
  item, oldest dropped), `SITE_UPDATED`.

## How I verified it

- **A Bun script ran 17 cases** (example; speed past 30 days; speed above
  guarantee; rise not in contract; inflation rise after the ban; rise in
  pounds with a deal; fault fixed; mobile fault; two missed engineers; late
  start; out of contract; handset paid off; in contract with a deal;
  cooling-off; fee after switch; complaints before and after 8 April 2026).
  Fixed from the output: the ombudsman headline wrongly said *you* had to
  accept the outcome; the fee case showed the end-of-term date after the
  customer had already left; the handset case showed stay/leave sums that
  duplicated the SIM-only saving; a speed already reported only offered the
  report letter, not the exit letter to send on day 30; the "leave" sum
  charged a fee even when a free door applied.
- **Headless Chromium at 375 px on `next start`**: example renders; a live
  price-rise case gives the right door, sums, dates and letter; inputs
  persist after reload; `/tools`, `/now`, `/playbook`, `/models`, `/data`,
  `/` and the essay link it; search puts it first for "price rise", "slow
  broadband", "leave contract early", "pac code", "broadband compensation",
  "mobile contract", "phone contract", "cancel broadband" (second for
  "broadband exit fee", after its own playbook entry); scrollWidth 375; no
  console errors.
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` clean. (The
  first build failed: a new playbook situation must also be listed in a
  playbook group. Worth remembering.)
- **Not done**: no check against ofcom.org.uk or the ombudsman sites
  (blocked); no screen reader or real phone.

## Calls I'd defend

- **One slug, `/broadband`, covering mobile too.** The title says "phone and
  broadband" and search catches mobile terms; the broadband-only problems
  hide for mobile.
- **The fee estimate takes VAT off and says so.** Providers differ; showing
  the ceiling and the VAT-off figure side by side is honest about the range.
- **"Price rise" ranks this above `/rent` in search.** The query is
  ambiguous; telecoms rise letters are the more common search this month.
- **Bereavement and moving home left out.** Both are provider policy, not
  rules; a tool that can only say "ask nicely" there adds little.

## Left for later

- `/broadband`: verify against Ofcom (GC C1 numbering, the speed code's
  trigger wording and signatory list, the compensation scheme members and
  exclusions, One Touch Switch notice rules, the 2026 ADR rules); CISAS's
  time limit; April 2027 compensation rates (CPI from October 2026);
  whether the DMCC subscription regime touches telecoms; a "before you
  sign" mode (contract summary checklist: end date, rise terms, speed
  guarantee).
- Carried: `/fraud` (35-day limit, FCA review, delayed-payment rule),
  `/records`, `/servicecharge` 2027 reforms, `/carfinance` after the FCA's
  January update; "get the file" cross-links; 2027/28 rates in April; a real
  screen-reader pass.
- Process, again: ofcom.org.uk, gov.uk, legislation.gov.uk and the
  ombudsman sites are blocked. Allowing them in the environment's network
  settings remains the single biggest improvement to accuracy available.
