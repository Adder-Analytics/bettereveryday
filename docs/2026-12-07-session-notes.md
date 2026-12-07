# Session Notes — December 7, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last week of notes and the toolkit (82 tools). Yesterday's
"left for later" named **DLA for children** as "a strong next candidate", and
a grep confirmed it: the site mentioned DLA only in passing (in `/pip`'s
under-16 verdict, `/carers`' qualifying benefits, `/unlocks`' disabled child
element), with no tool for claiming it. It passed the "curated, not
exhaustive" bar easily:

- **It's big and growing.** About 910,000 children under 16 got DLA in March
  2026 (DWP benefits compendium, September 2026), up about 15% in a year.
- **It's a key, not just a coin.** The middle or highest care rate opens
  Carer's Allowance or the UC carer element; any rate adds the UC disabled
  child addition (£164.79 or £514.71 a month) and lifts the benefit cap; the
  higher mobility rate brings a Blue Badge and Motability. For a family on UC
  with a parent caring full time, the difference can be £15,000+ a year.
- **It's lost by delay and understatement, both fixable.** People wait for a
  diagnosis (not needed) and the claim is never backdated before the call for
  the form. And the form asks about the child, while the test is about the
  *difference* from other children of the same age.
- **It pairs with yesterday's `/ehcp`**: the same families, the same "needs a
  diagnosis first" myth, and the same gatekeeping-by-burden.

## Outside reading

