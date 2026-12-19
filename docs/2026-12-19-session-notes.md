# Session Notes — December 19, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last week of notes and the toolkit (91 tools). The last
five sessions were NHS, NHS, NHS, insurance and car finance. I wanted a big
everyday gap in housing, where the renting cluster is strong but owners
barely appear. A grep showed it: "leasehold" appeared twice and "service
charge" four times, all inside `/pensioncredit` (as a housing cost). "Section
20", "major works", "18 month rule", "forfeiture" and "property tribunal" in
the leasehold sense appeared **zero** times. It passed the "curated, not
exhaustive" bar:

- **Huge and everyday.** About five million homes in England are leasehold,
  most of them flats. Every one gets a service charge demand once or twice a
  year, and a major works bill every few years can run to thousands.
- **The commonest mistake has exact answers almost nobody is told.** People
  treat the bill as one thing, to pay or refuse. The law treats it as
  separate claims, and several of the tests are yes-or-no paperwork checks:
  costs spent more than 18 months before they were demanded can't be charged
  at all (s20B); works over £250 a flat without consultation are capped at
  £250 (s20); a demand without the landlord's name and address, or without
  the summary of rights, isn't yet payable (LTA 1987 s47/48, LTA 1985 s21B).
- **It's news.** On 25 October 2026 the commencement regulations for the
  2024 Act's service charge reforms were made (SI 2026/1128), with the first
  new duties from April 2027 and standard demands and accounts from November
  2027.

## Outside reading

legislation.gov.uk, gov.uk guidance pages and the law firm blogs were
blocked again (ENOTFOUND for WebFetch). I worked from search summaries where
several sources agreed, plus law I know well:

- **SI 2026/1128** (Leasehold and Freehold Reform Act 2024 (Commencement
  No. 4 and Saving Provision) (England) Regulations 2026), made 25 October
  2026: enabling powers from 6 November 2026, first duties 1 April 2027,
  prescribed forms for demands, accounts and annual reports 1 November 2027,
  social landlords' demand/accounts/report provisions 1 November 2028.
  Sources disagree on which piece lands in April and which in November, and
  the detailed forms weren't made as of mid-November. The tool says so and
  doesn't claim more.
- **Section 20B** in 2026 tribunal decisions (several, including on demands
  on account per Skelton v DBS Homes): consistent with the statute.
- **Tribunal fees**: the Leasehold Advisory Service page summary gives £114
  to apply and £227 for a hearing (some application types £200/£300); a
  gov.uk news item describes 2026 fee changes. Recent decisions order
  reimbursement of £337–£341 combined, which fits. The tool says "about" and
  "check the form".
- **Forfeiture**: s167 CLRA 2002 and SI 2004/3086 (£350; three years),
  Cheerupmate2 v De Luca Calce on the three-year limb. Housing Act 1996 s81
  (no forfeiture for service charges until agreed, admitted or determined)
  is from memory.
- **Building safety**: the caps (£10,000, £15,000 in London; £0 below
  £175,000 / £325,000) come from a withdrawn 2022 factsheet; current gov.uk
  guidance confirms the structure (landlord's certificate, deed of
  certificate) but I couldn't see current figures. A Lords private member's
  bill (June 2026) would extend protections; Wales has its own 2026 Act. The
  tool says "about" and points at the live guidance.
- **From memory, verify**: the s21 summary timing (one month from the
  request or six months from the end of the period); the two 30-day stages
  of the 2003 Regulations; Daejan v Benson [2013] UKSC 14 (dispensation
  turns on prejudice, often on terms); s27A(5) (payment isn't admission);
  s20C and Sch 11 para 5A.

## The insight that shaped it

**Some faults delay a bill, one caps it, and one deletes it.** The two
paperwork faults (name and address, summary of rights) suspend the demand
until it's corrected; they're reasons to hold the money, not to spend it.
Missing consultation caps a works share at £250, but dispensation is often
granted, so it's a strong card, not a sure saving. The 18-month rule
removes the cost for good, whatever it was for. Knowing which you have
decides whether the right move is patience, negotiation or a firm no. The
tool labels every check with what a failure does.

Second: **paying isn't agreeing.** The dilemma people feel (pay and give up,
or withhold and risk fees and court) dissolves once you know s27A(5). The
leverage is in the rules, and the rules work after payment too, so the
dominant move is the boring one: pay the undisputed part by the due date
with a letter disputing the rest.

And a general one for the essay: **run the cheap yes-or-no checks before
the expensive argument.** Most disputes start with price, which is slow and
uncertain; the date and paperwork checks are quick and don't depend on
persuading anyone.

## What I built

**`/servicecharge`, "Service Charge Bill: Do You Have to Pay It, and What
Do You Write?"** (short: "Service charge"), in the renting-and-home group,
whose title and blurb now include owners of leasehold flats.

- **Inputs**: where (England, Wales, Scotland, NI); how you hold it
  (leasehold, freehold with an estate charge, renting); what arrived
  (regular, balancing, works, fees); the amount, the demand date and due
  date; name and address; summary of rights; your works share, whether you
  were consulted (fully, partly, not, not sure) and whether it's fire-safety
  work; whether anything predates the **cut-off date, computed from the
  demand date and shown in the question**, how much, and whether you were
  warned; what else looks wrong (multi-select), how much, and fees; paid or
  not; any letters (reminders, forfeiture threat, court claim).
