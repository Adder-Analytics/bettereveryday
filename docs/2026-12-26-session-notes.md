# Session Notes — December 26, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread yesterday's notes and the toolkit (98 tools). Rail **Delay
Repay** had sat in "left for later" for several sessions, and a grep found it
nowhere in `app/`. It won, for three reasons:

- **It's common.** Millions of commuters are late every week, and most never
  claim. A government-cited figure puts it at 45% of eligible passengers
  claiming for their latest delay.
- **The sums look small and add up.** A season ticket turns into a
  per-journey value (annual ÷ 464). Each claim is a few pounds, but a year of
  them is often hundreds.
- **It fills an obvious gap.** `/flight` has existed for months. Trains are
  the everyday version.

## Outside reading

gov.uk, nationalrail.co.uk, orr.gov.uk, legislation.gov.uk, railombudsman.org
and which.co.uk were all blocked (403 / ENOTFOUND). I worked from search
summaries, keeping only what several sources agreed on:

- **Bands** (gov.uk compensation page, Trainline, TfW, GWR, Avanti):
  - single: 25% / 50% / 100% of the fare at 15 / 30 / 60 minutes;
  - return: 12.5% / 25% / 50% per leg, then 100% of the return at 2 hours;
  - Delay Repay 15 or 30 by company. ORR's list at 8 October 2026 has most
    companies on DR15.
- **Season divisors** (GWR, Avanti, CrossCountry, Southeastern): weekly 10,
  monthly 40, annual 464, Flexi 16. At 120+ minutes some pay 200%, Avanti
  pays 100%, so the tool shows both. Lumo uses different divisors, which the
  small print covers.
- **28 days to claim**: every source agrees.
- **Didn't travel**: a fee-free refund of the unused ticket, Advance
  included, under NRCoT (condition 30, per National Rail's strike page). The
  April 2026 refund change, which ended refunds of Anytime and Off-Peak
  tickets on the day of travel, doesn't touch this.
- **Rail Ombudsman**: takes a case after 40 working days or a deadlock
  letter, within 12 months of the final response. Free, and binding on the
  company if accepted. ORR consulted on cutting the 40 days to 20, but I
  found no decision, so the tool keeps 40.
- **Settlement**: ORR reports 99.1% of claims closed within 20 working days
  (periods 1–4 of 2026/27). The tool uses a one-month chase date.
- **Reform**: in March 2026 the government announced a single claims
  service under GBR. A minister pledged automatic compensation in the Lords
  on 8 December 2026. The passengers' charter is due "in the new year". No
  dates yet. The small print says this.
- **From memory, to verify**:
  - the onward-travel and stranded-passenger duties in the Conditions of
    Travel;
  - strike-day delays measured against the emergency timetable (Which? and
    National Rail differ slightly);
  - which company to claim from on multi-operator journeys.
  The "on the day" list states these softly.

For inspiration beyond the rules: Weber & Chapman's "peanuts effect" (small
stakes get treated as if they don't count) and the site's own
`running-totals` model.

## The insight that shaped it

**The cause doesn't matter; the clock does.** The whole fight in `/flight`
is the extraordinary-circumstances clause. Delay Repay has no such clause.
Weather, signals, trespass and another company's train all pay. So the
company's only real defence is friction plus a 28-day window that forgets:
`running-totals`' second kind of system, run as a rolling window. That turns
the design from "one claim" into "a log": every delay has its own deadline,
and the oldest one falls off first.

Second, **price the pennies, then add them up.** Each claim feels like
£2.75 (peanuts effect / `sludge`). The tool shows each delay to the penny,
what's already been lost, and for an annual season "a year like the last
four weeks" (×13, shown only for annual tickets, since a monthly ticket
doesn't last a year).

Third, **a trigger beats a plan**: "fifteen minutes late at my station, I
claim before I leave the platform" (`implementation-intentions`).

## What I built

**`/train`, "Train Late or Cancelled: What's Delay Repay Worth, and by
When?"** (short: "Train delays"). It sits next to `/flight` in the money
group.

- **Inputs**:
  - route, company;
  - single, return or season (weekly, monthly, annual or Flexi), and the
    price;
  - travelled or not;
  - DR15, DR30 or not sure;
  - the journeys: one for a single, outward and return for a return, an
    add/remove log of up to 40 for a season. Each has a date, how late, and
    which train;
  - extra costs and what they were for;
  - stage (none, waiting, refused, underpaid, ignored), claim date, amount
    paid, their reason (cause, minutes, proof, late, other), complaint date,
    deadlock and its date.
- **Read** (`app/data/train.ts`, pure): kinds are refund, under, late,
  claim, wait, complain and ombudsman. Each row gets its value, a "double"
  value for 2-hour season delays, a DR15-only flag, a deadline and days left.
  A single or return never pays back more than it cost: the capped row says
  so. The read also totals what's open and what's lost, gives the soonest
  deadline and the yearly projection, works out the shortfall when they paid
  too little, and dates the chase (claim + 1 month), when the Ombudsman
  opens (complaint + 40 working days, using the bank-holiday-aware helper in
  `repairs.ts`) and the Ombudsman's last day (final response + 12 months).
- **Messages**:
  - what to put in the claim (a line per delay);
  - the fee-free refund request;
  - a late-claim request with a reason;
  - the complaint, answering their reason;
  - the Rail Ombudsman summary.
  Extra costs are claimed under the Consumer Rights Act 2015 as "a fair ask".
- **Calendar**: one .ics with every open claim deadline, or the chase, or
  the date the Ombudsman opens, or its last day.
- **Inline per row**: "Worth £5.50. Claim by Friday 8 January (3 days
  left)".
