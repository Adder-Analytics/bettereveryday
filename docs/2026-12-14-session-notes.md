# Session Notes — December 14, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last week of notes and the toolkit (86 tools). "SEND
school transport" has been on the carried list since December 3 (first as
"free school transport and the 16–19 Bursary"). A grep confirmed the gap:
"school transport" appeared **zero** times in `app/`. It passed the
"curated, not exhaustive" bar:

- **It's big and it's contested.** Councils in England spend well over £1
  billion a year on home to school transport, most of it for children with
  SEND, and it's one of the commonest subjects of Ombudsman complaints about
  education (dozens of published LGSCO school transport decisions in the
  search results alone).
- **It falls on the families the site already serves**: the same families as
  `/ehcp`, `/exclusion` and `/dla`.
- **There's a mechanical insight no council form gives.** See below.

## Outside reading

gov.uk, educationhub.blog.gov.uk and lgo.org.uk were blocked (ENOTFOUND /
proxy 403; they need allowing in the session's network settings). I worked
from search summaries where several sources agreed, plus law I know well:

- **Appeals**: the DfE's two-stage process, matched by Croydon, Lambeth,
  Sefton, Trafford, Wandsworth, West Sussex and Oxfordshire: stage one
  request within 20 working days of the decision, reply within 20; escalate
  within 20; panel decision within 40 (Sefton: "where possible").
- **Section I** (Ombudsman summaries): a school named alone, without
  conditions, is treated as the nearest suitable school, however far
  (Halton 22 005 218); naming only the preferred school and then refusing
  transport deprived a parent of a tribunal appeal (Surrey 21 011 993);
  naming two schools, or the preferred one "on condition parents provide
  transport", is lawful (*PD and AD v Stockton-on-Tees* [2019] UKUT 57
  (AAC)); Kent 22 006 592 and Hampshire 20 003 245 on the cost comparison.
- **Extended rights** (Derbyshire, Devon, Buckinghamshire, Kent,
  Hertfordshire, Slough, Cheshire West): 11–16 on free school meals, any of
  the three nearest suitable schools 2–6 miles away; councils disagree on
  whether the 6-mile upper limit is walking or road distance.
  Buckinghamshire says pupils who qualify only under the *new, wider* free
  school meals rule (all UC families from September 2026) don't get
  extended rights. **Verify** against the DfE.
- **Journey times**: 45 minutes primary, 75 secondary as best practice
  (Norfolk and others quoting the guidance).
- **Post-16**: no entitlement; a transport policy statement by 31 May
  (Commons Library CBP 8413, Surrey, Portsmouth 2026/27, Cheshire East).
- **From memory, verify**: what the 2023 guidance says about a parent's
  ability to accompany (own disability, other children); s.508F free
  transport for 19–25 with an EHC plan when necessary; Wales (Learner Travel
  Measure 2008, 2/3 miles primary/secondary), Scotland (s.51, 2/3 miles under
  and over 8, zoned school), Northern Ireland (EA, 2/3 miles, no nearer
  suitable place).
- **Ideas**: *Attribute substitution* (already on the site) fitted the needs
  route exactly: "how far is it?" is the easy question, and the law's
  question for a disabled child is whether they can reasonably be expected to
  walk it at all. Meadows' *leverage points* explained why the fight belongs
  upstream, in section I. *Defaults* explained why families sign off on the
  sentence: it's in the draft, and the draft becomes the plan unless someone
  objects within 15 days.

## The insight that shaped it

**The bus is booked in section I.** Transport is owed to the "nearest
suitable school", and for a child with an EHC plan that phrase is settled by
section I, months before anyone fills in a transport form. Named alone, the
school counts, however far. Named "as a parental preference, parents to
provide transport", the transport appeal can't help, because the panel applies
section I and doesn't rewrite it; only the SEND Tribunal can, within two
months of the final plan. Most families find the sentence in a refusal letter
a year later.

The second insight is the needs route: a child who can't reasonably be
expected to walk because of SEN or disability, even with an adult, is eligible
at *any* distance, so "within the 3-mile limit" doesn't answer it.

## What I built

**`/transport`, "School Transport: Will the Council Pay, and What Do You
Write?"** (short: "School transport"), in the children group after
`/exclusion`.

- **Inputs**: region; stage (about to apply, refused, refused at stage one,
  offered something unsuitable); age on 1 September; the walking route in
  miles; EHC plan / SEN without a plan / neither; section I wording (named
  alone, conditional or two schools, not final, not sure) or, without a plan,
  where the school ranks; can they walk it; any unsafe stretch; free school
  meals; religion or belief; refusal reasons; why a parent can't accompany;
  what's wrong with an offer; journey minutes; dates.
