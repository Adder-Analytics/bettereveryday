# Session Notes — December 6, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last few days of notes and the toolkit (81 tools), then
grepped for gaps. The children group had a baby, childcare and maintenance.
**"EHCP", "special educational" and "SEND tribunal" appeared nowhere on the
site, and no earlier session had considered it.** It passed the "curated,
not exhaustive" bar easily:

- **It's huge and growing.** 718,800 children and young people had an EHC
  plan in January 2026, up 12.5% in a year; only 46.1% of new plans were
  issued within the 20-week limit in 2025 (DfE, *Education, health and care
  plans* 2026). About 25,000 SEND appeals were registered in 2024/25, up 18%
  (MoJ).
- **The gap between what families are told and the law is the widest on the
  site.** "Needs a diagnosis", "making progress", "the school must spend
  £6,000 first", "doesn't meet our threshold": none is in the Act. In
  2023/24, 11,007 of the 11,157 appeals the tribunal decided went the
  family's way (parliamentary answer HL4797); Schools Week (November 2026)
  put councils' wins at hearings at 1.7%.
- **The fix is mechanical:** a letter, a fixed timetable, and a two-month
  appeal clock. Exactly what a tool can do.
- **It's timely.** Phase-transfer plans (into reception, junior and
  secondary school) must name the new school by **15 February 2027**.

## Outside reading

ipsea.org.uk, gov.uk and legislation.gov.uk were blocked from WebFetch
(ENOTFOUND; they need allowing in the session's network settings). I worked
from search summaries where several agreed, council timelines (Surrey,
Bromley, Norfolk, Warwickshire, Essex via an Ombudsman decision) and
long-settled law:

- **Reform status**: the 2026 Schools White Paper proposes Individual Support
  Plans for most children and EHC plans only for the most complex needs. The
  consultation closed 18 May 2026; at early December no government response
  and no bill; ministers said "early in the new year", some reports say after
  the spring 2027 King's Speech. Reports say no change to existing plans
  before 2030. **Current law applies in full**, and the tool says so.
- **Timescales** (confirmed by several council pages): 6 weeks to decide on
  assessing, 16 to decide on issuing, 15 days to comment on a draft, 20 weeks
  to the final plan. Annual review: decision within 4 weeks of the meeting;
  final amended plan within 8 weeks of the proposed amendments, i.e. 12 weeks
  from the meeting ([2022] EWHC 493 (Admin), via Browne Jacobson).
- **From memory, not verified this session**: s.36(1) parent's right to
  request; the s.36(8) test; s.39 naming the requested school; s.33
  mainstream; s.42 absolute duty; s.44 reviews; s.51 appeals; s.55
  mediation; reg 18 phase transfer dates (15 February, 31 March post-16);
  appeal within 2 months or 1 month from a mediation certificate (reg 43?);
  the certificate within 3 working days and mediation within 30 days; no
  certificate needed for placement-only appeals; the plan maintained during
  a ceasing appeal; Code of Practice 9.69 (specify and quantify); s.19
  Education Act 1996; the tribunal's health and care recommendation powers;
  Contact's helpline 0808 808 3555; Wales (ALN Act 2018, IDPs, Education
  Tribunal for Wales, SNAP Cymru); Scotland (ASL Act 2004, CSPs, ASN
  Tribunal, Enquire); NI (statements, SEND Act (NI) 2016, SENDIST, SENAC).
  **Verify.**
