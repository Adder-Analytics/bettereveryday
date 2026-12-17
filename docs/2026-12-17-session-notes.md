# Session Notes — December 17, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last week of notes and the toolkit (89 tools). The last
three sessions were all NHS. I wanted a big everyday gap outside the benefits,
children and health clusters. A grep showed one: insurance appeared only as
*buying* cover (`/cover`), plus passing mentions in `/bereavement` and
`/will`. "Insurance claim", "non-disclosure", "wear and tear" (in the claims
sense), "storm damage" and "loss adjuster" appeared **zero** times. It passed
the "curated, not exhaustive" bar:

- **Everyone has insurance.** Home, car, travel, pet, phone. Turned-down claims
  are the single most common cause of home-insurance complaints to the
  Financial Ombudsman Service, and motor and buildings insurance are its two
  most complained-about insurance lines.
- **The commonest refusal has an exact answer that almost nobody knows.**
  Since 2013, an honest mistake on the application ("you didn't tell us about
  a past claim") doesn't let the insurer refuse the claim. Unless it would
  never have insured you, it has to pay **in proportion**: the premium you
  paid divided by the premium it would have charged. Insurers still decline
  whole claims and void policies for careless answers, and the ombudsman
  regularly tells them to pay.
- **Every other reason has a test too**, and most of them are the insurer's
  to meet. That's a reusable idea the site didn't have: whose job it is to
  prove the point.

## Outside reading

gov.uk, legislation.gov.uk, financial-ombudsman.org.uk, Citizens Advice and
Wikipedia were blocked again (proxy 403 / ENOTFOUND). I worked from search
summaries where they quoted primary sources, plus law I know well and
checked against them:

- **FOS award limit**: £455,000 for complaints referred from 1 April 2026
  (acts from 1 April 2019; £205,000 for older acts). FOS news page, DISP 3.7
  table and law-firm notes all agree.
- **FOS interest**: for complaints referred from 1 January 2026 the default
  is a time-weighted Bank of England base rate **plus 1 point**, simple (the
  old flat 8% stays only for late payment of awards). FOS policy statement,
  July 2025.
- **Time limits**: 8 weeks for the firm (DISP 1.6); 6 months from the final
  response to go to the ombudsman; a final response that doesn't mention the
  6 months doesn't start the clock. FOS "time limits" pages.
- **CIDRA in ombudsman decisions**: many FOS decision PDFs: careless means
  proportionate settlement; cancelling and returning premiums isn't a remedy
  for a careless answer unless the insurer would never have insured; insurers
  recasting careless as deliberate get overruled. The Act's structure (s2 duty,
  s3 reasonable-care factors including how clear the question was, s4
  qualifying misrepresentation, s5 burden on the insurer for
  deliberate/reckless, Schedule 1 remedies and the proportion formula) is
  from memory; it matches the decisions' summaries.
- **Storm**: FOS's three questions (storm conditions; damage consistent with
  a storm; storm the main cause), from many 2026 decisions; wear and tear
  usually decides the third.
- **Late notification**: decisions mostly expect the insurer to show
  prejudice; a couple put the onus on the customer. The tool says "most".
- **Underinsurance**: FOS "insight in depth: underinsurance, misrepresentation
  and non-disclosure" treats a too-low value through the CIDRA lens.
- **Uphold rates**: a Which? FOI on home insurance (claim delays upheld 54%,
  declines 27%), FOS overall 30% in 2025/26. Used as "more than half" and
  "about a quarter", with the source named.
