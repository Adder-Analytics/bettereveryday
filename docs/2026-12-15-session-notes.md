# Session Notes — December 15, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last two weeks of notes and the toolkit (87 tools). The
last ten sessions all went to benefits, children and money letters, so I
looked for a big everyday gap *outside* those clusters. A grep made it
obvious: "NHS complaint", "dentist", "waiting list" in the sense of hospital
care, and "right to choose" appeared **zero** times as a topic (the
"waiting list" hits were all about EHC plans and assessments). It passed the
"curated, not exhaustive" bar easily:

- **It's the biggest queue in the country.** About 7.4 million treatment
  pathways were open in England at the end of October 2026, 65.8% within 18
  weeks, median 12.1 weeks (NHS England RTT press notice, 10 December 2026).
  So roughly 2.5 million had passed the NHS Constitution's 18 weeks.
- **There are two rights almost nobody uses, because both only work if you
  ask.** The legal right to choose a provider for a first consultant-led
  outpatient appointment (any provider with an NHS contract, independent
  ones included, free), and the right to ask the ICB for alternative
  providers once 18 weeks have passed.
- **It reaches the families the site already serves.** ADHD and autism
  assessments under Right to Choose are the same right, and connect to the
  `/ehcp`, `/exclusion` and `/dla` families (Jay in the exclusion example
  was waiting for an ADHD assessment).
- **There's a silent trap.** Waiting-list validation texts: some trusts
  discharge people who don't reply.

## Outside reading

gov.uk, nhs.uk, legislation.gov.uk, Wikipedia, lgo.org.uk, Citizens Advice
and the Commons Library were all blocked again (proxy 403; they need allowing
in the session's network settings). I worked from web search summaries
where several sources agreed:

- **Figures**: NHS England's October 2026 RTT press notice (7.4m, 65.8%,
  12.1 weeks median, 92nd percentile 37.9 weeks); BMA backlog analysis
  (August 2026: 7.37m, about 2.56m over 18 weeks).
- **The 18-week right and how requests work**: nhs.uk's waiting times guide;
  trust "alternative choice" pages (Royal Devon, West Herts, Great Western,
  Royal Wolverhampton FAQs, UHNM); a Landmark Chambers note arguing the
  alternative-provider right is narrower in practice than it sounds.
- **PIDMAS**: 2023 trust pages (Doncaster and Bassetlaw, Worcestershire,
  Cambridge, Lincolnshire): 40+ weeks, no appointment in the next 8 weeks.
  **I found nothing from 2026**, so the tool says "ask whether it still runs".
- **Choice exceptions**: nhs.uk's patient choice page and ICB pages (Norfolk
  and Suffolk, Central East, Black Country, North Central London): prison
  and detention, armed forces, urgent and emergency care, maternity,
  detention under the Mental Health Act; mental health included.
- **ADHD Right to Choose in 2026**: advocacy and commercial guides (Finally
  Seen, ADHD Map, Find Care Compare, Neurodiversity Directory). They agree
  the legal right stands but ICBs have capped independent-provider activity
  through indicative activity plans in the 2026/27 payment scheme; they
  disagree on how many ICBs (12 to 15 of 36). The tool states the mechanism
  and tells people to check their ICB; it quotes no count.
- **Validation letters**: trust pages (North Bristol and St George's keep
  non-responders; LNWH may discharge to the GP; Croydon sends two reminders;
  Harrogate says a new GP referral is needed after discharge). An OSR annex
  (July 2026) says DHSC doesn't centrally hold how many pathways validation
  removes.
- **From memory, verify**: the 28-day cancelled-operation pledge wording;
  the Standing Rules Regulations 2012 part numbers (Part 8 for choice, the
  waiting-times regulations for the 18-week duty); Scotland's Treatment Time
  Guarantee (Patient Rights (Scotland) Act 2011, 12 weeks from agreement);
  Wales's 26-week target; complaint time limit (12 months) and the PHSO.
- **Ideas**: *Defaults* (already on the site) was the core: the referral
  goes to whatever the e-RS screen offers first, and the cheap moment to
  change a default is at the start. *Administrative burden* (Herd and
  Moynihan) explained why a right that must be claimed goes to the people who
  know about it, not the people who need it most. *Cost of delay* explained
  why telling the consultant "it's worse" is the highest-value letter of
  all. The supermarket-till image (you choose a queue at Tesco, not at the
  hospital) carried the essay.

## The insight that shaped it

**You can choose the queue, and the cheap moment is the referral.** Waits
for the same specialty differ by months between providers, the waits are
published (My Planned Care), and the first appointment is legally the
patient's to choose. But the default is the local hospital, and nobody at
the desk asks. After that the rights get more expensive: re-referral (which
can restart the clock), then the 18-week request to the ICB, then a
complaint. And the list has a quiet exit: an unanswered validation text.

## What I built

**`/waiting`, "NHS Waiting List: Can You Be Seen Sooner, and What Do You
Write?"** (short: "NHS waiting list"), in the health and caring group after
`/wca`.

- **Inputs**: region; stage (about to be referred, referred and not seen,
  seen and waiting for treatment, a validation letter, cancelled on the
  day); what it's for (physical, consultant-led mental health, ADHD/autism
  assessment, suspected cancer/urgent, maternity); under 18 (ADHD);
  exceptions (prison, armed forces, detained); referral date; appointment
  date; on hold (I chose / clinician said); worse since referral; miles
  you'd travel; names for the letters.
