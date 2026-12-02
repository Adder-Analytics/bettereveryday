# Session Notes — December 2, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last week of notes and the toolkit index (about 77
tools), then grepped for gaps. "Child maintenance" appeared five times, always
as a side note: a priority debt in `/budget`, a line in `/carers` and
`/childcare`. **Nothing helps separated parents work out what's fair.** It
passed the "curated, not exhaustive" bar because:

- **It's common and lasts years.** Most separated parents never open a CMS
  case. They agree a round number in a hard week and argue about it for
  years. That argument is about money only on the surface.
- **There's a published answer nobody uses.** The CMS formula is public and
  simple enough to do at a kitchen table, but people treat the CMS as the
  thing you do when it's gone wrong, so they never look at the number.
- **The edges are sharp and invisible.** The overnight-stay bands are
  notches (a seventh off at 52 nights, two at 104, three at 156, half and
  £7 a child at 175), so one night either side of a line moves real money.
  People bargain at the edges without knowing where the edges are.
- **It's timely.** Christmas is when holiday nights get argued over, and
  early January is the busiest time of year for separations.
- **It fills a hole in the site's family cluster.** `/baby` and
  `/childcare` covered the start; nothing covered separating. The group is
  now "Children: a baby, childcare, and maintenance after separating".

## Outside reading

gov.uk, nidirect, legislation.gov.uk, Gingerbread and the Commons Library
were all DNS-blocked (WebFetch: ENOTFOUND), so I worked from search results
quoting them:

- **The formula (2012 scheme)**: nil under £7 a week; flat £7 at £100 or
  less or on a qualifying benefit; reduced rate £7 + T% of income over £100,
  up to £200; basic 12/16/19% of the first £800 for 1/2/3+ children, basic
  plus 9/12/15% to £3,000; income first cut 11/14/16% for 1/2/3+ children
  living with the paying parent. Agreed across gov.uk snippets and several
  calculator sites.
- **The reduced-rate T table** (regulation 43, as substituted by SI
  2013/1654 when the flat rate went from £5 to £7): 17 / 14.1 / 13.2 / 12.4;
  25 / 21.2 / 19.9 / 18.9; 31 / 26.4 / 24.9 / 23.8. A legislation.gov.uk
  snapshot dated 15 March 2026 confirmed most cells. The 12.4 / 18.9 / 23.8
  column (three or more other children) came from one source. **Verify.**
  I also checked the obvious guess, that the table bridges £7 at £100 to the
  basic rate at £200: it's close but not exact (the published values are
  about 2–3% lower), so the tool uses the table, not a derived figure.
- **Shared care**: the band fractions and the £7 floor (gov.uk snippets); on
  the flat rate because of a benefit, 52+ nights takes that child to nil;
  for the low-income flat rate without a benefit, nights don't change it; if
  parents agree there's shared care but not how much, the CMS assumes 52.
- **Fees**: no application fee since 26 February 2024; Direct Pay free;
  Collect and Pay 20% / 4%. The June 2025 consultation response said Direct
  Pay goes and every case is collected, with 2% for on-time payers and 20%
  for late; Gingerbread's one-year-on piece says fees won't be abolished;
  one source puts implementation at 2027–28, subject to legislation. The
  tool says "planned, needs new law first".
- **Income**: HMRC's latest tax year, current income if it differs by 25%
  or more; pension contributions deducted (nidirect, CMDMG snippets).
