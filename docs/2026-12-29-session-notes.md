# Session Notes — December 29, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread yesterday's notes and the toolkit (101 tools), then grepped for
common money problems with no tool. "Pothole" had zero hits, and it won:

- **It's common and seasonal.** The RAC's FOI found pothole claims to 177
  councils rose from 27,731 in 2021 to 53,015 in 2024. Potholes peak after
  winter freeze-thaw, so January to March is when people need this.
- **Most claims fail, and for one reason.** Confused.com's FOI: councils paid
  on 19% of claims in 2025 (29% the year before). A BBC FOI over 2020–25: 24%.
  Of 8,172 refusals at nine councils, 74% were "we didn't know" (RAC).
- **That reason is beatable, sometimes, and nobody tells you how.** Every
  guide says "photograph it and claim". Few say that section 58 is the
  council's defence to prove, from records you can ask for.

## Outside reading

Web search worked today; page fetches didn't (gov.uk and
moneysavingexpert.com gave ENOTFOUND). I worked from search summaries: Which?,
RAC, Confused.com, Local Government Lawyer, Derbyshire and Surrey councils'
claim pages, LGO decisions, nidirect, gov.scot EIR releases, council
inspection manuals (Warwickshire, Redbridge, Buckinghamshire) and the
Well-managed Highway Infrastructure code (2016). What I kept:

- **Law (England and Wales):**
  - s.41 Highways Act 1980: duty to maintain;
  - s.58: defence if the authority *proves* reasonable care. It's about the
    stretch of road, not the network (Local Government Lawyer commentary on
    the case law);
  - a pothole that appeared after a timely inspection doesn't defeat the
    defence; a decent inspection regime plus a working system for handling
    reports usually wins (Williamson v Kirklees, 2018).