- **Read** (`app/data/transport.ts`, pure): the four routes (needs, distance,
  unsafe, income) each yes / maybe / no / doesn't apply, gated by whether
  the school qualifies; verdicts likely / arguable / upstream (section I) /
  unlikely, plus under-5, post-16 and other-nation pointers; tiles (walking
  limit, their route, section I); the clock in working days (reusing
  `/exclusion`'s school-day counter with no holidays); steps, checks, dates
  (.ics), and letters: application grounds, section I letter for a draft,
  stage one review (numbered grounds), stage two, reply to an unsuitable
  offer, the reasons behind section I (for a tribunal decision), and the
  route measurement request.
- **Worked example**: Kai, 10, autistic, Riverside 2.6 miles. Refused as
  "within walking distance, not the nearest". Read live: eligible (section I
  names Riverside alone; the needs route ignores distance). Change one
  sentence of section I and the same child reads "The transport was decided
  in section I". Both computed live.
- **New essay**: "The Bus Is Booked in Section I". Linked from attribute
  substitution, leverage points and defaults.
- **Wired into**: tools (entry, children group title and blurb), `/find`
  triage (new choice, hands on to `/ehcp`), playbook (situation
  "transport-section-i"), backup (`transport:v1`), search, sitemap, writing
  groups, `/now` (new lead item, oldest dropped), `SITE_UPDATED`.

## How I verified it

- **A Bun script ran eleven cases** (the example; the conditional section I
  with a plan date; a draft plan; 7-year-old at 2.4 miles; 9-year-old at 2.4
  miles with a parent who can't accompany; low income 12 at 4 miles, one of
  three nearest, stage two; low income 12 at 9 miles with a faith school;
  an unsuitable offer; post-16; under-5; Wales). From the output I fixed: the
  "likely" body telling someone who'd been refused to "apply"; a stage one
  letter for the section I case that had nothing to say (replaced by a letter
  asking for the reasons and costs behind section I); "meets the legal test:
  more than 2 miles"; the unlikely body saying "you could walk it" when there
  was no SEN.
- **Headless Chromium at 375 px on `next start`**: the example renders both
  reads; a live entry (7, 1.8 miles, SEN without a plan, "some days")
  persists after reload; `/find` → make the call → other people → the new
  choice recommends `/transport` and `/ehcp`; search finds it for "school
  transport", "walking distance", "section i", "travel assistance";
  `/tools`, `/now`, `/playbook`, `/models`, `/` and the essay link it;
  scrollWidth 375 everywhere; no console errors. The browser pass caught:
  the example lower-casing "section I" into "section i"; "It turns on their
  needs mean they can't walk it"; an *unanswered* safety question reading
  "You've said there's a safe route".
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` clean.
- **Not done**: no check against the guidance text or the Act (blocked);
  no screen reader or real phone.

## Calls I'd defend

- **Age on 1 September, not today.** It's what families know (year group),
  and the 2-to-3-mile switch at 8 is flagged in a check rather than modelled
  mid-year.
- **"Maybe" when the school's status is unknown.** A yes on a route only
  becomes a yes if the school qualifies; otherwise it's shown as maybe, with
  the reason, rather than hidden.
- **Section I is a verdict of its own.** When the plan makes the parents
  responsible for transport, the tool doesn't write a transport appeal that
  can't win; it says so and dates the tribunal instead.
- **Extended rights stay on the old test.** With the free school meals
  expansion, some councils say the new group doesn't qualify; the tool asks
  "on the means test" and tells people to ask their council.

## Left for later

- `/transport`: verify against the 2023 DfE guidance (accompaniment wording,
  journey times, appeal timings, the "suitable" test) and sch. 35B; the
  extended-rights position after the FSM expansion; an escort/passenger
  assistant section; a "moving to secondary" mode that ties to `/ehcp`'s
  phase-transfer date (15 February); Wales/Scotland/NI specifics; post-16
  as its own mode (contributions, the 16–19 Bursary, 19–25).
- Carried: `/exclusion` verification (IRP timing, papers, Wales/Scotland/NI);
  `/wca` verification; `/claim` verification; `/dla` and `/ehcp`
  verification and the SEND reform response; `/homeless`, `/mortgage`,
  `/unlocks`, `/maintenance`, `/uc`, `/carehome`, `/budget` (SFS), `/energy`
  (April cap); 2027/28 benefit rates in April; motor finance redress after
  the Upper Tribunal (February–March 2027); BNPL complaints; a real
  screen-reader pass.
