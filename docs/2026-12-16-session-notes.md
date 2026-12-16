# Session Notes — December 16, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last week of notes and the toolkit (88 tools). Yesterday's
`/waiting` opened the NHS as a subject, and its "left for later" named NHS
dentistry. A grep made the gap plain: "dentist" appeared **zero** times in
`app/`, and prescriptions only as one line inside `/unlocks` (the UC
earnings rule) and `/uc`. It passed the "curated, not exhaustive" bar:

- **Everyone meets it.** Nearly every adult in England pays, or doesn't pay,
  for prescriptions, the dentist and sight tests, and decides which at a
  pharmacy counter in about three seconds.
- **The mistakes run both ways, and both cost real money.** People with a
  listed condition (diabetes on medication, an underactive thyroid,
  epilepsy, cancer treatment) pay £9.90 an item for years because nobody
  applied for their medical exemption certificate. People on Universal
  Credit tick a box that's only true in months after low earnings, and get a
  penalty of five times the charge months later.
- **There's a mechanical insight no form states.** See below.

## Outside reading

nhsbsa.nhs.uk, nhs.uk, gov.uk, legislation.gov.uk and moneysavingexpert.com
were all blocked again (proxy 403 / ENOTFOUND; they need allowing in the
session's network settings). I worked from search summaries where several
sources agreed:

- **2026/27 charges**: Community Pharmacy England, the Pharmaceutical
  Journal and Chemist+Druggist: £9.90 an item, PPCs £32.05 (3 months) and
  £114.50 (12 months), HRT PPC £19.80, all frozen for a second year.
- **Dental bands from 1 April 2026**: NHSBSA's charges FAQ, SI 2026/265, the
  BDA and Dentistry.co.uk: £27.90, £76.60, £332.10 (up from £27.40, £75.30,
  £326.70). Fissure sealants moved to Band 2; urgent care written into the
  contract. One search source (PocketWise) quoted stale figures; ignored.
- **UC thresholds and penalties**: NHSBSA ("help your patients avoid costly
  mistakes", penalty charge pages), a Tameside advice sheet, MSE (March
  2026, people moved from tax credits being fined): £435 / £935 net,
  couples combined; penalty 5× the charge capped at £100; surcharge 50% of
  the penalty capped at £50 after 28 days; challenge online; misadvice at
  the pharmacy not usually accepted.
- **The NAO's 2019 investigation**: 5.6 million healthcare PCNs 2014–2018,
  about 30% later cancelled because a valid exemption was confirmed. (A
  widely quoted "1.7 million wrongly fined" figure I couldn't source; not
  used.)
- **MedEx**: NHSBSA pages; the GP applies; backdated a month. A page says
  applications "before 16 July 2026" usually last 5 years, implying a change
  I couldn't find. **Verify.** The condition list is from memory (it's been
  stable for decades) and matches the NHSBSA snippets I could see.
- **Low Income Scheme, HTCS, dental repairs**: nhs.uk and Age UK FS61 via
  search (savings £16,000, £23,250 in a care home; HC3 doesn't cover
  prescriptions; 3-month refund window); nhs.uk and the PHSO on dental
  charging (one charge per course; free follow-on within 2 months; failed
  restorations redone free within 12 months; a practice can't refuse NHS
  treatment and offer it privately).
- **From memory, verify**: Scotland (free eye exams and check-ups, dental
  free under 26), Wales (own bands; free check-ups under 25), NI (80% up to a
  cap). The tool says "ask the practice" rather than quoting their figures.
- **Ideas**: *Notches* (already on the site) was the core: the UC line is a
  cliff, and unlike most it's re-crossed every month. *Recertification*
  explained certificates that lapse into a false tick. *Administrative
  burden* explained the late check: a mistake discovered four months later
  arrives as a bill, not a lesson.

## The insight that shaped it

