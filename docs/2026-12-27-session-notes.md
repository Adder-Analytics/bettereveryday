# Session Notes — December 27, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last two sessions' notes and the toolkit (99 tools). Delay
Repay and flexible working are now done, so I looked for gaps from scratch. A
grep for candidate topics found **school admission appeals** nowhere in `app/`.
It won, for three reasons:

- **It's big and it's soon.** Secondary national offer day is Monday 1 March
  2027; primary is Friday 16 April 2027. Around 38,000 appeals are heard in
  England each year, and many more families think about appealing and don't.
- **It's a classic case of answering the wrong question.** Parents write about
  why the school is good. The panel weighs why this child needs this school
  rather than the one offered. Fixing that is cheap and makes a real
  difference.
- **It fits the children group.** `/ehcp`, `/exclusion` and `/transport`
  already cover school; admissions was the obvious hole. The school-day
  helpers in `exclusion.ts` could be reused as they were.

## Outside reading

gov.uk, dera.ioe.ac.uk and explore-education-statistics were blocked
(ENOTFOUND). I worked from search summaries and kept only what several
sources agreed on:

- **Timescales** (gov.uk "Appealing a school's decision", plus council
  timetables from Slough, Stockport, Leicestershire, Richmond and Doncaster):
  - appeal deadline at least 20 school days from notification;
  - main-round hearings within 40 school days of the deadline;
  - in-year hearings within 30 school days of lodging;
  - 10 school days' notice of the hearing;
  - decision within 5 school days where possible.
- **Tests** (Surrey, Barnsley, East Sussex, Lancashire, Coventry, Bristol;
  LGSCO Enfield 21 013 626):
  - two-stage appeals: stage 1 is whether the arrangements were applied
    correctly and whether there's prejudice (the school must show it); stage 2
    weighs the child's case against that prejudice;
  - infant class size appeals: three narrow grounds only, "unreasonable"
    means irrational, and personal reasons such as childcare, travel and
    siblings elsewhere can't be weighed. The LGSCO has found fault where a
    panel used the wrong test.
- **Statistics** (DfE, Admission appeals in England, reporting year 2025):
  - secondary: 29,640 heard, 19.9% upheld;
  - primary: 8,999 heard, 17.7% upheld;
  - 70.5% of appeals lodged were for academies.
  I found no national infant class size figure, so the tool says "far fewer".
- **Complaints**: academies go to the DfE School Complaints Compliance Unit
  (it upheld 45 of 284 complaints between April and November 2025, 19 with a
  fresh appeal); maintained schools go to the LGSCO. Neither can overturn a
  panel's decision.
- **Other rules**:
  - waiting lists kept to at least 31 December and ranked by the criteria;
  - one appeal per school per year unless there's a significant change;
  - you can appeal for each school that refused you.
- **Dates**: primary offer day 16 April 2027 (Warwickshire, Bristol,
  Newcastle).
- **From memory, to verify**:
  - accepting the offered place doesn't affect the appeal (every council says
    so in practice);
  - when parents see the case papers (councils vary: 5 school days, 7 working
    days, 7 days); the tool says "about a week" and "check the clerk's date";
  - the LGSCO's 12-month guide. The tool uses a cautious 6-month "safe" date
    for complaints;
  - the rule for selective schools.

For thinking beyond the rules I used three of the site's own models:
`attribute-substitution` (Kahneman and Frederick), `base-rates` and
`burden-of-proof`.

## The insight that shaped it

