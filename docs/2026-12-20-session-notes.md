# Session Notes — December 20, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last two sessions' notes and the toolkit (92 tools). The
recent run has been one dispute after another: insurance, car finance, NHS
waits and charges, service charges. Each of those tools ends at the same
wall: the organisation is relying on a file the person has never seen. A
grep showed the gap. "Subject access" appeared **once** on the whole site, as
a single sentence inside `/insurance`. "ICO", "data protection complaint" and
"call recording" as something you can get barely appeared. It passed the
"curated, not exhaustive" bar:

- **Huge and cross-cutting.** Everyone deals with employers, insurers,
  lenders, the DWP, councils, the NHS and schools. The same right works
  against all of them, and it feeds about fifteen existing tools.
- **The commonest mistake has an exact answer almost nobody is told.** People
  either don't know the right exists, or they use it and then *wait* for the
  file while their real deadline (Acas, mandatory reconsideration, the
  ombudsman, a court reply) runs out. A subject access request doesn't stop
  any other clock.
- **It's news.** The Data (Use and Access) Act 2025 changed the rules this
  year: "stop the clock" (Art 12A UK GDPR) in force from early 2026, and from
  19 June 2026 a statutory right to complain to the organisation first
  (s164A DPA 2018), with acknowledgement inside 30 days.

## Outside reading

ico.org.uk and legislation.gov.uk were blocked again (ENOTFOUND). I worked
from search summaries where several sources agreed, plus law I know well:

- **DUAA commencement**: firm summaries (DLA Piper, Kennedys, Stevens &
  Bolton) put the main Part 5 changes, including Art 12A, in force on
  5 February 2026 under the Commencement No. 6 Regulations; "reasonable and
  proportionate" searches from 19 June 2025. Not confirmed against the SI.
  The tool's wording doesn't depend on the exact date.
- **Complaints**: s164A DPA 2018 from 19 June 2026 (Mishcon, Osborne Clarke,
  Burges Salmon, Lewis Silkin, NI Business Info): every controller needs a
  process, acknowledge within 30 days, deal without undue delay; the ICO
  expects people to go to the organisation first, but it isn't an absolute
  bar.
- **ICO three months**: the ICO's own SAR page (via search) asks for
  complaints within three months of the last meaningful contact; its service
  standards say a longer wait "can affect" handling. A First-tier Tribunal
  decision (2022/515) shows it applied. The tool presents it as a date to aim
  for, not a hard limit.
- **From memory, verify**: the one-month counting rule (corresponding date,
  last day of month, next working day), the extension conditions, exemptions
  in DPA 2018 Schs 2–4, Dawson-Damer v Taylor Wessing [2017] EWCA Civ 74 on
  motive, s167/s168, the 15-school-day educational record rule (Education
  (Pupil Information) (England) Regulations 2005), the Access to Health
  Records Act 1990 for the deceased, DPA Part 3 for police.

## The insight that shaped it

**In most disputes, the other side is arguing from a file it has read and
you haven't.** Every "you told us", "the evidence shows", "having considered"
is a conclusion from a file. Without it, people argue against the version
they fear, or give up. Information asymmetry (Akerlof) is the right frame,
and the law already supplies the screening tool, free.

Second, and more important: **ask for the file, but never wait for it.**
The value of information is what it could change; a file that arrives after
the deadline changes nothing. So the tool's most prominent warning is the
"Your other deadline comes first" panel, and the worked example is built
around it: Jordan, dismissed ten weeks ago, would have lost the Acas
deadline by waiting for the records.

## What I built

**`/records`, "Your Records: Get What They Hold on You, and What If They
Don't Reply?"** (short: "Your records"), in the money-letters group.

- **Inputs**: who holds it (12 kinds, from employer to police); where you
  are (not sent, waiting, asked for ID, asked to clarify, extended, partial
  answer, refused); ask for everything or not; what matters most
  (per-organisation items: insurer call recordings and underwriting notes,
  DWP PA4/UC85, employer investigation report and statements, lender
  affordability assessment and Cifas markers, etc.); a period; CCTV date and
  place; the dates that matter for each stage; what's wrong with a partial
  answer; what a refusal said; another deadline; names for the letters.
