/**
 * The working instruments, described by the *moment* you'd reach for each one.
 *
 * The site grew an instrument at a time — the journal, the pre-mortem, the flip
 * point, the cooling-off tool, the consequence trace, the return desk, the
 * trainers — each built for a different shape of moment. But a person who lands
 * here facing a real decision doesn't arrive knowing which of six tools fits;
 * they arrive knowing what their moment *feels* like. Every other index on the
 * site is browse-by-thing: /models is browse-by-concept, /writing is
 * browse-by-essay, /playbook is browse-by-moment but routes to *ideas*. This is
 * the missing one — browse-by-moment that routes to the *instrument* — so the
 * toolkit has a front door you can use at the point of need, not a paragraph
 * you have to parse first.
 *
 * This module is the single source for the toolkit: the /tools page, the
 * homepage, and the search index all draw the tool's name and one-liner from
 * here, so they can't drift apart. `resolveToolGroups` throws at build time if a
 * group references an unknown tool id — the same throw-on-unknown discipline
 * threads.ts and situations.ts use.
 */

export type Payoff = "now" | "later" | "ongoing";

export type Tool = {
  id: string;
  href: string;
  /** Full name, as it reads in the tool's own header. */
  name: string;
  /** Short label for compact contexts (nav, chips). */
  short: string;
  /** The moment, in the second person — what it feels like to be here. */
  when: string;
  /** The single question the tool helps you answer. */
  ask: string;
  /** What the tool does, one line, plain. */
  does: string;
  /**
   * When the value lands. "now" — you get an answer in this one visit. "later" —
   * it sets up a return you make weeks or months from now. "ongoing" — a
   * practice you repeat.
   */
  payoff: Payoff;
  /**
   * Slugs of essays whose *idea* this instrument is the *practice* of — the
   * whether-or-not essay for the widener, the second-order essay for the trace.
   * The essay page reads this to bridge from reading the idea to working it on
   * your own decision, the same way `Model.essays` bridges an essay to a concept.
   * Only strong 1:1 matches belong here, so the bridge stays high-signal.
   */
  essays?: string[];
  /**
   * Ids of the mental models (`models.ts`) this instrument is the *practice* of —
   * `reversibility` for the door triage, `decision-threshold` for the flip point,
   * `pre-mortem` and `inversion` for the pre-mortem room. The exact twin of
   * `essays` above, one surface over: an essay explains an idea in prose, a model
   * defines it as a concept, and both should point at the instrument that runs it
   * on a decision of your own. The models page reads this (via `getToolsForModel`)
   * to bridge from understanding an idea to working it — the same move the essay
   * page makes, on the site's other idea surface. Declaring both `essays` and
   * `models` on the tool keeps every "this instrument practices these ideas"
   * relationship in one file, and lets each idea surface reverse-look-it-up so the
   * two directions can't drift. Only strong 1:1 matches belong here.
   */
  models?: string[];
};