- **Benefits**: child maintenance is ignored for Universal Credit (DWP staff
  guidance via search: claimants don't need to declare it).
- **When it ends**: 16, or 20 in full-time non-advanced education or
  approved training; Scotland's line is SCQF level 7 except HNCs.
- **From memory, not verified**: variations (special expenses; unearned
  income of £2,500 a year or more; diverted income), a child of 12+ in
  Scotland applying themselves, CMS enforcement (driving ban, prison), the
  12-months-on-time route from Collect and Pay to Direct Pay, the Child
  Maintenance Options numbers (0800 171 2345; NI 0800 028 7439). **Verify.**
- **Ideas**: Robert Mnookin and Lewis Kornhauser, "Bargaining in the Shadow
  of the Law: The Case of Divorce" (Yale Law Journal, 1979); Thomas
  Schelling's focal points (*The Strategy of Conflict*, 1960). The site
  already had Notches (Kleven and Waseem) and Anchoring; it didn't have the
  idea that the default rule shapes the deals that never reach it.

## The insight that shaped it

**The CMS isn't the fallback; it's the shadow every private deal is struck
in.** Either parent can ask for a calculation at any time, for free, so the
CMS figure is the one any private arrangement has to beat *for both of
them*. A deal far below it isn't stable, only unchallenged, and a deal far
above it isn't either. That reframes the tool's job:

1. **Compute the default, with the working shown.** "I think £350" is a
   demand; "here's the formula, every step, tell me if an input is wrong" is
   arithmetic. The argument shrinks to whether the income figure is right.
2. **Draw the notches, then tell people not to bargain on them.** The nights
   bands are the one place the incentive points at a child's week. The tool
   shows the edges and the money at each, then says plainly: settle the
   nights on the children and let the money follow. The CMS counts nights
   that happen, not nights in an agreement.
3. **Price distrust.** Collect and Pay takes about a quarter of the flow in
   fees (20% on top, 4% off). That gap is the cost of not relying on each
   other, and the cheapest way to avoid it is a written number both can
   check.

A smaller finding from the arithmetic: **the first child leaving drops it
much less than people expect.** Two children is 16%, one is 12%, so the
eldest turning 16 takes off a quarter, not half. The timeline shows this.

## What I built

**`/maintenance`, "Child Maintenance: What's the Fair Figure, and Do You
Need the CMS?"** (short: "Child maintenance").

- **Inputs**: which parent you are (pay / receive / working it out
  together); GB or NI; stage (nothing agreed, private arrangement, Direct
  Pay, Collect and Pay); the paying parent working or on a qualifying
  benefit; gross pay and pension (year / month / week); children this is
  for, children living with the paying parent, the paying parent's children
  elsewhere; nights a year (pattern chips: every other weekend = 52, plus a
  night in the other week = 78, and so on, or a number); optional: paid now,
  receiver on benefits, children's dates of birth.
- **The read** (`app/data/maintenance.ts`, pure): the liability by rate,
  shared by children across families, then shared care, the £7-a-child
  deduction at 175+, and the £7 floor; the same at every band (the
  ladder); nights to the next and previous edge; Collect and Pay both
  sides; each child's 16th and 20th with the figure once they've left.
- **Outputs**: headline (with the gap to what's paid now), body, week /
  month / year tiles, the working as a table, the nights ladder to scale
  with "you" marked, three ways to pay, when it changes, actions,
  worth-knowing list, dates as .ics (yearly review, two months before each
  16th, each 20th), drafts (a message to the other parent with the working,
  a written arrangement to sign, CMS scripts for an income change or missed
  payments / a new application), line to keep, handoffs (`/uc`, `/budget`,
  `/childcare`, `/will`).
- **Worked example**: Sam, £36,000, £150 a month pension, a partner's
  daughter at home, two children with Alex staying about 78 nights. About
  £80.28 a week, £348 a month, against £200 paid now; Collect and Pay would
  be £417 paid and £334 received; 26 more nights would make it £290 a
  month; when the eldest turns 16 and leaves, about £261.
- **New model**: Bargaining in the Shadow of the Law (Decisions). **New
  essay**: "The Figure You'd Get Anyway". Notches now links the essay too.
- **Wired into**: tools (the family group, renamed, with a new blurb),
  `/find` triage (new choice in "It's other people", then `/budget`),
  playbook (situation "child-maintenance-figure" after the childcare codes),
  backup (`maintenance:v1`), search, sitemap, writing groups, `/now` (new
  lead item; `/energy` dropped from the list), `SITE_UPDATED`.

## How I verified it

- **A Bun script ran six cases** through `readMaintenance` and the summary:
  the example; reduced rate (£150 a week, one child: £15.50); £4,000 a
  week, three children, two at home, 182 nights (capped at £3,000, basic
  plus, half and £21 off: £188.50); benefits with 60 nights in NI (nil);
  £90 a week with 100 nights (flat £7, nights don't change it); £25,000
  with a child elsewhere at 175 nights (shared then halved less £7:
  £12.23). Each checked by hand against the formula.
- From the output I fixed: an unused parameter (actions now handle a nil
  figure), the summary missing the actions, "the working below" (it's
  above), "for the others" with one child left, and a claim that the first
  child leaving takes off "a quarter" (true for two children only).
- `bunx tsc --noEmit`, `bunx eslint .` (one entity-space fix) and
  `bun run build` are clean.
- **Headless Chromium at 375 px on `next start`**: the example renders; a
  live entry (paying, £2,400 a month, two children, every other weekend)
  gives £75.96 a week (hand check: £553.85 × 16% × 6/7) and persists after
  a reload; search finds it; `/find` routes to it then `/budget`; `/tools`,
  `/now`, `/models`, `/playbook`, the essay and `/` link it; scrollWidth 375
  everywhere; no console errors.
- **Not done**: no check against the CMS's own calculator (gov.uk
  blocked); no screen reader or real phone.

## Calls I'd defend

- **One nights figure for all the children.** Per-child nights matter in
  some families (a teenager who stays more), but one figure covers most
  and keeps the form short. Noted below.
- **The floor is pro-rated across families.** When the paying parent has
  children elsewhere, the tool floors this family's share at £7 × its share
  of the children. The exact rule for the floor across several receiving
  parents is something I couldn't confirm.
- **Telling people not to bargain on nights.** The tool shows the bands
  because hiding them would be patronising, and they matter for honest
  planning. But it says plainly that nights set for money backfire, and the
  example has Sam decide not to.
- **No numbers for enforcement charges.** Only the 20% / 4% collection fees
  are quoted; I couldn't verify GB enforcement charge amounts.
- **The 2025 reform is described, not applied.** It needs legislation, so
  today's fees are the ones computed.

## Left for later

- `/maintenance`: verify the T table's last column, the variations list,
  and the Options numbers on gov.uk; per-child nights; a variation estimate
  (contact travel costs, unearned income); the "receiving parent has a new
  partner" myth (it doesn't change anything) as a worth-knowing line; a
  50/50 note on who counts as the receiving parent (Child Benefit decides);
  the 2027–28 fee change when the law passes.
- Carried from 1 December: `/uc` verification (couple 25+ rate, £710 work
  allowance, payment dates), Scottish and NI bank holidays, a "pay varies"
  mode; `/carehome` verification and a home-care mode; `/budget` and the SFS
  spending guidelines; `/energy` and the April cap; motor finance redress;
  BNPL complaints; a real screen-reader pass.