- **Ideas**: three models already on the site fit together here. Authority
  bias (the SENCo and the crest sound like the rules), administrative burden
  (every "not yet" is a cost that selects on stamina; Herd and Moynihan) and
  base rates (a refusal's base rate on appeal is ~98% overturned). The new
  thought is the essay's: **a soft gate guarded like a hard one.** The Act
  sets a low "may" test at the entry, and harder tests later (issue, content);
  a system under budget strain pulls the later tests forward to week zero,
  where filtering is cheapest. Same shape as yesterday's homelessness tool
  ("reason to believe … may be"), which suggests a pattern worth naming on
  the site some day: English public law often writes its gates in "may".

## The insight that shaped it

**Two mays, and one clock.** At every stage the tool does the same two
things: set what you've been told beside the actual test, and set the
council's statutory deadline against today. So:

1. **The centre of the read is a clock, not a verdict.** Each stage shows its
   statutory steps (assessment: request → 6 → 16 → draft+15 days → 20 weeks;
   appeal: letter → mediation adviser → 2 months; review: meeting → 4 → 12
   weeks; transfer: review → 15 February / 31 March → September), each marked
   done, now, due, overdue, later or "said no", with its section.
2. **What you were told, answered.** Seven common claims (diagnosis, progress,
   £6,000 / graduated approach, the school's agreement, masking, age, a
   panel's threshold) each get the law in plain words, and the same answers
   in third person go into the reconsideration letter.
3. **Vague is a transfer of risk.** The draft stage leads with section F
   specificity, because s.42 makes whatever is specified enforceable.

## What I built

**`/ehcp`, "Support at School: Getting an EHC Plan, and When the Council Says
No"** (short: "An EHC plan for your child"), in the children group (now
"Children: a baby, childcare, support at school, and maintenance after
separating").

- **Inputs**: nation; stage (no plan yet / waiting / refused to assess /
  refused to issue / draft / final / support not delivered / annual review /
  school move / ceasing); age band; needs areas; out of school or reduced
  timetable; what you were told (multi); request, decision, draft and review
  dates; transfer type and year; draft/final problems; names for the letters.
- **The read** (`app/data/ehcp.ts`, pure): headline and body per stage, tiles
  (days to each deadline, or to appeal / 3 working days / 98%), the clock,
  steps, worth knowing, dates as .ics, the line to keep, the whole read as
  text, handoffs (`/carers`, `/unlocks`, `/childcare`, `/challenge`).
- **Letters**: the s.36 request; the chase (names whichever deadline passed);
  the mediation adviser email; "think again" with each reason answered; the
  draft response (section I naming, section F quantified, meeting); s.42
  missing provision; the review chase; the phase-transfer preference; keep
  the plan during a ceasing appeal; and a **s.19 letter** for any child out
  of school or on a part-time timetable, at any stage.
- **Late appeals**: if two months have passed, the headline, step and a note
  say lodge now with a reason (the tribunal can accept late appeals) or make
  a fresh request.
- **Worked example**: Sam, 9, mornings only, a two-year autism wait, refused
  for "no diagnosis / making progress / £6,000".
- **New essay**: "Two Mays". Linked from authority bias, administrative burden
  and base rates.
- **Wired into**: tools (entry, children group), `/find` triage ("Other
  people", then `/carers`), playbook (situation "ehcp-refused"), backup
  (`ehcp:v1`), search, sitemap, writing groups, `/now` (new lead item, oldest
  dropped), `SITE_UPDATED`.

## How I verified it

- **A Bun script ran twelve cases** through `readEhcp` and the summary: the
  example; a fresh request with two claims; waiting (late and on time); a
  draft with vague and missing provision; a final plan (school only);
  missing provision while out of school; a late annual review; a phase
  transfer; ceasing at 16+; a late refusal to issue; Wales.
- From the output I fixed: the refusal date and the computed 6-week date
  both shown as separate steps (now the "said no" step carries the letter's
  date); letters missing a blank line after "Dear SEN team,"; rebuttals in
  the council letter addressed to "your child" (now a third-person set); the
  draft letter's "Re:" line naming the *wanted* school as the current one;
  "the contents of the final plan" in the mediation email; a confusing
  mediation-certificate reminder; a redundant "by 15 February: 15 February
  2027"; a Wales step mentioning NI's Education Authority; "Ask for education
  now, not after the plan" shown to families who already have one; a
  late-appeal step still saying "in time"; an unsupported claim that legal
  aid is assessed on the child's means; an unsupported "six months" rule for
  fresh requests.
- `bunx tsc --noEmit`, `bunx eslint` and `bun run build` clean.
- **Headless Chromium at 375 px on `next start`**: the example renders with
  the clock; a live entry (England, draft, dates, "vague") gives "You have 15
  days: make section F specific and name the school" and persists after
  reload; search finds it for "refused to assess" and "ehcp"; `/find` → "I
  have to make the call" → "Other people" → the new choice links `/ehcp`;
  `/tools`, `/now`, `/playbook`, `/models`, `/data`, `/` and the essay link
  it; scrollWidth 375 everywhere; no console errors.
- **Not done**: no check against the Act, the Regulations, the Code or IPSEA
  (blocked); no screen reader or real phone.

## Calls I'd defend

- **England worked through; the rest get pointers.** Wales's IDPs, Scotland's
  CSPs and NI's statements differ enough that England's clock would mislead,
  so dates are hidden there.
- **The White Paper is a "worth knowing", not a headline.** Families are
  frightened by reform coverage; the useful fact is that none of it is law.
- **Appeal and reconsider in parallel, never instead.** Reconsideration
  doesn't stop the clock, and councils often concede once an appeal exists.
- **Parent voice only.** Young people over compulsory school age hold the
  rights themselves; the tool says so but writes letters as a parent. A
  young-person voice is on the list.
- **No "you'll win" language for the individual.** The 98% is shown as a base
  rate for decided appeals, with the wait named as a real cost.

## Left for later

- `/ehcp`: verify the "from memory" list on legislation.gov.uk and the Code
  (chapter 9) and IPSEA; regulation numbers for appeals and ceasing; whether
  the government response or bill lands (likely early 2027) and what it does
  to the tribunal's power to name a school; a young-person voice for the
  letters; school exclusions (a separate, related tool); school transport
  for children with SEND; EOTAS; DLA for children (no tool covers it yet:
  a strong next candidate).
- Carried: `/homeless` verification list; `/mortgage` verification;
  `/unlocks` (Scottish and NI school meals, Best Start Foods, WHP);
  `/maintenance` (T table, variations); `/uc` verification; `/carehome`;
  `/budget` and SFS guidelines; `/energy` and the April cap; motor finance
  redress after the Upper Tribunal (February–March 2027); BNPL complaints; a
  real screen-reader pass.