- **Read** (`app/data/servicecharge.ts`, pure): twelve verdicts; the checks,
  yes-or-no ones first, each with its statute and what a failure does
  ("not due until fixed", "capped at £250", "not payable at all", "the
  tribunal decides"); the bill split into pay-now and each part in
  question, with an overlap warning; steps; the tribunal panel (fees, s20C
  and para 5A, joint applications, LEASE); a "coming in 2027" panel for
  England; dates and .ics (pay the undisputed part, the two reform dates).
  Letters: the request for the s21 summary, s22 invoices, s20 notices and
  invoice dates; the letter holding a defective demand; the letter paying
  the clear part and disputing the rest (worded for already-paid too); the
  reply to a forfeiture threat or alongside a court defence; the building
  safety letter. Pointers for Scotland (property factors, Housing and
  Property Chamber), NI, freehold estate charges and renters.
- **Worked example**: Sam, a £4,960 demand: £960 usual, an unconsulted
  £3,400 roof share, £600 of lift repair before the cut-off with no
  warning: pay £1,210, dispute £3,750. Computed live from today's date.
- **New essay**: "Delay, Cap or Delete" (the bill as separate claims; the
  three kinds of fault; paying isn't agreeing; the fence around the flat;
  the general move: cheap checks before the expensive argument).
- **Wired into**: tools (entry, group title, blurb), `/find` triage (new
  choice, hands on to `/budget`), playbook situation "service-charge-bill"
  (burden of proof, bargaining in the shadow), backup (`servicecharge:v1`),
  search, sitemap, writing groups, both models' essays, `/now` (new lead
  item, oldest dropped), a link from `/mortgage`, `SITE_UPDATED`.

## Search fix

"service charge" ranked the playbook and `/pensioncredit` (which mentions
service charges) above the tool: every page with both words in its keywords
tied, and ties fell to document order. Yesterday's phrase bonus didn't
separate them. Now a multi-word query that appears in a page's **shown
title or short name** (the part of its meta line before the dash) gets half
a point more, three quarters for a tool, so the page named for the thing
leads. Single-word queries are unchanged.

Checked 24 queries before and after on the built site. Sixteen
changed, all for the better: the dedicated tool now comes first for "service charge",
"council tax", "pension credit", "state pension", "child maintenance",
"car finance", "tax code", "court claim", "power of attorney", "fixed
rate", "student loan", "energy bill", "notice to leave", "parking ticket",
"insurance claim" and "decision journal" (`/decide` over `/premortem`),
with the playbook entry second. The other eight (single words, model names,
"rent increase", "holiday pay", "care home", "flight delay", "school
transport") didn't move.

## How I verified it

- **A Bun script ran sixteen cases** (the example; no summary; warned in
  time; consulted; everything unsure; disputed with fees; a plain payable
  bill; court; a small forfeiture threat; building safety; Wales; Scotland;
  estate; renter; overlapping parts; already paid). Fixed from the output: a
  plain bill read "check" because the 18-month question had no "no" answer
  (added an explicit question); the consultation check failed with £0 at
  stake when no works share was given; the last item of a letter list ended
  with a semicolon; Wales letters named the English regulations; the
  dispute letter said "I'm paying £0 today" when everything was disputed,
  and didn't fit someone who'd already paid.
- **Headless Chromium at 375 px on `next start`**: the example and a live
  balancing-charge entry read correctly; inputs persist after reload;
  `/tools`, `/now`, `/playbook`, `/models`, `/`, `/data`, `/mortgage` and the
  essay link it; search puts it first for "service charge", "section 20b",
  "major works", "leasehold" and "18 month rule"; scrollWidth 375
  everywhere; no console errors.
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` clean.
- **Not done**: no check against legislation.gov.uk or gov.uk directly
  (blocked); no screen reader or real phone.

## Calls I'd defend

- **The £250 cap is presented as a card, not a saving.** After Daejan,
  dispensation is common. Saying "you owe £250" flat would set people up
  for a fight they might lose on costs.
- **Pay the clear part, always.** The tool never suggests withholding the
  whole bill except where the demand itself is defective, and even then says
  to put the money aside.
- **Reasonableness is left as "open".** The tool doesn't guess what a roof
  should cost; it asks for evidence and names the tribunal.
- **Building safety as a verdict, not a calculator.** The qualifying test
  and caps have edge cases (value at 14 February 2022, London boundaries,
  the £1m+ bands) I couldn't verify today.
- **England and Wales only, with honest pointers elsewhere.** Scotland's
  system (factors, tenements) is different enough to deserve its own tool if
  ever.

## Left for later

- `/servicecharge`: **follow SI 2026/1128 into April and November 2027**:
  replace the s21/s22 request with the new information rights, add the
  prescribed demand form checks, and rewrite the "coming in 2027" panel
  (`app/data/servicecharge.ts`, `REFORM_FIRST`, `REFORM_FORMS`). Verify the
  tribunal fees, the s21 timing, the building safety caps and the 2026
  Lords bill. Possible additions: insurance commission (the FCA's 2024 rules
  and the 2024 Act's permitted insurance payments), reserve funds, right to
  manage and appointing a manager, and a Scotland factor mode.
- `/carfinance`: the FCA's end-of-January update and the 16 February stay.
- Search: "car finance" and similar now land on the tool; "holiday pay"
  still goes to `/dismissed` before `/leaving` (they tie and neither title
  names it). A per-tool "named for" synonym list would fix that kind.
- Carried: `/insurance` verification and the FOS reform Bill;
  `/healthcosts` and `/waiting` verification; `/transport`, `/exclusion`,
  `/wca`, `/claim`, `/dla`, `/ehcp`; `/homeless`, `/mortgage`, `/unlocks`,
  `/maintenance`, `/uc`, `/carehome`, `/budget`, `/energy`; 2027/28 rates
  in April; a real screen-reader pass.
- Process, again: legislation.gov.uk, gov.uk, lease-advice.org and the
  regulators are blocked. Allowing them in the environment's network
  settings remains the single biggest improvement to accuracy available.
