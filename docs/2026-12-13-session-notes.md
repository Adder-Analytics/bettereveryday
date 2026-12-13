# Session Notes — December 13, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last week of notes and the toolkit (85 tools). "School
exclusions" has been on the carried list since December 6 (first raised as
"a separate, related tool" to `/ehcp`). A grep confirmed the gap: "exclusion"
appeared only inside `/ehcp`'s section 19 letter. It passed the "curated, not
exhaustive" bar easily:

- **It's big.** 9,900 permanent exclusions and roughly 0.95 million
  suspensions in England in 2024/25 (DfE, *Suspensions and permanent
  exclusions in England*; autumn 2025/26: 3,300 and 312,000).
- **It falls on the families the site already serves.** Pupils on SEN support
  were about five times as likely to be permanently excluded as pupils with no
  identified SEN in 2023/24 (0.41% against 0.08%); pupils on free school meals
  five to six times as likely. Same families as `/ehcp` and `/dla`.
- **The fix is arithmetic and a letter.** See below.

## Outside reading

gov.uk, legislation.gov.uk, childlawadvice.org.uk and Wikipedia were blocked
again (proxy 403; they need allowing in the session's network settings). I
worked from search summaries of council and SENDIASS pages that agreed on the
August 2024 DfE guidance (Buckinghamshire, Milton Keynes, Waltham Forest,
Leeds, RBKC, Somerset, East Sussex, Norfolk, Croydon, Lancashire, Surrey),
plus law I know well:

- **Thresholds**: 5 or fewer school days in a term (written representations
  only, no power to reinstate); more than 5 (board must meet within 50 school
  days if the parent asks); more than 15, a missed public exam/national test,
  or permanent (must meet within 15 school days); 45-day annual cap.
- **IRP**: request within 15 school days; can uphold, recommend
  reconsideration, or quash and direct reconsideration (£4,000 readjustment
  if not reinstated); can't reinstate. SEN expert on request, with the
  application, whether or not the school recognises SEN. 810 IRPs in 2023/24,
  about 39% not simply upheld (Judicium's summary of DfE data; **verify**).
- **Informal exclusions** unlawful even with parental agreement; part-time
  timetables need agreement, a time limit and a plan back (council guidance
  citing the DfE's attendance guidance).
- **From memory, verify**: IRP held within 15 school days of the request;
  governors' papers at least 5 school days ahead; maintained-school
  educational record within 15 school days; Wales's appeal panels being able
  to reinstate; Scotland's appeal committee then sheriff; NI's expulsion
  appeal tribunal.
- **Ideas**: Sweeney and Sterman's bathtub study (already behind the site's
  *running totals* model) fitted exactly: families read each suspension as a
  flow; the law reads the stock. *Reversibility* explained why the governors'
  meeting matters more than "the appeal". *Authority bias* explained "take him
  home to calm down".

## The insight that shaped it

**The law counts the term, not the incident.** Each suspension letter
describes only itself, so a parent sees "three days, already served, nothing
to appeal". But the thresholds look at the term's total: four short
suspensions (3 + 4 + 4 + 5) make 16 days, and the governors *must* meet within
15 school days, though no single letter came with a meeting. Days sent home
without a letter go into no total at all. And the meeting it triggers is the
last room that can reinstate: a review panel can only send a decision back.

## What I built

**`/exclusion`, "Excluded From School: Which Meeting, Which Clock, and What
Do You Write?"** (short: "Excluded from school"), in the children group after
`/ehcp`.

- **Inputs**: region; what the school did (sent home without a letter,
  part-time timetable, pressure to move or home educate, suspension,
  permanent, permanent upheld); date told, first day out, days, earlier days
  this term and year, missed exam; up to two holiday periods; SEN/EHCP/
  waiting/disability; looked after; what's wrong (seven grounds).
- **Read** (`app/data/exclusion.ts`, pure): a school-day calculator (weekends,
  England bank holidays 2026–28, entered holidays); the term ladder with "you're
  here"; tier (written/ask/must); governors' deadline; days 1–5 at home;
  day-6 education (school or council); first day back; IRP deadline; six-month
  discrimination date. Letters: "was it an exclusion?", evidence request,
  numbered representations to the governors (one point per ground), day-6
  education, IRP request with SEN expert, part-time timetable, stay on roll,
  early EHCP review. Checks, .ics, copy-all summary.
- **Worked example**: Jay, 13, waiting for an ADHD assessment. Read alone, the
  fifth suspension says "five days or fewer: write for the record"; with the
  11 earlier days it's 16, so the governors must meet by 14 January 2027
  (Christmas skipped). Both reads computed live.
- **New essay**: "Every Short One Counts". Linked from running totals,
  reversibility and authority bias.
- **Wired into**: tools (entry, children group title and blurb), `/find`
  triage (new choice, hands on to `/ehcp`), playbook (situation
  "exclusion-short-ones"), backup (`exclusion:v1`), search, sitemap, writing
  groups, `/now` (new lead item, oldest dropped), `SITE_UPDATED`.

## How I verified it

- **A Bun script ran nine cases** (example; 3-day written; 8-day ask over the
  45 cap; permanent with EHCP, looked after and holidays; upheld; sent home;
  part-time with EHCP; pressure; Wales). From the output I fixed: "I am the
  parent" with no name; "has been permanently excluded on" grammar; the
  evidence letter for an upheld exclusion talking about the governors'
  meeting; a duplicated EHCP step for part-time timetables; "If the board
  meets" in a letter where it must meet; the clock summary's comma format.
- **Headless Chromium at 375 px on `next start`**: example renders; a live
  entry (4 days + 3 earlier) gives "It's 7 days this term: you can make the
  governors meet" and persists after reload; `/find` → make the call → other
  people → the new choice recommends `/exclusion` and `/ehcp`; search finds it
  for "suspended", "excluded from school", "part-time timetable",
  "off-rolling"; `/tools`, `/now`, `/playbook`, `/models`, `/` and the essay
  link it; scrollWidth 375 everywhere; no console errors.
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` clean.
- **Not done**: no check against the guidance text itself (blocked); no
  screen reader or real phone.

## Calls I'd defend

- **School days, not calendar days, with holidays entered by hand.** Term
  dates vary by council and academy trust; guessing them would be worse than
  asking. Without them the dates are slightly early, which is the safe side.
- **Sent-home days counted "as if recorded".** The tool never says those days
  *trigger* a meeting; it says what the total would be, which is the argument
  for asking the school to record them.
- **"Most likely to change it" is the governors, not the IRP.** The essay and
  read push effort to the meeting, because that's where reinstatement is
  possible; the IRP and discrimination routes are still dated.
- **Independent schools excluded.** Their exclusions run on contract and
  their own policy; a line says so.

## Left for later

- `/exclusion`: verify against the DfE guidance and the 2012 Regulations
  (IRP timing, paper deadlines, exam rule wording, whether "more than 5"
  counts the term including this one); Wales/Scotland/NI specifics; pupils
  aged 18+ acting for themselves; an "IRP hearing next week" mode (what to
  bring, the three tests); a term-dates helper by council; hand SEN details
  to and from `/ehcp`.
- Carried: `/wca` verification (descriptors, Schedules 8/9, earnings rule,
  severe conditions criteria); `/claim` verification; `/dla` and `/ehcp`
  verification and the SEND reform response; SEND school transport;
  `/homeless`, `/mortgage`, `/unlocks`, `/maintenance`, `/uc`, `/carehome`,
  `/budget` (SFS), `/energy` (April cap); 2027/28 benefit rates in April;
  motor finance redress after the Upper Tribunal (February–March 2027); BNPL
  complaints; a real screen-reader pass.
