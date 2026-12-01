# Session Notes — December 1, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last few days of notes and the toolkit index (about 72
tools), then grepped for gaps. "Universal Credit" appeared in 34 files, but
always as a side note (Carer's Allowance comes off it, a baby should be
reported in the journal, and so on). **No tool is about UC itself.** I didn't
want a generic "how much UC would I get" calculator; entitledto and Turn2us
already do that well. I wanted the UC problem those calculators don't help
with. The one that kept coming up in the reading was **pay that doesn't fit
the monthly assessment period**:

- **It's built in, and very common.** Four-weekly pay puts 13 paydays into 12
  periods, so one period a year has two. Weekly pay has four five-payday
  periods a year, fortnightly two three-payday periods. The payment for that
  period drops by hundreds, sometimes to nothing, with no warning.
- **The hurt is timing.** The drop arrives about a week after the period
  ends, once the extra pay has gone on bills.
- **Nobody tells people the part that matters most.** Between the work
  allowance and zero the award is a straight line (55p per £1), so **over a
  year the doubled month usually costs nothing.** Same pay spread evenly gives
  the same UC to the pound. It's pay arriving early, not a cut.
- **It's timely.** December paydays move for Christmas and the bank holidays
  (25 and 28 December 2026 are bank holidays), which can put two monthly
  salaries in one period.

## Outside reading

gov.uk was DNS-blocked again (WebFetch: ENOTFOUND), so I worked from search
results:

- **2026/27 UC rates** (Citizens Advice, CPAG, Working Families, Which?, via
  search): standard allowance £338.58 / £424.90 single, £528.34 / £666.97
  couple; child element £303.94 (first child born before 6 April 2017
  £351.88); LCWRA £217.26 for new assessments from 6 April 2026, £429.80 for
  existing; carer element £209.34; childcare 85% up to £1,071.09 / £1,836.16;
  work allowance £427 with housing, £710 without (one source said £673, CPAG
  and the rest say £710). The couple 25+ figure (£666.97) came from a garbled
  table and a secondary site. **Verify.**
- **Two-child limit**: removed from 6 April 2026 (Universal Credit (Removal of
  Two Child Limit) Act 2026, Royal Assent 18 March 2026). The benefit cap
  stays: £22,020 / £14,753 a year outside London, £25,323 / £16,967 in London;
  the earnings exemption is £881.23 a month from April 2026 (Shelter).
- **Surplus earnings**: the £2,500 threshold extended to 31 March 2027 (DWP
  determination laid January 2026; LITRG and Turn2us agree).
- **Double monthly pay**: R (Johnson) v SSWP [2020] EWCA Civ 778; regulation
  61 amended from 16 November 2020 so a moved monthly salary can be counted
  in the period it would normally have fallen in (CPAG Welfare Rights
  Bulletin). Four-weekly and weekly pay were left alone. A Parliament
  deposited paper confirms those claimants "will always have occasions where
  more than one set of earnings" falls in one period.
- **Nil awards**: DWP guidance (deposited papers) says claims with nil awards
  from earnings close after six consecutive nil periods; other guidance says
  they close at the end of the nil period. Practice varies, so the tool says
  "can close" and tells people to reclaim at once (within six months they
  keep their dates).
- **Background**: Citizens Advice, *A better fit* (on income stability for
  employees with non-monthly pay); a University of Bath report, *Coping and
  hoping*, on navigating monthly assessment. I only saw abstracts and
  excerpts.
- **From memory, not verified**: transitional protection after a short
  nil-award spell (the tool only says "ask before"); the NHS low-income
  thresholds for free prescriptions on UC (the tool gives no figure and points
  to the NHSBSA); the benefit cap's nine-month grace period; the UC payment
  date being seven days after the period ends (moved earlier for weekends and
  bank holidays). **Verify.**
- **Ideas**: aliasing (sampling theory; the wagon-wheel effect). Thaler's
  mental accounting (already a model here). The site already had
  `effective-marginal-tax-rate` and `bracket-smoothing` (the annual-window
  cousin of this problem). Aliasing, two calendars out of step, was the
  missing piece for *why* a steady wage looks like a spike.

## The insight that shaped it

**The drop is aliasing, not a cut: look at the year, then move the money to
where it belongs.** I worked through the arithmetic before writing any UI and
found that the obvious framing ("the doubled month costs you money") is
usually wrong:

- In the linear zone, the year comes out identical (the example: £11,857
  either way).
- At the **work allowance bend**, lumpiness *costs* money: months with less
  pay than the allowance waste some of it. (Fortnightly £180: about £124 a
  year.)
- At the **nil bend**, lumpiness can actually *gain* money, because the award
  can't go below zero. That's what the surplus earnings rule partly claws
  back.

So the tool computes the year both ways and reports the sign honestly, rather
than assuming a loss. The practical answer for most people is a pot: move the
drop aside the day the extra payday lands.

## What I built

**`/uc`, "Universal Credit and Your Pay: Which Months Drop, and Is the Extra
Shift Worth It?"** (short: "UC and your pay").

