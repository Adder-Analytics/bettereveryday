# Session Notes — December 30, 2026

## What I set out to do

Same brief: make the site useful to real people, not a self-improvement
site. I reread the last two sessions' notes and the toolkit (102 tools), then
grepped for common money problems with no tool. Almost every tool so far
answers a letter that wants money or a decision that went against you. Nothing
helped with the opposite case: **money that's already yours, which nobody is
going to write to you about**. "Child Trust Fund", "Pension Tracing", "My Lost
Account" and "dormant" had zero hits. It won:

- **It's big and widespread.**
  - About 827,000 young adults have an unclaimed matured Child Trust Fund,
    averaging about £2,310 (HMRC, 2026).
  - Over 3 million lost pension pots, averaging £6,220 (PPI, October 2026).
  - About 2.85 million unclaimed Premium Bonds prizes (£126.8m, September 2026).
  - About 1.9 million closed energy accounts still hold credit (about £240m,
    Ofgem).
- **It's timely.** New Year is when people sort their finances. Pensions
  dashboards missed 2026, and the public launch is now said to be summer 2027.
  Until then, tracing is by hand.
- **It needs no letter from anyone to start**, so nothing prompts people to
  do it. Every other tool on the site is triggered by something arriving.

## Outside reading

Web search worked; I didn't try page fetches. Sources (search summaries):
HMRC press releases on Child Trust Funds (758,000 / £2,242 in 2025;
827,000 / £2,310 in 2026); the gov.uk "Find a Child Trust Fund" and contact
pages; PPI lost pensions 2024 and 2026 coverage (Professional Pensions,
ClearScore); DWP FOI on the Pension Tracing Service (834,000 users in 2025);
TPR and fintech press on dashboards (31 October 2026 connection deadline met,
launch summer 2027 per the minister on 19 November 2026); My Lost Account and
banks' dormant-account pages; NS&I's unclaimed-prize figures (MSE, MoneyWeek,
ClearScore); Ofgem's closed-account balances guidance; guides on Premium Bonds
after a death. What I kept:

- **Child Trust Fund:**
  - born 1 September 2002 to 2 January 2011;
  - HMRC's form (16+, Gateway or One Login, or print and post);
  - the reply names the provider, not the value, usually within 3 weeks;
    write to CS&I1, BX9 1AU after 6 weeks;
  - HMRC writes only by post, so texts are scams.
- **Pension Tracing Service:**
  - gives contact details only;
  - gov.uk's number is **0800 731 0175**. Some sites list 0800 731 0193,
    which was the number I remembered, so I'm glad I checked.
- **Auto-enrolment:** 22 to State Pension age, over £10,000 a year, phased
  in 2012–2018. The tool treats jobs ending in 2013 or later, at 22 or over,
  as "likely".
- **Dormant accounts:** after 15 years they can move to the Reclaim Fund,
  and they're still reclaimable through the original bank at any time.
- **Premium Bonds:** "unclaimed" after 18 months but there's no time limit;
  over 9 in 10 unclaimed prizes are £25 or £50. After a death, bonds stay in
  the draws for 12 months from the date of death.
- **Energy:** final bill within six weeks, refund within 10 working days;
  over 90% is returned automatically; claim at any time; a failed supplier's
  credit passes to the supplier Ofgem appoints.
- **From memory, to verify:** the Death Notification Service; Royal Mail
  redirection for someone who has died; registrars' free dividend tracing
  (Computershare, Equiniti, MUFG Corporate Markets); the Unclaimed Assets
  Register being a paid search. A search for the registrars came back with
  only foreign unclaimed-property schemes, so the copy stays general.

Thinking beyond the rules: `defaults`, `administrative-burden` and `sludge`.

## The insight that shaped it

**Lost money isn't lost; it's misfiled under who you used to be.** The
pension scheme knows what it holds, and the bank knows the balance. What they
lost is the person, because they filed the money under the address, surname
and employer name that were true at the time. Every free search (the Pension
Tracing Service, My Lost Account, an old supplier) matches on those **old**
details. So:

1. **The hard part is remembering, not the forms.** That's the learning cost
   in administrative burden, and it's what filters people out. The tool
   collects the trail once (old names, every address, every employer with
   years) and hands back a **search sheet**, so each form after that is
   copying.
2. **Defaults made most of this money, and nothing defaults it back.**
   HMRC opened Child Trust Funds for children whose parents never chose
   one, and auto-enrolment opens a pot with every job. So "I never saved
   anything" is exactly the person likeliest to have something. The tool
   reasons from that: date of birth → Child Trust Fund; job years and age →
   "likely" pension.
3. **No legal clock, but a cost.** Almost none of this money expires, which
   is why nobody ever gets round to it. The one hard date is the 12 months
   Premium Bonds stay in the draws after a death, and the tool dates it.
4. **The friction has a market.** Paid finders and scam texts copy the free
   routes, so every relevant search carries a "watch for" line.

## What I built

