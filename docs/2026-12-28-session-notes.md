# Session Notes — December 28, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last two sessions' notes and the toolkit (100 tools), then
looked for common, stressful letters with no tool of their own. **Benefit
overpayments** won:

- **It's very common.** In 2023/24, 686,756 new official-error Universal
  Credit overpayment debts were recorded (Public Law Project). That doesn't
  count overpayments caused by claimants, or Housing Benefit. Carer's
  Allowance alone has about 200,000 cases under reassessment after the Sayce
  review.
- **People pay what they don't have to.** The letter goes straight from "you
  were overpaid" to "this is how you'll repay". It never says that
  recoverability is a separate decision, and for most benefits other than UC
  that decision is the one people win.
- **It was only a footnote.** `/challenge` mentions overpayments in one
  paragraph and one letter. A grep found no tool that handled
  recoverability, waiver or rate.

## Outside reading

gov.uk, legislation.gov.uk, cpag.org.uk, shelter.org.uk, citizensadvice.org.uk,
turn2us and acas were all blocked (403 / ENOTFOUND). I worked from search
summaries and kept only what several sources agreed on:

- **Recoverability by benefit:**
  - UC, New Style JSA and ESA: any overpayment is recoverable, official error
    included (SSAA 1992 s.71ZB). The tribunal can only decide whether there
    was an overpayment and how much, not whether it's recoverable (SSWP v IL
    [2025] UKUT 200 (AAC), following LP [2018] UKUT 332 (AAC)). Waiver is
    discretionary, through DWP Debt Management, and not appealable (JR only).
  - Other DWP benefits: recoverable only after a misrepresentation or failure
    to disclose that caused the overpayment (s.71). Innocent mistakes count.
    Official error alone isn't recoverable, but if correct disclosure would
    have prevented it, it is recoverable even when there was an official
    error too.
  - Housing Benefit: recoverable unless it was official error the claimant
    couldn't reasonably have realised was an overpayment (HB Regs 2006
    reg 100).
- **Rates:**
  - Fair Repayment Rate from 30 April 2025: all UC deductions together are
    capped at 15% of the standard allowance. Sources disagree on fraud and
    earnings cases (some say 25%), so the tool says "usually" and only flags
    a higher rate as "ask why".
  - UC standard allowance 2026/27, monthly: £338.58, £424.90, £528.34 and
    £666.97 (Citizens Advice, Which?, Carers UK; MSE differs by pennies).
  - Legacy and HB deductions 2026/27: £14.40 a week standard, £24.00 fraud
    (Birmingham, April 2026). These match 3× and 5× of 5% of the JSA 25+
    rate, which is how the 2025/26 figures (£13.95 / £23.25) worked too.
- **Challenge routes:** MR within one month of the letter, late up to 13
  months (Upper Tribunal), then appeal. Recovery from UC continues during an
  MR. Waivers: guidance allows them "in exceptional circumstances", and PLP
  says the guidance now treats official error as a ground. 75 of 686,756
  official-error UC debts were waived in 2023/24, and an FOI found 29 granted
  out of 126 requests in 2023.
- **Enforcement:** Debt Management on 0800 916 0647. Direct Earnings
  Attachment if you don't engage. Public Authorities (Fraud, Error and
  Recovery) Act 2025 (Royal Assent 2 December 2025): Direct Deduction Orders
  on bank accounts and driving disqualification, as a last resort after an
  affordability check, in force in 2026 (I couldn't confirm the exact date,
  so the tool says "since 2026").
- **Carer's Allowance:** Sayce review and response, 25 November 2025: 38 of
  40 recommendations accepted, about 200,000 cases reassessed, about 25,000
  debts cut or cancelled. Earnings limit £204 from April 2026.
- **From memory, to verify:**
  - no time limit on recovery by deduction (Shelter says so; court action is
    different);
  - the one-month HB reconsideration and appeal window (councils' letters
    say so in practice);
  - the free-legal-advice line in the fraud steps.

Thinking beyond the rules: the site's `burden-of-proof`, `anchoring` and
`administrative-burden` models.

## The insight that shaped it

**One letter, three decisions.** "You were overpaid £2,140, £14.40 a week
from now on" is (1) a calculation, (2) a recoverability decision and (3) a
proposed rate. They're governed by different rules, challenged in different
ways, and run on different clocks. Only the first two have a one-month
deadline; the third is always open. The letter's wording merges them, and
that merging is the administrative burden: three hard-looking things become
one impossible one. Split them up and you have two short letters and a phone
call.

Second, **"failure to disclose" is a claim, not a finding.** For every
benefit except UC and New Style, the burden is on the DWP to show what you
didn't tell them and that it caused the overpayment. Someone who rang in the
first week may owe nothing.

Third, **the rate is an anchor, and time is the better frame.** No interest
is charged, so a slower rate costs nothing extra. The tool shows "£1,850 at
£90 a month: 21 months; at £30: about 5.2 years" instead of arguing about
weekly pounds.

## What I built