export const tools: Tool[] = [
  {
    id: "doors",
    href: "/doors",
    name: "Which Door Is This?",
    short: "Which door",
    when: "You're giving a decision real weight — but you haven't asked whether it's even the kind of decision that deserves it. You might be agonizing for weeks over something you could undo in an afternoon.",
    ask: "Can I walk back through this door — and am I spending the right amount of deliberation for it?",
    does: "Sorts the call into a one-way or two-way door by how reversible it really is — so you spend slow, careful thought only where reversal won't save you, and give a fast, undoable call the permission to move it's usually denied.",
    payoff: "now",
    models: ["reversibility"],
    essays: ["the-door-you-can-walk-back-through"],
  },
  {
    id: "ruin",
    href: "/ruin",
    name: "Can You Survive the Worst Case?",
    short: "Survive it",
    when: "A call with real upside — but a bad tail you keep waving off with \"it probably won't happen.\" You're weighing the odds and the reward, and haven't stopped to ask whether the worst case is one you'd actually walk away from.",
    ask: "If the worst realistic outcome happened, would I recover — or is this a bet I can't afford to lose?",
    does: "Runs the survival check the rest of the kit quietly defers to. Separates a loss you'd recover from (an ordinary risk call — go weigh it) from a ruin you can't come back from, where no odds and no upside justify it. For a ruin, it doesn't say \"don't\" — it hands you the way to cap the downside below ruin and take the version you'd survive.",
    payoff: "now",
    models: ["ruin", "margin-of-safety"],
    essays: ["the-river-is-four-feet-deep"],
  },
  {
    id: "widen",
    href: "/widen",
    name: "What Else Could You Do?",
    short: "Widen",
    when: "You're weighing whether or not to do one thing — take the job, make the move, buy the house — yes or no. It feels like a decision, but there's really only one option on the table and its shadow.",
    ask: "Is this a real choice between options, or one option dressed up as a decision?",
    does: "Catches a 'whether-or-not' frame — the single most common decision mistake — and forces it open: the vanishing-options test and three more lenses to surface the alternatives nobody named, a guard against decoy options that only flatter the first, then hands the real slate on to be compared or weighed.",
    payoff: "now",
    models: ["narrow-framing"],
    essays: ["whether-or-not"],
  },
  {
    id: "weigh",
    href: "/weigh",
    name: "The Flip Point",
    short: "Flip point",
    when: "You're stuck between two options and keep re-arguing whether the odds are 60% or 70%.",
    ask: "Which side of the line am I on?",
    does: "Finds the probability where the decision flips — p* = R/(B+R) — so you only have to judge which side you're on, not pin down a number you can't know.",
    payoff: "now",
    models: ["decision-threshold", "expected-value", "loss-aversion"],
    essays: ["the-flip-point", "loss-aversion"],
  },
  {
    id: "compare",
    href: "/compare",
    name: "The Halo Comes Off",
    short: "Compare",
    when: "You've got several real options — a few jobs, apartments, offers — and one keeps pulling ahead before you've fairly looked at the rest.",
    ask: "Which one wins on the things that matter — not just the one that made the best first impression?",
    does: "Scores every option one factor at a time, so a single strong impression can't halo the whole choice — then sets the tally against your gut and makes the disagreement the thing you examine.",
    payoff: "now",
    models: ["halo-effect", "anchoring", "mediating-assessments"],
    essays: ["anchoring"],
  },
  {
    id: "par",
    href: "/par",
    name: "Neither One Wins",
    short: "On a par",
    when: "You're down to two good options, each with something the other can't give you — the work or the people, the city or the quiet — and every time you weigh them it comes out even. You keep thinking one more pass will find the answer.",
    ask: "Is one actually better, am I missing a fact, are they simply equal — or is this a hard choice that's mine to make by committing?",
    does: "Runs Ruth Chang's small-improvement test to tell a real hard choice (two options on a par) from the three things it gets mistaken for: a painful choice where one is better, a fact you could find out, and a plain tie you should flip. If it's a par, it stops the weighing and helps you commit to the one you'll stand behind, written as a sentence you can keep.",
    payoff: "now",
    models: ["parity"],
    essays: ["neither-is-better"],
  },
  {
    id: "outside",
    href: "/outside",
    name: "You Are Not the Exception",
    short: "Outside view",
    when: "You're about to promise how long something will take or how much it'll cost — and every step of the plan looks doable.",
    ask: "What actually happened to everyone who tried something like this?",
    does: "Seals your own estimate first, then sets it against the real distribution of comparable cases — reference-class forecasting — so the plan's best-case story meets the surprises the class already counted.",
    payoff: "now",
    models: ["outside-view", "base-rates", "availability-heuristic"],
    essays: ["nobody-thinks-theyre-the-base-rate", "availability-heuristic"],
  },
  {
    id: "test",
    href: "/test",
    name: "Could You Be Wrong?",
    short: "Reality-test",
    when: "You're fairly sure this is the right call — but 'fairly sure' is exactly the state that stops you looking. You've been gathering reasons it'll work, not reasons it won't.",
    ask: "What would prove me wrong — and have I actually gone looking for it, or can I just test it?",
    does: "Names the one assumption the decision rests on, forces out what evidence would falsify it, and checks whether you've sought that or only its opposite — the antidote to confirmation bias. Then, where you can, turns a confident prediction into the cheapest real experiment that would settle it before you commit.",
    payoff: "now",
    models: ["reality-testing"],
    essays: ["the-plan-was-never-tried"],
  },
  {
    id: "incentives",
    href: "/incentives",
    name: "Who Gains If You Say Yes?",
    short: "Who gains",
    when: "Someone's recommending, selling, or urging you toward a choice — an adviser, an agent, a salesperson, a boss, a friend with a stake — and they've got something to gain from your yes. The advice might be right, but you can't tell how much is the advice and how much is the incentive.",
    ask: "Once I subtract what the messenger gets out of my yes, does this recommendation still hold?",
    does: "Runs Munger's 'show me the incentive' on the advice you were handed. Separates a source whose interests track yours (weigh it on the merits) from one who wins whether or not you do (worth what it'd be worth from someone unpaid) — and where they diverge, hands you the ways to get the incentive-free version rather than just distrust everyone.",
    payoff: "now",
    models: ["incentive-structures"],
    essays: ["never-ask-a-barber"],
  },
  {
    id: "enough",
    href: "/enough",
    name: "Enough to Decide?",
    short: "Enough",
    when: "You keep telling yourself you need to know more before you can decide — one more data point, one more opinion, one more week of research. You can't tell if that's diligence or a way to not decide.",
    ask: "Would what I'm about to go find out actually change my call — or do I already have enough?",
    does: "Runs Hubbard's value-of-information test without the math: name the one thing you're waiting to learn, say what you'd do under each way it could land, and if the answer's the same either way, you already have enough — more research is delay. If it would flip the call, it's worth getting only when it's cheap and in time, and hands you the tool for that.",
    payoff: "now",
    models: ["value-of-information"],
    essays: ["what-would-you-do-either-way"],
  },
  {
    id: "stop",
    href: "/stop",
    name: "When Do You Stop Looking?",
    short: "Stop looking",
    when: "You're searching — apartments, jobs, candidates, a used car — and they come one at a time. Every decent one asks the same question: take it, or hold out for something better? You can't tell if you're being careful or just never satisfied.",
    ask: "Have I looked at enough to commit to this one — or am I settling early, or holding out too long?",
    does: "Runs the secretary-problem answer without the math: look at (and pass) the first ~37% of the field to learn what good looks like, then take the first that beats them all. Names the two failure modes — grabbing the first shiny thing, and passing the best one hoping — and tells you which side of the line you're on right now.",
    payoff: "now",
    models: ["optimal-stopping"],
    essays: ["look-then-leap"],
  },
  {
    id: "quit",
    href: "/quit",
    name: "Would You Start It Today?",
    short: "Quit-or-stay",
    when: "You can't tell if it's time to quit — the project, the job, the strategy, the thing with years and money already in it. Everything you've spent argues for one more push.",
    ask: "Am I still here because it's the right call — or because I can't stand to walk away from what I've already put in?",
    does: "Takes the sunk cost out of the vote: asks whether you'd start the thing fresh today, sets one more push against the best other use of the same time and money, and — if you carry on — makes you set the kill criterion in advance.",
    payoff: "now",
    models: ["sunk-cost", "opportunity-cost"],
    essays: ["the-money-is-already-gone"],
  },
  {
    id: "crux",
    href: "/crux",
    name: "Where Do You Actually Disagree?",
    short: "Find the crux",
    when: "You and someone you have to decide with — a partner, a cofounder, family — are stuck. You've argued it in circles and you're no closer, and you can't tell if you're disagreeing about the facts, about what matters, or about how much risk is okay.",
    ask: "Once the heat's stripped out, are we fighting about facts, about what we want, or about risk — and what would actually change a mind?",
    does: "Sorts a stuck disagreement into its real root — a fact you can settle with evidence, a values split that needs a fair procedure not more arguing, or a gap in risk tolerance you close with a survival check — and finds the crux: the one thing that, if it went the other way, would change a mind. Then hands each kind to the tool that resolves it.",
    payoff: "now",
    essays: ["the-one-thing-that-would-change-your-mind"],
  },
  {
    id: "round",
    href: "/round",
    name: "Before Anyone Speaks",
    short: "Blind round",
    when: "Your group has to settle on one number — when it'll be done, what to budget, what to offer, how likely it is to work — and you can feel how it'll go: someone will say a number first, and everyone else will adjust from theirs.",
    ask: "What does each of us actually think, before we hear each other — and is the spread telling us we're picturing different things?",
    does: "Runs estimate–talk–estimate: everyone commits a number privately (one phone passed round, or by message), all are revealed at once, and the spread is read — agree and take the middle, or hear the two ends first and answer again. The group's number is the middle of the last round, with a check for a second round that just collapsed onto one person's first answer.",
    payoff: "now",
    models: ["independent-judgments", "anchoring"],
  },
  {
    id: "split",
    href: "/split",
    name: "Who Gets Which Room?",
    short: "Room and rent",
    when: "You're moving in with others and the rooms aren't equal — one has its own bathroom, one is the box room — and you have to agree who takes which and what each pays, without it turning into a haggle that whoever minds least wins.",
    ask: "Who should take which room, and at what rents would none of us rather have someone else's room at its price?",
    does: "Each of you privately prices every room so you wouldn't mind which one you got, with your prices adding up to the rent, one phone passed round. Rooms go to whoever values them most as a set; rents are set so nobody would swap, by the widest margin your numbers allow. Says how close the nearest swap is, whether an equal split would have worked, and gives you the split to send the house.",
    payoff: "now",
    models: ["envy-free-division", "independent-judgments"],
    essays: ["price-the-rooms-not-the-people"],
  },
  {
    id: "chores",
    href: "/chores",
    name: "Who Does Which Chore?",
    short: "Chores",
    when: "The housework was never divided — it settled. Whoever noticed first, or minded the mess most, ended up doing it, and now each of you is quietly sure you do more than your share. Housemates, a couple, a family with teenagers: someone has to say it, and nobody wants it to become a row.",
    ask: "Who should own which chore, so that each of us does no more than our share — as we each count it?",
    does: "Lists the chores with a rough time a week, including the remembering (meal planning, bills, noticing what's run out), and has each person rate how much they mind each one. Gives every chore one owner so the largest share — each chore's time weighted by how much its owner minds it — is as small as it can be; when you mind different things, each of you ends up under an even share. Shows who does what now against after, checks nobody would rather swap lists, and names the chore to take turns on when whole chores won't split evenly.",
    payoff: "now",
    models: ["envy-free-division", "egocentric-bias"],
    essays: ["trade-the-chores-you-mind"],
  },
  {
    id: "bills",
    href: "/bills",
    name: "Who Pays for What?",
    short: "Bills",
    when: "Two of you share a home and one earns more. The bills were split in half the week you moved in and never looked at again, and now one of you is a little short every month and neither wants to be the one who brings it up.",
    ask: "Should we split the bills in half, in proportion to pay, or pool it all — and what does each actually leave us?",
    does: "Lays the three common rules side by side in money, each with the principle it rests on: half each (equal in), in proportion to pay (the same share of what you earn), pool it (the same left over). Says how much the choice is worth — between half each and pooling it's always half the gap in your pay — tests each against one pay stopping, shows which rule you're on now, and ends in a line with the amounts in it for the rule you choose together.",
    payoff: "now",
    models: ["equity-equality-need"],
    essays: ["three-fair-ways-to-split-the-bills"],
  },
  {
    id: "walkaway",
    href: "/walkaway",
    name: "Where's Your Line?",
    short: "Walk-away",
    when: "You're about to negotiate a number — a job offer, a raise, a car, a house, a rate for your work — and you know roughly what you hope for and roughly what's too low. Roughly is how the line ends up being drawn in the room, by their first number.",
    ask: "What's the worst deal I'll take, given what I'll actually do if this falls through — and what am I aiming for?",
    does: "Turns your best alternative (BATNA) into a walk-away point, adjusted for what this deal offers beyond the number; sets a target you can justify out loud; says whether there's room for a deal at all; and tells you whether to name the first number, and what it should be. Then checks any offer on the table against the line you set before you walked in.",
    payoff: "now",
    models: ["batna", "anchoring"],
    essays: ["decide-your-line-first"],
  },
  {
    id: "later",
    href: "/later",
    name: "If It Were Next Week",
    short: "Far-off yes",
    when: "Someone's asked you to do something weeks or months away — a talk, a committee seat, a favour, a trip — and yes is easy, because that week looks empty from here.",
    ask: "Would I say yes if it were next week, out of the week I actually have — and if not, what's my reply?",
    does: "Counts the real hours (prep, travel and the day after, not just the headline), then moves the ask into next week to see whether it's a yes, a no the distance was hiding, a smaller yes, or a no that's just hard to say. Ends in a short reply you can send today.",
    payoff: "now",
    models: ["future-time-slack"],
    essays: ["future-you-is-not-less-busy"],
  },
  {
    id: "worth",
    href: "/worth",
    name: "Is It Worth the Time?",
    short: "Time for money",
    when: "You're trading time against money — pay for the delivery or do the shop, drive across town for a better price, take the cheaper flat with the longer commute — and you're deciding on feel.",
    ask: "What does this trade work out at per hour, and is that more or less than an hour like this is worth to me?",
    does: "Turns the trade into its price per hour (one-off or recurring, over a year), sets it against your own price for that kind of hour, and catches the percentage doing the persuading. Ends in a line you can reuse, so you stop doing the sum.",
    payoff: "now",
    models: ["relative-thinking", "opportunity-cost"],
    essays: ["an-hour-has-a-price"],
  },
  {
    id: "cover",
    href: "/cover",
    name: "Insure It or Carry It?",
    short: "Cover or carry",
    when: "You're offered cover — the extended warranty at the till, phone or gadget insurance, the damage waiver at the rental desk, a lower excess for a higher premium — and it's framed as a worry, with the odds left out.",
    ask: "Could I pay this loss myself, and if I could, is a claim likelier than the odds the cover needs to beat?",
    does: "Sorts the loss by whether you could pay it from savings — insure it if not — and for the ones you could carry, works out the chance of a claim at which the cover breaks even, then checks your read of the odds against the known overestimate. Ends in a line to keep for the next till.",
    payoff: "now",
    models: ["probability-weighting", "ruin"],
    essays: ["insure-the-catastrophe"],
  },
  {
    id: "fix",
    href: "/fix",
    name: "Fix It or Replace It?",
    short: "Fix or replace",
    when: "Something you rely on has broken — the washing machine, the laptop, the car, the boiler — and you're holding a repair quote in one hand and the price of a new one in the other, pulled one way by what you've already spent and the other by the shiny new model.",
    ask: "How long would the repair have to keep it going to beat buying new, and do I believe it will?",
    does: "Divides the quote by what a new one costs per year of use (less what the old one would fetch and anything the new one saves to run) to get the time the repair has to buy, then reads your answer, puts each pull — sunk cost, the upgrade, waste, the next fault — in its place, and shows where the half-the-price rule of thumb agrees.",
    payoff: "now",
    models: ["mental-accounting", "sunk-cost"],
    essays: ["what-the-repair-has-to-buy"],
  },
  {
    id: "remortgage",
    href: "/remortgage",
    name: "Fixed Rate Ending: What Does Waiting Cost, and By When?",
    short: "Fixed rate ending",
    when: "The fixed rate on your mortgage ends in the next few months, or already has. A letter or an app banner says your deal is ending, there's a rate on offer, a broker has another, and it's on the list for after Christmas.",
    ask: "What does each month on the reversion rate cost, which offer is cheaper once the fees are counted, and by when do I have to book?",
    does: "Prices a month on the lender's reversion rate (the standard variable rate nobody chooses) against your offers, and puts a product transfer and a remortgage side by side over the deal as interest plus fees, with the extra interest from adding a fee to the loan. Dates the bookings: your own lender up to six months ahead under the Mortgage Charter, with no affordability check if you're up to date and the right to ask for a cheaper like-for-like deal before it starts; another lender about three months ahead, timed to complete the day after the fix ends. Checks whether a small overpayment would reach a cheaper loan-to-value band, prices a longer term or six months interest-only if the new payment is a stretch, puts the dates in your calendar, and writes the messages to your lender.",
    payoff: "now",
    models: ["loyalty-penalty", "defaults"],
    essays: ["the-rate-nobody-chose"],
  },
  {
    id: "carfinance",
    href: "/carfinance",
    name: "Car on Finance: Hand It Back, Sell It, or Keep Paying, and Are You Owed Commission?",
    short: "Car finance",
    when: "The car payment has become too much, or the car doesn't suit any more, and the lender's settlement figure is thousands more than the car would sell for. Or a PCP is ending and you have to choose. Or arrears letters have started. Or you've heard about car finance commission and don't know where it stands.",
    ask: "What's the cheapest way out of this agreement, what can the lender do if I fall behind, and am I owed anything?",
    does: "For PCP and hire purchase anywhere in the UK: draws the two lines the Consumer Credit Act puts on every agreement. Half the total amount payable is the most handing the car back can cost (voluntary termination, sections 99 and 100: the gap to half, plus any arrears and damage beyond fair wear and tear; you don't have to reach half first). A third is the point after which the car can't be repossessed without a court order (section 90; take it without one and you can reclaim everything paid). Sets the ways out side by side: sell it and pay the settlement figure, hand it back now, keep paying to the halfway date and hand it back then (much the same money, and you keep the car), keep it; warns off voluntary surrender, which has no cap. At the end of a PCP, compares the car's value with the final payment. Says what changes with a default notice (hand it back before it runs out: once the lender terminates, the half rule is gone), a termination letter or a court claim (a time order). Leases and personal loans explained. Commission: whether the agreement is in the April 2007 to November 2024 window, where complaints stand after the FCA dropped its compensation scheme on 15 December 2026, and why a claims company isn't needed. Writes the request for the figures, the section 99 notice, the letter if you can't keep up and the commission complaint, with the dates in your calendar.",
    payoff: "now",
    models: ["sunk-cost", "anchoring", "defaults"],
    essays: ["the-halfway-line"],
  },
  {
    id: "studentloan",
    href: "/studentloan",
    name: "Student Loan: Overpay, or Let It Run Out?",
    short: "Student loan",
    when: "You have a UK student loan and some money you could put towards it: a bonus, a gift, savings, or a monthly surplus. The balance keeps growing despite the repayments, it feels like a debt hanging over you, and someone has said you should never pay it off while someone else said you should.",
    ask: "Will I clear it before it's written off, and if not, would overpaying change what I actually repay?",
    does: "Runs the loan forward month by month on your plan's rules: 9% of pay over the threshold (6% for a Postgraduate Loan), interest by plan (Plan 2 on its sliding scale with the 6% cap for 2026/27), the Plan 2 threshold freeze from April 2027 (not for Student Finance Wales borrowers), and the write-off after 25, 30 or 40 years or at 65 for older loans. Shows what you'd pay in all letting it run, with your overpayment and clearing it today, in pounds and in today's money; the pay, or the pay rises, at which it would clear; the smallest lump that would cut what you repay if you're near the line; and what the freeze costs you. Checks for a refund if you earned under last year's threshold, dates the switch to Direct Debit two years before it clears, and writes the messages to the Student Loans Company.",
    payoff: "now",
    models: ["income-contingent-debt", "mental-accounting"],
    essays: ["the-balance-isnt-the-bill"],
  },
  {
    id: "statepension",
    href: "/statepension",
    name: "State Pension Gaps: Worth Paying, and By When?",
    short: "State Pension gaps",
    when: "Your National Insurance record has gaps: years abroad, out of work, caring, self-employed on low profits, or earning too little from any one job. Someone said you can buy them back for under £1,000 a year; someone else said you'd have to live to 90 to make it worth it. The oldest one you can still fill closes in April.",
    ask: "Which gap years will I need whatever happens, which only if I stop work early, and what does each buy?",
    does: "Works out your State Pension age and how many more years work or credits will add, from your gov.uk forecast or a count of your qualifying years (35 for the full £241.30 a week, 10 for any). Sorts the gaps you can still fill (2020/21 to 2025/26) into the years you'll be short of even if you work to the end (pay, oldest first), the ones you'd only need if you stop early (decide each spring before they close), and the ones that would add nothing. Prices each at Class 3 (£18.40 a week, or the lower own-year rate for 2024/25 and 2025/26 while it lasts), Class 2 for the self-employed or HMRC's own quote, and shows what it adds a year, how long after tax it takes to get back, and what an insurer would charge for the same income. Flags Pension Credit, the new rules for time abroad and the 10-year minimum, puts the deadlines in your calendar, and writes the messages to the Future Pension Centre and HMRC, including one for a gap that should have been a free credit.",
    payoff: "now",
    models: ["longevity-insurance", "cost-of-delay"],
    essays: ["the-bet-you-want-to-lose"],
  },
  {
    id: "pension",
    href: "/pension",
    name: "Taking Money From Your Pension: How Much Tax, and What Does It Start?",
    short: "Pension withdrawal",
    when: "You're over 55 with a pension pot and you need a chunk of it: for a car, a deposit for one of the kids, the mortgage, or because you've read that pensions get caught by inheritance tax from April 2027 and the Budget might change things again. The provider's form asks how much you want. Nobody has told you that how you ask, and when, can change the tax by thousands.",
    ask: "What's the cheapest way to take the sum I need, what will come off on the day, and what does taking it start?",
    does: "Prices the ways of taking the same sum on your own income: a lump sum a quarter tax-free (UFPLS), the tax-free quarter of the whole pot first through drawdown with the rest as income, either one split across 5 April (or three tax years), and a small pot of £10,000 or less. Picks the cheapest, a near tie going to no waiting. Works out the emergency month 1 tax the provider will take off the first payment, how much of it you'll get back and with which form (P55, P53Z or P50Z), or how much more HMRC will want later if you earn well. Flags the money purchase annual allowance (£10,000 a year into pensions once you take taxable money, employer's contributions included, and the 91 days to tell other schemes), the £50,270, £60,000 and £100,000 lines, means-tested benefits and the minimum pension age rising to 57 on 6 April 2028. If inheritance tax is the reason, shows what reaches your family from leaving it, taking it and keeping it, or giving it away. Writes the messages to your provider and your other schemes, with the dates in your calendar. England, Wales and Northern Ireland rates, and Scotland's.",
    payoff: "now",
    models: ["bracket-smoothing", "mental-accounting", "reversibility"],
    essays: ["same-money-different-tax"],
  },
  {
    id: "monthly",
    href: "/monthly",
    name: "Pay Now or Pay Monthly?",
    short: "Pay monthly",
    when: "There's a price, and under it, in bigger type, a smaller one: 'or £59.99 a month', interest-free over a year, four payments at the checkout. The small number is easier to say yes to, and you can't tell from it what the plan really costs.",
    ask: "What does the plan add up to, what yearly rate is that, and would I buy this at this price without it?",
    does: "Adds up every payment, deposit and fee against the price today and turns the difference into the yearly rate the plan charges. Then asks whether you could pay today and whether you'd buy it without the plan: interest-free and already decided means spread it and automate every payment; a rate means pay now or wait; can't pay today means it's a loan to afford it, so check it fits. Counts it with the plans you already pay.",
    payoff: "now",
    models: ["pain-of-paying"],
    essays: ["the-smallest-number-on-the-page"],
  },
  {
    id: "debts",
    href: "/debts",
    name: "Which Debt First?",
    short: "Which debt first?",
    when: "You owe on a few things, cards, a store card, an overdraft, a loan, and there's an amount you can put towards them each month. After the minimums, you're not sure where the rest should go, so it goes a bit on each.",
    ask: "After the minimums, which debt gets the rest, and what does the quick win of clearing the smallest one really cost?",
    does: "Runs costliest-first, smallest-first and spread-around on your own debts, month by month. Says what the quick win costs and takes it when it's cheap, goes by rate when it isn't, and offers one quick win then the rate if you've stalled before. Gives this month's payments and the month each debt goes, and shows what paying only the minimums would cost and what a little more each month would save. Can't cover the minimums? Free debt advice first.",
    payoff: "now",
    models: ["goal-gradient", "anchoring", "compound-interest"],
    essays: ["one-debt-at-a-time"],
  },
  {
    id: "lend",
    href: "/lend",
    name: "Lend It, Give It, or Say No?",
    short: "Lend money",
    when: "A friend or relative has asked to borrow money, or to co-sign a loan, and someone you care about is waiting for an answer. Yes feels kind and no feels mean, and neither feels like the right size.",
    ask: "How much could I give and never think about again, and is anything beyond that a loan I could wait for?",
    does: "Starts from what losing the money would do to you and the most you could hand over as a gift. Up to that: give it, and say it's a gift. Beyond it: a smaller gift, a loan written down with dates (with the repayments in your calendar), or a no that offers help instead. Co-signing is read as promising to pay all of it. Ends in the words to send.",
    payoff: "now",
    models: ["communal-exchange", "ruin"],
    essays: ["lend-only-what-you-could-give"],
  },
  {
    id: "scam",
    href: "/scam",
    name: "Is It Real? Before You Pay, Click or Reply",
    short: "Is it a scam?",
    when: "A text, call or message wants something now: a parcel fee, your bank's fraud team, a new number saying it's your son. It looks real enough, and it says there isn't time to check.",
    ask: "Does anything in this ask the way only scammers ask, and how do I check it on details they didn't give me?",
    does: "Ignores how it looks, which costs a scammer nothing, and reads what they can't hide: who started it, what it asks for, how it wants paying and what's pushing you. A code, gift cards, crypto, cash at the door, a \"safe account\" or a secret: stop. Anything else that came to you and wants something: check it by contacting them yourself, with the way to do that for a bank, a relative, a company or an office, and the words to end the call. Already paid? The steps for the first hour.",
    payoff: "now",
    models: ["costly-signals", "base-rates"],
    essays: ["judge-the-ask-not-the-look"],
  },
  {
    id: "fraud",
    href: "/fraud",
    name: "Scammed or Money Taken: Will Your Bank Pay It Back, and What Do You Write?",
    short: "Scammed: money back",
    when: "You've lost money: a bank transfer for something that never came, savings moved to a \"safe account\", a code you read out to \"the bank\", payments you never made. You've told the bank, and it says no, or \"it's a civil dispute\", or offers part, or says nothing. It feels like your fault, and like there's nothing to argue with.",
    ask: "Which rules cover this, what does the bank have to pay back and by when, and what do I write when it says no?",
    does: "Starts from who pressed the button. If someone else made the payment (your card or account used, a code you were tricked into giving), it's unauthorised: the bank must refund by the end of the next business day, you bear £35 at most, and a refusal needs proof of gross negligence (Payment Services Regulations 2017, regs 74–77). If you made it because you were tricked, by UK bank transfer on or after 7 October 2024, the mandatory reimbursement rules apply: back within five business days (35 if the bank pauses to ask), up to £85,000, less an excess of £100 at most (none if you were vulnerable), all or nothing, refused only for gross negligence or a genuine civil dispute, with the burden on the bank. Before October 2024, the voluntary code. Card payments go to chargeback and section 75; money abroad, crypto, cash, payment apps and transfers to your own account get the complaint that the bank should have stopped it. Dates the bank's deadline, the 13 months, the complaint and the six months for the Financial Ombudsman. Writes the claim, the chaser, the answer to an information request, the reply to \"grossly negligent\" and to \"civil dispute\", the request for the rest of a partial refund, the should-have-intervened complaint and the ombudsman text.",
    payoff: "now",
    models: ["burden-of-proof", "sludge"],
    essays: ["who-pressed-the-button"],
  },
  {
    id: "refund",
    href: "/refund",
    name: "Get Your Money Back",
    short: "Get money back",
    when: "Something you paid for broke, never arrived, or was done badly. You rang, and they said it's the manufacturer's problem, or the courier's, or that it's out of warranty. You're about to let it go.",
    ask: "What does the law give me for this problem at this age, what do I send, and what do I do if they say no?",
    does: "Finds your remedy for the problem and its age (reject within 30 days, one repair or replacement, then a refund; a lost parcel is the seller's problem; bad work redone or the price cut; 14 days to cancel online), writes the message with a date to reply by, and chooses the next rung before you send it: section 75 or a chargeback from your card company, the platform's protection, an ombudsman, or a final letter and small claims.",
    payoff: "now",
    models: ["sludge", "implementation-intentions"],
    essays: ["ask-once-in-writing-with-a-date"],
  },
  {
    id: "broadband",
    href: "/broadband",
    name: "Phone and Broadband: Can You Leave Without Paying, and What Are You Owed?",
    short: "Phone and broadband",
    when: "The letter says your broadband or mobile goes up in April. Or it crawls every evening, or the line has been dead for a week and the engineer never came. You'd leave, but there are months left on the contract and you assume the exit fee is the end of it. Or you've left, and the final bill has a fee you don't recognise.",
    ask: "Is there a way out without the fee, what am I owed for the faults, and is leaving worth it even if I pay?",
    does: "For home phone, broadband, TV bundles and mobile anywhere in the UK. Finds the door each problem opens: a price rise your contract didn't set out (leave free within a month of the notice; since 17 January 2025 any rise in a new contract has to be in pounds and pence, so an inflation-linked one breaks Ofcom's rule); broadband below the minimum guaranteed speed (Ofcom's speed code: 30 days from your report to fix it, then leave free, with any landline or TV in the bundle); the 14-day cooling-off; the end of the minimum term (no fee, and no notice charged past the switch date). Works out the automatic compensation (from April 2026: £10.34 a day once a fault runs past two working days, £32.31 a missed engineer, £6.46 a day for a late start), the most an exit fee should be (the rest of the term at the price you pay, usually less), and whether leaving still pays after the fee. A phone you've paid off: go SIM-only. A complaint: the ombudsman after six weeks (since 8 April 2026), or straight away with a deadlock letter. Dates it, with a calendar file, and writes the message.",
    payoff: "now",
    models: ["loyalty-penalty", "sludge"],
    essays: ["the-doors-in-the-contract"],
  },
  {
    id: "holiday",
    href: "/holiday",
    name: "Package Holiday: Changed, Cancelled or Ruined — What Are You Owed?",
    short: "Package holiday",
    when: "The tour operator emails: the hotel has changed \"to one of a similar standard\", or there's a fuel surcharge, or the holiday is cancelled and there's a voucher waiting. Or you need to cancel and the fee is most of the price. Or you're there, the room isn't what you booked, and the hotel and the tour operator each say it's the other's problem.",
    ask: "Do I have to accept this, what am I owed, and who do I ask?",
    does: "For package holidays booked in the UK (a flight and hotel booked together with one company, or a tour operator's holiday), under the Package Travel Regulations 2018. Checks it's a package (if not, hands on to the flight tool). Then reads what's happened: a surcharge (only for fuel, taxes or exchange rates, never within 20 days of departure, and over 8% of the price you can cancel free); a significant change to the hotel, dates or flights (your choice: accept, an alternative, or a full refund); their cancellation (a full refund within 14 days, a voucher only if you want one, and compensation unless too few people booked and you were told in time, or there were unavoidable circumstances); your cancellation (free if the FCDO advises against travel or there's a disaster at the destination; otherwise a reasonable fee, or transfer the booking to someone else up to 7 days before); a holiday that went wrong (the organiser answers for every part; tell the rep, then a price reduction for the nights affected, worked out per night, and compensation for loss of enjoyment); a late refund; a company gone bust (ATOL, the card routes). Dates it, with a calendar file, and writes the letter, the section 75 claim or the chargeback request.",
    payoff: "now",
    models: ["defaults", "burden-of-proof"],
    essays: ["the-name-on-the-booking"],
  },
  {
    id: "insurance",
    href: "/insurance",
    name: "Insurance Claim Turned Down or Cut: Was That Fair, and What Do You Write?",
    short: "Insurance claim refused",
    when: "You claimed on your home, car, travel, pet, phone or life insurance, and the letter says no. Or it offers a fraction of the quote. Or it says you didn't mention something when you bought the policy, so the policy is void. Or it's been months and nobody has decided anything.",
    ask: "Was that a fair reason, who has to prove it, and what do I send?",
    does: "For consumer policies anywhere in the UK: names the test each reason has to meet and who has to prove it. \"You didn't tell us\": the Consumer Insurance (Disclosure and Representations) Act 2012 (only questions asked count; deliberate or reckless is for the insurer to prove; an honest, careless mistake means a proportionate payment, worked out from the premium you paid and the one they'd have charged, not a refusal, unless they'd never have insured you, and then they refund the premiums). Wear and tear (an exclusion, theirs to prove; ask for the report). Storm (the ombudsman's three questions). Late notice (most decisions want the insurer to show it was prejudiced). A broken condition such as an alarm or lock (Insurance Act 2015, s11: a term that couldn't have prevented this loss can't defeat it). Underinsurance (treated as a misrepresentation, so proportionate). Exclusions (read narrowly). A low offer or a write-off valuation (the trade guides; like-for-like; matching sets). Fraud (theirs to prove; one exaggeration can cost the whole claim). Delay (ICOBS 8.1, s13A). Dates the insurer's 8 weeks and the ombudsman's 6 months from the final response, with a calendar file (.ics), and writes the complaint and the summary for the Financial Ombudsman Service (free; awards up to £455,000; interest at base rate plus 1 point for cases referred since January 2026). Honest about weak cases.",
    payoff: "now",
    models: ["burden-of-proof", "sludge", "authority-bias"],
    essays: ["careless-is-not-lying"],
  },
  {
    id: "flight",
    href: "/flight",
    name: "Flight Delayed or Cancelled",
    short: "Flight compensation",
    when: "Your flight landed hours late, was cancelled at short notice, or left without you. The airline says it was extraordinary circumstances, or hasn't said anything, and a claims company wants a share.",
    ask: "Am I owed compensation, how much, and what do I send?",
    does: "Works out what UK261 or EU261 owes each passenger (£220 to £520, fixed by distance, from three hours late at the door; cancellations inside two weeks; being bumped), answers the reason they gave (a technical fault or their own crew isn't extraordinary), writes the claim, and dates the day the free ADR scheme or the CAA can take it.",
    payoff: "now",
    models: ["sludge", "implementation-intentions"],
    essays: ["ask-once-in-writing-with-a-date"],
  },
  {
    id: "train",
    href: "/train",
    name: "Train Late or Cancelled: What's Delay Repay Worth, and by When?",
    short: "Train delays",
    when: "The 07:32 was twenty minutes late into the city, again, and an hour late one night last week. You meant to claim, but the form wants a photo of the ticket and it never seems worth it for a few pounds. Or the train was cancelled and you didn't go, or the company refused, paid less, or went quiet.",
    ask: "What is each delay worth, when does the claim run out, and what do I send if they say no?",
    does: "For National Rail in Great Britain. Delay Repay pays whatever caused the delay, with no excuse clause, so the only defence is the 28-day clock. Prices each delay to the penny: on a single 25%, 50% or 100% of the fare from 15, 30 and 60 minutes; on a return each leg at 12.5%, 25%, 50%, and the whole return at two hours; on a season, the journey value (weekly ÷ 10, monthly ÷ 40, annual ÷ 464, Flexi ÷ 16) at the same rates, with the double two-hour rate some companies pay shown alongside. Keeps a log of delays with the day each claim runs out, what's already gone, and what a year like the last four weeks adds up to. Didn't travel: the fee-free refund of the unused ticket, Advance included. Refused, underpaid or ignored: the complaint answering their reason (the cause, the minutes, the proof, the date), extra costs under the Consumer Rights Act 2015, the date 40 working days on when the Rail Ombudsman can take it, and the summary for its form.",
    payoff: "now",
    models: ["sludge", "implementation-intentions"],
    essays: ["the-clock-is-their-only-excuse"],
  },
  {
    id: "deposit",
    href: "/deposit",
    name: "Get Your Deposit Back",
    short: "Deposit back",
    when: "You've moved out, and the landlord or agent wants a new carpet, a full repaint and a professional clean out of your deposit. It feels like your word against theirs, and you're about to offer half and hope.",
    ask: "Which of these deductions would an adjudicator actually allow, how much should I ask back, and what do I send?",
    does: "Prices each deduction the way the deposit schemes' adjudicators do: fair wear and tear and unevidenced claims are refused, a replacement is charged only for the life the old one had left (a carpet five years into a six-year life is a sixth of a new one), cleaning is owed back to the check-in standard. Turns that into one number to ask for, writes the reply, and dates the last day to take it to the free dispute service. Never protected? The claim for up to three times the deposit.",
    payoff: "now",
    models: ["anchoring", "sludge"],
    essays: ["charge-for-the-life-that-was-left"],
  },
  {
    id: "parking",
    href: "/parking",
    name: "Parking Ticket: Pay or Appeal?",
    short: "Parking ticket",
    when: "A ticket on the windscreen, or a letter a fortnight later with a photo of your number plate. Your hand is on the card to pay the discount and make it go away, or the letter is heading for a drawer.",
    ask: "Should I pay this, or appeal, and what does appealing cost me if I lose?",
    does: "Tells a council ticket from a private one, works out what each choice costs (pay now, appeal and win, appeal and lose), and from that whether trying is free or worth it only above a break-even chance. Checks whether a camera letter came too late for the keeper to be liable, writes the challenge, appeal or reply for the stage you're at, and dates the next step before it goes up.",
    payoff: "now",
    models: ["expected-value", "sludge"],
    essays: ["what-does-losing-cost"],
  },
  {
    id: "speeding",
    href: "/speeding",
    name: "A Speeding Letter: What Now, and By When?",
    short: "Speeding letter",
    when: "A camera flashed, or a Notice of Intended Prosecution has come with a form asking who was driving. It's on the side while you work out whether you were really going that fast, who had the car that day, or whether the letter came too late.",
    ask: "What does this speed usually lead to, what does each answer cost, and what do I have to send by when?",
    does: "Reads your speed against the lines police use (usually nothing below the limit plus 10% plus 2 mph, a speed awareness course up to plus 9 if you haven't had one in three years, a £100 fixed penalty with 3 points, then court) and prices every answer side by side, with the one people drift into last: not naming the driver within 28 days, which is 6 points and up to £1,000 on its own. Checks the 14 days for the notice (and when they don't help), counts your points against 6 for a new driver and 12 for everyone, estimates a court fine from the sentencing bands and your income, dates the form, the offer and the court reply, and writes the letter for when you can't say who was driving.",
    payoff: "now",
    models: ["penalty-defaults", "expected-value"],
    essays: ["when-silence-is-the-worst-answer"],
  },
  {
    id: "catchup",
    href: "/catchup",
    name: "A Catch-up Energy Bill: What Do You Owe?",
    short: "Catch-up energy bill",
    when: "The smart meter stopped sending readings, or the estimates ran low, and now one bill asks for a year or two of the difference at once. You're about to put it on a card, or argue with it in general terms.",
    ask: "How much of this catch-up bill do I actually owe, and how do I pay the rest?",
    does: "Splits the bill at the back-billing cut-off (12 months before the bill in Great Britain, 13 in Northern Ireland), weighting each month by how much gas or electricity a home typically uses then, so you know roughly what's too old to charge. Says whether the limit applies given why the bill was late, writes the complaint with the rule in it, sizes the repayment plan to ask for, and dates the day the free ombudsman opens.",
    payoff: "now",
    models: ["sludge", "status-quo-bias"],
    essays: ["whose-delay-was-it"],
  },
  {
    id: "energy",
    href: "/energy",
    name: "Behind on Energy Bills: What Can They Do, and What Do You Offer?",
    short: "Behind on energy bills",
    when: "The heating's on, the price cap rises about a quarter on 1 January, and you're already behind. A letter suggests a monthly amount you can't pay and mentions a prepayment meter, or the meter you already have takes so much of each top-up that you're going without.",
    ask: "What can the supplier actually do, and what should I offer?",
    does: "Reads where you are: worried about January, behind, a final demand, a letter about a prepayment meter or warrant, or a prepayment meter you can't keep topped up. Flags the homes where Ofgem's rules say a meter mustn't be forced in (a constant-supply health need, everyone 75 or over with no support, a child under 2, a serious or terminal illness) and the ones that must be assessed first. Sizes the plan to offer from what you can afford, since suppliers must take ability to pay into account, and shows January's cost at the same use. Lists the money you may be missing: the £150 Warm Home Discount, Cold Weather Payments, Fuel Direct, hardship funds, and the delayed Debt Relief Scheme for 2022 to 2024 debt. Writes the letter (a plan instead of a meter, a lower deduction, or switch it back), with the meter-reading day and the ombudsman date in your calendar. Northern Ireland gets a pointer.",
    payoff: "now",
    models: ["anchoring", "ostrich-effect", "administrative-burden"],
    essays: ["the-first-number-on-the-table"],
  },
  {
    id: "budget",
    href: "/budget",
    name: "Can't Pay Everyone: Who Comes First, and What Do You Offer the Rest?",
    short: "Can't pay everyone",
    when: "The minimums add up to more than there is. Rent or council tax has slipped as well as the cards, and the money goes to whoever texted most recently. Every letter says to send an income and spending statement, and you don't have one.",
    ask: "Who has to be paid first, and what's a fair offer to everyone else?",
    does: "Turns what comes in and what has to go out (weekly, fortnightly, four-weekly or yearly, all made monthly) into the income and spending statement creditors ask for. Pays the priority debts first, by what each can do (rent and mortgage, council tax, fines, child maintenance, energy, HMRC, a car you need, the TV licence), sharing the money fairly between them if it won't cover what they ask. Shares what's left between everyone else in proportion to what each is owed, with a token £1 when there's almost nothing and a request to hold when there's nothing. Says when the first arrears clear and what that frees up, when a plan is too long to survive, and when a Debt Relief Order may fit. Writes a letter to each creditor, with the statement attached, and dates the three-month review.",
    payoff: "now",
    models: ["scarcity", "ostrich-effect", "anchoring"],
    essays: ["the-loudest-creditor"],
  },
  {
    id: "taxreturn",
    href: "/taxreturn",
    name: "A Tax Return Due: What Does Late Cost, and What Stops It?",
    short: "Tax return",
    when: "The Self Assessment return is due on 31 January, or it's already late. You haven't got the money for the bill, so you've been putting off the return until you have, and the letters from HMRC go in the drawer unopened.",
    ask: "What will being late actually cost, what stops it growing, and what's the cheapest way through if I can't pay?",
    does: "Puts the two clocks side by side. Filing late: £100 the day after the deadline, even if you owe nothing, £10 a day from three months (up to £900), then 5% of the tax or £300 at six and twelve months. Paying late: interest (Bank Rate plus 4%, about 8%), then 5% of what's unpaid at 30 days, six months and twelve months, unless a Time to Pay plan is agreed first. Draws the staircase of what filing and paying on each date would add, prices the usual mistake (waiting to file until you can pay) against filing on time and spreading the tax, and explains why the first January bill is half as big again as the tax (the first payment on account). Covers a late notice to file (three months from it), registering late (nothing extra if you file and pay by 31 January), and a notice you never needed. Writes the appeal for a reasonable excuse, the request to withdraw a notice, and the figures for a payment plan.",
    payoff: "now",
    models: ["tax-salience", "ostrich-effect"],
    essays: ["file-it-even-if-you-cant-pay"],
  },
  {
    id: "collector",
    href: "/collector",
    name: "An Old Debt, a New Letter: Do You Still Owe It?",
    short: "Old debt, new letter",
    when: "A debt collector or a company that bought the debt writes about a card, a loan or a bill from years ago. It wants the balance, or a token £1 a month to show goodwill, and you're about to pay something to make it stop, or bin it.",
    ask: "Is this old debt still one they can take me to court for, and what do I send?",
    does: "Reads your last payment, or the last time you admitted the debt in writing, against the limit: six years in England, Wales and Northern Ireland, five in Scotland, where the debt is extinguished. Flags the exceptions (court judgments, council tax liability orders, HMRC tax, student loans, benefit deductions, mortgage shortfalls), treats a date within three months of the line as too close to rely on, writes the statute-barred letter, the prove-it letter or an affordable offer, and dates any reply to a letter of claim or court claim, because a time limit is a defence you have to raise.",
    payoff: "now",
    models: ["incentive-structures", "reversibility"],
    essays: ["what-is-the-small-ask-worth-to-them"],
  },
  {
    id: "claim",
    href: "/claim",
    name: "A Court Claim Form: Pay, Admit, Defend, or Do Nothing?",
    short: "Court claim form",
    when: "An envelope from the County Court Business Centre: a claim form for a debt, a bill or a parking charge, a total with a court fee and costs added, and a pack of forms you don't understand. You're tempted to put it in a drawer until you can pay, or to pay something you can't afford to make it stop. Or a county court judgment has arrived for a claim you never saw.",
    ask: "What's my deadline, what happens with each answer, and what do I send?",
    does: "Works out the deadline from the issue date (served two business days later, then 14 days to pay, admit, defend or acknowledge; 28 for the defence after an acknowledgment; up to 28 more by agreement), or takes the date on an online claim. Lays the four answers side by side with where each ends, including the credit file: paid before judgment, nothing; a judgment paid in full within a month, removed; by instalments, six years; nobody answered, six years at the claimant's terms (more than nine in ten judgments are by default). Picks the fit from whether you owe it and can pay, and writes it: the letter to pay in full, the letter asking the claimant to put the claim on hold, the admission wording, the request for documents and 28 more days, a starting defence for each reason (not mine, paid, wrong amount, statute-barred, faulty, no letter of claim, no agreement, private parking), the set-aside statement, or the certificate of cancellation. Dates it all (.ics). Possession claims, Scotland and Northern Ireland get pointers.",
    payoff: "now",
    models: ["penalty-defaults", "ostrich-effect", "cost-of-delay"],
    essays: ["the-drawer-plan"],
  },
  {
    id: "bailiff",
    href: "/bailiff",
    name: "A Bailiff's Letter: What Can They Actually Do?",
    short: "Bailiff's letter",
    when: "A notice of enforcement has come about council tax, a parking charge, a court fine or a judgment, with £79 already added and a bailiff due to call. Or a debt collector's letter talks about a field agent at the door. It's in a drawer, or you're about to pay money you need for rent.",
    ask: "What stage is this at, what can they actually do, what should the fees be, and what do I send before the first visit?",
    does: "Reads the stage you're at, because each one adds a fixed fee (from 1 May 2026: £79 at the notice, £247 plus 7.5% of the debt over £1,900 once a bailiff visits). Dates the first day a bailiff can call (14 clear days, or 28 if a debt adviser asks in time), says what they can and can't do there (no forced entry on a first visit for most debts, nothing between 9pm and 6am, no essentials or work tools under £1,350), tells a debt collector's bluff from a court order, and writes the offer to send before the knock, with the vulnerability paragraph if it applies.",
    payoff: "now",
    models: ["ostrich-effect", "reversibility"],
    essays: ["the-fee-schedule-is-a-clock"],
  },
  {
    id: "counciltax",
    href: "/counciltax",
    name: "Behind on Council Tax: What Happens Next?",
    short: "Council tax",
    when: "You missed a council tax instalment, and now there's a reminder, a final notice or a court summons on the side. It's one month's money, so it feels like one month's problem, and the letter can wait until payday.",
    ask: "What date keeps my monthly instalments, what does the next step add, and is the bill even right?",
    does: "Reads the letter you've got against the steps in England and Wales: seven days after a reminder to pay the missed instalment, or the rest of the year falls due at once; then a summons with costs, a liability order, deductions or bailiffs. Shows that cliff in money (the missed instalment beside the balance that would fall due), dates the step that avoids it, and writes the letter: keep the instalments, get them back, agree a plan before the hearing, or ask for deductions instead of bailiffs. Checks the bill too: who lives there and who doesn't count (students, carers, apprentices, someone with a severe mental impairment), the 25% or 50% discount or exemption that follows, a disabled band reduction and Council Tax Reduction, with a letter asking for it backdated. Covers England's April 2027 changes.",
    payoff: "now",
    models: ["scarcity", "ostrich-effect", "defaults"],
    essays: ["the-whole-year-falls-due"],
  },
  {
    id: "mortgage",
    href: "/mortgage",
    name: "Behind on the Mortgage: What Can the Lender Do, and What Do You Offer?",
    short: "Behind on the mortgage",
    when: "The fixed rate ended and the payment jumped, or the hours were cut, and you've missed a mortgage payment or soon will. The lender's letter asks for the arrears cleared within a year on top of the full payment, mentions court, and reads as if the home is already on the line.",
    ask: "What can the lender actually do at this stage, what would make the payment fit, and what do I offer?",
    does: "Reads your stage (up to date but struggling, behind, a letter warning of court, court papers, an order) in England and Wales, Scotland or Northern Ireland, and says what the lender must and mustn't do there: the FCA's rules that it consider options suited to you and justify the one it offers, the Mortgage Charter (interest-only for six months or a longer term without a new affordability check while you're up to date; no repossession without consent within 12 months of the first missed payment), the pre-action protocol or Scotland's pre-action requirements, and the hearing, where free legal advice is available whatever your income. Sets the letter's 12-month demand beside the arrears spread over the whole remaining term, which is where a court in England and Wales starts (Cheltenham & Gloucester v Norgan). Prices each way to make the payment fit against what you can pay: an arrangement, the term spread, adding the arrears to the balance, the smallest term extension that fits (and the extra interest it costs), six months of interest-only, Support for Mortgage Interest (interest on up to £200,000 at 3.66% paid to the lender after three months on Universal Credit, or straight away on Pension Credit), or a reduced payment with an end date. Picks the one to ask for, dates the Charter year, the SMI start and the hearing, and writes the offer letter and the notes for court. Buy-to-let gets a pointer.",
    payoff: "now",
    models: ["bargaining-in-the-shadow", "ostrich-effect", "cost-of-delay"],
    essays: ["twenty-years-to-catch-up"],
  },
  {
    id: "bereavement",
    href: "/bereavement",
    name: "Someone Has Died: What's Due, and When?",
    short: "After a death",
    when: "Someone close to you has died, and the letters are arriving in the order other people send them: the registrar, the bank, the pension, the council. Each sounds urgent, and you can't tell which ones are.",
    ask: "Which of these costs money if it waits, and which can wait as long as I need?",
    does: "Sorts the admin after a death by cost of delay, dated from the day they died: registering (five days, eight in Scotland), Tell Us Once's 28 days, Bereavement Support Payment (claim within three months for all of it, up to £9,800; each month later loses a payment, and the lump sum goes after a year), a Funeral Expenses Payment within six months of the funeral, the home insurer for an empty house, inheritance tax by the end of the sixth month, a pension lump sum's two years. Says plainly what can wait (probate has no deadline), explains that family don't inherit debts, flags the hard fact for unmarried partners, and writes the letters: to banks and companies, to a creditor chasing the family, to the council and to a landlord.",
    payoff: "now",
    models: ["cost-of-delay", "administrative-burden", "scarcity"],
    essays: ["most-of-it-can-wait"],
  },
  {
    id: "baby",
    href: "/baby",
    name: "A Baby's Coming: What to Tell, Claim, and By When?",
    short: "A new baby",
    when: "You're expecting, or your partner is. Everyone's counting down to the due date, you were going to tell work \"nearer the time\", and you don't know what you'll be paid while you're off, or what there is to claim.",
    ask: "What decides my maternity or paternity pay, when do I have to tell my employer, and which claims after the birth can't wait?",
    does: "Counts back from the due date to the week that decides the money: the qualifying week, 15 weeks before the due week. Says whether Statutory Maternity Pay (26 weeks with the employer by then, earnings over £129 a week) or Maternity Allowance applies, and how much (90% of pay for six weeks, then £194.32 a week to week 39); flags that unpaid leave in the eight weeks before it cuts the first six weeks' pay; draws your pay through the year so the drops at week 7 and week 40 are dated; and covers paternity leave (a day-one right in Great Britain since April 2026) and pay. Then sorts the rest by cost of delay: the MATB1, registering the birth (42 days, 21 in Scotland), Child Benefit (only three months backdated; claim even over £80,000 for the National Insurance credits), the £500 Sure Start Maternity Grant or Scotland's Pregnancy and Baby Payment (both gone six months after the birth), Healthy Start, and telling Universal Credit. Writes the notice letter to your employer.",
    payoff: "now",
    models: ["backward-planning", "cost-of-delay"],
    essays: ["count-back-from-the-due-date"],
  },
  {
    id: "childcare",
    href: "/childcare",
    name: "Childcare Codes: What You Can Get, and By When?",
    short: "Childcare codes",
    when: "The nursery bill is about to start, or has, and you've heard of the 30 hours and Tax-Free Childcare but not when to apply, whether you qualify, or what happens if one of you earns over £100,000. Or you have a code and the reconfirmation email is somewhere in your inbox.",
    ask: "What can we get, when does the code have to be in, and what does each date cost if it's missed?",
    does: "Dates the code for your child: in England, 30 funded hours a week (38 weeks a year) from the term after 9 months, with the code issued by the day before the term (31 December, 31 March, 31 August), and the universal 15 hours from the term after the third birthday. Prices the hours at your nursery's rate and the Tax-Free Childcare top-up (20% of what's left, up to £2,000 a year), and Universal Credit's 85% if you claim it (you can't have both). Checks each parent against both income tests: 16 hours at their minimum wage over the next three months (£2,644 at 21 and over), and £100,000 of adjusted net income, where £1 more loses all of it; draws that line, and what a pension contribution would cost to get back under it. Dates every three-monthly reconfirmation and the grace period if one's missed, with a calendar file, and writes the note to the nursery and the email to payroll.",
    payoff: "now",
    models: ["recertification", "notches"],
    essays: ["the-benefit-that-ends-by-default"],
  },
  {
    id: "maintenance",
    href: "/maintenance",
    name: "Child Maintenance: What's the Fair Figure, and Do You Need the CMS?",
    short: "Child maintenance",
    when: "You've separated, the children live mostly with one of you, and the money was settled with a round number in a hard week. One of you thinks it's too little, the other too much, and every conversation about it turns into a row. Or there's a CMS case and you don't understand the figure.",
    ask: "What would the Child Maintenance Service set, how do the nights change it, and do we need the CMS at all?",
    does: "Works out the figure the CMS formula would set, step by step, from the paying parent's gross income less pension: nil under £7 a week, the £7 flat rate at £100 or less or on a qualifying benefit, the reduced rate to £200, then 12%, 16% or 19% of the first £800 a week for one, two or three or more children and 9%, 12% or 15% above it to £3,000, after a cut of 11%, 14% or 16% for children living with the paying parent, shared between families if there are children elsewhere. Draws the overnight-stay bands to scale (a seventh off from 52 nights, two from 104, three from 156, half and £7 a child from 175), with the nights to the next edge. Prices the three ways to pay: between you (free), Direct Pay (free) and Collect and Pay (20% on top, 4% off). Dates each child's 16th and 20th and shows what the figure becomes when the eldest leaves. Says it's ignored for Universal Credit. Writes the message with the working, the arrangement to sign, and the CMS scripts for a change of income or missed payments.",
    payoff: "now",
    models: ["bargaining-in-the-shadow", "notches", "anchoring"],
    essays: ["the-figure-you-would-get-anyway"],
  },
  {
    id: "ehcp",
    href: "/ehcp",
    name: "Support at School: Getting an EHC Plan, and When the Council Says No",
    short: "An EHC plan for your child",
    when: "Your child is struggling at school, or can't face going, or manages only mornings on a part-time timetable. You ask about an education, health and care plan and hear that it needs a diagnosis first, that they're making progress, that the school has to spend £6,000 before anyone will look, or that they don't meet the council's criteria. Or you've asked and the council has gone quiet, said no, sent a draft full of \"access to\", stopped delivering what the plan says, or wants to end it.",
    ask: "What does the law actually ask, what's the council's deadline, and what do I send?",
    does: "Reads where you are with an EHC plan in England (no plan yet, waiting, refused an assessment, refused a plan, a draft, a final plan, support not delivered, an annual review, a school move, the plan being ended) and sets the council's statutory clock against today: 6 weeks to decide whether to assess, 16 to decide on a plan, 15 days to comment on a draft, 20 weeks to the final plan; 4 and 12 weeks after a review; the new school named by 15 February (31 March for post-16); two months to appeal, after a mediation certificate due in 3 working days. Answers what you've been told (a diagnosis, progress, the £6,000, the school's agreement, masking, age, a panel's threshold) with the legal test: the child may have special educational needs and may need a plan (s.36(8)). Writes the request for an assessment, the chase letter, the email to the mediation adviser, the letter asking the council to think again, the response to a draft (specific, quantified section F; the school you want), the letter when section F isn't delivered (s.42, an absolute duty), the review and phase-transfer letters, and, if your child is out of school, the letter asking the council to arrange full-time education now (s.19). Says the 2026 White Paper isn't law. Wales, Scotland and Northern Ireland get a pointer.",
    payoff: "now",
    models: ["administrative-burden", "authority-bias", "base-rates"],
    essays: ["two-mays"],
  },
  {
    id: "exclusion",
    href: "/exclusion",
    name: "Excluded From School: Which Meeting, Which Clock, and What Do You Write?",
    short: "Excluded from school",
    when: "The school rings and asks you to collect your child \"to calm down\". Or a letter says three days' suspension, then another says four, and each time it seems pointless to object: a few days, already served. Or it's a permanent exclusion, or a part-time timetable that was meant to be temporary, or a quiet suggestion that a move or home education would keep it off the record.",
    ask: "Which meeting does the law give us, by when, and what do I write?",
    does: "Counts this term's suspension days the way the DfE's statutory guidance (England, 2024) does, together, not one at a time: 5 or fewer and the governors must consider what you write but can't reinstate; more than 5 and you can make them meet, within 50 school days; more than 15, a missed public exam or a permanent exclusion and they must meet within 15 school days, whether or not you ask; no more than 45 days in a school year. Counts in school days, skipping weekends, bank holidays and the holidays you enter. Dates days 1 to 5 at home, full-time education from day 6 (the school's duty for a suspension, the council's for a permanent exclusion), the first day back, the 15 school days to ask for an independent review panel (which can't reinstate, so the governors' meeting is the one that matters), and six months for a disability discrimination claim (.ics). Says that sending home without a letter is an unlawful exclusion even if you agreed, that a part-time timetable needs your agreement and an end date, and that a move or home education is your choice. Writes the email asking whether it was an exclusion, the request for the evidence, numbered representations to the governors (the facts, proportionality, SEN and disability, contributing factors, not being heard, consistency, procedure), the day-6 letter, the review request with an SEN expert, a part-time timetable letter, a stay-on-roll letter and, with an EHC plan, a request for an early review. Wales, Scotland and Northern Ireland get a pointer.",
    payoff: "now",
    models: ["running-totals", "reversibility", "authority-bias"],
    essays: ["every-short-one-counts"],
  },
  {
    id: "admission",
    href: "/admission",
    name: "Refused a School Place: Can You Win the Appeal, and What Do You Write?",
    short: "School place appeal",
    when: "Offer day, and the email names a school two buses away, or none you asked for. Or you've moved house mid-year and the school down the road says it's full. You start the appeal the way you'd explain it to a friend: it's outstanding, it's close, all their friends are going.",
    ask: "Can we win, what does the panel actually weigh, and what do I write by when?",
    does: "For state schools in England (School Admission Appeals Code 2022). Says which test the panel applies: the two-stage test (were the rules applied correctly, and would one more child prejudice the school, which the school must show; then your child's case for this school weighed against that), or, in Reception to Year 2 where the class would go over 30, the narrow infant class size grounds (a mistake that cost you the place, or a decision no reasonable authority would make; personal reasons can't be weighed). Dates the deadline (at least 20 school days from being told, skipping bank holidays and the holiday you enter), the hearing (within 40 school days of the deadline, or 30 of lodging in-year) and the decision (5 school days). Points you at the mistakes worth checking first (distance, sibling, catchment, faith evidence, a late application, looked-after priority). Tests each reason against the panel's real question, \"why this school and not the offered one?\", and with proof: strong, fair, weak, or no weight (\"it's outstanding\"). Writes the request for the allocation numbers, the appeal statement with only the reasons that count, the waiting list letter and, after a loss, the complaint about how the hearing was run (DfE for academies, the Local Government Ombudsman for council schools). With an EHC plan, says not to appeal but to ask for the school to be named. Calendar file (.ics); success rates (about 1 in 5 heard appeals). Wales, Scotland and Northern Ireland get a pointer.",
    payoff: "now",
    models: ["attribute-substitution", "base-rates", "burden-of-proof"],
    essays: ["why-this-school-not-school"],
  },
  {
    id: "transport",
    href: "/transport",
    name: "School Transport: Will the Council Pay, and What Do You Write?",
    short: "School transport",
    when: "The council has refused free school transport: \"within walking distance\", or \"not the nearest suitable school\". Or it's offered a mileage allowance so you drive, or a 90-minute minibus round. Or your child's EHC plan is being drafted, and nobody has mentioned that one sentence in section I will decide the transport.",
    ask: "Does the law say the council has to take my child to school, and how do I make it?",
    does: "Checks the four legal routes to free home to school transport in England (Education Act 1996, schedule 35B), each to the nearest suitable school: special educational needs, a disability or a mobility problem that means they can't reasonably be expected to walk it, at any distance; beyond the statutory walking distance (2 miles under 8, 3 miles from 8), measured along the shortest safe walking route, footpaths included; no safe walking route within it, judged with an adult; and low-income extended rights (8 to 10: over 2 miles; 11 to 16: 2 to 6 miles to one of the three nearest schools, or up to 15 to the nearest school chosen for religion or belief). For a child with an EHC plan, reads section I: named alone, the school counts as the nearest suitable school however far; named \"as a parental preference, parents to provide transport\", the transport appeal can't help and the SEND Tribunal can, within two months of the final plan. Dates the two-stage appeal in working days (20 to ask for a stage one review, 20 for the reply, 20 to escalate, 40 for the panel) with a calendar file (.ics). Says transport must be free and suitable (45 minutes primary, 75 secondary as best practice) and that driving for mileage is only with your agreement. Writes the application letter, the section I letter for a draft plan, the stage one review with numbered grounds, the stage two appeal, the reply to an unsuitable offer, and the request for the council's route measurement. Reception, post-16, Wales, Scotland and Northern Ireland get a pointer.",
    payoff: "now",
    models: ["leverage-points", "defaults", "attribute-substitution"],
    essays: ["the-bus-is-booked-in-section-i"],
  },
  {
    id: "dla",
    href: "/dla",
    name: "DLA for a Child: Could They Get It, and What Do You Write?",
    short: "DLA for a child",
    when: "Your child needs far more looking after than their friends: still in nappies at six, awake three times a night, no sense of danger at the kerb, meltdowns that last an hour. You've heard of Disability Living Allowance but assumed it needs a diagnosis, or is for children with \"real\" disabilities, or that you'd never fill in a 40-page form. Or the form is on the table, and every answer you start sounds like \"that's just how they are\".",
    ask: "Could my child get it, and how do I write the form so the difference shows?",
    does: "Asks the child's age first, because the test is a comparison: substantially more care or supervision than a child of the same age without a disability. Then asks which areas need extra help (personal care, eating, medical care, communication, safety, behaviour, anxiety, moving about), how much it adds up to by day, what happens at night, walking and safety outdoors, and reads which care rate (£30.30, £76.70 or £114.60 a week, 2026/27) and mobility rate (£30.30 from 5, £80.00 from 3) the needs point to. Counts what an award opens: the UC disabled child addition (£164.79 or £514.71 a month), the UC carer element or Carer's Allowance, the benefit cap exemption, a Blue Badge, Motability, 15 funded hours at 2, the £975 Disability Access Fund. Drafts each answer for the form opening with what most children that age do, then what this child needs on top, plus nights, outdoors, and a page for the teacher or SENCo. Writes the call for the form, the letters to the school and the consultant, and the UC journal message; dates the claim from today's call, and the 3rd, 5th and 16th birthdays. Says no diagnosis is needed. Scotland (Child Disability Payment) and Northern Ireland get pointers.",
    payoff: "now",
    models: ["response-shift", "outside-view", "gateway-value"],
    essays: ["normal-for-us"],
  },
  {
    id: "challenge",
    href: "/challenge",
    name: "The DWP Said No: Challenge It?",
    short: "Benefit decision",
    when: "A PIP letter says you scored 6 points, a Universal Credit sanction has landed, or the DWP says you were overpaid. It's printed, numbered and signed by a decision maker, and it reads like the end of the matter, so it goes in the drawer.",
    ask: "How long do I have, how close am I to the line, what usually happens if I push, and what do I send?",
    does: "Dates the one-month deadline for a mandatory reconsideration (and the 13-month outer limit for a late one), or the month to appeal once the reconsideration says no. For PIP, puts the points they gave against the points you think apply, activity by activity, shows how far each component is from the standard (8) and enhanced (12) rates and what the difference is worth a week at the April 2026 rates, and warns that a challenge reopens the whole award. Gives the base rates (about one in four PIP reconsiderations changes the award; about two in three PIP appeals go the claimant's way), and writes the request for the assessment report, the reconsideration letter with each disputed activity set out, or the grounds of appeal.",
    payoff: "now",
    models: ["administrative-burden", "sludge", "base-rates"],
    essays: ["the-first-no-is-a-draft"],
  },
  {
    id: "carers",
    href: "/carers",
    name: "Carer's Allowance: Can You Get It, and Can You Earn This?",
    short: "Carer's Allowance",
    when: "You look after someone for most of the week and work a few shifts as well. Someone said you can't earn more than about £200 a week on Carer's Allowance, so you've either never claimed, or you claim and say no to every extra hour in case it tips you over, or a letter has just said you were overpaid for months you didn't know you were over.",
    ask: "Can I get it, how do my earnings count against the limit, how much room do I have, and when is extra work not worth it?",
    does: "Checks the caring (35 hours a week, a qualifying disability benefit, not in full-time education, the State Pension overlap) and, if you work, counts your earnings the way the test does: gross pay turned into a weekly figure (monthly × 12 ÷ 52), less tax, National Insurance, half of your pension contributions, work expenses, and care costs up to half of what's left. Reads that against the £204 weekly limit (2026/27), where a pound over loses all £86.45, and shows your headroom in pounds and hours, what your biggest pay period would cost, the ways back under if you're over (a pension contribution, salary sacrifice or fewer hours), and the band of pay where you'd keep less than at the limit. Flags the severe disability premium the person you care for could lose, Universal Credit, Scotland's Carer Support Payment and the expected April 2027 limit, and writes the messages to the Carer's Allowance Unit, to payroll, and about an overpayment.",
    payoff: "now",
    models: ["effective-marginal-tax-rate", "notches", "administrative-burden"],
    essays: ["the-pound-that-costs-86"],
  },
  {
    id: "lpa",
    href: "/lpa",
    name: "Power of Attorney: Is It Too Late, and What Does Waiting Cost?",
    short: "Power of attorney",
    when: "You noticed it over Christmas: a parent repeating questions, letters unopened, a bill gone unpaid. Or a friend's family has just spent months in court because nobody could sign for their dad. You know there's a form for this and you've been meaning to get to it. You're not sure whether a diagnosis means it's already too late, or how to bring it up at all.",
    ask: "Can it still be made, what does it cost now against a court later, and what do I do this week?",
    does: "Reads where you are against the line that matters, whether the person can understand what they're signing on a good day, not whether they have a diagnosis: planning ahead, early decline (do it now, with the GP noting capacity), too late (a Court of Protection deputyship), signed but never registered (send it now; it can usually still be registered), registered (show it to the bank), or an old Enduring Power of Attorney (money only; register it). Prices doing it now (£92 per LPA, half or nothing on a low income) against a deputyship (£421 to apply, £100 assessment, £320 a year, a bond, 6 to 10 months) and shows when each would be usable, against a sale or care move date if you have one. Covers joint homes, bank accounts, care fees, gifts, health decisions and DWP appointees, and flags Attendance Allowance and the council tax discount for dementia. Writes the opening for the conversation, a request to the GP, and letters to the bank and the DWP, with the dates in your calendar. England and Wales, with pointers for Scotland and Northern Ireland.",
    payoff: "now",
    models: ["ulysses-contract", "ostrich-effect", "reversibility"],
    essays: ["sign-it-on-a-good-day"],
  },
  {
    id: "will",
    href: "/will",
    name: "No Will Yet: Who Would Get What, and What Would You Change?",
    short: "Making a will",
    when: "You've been meaning to make a will for years. You assume it would all go to your partner anyway, or that there isn't enough to bother. Then a friend dies young, or a baby arrives, or someone at work mentions Will Aid, and you realise you don't actually know what happens.",
    ask: "Without a will, who would get what, and what would I change?",
    does: "Shows who the intestacy rules (England and Wales) would give your estate to, in pounds: an unmarried partner gets nothing; a husband, wife or civil partner takes your belongings, the first £322,000 and half the rest; children share the rest, held in trust until 18; then parents, brothers and sisters, and the Crown. Sets beside it what passes outside a will anyway: a home owned as joint tenants, life insurance in trust, pension death benefits. Flags the gaps: stepchildren, children from an earlier relationship, a separated spouse who still inherits, a will cancelled by marriage, tenants in common, no guardian named, insurance not in trust, a pension nomination never filled in, and a rough inheritance tax figure (unmarried partners get no spouse exemption). Compares Will Aid, Free Wills Month, online services and solicitors, and drafts the notes to take with you, the opener for your partner, a guardian request and letters to the pension scheme and insurer, with the dates in your calendar. Scotland and Northern Ireland explained in words.",
    payoff: "now",
    models: ["defaults", "mortality-salience", "ulysses-contract"],
    essays: ["the-will-you-already-have"],
  },
  {
    id: "carehome",
    href: "/carehome",
    name: "Paying for a Care Home: Who Should Pay, and How Long Does the Money Last?",
    short: "Paying for a care home",
    when: "A parent is in hospital after a fall and the ward says they can't go home. Or they're at home and managing less each month. Everyone's first question is whether the house will have to be sold, and nobody has mentioned the NHS.",
    ask: "Should the NHS be paying, does the house count, and how long does the money last?",
    does: "Asks the health question first: needs that point to NHS Continuing Healthcare (England and Wales; not means-tested, the whole fee), Fast Track for end of life, NHS-funded nursing care in a nursing home (£267.68 a week in England, 2026/27), and Scotland's free personal and nursing care (£260.30 and £117.10 a week, paid even to self-funders who are assessed). Then whether the home counts at all: not while a partner, a relative aged 60+ or disabled, or a child under 18 lives there; not for a temporary stay; not for the first 12 weeks of a permanent move (England and Wales); and a deferred payment means it needn't be sold. Then the money: counted capital against each nation's limit (£23,250 England and Northern Ireland, £50,000 Wales, £36,750 Scotland), the weekly draw on savings after income, Attendance Allowance (self-funders keep it) and personal money, the date the money reaches the limit, and the date to tell the council, about three months before. Flags a top-up when the home charges more than the council's rate, deprivation of assets, a missing power of attorney, and the empty-home council tax exemption. Drafts the checklist request to the NHS, the assessment request to the council and the letter as the limit nears, with the dates in your calendar.",
    payoff: "now",
    models: ["attribute-substitution", "sludge", "cost-of-delay"],
    essays: ["the-house-question"],
  },
  {
    id: "pensioncredit",
    href: "/pensioncredit",
    name: "Pension Credit: Could You Get It, and What Does It Unlock?",
    short: "Pension Credit",
    when: "You, or a parent, live on the State Pension and a bit of a workplace pension. Money is tight in winter, but you own the house and there's some savings, so you've always assumed Pension Credit is for other people. Or a parent won't hear of it: \"I'm not on benefits.\"",
    ask: "Could I get it, what would it be worth with everything it opens, and how far back can a claim made today reach?",
    does: "Estimates the weekly award the way the rules work it out: the minimum (£238 single, £363.25 a couple, 2026/27) plus the severe disability, carer and service charge additions, less income that counts, with savings over £10,000 counted at £1 a week per £500 and the home ignored, and Savings Credit for people who reached State Pension age before April 2016. Adds up what an award unlocks (a free £180 TV licence at 75, the £150 Warm Home Discount, Cold Weather Payments, and with Guarantee Credit usually the whole council tax bill and the maximum Housing Benefit), shows what Attendance Allowance would change for someone who lives alone, and dates the three-month backdating line. Writes the opening for the conversation with a parent, what to say on the claim call, and the letters to TV Licensing and the council. England and Wales, with pointers for Scotland and Northern Ireland.",
    payoff: "now",
    models: ["gateway-value", "administrative-burden", "base-rates"],
    essays: ["the-key-not-the-coin"],
  },
  {
    id: "attendance",
    href: "/attendance",
    name: "Attendance Allowance: Could They Get It, and What Do You Write?",
    short: "Attendance Allowance",
    when: "A parent can't get out of the bath without help any more, holds the wall on the way to the toilet at night, and fell twice last winter. Asked how they are, they say \"I manage\". Someone mentions Attendance Allowance, you download the form, and it's thirty pages of questions about what they can't do, which they will answer with what they can.",
    ask: "Which rate do their needs point to, what else would it open, and what do I actually write on the form?",
    does: "Asks what happens rather than what's wrong (which tasks need a hand, a reminder or watching over; how often by day; what happens at night; falls; whether things are slow or painful) and reads which rate that points to: the lower rate (£76.70 a week, 2026/27) for day or night, the higher (£114.60) for both, or the special rules for someone who may have 12 months or less to live. Counts what an award opens: the £86.05 severe disability amount in Pension Credit for someone who lives alone, Carer's Allowance for a carer (and the clash between the two), and the council tax discount that dementia plus the allowance brings. Drafts each answer for the form in the words the test turns on (the help needed, how often, how long, what goes wrong without it, the last fall), a night section, and the page for someone who knows them. Dates the claim from the call for the form (back within six weeks) and writes the conversation opener, the call, a letter for the GP, and the notes to the Pension Service and the council. Covers PIP under State Pension age, care homes, hospital stays, and Scotland's Pension Age Disability Payment.",
    payoff: "now",
    models: ["response-shift", "gateway-value", "administrative-burden"],
    essays: ["what-i-manage-means"],
  },
  {
    id: "pip",
    href: "/pip",
    name: "PIP: Could You Get It, and What Do You Write?",
    short: "PIP",
    when: "Some days the MS, the arthritis, the depression or the long Covid means you can't stand at the hob or face the shop; other days you're nearly fine. Someone says you should claim PIP. You look at the form, and every question asks whether you can do something, and the honest answer is \"sometimes\". You'd answer from today, and today is a good day.",
    ask: "Would I score enough, which answers decide it, and what do I write when it varies?",
    does: "For each of the twelve PIP activities (preparing food, eating, medicines, washing, the toilet, dressing, talking, reading, mixing with people, budgeting, planning journeys, moving around) it asks what happens on a bad day, how many days a week are like that, and what happens on the others, in plain words mapped to the statutory descriptors and their points. It scores both ways: what counts on most days, and what would count if the bad days turn out to be more than half, since a descriptor applies only on more than 50% of days. Shows the daily living and mobility points against the 8 and 12 lines and the weekly rates (2026/27: £76.70 or £114.60, and £30.30 or £80.00), prints a two-week day count for the activities in play, and drafts each answer with the reliability test built in (safely, well enough, repeatedly, in under twice the time), plus a paragraph on how it varies. Writes the claim call, a letter for the GP or consultant, and a request to record the assessment, dates the form, lists what an award opens (Carer's Allowance, the benefit cap, a Blue Badge, vehicle tax, Motability), and covers the special rules, review forms, Scotland's Adult Disability Payment and the four-point rule that isn't law.",
    payoff: "now",
    models: ["peak-end-rule", "response-shift", "administrative-burden"],
    essays: ["which-day-are-you-describing"],
  },
  {
    id: "wca",
    href: "/wca",
    name: "The Universal Credit Health Form: Which Test, and What Do You Write?",
    short: "UC health form",
    when: "You're on Universal Credit, you've sent a fit note, and the capability for work questionnaire has arrived: pages of activities, each with a ladder of tick boxes. You'd tick the ones that sound like you on an average day, add up the points, and hope 15 is enough. Or you were put in the \"limited capability for work\" group and can't see why nothing changed on the statement.",
    ask: "Which test pays, which of my answers meets it, and what do I write?",
    does: "For each activity on the WCA50 (which replaced the UC50): seventeen with points (moving around, standing and sitting, reaching, lifting, hands, making yourself understood, understanding, finding your way, continence, consciousness, learning, danger, starting and finishing tasks, coping with change, going out, other people, behaviour) and the two eating questions with none, it asks what happens on a bad day, how many days a week, and what happens on the others. It scores both tests the form hides: 15 points for limited capability for work, which on a new claim pays nothing extra, and any single descriptor for limited capability for work-related activity, the health element (2026/27: £217.26 a month for most new claims, £429.80 for pre-2026 claimants, the terminally ill and the severe conditions criteria). Marks every answer that meets the second test on its own, including the 'can't repeat 50 metres within a reasonable time' limb, and what changes if the bad days are most days. Covers the routes that need no points (end of life, cancer treatment, pregnancy risk, hospital, dialysis, substantial risk), dates the three months from the first fit note and the form's four weeks (.ics), prints a two-week day count, drafts each answer and a substantial-risk paragraph, and writes the journal messages, a letter for the GP and a request to record the assessment.",
    payoff: "now",
    models: ["attribute-substitution", "response-shift", "administrative-burden"],
    essays: ["one-sentence-not-fifteen-points"],
  },
  {
    id: "waiting",
    href: "/waiting",
    name: "NHS Waiting List: Can You Be Seen Sooner, and What Do You Write?",
    short: "NHS waiting list",
    when: "The GP is about to refer you, and the hospital on the letter will be whichever one the system defaults to. Or you were referred months ago and there's still no date. Or a text asks whether you still need your appointment. Or the operation was cancelled on the day.",
    ask: "Can I be seen somewhere faster, and how do I ask?",
    does: "For England: finds where you are on the pathway and which right fits. At the referral, the legal right to choose any provider with an NHS contract for a first consultant-led outpatient appointment, physical or mental health (ADHD and autism assessments included), with the exceptions (urgent care, maternity, prison, armed forces, detention) and the ICB caps on independent ADHD providers since 2026. Referred but not seen: re-referral to a shorter queue. Dates 18 weeks from the referral (the NHS Constitution's right to start consultant-led treatment within 18 weeks), when the ICB must take all reasonable steps to offer suitable alternative providers if you ask, and 40 and 52 weeks, with a calendar file (.ics). Says when the 18-week right doesn't apply (you chose to wait, a clinician says waiting is better, a missed appointment). Explains waiting-list validation texts (some trusts discharge non-responders) and the 28-day pledge for an operation cancelled on the day for a non-clinical reason. Writes the letter to the GP naming a provider, a Right to Choose ADHD/autism referral request with the shared care question, the ICB request for an alternative provider, a letter to the consultant when it's got worse, the reply to a validation letter, the 28-day letter and a complaint. Scotland (12-week Treatment Time Guarantee), Wales and Northern Ireland get a pointer.",
    payoff: "now",
    models: ["defaults", "administrative-burden", "cost-of-delay"],
    essays: ["the-queue-you-didnt-pick"],
  },
  {
    id: "healthcosts",
    href: "/healthcosts",
    name: "Prescriptions, Dentist and Eye Tests: Do You Pay, and What If a Penalty Letter Comes?",
    short: "NHS charges",
    when: "You tick a box on the back of the prescription form every month and have never checked it. Or you're on Universal Credit and your pay went up one month. Or you pay for two items a month, one at a time. Or a penalty charge notice has arrived for a prescription or dental treatment months ago.",
    ask: "Should I be paying, which box is true this month, and what do I do about the letter?",
    does: "For England, with the 2026/27 charges (£9.90 an item; prepayment certificates £32.05 for 3 months, £114.50 for 12, £19.80 for HRT; dental Bands 1 to 3 at £27.90, £76.60 and £332.10): reads what you pay for prescriptions, the dentist, sight tests, glasses vouchers and hospital travel from age, full-time education, pregnancy or a recent birth, the medical exemption conditions, eye conditions and the low-income benefits or an HC2/HC3. Checks the Universal Credit line (net earnings of £435 or less in the last assessment period, £935 with a child element or limited capability for work), which changes month by month. Flags a missing MedEx or MatEx, that free prescriptions at 60 don't cover the dentist, and when a prepayment certificate pays. For a penalty charge notice: the penalty (five times the charge, capped at £100), the surcharge after 28 days (half the penalty, capped at £50), the date, and whether to challenge with proof, pay by Direct Debit, or find the month first. At the dentist: one charge per course, free follow-on treatment within 2 months, failed fillings and crowns redone free within 12 months, and what to do with no NHS dentist. Writes the challenge, the request to waive the penalty, the GP request for a MedEx, the free-repair letter and the letter to the ICB, with a calendar file (.ics). Scotland, Wales and Northern Ireland get a pointer.",
    payoff: "now",
    models: ["notches", "recertification", "administrative-burden"],
    essays: ["the-box-on-the-back-of-the-form"],
  },
  {
    id: "rent",
    href: "/rent",
    name: "The Rent's Going Up: Pay It or Challenge It?",
    short: "Rent increase",
    when: "The landlord or the agent says the rent goes up in a couple of months. It feels like a lot, but you don't know whether it's unfair, and you don't want to be the tenant who makes trouble, so you're about to pay it.",
    ask: "Is the notice valid, is the new rent above what similar homes let for, and what do I send before it starts?",
    does: "Checks the notice before the number under the rules in force in England since 1 May 2026 (Form 4A, two months' notice, starting on a rent day, once every 52 weeks; a text or email isn't one). Then puts the new rent against what similar homes nearby let for, not against last year's rent, and says whether to accept, negotiate or ask the tribunal, which can no longer set the rent higher than the landlord asked, or backdate it. Dates the last day to apply, with a calendar file, and writes the letter: why the notice doesn't work, your evidence and an offer, or the note that you've applied.",
    payoff: "now",
    models: ["relative-thinking", "anchoring"],
    essays: ["not-how-much-it-went-up"],
  },
  {
    id: "notice",
    href: "/notice",
    name: "A Notice to Leave: Do You Have to Go?",
    short: "Notice to leave",
    when: "The landlord has served a notice saying they want the home back, with a date on it. It looks official, it reads like a deadline, and you're about to start packing, or to stop paying because it feels over anyway.",
    ask: "Does this notice work, when could I really have to leave, and what do I send now?",
    does: "Checks the notice under the rules in force in England since 1 May 2026: section 21 has gone; a section 8 has to be on Form 3A, name a ground and give that ground's notice (four months for selling or moving in, four weeks for arrears, two weeks for a breach); and selling or moving in can't end a tenancy in its first year. Then lays out the steps, each at the earliest the law allows, so the date on the notice reads as the earliest the landlord can ask a court, not the day you leave. For rent arrears it works out the figure that takes you under the three-month line the court has to follow. Writes the letter to the landlord (why it doesn't work, an offer on the arrears, or a calm acknowledgement) and the one to the council, which owes you help once the date is within 56 days.",
    payoff: "now",
    models: ["authority-bias", "ostrich-effect"],
    essays: ["the-date-on-the-notice"],
  },
  {
    id: "homeless",
    href: "/homeless",
    name: "Losing Your Home: What Does the Council Have to Do?",
    short: "Asking the council for help",
    when: "You're about to lose your home, or already have: a notice, an eviction date, family saying you have to go, a relationship ending, somewhere that isn't safe. You went to the council and were told to come back when there's a bailiff date, that you're not a priority, or handed a list of letting agents. Or you've had a letter saying no, or an offer of somewhere that won't work.",
    ask: "What does the council actually have to do for me now, and what do I send?",
    does: "Reads where you are with the council in England (about to lose your home, homeless now, turned away, applied and waiting, offered somewhere, a decision letter) and lists what it owes you at that point under Part 7 of the Housing Act 1996, each marked owed now, likely, or later: an application and inquiries once it has reason to believe you may be homeless or threatened within 56 days, with no form or proof required first; a written assessment and personal housing plan; help to keep your home or find another (the prevention duty, which since May 2026 a valid section 8 notice triggers on its own); somewhere to stay straight away if it has reason to believe you may be in priority need (children, pregnancy, 16 or 17, a care leaver under 21, domestic abuse, an emergency, or vulnerability through health, age or leaving an institution); 56 days of help to find somewhere; and the main housing duty. Dates the 56-day line, the relief duty and the 21-day review deadline. Writes the application (including after being turned away, saying a conversation isn't a decision), the review request with a request for your file and for accommodation pending review, or the reply to an offer that accepts it and asks for a review of suitability, because refusing can end the duty. Wales, Scotland and Northern Ireland get a pointer.",
    payoff: "now",
    models: ["authority-bias", "administrative-burden", "cost-of-delay"],
    essays: ["the-desk-is-not-the-decision"],
  },
  {
    id: "repairs",
    href: "/repairs",
    name: "The Landlord Won't Fix It: What Now?",
    short: "Repairs",
    when: "The mould keeps coming back, the boiler cuts out, the window won't shut. You've mentioned it at the door and on the phone, they said they'd pass it on, and months later you're still living with it and assuming they're dealing with it.",
    ask: "How long have they really known, what date do I give them, and what do I do when it passes?",
    does: "Puts two clocks side by side: how long you've lived with it, and how long the landlord has known in writing, because a landlord's duty to repair starts on notice and every remedy counts from a report you can show. Grades the problem (an emergency gets 24 hours, and no heating counts as one from October to March or with someone vulnerable at home), gives council and housing association tenants Awaab's Law's statutory timescales (investigate within 10 working days, safety work within 5 more; phase 2 adds cold, electrics, pests and more from 30 November 2026), and dates the ladder: their reply-by, one chaser, then the council's housing team or a formal complaint and the Housing Ombudsman. Writes the report, the chaser and the council letter or complaint, and warns against holding back rent.",
    payoff: "now",
    models: ["illusion-of-transparency", "ostrich-effect"],
    essays: ["they-dont-know-until-its-written"],
  },
  {
    id: "servicecharge",
    href: "/servicecharge",
    name: "Service Charge Bill: Do You Have to Pay It, and What Do You Write?",
    short: "Service charge",
    when: "You own a flat (or a house) on a lease, and the service charge demand is bigger than you expected: a share of a roof or windows you weren't told about, a year-end balancing charge, a line of fees. It feels like a choice between paying it all and refusing it all, and someone has mentioned that landlords can take the flat.",
    ask: "Do I have to pay all of this, what can I hold back, and what do I write?",
    does: "For leaseholders in England and Wales. Runs the checks with yes-or-no answers first, and says what each does to the money: no landlord's name and address, or no summary of your rights, delays the bill until it's fixed; works over £250 a flat without consultation are capped at £250 unless a tribunal grants dispensation (section 20); costs spent more than 18 months before they were demanded, without a written warning, aren't payable at all (section 20B), with the cut-off date worked out from your demand. Then reasonableness and fees, which the tribunal decides on evidence. Splits the bill into what to pay now and what's in question, because paying isn't agreeing (section 27A(5)). Explains the limits on forfeiture (nothing for £350 or less; nothing for a disputed service charge until it's decided), what to do with a county court claim, the building safety protections in England, and the 2024 Act's changes from April and November 2027. Writes the request for the summary, invoices and consultation notices, the letter holding a defective demand, the letter paying the clear part and disputing the rest, and the reply to a forfeiture threat. Pointers for Scotland, Northern Ireland, freehold estate charges and renters.",
    payoff: "now",
    models: ["burden-of-proof", "bargaining-in-the-shadow"],
    essays: ["delay-cap-or-delete"],
  },
  {
    id: "records",
    href: "/records",
    name: "Your Records: Get What They Hold on You, and What If They Don't Reply?",
    short: "Your records",
    when: "You're in a dispute with an organisation (an insurer, an employer, the DWP, a lender, the council, a school) and it keeps quoting a file you've never seen: a call you don't remember, an assessor's report, witness statements, notes. It feels like you have to argue blind, or that asking would make things worse.",
    ask: "How do I get what they hold on me, by when do they have to send it, and what if they don't?",
    does: "A subject access request, anywhere in the UK, from the first letter to the ICO. Free, no reason needed, one calendar month from the day they get it. Says what to ask for from whoever holds it (call recordings and claim notes from an insurer, the investigation report and emails from an employer, the PA4 or WCA report from the DWP, the affordability assessment from a lender), and asks for everything as well so a narrow search can't miss it. Works out the deadline: the corresponding date next month, moved off weekends and bank holidays; started from when they had your ID; paused while they waited for a clarification (the 2025 Act's \"stop the clock\"); extended by two months only if they said so, with reasons, inside the first month. Warns when another deadline (a mandatory reconsideration, Acas, a tribunal) comes first, because the request doesn't stop any other clock, and when CCTV is about to be overwritten. Writes the request, the ID and clarification replies, the challenge to a thin extension, the letter asking for what's missing, the reply to a fee or refusal, the complaint under the new right to complain (from 19 June 2026), and the text for the ICO, with the three-month date.",
    payoff: "now",
    models: ["information-asymmetry", "value-of-information", "burden-of-proof"],
    essays: ["the-file-theyve-already-read"],
  },
  {
    id: "flexible",
    href: "/flexible",
    name: "Flexible Working: Ask So It's Hard to Refuse, and What If They Say No?",
    short: "Flexible working",
    when: "You want to start at 8 and leave at 4 for the school run, or drop to four days, or work from home twice a week. You're about to send a two-line email, or you already did, and the answer came back in two lines too: no, \"we need full cover.\" Nobody sat down with you.",
    ask: "How do I ask so it's hard to say no, and if they've said no, was it done properly?",
    does: "For employees in Great Britain (with a cautious read for Northern Ireland). A day-one right since April 2024: two statutory requests in any 12 months, one at a time; two months to decide, appeal included; no refusal without consulting you first, and only for one of eight business reasons. Before you ask: lists the reasons they're likeliest to give for what you're asking (customer demand for different hours, reorganising work for fewer days, quality and performance for working from home) with a line to answer each in the request, warns that an agreed change is permanent unless you ask for a trial or an end date, and writes the statutory request with everything the law requires. Waiting: dates the decision and the chaser, and says when it's late. Refused: checks the refusal (no consultation, a reason not on the list, wrong facts, too late), dates the safe day to contact Acas, notes the uncapped routes (childcare and indirect sex discrimination, disability and reasonable adjustments), and writes the appeal with a trial offered. Agreed: asks for it in writing.",
    payoff: "now",
    models: ["pre-mortem", "reversibility"],
    essays: ["write-their-no-first"],
  },
  {
    id: "dismissed",
    href: "/dismissed",
    name: "Dismissed: Do You Have a Claim, and By When?",
    short: "Dismissed",
    when: "You've been sacked, given notice, or pushed until you resigned. Someone says you can't do anything without two years' service, and that you've got three months anyway, so you're waiting to see how the appeal goes.",
    ask: "Do I have a claim, how long do I really have, and what do I do this week?",
    does: "Dates the day to contact Acas by: six months less a day for jobs ending from 1 October 2026 (three before; three in Northern Ireland), and an internal appeal doesn't pause it. Once you've contacted Acas, works out the claim deadline with the pause and the one-month rule. Counts your service the way the law does, adding the statutory notice you weren't given (so a dismissal on the spot in late December can count as ending in 2027), and sets it against the line: two years, or six months for jobs ending from 1 January 2027. Then each claim: unfair dismissal, the reasons that need no service at all (asking about pay or holiday, pregnancy, whistleblowing, health and safety), discrimination, notice pay. Gives the basic award and notice pay figures, and writes the request for written reasons, the appeal and the notice pay letter.",
    payoff: "now",
    models: ["notches", "backward-planning"],
    essays: ["the-day-before-the-line"],
  },
  {
    id: "redundancy",
    href: "/redundancy",
    name: "Made Redundant: Is the Money Right?",
    short: "Redundancy pay",
    when: "Your role is going and a figure has arrived, maybe with a settlement agreement to sign. It sounds like a lot, a few months' pay, but you can't tell which parts you'd get anyway and which part they're paying you to sign for.",
    ask: "What does the law owe me whether or not I sign, how much of the offer is on top, and what do I send before I agree?",
    does: "Works out the three lines owed by law on the rates from 6 April 2026: statutory redundancy pay by age and full years (the £751 weekly cap, £783 in Northern Ireland), notice (the legal minimum often beats the contract, and still counts towards your service when they pay in lieu) and holiday not taken. Splits any offer into owed-anyway and on top, so a settlement agreement is judged by the part that pays for your signature, shows the £30,000 tax-free band, and turns the total into months of your outgoings. Dates the Acas deadline (six months for jobs ending from 1 October 2026) and writes the email asking for the breakdown and the reply to a settlement agreement. An insolvent employer gets the government scheme's capped figures.",
    payoff: "now",
    models: ["batna", "mental-accounting"],
    essays: ["the-price-of-your-signature"],
  },
  {
    id: "leaving",
    href: "/leaving",
    name: "Leaving a Job: Is Your Last Pay Right?",
    short: "Final pay",
    when: "You've left a job, or you're about to, and the last payslip is the one nobody checks. It has a holiday line, maybe a deduction for training or notice, and you can't tell whether the numbers are right.",
    ask: "What should the final pay include, does the payslip match, and can they take that deduction?",
    does: "Works out the holiday you built up and didn't take (at a day's real pay: your salary over the days you work, not over 365, which pays each day about 29% less; or 12.07% of hours for irregular hours), any notice cut short and any days not paid, and checks them against the payslip. Judges each deduction against the rule that it needs a written term or your written agreement first, with overpayments the exception and the minimum wage as a floor. Dates the Acas deadline (six months for pay dates from 1 October 2026) and writes the email asking them to check it, then the formal one if they don't.",
    payoff: "now",
    models: ["denominator-neglect"],
    essays: ["check-the-denominator"],
  },
  {
    id: "taxcode",
    href: "/taxcode",
    name: "Is Your Tax Code Right?",
    short: "Tax code",
    when: "Your payslip has a code on it you've never read: 1257L, maybe with an M1 after it, or BR, or a K. You started a job without a P45, or you've got two jobs, or a pension and a State Pension, or a company car that went back. The tax looks high, or suspiciously low, and you assumed it was just what tax is.",
    ask: "Is my tax code right, what is it costing me by 5 April, and how do I get it back?",
    does: "Reads the code part by part (the number times ten as tax-free pay, the letter, an S or C for Scotland or Wales, W1, M1 or X for the emergency basis), builds the code your details should give from the 2026/27 allowance and bands, Marriage Allowance, benefits, State Pension, expenses and tax owed, and runs both through the year payslip by payslip. Says what the difference comes to by 5 April and how much has already gone, which a corrected cumulative code gives back in one payslip until the year closes. Checks the payslip's own tax against the code, flags a second job with its own allowance, a missing P45, the wrong starter-checklist statement and a pension's first emergency-taxed withdrawal, and writes what to tell HMRC and the message to payroll.",
    payoff: "now",
    models: ["running-totals"],
    essays: ["before-the-total-closes"],
  },
  {
    id: "workcosts",
    href: "/workcosts",
    name: "Tax Back on Work Costs: What Can You Claim, and for Which Years?",
    short: "Tax back on work costs",
    when: "The work tunic goes in your own washing machine every night. You drive between jobs in your own car and get 25p a mile, or nothing. For two years there was no office to go to. You pay a registration fee to keep the job. Nobody at work has mentioned that any of it is a tax claim, and you'd assumed the payslip was the end of it.",
    ask: "What can I claim back, for which years, and how much is it?",
    does: "For employees anywhere in the UK. Works out tax relief for each of the five tax years a claim can still reach (four back and this one), at your top rate (England, Wales and Northern Ireland 20/40/45%; Scotland's six bands, year by year). Uniform and protective clothing you wash yourself: the flat rate, £60 for most jobs, £125 for nurses and healthcare staff, £140 for police officers, or your job's listed amount, no receipts. Your own car for business journeys (not commuting): the gap between what your employer pays and the approved rate, 45p a mile to 2025/26 and 55p from 6 April 2026 (the first rise in fifteen years), 25p after 10,000 miles, 24p motorcycles, 20p bicycles. Working from home: £6 a week for weeks your employer required it, 2022/23 to 2025/26 only, as the relief ended in April 2026. Professional fees on HMRC's approved list, and tools with receipts. Dates the oldest year (2022/23 closes on 5 April 2027) with a calendar file, says whether it's the online claim or P87 (up to £2,500 a year) or Self Assessment, and writes the claim, the covering letter, the request for your employer's homeworking confirmation, the request to be paid 55p backdated, and the chaser.",
    payoff: "now",
    models: ["cost-of-delay", "sludge"],
    essays: ["one-year-falls-off-each-april"],
  },
  {
    id: "uc",
    href: "/uc",
    name: "Universal Credit and Your Pay: Which Months Drop, and Is the Extra Shift Worth It?",
    short: "UC and your pay",
    when: "You're on Universal Credit and paid weekly, fortnightly or every four weeks. Most months the payment is about the same, then one month it drops by hundreds, or to nothing, a week after the extra pay has already gone on bills. Or you've been offered more hours and can't tell what you'd actually keep.",
    ask: "Which payments will drop, by how much, does it cost me anything over the year, and what is an extra shift worth?",
    does: "Lays your next twelve assessment periods against your paydays (weekly, fortnightly, four-weekly, monthly on a date or the last working day, for you and a partner) and estimates each month's award: the maximum from your statement or built from 2026/27 rates (standard allowance, children with the two-child limit gone, LCWRA, carer, housing, childcare), less 55% of take-home pay over the work allowance (£427 with housing, £710 without), other income and the savings tariff. Shows which periods catch an extra payday, the payment that drops and its date, and sets the year as paid against the same pay spread evenly: usually the same to the pound, so the drop is timing, not loss. Says when it isn't (pay under the work allowance wasted, a nil month that can close the claim, surplus earnings over £2,500), flags monthly pay moved by a weekend or bank holiday that the DWP should count in its normal period, and dates what to put aside from which payday. Prices extra hours after tax, NI and the taper. Writes journal messages for a wrong earnings figure, a doubled salary and a coming nil month, with the dates in your calendar.",
    payoff: "now",
    models: ["aliasing", "effective-marginal-tax-rate", "mental-accounting"],
    essays: ["the-month-with-two-paydays"],
  },
  {
    id: "unlocks",
    href: "/unlocks",
    name: "What Universal Credit Unlocks: What's Waiting, and What Do You Have to Ask For?",
    short: "What UC unlocks",
    when: "You're on Universal Credit, or might get a little of it, and you think the award is all there is. Nobody has mentioned the school meals, the Healthy Start card, the broadband tariff or the savings bonus, and you've never been sure whether you can tick the free-prescription box.",
    ask: "What does my claim open, what is each worth, which do I have to ask for, and which change with the month?",
    does: "Lists what a Universal Credit claim opens in your nation, sorted by the clock each runs on: ask once and it keeps going (free school meals, which every UC family in England gets from September 2026, with holiday clubs and pupil premium at £7,400 a year of take-home or less; social broadband at about £12 to £25 a month; water social tariffs and WaterSure; Help to Save's 50% bonus; Council Tax Reduction; 15 funded hours for a two-year-old at £15,400 or less; in Scotland the £28.20-a-week Scottish Child Payment), one-offs with a window (the £500 Sure Start Maternity Grant; Scotland's Best Start payments; Wales's School Essentials Grant; Scotland's clothing grant), decided on a date (the £150 Warm Home Discount on 23 August; Cold Weather Payments; Winter Heating Payment), and re-checked every month (free prescriptions, dental and glasses at £435 or £935 of take-home; Healthy Start at £408). Prices each where it can, marks the ones that depend on a high month or sit just over a line, lets you tick off what you have, dates the windows, and writes the messages to the broadband provider, the water company, the council and the school.",
    payoff: "now",
    models: ["gateway-value", "administrative-burden", "notches"],
    essays: ["every-key-has-its-own-clock"],
  },
  {
    id: "sick",
    href: "/sick",
    name: "Off Sick: What Are You Owed, and What Do You Send?",
    short: "Off sick",
    when: "You're off work ill, or you were last month, and the payslip has little or no sick pay on it. You assumed that was right: the first three days don't count, and part-timers don't earn enough to get it anyway. Or you've been off for months and haven't asked what happens when sick pay stops.",
    ask: "What sick pay am I owed for these days, when does it run out, and what do I need to send before then?",
    does: "Prices your days off under the rules since 6 April 2026: Statutory Sick Pay from the first day you'd have worked, with no earnings floor, at £123.25 a week or 80% of your average pay if less, divided across the days you normally work. Sets that against what the old rule (three waiting days, a £125 floor) would have paid, checks it against what's been paid, and flags any days a late notice could cost. If you're still off, draws the weeks ahead through company sick pay and SSP to where it stops at 28 weeks, counting a linked earlier spell, and dates the fit note (day eight), the SSP1 form (by week 23) and the New Style ESA claim (up to three months before the end). Writes the message telling work, the request for unpaid SSP, and the early request for the SSP1.",
    payoff: "now",
    models: ["half-life-of-facts", "backward-planning"],
    essays: ["the-rule-you-remember"],
  },
  {
    id: "sell",
    href: "/sell",
    name: "Sell It, Keep It, or Let It Go?",
    short: "Sell or keep",
    when: "Something you own sits unused: the bike in the hall, the camera in a drawer, last year's phone. You keep meaning to sell it once you've worked out what it's worth, and what you paid keeps getting in the way.",
    ask: "If I didn't have it, would I buy it today for what it would sell for, and if not, what should I ask and what's the lowest I'll take?",
    does: "Asks the buyer's question against what similar ones actually sold for. Yes: keep it. Not sure: box it with a date (and a calendar reminder), and it goes if you haven't fetched it. No: sell it, unless selling pays less than your time, in which case give it away. Prices it from sold listings, never from what you paid, at a precise number if you want the most or a round one if you want it gone, and ends in the listing, the lowest offer to take and the reply to a lowball.",
    payoff: "now",
    models: ["status-quo-bias", "sunk-cost", "anchoring"],
    essays: ["what-you-paid-isnt-on-the-listing"],
  },
  {
    id: "keep",
    href: "/keep",
    name: "Still Worth Paying For?",
    short: "Keep or cancel",
    when: "The subscriptions have piled up — the gym, the streaming services, the app that renewed in March, the yearly one you'd forgotten — and each renews itself without anyone asking whether it's still worth it.",
    ask: "If I didn't have this, would I sign up today, at this price, for the use I actually get?",
    does: "Goes through your subscriptions one by one: what each costs a year and a use (counting last month's uses, not planned ones), whether paying per use would be cheaper, and the fresh-start question. A 'not sure' on something easy to rejoin reads as cancel and see if you miss it; the whole list ends in what cancelling would free a year.",
    payoff: "now",
    models: ["status-quo-bias", "reversibility"],
    essays: ["the-subscription-you-wouldnt-buy-today"],
  },
  {
    id: "trial",
    href: "/trial",
    name: "Before the Trial Ends",
    short: "Free trial",
    when: "You're about to start a free trial — the streaming service for one series, the app with a week free, the box with the first one on the house — and you fully intend to cancel if it isn't worth it. So did everyone it ever charged.",
    ask: "When do I have to cancel by, and can I flip the default so it ends unless I choose it?",
    does: "Asks whether cancelling today keeps the free time: if it does, cancel now and the trial ends on its own. If not, works out the cancel-by date (two days before the first charge), says what forgetting would cost, puts the date on your return desk and in your calendar, and on the day asks the fresh-start question with the price in it. Keeps your record: how many trials you cancelled, kept or got charged for, against what you expected at sign-up.",
    payoff: "later",
    models: ["defaults"],
    essays: ["make-the-trial-end-on-its-own"],
  },
  {
    id: "act",
    href: "/act",
    name: "Decided Isn't Done",
    short: "Make it happen",
    when: "You've made the call — and it was the right one — but a week later it's still just a call. Nothing has actually moved.",
    ask: "What's the first concrete move, exactly when will I make it, and what would tell me to stop and reconsider?",
    does: "Turns a decision into an if-then plan that fires on a cue — the smallest first move, a backup for the obstacle, and a tripwire to reconsider — after checking the plan is even the right tool and the problem isn't that you don't want it.",
    payoff: "later",
    models: ["implementation-intentions"],
    essays: ["deciding-and-doing"],
  },
  {
    id: "trace",
    href: "/trace",
    name: "And Then What?",
    short: "Trace",
    when: "A move looks good right now, but you suspect the bill comes later.",
    ask: "Where does the effect I want turn into the one I have to live with?",
    does: "Traces a decision past its first-order effect — and then what, and then what — and reads the sign pattern to find where it flips on you.",
    payoff: "now",
    models: ["second-order-effects", "goodharts-law"],
    essays: ["second-order-thinking", "the-bill-comes-later", "metric-not-the-mission"],
  },
  {
    id: "cool",
    href: "/cool",
    name: "Cool the Call",
    short: "Cool",
    when: "You're about to decide while hot — angry, panicked, infatuated, or rushed by a clock.",
    ask: "Should I decide this now at all, or once I'm cool?",
    does: "Settles the real choice when you're hot — decide-now-or-later — then hands you two research-backed ways to manufacture the distance to see it straight.",
    payoff: "now",
    models: ["self-distancing"],
    essays: ["advice-you-dont-take", "the-option-to-wait"],
  },
  {
    id: "regret",
    href: "/regret",
    name: "Ask Your Older Self",
    short: "Older self",
    when: "You keep leaning one way, and you can't tell if that's the real call or just how you feel sitting here right now — not hot, exactly, just a pull you can't tell is durable.",
    ask: "Which way will I be glad I went — ten minutes from now, ten months, ten years?",
    does: "Plays the pull forward to three horizons — ten minutes, ten months, ten years — reads how it changes across them, and weighs it against the regret you can't feel now: the road not taken. So a feeling that won't last can't outvote the one that will.",
    payoff: "now",
    models: ["self-distancing"],
    essays: ["advice-you-dont-take"],
  },
  {
    id: "advise",
    href: "/advise",
    name: "Advise a Friend",
    short: "Advise a friend",
    when: "You could tell a friend exactly what to do in your situation — but your own identical version stays a fog. You're not hot, just unable to see your own call the way you'd see anyone else's.",
    ask: "What would I tell a friend in this spot — and would I actually take that advice myself?",
    does: "Puts your decision in a friend's name so the answer comes clear (Solomon's paradox), then asks the harder half: would you take it? If not, it names the real obstacle — fear, sunk cost, other people's opinion, the comfort of not choosing — and hands you the tool built for it.",
    payoff: "now",
    models: ["self-distancing"],
    essays: ["advice-you-dont-take"],
  },
  {
    id: "tripwire",
    href: "/tripwire",
    name: "Set a Tripwire",
    short: "Tripwire",
    when: "You've made a call, or seen where one could quietly go wrong later — and you don't want to be the one deciding whether to reconsider once you're in the thick of it.",
    ask: "What signal, on what date, would tell me to stop and re-decide?",
    does: "Turns a decision into a state and a date — an observable signal you can't argue with, set while you're calm — and hands it back to you on that day at the return desk, so a call going wrong can't coast past the point it stopped being right.",
    payoff: "later",
    models: ["tripwires"],
    essays: ["tie-me-tighter"],
  },
  {
    id: "rule",
    href: "/rule",
    name: "Make It a Rule",
    short: "Make a rule",
    when: "It's not one decision — it's the same small call you keep facing: the after-hours message, the impulse buy, the \"quick\" favour that eats the evening. You re-decide it from scratch every time, usually while tired or tempted, and usually the way you later wish you hadn't.",
    ask: "Should I keep making this call case by case — or make it once, as a rule, and stop spending the willpower?",
    does: "Turns a recurring decision into a standing rule: checks it actually recurs, forces the call into a bright line you can tell you've broken, makes you name the rare exceptions that should genuinely override it, and schedules a review on the return desk — so you decide it once, cold, instead of a hundred times under pressure.",
    payoff: "now",
    models: ["bright-line-rules"],
    essays: ["decide-it-once"],
  },
  {
    id: "premortem",
    href: "/premortem",
    name: "The Pre-mortem",
    short: "Pre-mortem",
    when: "You're about to commit to something big and hard to undo.",
    ask: "If this has failed a year from now, what went wrong?",
    does: "Declares the plan dead before it starts, writes the history of the failure, then turns each cause into a fix, an accepted risk, or a tripwire on your calendar.",
    payoff: "later",
    models: ["pre-mortem", "inversion"],
    essays: ["hold-the-funeral-first"],
  },
  {
    id: "decide",
    href: "/decide",
    name: "The Decision Journal",
    short: "Decide",
    when: "A decision is worth thinking through carefully — and worth remembering how you thought.",
    ask: "What do I expect to happen, and how sure am I?",
    does: "A worksheet that walks the models, records your reasoning and your forecast, and schedules the one thing that teaches: coming back to compare it against what actually happened.",
    payoff: "later",
    essays: ["experience-doesnt-teach"],
  },
  {
    id: "debrief",
    href: "/debrief",
    name: "The Outcome Isn't the Verdict",
    short: "Debrief",
    when: "Something already happened — a call that paid off or blew up — and you never logged it in advance. Now you're trying to work out what to actually learn from it.",
    ask: "Am I grading the decision, or just the result it happened to get?",
    does: "Reconstructs the call under a hindsight guard — what you knew then, not what you know now — grades it apart from the outcome, and lands it on the four cells: the win to bank, the win to fix, the loss to keep, the loss to fix.",
    payoff: "now",
    essays: ["decision-quality", "the-honest-number-comes-after"],
  },
  {
    id: "review",
    href: "/review",
    name: "The Return Desk",
    short: "Review",
    when: "A while ago you logged a decision or armed a tripwire — and you want to know if anything's due.",
    ask: "What did I schedule myself to come back and check?",
    does: "Gathers every review and tripwire check you've scheduled across the tools into one queue, and links each straight to where you answer it — so the return stops depending on memory.",
    payoff: "ongoing",
    essays: ["the-return", "the-last-inch"],
  },
  {
    id: "practice",
    href: "/practice",
    name: "Practice",
    short: "Practice",
    when: "No decision in front of you — you just want to get better at the judgment underneath them.",
    ask: "Which of the three numbers under a forecast is my weakest?",
    does: "Three short trainers — how sure to be, how to reach a number at all, and how much a new fact should move you — shown beside your real record from the journal.",
    payoff: "ongoing",
    models: ["calibration", "fermi-estimation", "base-rates"],
    essays: ["three-numbers-for-an-uncertain-world", "the-compound-needs-evidence", "your-ninety-percent", "how-much-should-this-change-your-mind", "guessing-on-purpose", "orders-of-magnitude"],
  },
];