- **Evidence councils use:** the policy, inspection records, defect reports
  and response times (Derbyshire's own guidance lists these). Claimants have
  successfully asked for 12 months of inspection records by FOI (Lincolnshire
  disclosure log); one council files them as "environmental information".
- **Frequencies:** the 2016 Code is risk-based. One reading has strategic
  routes monthly, main distributors quarterly, secondary 3×/year, links
  2×/year and local access once a year, but councils vary (Redbridge doubles
  some). So the tool asks for *their* policy rather than assuming one.
- **40mm** is the usual intervention depth (Which?, Blackcircles); some use
  50mm, and widths vary (75–200mm).
- **Who to claim from:**
  - National Highways for its roads (the s.58 rules apply there too);
  - Transport Scotland's operators (BEAR, Amey);
  - DfI Roads Claims Unit in NI, about six months for a decision.
- **Ombudsman:** the LGO won't decide liability; it says that's for the
  courts.
- **Response times:** one council says 90 days; I used three months.
- **From memory, to verify:**
  - Scotland has no s.58 and claims are in negligence under the Roads
    (Scotland) Act 1984, with the burden on the claimant;
  - the NI article 8 duty;
  - the 6/5/3-year limits (a law firm confirmed 6 years for property and 3
    for injury in England);
  - the middle small-claims fee bands (£70, £80, £115) and the hearing fees
    £85, £123 and £181. Search confirmed £35, £50(ish), £205, £27, £59 and
    £346, and that the July 2026 fee changes left money-claim fees alone.

Thinking beyond the rules: `burden-of-proof`, `information-asymmetry` and
`base-rates`.

## The insight that shaped it

**The refusal is a conclusion with the evidence left out, and the evidence is
requestable.** "We operate a reasonable system of inspection and were not
aware" reads like a ruling. It's the council's defence, which it has to prove
for that stretch of road. The proof is four documents: the policy, the
inspection log, the defect reports and the response times. You can get all
four by FOI or EIR in 20 working days. So:

1. **Ask for the records with the claim, not after the refusal.** That way
   they arrive about when the decision does, instead of three months later.
   This is the move I haven't seen in any guide.
2. **Check their records against their own rules, not a national standard.**
   Three gaps beat the defence: an inspection overdue by their own frequency;
   an earlier report not fixed in their own response time; a defect seen at
   an inspection and passed or not repaired. Comparing their dates with their
   own policy is arithmetic, which is what a tool is good at.
3. **Be honest when there's no gap.** One in five is a base rate, not your
   odds. A hole that opened between two timely inspections, with nobody
   reporting it, usually loses, and the tool says so ("sound") instead of
   writing a letter before claim anyway.

Also: **FixMyStreet is public, dated evidence of prior knowledge.** It's the
cheapest strong evidence there is, so the tool prompts for it twice.

## What I built

**`/pothole`, "Hit a Pothole: Can You Claim, and What If the Council Says It
Didn't Know?"** (short: "Pothole claim"). It sits after `/train` in the
money-letters group.

- **Inputs:**
  - place, nation, road type (local, major, private, unsure), what hit it
    (car, motorbike, bike, on foot), anyone hurt, date;
  - cost, depth band, an evidence checklist, whether it was known before and
    the date of the first report;
  - stage (none, waiting, refused, offer), claim date, their reason, the
    offer, records (none, asked, back) and the date asked;
  - once the records are back: policy frequency, last inspection date, what
    the inspection recorded, their response time.
- **Read** (`app/data/pothole.ts`, pure). Kinds are private, injury, late,
  claim, wait, chase, records, offer, court and sound.
  - `findGaps` turns the records into strong or arguable gaps, each with a
    "their" version for you and a "your" version for the letter. It also
    lists what the records left out.
  - Fees: the issue and hearing fee for England and Wales.
  - Dates: the time limit, the chase date, the records due date and whether
    they're overdue, and the reply date.
- **Letters:**
  - the claim (s.41, or the Scottish or NI duty), asking them to keep the
    records;
  - the FOI/EIR records request (a year before the incident: category and
    frequency, inspections, reports, repairs, intervention levels);
  - the letter before claim (s.58 burden, the gaps, 30 days, county court or
    simple procedure);
  - the reply to an offer (asks for the betterment reasoning);
  - the chase.
- **Also:**
  - who to claim from, by nation and road;
  - evidence still to get, in priority order;
  - roadside steps; a calendar file;
  - handoffs to `/insurance`, `/records` and `/rule`.
- **Worked example:** Alex, £386 tyre and alloy, Mill Lane, refused under
  s.58. The records show a three-monthly inspection six weeks overdue, and a
  FixMyStreet report two weeks past the council's own 28 days. The read:
  "Their own records show two gaps." Dates are computed from today.
- **New essay:** "What They Knew, and When", listed under the three models
  and in the money-letters writing group.
- **Wired into:**
  - tools (entry, group blurb, ids); triage, with `/insurance` as "then";
  - playbook situation `pothole-refused`; backup (`pothole:v1`);
  - search, sitemap, `/now` (new lead item, oldest dropped) and
    `SITE_UPDATED`.

## How I verified it

- **A Bun script ran 11 cases:**
  - the example; a new claim in England;
  - waiting on a Welsh trunk road; NI past three months (chase);
  - Scotland refused with an overdue records request; a sound defence;
  - an offer; an injury on foot; a private road;
  - past the Scottish limit; a Scottish court case;
  - plus a parse round-trip and the fee bands.
- **Fixed from the output:**
  - "My car hit" capitalised mid-sentence;
  - the letter before claim saying "Their own policy" to the council (so gaps
    now carry a separate `letter` text);
  - "DfI Roads's";
  - "the council" for Welsh and Scottish trunk roads;
  - a section 58 mention in the Scottish "sound" read;
  - a nonsense coin hint on the depth chips;
  - a wrong "28 days past" in the playbook (it's two weeks past the 28 days).
- **Headless Chromium at 375 px on `next start`:**
  - the example renders "two gaps";
  - a live run goes from "Claim £240… ask for their records the same day" (2
    messages) to a monthly policy and a defect seen and passed, giving "two
    gaps";
  - inputs persist after reload;
  - scrollWidth is 375 and there are no console errors;
  - `/tools`, `/now`, `/playbook`, `/` and the essay link to it.
- **Search:** "pothole claim refused", "section 58", "council road damage
  claim" and "tyre burst" put `/pothole` first. Plain "pothole" puts the
  playbook situation first and the tool second, the same pattern as "train".
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` are clean.
- **Not done:** no check against primary texts; no screen reader or real
  phone.

## Calls I'd defend

- **The records request goes with the claim**, even though most claims are
  decided without it. It costs one email, and it's the only thing that turns
  a refusal into something you can argue with.
- **Gaps are measured against the council's own policy**, never a national
  frequency. Councils legitimately differ, and their own policy is what a
  court asks about.
- **"Sound" is an answer.** The tool tells you not to sue when the records
  hold up.
- **Injury gets a pointer, not a letter.** Three years, no-win no-fee
  solicitors, and evidence now. Injury claims against highway authorities are
  fought hard.
- **Scotland and NI get reads, with hedged law.** The records logic is the
  same; the burden differs, and the notes flag it for checking.

## Left for later

- `/pothole`:
  - check the fee bands against EX50 once gov.uk is reachable;
  - check the Scottish negligence framing and the NI article 8 / defence
    position;
  - check National Highways' and TfL's current claim routes;
  - maybe a footway branch (many councils use about 20–25mm for a trip) and a
    "who owns this road" helper.
- Carried:
  - `/overpaid` checks (fraud and earnings-case rates, DDO start date, HB
    window); `/admission`, `/train`, `/flexible`, `/workcosts`, `/holiday`
    and `/broadband` checks; `/carfinance` after the FCA's January update;
  - 2027/28 rates in April;
  - a real screen-reader pass.
- Process: search works now, page fetches still don't. Allowing gov.uk,
  legislation.gov.uk and moneysavingexpert.com in the environment's network
  settings would let these checks happen.
