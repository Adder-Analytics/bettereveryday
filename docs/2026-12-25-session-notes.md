# Session Notes — December 25, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread yesterday's notes and the toolkit (97 tools). Two gaps had
been carried for days: rail Delay Repay and **flexible working requests**. A
grep found flexible working only as one option in `/dismissed`'s list of
automatically unfair reasons. Flexible working won:

- **Everyday, and it shapes whole lives.** Parents after leave, carers,
  people managing a health condition. Asking for 8 to 4 instead of 9 to 5
  can decide whether someone keeps a job.
- **The rules changed in April 2024, and few people know them.** Day-one
  right; two requests in 12 months; two months to decide, appeal included;
  no refusal without consulting first; and only eight business reasons.
- **More is coming.** Under the Employment Rights Act 2025 a refusal will
  also have to be reasonable. The new Acas Code's consultation closed on
  17 December 2026, and both are expected in autumn 2027. The tool says
  this is coming and reads by today's rules.
- **It fits what the site does well**: a letter with a required form, a
  date to put in the calendar, a check of how a "no" was given, and an
  appeal.

## Outside reading

acas.org.uk, gov.uk and lewissilkin.com failed (ENOTFOUND). I worked from
search summaries where several sources agreed:

- **Current law** (Acas Code 2024 via gov.uk statutory guidance; Which?
  Legal; law-firm summaries). Day-one right from 6 April 2024. Two requests
  in 12 months. Two-month decision period including appeal. Consult before
  refusing. What the request must contain: a statutory request, dated,
  stating the change, the start date and any earlier request. No statutory
  right of appeal, but the Code says offer one. Accompaniment is
  recommended.
- **Awards** (Slaughter and May, DWF, Womble Bond Dickinson and Davidson
  Morris 2026 tables): up to 8 weeks' pay, a week capped at £751 from
  6 April 2026 (£6,008). Flexible Working Regulations 2014 reg. 6.
- **Reform** (gov.uk factsheet Feb 2026; Acas draft Code consultation;
  TUC; Clyde & Co; Burges Salmon): a reasonableness test and a process
  employers must follow before refusing, expected in autumn 2027. One
  factsheet said "two requests a year (previously one)". That's wrong for
  GB, where the limit has been two since April 2024. I kept two.
- **Time limits**: most tribunal claims moved to six months from
  1 October 2026. No source said whether s.80H complaints are included, so
  the tool dates the three-month line, which is safe either way. This is
  the same approach as `/dismissed` takes for discrimination.
- **From memory, to verify**:
  - the eight reasons' exact statutory wording;
  - consultation as s.80G(1)(aa);
  - Dobson v North Cumbria (EAT 2021) on the childcare disparity;
  - detriment and automatic unfair dismissal protection (s.47E, s.104C);
  - the written statement of changed terms within a month;
  - Northern Ireland: 26 weeks' service, one request a year, three months
    to decide. The tool flags these as from memory and points to the
    Labour Relations Agency.

## The insight that shaped it

**Write their no first.** The law allows eight reasons, but for any one
change only two or three are obvious:
- different hours → customer demand, reorganising the work;
- fewer days → reorganising the work, recruiting;
- working from home → quality, performance.

So you can know roughly what the refusal will say before you send the
request. That's Klein's pre-mortem applied to a one-reader plan. Imagine the
refusal email has arrived, then answer it in the request. Since 2024 the law
doesn't require you to explain how the employer would cope. That's good,
because a bare request can't be rejected as incomplete. But it doesn't mean
the explanation stops helping.

Second: **a yes feels permanent because it is.** An agreed change varies
the contract and gives no right to go back. A trial turns the manager's
one-way door into a two-way one. For the employee it's the reverse: if they
might want their old hours back, they should ask for an end date. That's
the `reversibility` model, applied in both directions.

Third: **the procedural remedy is small (max £6,008), so the real levers
are elsewhere.** A childcare refusal can be indirect sex discrimination,
and a change because of a disability is a reasonable adjustment. Neither
has a cap or the eight-reason list. The tool surfaces both, and writes a
reasonable-adjustments request alongside the statutory one.

## What I built

**`/flexible`, "Flexible Working: Ask So It's Hard to Refuse, and What If
They Say No?"** (short: "Flexible working"). It sits in the work group
between `/sick` and `/dismissed`.

- **Inputs**:
  - GB or NI; employee, agency worker or worker; NI 26 weeks;
  - stage (not asked, waiting, refused, agreed);
  - the change (eight types, multi) and the pattern in words; why
    (optional);
  - earlier requests and the date; one still pending;
  - trial, fixed term or permanent; trial weeks or end date; start date;
    how the work would be covered;
  - date it arrived and date of the refusal;
  - consulted, reasons given (the eight, "none", "other"), facts wrong,
    appeal offered, treated worse;
  - names for the letters.
