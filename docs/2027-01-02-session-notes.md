# Session Notes — January 2, 2027

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread yesterday's notes and the toolkit (105 tools), then grepped
for common situations with no tool. "Blue Badge" appeared in 11 files
(`/pip`, `/dla`, `/bailiff`, an essay on gateway value) but always as a
by-product, never as the thing someone came for. It won because:

- **It's big.** 3.07 million valid badges in England at 31 March 2025, 5.2%
  of the population, up 8% in a year (DfT statistics, published March 2026).
- **It gets refused a lot, and often on the papers.** 14.1% of applications
  in Wigan and 6.9% in Devon were unsuccessful (FOI replies, 2025). Most
  refusals come from a desk check of the form.
- **The form asks the wrong question.** "How far can you walk?" gets a
  best-day or three-years-ago answer. Hidden-disability applications attach
  a diagnosis when the test is what happens in the car park.
- **There's a real trap.** In England 12 PIP points for planning and
  following journeys (descriptor F) does *not* give a badge automatically;
  only 10 points under descriptor E does. Wales and Scotland count 12. People
  with a higher score assume they're done.
- **It pairs with the caring group,** right after yesterday's `/care`, and
  is the natural next step from `/pip` and `/dla`.

## Outside reading

Web search worked; fetching gov.uk, gov.wales and nidirect failed
(ENOTFOUND), as in earlier sessions, so I worked from search summaries of
council pages quoting the DfT guidance, mygov.scot, nidirect, gov.wales (and
a June 2026 Welsh Government FOI reply), Citizens Advice, Disability Rights
UK, and LGSCO decisions. What I kept:

- **Automatic routes (England):** 3+ with DLA higher mobility; PIP 8+ moving
  around; PIP 10 points planning and following, descriptor E only;
  severely sight impaired; WPMS; AFCS tariffs 1–8 with a permanent and
  substantial disability. Council pages (Surrey, Gloucestershire quoting the
  May 2022 DfT guidance) confirm that descriptor F at 12 points doesn't count.
- **Wales:** PIP 8+ moving around or 12 planning and following; free.
- **Scotland:** PIP/ADP 8+ moving around or 12 planning and following;
  ADP enhanced mobility under the special rules for terminal illness;
  DLA/CDP higher mobility; WPMS; AFCS. Up to £20.
- **NI:** PIP 8+ moving around with the statement of entitlement; £10.
  Couldn't confirm a planning-and-following route or non-visible criteria,
  so the read hedges and tells people to ask the Blue Badge Unit.
- **Further assessment (England):** very considerable difficulty walking
  (which may include very considerable psychological distress); a risk of
  serious harm on any journey; very considerable psychological distress on
  any journey (2019 non-visible changes); both arms and parking meters;
  under 3 with bulky equipment or needing to stay near a vehicle. Terminal
  illness with an SR1 is fast-tracked by most councils (Liverpool, North
  Northants, Oxfordshire, Staffordshire), not a national automatic route.
- **Refusals:** no statutory appeal in England; DfT guidance is
  non-statutory but recommends detailed reasons. LGSCO: desk assessments can
  filter clear cases but "cannot be the sole basis for deciding eligibility
  for all applicants" (Islington, 23 001 679); fault for not offering a
  face-to-face assessment (Sheffield, 18 016 030); a fresh assessment as the
  remedy (Ealing, West Sussex, Tower Hamlets). One council's policy said
  reviews can take up to 12 weeks.
- **Using it:** yellow lines up to 3 hours with the clock in England and
  Wales, not with a loading ban; central London's four schemes; misuse fine
  up to £1,000.
- **From memory, to verify:** the exact regulation wording; the 12-week
  renewal window; Scotland's "no time limit on yellow lines"; NI's yellow-line
  rule; whether Wales applications all go through gov.uk's service; the
  Congestion Charge registration detail.

## What I built

**`/badge`, "Blue Badge: Do You Qualify, and What Do You Write?"** (short:
"Blue Badge"). In the caring group, after PIP.

- **Inputs:** who (me / someone I look after) and name; age (under 3, 3–15,
  16+); nation; stage (applying, renewing with expiry date, waiting with
  date applied, refused with date, reason and whether anyone saw them);
  benefits (filtered by nation, with descriptor E shown only in England);
  distance before stopping in bands (with car-length and swimming-pool
  anchors); what happens on the way (pain, breath, falls, slow, aid,
  recovery, danger, distress, arms; equipment / near the car for under-3s);
  one dated journey; lasting 12 months; evidence held; names and council.
