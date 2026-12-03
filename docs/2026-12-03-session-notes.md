# Session Notes — December 3, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last few days of notes and the toolkit index (78 tools),
then grepped for gaps across the things a low-income household is entitled
to beyond a benefit's own payment. "Free school meals" appeared **zero** times
on the site, "Help to Save" zero, "social tariff" twice (side notes). The
Pension Credit tool and its essay ("The Key, Not the Coin") already make the
gateway point for pensioners, but **nothing does it for working-age families
on Universal Credit**, the much larger group. It passed the "curated, not
exhaustive" bar because:

- **It's big and badly claimed.** Policy in Practice's Missing Out 2025 puts
  unclaimed income-related benefits and social tariffs at about £24bn a year.
  Ofcom found about 8.6% of households who could take a social broadband
  tariff had done so (532,000 of 6.2m on UC).
- **There's a new rule almost nobody knows.** Since September 2026 every child
  in a UC household in England is entitled to free school meals, whatever the
  earnings, but families still have to apply.
- **It's timely.** Christmas holiday clubs (HAF), the Warm Home Discount
  arriving by March, Cold Weather Payments, Scotland's School Age Payment
  closing 28 February 2027.
- **A calculator wouldn't add much; a sorter does.** entitledto and Turn2us
  compute the award well. Nobody lays out what the award *opens*, by when you
  have to act.

## Outside reading

gov.uk, nidirect, citizensadvice.org.uk and data.parliament.uk were all
DNS-blocked from WebFetch (ENOTFOUND; they need allowing in the session's
network settings), so, as on earlier days, I worked from search summaries
where several agreed:

- **Free school meals, England**: from September 2026, every UC household.
  Net earned income of £7,400 a year or less is "targeted" FSM (pupil premium,
  HAF holiday clubs); above it "expanded" FSM is meals only (DfE guidance and
  several councils). The DfE test looks at the latest assessment period, then
  widens to two or three. Wales: primary universal; secondary and the School
  Essentials Grant (£125, £200 in Year 7, 1 July 2026 to 31 May 2027) at
  £7,400. Scotland: P1–P5 universal; others at £995 a month from April 2026
  (mygov.scot via search; some councils still show £850). NI: £15,390 a year
  (2025/26; one source says £15,900 for 2026/27). **Verify** Scotland and NI.
- **Healthy Start**: £4.65 / £9.30 a week from 6 April 2026 (several councils,
  Sustain, the Food Foundation); UC with take-home of £408 a month or less.
- **NHS costs**: £435, or £935 with a child element or LCW, net earnings in
  the last assessment period, couples combined (NHSBSA via search).
  Prescription £9.90, PPC £114.50 / £32.05, frozen for 2026/27. MSE (March
  2026) reported fines for UC claimants after tax-credit migration.
- **Warm Home Discount** £150, qualifying date 23 August 2026, core group
  mostly automatic; **Cold Weather Payment** £25 (UC: disabled child element,
  or not working with LCW or a child under 5; deposited-paper DWP guidance
  via search). Scotland's Winter Heating Payment £62.
- **Help to Save**: £1 of earnings in the last assessment period since April
  2025; 50% bonus, up to £1,200 over four years; widening to UC households
  with children from April 2028 (June 2026 consultation response).
- **Two-year-olds**: £15,400 a year take-home (England), kept once it starts.
- **Scotland**: Scottish Child Payment £28.20; Best Start Grant £796.65 /
  £398.35, £331.95, £331.95; Best Start Foods £5.60 / £11.20 (Scottish
  Government uprating paper via search).
- **Sure Start Maternity Grant** £500, 11 weeks before to 6 months after.
- **Crisis and Resilience Fund** (England, April 2026 to March 2029) replaced
  the Household Support Fund and Discretionary Housing Payments.
- **From memory, not verified**: Best Start Foods has no UC earnings limit
  since 2023; Winter Heating Payment's exact conditions; the claim rules for
  Rate Relief in NI; WaterSure details by company; the school meal value
  (about £2.60, so £494 a child a year, is an estimate). **Verify.**
- **Ideas**: Pamela Herd and Donald Moynihan, *Administrative Burden:
  Policymaking by Other Means* (2018): learning, compliance and psychological
  costs, which fall hardest on people with least slack. The site already had
  the `administrative-burden`, `gateway-value` and `notches` models; today's
  tool is where the three meet.

## The insight that shaped it

**Every key has its own clock.** The pension version of the gateway idea is
mostly "turn it once". Working-age keys check on four different schedules,
and the schedule decides what you have to do:

1. **Ask once, and it keeps going**: school meals, social broadband, water
   tariffs, Help to Save, Council Tax Reduction, the two-year-old offer, the
   Scottish Child Payment. The ones most often never made, because nothing
   prompts them.
2. **One-offs with a window**: Sure Start, Best Start, the Welsh and Scottish
   school grants. Miss it and it's gone.
3. **Decided on a date**: the Warm Home Discount (23 August), Cold Weather
   Payments (the cold week), HAF (each holiday).
4. **Re-checked every month**: prescriptions and dental, Healthy Start. For a
   person whose pay moves, the same claim opens the door one month and not
   the next, and ticking the prescription box in the wrong month brings a
   penalty charge. So people either risk the fine or (more often) stop using
   a key they still have.

So the tool sorts by clock, not by department, and the line to keep for a
moving-pay household is a habit: *look at this month's statement before you
tick the box.* A smaller finding: Help to Save rewards timing. It needs
earnings only on the day you open it, then runs four years whatever happens.