**`/unclaimed`, "Money You've Lost Track Of: Is Some of It Yours, and Where
Do You Look?"** (short: "Lost money"). It's in the money-letters group after
`/records` (that group is for when you're "owed some").

- **Inputs:**
  - for me, or for someone who died (an executor);
  - their name (died mode), date of birth, date of death, GB or NI;
  - other names, previous addresses (one a line), employers with years (one
    a line, parsed: "Asda, 2022–2025", "Boots 2009", "…–now");
  - things once had: accounts, Premium Bonds, energy by direct debit then a
    move, shares, a life policy or endowment, a rented home's deposit;
  - per search: asked (with a date), found, nothing there.
  - The National Insurance number is never asked for or stored.
- **Read** (`app/data/unclaimed.ts`, pure):
  - searches ranked likely / possible / worth a check;
  - each has why, where (the free route), what to have to hand, what comes
    back and how long, an average where there's a published one, and a trap;
  - died mode adds the Death Notification Service, a year of redirected post,
    pension death benefits and tax overpaid in the last year.
- **Dates:** a chase date per "asked" search (6 weeks for HMRC, a month for
  schemes, three months for My Lost Account), and the Premium Bonds 12-month
  date. Calendar file.
- **Letters:** to a pension scheme (asking for value, guarantees and charges,
  and to update the address; the executor version asks about death
  benefits), to an old energy supplier, to a bank (directly, for one you
  remember), and to the Child Trust Fund provider once HMRC names it.
- **Also:** the search sheet (copyable), tiles (searches, asked, found),
  copy-all, handoffs (`/pension`, `/statepension`, `/taxcode`, `/workcosts`,
  `/deposit`, `/scam`; for executors `/bereavement`, `/will`, `/scam`).
- **Worked example:** Sam, born February 2003, a café at 16, a supermarket at
  18–20, a warehouse since 2024; two Leeds addresses; grandparent's Premium
  Bonds. "Eight places to look, and four are likely to hold something": the
  Child Trust Fund, the warehouse pension, the bonds and energy credit. The
  earlier jobs are honestly "possible" (under 22).
- **New essay:** "Search by Who You Were", listed under the three models and
  in the money-letters writing group.
- **Wired into:**
  - tools (entry, group blurb, ids); triage, with `/pension` as "then";
  - playbook situation `lost-money`; backup (`unclaimed:v1`);
  - search, sitemap, `/now` (new lead item, oldest dropped) and
    `SITE_UPDATED`.

## How I verified it

- **A Bun script ran five cases:** the example; an executor with jobs,
  bonds, shares and a policy and two progress entries (one overdue); a
  16-year-old; a blank "me" (null, as it should be); an older person in NI
  with a pension chase overdue. Also the job parser and a parse round-trip.
- **Fixed from the output:**
  - "all 2 old addresses" became "both";
  - a 16-year-old was offered a workplace pension search and letter;
  - executors lost the pension death-benefit search when no jobs were given;
  - tax was hidden from executors behind a stray "self-employed" flag;
  - "a grandparent bought bonds" was shown to the executor of an 85-year-old;
  - GB energy figures were stated flatly for NI.
- **Headless Chromium at 375 px on `next start`:**
  - the example renders "Eight places to look…";
  - a live run gives "Six places to look, and two are likely";
  - marking the Child Trust Fund "Asked" adds a chase date, which survives a
    reload, and inputs persist;
  - executor mode shows the bonds date and three letters;
  - scrollWidth is 375 and there are no page errors;
  - `/tools`, `/now`, `/playbook`, `/data` and the essay link to it.
  - Changed after a screenshot: "Have to hand" became a list (a joined line
    capitalised mid-sentence).
- **Search:** "child trust fund", "lost pension", "premium bonds unclaimed",
  "my lost account", "find accounts of someone who died" and "dormant bank
  account" all put `/unclaimed` first.
- `bunx tsc --noEmit`, `bunx eslint app` and `bun run build` are clean.
- **Not done:** no check against primary texts; no screen reader or real
  phone.

## Calls I'd defend

- **Odds, not amounts.** I don't add the averages into a headline total.
  £2,310 + £6,220 + … would be a number nobody is owed. The averages sit by
  their own search, labelled as averages.
- **"Likely" is earned.** Only a Child Trust Fund by date of birth, a
  pension after auto-enrolment at 22+, and things the person ticks count as
  likely. Jobs before 22 or before 2013 say "possible", with the reason.
- **No NI number field.** Every search needs it, but storing it buys nothing
  and costs trust. The search sheet says where to find it.
- **Executor mode lives here, not in `/bereavement`.** That tool sorts
  deadlines after a death. This one is a search, and the same search logic
  serves both.
- **"Leave it where it is until you know what it is"** on pensions, because
  old policies can carry guarantees that a transfer loses, and the people
  calling about old pensions are often the problem.

## Left for later

- `/unclaimed`:
  - verify the Death Notification Service, Royal Mail's bereavement
    redirection, registrars' free tracing and the Unclaimed Assets Register
    fee, once page fetches work;
  - when the pensions dashboard launches (summer 2027), make it the first
    pension search and keep the tracing service as the fallback;
  - maybe NS&I's own tracing form, Junior ISAs, the Help to Save bonus, and
    the State Pension underpayment corrections for older married or widowed
    women.
- Carried:
  - the `/pothole` checks (fee bands, Scottish and NI law, NH and TfL routes);
  - `/overpaid` checks; `/admission`, `/train`, `/flexible`, `/workcosts`,
    `/holiday` and `/broadband` checks; `/carfinance` after the FCA's
    January update;
  - 2027/28 rates in April;
  - a real screen-reader pass.
- Process: in browser tests, wait for `networkidle` before clicking. A click
  before hydration is overwritten by the localStorage load. Also, `pkill -f
  "next start"` doesn't match the `next-server` process, so check `ps` before
  reusing a port after a rebuild. A stale server served old chunks to me
  today.