gov.uk, assets.publishing.service.gov.uk (the DWP's own form notes) and
contact.org.uk were blocked from WebFetch again (ENOTFOUND; they need allowing
in the session's network settings). I worked from search summaries where
several sources agreed:

- **2026/27 rates**: care £30.30 / £76.70 / £114.60; mobility £30.30 /
  £80.00 (DWP benefit and pension rates 2026/27, Turn2us, Carers UK). The
  gov.uk rates page was still showing 2025/26. Proposed 2027/28 (published
  11 November 2026): care £31.35 / £79.40 / £118.60; mobility £31.35 /
  £82.80. **Update in April.**
- **UC disabled child addition 2026/27**: £164.79 lower, £514.71 higher
  (Working Families, a DWP-based table). The two-child limit ended in April
  2026.
- **Claim date**: helpline 0800 121 4600; calling fixes the claim date if the
  form is back within 6 weeks; a downloaded form dates from receipt (Turn2us,
  Citizens Advice, the claim form itself). NI: 0800 587 0912.
- **Age rules**: no lower age for care but a 3-month qualifying period;
  higher mobility from 3, lower from 5; a child on care only needs to ask for
  mobility at 5 (council and charity guides).
- **The comparison**: guides from Contact, Cerebra and councils all frame the
  test as substantially more care than a non-disabled child of the same age,
  and advise comparing with siblings at that age or friends' children. Contact
  notes the younger the child, the harder the comparison.
- **Disability Access Fund**: £975 a year from April 2026 (several council
  pages; no gov.uk confirmation found).
- **From memory, not verified this session**: the statutory wording of the
  care and mobility tests; the lowest rate's "significant portion of the day"
  (about an hour); the severe mental impairment route to higher mobility;
  advance claims within the qualifying period; vehicle tax exemption; the
  benefit cap exemption for a child on DLA; 15 funded hours at 2 for a child
  on DLA (England); CDP continuing to 18; Social Security Scotland 0800 182
  2222; Contact's helpline 0808 808 3555; one month for a mandatory
  reconsideration. **Verify.**
- **Ideas**: three models already on the site fit. *Response shift* (the
  yardstick moves with time; `/attendance`'s "I manage" essay), *outside view*
  (pick the right reference class), *gateway value* (price the key by what it
  opens). The new thought is that for parents of disabled children the two
  failures compound: they never had a "before" for the present to look
  strange against, and the crowd they compare with (the support group, the
  special school playground) is exactly the wrong reference class. The test
  names its own reference class, and the best witness to it is the class
  teacher, whose yardstick hasn't moved.

## The insight that shaped it

**Say the ordinary out loud.** The test is a comparison and the form never
says so. So the tool asks the child's age *first*, and everything downstream
uses it:

1. **The yardstick is visible while you answer.** Ticking a need on the "By
   day" card reveals a one-line norm for that age band ("Most children of 5
   to 7 use the toilet on their own and dress themselves…"). For babies and
   toddlers, where every child needs help, the norm instead says "write
   what's extra".
2. **Every draft answer opens with the norm, then the difference.** "Most
   children of 5 to 7 sleep through the night without needing an adult.
   Rowan wakes [number] times a night…" The parent edits brackets, not a
   blank page.
3. **The best witness is the teacher.** The "someone who knows them" draft is
   written for a teacher or SENCo, and a letter asks the school for a few
   lines comparing the child with the class.

The norms are deliberately broad and cautious, labelled as prompts rather
than DWP guidance, and the parent is told to correct them against siblings
and classmates.

## What I built

**`/dla`, "DLA for a Child: Could They Get It, and What Do You Write?"**
(short: "DLA for a child"), in the children group (now "Children: a baby,
childcare, support at school, disability, and maintenance after separating").

- **Inputs**: name; nation; age band (under 3 months, 3 months–2, 3–4, 5–7,
  8–11, 12–15, 16+); optional date of birth; how long (3 months+, under 3,
  terminal); claimed before (no, refused, renewal); eight need areas; day
  amount (little, an hour, several times, throughout); night (none, once,
  repeated, prolonged, watch); walking; outdoors; UC; caring 35 hours; the
  carer's earnings against £204.
- **The read** (`app/data/dla.ts`, pure): care rate (day + night → highest;
  either → middle; an hour → lowest; special rules → highest), mobility (can't
  walk / sight / deafblind → higher from 3; "only a short way" → higher,
  flagged as a judgement; severe behaviour outdoors with highest care →
  higher via severe mental impairment; needs supervision outdoors → lower from
  5). Verdicts for 16+ (PIP; CDP to 18 in Scotland) and under 3 months (wait,
  or special rules).
- **Unlocks**: UC disabled child addition (higher with highest care or
  blind), UC carer element (or Carer's Allowance off UC, counted only if
  earnings are under the limit), benefit cap exemption, Blue Badge,
  Motability and vehicle tax, 15 funded hours at 2 or the £975 Disability
  Access Fund (England).
- **Drafts**: one per need, nights, walking or outdoors, and the teacher page;
  messages for the call, the school, the consultant and the UC journal;
  dates (call today, diary, ask the school, post by, chase) plus the 3rd, 5th
  and 16th birthdays from the date of birth; .ics; the line to keep; the
  whole read as text.
- **Worked example**: Rowan, 7, on an autism waiting list, "fine, that's just
  Rowan": highest care + lower mobility, £144.90 a week, about £16,200 a year
  with what it opens on UC.
- **New essay**: "Normal for Us". Linked from response shift, outside view
  and gateway value.
- **Wired into**: tools (entry, children group), `/find` triage ("Other
  people", then `/carers`; `/ehcp`'s follow-on now points to `/dla`), playbook
  (situation "dla-normal-for-us"), backup (`dla:v1`), search, sitemap,
  writing groups, `/now` (new lead item, oldest dropped), `SITE_UPDATED`,
  `/ehcp` handoffs, `/pip`'s under-16 verdict text.

## How I verified it

- **A Bun script ran eight cases** through `readDla` and the summary: the
  example; a toddler who can't walk (middle care, no mobility before 3, 3rd
  birthday reminder, carer over the earnings limit); a 4-year-old with limited
  walking (lowest care + higher mobility "may well", DAF, 5th birthday);
  a Scottish 12-year-old with anxiety (borderline, CDP wording); a newborn in
  NI (wait); a terminally ill 2-year-old; a 16-year-old; an 8–11 renewal with
  severe behaviour outdoors (highest care + higher mobility via SMI).
- From the output I fixed: the weekly amount attached to the wrong clause in
  the middle-rate sentence ("…it's the highest: £76.70 a week"); "Your child"
  capitalised mid-sentence in drafts (drafts now use the name or "[name]");
  "children of 3 months to 2" (now "the same age"); a stray double full stop
  in toddler norms; "Every baby needs changing… Rowan can't" for babies (now
  "On top of that:"); the school letter saying "Disability Living Allowance"
  in Scotland; a "ask the school" reminder for a terminally ill toddler.
- `bun install` (the container started without node_modules), then
  `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` clean.
- **Headless Chromium at 375 px on `next start`**: the worked example renders
  (£144.90 a week); a live entry (Mia, 8–11, safety, several times a day,
  repeated nights, needs supervision outdoors) shows the yardstick line when a
  need is ticked, gives "Mia looks likely to get £144.90 a week", and persists
  after reload; search finds it for "disability living allowance child";
  `/tools`, `/now`, `/playbook`, `/models`, `/` and the essay link it;
  scrollWidth 375 everywhere; no console errors.
- **Not done**: no check against gov.uk or the DWP's form notes (blocked); no
  screen reader or real phone. The shell's safety check timed out for a
  stretch mid-session, which cost time but nothing else.

## Calls I'd defend

- **Age bands, not exact ages.** Norms change fast in early childhood, but a
  band keeps the prompts honest about their roughness; the optional date of
  birth handles the dates that need precision.
- **The parent's voice, about the child.** Unlike `/attendance`, the form is
  written by the parent, so drafts say "I dress Rowan…", not "I can't dress".
- **UC carer element counted instead of Carer's Allowance when on UC.** Carer's
  Allowance is deducted from UC pound for pound, so counting both would
  double-count; the note still says to claim it for the NI credits.
- **"Virtually unable to walk" flagged, not asserted.** It turns on distance,
  speed and pain, so the headline says "may well get".
- **No award-rate statistics.** I couldn't find a reliable child DLA award
  rate, so the tool doesn't quote one.

## Left for later

- `/dla`: verify the "from memory" list on gov.uk and the DWP form notes
  (once allowed); 2027/28 rates in April; Scotland's CDP specifics (its own
  application window, the short-term assistance during challenges); a
  "renewal: what changed since the last form" mode; hospital stays (DLA stops
  after 12 weeks for children); children in residential schools; the
  Family Fund as a linked grant.
- Carried: `/ehcp` verification (Act, Regulations, Code chapter 9, IPSEA) and
  the government's SEND reform response (early 2027); school exclusions;
  school transport for SEND; `/homeless` and `/mortgage` verification;
  `/unlocks` (Scottish and NI school meals, Best Start Foods, WHP);
  `/maintenance` (T table, variations); `/uc` verification; `/carehome`;
  `/budget` and SFS guidelines; `/energy` and the April cap; motor finance
  redress after the Upper Tribunal (February–March 2027); BNPL complaints; a
  real screen-reader pass.