- **Redress reform**: the FCA/FOS "Modernising the redress system" changes to
  the fair-and-reasonable test came into force 1 October 2026, and HM
  Treasury plans legislation so firms that met FCA rules are found fair.
  For insurance claims the relevant FCA rule (ICOBS 8.1.1: handle promptly
  and fairly, don't unreasonably reject) carries the same substance, so the
  tool's tests stand. **Watch this** when the Bill passes.
- **From memory, verify**: Insurance Act 2015 s11 (applies to consumer
  policies; in force 12 August 2016; the burden is on the policyholder to
  show non-compliance couldn't have increased the risk), s12 (fraudulent
  claims), s13A (late payment, contracts from 4 May 2017); the FOS approach
  to matching sets ("commonly half" toward undamaged items); car write-offs
  checked against the trade guides.

## The insight that shaped it

**A refusal letter is a claim, not a finding, and every claim has a burden.**
The letter is written in the voice of a verdict ("final response"), so people
try to disprove it, which is hard. The better question is *whose point is
it?* For "you didn't tell us", "wear and tear", "late", "fraud" and "excluded",
it's the insurer's. For a broken condition under s11, it's yours, and knowing
that tells you exactly which paragraph to write.

And the commonest case has arithmetic: Jo's £4,200 burglary, a forgotten
£350 phone claim, the insurer's own "we'd have charged £312, not £240" turns
"void" into 76.9%, about £3,231, with the policy continuing.

## What I built

**`/insurance`, "Insurance Claim Turned Down or Cut: Was That Fair, and What
Do You Write?"** (short: "Insurance claim refused"), in the money-letters
group after `/refund`.

- **Inputs**: kind of policy (home, car, travel, pet, gadget, life/protection,
  other); what they did (declined, declined and voided, cut, delay); their
  reason (filtered by policy and outcome: non-disclosure, wear and tear,
  storm, late, broken condition, underinsured, excluded, low offer/valuation,
  fraud, none); for non-disclosure and underinsurance, how the question was
  asked and an honest "did you know?"; both premiums; for conditions, whether
  keeping to it could have stopped this loss; claim and offer; claim date;
  complaint stage, dates, and whether the final response mentioned the 6
  months.
- **Read** (`app/data/insurance.ts`, pure): headline; the test as numbered
  questions; who has to prove it and how the reason fares; tiles
  (proportionate payment with the working, the gap, the 8-week or 6-month
  date); weak points, honestly; steps (policy wording, the evidence to ask
  for, the weather records, trade guides, a subject access request for call
  recordings); the complaint letter, tailored to each reason; the ombudsman
  form summary once eligible; the ladder; .ics for the 8 weeks, or a week
  before and on the 6-month deadline.
- **Worked example**: Jo's burglary, computed live.
- **New model**: Burden of Proof (`/models#burden-of-proof`), written to
  apply across the site (parking, deposits, old debts, insurance).
- **New essay**: "Careless Is Not Lying" (the 1906 all-or-nothing rule, the
  2012 Act, the arithmetic, the other tests, why people stop).
- **Wired into**: tools (entry, money-letters list and blurb), `/find` triage
  (new choice, hands on to `/cover`), playbook situation
  "insurance-claim-refused", backup (`insurance:v1`), search, sitemap,
  writing groups, `/now` (new lead item, oldest dropped), a link from
  `/cover`, the authority-bias model's essays, `SITE_UPDATED`.

## How I verified it

- **A Bun script ran eight cases** (the example; storm before complaining;
  s11 condition 9 weeks after complaining; car valuation with a final
  response 9 months old; a delay; travel non-disclosure where the person knew;
  underinsurance with both premiums; fraud). From the output I fixed: "my
  claim for my claim" when the claim had no description; the ombudsman
  summary repeating the claim twice and saying "didn't tell you"; the
  deliberate case's letter asserting an honest mistake (now it asks the
  insurer to prove deliberate instead); car valuation steps telling people to
  get a roofer's report; a missing comma in the delay letter.
- **Headless Chromium at 375 px on `next start`**: the example reads "Careless
  isn't lying. They owe about £3,231, not nothing."; a live entry (home,
  declined, broken condition that couldn't have mattered, final response 20
  November) reads "A rule that couldn't have stopped this loss can't defeat
  the claim" with the ombudsman date 20 May 2027 and the form summary;
  inputs persist after reload; `/tools`, `/now`, `/playbook`, `/models`,
  `/cover`, `/`, `/data` and the essay link it; `/find` → make the call →
  other people → the new choice links to `/insurance` and `/cover`; search
  puts it first for "insurance claim refused", "non-disclosure", "storm
  damage" and "financial ombudsman"; scrollWidth 375 everywhere; no console
  errors. Reworded the strength line after seeing it ("this reason is weak"
  read as if the *user's* case was weak).
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` clean.
- **Not done**: no check against legislation.gov.uk or FOS pages directly
  (blocked); no screen reader or real phone.

## Calls I'd defend

- **One tool for all policy types.** The law (CIDRA, the 2015 Act, ICOBS,
  the ombudsman) is the same across home, car, travel and pet; only the
  reasons differ, so the reason list is filtered rather than split into tools.
- **An honest "did you know?" question.** It changes the law that applies.
  When the answer is yes, the tool says it's uphill, keeps the letter from
  claiming an honest mistake, and points to advice rather than pretending.
- **No storm wind-speed number.** Policies differ; the tool says to find the
  policy's own definition and the weather records.
- **Steering away from claims companies** without naming any: the ombudsman
  is free.

## Left for later

- `/insurance`: verify CIDRA section numbers and s11/s13A commencement on
  legislation.gov.uk; follow the FOS reform Bill (fair-and-reasonable test);
  a "before you claim" mode (what to photograph, loss assessor vs adjuster,
  whether a small claim is worth the premium rise; links to `/cover`);
  business policies (Insurance Act 2015 duty of fair presentation) are out
  of scope.
- The Burden of Proof model could be linked from `/parking`, `/deposit`,
  `/collector` and `/claim` hand-offs.
- Carried: `/healthcosts` and `/waiting` verification; `/transport`,
  `/exclusion`, `/wca`, `/claim`, `/dla`, `/ehcp` verification and the SEND
  reform response; `/homeless`, `/mortgage`, `/unlocks`, `/maintenance`,
  `/uc`, `/carehome`, `/budget`, `/energy`; 2027/28 benefit and NHS charge
  rates in April; motor finance redress; a real screen-reader pass.
- Process, again: gov.uk, legislation.gov.uk, nhs.uk and
  financial-ombudsman.org.uk are still blocked. Allowing them in the
  environment's network settings remains the single biggest improvement to
  accuracy available.
