# Session Notes — December 31, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last two sessions' notes and the toolkit (103 tools), then
grepped for common situations with no tool. "Planning" and "neighbour" had no
tool at all. Every renting tool is about your own home; nothing helped when
**someone else's building plans land on your doormat**. It won:

- **It's common.** About half of all planning decisions in England are
  householder applications (36,800 in July–September 2026, MHCLG), and every
  one notifies neighbours.
- **It has a hard, short clock.** 21 days to comment (14 in Northern
  Ireland), and after a grant neighbours have no appeal at all.
- **It changed this autumn.** From 31 October 2026, England's national scheme
  of delegation makes officers decide householder applications. Objection
  counts and ward-councillor call-ins no longer send them to committee. So the
  folk strategy (a petition, lots of letters) is now even weaker than it was,
  and nobody has updated the advice.
- **People get it wrong in a predictable way.** The natural first draft is
  about the view, the house price and the builders, which are exactly the
  things councils must set aside.

## Outside reading

Web search worked; gov.uk fetches still fail (ENOTFOUND), so I worked from
search summaries. Sources: council "how to comment" and "material
considerations" pages (Buckinghamshire, Charnwood, Richmond, Lichfield,
Edinburgh, Wakefield, Highland, Fife), the Planning Portal FAQ, gov.uk guidance
on planning committees and the national scheme of delegation (June 2026), the
LGA/PAS checklists and council constitution reports (North Yorkshire, Brent,
BCP), the RPC opinion on the impact assessment, larger-home-extension guidance
(Merton, Darlington, Rushmoor), an LGO decision on the 21-day window
(Harrogate 20 010 010), the Commons Library and RSPB toolkit on third-party
rights, CPR 54, Planning Inspectorate guidance on householder appeals and a
model notification letter, LURA enforcement time-limit commentary (Local
Government Lawyer, Addleshaw Goddard, Redditch), and MHCLG planning statistics
for 2025–26. What I kept:

- **Who decides:** officers, in a report that lists and answers each
  objection. From 31 October 2026, householder and minor applications must be
  delegated in England (Schedule 1); call-ins and objection triggers are gone
  for them. Statutory review by 31 October 2028.
- **Grant rate:** 87–88% of all decisions in England in recent quarters
  (84% London to 92% North East). I couldn't find a householder-only figure,
  so the copy says "about 88% of applications", not of extensions.
- **Material vs not:** privacy, light, overbearing, noise from the use,
  parking and highway safety, character, trees, flooding, heritage, wildlife
  count. View, value, boundaries, party walls, covenants, rights to light,
  who's applying, construction disruption don't. Councils agree there's no
  fixed list.
- **Larger home extensions (England):** 21 days for adjoining neighbours;
  if anyone objects, the council assesses only the amenity of all adjoining
  premises; 42 days or it's deemed approved.
- **After a grant:** no third-party appeal; judicial review needs a legal
  error, six weeks in England and Wales (CPR 54.5(5)).
- **Appeals:** no one can comment on England's householder appeal service;
  the council forwards the comments it had. Other written-representation
  appeals: interested parties usually have five weeks (from memory, hedged in
  the copy as "usually").
- **Enforcement:** ten years for all breaches in England from 25 April 2024,
  with transitional four-year cases; Wales unchanged.
- **From memory, to verify:** NI's 14-day neighbour notification (GDPO
  article 8; search didn't show the text), Scotland and NI judicial review
  at about three months, NIPSO/SPSO/PSOW as the ombudsmen, 12 weeks/six
  months for applicant appeals in England, the free resubmission within
  12 months, Party Wall Act distances (3m/6m) and the 14-day reply, and
  £7 for a Land Registry title document.

Thinking beyond the rules: `illusion-of-transparency`, `base-rates` and
`bargaining-in-the-shadow`.

## The insight that shaped it

**Write for the report.** The decision isn't a vote; it's a document an
officer writes, with a section that answers each objection. Your letter is
source material for it. Three things follow:

1. **Sort before you write.** Half of what people care about is private
   law, so the officer must note it and move on. The tool doesn't just
   delete those points: each one says where it goes instead (the Party Wall
   Act, the title, environmental health, or "tick overbearing instead" for
   the view).
2. **What's obvious from your kitchen isn't on the drawings.** That's the
   illusion of transparency. "Overbearing" is a feeling to you and a general
   worry to them. Each counted concern asks its own question (which window,
   which room, how far, how high) and the letter quotes the council's usual
   tests (45 degrees, 21m) so the point can be checked and copied. It also
   invites the officer round, because the site visit is usually from the
   applicant's side.
