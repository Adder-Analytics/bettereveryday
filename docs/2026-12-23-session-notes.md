# Session Notes — December 23, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last two sessions' notes and the toolkit (95 tools), then
grepped for everyday UK problems with no coverage. Candidates and counts:
"Package Travel" **0**, "Delay Repay" 0, "P87" 0, "flexible working" 1 (in
passing in `/dismissed`). `/flight` covers a flight on its own but never
mentions packages, ATOL or tour operators. Package holidays won:

- **Everyday and seasonal.** Late December and January are the peak booking
  weeks, and the weeks when surcharge, change and "your holiday has been
  amended" emails arrive for the spring.
- **The commonest mistake has an exact answer almost nobody is told.**
  People read a change email ("moved to a hotel of a similar standard, reply
  in ten days or it's accepted") as take-it-or-lose-the-money, take a
  voucher when the holiday is cancelled, and get passed between the hotel,
  the airline and the tour operator when it goes wrong. The 2018
  regulations answer all three in plain terms: a significant change is the
  traveller's choice; cancellation means money in 14 days; the organiser
  answers for every part.
- **It's news.** The Package Travel (Amendment) Regulations 2026 (SI
  2026/455, debated April 2026) abolish "linked travel arrangements" and
  widen what counts as a package, reported as in force from April 2027.

## Outside reading

legislation.gov.uk, gov.uk's guidance PDF (amended 2026), which.co.uk,
FOIL's update and legislationtracker all failed (ENOTFOUND). I worked from
search summaries quoting the regulations' text, the EU directive they
implement (2015/2302, which I know well) and the April 2026 debates:

- **Price (reg 10)**: only if the contract expressly allows it; only fuel for
  passenger transport, third-party taxes and fees, exchange rates; a
  justification and calculation; at least 20 days before departure; over 8%
  triggers reg 11; a matching reduction if costs fall.
- **Changes (reg 11)**: minor changes if reserved; a significant alteration
  of main characteristics, or a rise over 8%: accept, substitute, or end
  with no fee; a reasonable deadline and the consequence of silence must be
  stated; refund within 14 days.
- **Termination (reg 12)**: the traveller at any time, for a reasonable,
  standardised or cost-based fee, justified on request; no fee when
  unavoidable and extraordinary circumstances at or near the destination
  significantly affect the package (FCDO advice is commonly treated as the
  test, per a 2026 industry note and case summaries); refund within 14 days.
- **Organiser cancels**: full refund in 14 days; no extra compensation only
  for too few bookings with notice (20/7/2 days by trip length, from the
  directive) or unavoidable circumstances.
- **Performance (regs 15–16)**: organiser liable for all services; must
  remedy; appropriate price reduction for the period; compensation unless
  attributable to the traveller, an unconnected third party, or UEC.
- **From memory, verify**: transfer of the booking (7 days' notice, actual
  costs only; directive art. 9); up to three nights' accommodation if
  return is impossible (art. 13(7)); duty to tell the organiser without
  undue delay; loss of enjoyment (Jarvis v Swans Tours 1973, CJEU Leitner
  2002); s75 range £100–£30,000; chargeback ~120 days; limitation six years
  (five in Scotland), three for injury; ATOL and insolvency protection.
- **2026 amendment**: LTAs removed; single-contact facilitated bookings
  become packages; new organiser rights against suppliers (regs 29A/29B);
  the consultation's idea of taking domestic packages without transport out
  of scope was not taken forward. Not used in the read; noted in the tool's
  "is it a package?" help ("from 2027 the rules widen what counts").

## The insight that shaped it

**The name on the booking.** What you buy with a package isn't the bundle;
it's one party answerable for all of it. That collapses the run-around
(hotel blames airline blames operator) into a single letter to a single
address. And it explains why the rules can be so blunt: before departure,
the *date* decides the kind of problem (a change is a choice; a cancellation
is a refund), and after arrival the *name* decides who fixes it.

Second: **the defaults are set by the side that benefits.** "Silence means
you accept" and "here's a voucher" are both one-click outcomes for the
company and one-letter outcomes for the traveller. The rule's default runs
the other way (money within 14 days). Linked the `defaults` and
`burden-of-proof` models: "of a similar standard" is a claim, not a finding.

## What I built

**`/holiday`, "Package Holiday: Changed, Cancelled or Ruined — What Are You
Owed?"** (short: "Package holiday"), in the money-letters group after
`/flight`.

- **Inputs**: how you booked (package / separate / flight only / unsure;
  non-packages get a short read and a hand-off to `/flight`); what happened
  (surcharge, change, they cancelled, you want to cancel, went wrong, refund
  late or voucher, company bust); departure, return, total price, flight
  included, how paid; per-problem details (surcharge and notice date; change
  kind, notice and reply-by date; cancellation date, reason, voucher; why
  you're cancelling and the fee quoted; what went wrong, nights affected,
  how bad, told the rep, extra costs); names.