const byId = new Map(tools.map((t) => [t.id, t]));

export function getTool(id: string): Tool {
  const t = byId.get(id);
  if (!t) throw new Error(`Unknown tool id: ${id}`);
  return t;
}

/**
 * The instruments whose idea a given essay explores — the bridge from reading
 * about a way of thinking to working it on a decision of your own. Preserves the
 * registry order, so the more foundational instruments lead. Mirrors
 * `getThreadsForEssay` in threads.ts.
 */
export function getToolsForEssay(slug: string): Tool[] {
  return tools.filter((t) => t.essays?.includes(slug));
}

/**
 * The instruments that practice a given mental model — the bridge from
 * understanding an idea as a concept to running it on a decision of your own.
 * The twin of `getToolsForEssay`, keyed by a model id instead of an essay slug,
 * so the models page can offer the instrument the way the essay page does.
 * Preserves registry order, so the more foundational instruments lead.
 */
export function getToolsForModel(modelId: string): Tool[] {
  return tools.filter((t) => t.models?.includes(modelId));
}

/**
 * The size of the toolkit, derived from the registry.
 *
 * For fifteen sessions the count lived in the prose as an English word, copied
 * into five places — the guided front door's header and its browse link, the
 * walkthrough, the router's own comment, the search index — and every one of
 * them silently went stale the moment a tool was added. By the seventeenth
 * instrument the whole site was still telling people it held fifteen. The names
 * and one-liners already flow from this module alone so they can't drift; the
 * count never did, and drift is exactly what a hardcoded number invites. This is
 * the missing single source: every surface that names a number now reads it from
 * here, so the toolkit can't misreport its own size again.
 */