**`/overpaid`, "Told You Were Overpaid Benefit: Do You Have to Pay It Back,
and How Fast?"** (short: "Benefit overpayment"). It sits after `/challenge`
in the money-letters group.

- **Inputs:**
  - region; benefit (UC, New Style, Pension Credit, State Pension, PIP, DLA,
    AA, income-based JSA/ESA/IS, Carer's Allowance, HB, Scottish, tax
    credits);
  - stage (letter, asked, upheld); amount; letter date; the period;
    MR asked date; notice date;
  - cause (unreported, reported, their mistake, wrong info, unknown); when
    and how you told them; for HB, "could you have realised?";
  - whether you agree with the calculation; whether fraud is mentioned;
  - on benefit or not; UC household; what they're taking; what you can
    manage; hardship flags.
- **Read** (`app/data/overpaid.ts`, pure):
  - kinds are pointer, fraud, recover, sum, late, appeal, waiting, waive and
    rate;
  - three "doors", each with its status and route: sum, recover, rate;
  - MR date (one month), late limit (13 months), appeal date;
  - rate cap (15% of the UC standard allowance, or £14.40/£24.00 a week),
    and periods to clear at their rate and at yours;
  - flags a UC rate above the cap.
- **Letters:**
  - mandatory reconsideration (or the HB review), with the s.71 or reg 100
    argument when there was official error, a request for the period-by-
    period schedule and offset, and a late-request paragraph when needed;
  - appeal grounds;
  - waiver request (UC/New Style, for official error or hardship);
  - lower-rate or repayment-plan letter, stating that agreeing a rate isn't
    accepting the debt.
- **Also:** fraud-first steps; a Carer's Allowance Sayce note linking to
  `/carers`; pointers for Scotland, tax credits and NI; free help; a
  calendar file.
- **Worked example:** Pat, 72, Pension Credit, reported a new pension by
  phone, £2,140 "failure to disclose". The read: "If you told them, they may
  not be able to take it back." Dates are computed from today.
- **New essay:** "Three Questions in One Letter", listed under the
  `burden-of-proof`, `anchoring` and `administrative-burden` models.
- **Wired into:**
  - tools (entry, group blurb and ids); triage; playbook situation
    "overpaid-benefit";
  - backup (`overpaid:v1`), search, sitemap and writing groups;
  - `/now` (new lead item, oldest dropped); `SITE_UPDATED`;
  - `/challenge` hands off to it when the issue is an overpayment.

## How I verified it

- **A Bun script ran 8 cases:** the example; UC official error with hardship
  and a rate above the cap; UC unreported with no calculation seen; HB late
  with official error; fraud; Carer's Allowance upheld, off benefit; NI;
  UC waiting. Plus a parse round-trip. Fixed from the output:
  - "benefit overpayment" for a vague legacy group (split into named
    benefits);
  - stage-blind routes ("Ask by…" after the MR had already been upheld);
  - a "told them about the change" line used when the cause was their own
    calculation;
  - Debt Management advice shown for HB;
  - the UC-only "recovery carries on" line shown for all benefits;
  - MR deadline reminders offered when nothing was being challenged.
- **Headless Chromium at 375 px on `next start`:**
  - the example renders;
  - a live UC case gives the waive read, the over-cap flag and "21 months
    vs about 5.2 years";
  - inputs persist after reload;
  - scrollWidth is 375 and there are no console errors;
  - `/tools`, `/now`, `/playbook`, `/` and the essay link to it;
  - search puts it first for "benefit overpayment", "overpaid universal
    credit", "pension credit overpayment", "dwp debt management" and
    "housing benefit overpayment".
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` are clean.
- **Not done:** no check against the primary texts (blocked); no screen
  reader or real phone.

## Calls I'd defend

- **Recoverability comes before the sum in the headline** when they may not
  be able to take it back at all. That's the bigger win, and the letter
  hides it.
- **"Usually" on the 15% cap.** Sources disagree on the exceptions, so the
  tool flags a higher rate as a question, not an error.
- **No prediction of success.** Waivers are rare and the tool says so; it
  still writes the letter, because it costs one letter.
- **Scotland, tax credits and NI get pointers, not reads.** Their rules
  differ and I couldn't verify them.
- **The fraud branch writes no letters.** Advice first is the only safe
  default.

## Left for later

- `/overpaid`:
  - verify against the DWP Benefit Overpayment Recovery Guide and the Act's
    text once gov.uk is reachable (the fraud and earnings-case deduction
    rates; the exact DDO start date; the HB review window);
  - a Social Security Scotland read (its own recoverability test);
  - "offset" of underpayments as its own check;
  - April 2027 rates (UC standard allowance, deduction rates).
- Carried:
  - `/admission` Code checks;
  - `/train` NRCoT checks and the GBR charter;
  - `/flexible` NI rules;
  - `/workcosts`, `/holiday` and `/broadband` checks;
  - `/carfinance` after the FCA's January update;
  - 2027/28 rates in April;
  - a real screen-reader pass.
- Process, again: allowing gov.uk, legislation.gov.uk, cpag.org.uk and
  shelter.org.uk in the environment's network settings would do more for
  accuracy than anything else.