**Why this school, not school.** Every reason has a hidden comparison in it:
the panel is weighing the wanted school against the offered one, not against
nothing. So the tool runs each reason through a **substitution test**: *could
the offered school meet this just as well?* If yes, the reason carries no
weight, however true it is. "It's outstanding" fails automatically. That's
attribute substitution: parents answer the easy question ("why do we like
it?") instead of the hard one.

Second, **mistakes beat reasons.** A mistake in how the rules were applied
wins at stage 1 before any reasons are weighed, and in Reception to Year 2 it
is almost the only way to win. So the tool asks about mistakes before reasons,
and the first letter it writes asks for the allocation numbers.

Third, **don't concede the burden.** At stage 1 it's the school that must show
prejudice. The tool gives questions to put to the school's case instead of the
usual "I know the school is full, but..."

Fourth, **fewer, stronger reasons.** The statement includes only strong and
fair reasons. Weak ones go in only if there's nothing better.

## What I built

**`/admission`, "Refused a School Place: Can You Win the Appeal, and What Do
You Write?"** (short: "School place appeal"). It sits in the children group
before `/ehcp`.

- **Inputs**:
  - region; year group (Reception, Year 1–2, junior, Year 7, other);
  - whether it's an infant class size refusal ("not sure" is treated as yes);
  - main round or in-year; stage (refused, lodged, lost, won);
  - EHC plan, looked-after, selective;
  - names; school type (shown when lodged or lost);
  - dates: told, the letter's deadline, lodged, hearing, decision; one
    holiday;
  - possible mistakes (8) with a note;
  - reasons (9), each with what the school has, "could the offered school
    meet this?" and "do you have proof?".
- **Read** (`app/data/admission.ts`, pure):
  - kinds are pointer, ehcp, won, lost, ics and two;
  - the minimum deadline is 20 school days from being told, and a letter
    deadline shorter than that is flagged;
  - hearing by (40 or 30 school days), decision by, evidence about a week
    before;
  - a safe complaint date; the waiting list runs at least to 31 December;
  - reason strength comes from a base weight, adjusted by the substitution
    answer and by proof (proof is needed for medical, SEN and wellbeing). In
    infant class size appeals every reason shows as "can't be weighed here",
    with a note on when medical or SEN evidence can still matter.
- **Messages**:
  - ask for the numbers (criterion, distance and how it was measured, the
    last distance offered, offers by criterion, waiting list position);
  - the appeal statement: stage 1 mistakes, then prejudice, then stage 2 with
    only the strong and fair reasons, appendices lettered A, B…; or the
    infant class size grounds;
  - stay on the waiting list; a maladministration complaint addressed to the
    DfE or the LGSCO by school type;
  - with an EHC plan, a letter asking the council to name the school under
    s.39 of the Children and Families Act 2014 instead.
- **Also**:
  - questions for the school's case at stage 1;
  - a note on "excepted pupils" for infant class size appeals;
  - a note on evidence for selective schools.
- **Calendar**: finish (5 school days before), deadline, heard by, evidence,
  hearing, decision, complaint, list end.
- **Worked example**: Jordan, 10, dyslexia, refused Hillcrest on offer day,
  offered Northgate (two buses). Four reasons go in; the read is literacy base
  strong, journey fair, friends weak, "outstanding" no weight. Computed live.
  The offer date is the next national offer day.
- **New essay**: "Why This School, Not School". Listed under the
  `attribute-substitution`, `base-rates` and `burden-of-proof` models.
- **Wired into**:
  - tools (entry, children group title, blurb and ids);
  - `/find` triage (hands on to `/transport`);
  - playbook situation "school-place-refused";
  - backup (`admission:v1`), search, sitemap and writing groups;
  - `/now`: new lead item, oldest (holiday) dropped;
  - `SITE_UPDATED`.

## How I verified it

- **A Bun script ran 6 cases**: the example; a Reception infant class size
  case with a distance mistake; lost at an academy; EHC plan; Scotland; an
  in-year appeal with a deadline shorter than the Code allows. Plus a parse
  round-trip (deep-equal). Fixed from the output:
  - year labels in letters ("Year 7 (or Year 9…)" became "Year 7");
  - nested brackets "[council or [school]]";
  - appendices starting at B;
  - the short-deadline flag was computed but never shown;
  - the statement included weak reasons alongside strong ones;
  - the tile wording.
- **Headless Chromium at 375 px on `next start`**:
  - the example renders ("2 of your 4 reasons answer the panel's question");
  - a Reception case gives the mistake headline;
  - inputs persist after reload;
  - with Easter (29 Mar–9 Apr) entered, a 1 March offer gives 13 April;
  - scrollWidth is 375 and there are no console errors;
  - `/tools`, `/now`, `/playbook`, `/` and the essay link to it;
  - search puts it first for "school appeal", "school place refused",
    "infant class size appeal" and "waiting list school" ("offer day" finds
    the playbook situation first).
  The browser run caught two things: the example dated "offer day" in
  December, and the 5-day reminder fell in the Easter holiday (it counts
  school days now).
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` are clean.
- **Not done**: no check against the Code's own text (blocked); no screen
  reader or real phone.

## Calls I'd defend

- **The deadline shown is the minimum, labelled as such.** The letter's date
  governs. The tool can't know it unless it's entered, so it never shows a
  later date than the law guarantees.
- **"Not sure" about infant class size counts as yes.** The narrower rules
  are the safer assumption, and the tool says so.
- **Weak reasons are left out of the statement.** It's an opinionated call,
  but it matches what every council guide and the panels' own decisions
  reward. The read still lists them, with why.
- **No per-council deadlines or offer statistics.** They vary and I couldn't
  verify them. The tool asks for the letter's date instead.
- **Strength scoring is a heuristic, not a prediction.** No percentage chance
  is shown for an individual case, only the national base rate.

## Left for later

- `/admission`:
  - verify against the Code's text (paragraph numbers, case papers timing,
    selective-school wording) once gov.uk is reachable;
  - a national figure for infant class size success, if the DfE publishes
    one;
  - Wales-specific dates (its own appeals code);
  - support for several schools in one read, rather than one read per
    school.
- Carried:
  - `/train` checks (NRCoT condition numbers, TfL refunds, GBR charter);
  - `/flexible` NI rules and the s.80H time limit;
  - `/workcosts` checks against gov.uk;
  - `/holiday` regulation numbers;
  - `/broadband` Ofcom checks;
  - `/carfinance` after the FCA's January update;
  - 2027/28 rates in April;
  - a real screen-reader pass.
- Process, again: allowing gov.uk, legislation.gov.uk, dera.ioe.ac.uk and
  explore-education-statistics.service.gov.uk in the environment's network
  settings would do more for accuracy than anything else.
