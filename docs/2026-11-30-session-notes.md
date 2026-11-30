# Session Notes — November 30, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last week of notes and the toolkit index (about 71 tools,
most for UK life admin), then grepped for gaps around the "before and after"
cluster (`/lpa`, `/attendance`, `/pensioncredit`, `/will`). "Care home"
appeared nine times, always as a side note (an Attendance Allowance option,
a council tax exemption, an LPA "what's pressing" chip). **"Continuing
Healthcare" appeared nowhere.** Nothing helps a family work out who should
pay for a care home, which is one of the largest sums most families ever
face. It passed the "curated, not exhaustive" bar because:

- **The sums are huge, and the wrong first question is universal.** Fees
  around £1,000–£1,500 a week. Every family asks "will the house have to be
  sold?" Often it isn't counted at all, and when it is, it rarely has to be
  sold.
- **The bigger lever is the one nobody offers.** NHS Continuing Healthcare
  pays the whole fee with no means test. It's assessed on needs, and the
  checklist is meant to come before a long-term placement. In practice it
  often doesn't, and eligibility has fallen (the King's Fund: 16.65% of those
  fully assessed in Jan–Mar 2026, down from nearly one in three nine years
  ago).
- **There's a date people miss.** When the savings reach the limit, the
  council pays, but only if it knows. Families who find out late pay the
  full fee in the meantime.
- **It's timely.** Winter hospital pressure means fast discharges, and
  Christmas is when families notice decline (the same reasoning as `/lpa` and
  `/attendance`).

## Outside reading

gov.uk was DNS-blocked again (WebFetch: ENOTFOUND), so I worked from search
results:

- **England 2026/27** (DHSC local authority circular, via search): capital
  limits unchanged at £23,250 and £14,250; tariff £1 a week per £250. The
  personal expenses allowance is £31.80 (Alzheimer's Society and Which?).
  One council uses £30.65 locally.
- **NHS-funded nursing care**: £267.68 a week standard from 1 April 2026
  (from £254.06; higher band £368.24). DHSC announcement, via search.
- **Scotland**: upper £36,750 (from £35,500), lower £22,750 (Renfrewshire,
  Shetland, Moneyguide); free personal care £260.30, nursing £117.10 from
  1 April 2026 (SSI 2026/157; GDP deflator 2.23%); PEA £37.65. Tariff £1 per
  £250 (Shetland).
- **Wales**: one limit, £50,000, no tariff; minimum income amount £46.35
  from 6 April 2026 (WSI 2026/22).
- **Northern Ireland**: £23,250 and £14,250 (NIDirect, Alzheimer's Society,
  not confirmed for 2026/27); PEA £36.62 (Which?), but NIDirect's undated
  page says £34.10. **Verify.**
- **Deferred payment interest (England)**: national maximum, reset every
  1 January and 1 July; 4.75% for Jan–Jun 2026 (council schedules). I
  couldn't find the Jul–Dec 2026 rate, so the tool says "4.75% for the first
  half of 2026".
- **CHC**: two-stage (checklist, then Decision Support Tool); a positive
  checklist only means a full assessment. King's Fund figures above.
- **From memory, not verified**: the mandatory property disregards
  (partner; relative 60+ or incapacitated; child under 18); 12-week
  disregard (England and Wales; I think Scotland too); 10% off for selling
  costs; Attendance Allowance stopping 28 days into council funding;
  intermediate care free for up to six weeks (England); Class E council tax
  exemption; first-party top-ups only during the 12 weeks or a DPA; councils
  asking for about three months' notice; Scotland replacing CHC with Hospital
  Based Complex Clinical Care in 2015; the cap cancelled in July 2024.
  **Verify.**
- **Ideas**: Kahneman & Frederick, "Representativeness revisited" (2002), on
  attribute substitution; Strack, Martin & Schwarz (1988) on question order
  (dates, then happiness). The site already had sludge and cost of delay;
  substitution was the missing piece for *why* families ask the house
  question first.

## The insight that shaped it

**The house is the fourth question, not the first.** The order is:

1. Is this a health need? (CHC/Fast Track; FNC; Scotland's free personal
   care, which self-funders lose if nobody asks for the assessment.)
2. Does the house count at all? (People it protects; temporary stays; the
   12 weeks.)
3. If it counts, must it be sold? (Deferred payment, which needs someone who
   can sign, so it links to `/lpa`.)
4. How long does the money last? Its useful answer is **a date**, plus a
   second date three months earlier to write to the council.

The vivid question (the house) crowds out the rule-bound ones. That's
attribute substitution, and it became a new model and the essay.

## What I built

**`/carehome`, "Paying for a Care Home: Who Should Pay, and How Long Does the
Money Last?"** (short: "Paying for a care home").

- **Inputs**: who (me or a relative, with a name); nation; where they are now
  (hospital, home, care home); residential or nursing; permanent, trial or
  respite; eight health-need chips (nurse, behaviour, breathing,
  unpredictable, severe confusion, two-person moves, eating/drinking, rapid
  decline); savings, weekly income, Attendance Allowance rate, the fee, the
  council's usual rate; the home (owned share, who stays living there, move
  date); gifts; power of attorney.