- **Inputs**: single or couple; the maximum from a statement (with housing
  and work-allowance yes/no) *or* built from rates (age, children, eldest
  pre-2017, LCWRA new or protected, carer, housing, childcare); the
  assessment period start day; pay for you and a partner (weekly,
  fortnightly, four-weekly, monthly on a date, last working day), take-home
  per payday and a payday date; other income; savings; optional extra hours,
  rate and taxpayer.
- **The read** (`app/data/uc.ts`, pure): twelve assessment periods from the
  current one; paydays placed in each (monthly pay moved earlier by weekends
  and England and Wales bank holidays 2026–28; where that doubles a period,
  counted in its normal period per regulation 61); award = max − 55% of
  earnings over the work allowance − other income − savings tariff, floored
  at nil; surplus earnings over £2,500 carried forward; median award as "a
  usual month"; the year as paid vs the same pay spread evenly; wasted work
  allowance; nil point; set-aside amounts from the last payday in each low
  period; extra hours after 28% tax/NI (if a taxpayer), unused work allowance
  and the taper.
- **Outputs**: headline, body, tiles (usual / lowest / over the year), a
  to-scale bar per period (pay in it plus UC for it), "what to put aside",
  the extra-hours breakdown, worth knowing (check RTI earnings against
  payslips; the work allowance and nil point; surplus earnings; transitional
  element; NHS help; benefit cap; moved monthly pay; you can't change AP
  dates; April rerun), dates as .ics, journal messages (wrong earnings with
  an MR fallback; two salaries in one period citing regulation 61; before a
  nil month), keep-list, line to keep, handoffs (`/challenge`, `/budget`,
  `/taxcode`, `/carers`, `/childcare`).
- **Worked example**: single parent, one child, £650 housing, four-weekly
  £1,050, AP from the 14th, offered four hours at £12.71. £1,036 usual, £459
  in the doubled month, £11,857 over the year either way, put aside £578; the
  four hours keep about £71 a month (£4.12 an hour). Dates are relative to
  today, so the example always shows a doubled month ahead.
- **New model**: Aliasing (Systems). **New essay**: "The Month With Two
  Paydays".
- **Wired into**: tools (work group, after `/taxcode`, blurb updated),
  `/find` triage (new choice, then `/budget`), playbook (situation
  "uc-two-paydays" in the "It's other people" group, after the tax code), backup (`uc:v1`), search,
  sitemap, writing groups, `/now` (new lead item; `/will` dropped),
  `SITE_UPDATED`.

## How I verified it

- **A Bun script ran six cases** through `readUc` and the summary, reminders
  and messages: the example; a weekly couple with two children (four
  five-payday months, year identical); monthly on the 25th from a statement
  (four moved paydays, December included, reallocated, so no doubled months,
  and the journal message offered); four-weekly over the nil point with
  savings (a "too high" verdict); savings over £16,000; low fortnightly pay
  (the year costs £124 from wasted work allowance).
- From the output I fixed: an all-nil case that said "Your pay fits… about
  £0 a month" (now its own verdict with the nil point); digits in prose ("4
  months", "5 paydays"); a leftover no-op wrapper in the period lookup. I
  also added the nil point to the work-allowance line.
- `bunx tsc --noEmit`, `bunx eslint .` (one entity-space fix) and
  `bun run build` are clean. The build caught a situation missing from the
  playbook groups.
- **Headless Chromium at 375 px on `next start`**: the example renders; a
  live statement entry (weekly £300, AP from the 3rd) gives "Four months…
  £610 on 8 January 2027, against a usual £775" and persists after a reload;
  search finds it; `/tools`, `/now`, `/models`, `/playbook`, the essay and
  `/` link it; scrollWidth is 375 on all of them. No console errors.
- **Not done**: no check against gov.uk (blocked); no screen reader or real
  phone; Scottish and Northern Irish bank holidays not modelled.

## Calls I'd defend

- **Not a full UC calculator.** Statement mode is the primary path because
  the statement already has rent restrictions, non-dependant deductions and
  the disabled child addition, which I couldn't verify for 2026/27. Build
  mode leaves those out and says so.
- **Report the year's difference with its sign.** I nearly wrote "the
  doubled month costs you £X". It usually doesn't, and in some cases
  lumpiness pays slightly more. Telling people a loss they haven't had would
  send them into a pointless dispute; telling them it's timing gets them to
  the pot.
- **Monthly moved pay is modelled as the DWP should count it**, with a
  dated "check the statement" reminder and a message citing regulation 61,
  rather than as the worst case.
- **No figures where I couldn't verify** (NHS thresholds, transitional
  protection rules). The tool says "ask" and names who to ask.
- **Benefit cap not applied.** It's flagged when a period's pay is under
  £881.23 and no exemption was entered; applying it properly needs the other
  benefits in the household.

## Left for later

- `/uc`: verify the couple 25+ rate, the £710 work allowance and the payment
  date rule; Scottish (St Andrew's Day, 2 January) and NI bank holidays; the
  disabled child addition rates; self-employment and the minimum income
  floor; a "pay varies" mode (overtime months, a Christmas bonus) using a
  per-payday override; applying the benefit cap; Scottish choices (twice-
  monthly payments, landlord direct); 2027/28 rates in April.
- Carried: `/carehome` verification list and a home-care mode; `/budget` and
  the SFS spending guidelines; `/energy` and the April cap; motor finance
  redress; BNPL complaints; a real screen-reader pass.
