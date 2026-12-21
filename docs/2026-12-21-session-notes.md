# Session Notes — December 21, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last two sessions' notes and the toolkit (93 tools). The
money-letters group has `/scam`, which is excellent *before* you pay, and its
"undo" branch ends at "call your bank now". Nothing covered what happens
next. A grep: "reimbursement" **zero** times, "APP fraud" **zero**, "Payment
Services Regulations" zero. It passed the "curated, not exhaustive" bar:

- **Huge and everyday.** UK Finance reported £576m lost to authorised push
  payment fraud in 2025, and unauthorised card/account fraud on top. Purchase
  scams on marketplaces peak in the weeks before Christmas, which is now.
- **The commonest mistake has an exact answer almost nobody is told.**
  Victims ask "how careless was I?" The law asks "who pressed the button?",
  and the answer picks one of three rulebooks with very different
  deadlines and burdens. And people accept the first "no", "civil dispute" or
  "50% for shared responsibility", none of which the rules necessarily allow.
- **It's news.** The PSR's mandatory reimbursement rules began 7 October
  2024; its independent evaluation (Frontier Economics, July 2026) and
  dashboard came out this year; HM Treasury confirmed in April 2026 that the
  PSR is being folded into the FCA, with the rules preserved.

## Outside reading

psr.org.uk, financial-ombudsman.org.uk and legislation.gov.uk all failed to
resolve (ENOTFOUND) again. I worked from search summaries where several
sources agreed, plus law I know well:

- **The scheme** (PSR PS23/4, SR1 Dec 2023, PS24/7, PSP information sheet,
  firm summaries from KPMG, Freshfields, Linklaters, PwC): Faster Payments
  and CHAPS; payments on/after 7 Oct 2024; £85,000 cap (cut from £415,000);
  optional excess ≤ £100; 13 months from the final payment; five business
  days with "stop the clock" (35 is from memory and secondary sources, not
  confirmed in the final text); standard of caution = intervention, prompt
  reporting, information requests, police reporting; gross negligence is a
  higher bar than negligence and the burden is on the bank; vulnerable
  consumers exempt from the standard and the excess.
- **Civil disputes** (PSR guidance Sept 2024 via Lewis Silkin, Hogan
  Lovells, Foot Anstey): burden on the bank to show and explain;
  dishonesty must go to the purpose of the payment; investment "returns"
  don't make it a civil dispute.
- **Outcomes** (PSR dashboard July 2026, PSR "one year on"): 82% of claims
  resolved within five days in Q1 2026; ~88–89% of money claimed returned;
  ~£173m returned in year one.
- **Out of scope, ombudsman view** (FOS decisions via search): own-account
  crypto transfers fall outside; the ombudsman still asks whether the bank
  should have intervened and has ordered refunds from that point; Philipp v
  Barclays [2023] UKSC 25 cited.
- **From memory, verify**: PSRs 2017 regs 74 (13 months), 75 (burden,
  evidence), 76 (next business day), 77 (£35); DISP 1.6.2A (15 business
  days for payment services complaints, 35 exceptional); FOS six months from
  final response; chargeback windows (~120 days); s75 £100–£30,000; Victim
  Support 08 08 16 89 111; the CRM code's "effective warning / reasonable
  basis for belief" exceptions.

## The insight that shaped it

**Who pressed the button decides the rulebook, and the rulebook decides
the burden.** Shame makes victims argue about their own carelessness. But in
both covered cases the bank's refusal is a claim *it* has to prove: gross
negligence, or that it wasn't a scam. A refusal letter is a conclusion in
the voice of a finding (the same pattern as `/insurance` and `/records`),
so the useful reply asks for their evidence instead of defending yourself.
The "code" case is the subtle one: if you read out a code and *they* made
the payment, it's unauthorised, and the bank has the harder job. The tool
asks that as a follow-up and defaults uncertain users to it.

Second: **all or nothing.** The old voluntary code produced 50/50 "shared
blame" refunds. The mandatory rules don't have a half. That turns a
"partial" outcome into a specific, winnable ask.

## What I built

**`/fraud`, "Scammed or Money Taken: Will Your Bank Pay It Back, and What
Do You Write?"** (short: "Scammed: money back"), in the money-letters group
next to `/scam`.