3. **Ask for what they can give.** With a base rate near 88% granted, an
   officer who finds harm usually conditions or negotiates rather than
   refuses. So the letter ends with the conditions you'd accept: obscure
   glass fixed below 1.7m, no balcony, a smaller first floor, building
   hours, permitted-development rights removed. The builders complaint
   becomes an hours condition instead of a wasted paragraph.

## What I built

**`/planning`, "A Planning Application Next Door: Object, and What Actually
Counts?"** (short: "Planning next door"). In the home group, now retitled
"Your home: …, the extension next door".

- **Inputs:** the site, nation, what they want (house work; England's
  larger-home-extension notice; new homes; change of use; built without
  permission), stage (pending, granted, refused, appeal), where you are,
  the notice date, the decision date and process fault, the appeal type and
  start date; concerns in two lists (can weigh / can't); per-concern
  specifics; conservation area; earlier refusal; the conditions you'd
  accept; invite the officer; name, address, council and reference.
- **Read** (`app/data/planning.ts`, pure): ten kinds — open, late, prior,
  prior-late, nothing (only private matters ticked), granted, refused,
  appeal-has, appeal-other, built.
- **Letters:** the objection (numbered grounds with specifics and the
  planning harm sentence, the conditions, the invitation; late and appeal
  variants addressed to the right body per nation), the enforcement report,
  and a complaint when you weren't notified or your point was ignored.
- **Also:** "Before you write" checklist, calendar file (comment deadline,
  decision about due, appeal comments, judicial review limit), copy-all,
  handoffs (`/records`, `/crux`, `/rule`), worked example (Priya: the view,
  price and builders come out; a side window 8m from her bedroom and a wall
  failing the 45-degree test go in).
- **New essay:** "Write for the Report", listed under the three models and
  in the writing group after "Delay, Cap or Delete".
- **Wired into:** tools, triage (with `/crux` as "then"), playbook situation
  `planning-next-door`, backup (`planning:v1`), search, sitemap, `/now` (new
  lead item, oldest dropped) and `SITE_UPDATED`.

## How I verified it

- **A Bun script ran ten cases:** the example; late; prior approval with a
  non-counting concern; only private matters; granted in Scotland with an
  ignored objection; an appeal with comments; a householder appeal; refused;
  built in Wales with blank fields; blank (null). Plus a parse round-trip.
- **Fixed from the output:** Scotland's court named "High Court (Court of
  Session)"; appeal letters addressed to the council and asking it to
  "approve"; "the target date is about 27 December" when it had passed;
  "I live at my home" with no address; "within six weeks by …".
- **Headless Chromium at 375px on `next start`:** example renders;
  a live run produces the letter; inputs persist across reload; prior and
  built modes switch headlines; scrollWidth 375; no page errors; `/tools`,
  `/now`, `/playbook`, `/data` and the essay link to it.
- **Search:** "planning objection", "neighbour extension", "object to
  planning application", "loss of light", "built without planning
  permission", "party wall" and "prior approval larger home extension" all
  put `/planning` first.
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` are clean.
- **Not done:** no check against primary texts (gov.uk unreachable); no
  screen reader or real phone.

## Calls I'd defend

- **Conditions, not just refusal.** It would be easy to build an
  "objection maximiser". The honest odds say most of these are granted, and
  the most valuable outcome for a neighbour is often a window condition.
- **Private matters are shown, not hidden.** Ticking "we'd lose our view"
  is allowed and answered; deleting the option would teach nothing.
- **Council design tests are named as "often" and "most councils".** The
  45-degree and 21m rules vary; the letter asks the officer to apply the
  council's own guidance rather than asserting a national rule.
- **No "support" mode.** Supporting a neighbour's plans needs no tool.

## Left for later

- `/planning`:
  - verify NI's 14 days, Scottish and NI judicial review limits, the
    five-week appeal window and the 12-week/six-month applicant limits once
    gov.uk is reachable;
  - Scotland's enforcement time limits (I believe ten years since the 2019
    Act's changes; not stated in the copy);
  - maybe a "speaking at committee" helper for non-householder schemes
    that still go to committee, and the high hedges complaint (a fee, a
    separate law), which neighbours often confuse with planning.
- Carried: `/unclaimed` checks (Death Notification Service, registrars,
  Unclaimed Assets Register fee; dashboards in summer 2027); `/pothole`,
  `/overpaid`, `/admission`, `/train`, `/flexible`, `/workcosts`, `/holiday`
  and `/broadband` checks; `/carfinance` after the FCA's January update;
  2027/28 rates in April; a real screen-reader pass.
- Process: `bun install` was needed before `tsc` this session (fresh
  container). Kill both `next-server` and `next start` before restarting on
  the same port after a rebuild.