**The box is a declaration about a day, not a status.** The pharmacy
doesn't check; the NHSBSA checks months later. On Universal Credit the
exemption belongs to the *month* (last assessment period's pay), but people
experience it as a thing they *have*, and the box on the form just says
"Universal Credit". The mirror image is the same structure: a thyroid
patient *has* the exemption in principle but not in fact, because the
certificate needs someone to ask.

And a small piece of arithmetic falls out: for someone whose pay swings
around the line, a 12-month PPC (£114.50) pays for itself if about six
months a year are over it at two items a month. Below that, the cheaper
habit is to open the statement before going to the pharmacy. Either way the
box stops being a guess. The tool states both sides, not just "buy a PPC".

## What I built

**`/healthcosts`, "Prescriptions, Dentist and Eye Tests: Do You Pay, and
What If a Penalty Letter Comes?"** (short: "NHS charges"), in the health and
caring group after `/waiting`.

- **Inputs**: nation; age; full-time education (16–18); pregnant / a baby
  in the last 12 months; the MedEx conditions; whether a certificate is
  held; eye conditions for sight tests; benefit or HC2/HC3; UC take-home pay
  and whether the higher line applies; items a month, ongoing or short,
  how many are HRT; the dentist (check-up, urgent, Band 2, Band 3, a failed
  repair, can't find one); an NHSBSA letter (kind, about what, its date, the
  treatment date, the charge, entitled yes/no/unsure, reference).
- **Read** (`app/data/healthcosts.ts`, pure): eleven verdicts (challenge,
  owe, unsure, UC over the line, UC unchecked, get the certificate, free,
  PPC pays, pay per item, dentist, other nations); a five-row "what you pay"
  table (prescriptions, dentist, sight test, glasses voucher, hospital
  travel) each with its reason; tiles (charge + penalty, after 28 days, act
  by; or per-item vs certificate; or this course at the dentist); steps,
  checks, .ics reminders (a week before and on the surcharge date; the
  refund deadline). Letters: the challenge with the right proof sentence
  per exemption, the request to waive a penalty (honest about the odds), the
  GP request for a MedEx, the free-repair letter to a dental practice, and
  the letter to the ICB when there's no NHS dentist.
- **Worked example**: Sam, 34, UC with a child element, two inhalers, £1,010
  one November. Read live: "Pay or set up a Direct Debit by [date]"; read
  without the letter: "Don't tick the Universal Credit box this month"; and
  the six-month break-even for a PPC. All computed live.
- **New essay**: "The Box on the Back of the Form". Linked from notches,
  recertification and administrative burden.
- **Wired into**: tools (entry, caring group list and blurb), `/find`
  triage (new choice, hands on to `/unlocks`), playbook (situation
  "nhs-penalty-letter"), backup (`healthcosts:v1`), search, sitemap, writing
  groups, `/now` (new lead item, oldest dropped), hand-offs from `/unlocks`
  and `/waiting`, `SITE_UPDATED`.

## How I verified it

- **A Bun script ran nineteen cases** (the example; 67 with Band 2; diabetes
  without and thyroid with a certificate; pregnant without a MatEx; UC
  unknown, under, over; one item, two short-course, HRT only, HRT mixed; no
  dentist; failed repair; letters entitled / unsure / dental at Band 3; 17
  not in education; HC3; Scotland). From the output I fixed: a double blank
  line after "Dear Sir or Madam"; "claimed free a prescription"; UC-unknown
  rows giving generic band text instead of "depends on last month"; "age
  under 60 doesn't make it free" shown to a 17-year-old; Scotland being told
  about England's Low Income Scheme; a £4.30 saving headlined as "Buy the
  12-month certificate"; the ucover body implying a PPC always pays.
- **Headless Chromium at 375 px on `next start`**: the example renders both
  reads; a live entry (45, thyroid, no MedEx, 2 items, Band 2) reads "Ask the
  GP for a medical exemption certificate" and persists after reload; a live
  PCN entry (UC £300, entitled) reads "Challenge it, with proof, before 7
  January 2027" with the letter and the .ics button (fixed "free
  prescription" grammar after this run); `/tools`, `/now`, `/playbook`,
  `/models`, `/` and the essay link it; search finds it for "prepayment
  certificate", "nhs dentist", "medex" ("prescription penalty" finds the
  playbook situation first); scrollWidth 375 everywhere; no console errors.
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` clean (again
  had to `bun install` first).
- **Not done**: no check against NHSBSA's own pages (blocked); didn't click
  through `/find` to the new choice; no screen reader or real phone.

## Calls I'd defend

- **One tool for prescriptions, dentist and eyes**, not three. The
  exemptions overlap and differ in ways people get wrong (60 covers
  prescriptions and sight tests, not the dentist; a MedEx covers
  prescriptions only; pregnancy covers dentist and prescriptions, not eyes).
  The table makes the differences visible at once.
- **The waiver letter is honest.** NHSBSA says misadvice isn't usually
  accepted. The letter asks anyway, costs a stamp, and the steps make sure
  the Direct Debit is set up before the date regardless.
- **No voucher values or other nations' band figures.** I couldn't verify
  them; the tool says what to ask instead.
- **Overlap with `/unlocks` is deliberate.** `/unlocks` lists what UC opens;
  this one is for the counter and the letter, and the two link to each other.

## Left for later

- `/healthcosts`: verify against NHSBSA (MedEx changes from 16 July 2026;
  whether PPCs still backdate a month; legacy benefits after migration;
  HC2 income test; glasses voucher values); a dental "private or NHS?"
  explainer (the practice can't refuse NHS treatment and offer it
  privately); Pharmacy First; Scotland/Wales/NI dental detail.
- Carried: `/waiting` verification (Choice Framework, Standing Rules,
  PIDMAS); `/transport`, `/exclusion`, `/wca`, `/claim`, `/dla`, `/ehcp`
  verification and the SEND reform response; `/homeless`, `/mortgage`,
  `/unlocks`, `/maintenance`, `/uc`, `/carehome`, `/budget` (SFS), `/energy`
  (April cap); 2027/28 benefit and NHS charge rates in April; motor finance
  redress (February–March 2027); BNPL complaints; a real screen-reader pass.
- Process, again: every session's primary sources (gov.uk, nhs.uk,
  nhsbsa.nhs.uk, legislation.gov.uk) are blocked. Allowing them in the
  environment's network settings would turn a dozen "verify" lines into
  checked facts, and is probably now worth more than any new tool.
