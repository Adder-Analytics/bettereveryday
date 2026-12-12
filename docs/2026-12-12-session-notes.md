# Session Notes — December 12, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last week of notes and the toolkit (84 tools), then
grepped for gaps. The carried list has named "UC health element / WCA form
(big, but its figures are volatile)" for weeks. A grep confirmed the gap:
"UC50" appeared **zero** times; "limited capability" six, all side notes
(`/unlocks`' prescription line, `/uc`'s LCWRA constant, `/challenge`'s
"found fit for work" reason). `/pip` and `/dla` help people fill in a
disability form; nothing helped with the form far more people on Universal
Credit actually get. It passed the "curated, not exhaustive" bar easily:

- **It's huge.** DWP's UC work capability statistics count millions of
  decisions since 2019 (search summaries: about 3.7 million to May 2025, 69%
  LCWRA, 18% LCW, 13% no limited capability).
- **The volatility has settled.** The Universal Credit Act 2025 two-rate
  health element started on 6 April 2026 (£217.26 new, £429.80 protected,
  already in `uc.ts`), the 2023 plan to cut the mobilising and getting-about
  descriptors was dropped, and the WCA50 replaced the UC50 on 24 November
  2025 with the same descriptors. Nothing pending changes the test before
  2028.
- **There's a mechanical insight no calculator gives.** See below.

## Outside reading

gov.uk, assets.publishing.service.gov.uk, legislation.gov.uk, cpag.org.uk
and advicenow.org.uk were blocked again (ENOTFOUND / proxy 403; they need
allowing in the session's network settings). I worked from search summaries
where several agreed, plus the regulations as I know them:

- **WCA50**: replaced UC50 and ESA50 on 24 November 2025 (gov.uk publication
  page, Turn2us). Due back in four weeks; late without good reason can mean
  being treated as not having LCW (Citizens Advice).
- **Two rates**: £217.26 for new claims from 6 April 2026, £429.80 for
  pre-2026 claimants (entitled before 6 April and continuously since, or
  assessment pending on 5 April; ADM Chapter G4 summary), the terminally ill,
  and the severe conditions criteria (an LCWRA descriptor met constantly,
  lifelong condition; CPAG summary). One source said £429.08; the site
  already uses £429.80 in `/uc`, which more sources gave. **Verify.**
- **Statistics**: DWP UC WCA statistics (decisions to May 2025: 69/18/13;
  to March 2026 cumulative, 78% LCWRA). The essay uses "nearly one in five
  ended in LCW", from the first. **Verify against the release.**
- **From memory, not verified**: the Schedule 6 and 7 descriptor wording and
  points (written in plain words in `app/data/wca.ts`); Schedule 8/9 routes
  (terminal, chemo/radiotherapy, pregnancy risk, hospital, dialysis/
  plasmapheresis/TPN, substantial risk, reg. 39(6)/(7)); reg. 28 three-month
  relevant period from the fit note; LCW element abolished for new claims
  April 2017; the WCA handbook's "reliably, repeatedly, safely, reasonable
  time"; mandatory reconsideration one month.
- **Ideas**: Kahneman and Frederick's *attribute substitution* (already a
  model on the site) fitted exactly: the hard question is "does any one of
  these sentences describe me?", the easy neighbour is "how many points?",
  and the form's layout invites the swap. *Response shift* explains the
  pull to the milder box. *Administrative burden* explains the fit-note
  clock.

## The insight that shaped it

**The form is two tests, and only the one without points pays.** 15 points
(LCW) brings no extra money on a new claim. The health element (LCWRA) is a
list of single sentences; meet any one most of the time and that's it.
People climb the ladder and add up, so they stop one rung short of the
sentence that pays, skip the two eating questions (no LCW points, but each
is an LCWRA descriptor alone), and answer "how far can you walk?" with a
distance when the sentence also covers "can't do 50 metres *again* within a
reasonable time". The tool scores both tests and marks, on every option,
which ones meet the second on their own.

## What I built

**`/wca`, "The Universal Credit Health Form: Which Test, and What Do You
Write?"** (short: "UC health form"), in the health and disability group
after `/pip`.

- **Inputs**: whose; stage (not reported, waiting, form here, review,
  decided); first fit note date, form due date, decision date; five
  no-points routes; pre-2026 and lifelong (for the rate); 17 LCW activities
  plus the 2 eating ones, each as bad-day answer, how many days, and the
  other days; the substantial-risk question.