## What I built

**`/unlocks`, "What Universal Credit Unlocks: What's Waiting, and What Do
You Have to Ask For?"** (short: "What UC unlocks").

- **Inputs**: nation; on UC / waiting for the first payment / not claiming
  but might get a little; take-home pay on the last statement; whether pay
  moves, and a high month; children's ages; due date; LCW; disabled child
  element; electricity bill in your name; broadband cost; prescription items
  (England).
- **The read** (`app/data/unlocks.ts`, pure): each key with its clock, fit
  (yes / depends on the month / just over the line, within £100), value where
  it can be priced, automatic or not, how to get it, and the rule in your
  numbers. Nation-specific branches for school meals, Healthy Start vs Best
  Start Foods, NHS (prescriptions free outside England), WHD vs NI, Cold
  Weather vs Winter Heating, the Scottish payments, the Sure Start grant.
- **Outputs**: headline (still to claim a year, how many need asking), body
  (the biggest keys, which follow the month, near-misses), tiles, the keys in
  four clock groups with an "I already have this" toggle (it updates the
  total and persists), worth-knowing list (penalty charges, the 85%
  childcare element reporting rule, crisis funds by nation, nil-award months,
  the Priority Services Register, a Cold Weather note for working parents of
  under-5s), dates as .ics, messages (broadband provider, water company,
  council or LPS, school office), the line to keep, the whole read as text,
  handoffs (`/uc`, `/childcare`, `/baby`, `/counciltax`, `/budget`,
  `/challenge`).
- **Worked example**: Robin, England, a baby and an eight-year-old, £390
  take-home (£700 in a high month), £38 broadband, one inhaler a month. About
  £1,763 a year waiting: school meals £494, Healthy Start £484 (depends on
  the month), Help to Save £300, broadband £216, WHD £150, prescriptions
  £119 (safe in both months at the £935 line); HAF depends on the month.
- **New essay**: "Every Key Has Its Own Clock". The gateway-value model now
  links it too.
- **Wired into**: tools (the work group, renamed "Work and Universal Credit:
  the payslip, the award and what it opens, off sick, let go"), `/find`
  triage ("It's other people", then `/uc`), playbook (situation "uc-unlocks"
  after the two-paydays one), backup (`unlocks:v1`), search, sitemap,
  writing groups, `/now` (new lead item; the oldest dropped),
  `SITE_UPDATED`.

## How I verified it

- **A Bun script ran five cases** through `readUnlocks` and the summary: the
  example; Scotland, no earnings, LCW, children 3, 5 and 11, £30 broadband
  (£6,129, mostly Scottish Child Payment £4,399, plus ELP, SAP, clothing
  grant, Winter Heating Payment); Wales, waiting, £650 with a pregnancy and
  children 11 and 14 (secondary meals "just over" at £617); NI, not
  claiming, a two-year-old and a pregnancy (Healthy Start, Cold Weather);
  England, £1,300 with a disabled child and a two-year-old (two-year-old
  offer just over at £1,283, Cold Weather via the disabled child element).
  Each checked by hand against the rules above.
- From the output I fixed: Cold Weather marked "just over the line" for a
  working parent (it's a work condition, not a line; now a worth-knowing
  note instead), a "not claiming" read that tested earnings as £0 when none
  were entered (earnings are now required), and clumsy lowercased labels.
- `bunx tsc --noEmit`, `bunx eslint .` and `bun run build` are clean (I had
  to `bun install` first; the container had no node_modules).
- **Headless Chromium at 375 px on `next start`**: the example renders; a
  live Scotland entry gives £3,974 and the "have it" toggle takes it to
  £3,794, persisting after a reload; search for "healthy start" finds it;
  `/tools`, `/now`, `/playbook`, `/models`, the essay and `/` link it;
  scrollWidth 375 everywhere; no console errors. The triage tree validates at
  load (the build would throw on a bad id).
- **Not done**: no check against gov.uk or nidirect (blocked); no screen
  reader or real phone; I didn't click through `/find` in the browser.

## Calls I'd defend

- **No award calculation.** The site's `/uc` and the independent calculators
  cover that; this tool's job is what the award opens.
- **Ages, not dates of birth.** Good enough for every line except the exact
  Sure Start six-month window and the School Age Payment cohort, which the
  text states in full.
- **Values only where honest.** Council Tax Reduction, water tariffs, the
  two-year-old hours and Cold Weather Payments aren't priced; they're listed
  with what they are. The headline total is therefore a floor.
- **"Just over the line" within £100 a month.** It's where a lower month or a
  pension contribution would plausibly bring someone back; further than that
  is noise.
- **The penalty-charge warning is first in worth-knowing.** It's the reason
  people stop using a key they have.

## Left for later

- `/unlocks`: verify the Scottish (£995) and NI (£15,390 / £15,900) school
  meal lines, Best Start Foods' earnings rule, Winter Heating Payment
  conditions, and the WHD automatic route in Scotland on gov.uk; legacy
  benefits (ESA, JSA, Housing Benefit) as routes; children's dates of birth
  for exact windows; free school transport and the 16–19 Bursary; the April
  2028 Help to Save widening; prices for the social tariffs by provider.
- Carried from 2 December: `/maintenance` (T table column, variations,
  Options numbers, per-child nights); `/uc` verification; `/carehome`;
  `/budget` and SFS guidelines; `/energy` and the April cap; motor finance
  redress after the Upper Tribunal (February–March 2027); BNPL complaints; a
  real screen-reader pass.