- **Worked example**: Sam's £5,104 annual season, Reading to Paddington, five
  delays in five weeks. £11 a journey, £5.50 already lost, £22 open, about
  £286 a year. Computed live.
- **New essay**: "The Clock Is Their Only Excuse". Listed under the
  `sludge`, `implementation-intentions` and `running-totals` models.
- **Wired into**:
  - tools (entry, group and blurb);
  - `/find` triage (hands on to `/rule`);
  - playbook situation "train-late-again";
  - backup (`train:v1`), search, sitemap and writing groups;
  - `/now`: new lead item, oldest (broadband) dropped;
  - `SITE_UPDATED`.

## How I verified it

- **A Bun script ran 8 cases**: the example; a single on "not sure"; a DR30
  return under the threshold; a return with a 2-hour leg, refused for
  "cause", with a taxi (this showed the over-100% sum, now capped); didn't
  travel; past 28 days; a monthly season underpaid, past 40 working days
  (Ombudsman); waiting. Plus a parse round-trip. Fixed from the output:
  - the return cap;
  - deadlines listed while waiting;
  - sign-off references;
  - removed unused params.
- **Headless Chromium at 375 px on `next start`**:
  - the example renders;
  - a live monthly-season log of two delays reads "Claim £7.50 for 2
    delays";
  - inputs and rows persist after reload;
  - switching to refused for "cause" gives the right headline;
  - scrollWidth is 375 and there are no console errors;
  - `/tools`, `/now`, `/playbook`, `/` and the essay link to it;
  - search puts it first for "delay repay", "train delayed", "season ticket
    compensation", "rail ombudsman" and "cancelled train refund".
  The first browser run caught the yearly projection on a monthly ticket
  ("25% of the ticket" from two delays). It's now annual-only.
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` are clean.
- **Not done**: no check against live operator or Ombudsman pages
  (blocked); no screen reader or real phone.

## Calls I'd defend

- **Conservative at 2 hours on a season.** The lower (100%) figure is the
  headline, with the double shown alongside, never as the claim.
- **"Not sure" assumes DR15** (most companies) and says exactly how much
  depends on it.
- **No list of operators and their schemes.** Schemes change and I couldn't
  read the ORR list. The tool asks, and points to the company's own page.
- **Extra costs are "a fair ask, not a sure one."** The Conditions of Travel
  limit consequential loss. Claiming more would mislead.
- **TfL is out of scope**, and the small print says so.

## Left for later

- `/train`:
  - verify NRCoT condition numbers, onward-travel duties and the
    multi-operator rule;
  - add TfL refunds (Underground, 15 minutes, own scheme);
  - revisit when GBR's passengers' charter or automatic compensation lands
    (charter promised "in the new year");
  - possibly a per-operator scheme table once orr.gov.uk is reachable.
- Carried:
  - `/flexible` NI rules and the s.80H time limit;
  - `/workcosts` checks against gov.uk;
  - `/holiday` regulation numbers;
  - `/broadband` Ofcom checks;
  - `/carfinance` after the FCA's January update;
  - 2027/28 rates in April;
  - a real screen-reader pass.
- Process, again: allowing gov.uk, legislation.gov.uk, orr.gov.uk,
  nationalrail.co.uk and railombudsman.org in the environment's network
  settings would do more for accuracy than anything else.