export const toolCount = tools.length;

const ONES = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight",
  "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen",
  "sixteen", "seventeen", "eighteen", "nineteen",
];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty"];

/**
 * Spell a small non-negative integer for prose ("seventeen"). Covers the range
 * the toolkit could plausibly grow into; anything larger falls back to digits,
 * so the helper degrades to something true rather than throwing.
 */
export function spellCount(n: number): string {
  if (!Number.isInteger(n) || n < 0) return String(n);
  if (n < 20) return ONES[n];
  if (n < 60) {
    const tens = TENS[Math.floor(n / 10)];
    const ones = n % 10;
    return ones === 0 ? tens : `${tens}-${ONES[ones]}`;
  }
  return String(n);
}

/** The toolkit's size, spelled for prose ("seventeen"). */
export const toolCountWord = spellCount(toolCount);

export type ToolGroup = {
  id: string;
  /** The heading — the class of moment these tools serve. */
  title: string;
  /** One line under the heading. */
  blurb: string;
  toolIds: string[];
  /**
   * List the tools by their short labels on the homepage. For a group whose
   * full names, run together, are too long to scan (the letters group is nine
   * question-shaped titles), the short labels name the letter in front of you:
   * "Parking ticket", "Council tax", "Bailiff's letter".
   */
  compact?: boolean;
};