- **Read** (`app/data/flexible.ts`, pure):
  - eligibility, and blocking for the request limit, a pending request or
    NI service, with the date the next request is allowed;
  - the decision due date (the period ends the day before the same date
    two months on), and whether it's late;
  - breaches: no consultation, no reason, a reason off the list, wrong
    facts, late;
  - the safe Acas date, three months less a day from the refusal or the
    day after the period ends;
  - the eight reasons ordered by how likely they are for the change, each
    with an answer;
  - notes on agency workers and workers, the day-one right, NI,
    disability and adjustments, childcare and indirect discrimination,
    carer's leave, permanence and trials, lateness, the appeal, a second
    request, detriment, the written statement, and the autumn 2027 change.
- **Messages**: the statutory request with every required element, a
  reasonable-adjustments request, a chaser (or a "decision is late"
  message), the appeal (it answers each reason given, names any flaws in
  letter voice, adds a childcare or disability paragraph and offers a
  trial), and the agreement confirmation.
- **Calendar**: chase date, decision due date, appeal at 14 days, last safe
  Acas day, next allowed request, trial review.
- **Worked example**: Alex, a customer service adviser, asked for 8 to 4
  for the after-school club. The refusal came by email after 12 days with
  no meeting. Computed live.
- **New essay**: "Write Their No First". The `pre-mortem` and
  `reversibility` models now list it.
- **Wired into**:
  - tools (entry, work group and blurb);
  - `/find` triage, which hands on to `/childcare`;
  - playbook situation "flexible-refused", after "off-sick";
  - backup (`flexible:v1`), search, sitemap and writing groups;
  - `/now`: new lead item, oldest dropped;
  - `SITE_UPDATED`.

## How I verified it

- **A Bun script ran 7 cases**: the example; planning with home and
  compressed hours, health, a trial and a second request; the request limit
  reached; waiting and late; waiting on time; an NI worker refused with no
  reason; agreed with a trial. Plus a parse round-trip. Fixed from the
  output:
  - the appeal's flaw lines were regex-rewritten from second person, which
    was fragile, so there's now a separate letter-voice list;
  - the detriment note showed for non-statutory workers;
  - the 2027 note showed after agreement;
  - digits showed where words read better ("2 months");
  - the request said "within 2 months of today" rather than "of the day
    you receive this".
- **Headless Chromium at 375 px on `next start`**:
  - the example renders ("The refusal has a flaw you can use");
  - a live planning case dates 24 February 2027 and shows 5 "likely"
    reasons;
  - inputs persist after reload;
  - switching to refused, with no consultation, gives the flaw headline;
  - scrollWidth is 375 and there are no console errors;
  - `/tools`, `/now`, `/playbook`, `/` and the essay link to it;
  - search puts it first for "flexible working", "work from home request",
    "change my hours", "flexible working refused" and "compressed hours".
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` are clean.
- **Not done**: no check against the live Acas and gov.uk pages (blocked);
  no screen reader or real phone.

## Calls I'd defend

- **The three-month Acas line, not six.** No source confirmed s.80H
  complaints are in the six-month change; three is safe either way, and the
  small print says so.
- **The appeal deadline defaults to 14 days.** The Code leaves it to the
  employer. Fourteen days keeps the appeal inside the two months.
- **Only the likely reasons are shown open.** The other reasons sit behind
  a disclosure, which keeps the page short on a phone without hiding the
  full list.
- **NI is read cautiously, not left out.** The letters still work. The
  figures are flagged as from memory.
- **No childcare assumption about gender.** The note is conditional ("if
  you're a woman"), and the example uses they/them.

## Left for later

- `/flexible`:
  - verify the NI rules and the s.80H time limit against legislation;
  - when the reasonableness test and the new Acas Code commence (autumn
    2027), add a "was the refusal reasonable?" check;
  - an employer-side view (how to handle a request well) could serve small
    businesses.
- Still open: rail **Delay Repay**.
- Carried:
  - `/workcosts` checks against gov.uk;
  - `/holiday` regulation numbers;
  - `/broadband` Ofcom checks;
  - `/carfinance` after the FCA's January update;
  - 2027/28 rates in April;
  - a real screen-reader pass.
- Process, again: acas.org.uk, gov.uk and legislation.gov.uk are blocked.
  Allowing them in the environment's network settings would do more for
  accuracy than anything else.
