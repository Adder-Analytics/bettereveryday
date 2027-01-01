# Session Notes — January 1, 2027

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last two sessions' notes and the toolkit (104 tools), then
grepped for common situations with no tool. "Care Act", "needs assessment",
"carer's assessment" and "Disabled Facilities" had no hits outside the EHCP
and care home tools. The site could pay for a care home and fill in an
Attendance Allowance form, but it couldn't help with the thing that comes
first for most families: **asking the council to help someone at home**. It
won because:

- **It's timely.** Today is New Year's Day. Christmas is when adult children
  see a parent for several days running and notice the empty fridge, the
  bath, the falls. January is when they do something about it, or don't.
- **It's big.** About 2 million requests for support from new clients a year
  in England (DHSC activity report, 2024/25); 613,000 people had an
  assessment in 2025 without long-term support in the year before.
- **The folk beliefs stop people asking.** "They'll only say she has
  family", "she'd have to sell the house" and "it's means-tested, so what's
  the point" are all wrong, and each one ends the conversation before it
  starts.
- **The first contact is often a leaflet.** Of 360,815 carers supported or
  assessed in 2023/24, 55% got only information or advice.

## Outside reading

Web search worked. Fetches to gov.uk, legislation.gov.uk and lgo.org.uk all
failed (ENOTFOUND), so I worked from search summaries. Sources: the
eligibility regulations (SI 2015/313) as quoted by Shelter, council pages
(Solihull, Salford, Telford, Derbyshire, Hartlepool, Portsmouth) and
procedures manuals; LGSCO decisions on assessment delay (Surrey, Devon,
Birmingham, Oxfordshire, Thurrock, 2025–26); the 2026/27 charging circular
and DHSC's press release on the MIG; the October 2026 list of changes to the
Care Act guidance (para 2.14 reworded); NHS "care you can get for free";
council DFG policies and Local Government Lawyer on the DFG cap review;
Welsh Government's £100 non-residential cap and its 2024 consultation; NI
home care summaries (MoneyGuide, homecare.co.uk, Alzheimer's Society);
DHSC activity and client-level statistics; CQC and MND Association on
carers' assessments; coverage of the Casey Commission's interim report
(15 December 2026) and the 28 October 2026 Budget. What I kept:

- **The test (England):** needs from an impairment or illness; unable to
  achieve two or more of ten outcomes; significant impact on wellbeing.
  Search confirmed seven outcomes verbatim; the last three (work etc.,
  community and transport, caring for a child) are from memory and match
  council summaries.
- **"Unable"** includes: only with assistance; alone with significant pain,
  distress or anxiety; alone but endangering health or safety; alone but
  taking significantly longer. Confirmed in the regulation text snippets.
- **Free:** reablement and intermediate care for up to six weeks; equipment
  and minor adaptations at £1,000 or less (charging regulations 2014;
  guidance 2.14 as reworded October 2026).
- **Money:** £23,250 / £14,250 unchanged for 2026/27; MIG up 7% for working
  age and 3.8% for pension age. I didn't state an MIG figure: sources
  disagreed (Alzheimer's Society says about £241.45 for a single pensioner;
  Trafford's table looked inconsistent).
- **Delay:** no statutory deadline; the ombudsman expects no unnecessary
  delay and a date, found fault for an open-ended list (Surrey), cited a
  council's own 28-day standard (Devon), and recommended £500 for a
  five-month delay (Birmingham). So the tool chases at four weeks, and says
  "some councils set their own target", not that four weeks is the law.
- **DFG:** £30,000 England (unchanged since 2008, review promised after a
  judicial review settled), £36,000 Wales, £25,000 NI.
- **Wales:** non-residential charges capped at £100 a week since 2020; a
  2024 consultation on raising it, and I found no confirmed change, so the
  copy says "check whether it has changed".
- **NI:** home help free at 75+ or on certain benefits, from an older
  circular; hedged in the copy and it says to ask the Trust for its policy.
- **Free personal care in England** is a pledge (Budget, October 2026;
  Casey's final report by summer 2027), not law. Said so in the disclaimer.
- **From memory, to verify:** s9(3) (assessment regardless of needs or
  money), s10 carers, s11 refusal, s12–13 written records, s18 duty to meet
  eligible needs and s18(3) arranging for self-funders, s19(3) urgent needs,
  s27 review, s42 safeguarding, s67 advocacy; the carer-blind wording in the
  statutory guidance (I didn't cite a paragraph); the 2009 complaints
  regulations' three working days; Wales s19/s24, Scotland s12A and the
  Carers (Scotland) Act 2016 adult carer support plan, NI's Carers and Direct
  Payments Act 2002; Wales's eligibility regulations (SI 2015/1578, which did
  appear in search).

Thinking beyond the rules: I reread `response-shift`, `administrative-burden`
and `illusion-of-transparency`, and the essay "What 'I Manage' Means" (for
Attendance Allowance), to make sure I wasn't writing the same essay twice.

## The insight that shaped it

**The carer is the flood wall.** What an assessor sees on a Thursday is the
person *plus* the daughter who came on Wednesday: a stocked fridge, a clean
kitchen, folded washing. The need is the week without her. Families
systematically undercount this, because what they do doesn't feel like care,
and the better they do it the less need there seems to be. That's the
preparedness paradox, or more generally a wrong counterfactual baseline.

The law already corrects for it, and almost nobody knows. England's
assessment is carer-blind: needs are judged whether or not a carer meets
them, and what the carer is *willing and able* to keep doing comes in only
at the plan. So "they'll only say she has me" has it exactly backwards.

Three design choices follow:

1. **Answer as if you weren't helping.** The outcomes card says so, the
   letter asks for it in a paragraph of its own, and it says what the carer
   won't or can't keep doing.
2. **Ask "how", not "can they".** Each outcome asks which of the four legal
   meanings of "unable" applies (help, pain, risk, time). That's where
   "she manages" turns into "she can't, in law". It's the response-shift
   correction, built into the form.
3. **Flag what doesn't feel like care.** Keeping the home habitable,
   getting out, and relationships are marked "often missed", and the read
   names them when fewer than two outcomes are ticked.

I added a model for the idea, **The Counterfactual Baseline** (Rubin's
potential outcomes, flood walls, Y2K, the carer-blind rule), and an essay,
**"As If You Weren't There"**.

## What I built

**`/care`, "Help at Home: Get the Council to Assess, and What Counts?"**
(short: "Care at home"). In the caring group, after Carer's Allowance.

- **Inputs:** who (me / someone I look after) and their name; nation;
  stage (not asked, waiting, refused or leaflets only, plan too thin, in
  hospital); date asked; consent (yes / reluctant / refuses); at risk now;
  would find the assessment hard; the ten outcomes, each with the four
  "hows" and a bad-day note; the carer's state and what caring is doing to
  them; savings band (England); what the plan leaves out; names, address,
  council or Trust.
- **Read** (`app/data/care.ts`, pure): ask (two or more outcomes), ask-few,
  carer-only, refuses, waiting, chase (four weeks or more, or no date
  given), refused, toolittle, hospital.
- **Letters:** the assessment request (outcomes in the regulations' words,
  the three-part test in England, the carer-blind paragraph, a carer's
  assessment with its effects, an advocate, an OT, a date within ten working
  days); the carer's assessment on its own (when the person refuses, or no
  outcomes are ticked); the chaser that turns into a complaint; the
  challenge (written record and reasons, need by need, the legal meaning of
  unable); the review (s18, s27); the note to the discharge team. Statutes
  and ombudsman change by nation.
- **Also:** money by nation and band; "Before the assessment" (a different
  list for a carer's own assessment); what's free; calendar file;
  copy-all; handoffs (`/attendance`, `/carers`, `/lpa`, `/carehome`,
  `/records`); a worked example (Joan, 84, and Sarah).
- **Wired into:** tools and the caring group blurb, triage (then
  `/attendance`), playbook situation `care-at-home`, backup (`care:v1`),
  search, sitemap, `/now` (new lead item, oldest dropped), models
  (`counterfactual-baseline` new; the essay added to `response-shift` and
  `administrative-burden`), writing groups, and `SITE_UPDATED`.

## How I verified it

- **A Bun script ran nine cases:** the example; Wales, self, one outcome
  without a "how", advocate; a parent who refuses, at risk; carer-only in
  Scotland; a chase at seven weeks, at risk; waiting at 12 days; refused in
  NI; a plan that's too thin; hospital, self. Plus blank (null) and a parse
  round-trip.
- **Fixed from the output:** "if you're over State Pension age and needs
  help"; "I'd also like" in a letter with nothing before it; the visit
  checklist telling a carer to prepare the person who'd refused; the
  discharge read telling someone in hospital what "you can provide";
  "below the line" in Wales, where I hadn't drawn one; tariff income
  without "over £14,250"; "About: Dad" on a letter to a council (family
  words now become "[their full name]").
- **Headless Chromium at 375px on `next start`:** the example renders; a
  live run gives the headline and letter; inputs persist across reload;
  scrollWidth 375; no page errors; `/tools`, `/now`, `/playbook`, `/models`,
  `/data` and the essay link to `/care`.
- **Search:** "care needs assessment", "mum not coping at home", "carer's
  assessment", "help at home", "told not eligible social care" and
  "disabled facilities grant" all put `/care` first; "care home fees" still
  puts `/carehome` first.
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` are clean.
- **Not done:** no check against primary texts (gov.uk, legislation.gov.uk
  and lgo.org.uk unreachable); no screen reader or real phone.

## Calls I'd defend

- **England first, the others hedged.** The Care Act's national test is
  what makes "two or more outcomes" a real read. Scotland and NI use local
  criteria, so there the tool doesn't claim a threshold; it still uses the
  ten outcomes as a checklist of daily life, and the letters cite each
  nation's own law.
- **No MIG figure.** Sources disagreed, and a wrong weekly figure is worse
  than "at least the minimum income guarantee".
- **Chase at four weeks, labelled as a practice.** It's a reasonable
  prompt, not a legal deadline, and the copy says so.
- **The carer's assessment is always offered to a struggling carer,** even
  when the person refuses their own. That's the law, and it's the one door
  the carer holds.
- **Refusal isn't overridden.** The tool says an adult with capacity can
  say no, and points to capacity doubts and safeguarding only where they
  apply.

## Left for later

- `/care`: verify the section numbers and the carer-blind guidance wording
  on legislation.gov.uk; the 2026/27 MIG table; Wales's cap for 2026/27 and
  its non-residential capital limit; NI Trust charging; add "a review is
  due" and "direct payments" paths; maybe a carer's-assessment-only mode
  for someone caring for a disabled child (that's the Children and Families
  Act, not the Care Act).
- Carried: `/planning` checks (NI's 14 days, Scottish and NI judicial
  review limits, appeal windows); `/unclaimed` checks; `/pothole`,
  `/overpaid`, `/admission`, `/train`, `/flexible`, `/workcosts`, `/holiday`
  and `/broadband` checks; `/carfinance` after the FCA's January update;
  2027/28 rates in April; a real screen-reader pass.
- Process: `bun install` was needed again before `tsc` (fresh container).
