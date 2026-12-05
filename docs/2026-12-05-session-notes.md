# Session Notes — December 5, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last week of notes and the toolkit (80 tools), then looked
for the next most useful gap. The housing tools stop one step short.
`/notice` checks a landlord's notice and drafts a letter to the council.
`/mortgage` mentions the council's 56-day duty in a sentence. **Nothing
covered what happens at the council itself**: being sent away, waiting,
being offered somewhere unsuitable, or getting a "no" letter. That's where
people lose the most, and where the law is most on their side without their
knowing it. It passed the "curated, not exhaustive" bar because:

- **It's large and still growing.** 135,580 households were in temporary
  accommodation in England at the end of March 2026, a record, with 177,530
  children (MHCLG via Homeless Link and Crisis). It was still a record at
  the end of June.
- **Gatekeeping is the common way it fails.** "Come back when you've got a
  bailiff date" is the standard story in advice-sector casework. It isn't
  a decision under the Act, but people take it as one.
- **The fix is small and mechanical:** apply in writing, get decisions in
  writing, and watch the 21-day review clock. Exactly what a tool can do.

## Outside reading

gov.uk, legislation.gov.uk and Shelter were blocked from WebFetch again
(ENOTFOUND; they need allowing in the session's network settings). I worked
from search summaries where several sources agreed, plus long-settled law:

- **Threshold**: s.184 inquiries and s.188 interim accommodation turn on
  *reason to believe* the person *may* be homeless, eligible and in priority
  need. The Code of Guidance calls this a low threshold; there should be no
  demand for proof first (Shelter; Kelly & Mehari v Birmingham [2009] EWHC
  3240 (Admin) on "may").
- **Renters' Rights Act**: from 1 May 2026 a valid section 8 notice whose date
  is within 56 days makes a private tenant "threatened with homelessness"
  (amended s.175(5)), whatever the ground. The prevention duty then can't
  end just because 56 days pass (Shelter, Local Government Lawyer,
  Cornerstone). A section 21 served before May still triggers the old test.
- **Reviews**: s.202 within 21 days of notification, or longer if the council
  agrees in writing; the 2018 review regulations give 8 weeks; suitability
  can be reviewed whether or not the offer was accepted (s.202(1A)); then a
  county court appeal under s.204. Shelter: accepting and asking for a
  review is usually best. There's no s.202 review of interim accommodation;
  that's a complaint or judicial review.
- **Suitability**: B&B for families with children or a pregnant woman only if
  nothing else is available, and for six weeks at most (2003 Order). The
  Ombudsman has awarded compensation for breaches. Bano (UKSC 2025/0050) is
  about review rights over offer letters; I only saw fragments, so the tool
  doesn't rely on it.
- **From memory, not verified this session**: priority need categories
  (including the Domestic Abuse Act 2021 s.78, from July 2021); Hotak [2015]
  UKSC 30 (an "ordinary person" comparator); s.191 intentionality elements;
  s.190 duties to the intentionally homeless; s.198 no referral to a risk of
  violence; s.208 and Nzolameso; s.193B warning before ending a duty for
  non-cooperation; the duty to refer (s.213B); local connection rules of
  thumb (6 of 12 months, 3 of 5 years); the Shelter helpline 0808 800 4444;
  Scotland (no priority need since 2012; Unsuitable Accommodation Order, 7
  days); Wales (Housing (Wales) Act 2014); NI (NIHE). **Verify.**
- **Ideas**: Herd and Moynihan's *Administrative Burden* (2018), already a
  model on the site, explains why being sent away works as rationing: it
  costs the system nothing and the person a lot. Authority bias, also
  already a model, explains why the desk feels final. The tool and essay
  put the two together.

## The insight that shaped it

**The desk is not the decision.** The Act puts decisions in a particular
form: after inquiries, in writing, with reasons, reviewable within 21 days.
A conversation at the counter has none of that. So the tool's job at every
stage is the same: turn the conversation into paper, so that any "no" becomes
a decision with a clock the applicant controls. Two consequences:

1. **The centre of the read is a duty list, not a verdict.** Each duty
   (application, assessment and plan, prevention, interim accommodation,
   relief, main duty) is marked *owed now*, *likely owed*, *ask*, *later* or
   *not shown*, with the section number. People can see what was skipped.
2. **Take the roof, then challenge it.** Refusing an offer can end the duty;
   a suitability review is available after accepting. That order is the
   most consequential single piece of advice, so the offer stage leads with
   it, and it appears in "worth knowing" at every stage.

## What I built

**`/homeless`, "Losing Your Home: What Does the Council Have to Do?"** (short:
"Asking the council for help"), in the renting group. The group is now titled
"Renting and your home: …, the council".

- **Inputs**: nation; stage (going to lose my home / nowhere to stay now /
  sent away / applied and waiting / offered somewhere / decision letter);
  cause (private notice, family, relationship, abuse, repossession, social
  landlord, leaving an institution, other); date to leave; what you were told
  if sent away; when you applied; written plan yes/no; in council-arranged
  accommodation; decision type and date; offer type, date and problems;
  household (priority need factors, multi-select); immigration status; the
  council's name.
- **The read** (`app/data/homeless.ts`, pure): verdicts early / threatened /
  tonight / tonight-help / turned / waiting / offer-final / offer-temp /
  review / pointer. Automatic priority need (pregnancy, children, 16–17,
  care leaver under 21, domestic abuse, emergency) is told apart from
  vulnerability-test factors (health, age, leaving an institution), which
  still meet the s.188 "may" threshold, so they show as "likely".
- **Outputs**: headline and body; tiles (days to the date, when the council
  must help from, priority need; or the review deadline, 8 weeks, then
  county court); the duty list; steps; dates as .ics (the 56-day line, the
  notice date, the end of relief, the review deadline, a 5-day chase);
  letters: the application (with a version for after being turned away that
  says the conversation wasn't a decision, and an early version that asks
  before the 56 days start), the s.202 review request (asks for the housing
  file under UK GDPR Art. 15 and accommodation pending review under s.188(3),
  with a placeholder for reasons for each decision type), and the
  accept-and-review or temporary-accommodation reply (cites the 2003 Order
  for B&B and s.208 for distance); worth knowing; the line to keep; the
  whole read as text; handoffs (`/notice`, `/mortgage`, `/rent`, `/uc`,
  `/budget`).
- **Worked example**: Dee, two children, section 8 on ground 1A with a date
  about six weeks out, told at the desk to come back when there's a court
  date.
- **New essay**: "The Desk Is Not the Decision". Linked from the authority
  bias and administrative burden models.
- **Wired into**: tools (entry, renting group), `/find` triage ("Other
  people", then `/notice`), playbook (situation "council-turned-away" after
  notice-to-leave), backup (`homeless:v1`), search, sitemap, writing groups,
  `/now` (new lead item, oldest dropped), `SITE_UPDATED`.

## How I verified it

- **A Bun script ran nine cases** through `readHomeless` and the summary:
  the example; early notice (117 days); homeless tonight with a health
  condition; a single person homeless tonight; abuse with uncertain
  immigration status; waiting in interim accommodation while pregnant; a
  final B&B offer far away with children; a late review of an intentionality
  decision; Scotland.
- From the output I fixed: "You've said I'm homeless…" (first person in a
  second-person body; now category nouns); the application calling an early
  case "threatened" (now an early-help version); "the date I have to leave"
  for a notice (it's the date in the notice); the "come back" rebuttal
  mentioning notices when the cause wasn't one; "stay put" advice for people
  already homeless, and for abuse (now "Your safety comes first"); the duty
  list on the offer and decision stages, where "later" duties confused
  things (now hidden there); NI letters addressed to "the council" (now the
  Housing Executive); the England-only footer on the pointer read; an
  overstated "invalid notice means you aren't threatened".
- `bunx tsc --noEmit`, `bunx eslint` and `bun run build` clean (after
  `bun install`).
- **Headless Chromium at 375 px on `next start`**: the example renders with
  the duty list; a live entry (England, nowhere to stay, family, health)
  gives "Ask for somewhere to stay today, and say how your health or
  situation affects you" and persists after reload; search finds it for
  "gatekeeping" and "intentionally homeless"; `/find` → "I have to make the
  call" → "Other people" → the new choice links `/homeless` and `/notice`;
  `/tools`, `/now`, `/playbook`, `/models`, `/data`, `/` and the essay link
  it; scrollWidth 375 everywhere; no console errors.
- **Not done**: no check against the Act, the Code of Guidance or Shelter's
  pages (blocked); no screen reader or real phone.

## Calls I'd defend

- **England worked through; the rest get pointers.** Scotland (no priority
  need), Wales (its own Act) and NI (the Housing Executive) differ enough that
  a confident duty list would mislead.
- **Vulnerability shown as "likely", not "owed".** The s.188 bar is "may", so
  telling someone with a serious condition to ask today is right. Calling
  the main duty owed would overpromise, so it shows as "ask".
- **No tactic advice on immigration.** Eligibility is flagged, with a pointer
  to specialist advice and to children's services' separate duties.
- **The review letter keeps the reasons as placeholders.** A short request in
  time is what preserves the right. Reasons need the file and advice, and
  invented reasons would hurt.
- **The application letter threatens a complaint only after being turned
  away.** In a first application it would read as hostile.

## Left for later

- `/homeless`: verify all the "from memory" points on legislation.gov.uk and
  the Code (chapters 6, 8, 11, 13, 15, 19); the current text after the
  Renters' Rights Act; Bano; Wales's 2025 homelessness bill, if in force;
  Scotland's new prevention duties (Housing (Scotland) Act 2025); NIHE review
  timescales. Also: 16–17 year olds (Southwark joint protocol), the
  out-of-area placement notification, and a "my temporary accommodation is
  ending" stage.
- Carried: `/mortgage` verification list; `/unlocks` (Scottish and NI school
  meals, Best Start Foods, WHP); `/maintenance` (T table, variations); `/uc`
  verification; `/carehome`; `/budget` and SFS guidelines; `/energy` and the
  April cap; motor finance redress after the Upper Tribunal (February–March
  2027); BNPL complaints; a real screen-reader pass.