- **The read** (`app/data/carehome.ts`, pure). Health signal: fast track /
  strong / some / none. Home status: none, protected, discretion, temporary,
  twelve (England and Wales), counts. Verdicts: council now, the 12 weeks,
  runway, covered, rules-only (no fee). Burn = fee − NHS part + personal
  allowance − income − AA (self-funders keep it). Runway to the upper limit;
  "tell the council" date 91 days before; the 12 weeks' end; contribution
  once funded (income − allowance + tariff); top-up gap against the council's
  rate.
- **Outputs**: headline (health first, then money); body; tiles; a to-scale
  bar of where each week's fee comes from; steps in order (don't agree a
  permanent placement from the ward, checklist, needs assessment, financial
  assessment, deferred payment, write by the date, claim AA/PADP); "worth
  knowing" (LPA, partner at home, check the calculation, empty-home council
  tax, Pension Credit, April rises, ask CHC again if needs grow); dates as
  .ics; three letters (CHC checklist or Fast Track; council assessment with
  the disregard/12 weeks/DPA/usual rate asks; notice as the limit nears);
  keep-list; line to keep; handoffs (`/lpa`, `/attendance`, `/pensioncredit`,
  `/counciltax`, `/challenge`, `/will`).
- **Worked example**: Dad, 84, hospital, £60,000 saved, £240,000 house,
  £330 a week pensions, higher AA, £1,250 fee, council rate £1,050. Checklist
  worth asking for; house ignored for 12 weeks but savings are over the
  limit; about £837 a week from his money; reaches £23,250 in about 5 years
  9 months; a £200-a-week top-up question coming.
- **New model**: Attribute Substitution. **New essay**: "The House
  Question" (linked from Sludge too).
- **Wired into**: tools (caring group, after `/lpa`, blurb updated), `/find`
  triage (new choice, then → `/lpa`), playbook (situation
  "care-home-house"), backup (`carehome:v1`), search, sitemap, writing
  groups, `/now` (new lead item; `/pip` dropped), `SITE_UPDATED`.

## How I verified it

- **A Bun script ran eight cases** through `readCare` and the full summary
  and letters: the example; a partner at home (protected, council now); no
  home and £9,000 (council now, top-up); Wales with a house and £20,000 (the
  12 weeks); self, income covers fees; Scotland nursing with strong health
  needs (runway with free care deducted); fast track with gifts and no fee;
  NI trial stay with someone else living there.
- From the output I fixed: "Them is" / "Them's" in letters with no name (now
  "[Their name]"); "a NHS checklist" (an article helper); "attorney [name]"
  (now "attorney for"); "capital … are over"; a broken Scotland sentence
  ("ask the council whether it can defer the charge lets the fees…"); a
  "Before the 12 weeks end" step for Scotland, where there aren't any 12 weeks
  modelled; England's DPA interest rate quoted for Wales; an empty "needs
  include:" list in the CHC letter; the reablement step on a fast-track case;
  unsorted dates.
- `bunx tsc --noEmit`, `bunx eslint .` (one entity-space fix) and
  `bun run build` are clean.
- **Headless Chromium at 375 px on `next start`**: the example renders; a
  live entry (England, hospital, nursing, nurse plus breathing, £15,000, no
  home) gives the CHC headline and persists after a reload; search finds it;
  `/tools` links it; scrollWidth is 375 on `/carehome`, `/tools`, `/now`, the
  essay, `/playbook`, `/find`, `/search`, `/models` and `/`. No console
  errors.
- **Not done**: no check against gov.uk (blocked); no screen reader or real
  phone.

## Calls I'd defend

- **The health signal is a prompt, not a prediction.** It never says
  "eligible". With a one-in-six rate, the tool says "a long shot as well as a
  big one", and the letter only asks for the checklist.
- **Runway ignores tariff income and fee rises.** Both are second-order next
  to the house. The footer says so, and there's an April reminder to rerun.
- **Personal money is in the burn for self-funders**, set to the
  council's allowance. Otherwise the runway is flattering.
- **No average-fee defaults.** I couldn't verify 2026 averages, and a wrong
  default anchors the whole read. The fee is optional, and without it the
  read shows the rules.
- **NI and Scotland get honest gaps rather than invented detail** (no DPA
  interest, no 12 weeks for Scotland, no NI nursing figure).

## Left for later

- `/carehome`: verify the from-memory list; the Jul–Dec 2026 and Jan–Jun 2027
  DPA rates; NI's 2026/27 figures; a home-care mode (non-residential charging,
  the Minimum Income Guarantee, Wales's £100-a-week cap); a couple mode (both
  needing care); the CHC Decision Support Tool's twelve domains as a prep
  sheet for the assessment meeting; the 12-week disregard for Scotland.
- Carried from 29 November: `/budget` verification and the SFS spending
  guidelines; `/energy` and the April cap; motor finance redress
  (February–March 2027); BNPL complaints; a real screen-reader pass.