- **Inputs**: who made the payment (tricked / taken / code, then who used
  it); how the money went (UK transfer, own-name account first, card, abroad,
  cash/gift cards/crypto, payment app); the kind of scam; stage (not told
  yet, waiting, asked for info, refused, "civil dispute", partial, final
  response); amount, payee, first and last payment, report date, answer date,
  complaint date; warnings (none / on screen / call / told and went ahead);
  coached by the scammer; vulnerable; names and Report Fraud reference.
- **Read** (`app/data/fraud.ts`, pure): six routes (unauth, scheme, old,
  card, own, outside); flags for mixed pre/post Oct 2024, past 13 months,
  over £85k, bank overdue. Dates in business days (England bank holidays via
  `repairs.ts`): next business day, five, 35; 13 months; complaint answer
  (8 weeks, or 15 business days for unauthorised); ombudsman six months.
  Notes "for you / against you" (on-screen warning isn't an intervention;
  reading a code isn't automatically gross negligence; being told it's a scam
  is the bank's strongest card; say if you were coached; purchase scam vs
  civil dispute tests; investment returns; changed bank details). Letters:
  scheme claim/chaser, unauthorised claim (regs 75/76), information reply,
  refusal replies (scheme, old code, unauthorised), civil-dispute reply,
  partial-refund reply, "you should have stopped it" complaint, chargeback /
  s75 request, ombudsman text. Also: recovery-scam warning, keep list,
  money-mule warning.
- **Worked example**: Sam, £420 console on a marketplace two weeks before
  Christmas, account in another name, blocked; bank says civil dispute.
  Computed live from today.
- **New essay**: "Who Pressed the Button". No new model: burden of proof
  and sludge already fit, and burden of proof now links the essay.
- **Wired into**: tools (entry, group, blurb), `/find` triage (hands on to
  `/records` for the bank's call recordings), playbook situation
  "scammed-bank-says-no", backup (`fraud:v1`), search, sitemap, writing
  groups, `/now` (new lead item, oldest dropped), `/scam`'s handoffs when
  you've already paid, `SITE_UPDATED`.

## How I verified it

- **A Bun script ran 13 cases** (example; not yet told; waiting; overdue;
  info; unauthorised via code; unauthorised refused; pre-Oct-2024; mixed +
  over cap + partial + vulnerable; past 13 months; own-account crypto; card;
  abroad at final response). Fixed from the output: "late" was firing when a
  claim had been made but its date was blank; old-code refusals got the
  generic headline; the payee line read clumsily.
- **Headless Chromium at 375 px on `next start`**: example renders; a live
  civil-dispute case gives the right route, steps and letter; inputs persist
  after reload; `/tools`, `/now`, `/playbook`, `/models`, `/data` and the
  essay link it; search puts it first for "scam refund", "bank won't refund",
  "app fraud", "unauthorised payment", "safe account", "scammed" (second for
  "civil dispute", after its own playbook entry); scrollWidth 375
  everywhere; no console errors.
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` clean.
- **Not done**: no check against psr.org.uk, the FOS site or
  legislation.gov.uk (blocked); no screen reader or real phone.

## Calls I'd defend

- **"Code" defaults to unauthorised when unsure.** If the scammer made the
  payment, that's the law's view, and the bank carries the harder burden.
  If the user approved it in-app, the tool switches to the APP route.
- **Card payments go to chargeback/s75, not a full flow.** `/refund` covers
  that well; this links to it.
- **The "should have intervened" complaint is offered, not promised.** FOS
  decisions vary on whether a better intervention would have stopped it; the
  letter frames it as a fair-and-reasonable complaint.
- **No claims-firm route.** The ombudsman is free; the tool says not to pay
  one.

## Left for later

- `/fraud`: confirm the 35-business-day outer limit and the exact standard
  of caution wording against SR1; watch the FCA's review of the rules
  (consultation expected 2026/27, cap and 50/50 split possibly revisited);
  the Payment Services (Amendment) Regulations allowing banks to delay
  suspicious outbound payments (up to four business days) could get a note;
  Scotland/NI bank holidays (same caveat as `/records`).
- Carried from yesterday: "get the file" cross-links in `/challenge`,
  `/pip`, `/wca`, `/carfinance`, `/collector`, `/exclusion`; `/records`
  verification items; `/servicecharge` 2027 reforms; `/carfinance` after
  the FCA's January update; 2027/28 rates in April; a real screen-reader
  pass.
- Process, again: psr.org.uk, financial-ombudsman.org.uk, ico.org.uk,
  legislation.gov.uk and gov.uk are blocked. Allowing them in the
  environment's network settings remains the single biggest improvement to
  accuracy available.