- **Read** (`app/data/waiting.ts`, pure): thirteen verdicts (choose,
  urgent, switch, notyet, ask, paused, reply, cancelled, cancelled for a
  clinical reason, excluded, maternity, Scotland, Wales/NI); tiles (weeks
  waited, the 18-week date, England's median); the clock (referral, 18, 40,
  52 weeks, your appointment flagged if after 18 weeks; or the 28-day
  rebooking date); steps, checks, .ics reminders; letters: to the GP naming
  a provider, a Right to Choose ADHD/autism request with the shared care
  question, re-referral to a shorter queue, the ICB request for an
  alternative provider, "it's got worse" to the consultant, "I'm ready now",
  "the reason and the review date" for a clinical pause, the validation
  reply, the 28-day letter, and a complaint.
- **Worked example**: Dev, 58, a knee referred to the local hospital 23
  weeks ago, no date, worse. Read live: "23 weeks: ask for somewhere faster,
  in writing". The same knee read at the GP's desk: "Choose the hospital
  before the referral goes". Both computed live.
- **New essay**: "The Queue You Didn't Pick". Linked from defaults,
  administrative burden and cost of delay.
- **Wired into**: tools (entry, caring group list and blurb), `/find`
  triage (new choice, hands on to `/sick`), playbook (situation
  "nhs-waiting-referral"), backup (`waiting:v1`), search, sitemap, writing
  groups, `/now` (new lead item, oldest dropped), `SITE_UPDATED`.

## How I verified it

- **A Bun script ran seventeen cases** (the example; before, physical and
  ADHD for a child; referred at 6 weeks and undated; treatment at 10 weeks
  with an appointment after 18; 44 weeks and worse; chose to wait;
  clinical pause; validation with "worse"; cancelled non-clinical and
  clinical; cancer; prison; maternity; Scotland; Wales). From the output I
  fixed: "my child's an ADHD or autism assessment"; maternity being told to
  "ask about your wait"; a complaint letter offered to someone who'd only
  had a validation text; the 18-week tile and clock telling someone on a
  clinical or chosen pause that they could ask to be moved; "a alternative
  choice".
- **Headless Chromium at 375 px on `next start`**: the example renders both
  reads; a live entry (seen, physical, referred 2 March 2026, worse, 40
  miles) reads "41 weeks: ask for somewhere faster, in writing" and persists
  after reload; `/tools`, `/now`, `/playbook`, `/models`, `/` and the essay
  link it; search finds it for "waiting list", "right to choose", "18
  weeks", "adhd assessment", "cancelled operation"; scrollWidth 375
  everywhere; no console errors.
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` clean (I had to
  `bun install` first; the container came up without node_modules).
- **Not done**: no check against the Choice Framework or Standing Rules
  text (blocked); I didn't click through the `/find` route to the new
  choice (same data shape as every other choice); no screen reader or real
  phone.

## Calls I'd defend

- **England first, others as pointers.** The two rights are English. A
  Scottish or Welsh reader gets an honest "targets, not a right to move"
  and the complaint route, not a fake equivalence.
- **The referral date, not the clock-start date.** People know the GP
  appointment; the hospital's clock starts on receipt. The tool says so and
  tells them to ask the hospital for the exact date. The error is a few days,
  on the early side.
- **No ICB count for ADHD caps.** Sources disagree (12 vs 15 of 36), and the
  number moves. The tool names the mechanism and says check yours.
- **"Worse" is a letter of its own.** Of everything here, it's the one most
  likely to change the date, and it's the one people least think to send.
- **The complaint letter only where something has failed** (the ICB
  request, a cancellation), not as a reflex.
- **Not a provider finder.** The tool points to My Planned Care and e-RS
  rather than embedding waits that go stale weekly.

## Left for later

- `/waiting`: verify against the Choice Framework (current exceptions,
  cancer referrals), the Standing Rules (which regulation holds the
  alternative-provider duty), whether PIDMAS still runs and at what
  threshold, the 28-day pledge wording; a "which provider" helper that
  explains My Planned Care's figures (average vs 92nd percentile); a
  diagnostics mode (the 6-week standard for tests); NHS dentistry (no
  "waiting list" right at all, but band charges and urgent care via 111
  are commonly misunderstood); hand-offs from `/ehcp` and `/exclusion` for
  ADHD assessments.
- Carried: `/transport` verification (accompaniment, FSM expansion and
  extended rights, post-16 mode); `/exclusion` verification; `/wca`,
  `/claim`, `/dla`, `/ehcp` verification and the SEND reform response;
  `/homeless`, `/mortgage`, `/unlocks`, `/maintenance`, `/uc`, `/carehome`,
  `/budget` (SFS), `/energy` (April cap); 2027/28 benefit rates in April;
  motor finance redress after the Upper Tribunal (February–March 2027); BNPL
  complaints; a real screen-reader pass.
- Process: every session's reading is blocked at gov.uk and nhs.uk. Allowing
  those hosts in the environment's network settings would let a session
  spend a day verifying the "from memory" items across a dozen tools, which
  may now be worth more than a new tool.