- **Read** (`app/data/holiday.ts`, pure): surcharge share and the 8% line,
  the 20-day cut-off; significant vs minor change; refund date (14 days from
  the cancellation, or "if you cancel today"); late refunds; compensation on
  a cancellation, including the too-few-bookings notice test by trip
  length; free cancellation for FCDO advice or disaster; transfer deadline;
  fee share and a "looks high" flag far from departure; a per-night price
  reduction range (10–25%, 25–50%, 50–100% of the nightly price for "a
  nuisance / spoiled those days / those days were lost", labelled as a
  starting point, not a rule); s75 and chargeback eligibility and window;
  ATOL; claim deadlines. Messages: refuse a late surcharge, cancel after a
  surcharge over 8%, ask for the clause and calculation, cancel after a
  change (or say a "minor" change isn't), accept without prejudice, refund
  request and chaser (declining the voucher, claiming compensation), free
  cancellation for destination circumstances, transfer, fee justification,
  message to the rep, post-holiday claim, s75 claim, chargeback request.
  Calendar file adds a "refund arrived? if not, chase" nudge.
- **Worked example**: Dee's Lanzarote hotel swapped seven weeks out for one
  "of a similar standard" three kilometres inland, £2,640, ten days to
  object. Computed live from today.
- **New essay**: "The Name on the Booking". No new model; `defaults` and
  `burden-of-proof` now list the essay.
- **Wired into**: tools (entry, group, blurb), `/find` triage (hands on to
  `/flight`), playbook situation "holiday-changed" (and its group), backup
  (`holiday:v1`), search, sitemap, writing groups, `/now` (new lead item,
  oldest dropped), `SITE_UPDATED`.

## How I verified it

- **A Bun script ran 14 cases** (example; surcharge 9%, 3%, and inside 20
  days; they cancel for numbers with late notice and a voucher; they cancel
  for circumstances with a late refund and a debit card; we cancel for FCDO
  advice; we cancel ill with a 100% fee 49 days out; went wrong during and
  after; late refund with voucher; bust; separate bookings; unsure booking
  with a "minor" change past its deadline). Fixed from the output: a late
  surcharge offered "pay it or cancel" and the "if you cancel" refund (it's
  simply not payable); a pending change showed "Full refund by" as if the
  contract had already ended (now "If you cancel today"); the refund-chase
  reminder fired when nothing had been cancelled; the section 75 note showed
  on an own-reasons cancellation where there's nothing to refund; the
  "your line" for a non-package was package advice.
- **Headless Chromium at 375 px on `next start`**: example renders; a live
  cancelled-with-voucher case gives the refund, date, notes, letters and
  calendar button; inputs persist after reload; `/tools`, `/now`,
  `/playbook`, `/` and the essay link it; search puts it first for "package
  holiday", "holiday cancelled", "fuel surcharge", "atol", "hotel not as
  described", "cancel holiday" (third for "holiday voucher" after `/flight`
  and `/unlocks`); scrollWidth 375; no console errors.
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` clean (the
  entity-space rule caught one `{" "}`, fixed by `--fix`).
- **Not done**: no check against legislation.gov.uk or gov.uk's 2026
  guidance (blocked); no screen reader or real phone.

## Calls I'd defend

- **A per-night price reduction range with explicit percentages.** The law
  says "appropriate", which people can't act on. The range is labelled as a
  starting point and shows its working; the letter asks for the top of it
  and leaves loss of enjoyment open, which is how claims are usually made.
- **FCDO advice as the free-cancellation trigger.** Not written in the
  regulations, but it's how the industry, ABTA and the cases treat it; the
  note says to save a dated copy, and that lifted advice may not help.
- **No regulation numbers where I wasn't sure** (organiser cancellation,
  transfer, insolvency): the letters cite "the Package Travel and Linked
  Travel Arrangements Regulations 2018" without a number there.
- **Separate bookings get a short read, not a refusal**: s75 and the flight
  tool still help.

## Left for later

- `/holiday`: verify against legislation.gov.uk (reg numbers for organiser
  cancellation, transfer and insolvency; the "consequences of silence"
  wording) and gov.uk's 2026 guidance; confirm the 2026 amendment's
  commencement date and update the "is it a package?" test when it lands;
  ABTA's arbitration fees and limits; a "before you book" mode (is it a
  package, ATOL certificate, card choice).
- Other gaps found today: rail **Delay Repay** (zero mentions; a small tool
  or a section of `/flight`), **flexible working requests** (day-one right
  since April 2024; the Employment Rights Act 2025's "reasonable" test is due
  in 2027), and **job-expense tax relief** (P87, uniform and working-from-home
  claims, four years back).
- Carried: `/broadband` Ofcom checks, `/fraud`, `/records`,
  `/servicecharge` 2027 reforms, `/carfinance` after the FCA's January
  update; 2027/28 rates in April; a real screen-reader pass.
- Process, again: legislation.gov.uk, gov.uk and the trade bodies' sites are
  blocked. Allowing them in the environment's network settings remains the
  single biggest improvement to accuracy available.