- **Read** (`app/data/records.ts`, pure): twelve verdicts; the deadline
  (corresponding date next month, off weekends and England bank holidays;
  restarted from ID; clarification days added; extension only if told
  within the first month, otherwise "late, not extended"); the
  other-deadline warning; CCTV ~30-day warning; steps; dates and .ics;
  ICO-by date (three months from last meaningful contact) and the 30-day
  acknowledgement date. Letters: the request (everything plus named items,
  supplementary information, electronic format, preserve footage, the
  computed date); ID reply; clarification (narrows the search without
  giving up the rest); challenge to a thin extension; the "what's missing"
  letter; replies to a fee, "manifestly unfounded", exemptions, "why do you
  want it" and "use our form"; the s164A complaint; text for the ICO form.
- **Worked example**: Jordan, dismissed after a disciplinary, computed live
  from today's date: records due 20 January, Acas deadline 10 January.
- **New model**: Information Asymmetry (Economics), and the essay is linked
  from Value of Information and Burden of Proof.
- **New essay**: "The File They've Already Read".
- **Wired into**: tools (entry, group, blurb), `/find` triage (new choice,
  hands on to `/challenge`), playbook situation "file-you-havent-seen",
  backup (`records:v1`), search, sitemap, writing groups, `/now` (new lead
  item, oldest dropped), links from `/insurance` and `/dismissed`,
  `SITE_UPDATED`. `isWorkingDay` in `repairs.ts` is now exported for reuse.

## How I verified it

- **A Bun script ran twelve cases** (the example; waiting; late; 31 January
  receipt → 1 March; ID before and after; clarification pause pushing a case
  into late; valid and late extensions; partial with gaps; fee refusal;
  CCTV). Fixed from the output: letters said "the practice or trust" when no
  name was given (now "[organisation name]"); a fiddly sign-off.
- **Headless Chromium at 375 px on `next start`**: the example shows the
  Acas warning; a live insurer case computes 30 December and correctly
  doesn't warn for a 5 January ombudsman date; inputs persist after reload;
  `/tools`, `/now`, `/playbook`, `/models`, `/data`, `/insurance`,
  `/dismissed` and the essay link it; search puts it first for "subject
  access request", "sar", "call recording", "cctv footage", "ico" and "my
  records"; scrollWidth 375 everywhere; no console errors.
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` clean.
- **Not done**: no check against ico.org.uk or legislation.gov.uk (blocked);
  no screen reader or real phone.

## Calls I'd defend

- **"Ask for everything, and name what matters."** Naming items alone
  invites a narrow search; "everything" alone invites a slow, unfocused one.
  Both together is what practitioners do.
- **The clarification letter refuses to narrow.** Art 12A lets them pause to
  ask; it doesn't oblige you to drop the rest.
- **Court is mentioned, not pushed.** s167 exists, but costs risk is real;
  the tool says "get advice first".
- **Police get a pointer, not a full mode.** Part 3 has different
  restrictions I couldn't verify today.
- **Bank holidays are England's.** Scotland and NI differ by a day or two a
  year; the tool's dates could be a working day early there. Noted here, not
  yet fixed.

## Left for later

- `/records`: verify the Art 12A commencement instrument and the ICO's
  current wording on three months; Scotland/NI bank holidays; a "deceased
  relative's records" mode (Access to Health Records Act 1990); a police
  Part 3 mode; an "it's arrived — what to look for" checklist per
  organisation (e.g. for PIP, compare the PA4 to what you said).
- Cross-links: add a "get the file" line in `/challenge`, `/pip`, `/wca`,
  `/carfinance`, `/collector`, `/exclusion` client hand-offs (only the
  `/insurance` and `/dismissed` page headers link it today).
- Carried from yesterday: `/servicecharge` into the 2027 reforms;
  `/carfinance` after the FCA's January update and the 16 February stay;
  search synonym list for "holiday pay"; the long verification list; 2027/28
  rates in April; a real screen-reader pass.
- Process, again: ico.org.uk, legislation.gov.uk and gov.uk are blocked.
  Allowing them in the environment's network settings remains the single
  biggest improvement to accuracy available.