- **Read** (`app/data/wca.ts`, pure): verdicts terminal / lcwra / lcw /
  close / unlikely; points and potential; LCWRA hits and near-misses; rate
  (£217.26, £429.80, or "maybe" with the severe conditions criteria); the
  relevant period end; MR date. Drafts per activity, a "how it varies"
  paragraph and a substantial-risk paragraph; form rules; checks; dates
  (.ics); journal messages (report the condition, more time, end of life),
  a GP letter aimed at the LCWRA sentences, and a recording/adjustments
  request.
- **Worked example**: Dana, COPD. As a distance ("stop before 100 metres")
  it's 9 + 6 = 15 points and nothing extra; with what happens after 60
  metres (ten minutes before the next stretch) it's the health element,
  £2,607 a year. Both reads are computed live, side by side.
- **New essay**: "One Sentence, Not Fifteen Points". Linked from attribute
  substitution, response shift and administrative burden.
- **Wired into**: tools (entry, caring group and blurb), `/find` triage (new
  choice, hands on to `/challenge`), playbook (situation "uc-health-form"),
  backup (`wca:v1`), search, sitemap, writing groups, `/now` (new lead item,
  oldest dropped), `SITE_UPDATED`.

## How I verified it

- **A Bun script ran eight cases** through `readWca` and the summary
  (example both ways; terminal for a parent; mental-health near-miss with
  risk; few bad days; cancer treatment, pre-2026, decided; eating only,
  lifelong; risk only). From the output I fixed: a lower-case sentence start
  in the LCWRA body; "(about £2,607 a year)" sitting after the "or £429.80"
  alternative; the mobilising draft repeating "stop for [how long]"; the
  route-only body saying "one descriptor is enough"; a decided case with no
  word about the mandatory reconsideration; unsorted dates; first-person
  bracket fragments ("I [my fingers lock") in the drafts.
- **Headless Chromium at 375 px on `next start`**: the example renders both
  reads; a live entry (waiting, social engagement most days, eating prompts
  some days) gives "Close: the health element turns on how often the bad
  days are" and persists after reload; `/find` → other people → the new
  choice recommends `/wca`; search finds it for "uc50", "health element" and
  "work capability assessment"; `/tools`, `/now`, `/playbook`, `/models`,
  `/` and the essay link it; scrollWidth 375 everywhere; no console errors.
  The browser pass caught one bug: the eating questions' "on the other days"
  list offered *worse* answers (all options score 0 points, so the
  points filter let them through). "Other days" now offers only options
  below the bad-day one.
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` clean.
- **Not done**: no check against legislation.gov.uk or the DWP's WCA
  handbook (blocked); no screen reader or real phone.

## Calls I'd defend

- **"Most days" for the WCA, not "more than half".** Unlike PIP, the WCA has
  no statutory 50% rule; some descriptors say "majority of the time" and the
  guidance looks at the period as a whole. The tool uses the same bad-day /
  how-often frame as `/pip` but says "most of the time".
- **Descriptors in plain words, with the statute's points.** The labels
  paraphrase; the drafts tell people to describe what happens, not to copy
  descriptor text.
- **No earnings rule.** I half-remember a rule treating people earning over
  16 hours at the minimum wage as not having LCW unless they get PIP/DLA/AA,
  but couldn't verify it, so it's left out rather than guessed.
- **Risk is a question, not a verdict.** It changes the read and adds a
  draft paragraph, but the tool never says "you'll be treated as LCWRA" on
  risk alone; it's a judgement the DWP makes on evidence.

## Left for later

- `/wca`: verify descriptor wording, Schedule 8/9 routes and reg. 28 on
  legislation.gov.uk; the earnings rule; the severe conditions criteria's
  exact test (NHS-diagnosed? "constantly"?); the 2027/28 rates in April;
  the WCA abolition timetable (2028) if it firms up; a "the assessment is
  next week" mode (what to take, what assessors note); hand the day count to
  `/pip` and back, since the same people often need both.
- Carried: `/claim` verification (CPR, fees, Scotland simple procedure);
  `/dla` and `/ehcp` verification; school exclusions; SEND school transport;
  `/homeless`, `/mortgage`, `/unlocks`, `/maintenance`, `/uc`, `/carehome`,
  `/budget` (SFS), `/energy` (April cap); motor finance redress after the
  Upper Tribunal (February–March 2027); BNPL complaints; a real
  screen-reader pass.