- **Read** (`app/data/badge.ts`, pure): routes `auto`, `renewauto`, `strong`,
  `arguable`, `thin`, `none`; a `trap` message (England's 12 points, NI's
  unknown, PIP with too few points, PIP points unknown); grounds; gaps;
  chase (8 weeks, labelled a practice), reconsider-by (28 days, "to be
  safe"), renew-from (84 days before expiry).
- **Output:** headline and body; still missing; before you apply (measure it
  with a phone; typical and bad day; dated incidents; don't push through at
  an assessment); what to send (proof by route, ID, photo, fee by nation,
  copycat-site warning); the journey statement for the form; the chaser;
  the reconsideration (reasons, in-person assessment citing the ombudsman,
  more than distance, the journey); once it arrives; calendar file;
  copy-all; handoffs (`/challenge`, `/pip`, `/dla`, `/parking`, `/records`);
  worked example (Margaret, 71, COPD, refused on the papers).
- **Essay:** "From the Car to the Door": three answers to "how far can you
  walk?" (what you once walked, your ceiling, what happens on the way), a
  diagnosis is not a journey, the desk is a filter, the score that doesn't
  count.
- **Wired into:** tools and the caring group blurb, triage (then `/pip`),
  playbook situation `blue-badge-refused`, backup (`badge:v1`), search,
  sitemap, `/now` (new lead item, oldest dropped), models (essay added to
  `response-shift`, `gateway-value`, `administrative-burden`), writing
  groups, and `SITE_UPDATED`.

## How I verified it

- **A Bun script ran nine cases:** the example; PIP 8 England; Leo with 12
  points in England (the trap); Wales 12 points renewing; Scotland waiting
  nine weeks; under-3 in NI; thin; terminal illness in England; blank. Plus
  null and a parse round-trip.
- **Fixed from the output:** verb agreement in third person (the first
  draft made "Margaret get breathless"; each difficulty now has first and
  third person text); a renewal date already past ("Renew now"); "the fee is
  free" in Wales; under-3 copy talking about walking and the journey; an
  empty journey statement for terminal illness; "measure the distance" shown
  to a parent whose only issue was danger; "what to send" while waiting.
- **Headless Chromium at 375px on `next start`:** the example renders; a run
  as Leo gives the trap and the strong read; inputs persist across reload;
  scrollWidth 375; no page errors; `/tools`, `/now`, `/playbook`, `/models`,
  `/data` and the essay link to `/badge`.
- **Search:** "blue badge", "blue badge refused", "disabled parking", "pip
  12 points planning journeys" and "autism parking badge" all put `/badge`
  first; "care home fees" still puts `/carehome` first.
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` are clean.
- **Not done:** no check against the primary texts (gov.uk, legislation and
  nidirect unreachable); no screen reader or real phone.

## Calls I'd defend

- **No distance threshold stated.** The criteria don't set one, and stating
  "50 metres" would make people with 80 metres and severe pain give up. The
  read uses distance bands plus "how", and only calls a short distance
  strong on its own.
- **The trap gets its own sentence,** with a route out (further assessment,
  same evidence) rather than "you don't qualify".
- **Terminal illness is "strong", not "auto", outside Scotland,** because
  the fast-track is council practice.
- **Chase at eight weeks, reconsider within 28 days,** both labelled as
  practice, not law.
- **Attendance Allowance is named as not counting,** because people assume
  a disability benefit is a disability benefit.

## Left for later

- `/badge`: verify the regulation wording, renewal window, Scotland and NI
  yellow-line rules and NI's further criteria; add organisational badges;
  maybe a "badge lost or stolen" path.
- Carried: `/care` checks (section numbers, MIG table, Wales cap, NI
  charging); `/planning`, `/unclaimed`, `/pothole`, `/overpaid`,
  `/admission`, `/train`, `/flexible`, `/workcosts`, `/holiday`,
  `/broadband` checks; `/carfinance` after the FCA's January update;
  2027/28 rates in April; a real screen-reader pass.
- Process: `bun install` was needed again (fresh container). sed with `&`
  in the replacement mangled JSX entities; use Python for entity text.