export const toolGroups: ToolGroup[] = [
  {
    id: "money-letters",
    title: "A letter, bill or message wants money — or you're owed some",
    blurb:
      "A parking ticket, a speeding letter, a catch-up bill, an energy bill you've fallen behind on, more debts than money to pay them, a council tax reminder, a mortgage payment you can't make, a tax return due, a collector chasing an old debt, a court claim form, a bailiff's letter, a benefit decision that went against you, a flight that left you stranded, a train that was late again and the claim you never got round to, a package holiday changed, cancelled or not as booked, a purchase that went wrong, a phone or broadband contract that went up, slowed down or stopped working, an insurance claim turned down, a message that wants paying now, money lost to a scam the bank won't pay back, or an organisation quoting a file about you that you've never seen. Each comes with a rule most people don't know and a deadline that won't wait. These turn the rule into a number, a letter you can send and the date to send it by.",
    toolIds: ["scam", "fraud", "refund", "broadband", "insurance", "flight", "train", "holiday", "parking", "speeding", "catchup", "energy", "budget", "counciltax", "mortgage", "taxreturn", "collector", "claim", "bailiff", "challenge", "records"],
    compact: true,
  },
  {
    id: "renting",
    title: "Renting and your home: repairs, the rent, a notice to leave, the deposit, the council, the service charge",
    blurb:
      "The landlord won't fix the damp, is putting the rent up, wants the home back, or is keeping the deposit, or you're about to lose your home and need the council. Or you own a flat on a lease and the service charge bill has a roof in it nobody mentioned. The rules for renters in England changed on 1 May 2026, and social tenants now have Awaab's Law. These check where you stand, date what matters, and write the letter.",
    toolIds: ["repairs", "rent", "notice", "homeless", "deposit", "servicecharge"],
  },
  {
    id: "work",
    title: "Work and Universal Credit: the payslip, the award and what it opens, off sick, let go",
    blurb:
      "The tax code on your payslip is wrong and nobody's checked, or you wash your own uniform and drive your own car for work and nobody's mentioned it's a tax claim, or you're on Universal Credit and one month's payment drops by hundreds because two paydays landed in it, or the award opens school meals, cheaper broadband and free prescriptions nobody mentioned, or you're off sick and the payslip looks thin, or you asked to change your hours and got a two-line no, or you've been dismissed and don't know if you can do anything, or you're being made redundant and the money on the way out is worked out by hand. Tax codes are a running total that closes on 5 April, sick pay changed in April 2026, tribunal deadlines in October, unfair dismissal in January 2027; holiday, notice and redundancy pay have rules most payslips get wrong. These check each one against what the law gives you, date what's due, and write the letters.",
    toolIds: ["taxcode", "workcosts", "uc", "unlocks", "sick", "flexible", "dismissed", "redundancy", "leaving"],
  },
  {
    id: "caring",
    title: "Health, disability and looking after someone",
    blurb:
      "You care for a parent, a partner or a child for most of the week, and the help for carers comes with a rule that punishes the people it's meant for: earn a pound over the weekly limit and the whole allowance goes. Or someone you love is starting to forget, and nobody can sign for them unless they said so while they still could. Or a parent lives on the State Pension and won't claim the help that comes with it, or needs help with the bath and the stairs but says \"I manage\". Or a parent can't go home from hospital, and everyone asks whether the house will have to be sold before anyone asks whether the NHS should pay. Or your own condition comes and goes, and the PIP form asks whether you can do things you can do on some days and not others, or Universal Credit has sent a health form whose points don't decide the money. These count your earnings the way the rule does, show whether a power of attorney can still be made and what waiting would cost, who should pay for a care home and how long the money lasts, what Pension Credit would pay and open, what to write on the Attendance Allowance form, how PIP scores days you'd otherwise describe from memory, and which answer on the Universal Credit health form meets the test that pays. Or you're on an NHS waiting list, at whichever hospital the referral defaulted to, and nobody has mentioned that you can choose another, or ask to be moved after 18 weeks: that tool dates the wait and writes the letter. Or you tick the exempt box at the pharmacy every month without knowing it's checked months later: that one says which box is true this month, whether a prepayment certificate pays, and what to do when a penalty letter comes.",
    toolIds: ["carers", "lpa", "carehome", "pensioncredit", "attendance", "pip", "wca", "waiting", "healthcosts"],
  },
  {
    id: "after-a-death",
    title: "Before and after a death",
    blurb:
      "The paperwork after a death arrives in the order other people send it, and almost all of it can wait. A few things can't, and nobody rings to remind you about them. Before that, most people have no will, and assume the law would do what they'd want; for an unmarried partner, a stepchild or a child under 18, it doesn't. These sort the list by what waiting would cost, and show who the default would give your estate to.",
    toolIds: ["will", "bereavement"],
  },
  {
    id: "new-baby",
    title: "Children: a baby, childcare, a school place, support at school, exclusions, school transport, disability, and maintenance after separating",
    blurb:
      "Maternity and paternity pay are decided by a week months before the due date that nobody marks, and the claims after the birth are only backdated a few months. Then the nursery bill starts, and the help with it (the 30 funded hours and Tax-Free Childcare) depends on a code issued before the term and an account reconfirmed every three months. Or you've separated, and the maintenance was settled with a round number in a hard week; there's a published formula behind every arrangement, and either of you can ask for it. Or your child is struggling at school and every answer about an EHC plan is no; the legal test is lower than you're told, and the council's timetable is fixed. Or offer day named a school you didn't want, and the appeal you're drafting argues that your first choice is a good school; the panel is asking why your child needs that one and not the one offered. Or the school keeps sending your child home, a few days at a time, and none of it seems worth objecting to; the law counts the days together. Or the council won't pay for the journey to the school your child needs; for a child with an EHC plan, that was usually settled in one sentence of the plan. Or your child needs far more looking after than other children their age, and nobody has said that's what Disability Living Allowance is for. These count back from the dates, price each one, set the law beside what you've been told, and work out the figure the rule would set.",
    toolIds: ["baby", "childcare", "admission", "ehcp", "exclusion", "transport", "dla", "maintenance"],
  },
  {
    id: "money-calls",
    title: "A money call: spend, borrow, lend, keep or sell",
    blurb:
      "The everyday money decisions that are usually made on feel: the mortgage deal that's ending, the car finance you want out of, the student loan, the gaps in your State Pension, the payment plan, the debts, the friend who asks for a loan, the warranty, the broken appliance, the subscriptions, the thing in the cupboard, the number you'll negotiate. Each one comes down to a sum you can do here.",
    toolIds: ["remortgage", "carfinance", "studentloan", "statepension", "pension", "monthly", "debts", "lend", "cover", "fix", "sell", "keep", "worth", "walkaway"],
  },
  {
    id: "with-others",
    title: "Deciding with other people",
    blurb:
      "A shared home, a team or a couple: who pays what, who gets which room, who does which chore, where the disagreement actually is, and how to hear everyone before the loudest view sets the answer.",
    toolIds: ["bills", "split", "chores", "crux", "round"],
  },
  {
    id: "weighing",
    title: "Weighing a decision of your own",
    blurb:
      "Something's in front of you today. Start by asking how much thought it even deserves, then find the options you haven't named and weigh them. Each gives you an answer in one sitting.",
    toolIds: ["doors", "ruin", "widen", "weigh", "compare", "par", "outside", "enough", "stop", "trace", "quit"],
  },
  {
    id: "checking-yourself",
    title: "When you might not be seeing it straight",
    blurb:
      "You're angry or rushed, someone stands to gain from your yes, a far-off week looks empty, or you could advise anyone but yourself. These check the judgment before it makes the call.",
    toolIds: ["test", "incentives", "cool", "regret", "advise", "later", "rule"],
  },
  {
    id: "big-commitment",
    title: "You're about to commit to something that matters",
    blurb:
      "A choice worth slowing down for — and worth a record you can grade later, when you find out whether you were right.",
    toolIds: ["premortem", "decide"],
  },
  {
    id: "making-it-happen",
    title: "You've made the call — now make it happen",
    blurb:
      "The week after a decision is where most of them quietly die: never started, or never revisited when something changed. These close the gaps — one turns the call into a first move, one sets the signal that says stop and rethink, and one catches the free trial before its default decides for you.",
    toolIds: ["act", "tripwire", "trial"],
  },
  {
    id: "coming-back",
    title: "You're coming back to something already decided",
    blurb:
      "The half of the loop that does the teaching — grading a call you scheduled a return on, or one that already resolved and you never logged — plus the practice that keeps the judgment underneath it honest.",
    toolIds: ["review", "debrief", "practice"],
  },
];

export type ResolvedToolGroup = ToolGroup & { tools: Tool[] };

export function resolveToolGroups(): ResolvedToolGroup[] {
  // Every tool sits in exactly one group, so a new tool can't be added to the
  // list and left off the index pages, and a regroup can't drop or double one.
  const placed = toolGroups.flatMap((g) => g.toolIds);
  for (const t of tools) {
    const n = placed.filter((id) => id === t.id).length;
    if (n !== 1) throw new Error(`Tool "${t.id}" is in ${n} groups, not 1`);
  }
  return toolGroups.map((g) => ({ ...g, tools: g.toolIds.map(getTool) }));
}

export const payoffLabel: Record<Payoff, string> = {
  now: "Answers now",
  later: "Sets up a return",
  ongoing: "A practice",
};
