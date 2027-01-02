import { models } from "./models";
import { posts } from "./posts";
import { notes } from "./notes";
import { getTool } from "./tools";

/**
 * A "situation" is a moment in real life — a decision you're in, a number
 * someone just put in front of you — paired with the handful of models worth
 * reaching for in it, and the specific move each one prompts *here*.
 *
 * The models page is browse-by-concept: useful once you already know which
 * idea you need. This is the other direction — browse-by-moment — so the
 * reference can be used at the point of need, when you can't yet name the tool.
 *
 * Each model/essay/note is referenced by id/slug so titles resolve from the
 * source data and can't drift; an unknown reference throws at build time (see
 * resolveSituation), the same throw-on-unknown discipline threads.ts uses.
 */
export type SituationModel = {
  /** Must match an id in models.ts. */
  id: string;
  /** The concrete move this model prompts in *this* situation. */
  move: string;
};

/**
 * The one working instrument built for *this* moment — the bridge from the
 * idea to the thing that does it. The models tell you how to think here; a
 * SituationTool hands you the purpose-built tool one click away, so the
 * playbook stops leaving you at "now go do it yourself." Not every situation
 * has a dedicated instrument (some are best worked through in the general
 * journal, which every situation already links to); this is only set where a
 * tool is genuinely *the* instrument for the moment.
 */
export type SituationTool = {
  /** Must match an id in tools.ts. */
  id: string;
  /** What the instrument does specifically here — plain, second person. */
  move: string;
};

export type Situation = {
  id: string;
  /** The moment, in the second person — "You're about to…". */
  title: string;
  /** One line setting the scene: what it feels like to be here. */
  scene: string;
  /** The single operative question to ask yourself in this situation. */
  question: string;
  models: SituationModel[];
  /** The purpose-built instrument for this moment, if one exists. */
  tool?: SituationTool;
  /** Slugs of essays that go deeper on this situation. */
  essays?: string[];
  /** Slugs of reading notes worth pairing with it. */
  notes?: string[];
};

export const situations: Situation[] = [
  {
    id: "one-way-door",
    title: "You're about to commit to something you can't easily undo",
    scene:
      "A job, a house, a surgery, a co-founder, a move across the country. The kind of choice that doesn't come with a back button.",
    question: "Is this door actually one-way — and if so, what would make me regret walking through it?",
    models: [
      {
        id: "reversibility",
        move: "First decide how reversible this really is. Most choices are two-way doors and deserve speed; spend your slow, careful deliberation only on the ones that genuinely don't swing back.",
      },
      {
        id: "pre-mortem",
        move: "Assume it's a year later and this went badly. Write the story of why. Failures you couldn't feel in advance become visible the moment you imagine them as already real.",
      },
      {
        id: "inversion",
        move: "Stop asking how this succeeds. Ask what would guarantee it fails — then check you're not quietly doing those things.",
      },
      {
        id: "margin-of-safety",
        move: "Your estimate of how this goes is probably optimistic. Leave a buffer — of money, time, or exits — big enough to survive being wrong by the amount you usually are.",
      },
      {
        id: "second-order-effects",
        move: "Play it two steps out, not one. The first-order effect is the obvious win; the second order is how everyone and everything around you adapts to it.",
      },
    ],
    tool: {
      id: "premortem",
      move: "This is the exact moment the pre-mortem is built for. Assume it's a year later and this went badly, write the story of why, then turn each cause into a fix, an accepted risk, or a tripwire on your calendar — before you walk through the door.",
    },
    essays: ["decision-quality"],
  },
  {
    id: "over-thinking-reversible",
    title: "You're agonizing over a call you could probably undo",
    scene:
      "Three weeks on a job title, one morning on the two-year lease. You've been giving this real weight — drafting the email six times, canvassing one more opinion — without once asking whether it's even the kind of decision that earns it.",
    question: "Can I walk back through this door — and if I can, why am I still deliberating as if I can't?",
    models: [
      {
        id: "reversibility",
        move: "Sort the door before you sort the decision. Careful deliberation isn't a virtue you spread evenly over everything that matters — it's a scarce resource with one job, protecting you where a mistake is permanent. On a two-way door it protects you against almost nothing, so a choice you can reverse deserves the speed you've been denying it.",
      },
      {
        id: "loss-aversion",
        move: "Notice why the caution only ever runs one way. A wrong call is legible — a moment you can point to afterward — and slowness is invisible, so you buy insurance against the mistake you can picture and pay for it in weeks nobody tallies. The quiet toll of not deciding is real; it just never gets a scene.",
      },
      {
        id: "opportunity-cost",
        move: "Deliberating isn't a neutral holding pattern. While you decide, you've already decided — you've chosen the status quo, at full running cost, for exactly as long as you sit. Price the delay against what moving would get you, not against zero.",
      },
      {
        id: "reality-testing",
        move: "If it's the downside that's freezing you, ask whether you can build a door you'd be able to come back through — a trial period, a pilot, a staged rollout, a first step sized so a wrong turn is a lesson, not an ending. The move most people miss is that which door this is often isn't fixed; it's a fact about how you choose to walk through it.",
      },
    ],
    tool: {
      id: "doors",
      move: "This is the exact moment the door triage is built for. It sorts the call into a one-way or two-way door by how reversible it really is — so you spend slow, careful thought only where reversal won't save you, and hand a fast, undoable call the permission to move it's usually denied. And where the door looks one-way, it helps you engineer the exit that turns the leap into a step you could walk back.",
    },
    essays: ["the-door-you-can-walk-back-through"],
  },
  {
    id: "a-number-appears",
    title: "Someone just put a number in front of you",
    scene:
      "A salary offer, an asking price, a quote, a valuation, a budget, a statistic in an argument. The figure is now in your head whether you wanted it or not.",
    question: "Where did this number come from — and what would I have guessed before I heard it?",
    models: [
      {
        id: "anchoring",
        move: "The first number reframes every number after it, even when it's arbitrary or chosen to move you. You can't un-hear it, so decide your own figure first and argue, on purpose, why theirs is too high and too low.",
      },
      {
        id: "base-rates",
        move: "Set the number against the prior — what's normal for this whole class of thing — not against your gut reaction to it.",
      },
      {
        id: "opportunity-cost",
        move: "The real price isn't the sticker. It's the next-best thing the same money or time could have bought.",
      },
    ],
    essays: ["anchoring", "how-much-should-this-change-your-mind"],
  },
  {
    id: "vivid-story",
    title: "A vivid story has you convinced",
    scene:
      "A headline, a cautionary tale, a recent disaster, a friend's bad experience. It feels common and dangerous because you can picture it so clearly.",
    question: "Is this actually common, or just memorable — and how would I really know?",
    models: [
      {
        id: "availability-heuristic",
        move: "Ease of recall isn't frequency. Ask what curated this example into your memory — vividness, repetition, a feed optimized for engagement — then go find the rate instead of trusting the highlight reel.",
      },
      {
        id: "base-rates",
        move: "Look up how often this really happens before deciding how much to fear it. The anecdote is a hypothesis, not a measurement.",
      },
      {
        id: "regression-to-mean",
        move: "An extreme event is, almost by definition, likely to be followed by something less extreme. One dramatic data point is not a trend.",
      },
      {
        id: "survivorship-bias",
        move: "The vivid story is almost always a survivor's. Ask who did the same thing and isn't around to tell it — the failures don't post the thread, write the memoir, or commission the painting, so the example reached you already filtered by who lived.",
      },
    ],
    essays: ["availability-heuristic", "how-much-should-this-change-your-mind"],
    notes: ["kahneman-inside-view"],
  },
  {
    id: "time-or-money",
    title: "You're trading time against money",
    scene:
      "Pay for delivery or do the shop yourself. Drive twenty minutes for a better price. The direct flight or the cheap one with the layover. The cheaper flat, further out. Each one gets decided on feel, and the feel changes with the price tag.",
    question: "What does this trade cost or pay per hour, and what's an hour like this worth to me?",
    models: [
      {
        id: "relative-thinking",
        move: "Judge the saving in money, not in percent. Five pounds off something cheap feels like a find and five pounds off something dear feels like nothing, but it's the same five pounds and the same drive. Divide it by the hours to get one number you can compare.",
      },
      {
        id: "opportunity-cost",
        move: "The hour you'd spend saving money comes out of something: an evening, sleep, the kids. Price it as that hour, not as your wage. Unless you'd actually work the hour for pay, it isn't for sale at that rate.",
      },
      {
        id: "bright-line-rules",
        move: "Set your price for an hour once and reuse it. Pricing every hour as it comes makes free time feel like lost earnings. A number you've already settled lets you stop doing the sum.",
      },
    ],
    tool: {
      id: "worth",
      move: "This is the trade the tool is built for. It works out the price per hour (counting a habit over a year), sets it against your own price for that kind of hour, flags when the percentage is doing the persuading, and gives you the line to keep.",
    },
    essays: ["an-hour-has-a-price"],
  },
  {
    id: "offered-cover",
    title: "You're offered cover against something going wrong",
    scene:
      "\"Would you like to protect that?\" The warranty at the till, cover for the phone, the damage waiver at the rental desk, a lower excess for a bit more a year. It comes just after you've said yes to something, framed as a worry, and nobody mentions the odds.",
    question: "Could I pay this loss myself, and is a claim really likelier than the cover needs it to be?",
    models: [
      {
        id: "ruin",
        move: "Sort the loss before you price it. If you couldn't pay it from savings without borrowing or real hardship, insure it, even at a poor price. That's what insurance is for. If you could, the cover is a bet, and the seller set the odds.",
      },
      {
        id: "probability-weighting",
        move: "Small chances of a vivid loss feel bigger than they are. People guess the odds of a product failing at about three times the expert figure, and the offer at the till is built on that guess. Look up a failure rate before you trust the feeling.",
      },
      {
        id: "expected-value",
        move: "Divide the price by what it would pay out. That's the chance of a claim at which the cover breaks even. If it isn't plainly likelier than that for you, keep the money and put it aside.",
      },
    ],
    tool: {
      id: "cover",
      move: "This is the call the tool is built for. It checks the loss against what you could pay from savings, works out the break-even odds, reads your answer against the known overestimate, and gives you a line to keep for the next till.",
    },
    essays: ["insure-the-catastrophe"],
  },
  {
    id: "repair-or-replace",
    title: "Something's broken and you've got a repair quote",
    scene:
      "The washing machine has stopped mid-cycle, the laptop won't hold a charge, the garage has rung with a number. A repair quote in one hand, the price of a new one in the other. Part of you says you've put too much into it to give up now; part of you has already looked at the new model.",
    question: "How long would the repair have to keep it going to beat buying new, and will it?",
    models: [
      {
        id: "sunk-cost",
        move: "What you paid for it and the repairs so far are gone whichever you choose, so they can't tell you which is better. Only the quote, the new price and the time ahead belong in the sum.",
      },
      {
        id: "mental-accounting",
        move: "People keep a running balance for what they own and resist replacing it until it feels paid off. The pull also runs the other way: with a better model on offer, people get careless with the old one. Close the jar and look forward.",
      },
      {
        id: "opportunity-cost",
        move: "The repair money could go towards the new one instead. Divide the new one's price, less what the old would fetch, by its life to get a year of new. The quote over that is how long the repair has to last.",
      },
    ],
    tool: {
      id: "fix",
      move: "This is the call the tool is built for. It works out how long the repair has to keep it going to win, reads your answer, puts the sunk cost, the upgrade, the waste and the next fault each in their place, and shows where the half-the-price rule agrees.",
    },
    essays: ["what-the-repair-has-to-buy"],
  },
  {
    id: "unused-things",
    title: "Something you own sits unused",
    scene:
      "The road bike in the hall cost £900 and was ridden twice last summer. Every few months you decide to start riding again, or to sell it once you've worked out a fair price, and fair keeps meaning something near what you paid.",
    question: "If I didn't have it, would I buy it today for what similar ones actually sell for?",
    models: [
      {
        id: "status-quo-bias",
        move: "Whatever you already own gets a vote it hasn't earned. 'Should I get rid of it?' feels like a loss; 'would I buy it today?' doesn't. Ask the second.",
      },
      {
        id: "sunk-cost",
        move: "What you paid went while you owned it, and keeping it won't bring it back. Sellers anchored on their purchase price list too high and wait much longer to sell.",
      },
      {
        id: "anchoring",
        move: "The number on the listing sets the haggle. A round one reads as 'I want it gone' and draws lower offers; a precise one reads as 'I can wait'. Pick one on purpose, and decide your lowest before the first offer anchors you.",
      },
    ],
    tool: {
      id: "sell",
      move: "This is the call the tool is built for. It asks the buyer's question against sold prices, then reads it as keep, a dated box, give it away or sell it, with the listing, the lowest offer to take and the reply to a lowball.",
    },
    essays: ["what-you-paid-isnt-on-the-listing"],
  },
  {
    id: "subscriptions",
    title: "The subscriptions have piled up",
    scene:
      "A bank statement you actually read, or a renewal email for something you'd forgotten you had. The gym you meant to go to twice a week, a second streaming service, an app whose free trial ended in March. Each was a good idea once. None of them has been asked since.",
    question: "If you didn't have it, would you sign up today, at this price, for the use you actually get?",
    models: [
      {
        id: "status-quo-bias",
        move: "A renewal is the status quo paying itself, and the status quo gets a vote it hasn't earned. Turn 'should I give this up?' into 'would I buy this today?', which doesn't feel like a loss.",
      },
      {
        id: "reversibility",
        move: "Most subscriptions can be restarted in a minute at the same price, so cancelling is a two-way door. When you're not sure, cancel and see if you miss it. The exceptions are a price you can't get back, your history, or a place in a queue.",
      },
      {
        id: "base-rates",
        move: "Plans are not a usage record. In one study of three US gyms, people on monthly contracts went about four times a month and paid more per visit than the pay-as-you-go price. Count last month's uses, not next month's intentions.",
      },
    ],
    tool: {
      id: "keep",
      move: "This is the call the tool is built for. It helps you find them all, works out what each costs a year and a use, checks whether paying per use would be cheaper, asks the fresh-start question, and totals what cancelling would free.",
    },
    essays: ["the-subscription-you-wouldnt-buy-today"],
  },
  {
    id: "several-debts",
    title: "You owe on a few things and pay a bit off each",
    scene:
      "Two credit cards, a store card and the overdraft. You can manage about £400 a month between them, so every month you pay the minimums and spread what's left, a bit more on the biggest. The balances move, slowly. A friend says to clear the smallest first.",
    question: "After the minimums, which one gets the rest, and what does the quick win really cost me on my numbers?",
    models: [
      {
        id: "goal-gradient",
        move: "People keep going when they can see the finish. A cleared debt is a finish you can see, which is the honest case for the smallest first. Take it when it's cheap; pay for it knowingly when it isn't.",
      },
      {
        id: "anchoring",
        move: "The minimum is printed where you decide what to pay, and people shown it pay less. Decide your monthly amount yourself and set it as a fixed payment, so the minimum never gets a vote.",
      },
    ],
    tool: {
      id: "debts",
      move: "This is the call the tool is built for. It runs costliest-first, smallest-first and spread-around on your own debts, says what the quick win costs, and gives you this month's payments and the month each debt goes. It also shows what the minimums alone would cost, which is usually the bigger surprise.",
    },
    essays: ["one-debt-at-a-time"],
  },
  {
    id: "pay-monthly",
    title: "There's an option to pay monthly",
    scene:
      "£649, and under it, in bigger type: 'or £59.99 a month'. The sofa is interest-free for a year. The checkout offers to split the trainers into four. Sixty a month feels like nothing. Six hundred and fifty didn't.",
    question: "What does the plan add up to, and would I buy this at this price without it?",
    models: [
      {
        id: "pain-of-paying",
        move: "Paying hurts a little, and the hurt is a useful brake. Small pieces take most of it away, which is why people offered pay-later spend more in total. Price the thing as one sum paid today, then decide.",
      },
      {
        id: "compound-interest",
        move: "People can't see the rate inside a stream of payments, and they guess low. Multiply the payment by the count, compare it with the price, and turn the difference into a yearly rate. £71 on £649 over a year is about 21%.",
      },
      {
        id: "defaults",
        move: "A truly interest-free plan is only free if every payment lands. Make paying on time the default: set every payment to come out automatically from an account that'll have the money.",
      },
    ],
    tool: {
      id: "monthly",
      move: "This is the call the tool is built for. It adds up the plan, works out the yearly rate it charges, asks whether you could pay today and whether you'd buy it without the plan, and counts it with the plans you already pay.",
    },
    essays: ["the-smallest-number-on-the-page"],
  },
  {
    id: "free-trial",
    title: "A free trial wants your card number",
    scene:
      "Seven days free, then £9.99 a month. You only want it for one series, or one project, or to see if you'd use it. You'll cancel if it's not worth it, obviously. The sign-up form is already filled in.",
    question: "What happens on the day the trial ends if I do nothing, and how do I make doing nothing end it instead?",
    models: [
      {
        id: "defaults",
        move: "Whatever happens when nobody acts is the option most people end up with. A trial's default is paying. Change it at sign-up: cancel the same day if the free time survives it, or schedule the decision so it arrives before the charge does.",
      },
      {
        id: "implementation-intentions",
        move: "'I'll cancel if it's not worth it' has no when. 'On Friday morning, when the reminder fires, I'll ask whether I'd pay £9.99 for what I've used' does.",
      },
    ],
    tool: {
      id: "trial",
      move: "This is the call the tool is built for. It asks whether cancelling ends the free time, says cancel today if it doesn't, and otherwise works out the cancel-by date, puts it on your return desk and in your calendar, and asks you the question on the day.",
    },
    essays: ["make-the-trial-end-on-its-own"],
  },
  {
    id: "need-an-estimate",
    title: "You need a number and don't have one",
    scene:
      "How big is this market? What will this cost? Is this even worth attempting? You're tempted to either guess wildly or refuse to guess at all.",
    question: "Can I build this estimate out of pieces I actually know?",
    models: [
      {
        id: "fermi-estimation",
        move: "Decompose the unknown into knowable factors and multiply them. An answer within a factor of ten beats refusing to estimate, and it shows you which assumption the whole thing hinges on.",
      },
      {
        id: "base-rates",
        move: "Start from what's typical for this kind of thing, then adjust for the specifics of your case — not the other way around.",
      },
      {
        id: "anchoring",
        move: "Be suspicious of the first figure anyone offers — including the one already sitting in your own head before you've done any work.",
      },
    ],
    essays: ["guessing-on-purpose", "orders-of-magnitude"],
  },
  {
    id: "promising-a-date",
    title: "You're about to promise a deadline",
    scene:
      "A launch date, a client quote, a 'done by Friday,' a renovation budget. The plan is in front of you, every step looks doable, and someone is waiting for a number.",
    question:
      "What happened to everyone else who planned something like this — and why would my case be different?",
    models: [
      {
        id: "outside-view",
        move: "Don't forecast from the plan — a plan is a story about the best case. Find the class this belongs to (your own past projects, projects like this generally), start from how that class actually went, and let the particulars argue for a modest adjustment.",
      },
      {
        id: "margin-of-safety",
        move: "Size the buffer to the usual overrun, not to your confidence. People run about 60% over their own predictions on familiar work; padding that feels excessive from the inside is usually about right from the record.",
      },
      {
        id: "pre-mortem",
        move: "It's the deadline and you missed by half. Write what ate the time. The steps that sink schedules are the ones not on the list, and they only become visible when you imagine the miss as already real.",
      },
      {
        id: "implementation-intentions",
        move: "Set the tripwire now: 'if the halfway milestone slips past its date, we re-plan the rest' — so the schedule gets revisited by trigger, not by hope.",
      },
    ],
    tool: {
      id: "outside",
      move: "Before you say the date out loud, run the outside view on it. The tool takes your own estimate first and seals it, then has you list what actually happened to comparable efforts — and shows you the gap, which on a schedule is almost always the plan sitting under the whole class. Start from what the class really took, not from the plan.",
    },
    essays: ["nobody-thinks-theyre-the-base-rate"],
    notes: ["kahneman-inside-view"],
  },
  {
    id: "judging-a-decision",
    title: "You're judging whether a decision was good",
    scene:
      "Your own call after it paid off or blew up. An investment. A hire. Someone's track record you're being asked to trust.",
    question: "Am I grading the decision, or just the result it happened to get?",
    models: [
      {
        id: "expected-value",
        move: "A good bet can lose and a bad bet can win. Grade the reasoning against what was knowable at the time, not against the outcome the dice produced.",
      },
      {
        id: "regression-to-mean",
        move: "A standout result has a luck component that won't repeat. Don't over-learn from one extreme — the next data point will likely be more ordinary regardless of skill.",
      },
      {
        id: "loss-aversion",
        move: "Watch for the urge to hold a loser until it's 'back to even.' That number is a fact about your purchase price, not about the decision. Ask only whether you'd choose it again today.",
      },
      {
        id: "reversibility",
        move: "A cheap-to-undo choice made fast isn't a mistake just because it missed. For a two-way door, speed was the right call and a wrong outcome is the cost of doing business.",
      },
      {
        id: "survivorship-bias",
        move: "A track record you're being asked to trust is a survivor by definition — the funds that closed, the hires who washed out, the bets that ended the game are quietly gone from it. Ask what the record would look like if the failures were still in it before you read a winning streak as skill.",
      },
    ],
    tool: {
      id: "debrief",
      move: "This is the exact moment the debrief is built for. It reconstructs the call under a hindsight guard — what you knew then, not what you know now — grades the decision apart from the result, and lands it on the four cells, including the two everyone gets wrong: the win you should fix and the loss you should keep. (If you did log it in advance, grade it against your written forecast in the decision journal instead — that record can't be edited by hindsight.)",
    },
    essays: ["decision-quality"],
  },
  {
    id: "designing-incentives",
    title: "You're designing how people will be measured or rewarded",
    scene:
      "A metric, a bonus, a KPI, a quota, a grading rubric, a policy — including the ones you set for yourself, like a daily word count or books-per-year.",
    question: "How could someone hit this number while completely missing the point?",
    models: [
      {
        id: "goodharts-law",
        move: "The moment a measure becomes a target, people optimize the measure, not the goal it stood for. Run a pre-mortem on the gaming before you adopt it, and retire it while it's still working.",
      },
      {
        id: "incentive-structures",
        move: "People do what they're rewarded for — in money, status, or safety — not what they're told. Read the reward you're actually creating, not the behavior you're hoping for.",
      },
      {
        id: "second-order-effects",
        move: "The first-order effect is the metric moving. The second order is everything people quietly stop doing in order to move it.",
      },
    ],
    tool: {
      id: "trace",
      move: "The gaming is a second-order effect, and those are exactly what and-then-what surfaces. Trace the metric past 'the number moves' — and then what do people do to move it, and then what stops getting done — until you find where the measure and the mission come apart.",
    },
    essays: ["metric-not-the-mission"],
  },
  {
    id: "stubborn-system",
    title: "You're trying to change a system that won't budge",
    scene:
      "An organization, a market, a household habit, a stuck process. You're pushing hard and the effort isn't translating into change.",
    question: "Am I pushing where the system actually moves — or just where it's easiest to push?",
    models: [
      {
        id: "leverage-points",
        move: "Adjusting flows and quantities is low leverage. Changing the rules, the goals, and the paradigm is high leverage — and usually somewhere less obvious than where everyone is pushing.",
      },
      {
        id: "feedback-loops",
        move: "Find out whether you're fighting a loop that self-corrects (it will undo you) or feeding one that amplifies (it will run away from you). Most stuck systems are held in place by a loop, not a wall.",
      },
      {
        id: "incentive-structures",
        move: "If people keep doing the thing you're trying to stop, look at what they're rewarded for. The behavior is usually rational given an incentive you haven't changed.",
      },
      {
        id: "second-order-effects",
        move: "Before you intervene, ask 'and then what?' The thing you change will provoke a response, and the response is often the part that actually matters.",
      },
    ],
    tool: {
      id: "trace",
      move: "A stuck system pushes back, and the push-back is usually the whole story. Trace your intervention forward — and then what does the system do, and then what does that trigger — so you find the loop that will swallow the effort before you spend it.",
    },
    essays: ["second-order-thinking", "the-bill-comes-later"],
  },
  {
    id: "long-haul",
    title: "You're deciding where time or money goes for the long haul",
    scene:
      "Savings, a skill, a habit, a career bet, what to read. The payoff is years away and today's choice barely registers.",
    question: "What will be worth far more in ten years than it looks like today?",
    models: [
      {
        id: "compound-interest",
        move: "Early investment looks like nothing and is worth the most. The curve stays flat-looking right up until it isn't, so the move is to start now and protect the streak.",
      },
      {
        id: "opportunity-cost",
        move: "Every yes is a no to the next-best use of the same hour or dollar. Choose deliberately what you're willing to be bad at so the thing that compounds gets your time.",
      },
      {
        id: "margin-of-safety",
        move: "Don't optimize so tightly that one bad year ends the game. Survival is the precondition for compounding — you only collect the long-run payoff if you're still in it.",
      },
    ],
    essays: ["money-math", "compounding-improvements"],
    notes: ["housel-tails"],
  },
  {
    id: "deciding-while-hot",
    title: "You're about to decide in the grip of a strong feeling",
    scene:
      "Anger with your thumb over Send. The panic after bad news. Infatuation, or the fear of missing out while a price runs away from you. The sting of a sunk cost you can't stand to write off. The call feels urgent and obvious right now.",
    question:
      "Would the calm version of me — or a friend I trust — make this same call, or am I acting on a feeling that won't be here in a week?",
    models: [
      {
        id: "self-distancing",
        move: "Get outside the hot state before you act. Run 10/10/10: how will this look in ten minutes, ten months, ten years? Then ask what you'd tell a friend in exactly this spot. If nothing forces your hand in the next hour, sleep on it — the feeling that's deciding for you is usually the part that won't survive the night.",
      },
      {
        id: "loss-aversion",
        move: "A hot decision is often a fear of loss wearing a disguise. Name precisely what you're afraid of losing. If it's a sunk cost — money, time, face already gone — that's a fact about the past, not a reason. Ask only whether you'd choose this fresh today.",
      },
      {
        id: "reversibility",
        move: "If this is a two-way door, the cooling-off costs you almost nothing — so take it. If it's one-way, that settles it: an irreversible choice is exactly the one never to make while the feeling is loudest.",
      },
      {
        id: "base-rates",
        move: "The feeling is telling you a vivid story about how this goes. Set it against what usually happens to people who make this move when they're this worked up. Go find the rate, or ask someone who's been here, before you trust the story.",
      },
    ],
    tool: {
      id: "cool",
      move: "Don't work the decision yet — work whether to decide it now at all. Cool the call settles that first question, then hands you two research-backed ways to manufacture the distance to see it straight before you touch anything you can't take back.",
    },
    essays: ["advice-you-dont-take", "decision-quality"],
    notes: ["kahneman-inside-view"],
  },
  {
    id: "cant-advise-myself",
    title: "You could tell a friend what to do — but your own version is a fog",
    scene:
      "If a friend brought you this exact situation, you'd know what to say in a sentence. Your own copy of it stays a blank. You're not hot — no anger, no clock — just unable to see your own call the way you'd see anyone else's.",
    question: "What would I tell a friend in this spot — and would I actually take that advice myself?",
    models: [
      {
        id: "self-distancing",
        move: "This is Solomon's paradox: you reason more wisely about other people's dilemmas than your own, and it needs no heat to bite. Put your decision in a friend's name and say out loud what you'd tell them — the answer usually arrives clearer and faster than anything you can reach from inside your own head.",
      },
      {
        id: "loss-aversion",
        move: "If you know the advice and still won't take it, the decision was never the unclear part — the obstacle is. Often it's a loss you're flinching from: name exactly what you're afraid of losing, and check whether it's a real future cost or just the sting of giving something up.",
      },
      {
        id: "sunk-cost",
        move: "One of the most common reasons you won't take your own good advice is what you've already put in. What's spent is spent whether you go on or not — so ask only whether you'd choose this fresh today, and don't let the years or the money already gone cast a vote they haven't earned.",
      },
    ],
    tool: {
      id: "advise",
      move: "This is the exact moment the advise-a-friend tool is built for. It puts your decision in a friend's name so the answer comes clear, then asks the harder half most reframes skip: would you take it? If not, it names the real obstacle — fear, sunk cost, other people's opinion, the comfort of not choosing — and hands you the tool built for that one.",
    },
    essays: ["advice-you-dont-take"],
  },
  {
    id: "pull-wont-settle",
    title: "You keep leaning one way and can't tell if it's real or just a mood",
    scene:
      "Not hot, exactly — no anger, no ticking clock. Just a steady pull toward one side: the comfort of staying, or the shine of the new thing. From inside today you can't tell whether it's the durable call or a feeling that'll be gone by next month.",
    question: "Which way will I be glad I went — ten minutes from now, ten months, ten years?",
    models: [
      {
        id: "self-distancing",
        move: "Run 10/10/10: how will this look ten minutes from now, ten months, ten years? Read how the pull changes across the horizons — a feeling that's loud now often lies about how long it lasts, and the ones that survive all three are the ones worth deciding on.",
      },
      {
        id: "availability-heuristic",
        move: "The feeling you have right now is vivid and immediate; the version of you who lives with the choice, and the path you don't take, are neither. So the present mood wins the vote by default — unless you deliberately weight the future you can't feel yet as heavily as the one you can.",
      },
      {
        id: "loss-aversion",
        move: "Weigh it against the regret you can't feel today — the road not taken. A pull toward the familiar is often just the fear of giving something up wearing the costume of preference; the option you'd quietly miss for years rarely gets a fair hearing against the one that's comfortable tonight.",
      },
    ],
    tool: {
      id: "regret",
      move: "This is the exact moment the older-self tool is built for. It plays the pull forward to ten minutes, ten months, and ten years, reads how it changes across them, and weighs it against the regret you can't feel now — the road not taken — so a feeling that won't last can't outvote the one that will.",
    },
    essays: ["advice-you-dont-take"],
  },
  {
    id: "time-to-quit",
    title: "You can't tell if it's time to quit",
    scene:
      "The project that's been 'almost there' for a year. The job, the strategy, the manuscript, the relationship with the sunk decade. Everything already spent argues for one more push — and one more after that.",
    question:
      "Knowing what I know now, would I start this today — and what, specifically, would have to happen for me to stop?",
    models: [
      {
        id: "loss-aversion",
        move: "Quitting converts a paper loss into a real one, and that's most of why it hurts — but the pain of admitting the loss is not information about the future. What's spent is spent whether you stay or go; only what comes next is still on the table.",
      },
      {
        id: "opportunity-cost",
        move: "Staying isn't free. Every month in this is a month not in the next thing — price the persistence in what the same time, money, and attention would earn elsewhere, not against zero.",
      },
      {
        id: "outside-view",
        move: "Your sense of 'almost there' comes from inside the story. What actually happened to people who were this deep in this kind of thing — how often did the next push crack it, and how often was 'almost' the permanent condition?",
      },
      {
        id: "self-distancing",
        move: "Describe the situation to yourself as if a friend brought it to you — the years in, the current trajectory, the reasons to stay. Notice how fast the advice comes when the sunk cost isn't yours.",
      },
      {
        id: "tripwires",
        move: "If you can't make the call today, make the smaller one: set the kill criteria — a state and a date. 'If X isn't true by then, I stop.' Put the date in your calendar. Quitting on time will feel like quitting too early; that feeling is the bias, not the verdict.",
      },
    ],
    tool: {
      id: "quit",
      move: "This is the exact moment the quit-or-stay tool is built for. It quarantines what you've already spent so it can't vote, then runs the two tests that survive the strip: would you begin this today from scratch, and does one more push beat the best other use of the same time and money? Where they disagree, that gap is the sunk cost hiding — and whatever you decide to keep doing, you leave with the kill criterion set.",
    },
    essays: ["hold-the-funeral-first", "decision-quality"],
    notes: ["housel-tails"],
  },
  {
    id: "someone-selling-you",
    title: "Someone's pushing you toward a yes",
    scene:
      "A salesperson, a recruiter, an advisor, a pundit, a friend with strong opinions — someone with a stake in your choice is telling you what to do, and their case sounds good.",
    question: "Who profits if I say yes — and would they give me the same advice if they didn't?",
    models: [
      {
        id: "incentive-structures",
        move: "Before you weigh the argument, read the arithmetic behind the person making it. Ask what they get — in money, status, or a quota — if you go their way, and whether the same advice would survive if that payment vanished. Munger's rule: never ask a barber whether you need a haircut.",
      },
      {
        id: "reality-testing",
        move: "Their case is built to persuade, so go find the part they left out. Name the one claim the whole pitch rests on and ask what you'd have to see to know it's false — then look for that, not for more reasons to agree.",
      },
      {
        id: "base-rates",
        move: "Set their story of how this goes against how it goes for everyone in your position who took the deal — not against the vivid best case they're describing. The average customer's outcome, not the testimonial, is your prior.",
      },
      {
        id: "second-order-effects",
        move: "Play the yes forward past the sale. The first-order effect is what they're promising; the second order is what you're locked into afterward, what it costs to leave, and who keeps collecting once you're in.",
      },
    ],
    tool: {
      id: "incentives",
      move: "This is the exact moment the incentives tool is built for. It runs 'show me the incentive' on the advice you were handed — names who gains from your yes, what they'd say if they didn't, and what the disinterested version of the same counsel would sound like — so you keep the useful part of a pitch without swallowing the part that's just someone's interest wearing the costume of advice.",
    },
    essays: ["never-ask-a-barber"],
  },
  {
    id: "about-to-negotiate",
    title: "You're about to negotiate a number",
    scene:
      "The offer call is tomorrow. The dealer wants to talk numbers. The agent says the sellers are open to offers. You know roughly what you hope for and roughly what would be too low, and roughly is all you've got.",
    question: "What will I actually do if this falls through — and so what's the worst deal I'll still take?",
    models: [
      {
        id: "batna",
        move: "Your walk-away point comes from your best alternative, not from what you'd like. Name what you'll actually do if there's no deal, put a number on it, and adjust for what this deal offers beyond the price. Below that line, no is the right answer, and deciding it now is what keeps you from talking yourself past it in the room.",
      },
      {
        id: "anchoring",
        move: "The first number said pulls the final one toward it. If you know the market at least as well as they do, name yours first, a little past your target, with a reason. If they've already named theirs, counter from your target, not from their number.",
      },
      {
        id: "loss-aversion",
        move: "In the room, walking away feels like losing the deal, and that loss looms larger than a worse price. People take deals below their own alternative just to avoid an impasse. A line set beforehand is the counterweight.",
      },
      {
        id: "opportunity-cost",
        move: "The deal's real price is what you give up by not taking the alternative. A number that feels disappointing can still beat it, and a number that feels exciting can still lose to it.",
      },
    ],
    tool: {
      id: "walkaway",
      move: "This is the exact moment the walk-away tool is built for. It turns your alternative into a walk-away point, sets a target you can justify, tells you if there's room for a deal at all, and whether to name the first number. Then it checks any offer on the table against the line you set before you walked in.",
    },
    essays: ["decide-your-line-first", "anchoring"],
  },
  {
    id: "far-off-ask",
    title: "Someone's asked you to commit to something months away",
    scene:
      "A talk in March. A committee seat from the autumn. Helping a friend move next month. From here the week looks wide open, it's nice to be asked, and yes would cost nothing today.",
    question: "If it were next week, out of the week I actually have, would I still say yes?",
    models: [
      {
        id: "future-time-slack",
        move: "The week it lands on looks empty only because its other commitments haven't arrived yet. Count the real hours, including prep and travel, then picture paying them next week. Whatever you'd answer then is the honest answer now.",
      },
      {
        id: "opportunity-cost",
        move: "The hours have to come out of something: evenings, a weekend, the work you said was the priority. Name what, specifically. A yes to this is a no to that, made months in advance without asking it.",
      },
      {
        id: "outside-view",
        move: "Prep is the number people get most wrong. Set your guess against how long the last talk or the last favour actually took, not how long it looked from a distance.",
      },
      {
        id: "bright-line-rules",
        move: "If these asks keep coming, stop deciding them one by one while flattered. A rule set calmly, like one talk a quarter or no new committees this year, answers the next one before the moment does.",
      },
    ],
    tool: {
      id: "later",
      move: "This is the exact moment the next-week test is built for. It counts the hours the invitation leaves out, moves the ask into next week, and reads the answer as a yes, a no the distance was hiding, a smaller yes, or a no that's just hard to say. Then it gives you a short reply to send today, while it's still easy for them to ask someone else.",
    },
    essays: ["future-you-is-not-less-busy"],
  },
  {
    id: "not-enough-to-decide",
    title: "You keep needing to know more before you'll decide",
    scene:
      "One more spreadsheet, one more opinion, one more week of data. The call has been researchable for a while and you're still researching — it feels responsible, but it might just be the comfort of not choosing.",
    question: "Is there a fact I'm missing that would actually change my call — or am I gathering information to avoid making one?",
    models: [
      {
        id: "value-of-information",
        move: "A fact is only worth chasing if some possible answer would change what you do. Name your call each way: if the number came back high, would you choose differently than if it came back low? If not, you already have enough — the research is costing time and buying nothing.",
      },
      {
        id: "opportunity-cost",
        move: "Waiting isn't neutral. Price the delay in what it forgoes — the option that closes, the head start you lose, the cost of the thing sitting undecided — and weigh that against how much the missing fact could really improve the call.",
      },
      {
        id: "expected-value",
        move: "You'll never have all of it, and past a point more precision doesn't move the expected value enough to matter. Decide at the resolution the choice actually needs, not the one that would finally make you feel certain.",
      },
      {
        id: "reversibility",
        move: "Check the door. If it's cheap to undo, the fastest way to learn is usually to act and find out, not to research from the outside — the gathering only earns its keep on the choices you can't easily walk back.",
      },
    ],
    tool: {
      id: "enough",
      move: "This is the exact moment the enough-to-decide tool is built for. It runs a value-of-information test without the math: you write what you'd do if the fact you're chasing came back one way, then the other, and if the answer is the same it shows you you're already done — so you stop researching a call you've effectively already made.",
    },
    essays: ["what-would-you-do-either-way"],
  },
  {
    id: "fairly-sure-already",
    title: "You're fairly sure — and that's exactly what stopped you looking",
    scene:
      "You've mostly made up your mind, and now you're gathering support for it. The last three things you read agreed with you. It feels like diligence, but you've been collecting reasons it'll work and none that it won't — and “fairly sure” is the precise state that ends the search too early.",
    question: "What would prove me wrong — and have I actually gone looking for it, or only for reasons I'm right?",
    models: [
      {
        id: "reality-testing",
        move: "Name the one assumption the whole decision rests on, then ask what you'd have to see to know it's false — and go look for that, not for more reasons to agree. Confidence quietly turns research into a case for what you already wanted; the antidote is to hunt the disconfirming evidence on purpose.",
      },
      {
        id: "inversion",
        move: "Stop asking how this succeeds and ask what would guarantee it fails — then check you're not quietly doing those things. The failure modes you'd never surface looking forward tend to jump out the moment you go looking for them directly.",
      },
      {
        id: "value-of-information",
        move: "Where you can, don't defend the prediction — test it. Name the cheapest real experiment that would settle the key assumption before you commit, and run that instead of gathering one more opinion that only agrees. A confident forecast you could have checked cheaply is one you should have.",
      },
    ],
    tool: {
      id: "test",
      move: "This is the exact moment the reality-test is built for. It names the assumption the call rests on, forces out what evidence would falsify it, and checks whether you've sought that or only its opposite — the antidote to confirmation bias. Then, where you can, it turns the confident prediction into the cheapest real experiment that would settle it before you commit.",
    },
    essays: ["the-plan-was-never-tried"],
  },
  {
    id: "cant-stop-looking",
    title: "You can't tell when to stop looking",
    scene:
      "Apartments, job candidates, contractors, a used car. Options come by one at a time, each one you pass is gone, and you can't tell if the next will be better or if you're about to talk yourself right past the best one you'll see.",
    question: "Have I seen enough to recognize a good one when it appears — and am I still looking because more will help, or because committing is scary?",
    models: [
      {
        id: "optimal-stopping",
        move: "When options arrive in sequence and passing is permanent, the shape of the answer is known: spend the first stretch looking without committing, to set your bar, then take the first option that beats everything you've seen. Roughly the first 37% is calibration, the rest is for pulling the trigger — searching forever and grabbing the first thing are both mistakes.",
      },
      {
        id: "value-of-information",
        move: "Before you look at one more, ask what the next viewing could tell you that would change your pick. If every plausible result leaves you choosing the same option, the search is over — you're gathering comfort now, not information.",
      },
      {
        id: "opportunity-cost",
        move: "The search itself has a price: the good option someone else takes while you keep looking, and the hours the looking eats. Weigh 'one more round' against what the standing offer and that time are worth.",
      },
      {
        id: "loss-aversion",
        move: "The dread driving 'just one more' is usually the fear of committing and then seeing something better. Name it: a good-enough choice you act on beats a perfect one you're still chasing, and the regret of the road not taken is a tax on every option, not a flaw in this one.",
      },
    ],
    tool: {
      id: "stop",
      move: "This is the exact moment the when-to-stop tool is built for. It runs the optimal-stopping rule on your actual search — how many you've seen, how many you can still expect — and tells you whether you're still in the look-and-calibrate phase or past it and should take the next option that beats your best so far, so you stop by a rule instead of by exhaustion or nerve.",
    },
    essays: ["look-then-leap"],
  },
  {
    id: "bad-tail",
    title: "There's a bad outcome you keep waving off",
    scene:
      "A bet with real upside and a small chance of something you couldn't walk back — a leveraged position, a health risk, quitting with no cushion, a stunt you'd 'probably' be fine doing. You keep telling yourself it almost certainly won't happen.",
    question: "If the worst realistic version happened, would I recover — or is this a bet I can't afford to lose even once?",
    models: [
      {
        id: "ruin",
        move: "Sort the size of the downside before you argue the odds. A loss you'd recover from is an ordinary risk — go weigh it. A loss you couldn't come back from is different in kind: no probability is small enough and no upside large enough to make a ruin worth it, because you only have to be wrong once and you're out of the game for good.",
      },
      {
        id: "margin-of-safety",
        move: "Your sense of how unlikely the bad tail is is probably optimistic, and rare shocks tend to arrive at the worst moment. Size the buffer — cash, redundancy, an exit — to survive the outcome, not to match your confidence that it won't come.",
      },
      {
        id: "expected-value",
        move: "The average is a lie when one branch ends the game. Expected value quietly assumes you survive to keep playing; against an unrecoverable loss, don't average the branches — cap the one that ruins you, then take the version you'd survive.",
      },
      {
        id: "second-order-effects",
        move: "Trace the worst case past the first hit. The loss you can name is rarely the whole bill; it's what the loss then forces — the sale at the bottom, the thing you can no longer fund, who else goes down with you.",
      },
    ],
    tool: {
      id: "ruin",
      move: "This is the exact moment the survive-the-worst-case tool is built for. It runs the survival check the rest of the kit quietly defers to: it separates a loss you'd recover from — hand that to the flip point — from a ruin you can't, and for a ruin it doesn't just say don't; it hands you the way to cap the downside below ruin and take the version of the bet you'd actually walk away from.",
    },
    essays: ["the-river-is-four-feet-deep"],
    notes: ["housel-tails"],
  },
  {
    id: "deadlocked-with-someone",
    title: "You're deadlocked with someone you have to decide with",
    scene:
      "A partner, a co-founder, a family member. You've argued the same points in circles, it's getting warm, and you can't even tell anymore whether you disagree about the facts, about what you each want, or about how much risk is okay.",
    question: "Once the heat's out, are we fighting about facts, about what we want, or about risk — and what one thing, if it flipped, would change a mind?",
    models: [
      {
        id: "reality-testing",
        move: "Most stuck arguments hide a factual question — one that's settleable with evidence neither side has gone to get. Split the part you could look up or test from the part you can't, and go settle the settleable part instead of re-arguing it.",
      },
      {
        id: "incentive-structures",
        move: "You each see the choice from where you stand. Before you assume bad faith, ask what each of you is protecting — whose time, money, or safety is on the line — because a stubborn disagreement is often two people being rational about different exposures.",
      },
      {
        id: "self-distancing",
        move: "Argue the other side out loud, as if it were yours, until they'd agree you've put it fairly. The heat drops when each person feels understood — and half of what looked like disagreement turns out to be two people talking past each other.",
      },
      {
        id: "expected-value",
        move: "If it comes down to how likely something is, don't trade adjectives — put rough numbers on it. 'I think it's 70/30' against 'I think it's 30/70' turns a values fight back into a factual one you can actually check, or bet on.",
      },
    ],
    tool: {
      id: "crux",
      move: "This is the exact moment the disagreement tool is built for. It sorts a stuck argument into its real root — a fact you can settle with evidence, a values split that needs a fair procedure instead of more arguing, or a gap in risk tolerance you close with a shared survival check — and finds the crux: the one thing that, if it went the other way, would change a mind. Then it hands each kind to the tool that resolves it.",
    },
    essays: ["the-one-thing-that-would-change-your-mind"],
  },
  {
    id: "group-needs-a-number",
    title: "Your group has to agree on a number",
    scene:
      "The team needs a launch date for the client. The family needs a budget for the renovation. The partners need a price to offer. Everyone will talk, someone will say a number first, and you can already feel the meeting bending toward it.",
    question: "What does each of us actually think before we hear each other — and if we're far apart, what is each of us picturing that the others aren't?",
    models: [
      {
        id: "independent-judgments",
        move: "A group's estimate beats an individual's only when the estimates are made apart, so their errors cancel instead of leaning the same way. Collect everyone's number privately before anyone speaks, and the group becomes a crowd instead of an echo of its first speaker.",
      },
      {
        id: "anchoring",
        move: "The first number said aloud sets the range for every number after it, even for people who think they're ignoring it. If it has to be said, have it said last, by the person whose view carries most weight.",
      },
      {
        id: "outside-view",
        move: "A group's middle still shares the group's optimism. For a timeline or a budget, set it against how long or how much projects like this one actually took before you promise it to anyone.",
      },
    ],
    tool: {
      id: "round",
      move: "This is the exact moment the blind round is built for. Everyone answers privately, one phone passed round or by message. The numbers are revealed at once, and the spread is read: agree and take the middle, or hear from the two ends first and answer again. The group's number is the middle of the last round.",
    },
  },
  {
    id: "splitting-the-rent",
    title: "You're splitting the rent on rooms that aren't equal",
    scene:
      "The new flat has a big room with its own bathroom, a bright room at the front and a box room over the stairs. Somebody suggests splitting it equally, and somebody else is already doing the floor area on their phone. Two of you want the same room, and nobody wants to be the one who says so.",
    question: "Who should take which room, and what should each of us pay so that nobody would rather have someone else's room at its price?",
    models: [
      {
        id: "envy-free-division",
        move: "Don't try to agree what each room is really worth. Let each person price every room by their own lights, and look for rents at which each of you prefers your own room. That split always exists, and it's the one nobody can reasonably resent.",
      },
      {
        id: "independent-judgments",
        move: "Price the rooms privately, before anyone hears anyone else. Once someone says 'the big room's worth at least a hundred more', every other number bends towards it, and the loudest preference becomes the price.",
      },
      {
        id: "anchoring",
        move: "An equal split and a split by floor area are anchors too. They feel neutral, but each prices only what it measures. Equal is fair only if you all want different rooms.",
      },
    ],
    tool: {
      id: "split",
      move: "This is the call the tool is built for. One phone goes round; each of you prices every room so you wouldn't mind which you got, adding up to the rent. It gives each room to the right person, sets rents nobody would swap, says how close the nearest swap is, and gives you the split to send the house.",
    },
    essays: ["price-the-rooms-not-the-people"],
  },
  {
    id: "sharing-chores",
    title: "The chores have quietly landed on one of you",
    scene:
      "Nobody ever divided the housework. It settled: whoever noticed first, or minded the mess most, started doing it, and kept doing it. Now there's a pile of washing up and a tone of voice, and each of you is sure you do more than your share.",
    question: "Who should own which chore, so that nobody does more than their share — as each of you counts it?",
    models: [
      {
        id: "egocentric-bias",
        move: "You're both probably overcounting. Your own chores come to mind more easily than anyone else's, so two memories will never agree. Replace them with one list and a rough time for each, and put the remembering on it: the planning, the bills, noticing what's run out.",
      },
      {
        id: "envy-free-division",
        move: "Don't aim for equal minutes. You mind different chores, and that's the opening: give each one to whoever minds it least, and each of you can do less than half the housework as you count it. The test is whether anyone would rather have someone else's list.",
      },
      {
        id: "independent-judgments",
        move: "Say how much you mind each chore before you hear the others. One person's 'I hate it' makes it harder for the next to say the same.",
      },
    ],
    tool: {
      id: "chores",
      move: "This is the call the tool is built for. List the chores with a rough time a week, each of you rates how much you mind each one, and it gives every chore one owner so the largest share, as each person counts it, is as small as it can be. It shows who does what now against after, and the one chore to take turns on if whole chores won't split evenly.",
    },
    essays: ["trade-the-chores-you-mind"],
  },
  {
    id: "splitting-bills",
    title: "One of you earns more, and the bills are split down the middle",
    scene:
      "You split everything in half when you moved in, back when your pay was similar. Then one of you changed jobs, went part-time or had a baby, and half of the bills started taking much more of one pay packet than the other. Nobody's said anything. One of you has started turning down dinners out.",
    question: "Which principle do we want our split to rest on — equal in, the same share of what we earn, or the same left over — and what does each leave us?",
    models: [
      {
        id: "equity-equality-need",
        move: "Half each, in proportion to pay and pooling it all are each fair, by a different principle. If you can't agree, you may hold different principles rather than different numbers. Say which one you each hold before you argue about the sums.",
      },
      {
        id: "status-quo-bias",
        move: "The split you have now was set for the incomes you had then. Staying on it isn't neutral; it's a decision made by default. Look again whenever either pay changes.",
      },
    ],
    tool: {
      id: "bills",
      move: "This is the call the tool is built for. Give both take-home pays and the shared costs, and it lays the three rules side by side: what each of you pays, what share of your pay that is, and what you each have left. It tests each against one pay stopping, says which rule you're on now, and ends in a line with the amounts in it for the one you choose.",
    },
    essays: ["three-fair-ways-to-split-the-bills"],
  },
  {
    id: "lending-money",
    title: "Someone close asks to borrow money",
    scene:
      "Your brother rings: the car needs £800 of work and he can't get to his job without it. He'll pay you back, he says. The last time, it came back late and in pieces, and you spent most of a year not mentioning it.",
    question: "How much could I give and never think about again, and is anything beyond that a loan I could wait for?",
    models: [
      {
        id: "communal-exchange",
        move: "Between family and close friends, people give when there's a need and don't keep count. A loan brings in the other rule, pay me back by then, and every week it's unpaid both of you feel the score. Up to what you could lose, give it and say so.",
      },
      {
        id: "ruin",
        move: "Lend only what you could survive never seeing again. Money you need back turns their problem into yours, and the friendship into a debt.",
      },
    ],
    tool: {
      id: "lend",
      move: "This is the call the tool is built for. It asks what losing the money would do to you and the most you could give outright, then reads it as a gift, a smaller offer, a loan written down with dates, or a no that offers help instead. It ends in the words to send, and puts any repayments in your calendar.",
    },
    essays: ["lend-only-what-you-could-give"],
  },
  {
    id: "message-wants-money",
    title: "A message or call wants something now",
    scene:
      "The phone shows your bank's number. A calm voice from the fraud team knows your name and the last four digits of your card, and says your savings need moving to a safe account today, before whoever got into your account empties it.",
    question: "Does it ask the way only a fraudster would, and can I check it on details they didn't give me?",
    models: [
      {
        id: "costly-signals",
        move: "Trust only what would be expensive to fake. The number on the screen, the logo and your card digits cost a scammer nothing. The channel you choose yourself, calling back on the number on your card, costs them everything.",
      },
      {
        id: "base-rates",
        move: "Real banks almost never ask you to move money, read out a code or keep a secret; scammers ask for little else. A request like that is far more likely to come from a scammer than from the bank, however real the rest feels.",
      },
    ],
    tool: {
      id: "scam",
      move: "This is the moment the tool is built for. It reads who started it, what it asks for, how it wants paying and what's pushing you, says stop when something settles it, and otherwise gives you the check to make for this kind of sender and the words to end the call. If you've already paid, it starts with the first hour.",
    },
    essays: ["judge-the-ask-not-the-look"],
  },
  {
    id: "scammed-bank-says-no",
    title: "You lost money to a scam and the bank won't pay it back",
    scene:
      "You paid £420 by bank transfer for a console on a marketplace. The seller blocked you the moment the money landed. You told the bank the next day, and a week later it wrote that this \"appears to be a civil dispute between you and the seller\". You feel foolish, and you're about to let it go.",
    question: "Does the bank have to pay this back, and what do I say to \"civil dispute\" or \"grossly negligent\"?",
    models: [
      {
        id: "burden-of-proof",
        move: "Their letter reads like a finding, but under the rules it's for the bank to show this was a civil dispute, or that you were grossly negligent. Ask for their evidence instead of trying to prove your innocence.",
      },
      {
        id: "sludge",
        move: "Most people stop at the first no, and the first no is cheap to send. A short written reply that names the rule and asks for a final response costs you ten minutes and turns it into a complaint the ombudsman can see.",
      },
    ],
    tool: {
      id: "fraud",
      move: "It works out which rules apply from who pressed the button, gives you the date the bank should have paid by, and writes the reply to \"civil dispute\", listing what shows the seller never meant to send anything, and asking the bank for its evidence.",
    },
    essays: ["who-pressed-the-button"],
  },
  {
    id: "broadband-locked-in",
    title: "Your broadband is slow, the price is going up, and you think you're stuck",
    scene:
      "The broadband was sold as \"at least 30 Mbps\" and gives 9 most evenings. A letter says the price goes up £4 a month in April. There are 14 months left at £34, so leaving looks like £476, and you've decided to put up with it.",
    question: "Is there a way out without the exit fee, and if not, does leaving still pay?",
    models: [
      {
        id: "loyalty-penalty",
        move: "The contract is priced on the bet that you won't move, and the exit fee is what makes the bet feel safe. But the fee is only the rest of the contract, a number you can set against a cheaper deal, and the rules put several free doors in it.",
      },
      {
        id: "sludge",
        move: "The free doors (a speed below the guarantee, a rise that wasn't in the contract) only open if you write in: a report that starts a 30-day clock, a message inside a month of the notice. Ten minutes of writing is the whole cost.",
      },
    ],
    tool: {
      id: "broadband",
      move: "It finds the door for what's happened, dates it (the end of the provider's 30 days to fix the speed, a month from the price notice), works out the exit fee and the compensation you're owed, and writes the report and the exit message.",
    },
    essays: ["the-doors-in-the-contract"],
  },
  {
    id: "holiday-changed",
    title: "The tour operator has changed your holiday, and says it's that or nothing",
    scene:
      "Seven nights in Lanzarote, £2,640, flights and a beachfront hotel. Seven weeks before you go, an email: the hotel is \"no longer available\" and you've been moved to one \"of a similar standard\" three kilometres inland. Reply in ten days or the change is accepted.",
    question: "Do you have to accept it, and if you don't, do you lose the money?",
    models: [
      {
        id: "defaults",
        move: "The email is built so that doing nothing accepts the change, and a voucher is offered first when they cancel. Both are defaults set by the side that benefits. The rule's default is the other way: a significant change, or their cancellation, means your money back within 14 days.",
      },
      {
        id: "burden-of-proof",
        move: "\"Of a similar standard\" is their description, not a finding. A different hotel somewhere else is a change to a main part of the holiday, and on a package it's the company that has to show a problem wasn't its responsibility, not you.",
      },
    ],
    tool: {
      id: "holiday",
      move: "It reads the change against the Package Travel Regulations (significant, so it's your choice), dates your reply and the 14-day refund, and writes the letter that cancels for a refund or accepts without giving up compensation.",
    },
    essays: ["the-name-on-the-booking"],
  },
  {
    id: "something-went-wrong",
    title: "Something you paid for went wrong, and they've fobbed you off",
    scene:
      "The washing machine stopped draining in month four. The shop sent an engineer, it broke again, and now the shop says it's the manufacturer's problem. You've spent forty minutes on hold and you're about to let £449 go.",
    question: "What does the law give me for this problem at this age, who else has to answer for it, and what do I do if they say no again?",
    models: [
      {
        id: "sludge",
        move: "The hold music and the 'contact the manufacturer' are friction, and friction is how a refund policy pays out to fewer people. Make the effort small and it stops working.",
      },
      {
        id: "implementation-intentions",
        move: "Decide the next step before you send the first message: if there's no fix by this date, I claim from my card company. Then a no isn't a fresh decision made tired; it's the trigger you already set.",
      },
    ],
    tool: {
      id: "refund",
      move: "This is the moment the tool is built for. It finds your remedy for this problem at this age, writes the message with a date to reply by, and lays out the ladder after it: section 75 or a chargeback, the platform, an ombudsman, a final letter and small claims.",
    },
    essays: ["ask-once-in-writing-with-a-date"],
  },
  {
    id: "insurance-claim-refused",
    title: "Your insurance claim was turned down, and the policy was cancelled too",
    scene:
      "The flat was burgled: a laptop, a bike and a ring, £4,200. Six weeks later the insurer writes that you answered no to \"any claims in the last five years?\" when there was a £350 phone claim three years ago. You'd forgotten. The claim is refused, the policy is void, and the letter calls it final.",
    question: "Is that fair, and is there anything left to argue?",
    models: [
      {
        id: "burden-of-proof",
        move: "The letter reads like a finding. It's an assertion the insurer has to prove: that the question was clear, that it would have acted differently, and, to keep the premiums, that you lied rather than forgot. Ask for the evidence before you accept the conclusion.",
      },
      {
        id: "authority-bias",
        move: "\"Final response\" sounds like the last word. It's the last word from the insurer, and the start of six months in which a free, independent ombudsman can decide what's fair. The headed paper isn't the law.",
      },
      {
        id: "sludge",
        move: "Most people stop at the first refusal, which is why it costs the insurer so little to send one. The complaint is one page, the ombudsman is free, and the dates are fixed: write it once and diarise them.",
      },
    ],
    tool: {
      id: "insurance",
      move: "It names the test for \"you didn't tell us\" (the 2012 Act), and with the insurer's own figure of £312 against the £240 paid it works out the payment the law fixes for a careless mistake: 76.9% of £4,200, about £3,231, with the policy reinstated. Then it dates the ombudsman deadline and writes the summary.",
    },
    essays: ["careless-is-not-lying"],
  },
  {
    id: "flight-went-wrong",
    title: "Your flight was hours late or cancelled, and the airline says it wasn't their fault",
    scene:
      "Four of you landed in Faro four hours forty late. The desk said technical issue; the email says extraordinary circumstances. A claims company's advert says it'll handle it for a share. You've half decided it isn't worth the bother.",
    question: "Am I actually owed anything, how much, and what do I do when they've already said no?",
    models: [
      {
        id: "sludge",
        move: "\"Extraordinary circumstances\" in a first reply is friction, not a verdict. The airline has to prove it, and a technical fault isn't one. Make the effort small and the claim survives.",
      },
      {
        id: "implementation-intentions",
        move: "Decide the next step before you send the claim: if there's no money or final answer in eight weeks, it goes to the ADR scheme. Then silence is a date, not a decision.",
      },
    ],
    tool: {
      id: "flight",
      move: "This is the moment the tool is built for. It works out the amount per passenger, writes the claim with the answer to their reason in it, lists what you were owed at the airport, and dates the free escalation.",
    },
    essays: ["ask-once-in-writing-with-a-date"],
  },
  {
    id: "train-late-again",
    title: "Your train is late again, and you've never once claimed",
    scene:
      "Annual season, Reading to Paddington, £5,104. Twenty minutes late on Tuesday, forty on Thursday, an hour and ten one evening last week. Each time you think about the claim form, it seems like a lot of bother for a few pounds, and anyway it was \"a signal failure\", so probably not their fault.",
    question: "Is it worth claiming, and how do I stop missing them?",
    models: [
      {
        id: "sludge",
        move: "The form, the photo, the 28 days: that friction is the scheme's real defence, because the cause isn't one. Delay Repay pays for weather and signal failures too. Make each claim a two-minute job and the defence is gone.",
      },
      {
        id: "implementation-intentions",
        move: "\"When I'm fifteen minutes late at my station, I claim before I leave the platform.\" A trigger in the place where it happens beats a plan to catch up at the weekend, which is how the 28 days run out.",
      },
    ],
    tool: {
      id: "train",
      move: "It prices each delay from the season (the cost divided by 464 for an annual), shows the day each claim runs out and what has already gone, and adds up what a year of them is worth: for Sam, about £286, not a few pounds.",
    },
    essays: ["the-clock-is-their-only-excuse"],
  },
  {
    id: "pothole-refused",
    title: "A pothole cost you a tyre, and the council says it didn't know",
    scene:
      "A B-road after dark, a bang, and next morning a flat tyre and a cracked alloy: £386. You photographed the hole with a tape measure in it and claimed. Three months later: \"The council operates a reasonable system of inspection and was not aware of the defect. Under section 58 of the Highways Act 1980 it is not liable.\" It reads like a ruling.",
    question: "Is that the end of it, or can I argue?",
    models: [
      {
        id: "burden-of-proof",
        move: "Section 58 is a defence the council has to prove, for that stretch of road, not a rule you have to disprove. \"We inspect regularly\" is its claim. Ask for the evidence: the policy, the inspection dates, the reports it had.",
      },
      {
        id: "information-asymmetry",
        move: "Everything that decides the claim is in the council's files, and the refusal doesn't show any of it. A records request (20 working days) closes the gap. Send it with the claim next time, not after the no.",
      },
      {
        id: "base-rates",
        move: "Councils pay about one claim in five, so a refusal is the expected first answer, not a judgement on yours. What moves the odds is specific: an overdue inspection, or an earlier report that wasn't fixed in their own time.",
      },
    ],
    tool: {
      id: "pothole",
      move: "It writes the records request, then checks what comes back against the council's own rules. For Alex: an inspection due every three months that was six weeks overdue, and a FixMyStreet report still unfixed two weeks after the council's own 28 days ran out. Then it writes the letter before claim and shows the £50 court fee.",
    },
    essays: ["what-they-knew-and-when"],
  },
  {
    id: "deposit-deductions",
    title: "You've moved out, and the landlord wants most of your deposit",
    scene:
      "Three years in the flat. The agent's email lists a new carpet, a full repaint, a professional clean and something for the picture-hook holes: more than the whole deposit. It feels like your word against theirs, and you're about to offer half and hope.",
    question: "Which of these would an adjudicator actually allow, and how much should I ask back?",
    models: [
      {
        id: "anchoring",
        move: "Their list is the first number on the table, and splitting the difference from it still gives them most of what they asked. Price each line from the rules instead: wear and tear is nothing, a five-year-old carpet is the life it had left. Then the number you ask for is yours, not a discount on theirs.",
      },
      {
        id: "sludge",
        move: "The dispute service is free and decided on paper, and the landlord has to bring evidence for every pound. The only thing standing between you and it is the effort of writing it down. Make that effort small, and date the last day before it closes.",
      },
    ],
    tool: {
      id: "deposit",
      move: "This is the moment the tool is built for. It prices each deduction the way an adjudicator would, turns that into one number to ask back, writes the reply and the statement for the scheme, and dates the last day to raise the dispute.",
    },
    essays: ["charge-for-the-life-that-was-left"],
  },
  {
    id: "parking-ticket",
    title: "You've got a parking ticket, and you're about to pay it or bin it",
    scene:
      "A letter with a photo of your number plate, from a car park you'd paid at. £100, or £60 if you pay within 14 days. Arguing feels like effort and risk, so your card is already out. Or the letter is already in the drawer.",
    question: "Should I pay, or appeal, and what does appealing cost me if I lose?",
    models: [
      {
        id: "expected-value",
        move: "Don't argue the odds; find the break-even. If losing an appeal costs nothing more than paying now, any real chance is worth taking. If it costs the discount, appeal only when your chance beats extra ÷ full: £40 at risk to save £60 is 40%.",
      },
      {
        id: "sludge",
        move: "The discount is a deadline built to make you pay before you've thought. The appeal is a short letter; the hard part is starting it. Write it while the discount still stands, and the decision stops being urgent.",
      },
    ],
    tool: {
      id: "parking",
      move: "This is the moment the tool is built for. It works out what paying, winning and losing each cost at your stage, whether a camera letter came too late, writes the challenge or appeal, and dates the next step.",
    },
    essays: ["what-does-losing-cost"],
  },
  {
    id: "speeding-letter",
    title: "A speeding letter is on the hall table, and the car's shared",
    scene:
      "A notice came for the car you share: 37 in a 30, on a road you both use. Neither of you remembers the camera. It's been on the side for a week while you argue about who it was, and part of you thinks that if you can't say, they can't do anything.",
    question: "What does this actually cost, and what happens if I just don't answer?",
    models: [
      {
        id: "penalty-defaults",
        move: "The law gave the keeper a default built to be worse than any answer: an unanswered form is 6 points and up to £1,000, against a course or 3 points for the speed. The person with the information is meant to find the silence too expensive. It is.",
      },
      {
        id: "expected-value",
        move: "Price the rungs side by side before you argue about any of them: a course at about £90 and no points, a fixed penalty at £100 and 3, court at a share of a week's pay, and doing nothing at 6. Only one of those is chosen by not deciding.",
      },
    ],
    tool: {
      id: "speeding",
      move: "This is the moment the tool is built for. It reads the speed against the lines police use, prices every answer with doing nothing last, checks the 14 days, counts points against 6 and 12, dates the form, and writes the letter to send if you still can't say who was driving.",
    },
    essays: ["when-silence-is-the-worst-answer"],
  },
  {
    id: "catchup-bill",
    title: "One energy bill asks for a year or two of use at once",
    scene:
      "The smart meter stopped sending readings in the spring before last, and the direct debit stayed the same on estimates. An engineer read the meter last week. The bill says £1,840 more, and your instinct is to pay it before it gets worse, or to ring up and say it can't be right.",
    question: "How much of this do I actually owe, and how do I pay the rest without wrecking the next year?",
    models: [
      {
        id: "sludge",
        move: "The bill is presented as one total, due now, which is the framing that makes you pay it whole. The rule that cuts it is by date, not by amount, so split the period at 12 months before the bill before you think about the total.",
      },
      {
        id: "status-quo-bias",
        move: "Paying feels like the safe default and disputing like the risky one. But the dispute costs nothing if you lose (you pay what the bill already says), and the free ombudsman decides it. The default is the expensive choice here.",
      },
    ],
    tool: {
      id: "catchup",
      move: "This is the moment the tool is built for. It splits the bill at the cut-off with a seasonal weighting, says whether the limit applies given why the bill was late, writes the complaint, sizes the repayment plan and dates the ombudsman.",
    },
    essays: ["whose-delay-was-it"],
  },
  {
    id: "cant-pay-everyone",
    title: "More debts than money, and the loudest one is getting paid",
    scene:
      "Two council tax instalments missed in the autumn, £300 behind on electricity, and a card, a loan, an overdraft and a catalogue whose minimums come to £222 a month. About £166 is left after essentials. The card company texts most days, so it's been getting whatever there is.",
    question: "Who do I pay first, and what do I offer the rest?",
    models: [
      {
        id: "scarcity",
        move: "Short of money, attention goes to whoever is loudest. The council has gone quiet, but it's the one that can make the whole year due and send bailiffs. Order by what each can do, not by how often they call.",
      },
      {
        id: "anchoring",
        move: "Each minimum is the lender's number, not a fact. Written down beside your income and spending, your own number becomes the one they consider.",
      },
    ],
    tool: {
      id: "budget",
      move: "It writes the income and spending statement, pays council tax and electricity first (£136), shares the £30 left between the four others by what each is owed, flags that the card would take 14 years at that rate, and writes six letters.",
    },
    essays: ["the-loudest-creditor"],
  },
  {
    id: "energy-arrears-meter",
    title: "Behind on energy, and a letter says they'll fit a prepayment meter",
    scene:
      "£640 behind on gas and electricity, some of it from the 2022 winter. A baby of 14 months. The letter asks for £160 a month on top of the Direct Debit, or they'll apply for a warrant to fit a prepayment meter. The price cap goes up on 1 January.",
    question: "What can they actually do, and what do I offer?",
    models: [
      {
        id: "anchoring",
        move: "The letter's £160 is an opening number, not a rule. Suppliers must take ability to pay into account, so write first with what you can keep, and your number becomes the one being discussed.",
      },
      {
        id: "ostrich-effect",
        move: "The warrant letter is the one most likely to go in the drawer, and the one where an answer changes the most. A plan offered in writing is what a court looks for.",
      },
    ],
    tool: {
      id: "energy",
      move: "It flags that a home with a child under 2 is one a meter mustn't be forced into, sizes the plan, lists the Warm Home Discount and the Debt Relief Scheme, and writes the letter.",
    },
    essays: ["the-first-number-on-the-table"],
  },
  {
    id: "old-debt-letter",
    title: "A debt collector writes about a debt from years ago",
    scene:
      "A company you've never heard of says it has bought the debt on a store card you stopped paying when you lost your job, seven years ago. It wants £1,260, or \"a token payment of £1 a month to show goodwill\". A pound a month feels like the cheapest way to make the letters stop.",
    question: "Do I still owe this, and what happens if I pay something, or nothing?",
    models: [
      {
        id: "incentive-structures",
        move: "Ask what the small ask is worth to them. Old debts are bought for a few pence in the pound, so any payment is profit, and a payment made before the limit runs out starts the six years again. The £1 isn't the point; the clock is.",
      },
      {
        id: "reversibility",
        move: "A payment or a signed admission can't be taken back, and a letter asking for the dates can be sent today at no cost. Do the reversible thing first: ask, in writing, without admitting anything.",
      },
    ],
    tool: {
      id: "collector",
      move: "This is the moment the tool is built for. It reads your last payment against the limit, flags the exceptions, writes the statute-barred letter, the prove-it letter or an offer, and dates any court deadline.",
    },
    essays: ["what-is-the-small-ask-worth-to-them"],
  },
  {
    id: "court-claim-form",
    title: "A court claim form has come for a debt you mean to pay",
    scene:
      "A company that bought your old catalogue account has sent a claim form through the county court: £1,276 with the court fee and costs. You owe it. You can't pay this week, but your sister will lend you the money at the end of the month, so the plan is to put the form somewhere safe and pay it then.",
    question: "Do I need to fill anything in if I'm going to pay anyway?",
    models: [
      {
        id: "penalty-defaults",
        move: "Silence here isn't neutral; it's priced to be the worst answer. From the day after the deadline the claimant can ask for judgment on its own terms, and a CCJ stays six years. Find out what not answering costs before deciding anything else.",
      },
      {
        id: "ostrich-effect",
        move: "The drawer feels calm because the envelope is frightening. Open it today and find one date: the issue date. Served two business days later, then 14 days. That's the whole of the urgent part.",
      },
      {
        id: "cost-of-delay",
        move: "Most paperwork can wait; this can't. An answer costs a letter and a form, and waiting can cost six years on your credit file. Do the cheap thing now: ask the claimant to put the claim on hold, and file the admission by the date anyway.",
      },
    ],
    tool: {
      id: "claim",
      move: "This is the moment the tool is built for. It works out the deadline from the issue date, lays pay, admit, defend and do nothing side by side with where each leaves your credit file, flags the one-month rule that wipes a paid judgment, and writes the letter and the admission wording.",
    },
    essays: ["the-drawer-plan"],
  },
  {
    id: "bailiff-letter",
    title: "A bailiff's letter has come",
    scene:
      "You fell behind on council tax when your hours were cut, and stopped opening the council's letters. Now a \"notice of enforcement\" from a firm you've never heard of says £640 plus £79 in fees, and that an enforcement agent will attend to take control of goods. You can't pay it all, so it's gone back in the drawer.",
    question: "What can they actually do, and what should I do before they come?",
    models: [
      {
        id: "ostrich-effect",
        move: "Notice the urge not to look. Not opening the letter feels like holding the problem off, but enforcement runs on its own schedule: the first visit adds £247 whether or not you've read the notice. Open it to find one date, the first day they can call, and act before it.",
      },
      {
        id: "reversibility",
        move: "An offer in writing can be made today and changed later. A visit, and its fee, can't be undone. Make the cheap, reversible move first.",
      },
    ],
    tool: {
      id: "bailiff",
      move: "This is the moment the tool is built for. It dates the first visit under the May 2026 rules, shows the fees that should be on the account, says what a bailiff can and can't do, and writes the offer to send before the knock.",
    },
    essays: ["the-fee-schedule-is-a-clock"],
  },
  {
    id: "council-tax-behind",
    title: "You've fallen behind on council tax",
    scene:
      "The car needed tyres, so this month's £196 council tax didn't go out. A reminder came a few days later. It's one month, you'll catch up at payday, and the letter is under the fruit bowl. Your daughter's at university and lives at home, and you've never thought about whether the bill knows that.",
    question: "How long have I got, and what happens if I leave it?",
    models: [
      {
        id: "scarcity",
        move: "When money is tight, attention narrows to what's due this week, and a letter about £196 feels like a problem for payday. But the reminder is the cheapest letter in the chain: seven days on, the rest of the year can fall due at once. Give it one slot this week, before the tunnel closes over it.",
      },
      {
        id: "defaults",
        move: "The bill is the council's default: it assumes everyone in the house counts until someone says otherwise. A student, a carer or an apprentice doesn't, and the 25% discount only arrives if you ask for it.",
      },
    ],
    tool: {
      id: "counciltax",
      move: "This is the moment the tool is built for. It dates the seven days, shows the missed instalment beside what would fall due if the instalments went, checks whether the bill counts someone it shouldn't, and writes both letters.",
    },
    essays: ["the-whole-year-falls-due"],
  },
  {
    id: "mortgage-behind",
    title: "You're behind on the mortgage",
    scene:
      "Kai's five-year fix ended in the spring and the payment went from £720 to £1,040. Then the hours were cut. Three payments later the arrears are £3,120, and the lender's letter wants £1,300 a month to clear them in a year and mentions court. Kai can find £900. The letters are going unopened now.",
    question: "Is the house gone, and what on earth do I offer?",
    models: [
      {
        id: "bargaining-in-the-shadow",
        move: "The letter's £1,300 is an opening position, not the rule. In England and Wales a court starts from the whole remaining term as the time to catch up: £3,120 over 19 years is £13.68 a month. Every plan you agree with the lender is struck in that shadow, so know the figure before you ring.",
      },
      {
        id: "ostrich-effect",
        move: "Not opening the letters feels like holding things still. It isn't: each stage closes options the last one had. While you're up to date, a longer term or six months of interest-only is a request; after a missed payment, a negotiation; at court, the judge's call. Open the newest letter today.",
      },
      {
        id: "cost-of-delay",
        move: "The extra interest on a longer term is real (about £47,000 here if never shortened), but it's the price of staying through a bad year, and you can shorten the term again when the hours come back. Waiting costs the arrears fees, the court costs and the options.",
      },
    ],
    tool: {
      id: "mortgage",
      move: "This is the moment the tool is built for. It says what the lender can and can't do at the letter stage, sets the 12-month demand beside the term-spread figure, prices each way of making the payment fit (here an eight-year extension with the arrears added, about £888), and writes the offer.",
    },
    essays: ["twenty-years-to-catch-up"],
  },
  {
    id: "tax-return-due",
    title: "Your tax return is due and you can't pay the bill",
    scene:
      "It's your first year freelance. The tax on it is about £4,200, which you don't have, so you've decided to do the return in the summer once you've saved it. HMRC's letters are in a pile you haven't opened. January's just a date.",
    question: "What does leaving it actually cost, and is there a cheaper way?",
    models: [
      {
        id: "ostrich-effect",
        move: "Not opening the letters feels like it holds the bill still. It doesn't: the penalties step up on fixed dates whether you look or not. Open one, find one date, and decide one action before it.",
      },
      {
        id: "tax-salience",
        move: "Nobody took tax from that income as it came in, so it never felt like a cost, and January's bill is the first time it's visible. It's bigger than you think, too: the first year carries half of next year's tax as well. From now on, move a share of each payment into another account the day it lands.",
      },
    ],
    tool: {
      id: "taxreturn",
      move: "This is the moment the tool is built for. It prices filing on time with a payment plan against waiting until you can pay, dates every step of both clocks, shows what's really due in January, and writes the plan request or the appeal.",
    },
    essays: ["file-it-even-if-you-cant-pay"],
  },
  {
    id: "someone-has-died",
    title: "Someone close to you has died",
    scene:
      "It's been a month. The funeral's done. There's a folder on the kitchen table: the bank, the pension, the phone company, the council, the building society, each wanting a certificate or a form or a call, each saying 'as soon as possible'. You open one a day, in the order they came, and the pile doesn't get smaller.",
    question: "Which of these costs anything if it waits?",
    models: [
      {
        id: "cost-of-delay",
        move: "Next to each letter, write what a month's wait would cost. Almost all of them say nothing: probate has no deadline, the bank account will still be there. A few say money, like Bereavement Support Payment's three months. Do those, and set the rest aside on purpose.",
      },
      {
        id: "administrative-burden",
        move: "The money you're owed after a death mostly has to be claimed, and the claims go to whoever has the energy left. Hand the forms to someone who has some: a friend can make the calls with you on speaker.",
      },
    ],
    tool: {
      id: "bereavement",
      move: "This is the moment the tool is built for. It dates what matters from the day they died, sorted by what waiting would cost, lists what can wait, explains that family don't inherit debts, and writes the letters.",
    },
    essays: ["most-of-it-can-wait"],
  },
  {
    id: "baby-on-the-way",
    title: "A baby's on the way",
    scene:
      "You're eighteen weeks pregnant with your first. The due date is on the fridge and in the app. You've been at the same firm three years, you were going to tell your manager nearer the time, and work's quiet next month, so you're thinking of a couple of weeks' unpaid leave to get the nursery done.",
    question: "What do I need to do, and when, so the money's right?",
    models: [
      {
        id: "backward-planning",
        move: "Start from the due date and count back. Maternity pay is decided about fifteen weeks before it, by the qualifying week: the 26 weeks with your employer, the eight weeks of pay that set the first six weeks, and the deadline to tell work all hang on it. Counted forward it's just week 25; counted back it's the first date you hit.",
      },
      {
        id: "cost-of-delay",
        move: "After the birth, sort the claims by what waiting would cost. Child Benefit is only backdated three months, the Sure Start grant closes at six, paternity pay at a year. The loud jobs can wait; these can't, and nothing reminds you.",
      },
    ],
    tool: {
      id: "baby",
      move: "This is the moment the tool is built for. It dates the qualifying week and the eight weeks before it, says whether maternity or paternity pay applies and how much, draws your pay through the year, sorts the claims after the birth by what waiting costs, and writes the letter to your employer.",
    },
    essays: ["count-back-from-the-due-date"],
  },
  {
    id: "child-maintenance-figure",
    title: "You've separated, and the maintenance was a round number picked in a hard week",
    scene:
      "The children live with Alex and stay with Sam every other weekend and a night in the week between. Sam earns £36,000 and has paid £200 a month \"for now\" since the summer. Alex thinks it should be more. Every conversation about it turns into a conversation about everything else, and neither of you wants the CMS involved.",
    question: "What's fair, and do we need the CMS to find out?",
    models: [
      {
        id: "bargaining-in-the-shadow",
        move: "Either of you can ask the CMS, so its figure is the one any private deal has to beat for both of you. Work it out first, with the working shown: it's nobody's demand, and the argument shrinks to whether the inputs are right.",
      },
      {
        id: "notches",
        move: "The nights bands have sharp edges: 52, 104, 156 and 175 nights a year. Know where they are, then settle the nights on what suits the children and let the money follow.",
      },
    ],
    tool: {
      id: "maintenance",
      move: "This is the moment the tool is built for. It works out the CMS figure step by step (here about £348 a month), draws the nights bands, prices paying between you against Collect and Pay's fees, and writes the message and the arrangement to sign.",
    },
    essays: ["the-figure-you-would-get-anyway"],
  },
  {
    id: "ehcp-refused",
    title: "The school says your child needs a diagnosis before anyone will look",
    scene:
      "Sam is 9, quiet at school and keeping up with reading, and falls apart most evenings at home. Since October Sam has managed only mornings. The autism waiting list is two years. The SENCo says an EHC plan needs a diagnosis, that Sam is making progress, and that the school hasn't spent its £6,000 yet. You asked the council anyway, and a letter says Sam doesn't meet the threshold.",
    question: "Do we have to wait two years for a diagnosis before Sam gets help?",
    models: [
      {
        id: "authority-bias",
        move: "The SENCo and the council letter sound like the rules. But the rule is in the Act: an assessment if the child may have special educational needs and may need a plan. A diagnosis, a spend and a local threshold aren't in it. Check each reason against the test before you accept it.",
      },
      {
        id: "base-rates",
        move: "Before weighing your own case, know the base rate: in 2023/24 the SEND Tribunal decided 11,157 appeals and 11,007 went the family's way. A refusal to assess isn't a verdict; statistically it's the opening position.",
      },
      {
        id: "administrative-burden",
        move: "Every \"not yet\" adds a cost: another term, another form, another meeting. The costs fall on the families with the least time left, and many stop. A two-line email to the mediation adviser and a free appeal form put the next move back with the council.",
      },
    ],
    tool: {
      id: "ehcp",
      move: "This is the moment the tool is built for. It sets the two-month appeal clock against today, answers each of the three reasons with the law, writes the email for the mediation certificate and the letter asking the council to think again, and, because Sam is on a part-time timetable, the letter asking for full-time education now.",
    },
    essays: ["two-mays"],
  },
  {
    id: "school-place-refused",
    title: "Offer day named the wrong school, and you're writing the appeal",
    scene:
      "Jordan is 10 and has dyslexia. Hillcrest, a 25-minute walk away, has a literacy base with a specialist teacher. The offer is Northgate: two buses, 55 minutes each way. The appeal draft so far: Hillcrest is outstanding, it's close, and all Jordan's friends are going there.",
    question: "What should the appeal actually say?",
    models: [
      {
        id: "attribute-substitution",
        move: "\"Is Hillcrest a good school?\" is the easy question, and most appeals answer it. The panel's question is harder: why does Jordan need Hillcrest rather than Northgate? Put every reason through that, and \"outstanding\" drops out.",
      },
      {
        id: "base-rates",
        move: "About one heard secondary appeal in five succeeds in England, and infant class size appeals far fewer. Start there, then ask what moves your case above the average: a mistake in their working, or a need only this school meets, with a document behind it.",
      },
      {
        id: "burden-of-proof",
        move: "At stage one it's the school that has to show one more child would do real harm. Ask how many are in the year group, whether it has gone over its number before, and what exactly the harm would be.",
      },
    ],
    tool: {
      id: "admission",
      move: "It tests each of Jordan's reasons: the literacy base, strong (only Hillcrest has it, and there's a report); the journey, fair; friends, weak; \"outstanding\", no weight. Then it writes the statement with the two that count, dates the deadline in school days, and drafts the request for the allocation numbers.",
    },
    essays: ["why-this-school-not-school"],
  },
  {
    id: "exclusion-short-ones",
    title: "The school keeps suspending your child, a few days at a time",
    scene:
      "Jay is 13 and waiting for an ADHD assessment. Since September: three days' suspension, then four, then four. Each letter said you could write to the governors, and each time it seemed pointless: a few days, already served. Now a fourth letter says five days, for walking out of a lesson. Nobody asked Jay what happened.",
    question: "Is there anything we can actually do about a five-day suspension?",
    models: [
      {
        id: "running-totals",
        move: "Each letter reads like its own small event, and the school's count builds behind them. The law keeps the running total: 16 days this term is over 15, so the governors must meet within 15 school days, whether or not you ask. Add them up before deciding there's nothing to say.",
      },
      {
        id: "reversibility",
        move: "The governors' meeting is the last room that can reinstate. A review panel, later, can only send a decision back. Spend your effort where the door still opens both ways.",
      },
      {
        id: "authority-bias",
        move: "\"Take him home to calm down\" sounds like the rules. It isn't: an exclusion without a letter is unlawful even if you agree. Ask for every decision on paper.",
      },
    ],
    tool: {
      id: "exclusion",
      move: "This is the moment it's built for. It counts the term, shows the threshold Jay has crossed, dates the governors' meeting in school days with the holidays skipped, and writes the evidence request and numbered representations, including that Jay may have SEN and wasn't heard.",
    },
    essays: ["every-short-one-counts"],
  },
  {
    id: "transport-section-i",
    title: "The council says your child's school is within walking distance, and not the nearest anyway",
    scene:
      "Kai is 10, autistic, with an EHC plan naming Riverside, 2.6 miles away. There's a primary school 0.8 miles away. The council has refused transport: within the 3-mile walking distance, and not Kai's nearest suitable school. On the way to school Kai bolts at noise and has no sense of traffic.",
    question: "Is 2.6 miles just too close to count?",
    models: [
      {
        id: "attribute-substitution",
        move: "\"How far is it?\" is the easy question. The legal one, for a child with SEN, is \"can they reasonably be expected to walk it, even with an adult?\", and distance doesn't enter into it. Answer the question the law asks.",
      },
      {
        id: "leverage-points",
        move: "The \"nearest suitable school\" was decided when section I was written. Named alone, Riverside counts, however far. The leverage was there, upstream, not in the transport form.",
      },
      {
        id: "defaults",
        move: "A council's draft wording becomes the plan unless someone objects. \"Parental preference; parents to provide transport\" is one quiet default worth reading for, before it's final.",
      },
    ],
    tool: {
      id: "transport",
      move: "It checks the four routes (Kai's needs route is a yes at any distance), reads section I as the nearest suitable school, dates the stage one review in working days, and writes it with numbered grounds and a request for the council's route measurement.",
    },
    essays: ["the-bus-is-booked-in-section-i"],
  },
  {
    id: "dla-normal-for-us",
    title: "Your child needs far more looking after than their friends, and you've never claimed a thing",
    scene:
      "Rowan is 7 and on a two-year waiting list for an autism assessment. Rowan still has accidents, is dressed every morning, eats five foods, has an hour-long meltdown most days, bolts at kerbs, and is awake two or three times every night. Asked how Rowan is, you say fine: that's just Rowan. Someone at the school gate mentions DLA. You assume it needs a diagnosis, and that it's for children who are really disabled.",
    question: "Is this what DLA is for, and what would I even write?",
    models: [
      {
        id: "response-shift",
        move: "Seven years of nights and meltdowns have moved your yardstick. \"Fine\" means fine compared with last month. Write down one ordinary week, every time you step in, before deciding there's nothing to claim.",
      },
      {
        id: "outside-view",
        move: "The test names its own reference class: an ordinary child of the same age. Not Rowan last year, and not the other children at the autism group. Picture Rowan's class at the school gate, and write the difference.",
      },
      {
        id: "gateway-value",
        move: "The middle or highest care rate is a key as well as an allowance: it opens Carer's Allowance or the UC carer element, the disabled child addition and the benefit cap exemption. Price the award with what it opens, not alone.",
      },
    ],
    tool: {
      id: "dla",
      move: "This is the moment the tool is built for. It asks the age first, reads which care and mobility rates the needs point to, counts what the award opens, drafts each answer as \"most 7-year-olds do this; Rowan needs this\", and dates the claim from today's call.",
    },
    essays: ["normal-for-us"],
  },
  {
    id: "childcare-codes",
    title: "The nursery starts in January, and one of you earns just over £100,000",
    scene:
      "Your daughter turns 9 months next month and you go back to work in January. The nursery is £1,350 a month. Your partner earns £108,000, and you'd both heard that over £100,000 you don't get the 30 hours, so you haven't applied for anything.",
    question: "Is it really all or nothing, and what do we have to do by when?",
    models: [
      {
        id: "notches",
        move: "It is all or nothing, at £1 over £100,000 of adjusted net income: the hours and the top-up go for the whole family. But the line is drawn on adjusted net income, not salary, and a pension contribution moves it. Find the line and your distance from it before deciding it's out of reach.",
      },
      {
        id: "recertification",
        move: "Once you're in, the help ends by default: the account has to be reconfirmed every three months, and a missed date costs a term. Put the dates in a calendar the day you get the code, not in an inbox.",
      },
    ],
    tool: {
      id: "childcare",
      move: "This is the moment the tool is built for. It dates the code for your child (here, issued by 31 December for January), prices the hours and the top-up, draws the £100,000 line and what a pension contribution costs to get under it, and puts every reconfirmation in your calendar.",
    },
    essays: ["the-benefit-that-ends-by-default"],
  },
  {
    id: "carers-allowance-limit",
    title: "You care for someone, and you've been offered more hours",
    scene:
      "You look after your mum, who gets Attendance Allowance, and work 16 hours a week at the minimum wage. You get Carer's Allowance. Your manager has offered you 20 hours from January, and December overtime is on the rota. Four more hours sounds like £50 a week more.",
    question: "Will the extra work actually leave me better off?",
    models: [
      {
        id: "effective-marginal-tax-rate",
        move: "Ask what you'd keep, not what you'd earn. Near a cliff, the next hour can cost more than it pays: 20 hours would lose all £86.45 a week of Carer's Allowance for about £50 of pay.",
      },
      {
        id: "notches",
        move: "Find the line in the rule's own units: £204 a week after tax, National Insurance, half your pension and care costs, with monthly pay turned into a weekly figure. Then count your distance from it.",
      },
    ],
    tool: {
      id: "carers",
      move: "This is the moment the tool is built for. It counts your earnings the way the test does, shows your headroom, what one big month would cost, the ways back under, and the band of pay where you'd keep less than you do now.",
    },
    essays: ["the-pound-that-costs-86"],
  },
  {
    id: "no-will-unmarried",
    title: "You've never made a will, and you assume it would all go to your partner",
    scene:
      "Nine years together, two small children, a house in both names, a life policy from when the baby came. Not married. You've always meant to do wills, and always assumed that without one everything would go to each other anyway.",
    question: "Without a will, who would actually get what?",
    models: [
      {
        id: "defaults",
        move: "You already have a will: the intestacy rules. Read it before you decide you don't need another. For an unmarried couple it gives your partner nothing; the children get it at 18.",
      },
      {
        id: "mortality-salience",
        move: "\"Should I make a will?\" is a question about your death, so it gets put off. \"Who gets the savings and the insurance, and who brings up the kids?\" is a question about the living, and it has an answer in names and pounds.",
      },
    ],
    tool: {
      id: "will",
      move: "It shows who the default gives your estate to, in pounds, what passes outside a will anyway (the joint home, insurance in trust, a pension), the gaps, and drafts the notes to take to Will Aid or a solicitor.",
    },
    essays: ["the-will-you-already-have"],
  },
  {
    id: "parent-forgetting",
    title: "A parent is starting to forget, and there's no power of attorney",
    scene:
      "Over Christmas you noticed Mum, 79 and living alone, asking the same questions and leaving letters unopened. The GP has mentioned early Alzheimer's. She owns the house, and in a year or two it may have to be sold for care. You'd meant to sort out a power of attorney, but you assumed the diagnosis meant it was too late, and you can't think how to raise it.",
    question: "Is it too late, and if not, how do I bring it up?",
    models: [
      {
        id: "ulysses-contract",
        move: "An LPA is a choice made now, by the person you are on a good day, about who decides when you can't. It only works if it's made before it's needed, so the right time is a calm afternoon, not the hospital corridor.",
      },
      {
        id: "ostrich-effect",
        move: "Not raising it feels kind, and it's mostly avoiding a hard conversation. Price the silence: £184 now, against a court deputyship at about £841 in the first year, £320 a year after, and 6 to 10 months when nobody can sign anything.",
      },
    ],
    tool: {
      id: "lpa",
      move: "This is the moment the tool is built for. It reads whether she can still make one (a diagnosis isn't the line), prices now against later, dates the steps, and writes the opening for the conversation and the note to the GP.",
    },
    essays: ["sign-it-on-a-good-day"],
  },
  {
    id: "blue-badge-refused",
    title: "Refused a Blue Badge on the papers, when every trip to the shop means stopping for breath",
    scene:
      "Margaret is 71 and has COPD. She wrote \"can walk about 200 yards\" on the form, because she once could, and the council refused after a desk check: no very considerable difficulty walking. Last week, 40 metres from the car to the supermarket door, she stopped twice for breath, leaned on a trolley inside, and sat in the car for ten minutes before she could drive home.",
    question: "Is it worth asking again, and what do I say this time?",
    models: [
      {
        id: "response-shift",
        move: "\"About 200 yards\" is the yardstick from three years ago. Measure the distance this week, count the stops, and write down the ten minutes in the car afterwards.",
      },
      {
        id: "administrative-burden",
        move: "A refusal on the papers feels like a verdict. It's a filter: ask for the reasons and to be seen in person, because the ombudsman has said a desk check can't decide a case that isn't clear-cut.",
      },
    ],
    tool: {
      id: "badge",
      move: "For Margaret: under 50 metres, breathless, slow, a long recovery: very considerable difficulty walking on the further assessment route. The reconsideration asks for an in-person mobility assessment, says the test is more than distance, and replaces \"200 yards\" with last week's trip, dated, stops and all.",
    },
    essays: ["from-the-car-to-the-door"],
  },
  {
    id: "care-at-home",
    title: "After Christmas at Mum's: she's not managing, she says she's fine, and you're already doing it all",
    scene:
      "Joan is 84 and lives alone. Over Christmas you found a nearly empty fridge, a bath she can't get out of, and that one of two falls left her on the kitchen floor for three hours. She says she's fine. You already drive over three times a week for the shopping, washing and cleaning, around a full-time job, and you're not sleeping. You haven't asked the council because they'll only say she has you.",
    question: "Will the council do anything, and what do I say?",
    models: [
      {
        id: "counterfactual-baseline",
        move: "What the assessor sees is Joan with you. The need is Joan without you. The law agrees: eligibility is decided as if no carer were there, and what you're willing and able to keep doing comes in only at the plan. Describe the week you'd have if you stopped.",
      },
      {
        id: "response-shift",
        move: "\"I'm fine\" is measured against a yardstick that has moved for two years. Ask what happens instead: how long the wash takes, when the last fall was, what's in the fridge on day three.",
      },
      {
        id: "administrative-burden",
        move: "The first call often ends with a leaflet. The duty to assess doesn't depend on her money or your help, so put the request in writing, in the test's words, and date a chaser.",
      },
    ],
    tool: {
      id: "care",
      move: "For Joan: five of the ten outcomes, each with how it's hard (meals only with help, washing unsafe and all morning, falls, a home kept going by you, nobody to see). The letter asks for her needs to be assessed as if you weren't there, says you can't keep up the current level, asks for your own carer's assessment, an OT, and a date within ten working days. Her savings don't stop it, and the house isn't counted.",
    },
    essays: ["as-if-you-werent-there"],
  },
  {
    id: "care-home-house",
    title: "A parent can't go home from hospital, and the family is talking about selling the house",
    scene:
      "Dad, 84, fell at home and has been on the ward three weeks. He's very confused at night and needs two people to move him. The discharge team says he can't go home and has a list of care homes, about £1,250 a week. He owns his house and has £60,000 saved. Your sister has started looking up estate agents.",
    question: "Does the house have to go, and who should be paying?",
    models: [
      {
        id: "attribute-substitution",
        move: "\"Will we have to sell the house?\" is the question everyone can picture, so it's the one that gets asked. The harder one comes first: is this a health need the NHS should pay for? Then: does the house count at all, and when?",
      },
      {
        id: "sludge",
        move: "The NHS checklist exists, but nobody on a busy ward will offer it. Ask for it in writing, with a copy and reasons, before anyone agrees a permanent place.",
      },
    ],
    tool: {
      id: "carehome",
      move: "It asks the health question first, then whether the house counts (the 12 weeks, the people it protects, a deferred payment), then dates when the money reaches the limit and when to tell the council, and drafts the letters.",
    },
    essays: ["the-house-question"],
  },
  {
    id: "parent-wont-claim",
    title: "A parent lives on the State Pension and says Pension Credit isn't for them",
    scene:
      "Dad is 81, widowed, and lives alone in the house he's owned since 1979. He has the old State Pension, a small pension from the council, and about £12,000 saved. He turns the heating off in the afternoons. When you mention Pension Credit he says he's not on benefits, and anyway he owns his house. He's also started needing help getting out of the bath.",
    question: "Could he actually get it, and how do I bring it up?",
    models: [
      {
        id: "gateway-value",
        move: "Don't judge the claim by its weekly figure. Even a few pounds of Savings Credit makes the £180 TV licence free and brings the £150 Warm Home Discount; Guarantee Credit usually clears the council tax. Count the doors it opens, not just the coin.",
      },
      {
        id: "base-rates",
        move: "About four in ten of the households who could get it don't, and most assume they wouldn't qualify. Owning a home and having modest savings are normal among people who are entitled, not reasons they aren't.",
      },
    ],
    tool: {
      id: "pensioncredit",
      move: "This is the moment the tool is built for. It estimates the award from his figures, counts what it unlocks, shows what Attendance Allowance would change for someone living alone, dates the three-month backdating line, and writes the opening for the conversation.",
    },
    essays: ["the-key-not-the-coin"],
  },
  {
    id: "parent-says-i-manage",
    title: "A parent needs more help than they admit, and the Attendance Allowance form is on the table",
    scene:
      "Mum is 84 and lives alone. You've noticed the strip washes at the sink, the cardigans instead of anything with buttons, the tablets taken twice, two falls last winter. Twice a night it's up and along the wall to the toilet. You've printed the Attendance Allowance form, and the first question you read out gets the answer: \"Oh, I manage.\"",
    question: "Would Mum get it, and how do I fill it in without it sounding like we're exaggerating?",
    models: [
      {
        id: "response-shift",
        move: "People who've adapted to a decline rate themselves against a yardstick that has moved: \"I manage\" means \"I've found a way round it\", often by going without. Don't ask \"can you dress?\"; ask how long it takes, what hurts, and what happened last time.",
      },
      {
        id: "gateway-value",
        move: "The allowance is the key to more: living alone with Pension Credit, it adds £86.05 a week to it, and it's the benefit a carer needs for Carer's Allowance.",
      },
    ],
    tool: {
      id: "attendance",
      move: "This is the moment it's built for. It reads which rate the needs point to, counts what the award opens, drafts each answer in the words the test turns on, with brackets for the specifics, and dates the claim from today's call for the form.",
    },
    essays: ["what-i-manage-means"],
  },
  {
    id: "pip-it-depends",
    title: "Your condition comes and goes, and every question on the PIP form gets the answer \"it depends\"",
    scene:
      "Some weeks the MS barely shows. Other days you can't stand at the hob long enough to boil pasta, need help out of the shower, and stop to lean on a wall after thirty metres. The GP saw you on a good day. Now the PIP form asks, activity by activity, whether you can do things, and you can, sometimes. You're tempted to answer from today, and today is fine.",
    question: "Would I get PIP, and how do I answer honestly when it changes from day to day?",
    models: [
      {
        id: "peak-end-rule",
        move: "Memory doesn't store how many days were bad. It stores the worst one and the latest one. PIP counts a descriptor if it applies on more than half the days, so the only honest answer is a count. Keep one for two weeks before you write.",
      },
      {
        id: "response-shift",
        move: "Adapting hides need: the stool by the cooker, the shower you only take when someone's home, the walk planned around benches. Each workaround is an answer the form wants. Write what you do, not how you rate yourself.",
      },
    ],
    tool: {
      id: "pip",
      move: "This is the moment it's built for. For each activity, it asks what happens on a bad day and how many days a week are like that, scores both ways, shows what a fortnight's count could change, prints the count, and drafts each answer with the reliability test built in.",
    },
    essays: ["which-day-are-you-describing"],
  },
  {
    id: "uc-health-form",
    title: "The Universal Credit health form has come, and you're adding up the points",
    scene:
      "You've had COPD for years, and since the autumn you can't do the warehouse job. You sent Universal Credit a fit note, and now there's a capability for work questionnaire. Each activity has a ladder of boxes. You tick the ones that sound like an ordinary day, count them up, get to 15, and feel relieved: that's the line, isn't it?",
    question: "Is 15 points enough, and what should I be writing?",
    models: [
      {
        id: "attribute-substitution",
        move: "The hard question is \"does any one of these sentences describe me?\". The easy one next to it is \"how many points have I got?\", and the form's layout invites the swap. Only the first decides the money: 15 points pays nothing extra on a new claim, and the health element takes no points at all.",
      },
      {
        id: "response-shift",
        move: "You've stopped noticing the wall you lean on halfway to the bus stop, because you've built the day round it. That stop is the answer. Write what happens after the first 50 metres, not how far you'd say you can walk.",
      },
      {
        id: "administrative-burden",
        move: "The form is long and comes when you're least able to do it. Do the parts that decide it first: the top answer in each activity you're near, the two eating questions, and the date it's due back.",
      },
    ],
    tool: {
      id: "wca",
      move: "This is the moment it's built for. It scores both tests from bad days and how often, marks every answer that meets the health element test on its own, dates the three months from the first fit note and the form's four weeks, and drafts each answer.",
    },
    essays: ["one-sentence-not-fifteen-points"],
  },
  {
    id: "nhs-waiting-referral",
    title: "You were referred months ago, and there's still no date",
    scene:
      "Dev's knee has been getting worse for two years. In the summer the GP referred Dev to orthopaedics at the local hospital; nobody asked where. It's been 23 weeks, there's no appointment, and Dev now needs a stick on the stairs. A friend was seen at a hospital 25 miles away in three months.",
    question: "Is there anything to do but wait?",
    models: [
      {
        id: "defaults",
        move: "The referral went to the hospital the GP's system offered first. In England the first appointment is yours to choose, and waits for the same specialty differ by months. Choosing costs one sentence at the referral; afterwards it costs a new referral.",
      },
      {
        id: "administrative-burden",
        move: "After 18 weeks, the ICB must take all reasonable steps to offer faster alternatives, but only if you ask. A right that has to be claimed is used by the people who know about it. Ask in writing, with a distance you'd travel.",
      },
      {
        id: "cost-of-delay",
        move: "A wait isn't neutral: a knee that worsens can mean a bigger operation and months off work. Tell the consultant what's changed. Priority is set clinically, and nobody can move you up for a change they haven't heard about.",
      },
    ],
    tool: {
      id: "waiting",
      move: "It dates the 18 weeks (passed), writes the request to the ICB for an alternative provider and the letter to the consultant about the knee getting worse, and dates 40 and 52 weeks if it drags on.",
    },
    essays: ["the-queue-you-didnt-pick"],
  },
  {
    id: "nhs-penalty-letter",
    title: "A penalty letter for a prescription you thought was free",
    scene:
      "Sam is on Universal Credit, works part-time, and has ticked the Universal Credit box for two inhalers every month for years. In March a letter arrives from the NHS Business Services Authority: a prescription in December, not entitled, £19.80 plus a £99 penalty, and more if it isn't paid in 28 days. Sam doesn't understand: nothing changed. Except November's Christmas shifts.",
    question: "Is the letter wrong, and what stops it happening again?",
    models: [
      {
        id: "notches",
        move: "Universal Credit passes you for free prescriptions only after an assessment period with take-home pay under a line (£435, or £935 with a child element or limited capability for work). A pound over and the next month's tick is false. It's a cliff that moves every month, and most people think of it as a status.",
      },
      {
        id: "administrative-burden",
        move: "The pharmacy doesn't check; the NHSBSA checks months later, by matching records. The cost of a mistake lands long after the moment you could have avoided it. The National Audit Office found about 30% of healthcare penalty notices later cancelled because a valid exemption turned out to exist. Find the month before deciding.",
      },
      {
        id: "recertification",
        move: "The same goes for certificates: a MedEx, a MatEx or a prepayment certificate ends on a date, and the box becomes untrue the day after. Diarise the end, or the exemption ends by default.",
      },
    ],
    tool: {
      id: "healthcosts",
      move: "It shows the charge, the £99 penalty and the £49.50 surcharge date, says pay or set up a Direct Debit before then, writes the request to waive the penalty, and shows whether a £114.50 prepayment certificate would pay for Sam (about six months a year over the line).",
    },
    essays: ["the-box-on-the-back-of-the-form"],
  },
  {
    id: "car-finance-out",
    title: "You want out of the car finance, and the settlement figure is more than the car is worth",
    scene:
      "Thirty payments into a four-year PCP, your hours are cut and £289 a month is too much. The lender's settlement figure is £11,740; the car would sell for £9,800. The dealer says the way out is to find the £1,940 gap, so you're thinking of a loan to cover it.",
    question: "Is that really the price of getting out?",
    models: [
      {
        id: "anchoring",
        move: "The settlement figure arrives first and sets the size of the problem. It's the price of buying the car outright, not of giving it back. Work out the other number, half the total amount payable less what you've paid, before you compare anything.",
      },
      {
        id: "sunk-cost",
        move: "Before halfway, every payment lowers the cost of handing it back pound for pound, so paying on to halfway isn't throwing good money after bad: it's the same money, and you keep the car meanwhile. After halfway, each payment buys only another month of driving, so the money already in doesn't argue for staying.",
      },
      {
        id: "defaults",
        move: "Ring a lender and the default offered is a settlement figure or a voluntary surrender, which has no cap. The section 99 notice isn't offered; it's asked for, in writing.",
      },
    ],
    tool: {
      id: "carfinance",
      move: "Half of £23,543 is £11,772; with £10,670 paid, handing it back costs £1,102, not £1,940, and four more payments get to halfway, after which it costs nothing. It draws both lines, sets the routes side by side, writes the section 99 notice and the commission complaint.",
    },
    essays: ["the-halfway-line"],
  },
  {
    id: "fixed-rate-ending",
    title: "The fixed rate on the mortgage ends in a few months",
    scene:
      "You fixed at under 2% for five years, and it ends in March. The bank's app offers 4.79% with a £999 fee; a broker mentioned 4.49% elsewhere for £1,499. The letter is on the fridge, and the plan is to deal with it after Christmas.",
    question: "Which deal is cheaper, and how long can this wait?",
    models: [
      {
        id: "loyalty-penalty",
        move: "Price the default first. If nothing is booked, the loan moves to the lender's reversion rate the day after the fix ends, a rate set for people who don't move. Put a month on it in pounds, against the offer; here it's over £400 a month in extra interest.",
      },
      {
        id: "defaults",
        move: "Change the default while it's cheap. Your own lender will let you book up to six months ahead, and you can ask to move to a cheaper deal of theirs before it starts. Book it now as the fallback, then compare, so doing nothing after Christmas still lands somewhere sensible.",
      },
    ],
    tool: {
      id: "remortgage",
      move: "This is the moment the tool is built for. It prices a month on the reversion rate, puts both offers side by side over the deal with the fees counted (here the bigger fee wins), dates the booking and the last sensible day to apply elsewhere, and checks whether a small overpayment would reach a cheaper loan-to-value band.",
    },
    essays: ["the-rate-nobody-chose"],
  },
  {
    id: "student-loan-overpay",
    title: "You could pay off some of your student loan",
    scene:
      "You owe about £52,000 on Plan 2 and earn £34,000. The balance is higher than when you graduated, even though money goes every month. A grandparent has left you £8,000, and the debt feels like the obvious place for it.",
    question: "Will I clear this loan before it's written off, and if not, what would paying it down change?",
    models: [
      {
        id: "income-contingent-debt",
        move: "Ask what the bill is, not what the balance is. You repay 9% of pay over the threshold, and what's left after 30 years goes. If you won't clear it, overpaying £8,000 doesn't lower what you'll repay by a penny; it shrinks the write-off.",
      },
      {
        id: "mental-accounting",
        move: "Notice the label doing the work. Money put in a box called debt feels responsibly spent; the same £8,000 as an emergency fund, a pension contribution or a deposit does more, and stays yours.",
      },
    ],
    tool: {
      id: "studentloan",
      move: "This is the moment the tool is built for. It runs your loan forward on your pay, shows what you'd pay letting it run, with the overpayment and clearing it today, finds the pay at which it would clear, and prices the Plan 2 freeze.",
    },
    essays: ["the-balance-isnt-the-bill"],
  },
  {
    id: "state-pension-gaps",
    title: "There are gaps in your National Insurance record",
    scene:
      "You're 58. Your State Pension forecast says £234.41 a week if you work until 67, not the full £241.30, because you took three years out to look after your mum. The record offers to fill each year for about £957. A friend says you'd have to live to 90 to get it back.",
    question: "Which of these years will I actually need, and is paying for them a good bet?",
    models: [
      {
        id: "longevity-insurance",
        move: "Ask what it pays if you live, not whether you'll get your money back. The State Pension is insurance against a long life, and £957 for £358 a year, inflation-linked, is several times cheaper than an insurer would sell it.",
      },
      {
        id: "cost-of-delay",
        move: "Each gap closes six years after it ends. Don't buy a year that work might fill, but don't let one you'll need lapse: the oldest closes on 5 April.",
      },
    ],
    tool: {
      id: "statepension",
      move: "This is the moment the tool is built for. It sorts your open gaps into the ones you'll need whatever happens, the ones you'd only need if you stop work early, and the ones that add nothing, with the cost, what each adds and when each closes.",
    },
    essays: ["the-bet-you-want-to-lose"],
  },
  {
    id: "pension-withdrawal",
    title: "You want to take a lump sum out of your pension",
    scene:
      "You're 63, still working three days a week on £38,000, with £120,000 in an old workplace pension you've never touched. Your son is buying a flat and you'd like to give him £40,000. You've read that pensions get caught by inheritance tax from April 2027, so it feels like the moment. The provider's form has one box: how much?",
    question: "How should I take it, and is now the time?",
    models: [
      {
        id: "bracket-smoothing",
        move: "Income tax is charged a year at a time, and the rate climbs with the total. A quarter of each payment tax-free puts £30,000 on top of your salary this year, much of it at 40%. The whole pot's tax-free quarter first leaves £10,000 taxable, all at 20%: about £2,000 instead of £9,500.",
      },
      {
        id: "mental-accounting",
        move: "Money in a pension and money in the bank are the same money for inheritance tax from April 2027. Moving it from one account to the other saves nothing unless it's spent or given away.",
      },
    ],
    tool: {
      id: "pension",
      move: "This is the moment the tool is built for. It prices each way of taking the sum on your income, picks the cheapest, shows what the emergency code will take on the day and how to get it back, and what taking it starts.",
    },
    essays: ["same-money-different-tax"],
  },
  {
    id: "rent-going-up",
    title: "The rent's going up",
    scene:
      "You pay £1,150 a month for a two-bed flat. The agent's notice says £1,295 from the first of the month after next: up 12.6%. It feels like a lot, but rents everywhere have gone up, the bedroom damp you reported in March is still there, and you don't want to be the tenant who makes trouble.",
    question: "Is this fair, and is it worth challenging?",
    models: [
      {
        id: "relative-thinking",
        move: "The percentage is the wrong test. 12.6% on a rent that was well below the market can be fair; 4% on one that was already above it isn't. Ask what this home would let for today, as it is.",
      },
      {
        id: "anchoring",
        move: "The landlord's figure is the first number on the table, and it pulls your sense of what's reasonable towards it. Find four similar homes before you decide what you think.",
      },
    ],
    tool: {
      id: "rent",
      move: "This is the moment the tool is built for. It checks the notice under the May 2026 rules, puts the new rent against the homes you found, dates the last day to ask the tribunal, and writes the offer.",
    },
    essays: ["not-how-much-it-went-up"],
  },
  {
    id: "service-charge-bill",
    title: "The service charge bill has a roof in it nobody mentioned",
    scene:
      "The half-yearly demand for your flat is usually about £960. This one is £4,960: your £3,400 share of a new roof you first heard of on the bill, and £600 for a lift repair from more than a year and a half ago. It feels like you either pay it all or refuse and wait for the solicitor's letter.",
    question: "Do I have to pay all of this?",
    models: [
      {
        id: "burden-of-proof",
        move: "Most of what makes a service charge payable is the landlord's paperwork: the name and address on the demand, the summary of your rights, the consultation notices, a warning about old costs. Ask for it before arguing about price. Where it's missing, the landlord has to put it right, not you.",
      },
      {
        id: "bargaining-in-the-shadow",
        move: "Every conversation with the managing agent happens in the shadow of what the tribunal would decide. Know that figure: £250 for unconsulted works unless dispensation is granted, nothing for costs outside 18 months. Then negotiate from it.",
      },
    ],
    tool: {
      id: "servicecharge",
      move: "It dates the 18-month cut-off from the demand, runs the checks that have yes-or-no answers, and splits the bill: £1,210 to pay now, £3,750 in question. Then it writes the request for the invoices and notices, and the letter paying the clear part and disputing the rest.",
    },
    essays: ["delay-cap-or-delete"],
  },
  {
    id: "planning-next-door",
    title: "Next door wants to build, and you have 21 days to say something",
    scene:
      "A letter from the council: your neighbours have applied for a two-storey side and rear extension. Your first draft says it'll ruin the view, knock thousands off the house, and the builders will be a nightmare. Three other neighbours have said they'll sign a petition. You haven't opened the drawings.",
    question: "What do I write that will actually make a difference?",
    models: [
      {
        id: "illusion-of-transparency",
        move: "You can see the problem from your kitchen; the officer will see drawings and the street. \"It will be overbearing\" feels self-evident to you and reads as a general worry to them. Which window, which room, how far, how high: that's what makes it visible to someone who wasn't there. Then invite them round.",
      },
      {
        id: "base-rates",
        move: "About 88% of planning applications in England are granted. A letter that only asks for refusal is betting against that. One that also says what would make it acceptable (obscure glass, a shorter first floor) gives the officer something they can actually do.",
      },
      {
        id: "bargaining-in-the-shadow",
        move: "Every conversation with the neighbour happens in the shadow of what the officer would decide. Know which of your points the council can weigh, and you know what's worth asking them to change before anyone writes anything.",
      },
    ],
    tool: {
      id: "planning",
      move: "For Priya: the view, the price and the builders come out (the builders become a condition on hours). What goes in is a side window 8m from her bedroom and a 4m wall that fails the council's 45-degree test from her only kitchen window, with obscure glass and a shorter first floor as the fix, and an invitation to see it from her side. Comment by the date on the letter.",
    },
    essays: ["write-for-the-report"],
  },
  {
    id: "file-you-havent-seen",
    title: "They keep quoting a file you've never seen",
    scene:
      "The insurer turned down your claim because of something you \"said on a call\" when you took out the policy. You don't remember saying it, and when you ask, they read you one line from their notes. It feels like arguing with someone who has the script while you're guessing.",
    question: "How do I find out what they actually have on me?",
    models: [
      {
        id: "information-asymmetry",
        move: "They've read the file; you haven't. Every letter from them is a conclusion drawn from it, and you're arguing against the version you fear. Close the gap first: ask for the recording, the notes and the underwriting record.",
      },
      {
        id: "burden-of-proof",
        move: "Once you have the file, ask what it shows, not what they say it shows. If they rely on a call, the recording is the evidence, and a careless answer isn't a lie.",
      },
    ],
    tool: {
      id: "records",
      move: "It writes a subject access request naming the call recordings, the claim notes and what they recorded when you applied, dates the month from the day they get it, and warns if your complaint or ombudsman deadline comes first, because the request doesn't stop that clock.",
    },
    essays: ["the-file-theyve-already-read"],
  },
  {
    id: "lost-money",
    title: "There might be money of yours somewhere, and you don't know where",
    scene:
      "A friend at work found £2,600 in a Child Trust Fund she'd never heard of. You were born in 2003 too. You've also had three jobs since school, and moved twice. You've never had savings, so it feels like there can't be anything to find, and a text last month said a firm could \"release your fund\" for a fee.",
    question: "Is there anything to find, and how do I look without paying someone?",
    models: [
      {
        id: "defaults",
        move: "Most lost money was never chosen. HMRC opened a Child Trust Fund for every child born from September 2002 to January 2011, and since 2012 employers have enrolled staff into pensions by default. The default made the account; nothing defaults it back to you.",
      },
      {
        id: "administrative-burden",
        move: "The searches are free, but each asks for details from years ago: the address then, the name then, the employer's name then. Gather them once and every form takes minutes.",
      },
      {
        id: "sludge",
        move: "Firms that charge to find a Child Trust Fund or pension are selling a free form. HMRC writes about Child Trust Funds only by post; a text saying yours is ready is a scam.",
      },
    ],
    tool: {
      id: "unclaimed",
      move: "For Sam: a Child Trust Fund (born in the window, never claimed), a pension from the warehouse job (after auto-enrolment, over 22), Premium Bonds prizes sent to the family home, and credit on the first flat's energy account. Eight free searches, each with what it needs, and the letters.",
    },
    essays: ["search-by-who-you-were"],
  },
  {
    id: "overpaid-benefit",
    title: "A letter says you were overpaid benefit, and you told them months ago",
    scene:
      "Pension Credit. A small pension from an old job started last January, and you rang that week to report it. Nothing changed. Now a letter says £2,140 was overpaid through \"failure to disclose\", and £14.40 a week will come off your payments. It has a table and a signature, and it reads like it's already decided.",
    question: "Do I really have to pay this back, and does it have to be at their rate?",
    models: [
      {
        id: "burden-of-proof",
        move: "For Pension Credit and the other older benefits, an overpayment can only be taken back if you failed to report something and that caused it, and the DWP has to show that. \"Failure to disclose\" in the letter is their claim, not a finding. If you rang in the first week, say so, with the date.",
      },
      {
        id: "anchoring",
        move: "The weekly sum is the first number on the table, so it looks fixed. It isn't: the rate can be lowered or paused if it leaves you short. Think in months, not pounds: £14.40 a week clears £2,140 in nearly three years, and there's no interest on a slower plan.",
      },
    ],
    tool: {
      id: "overpaid",
      move: "It splits the letter into its three decisions: whether you were overpaid, whether they can take it back for your benefit, and how fast. It dates the month to challenge, shows how long the debt runs at their rate and yours, and writes the reconsideration, a waiver request and the letter for a lower rate.",
    },
    essays: ["three-questions-in-one-letter"],
  },
  {
    id: "benefit-decision",
    title: "A benefit decision went against you",
    scene:
      "The PIP letter came on a Thursday: 6 points for daily living, 4 for mobility, so nothing. The assessment lasted forty minutes, and the report says you can walk 50 metres because you walked from the waiting room. It reads like a verdict, and the thought of another form makes you want to put it in the drawer.",
    question: "Is it worth challenging, and how long have I got?",
    models: [
      {
        id: "administrative-burden",
        move: "Every stage asks for another form, another wait, another account of your worst days, and people drop out at each one. That's the burden doing its work, not a judgement on your claim. Make the next step small: one letter, inside the month.",
      },
      {
        id: "base-rates",
        move: "About one in four PIP reconsiderations changes the award, and about two in three PIP appeals go the claimant's way. The first no isn't the likely last word.",
      },
    ],
    tool: {
      id: "challenge",
      move: "This is the moment the tool is built for. It dates the one-month deadline, puts your points against the 8 and 12 lines, says what the difference is worth a week and what a challenge could put at risk, and writes the reconsideration letter or the grounds of appeal.",
    },
    essays: ["the-first-no-is-a-draft"],
  },
  {
    id: "repair-not-fixed",
    title: "The landlord hasn't fixed something in your home",
    scene:
      "Mould started on the wall of your son's bedroom in the spring. You mentioned it when the agent came to read the meter and rang twice; each time they said they'd pass it on. Seven months later it's behind the wardrobe and on the window frame, and you'd assumed they were dealing with it.",
    question: "Why hasn't anything happened, and what can I actually do?",
    models: [
      {
        id: "illusion-of-transparency",
        move: "You live with it every day, so it feels obvious that they know. On paper, they may not. Put it in writing, dated, with photos: that's the report every later step counts from.",
      },
      {
        id: "ostrich-effect",
        move: "Holding back the rent feels like leverage, and it's the move that hands the landlord a ground to evict. Keep paying; let the dates do the pushing.",
      },
    ],
    tool: {
      id: "repairs",
      move: "This is the moment the tool is built for. It sets how long you've lived with it beside how long they've known in writing, gives them a fair date (Awaab's Law's deadlines for social tenants), dates the chaser and the council or complaint after it, and writes each letter.",
    },
    essays: ["they-dont-know-until-its-written"],
  },
  {
    id: "notice-to-leave",
    title: "The landlord has served a notice to leave",
    scene:
      "You're £3,100 behind on a £950 rent after your hours were cut. A form arrives headed Form 3A, with ground numbers and a date four weeks away. It looks like a court document. You start looking at rooms and stop paying, because it feels over anyway.",
    question: "Do I have to be out by that date, and is there anything I can do?",
    models: [
      {
        id: "authority-bias",
        move: "An official-looking form borrows the authority of the court it mentions. Read what it says it is: the earliest the landlord can ask a court. Only a judge can order you out.",
      },
      {
        id: "ostrich-effect",
        move: "Stopping paying because it feels hopeless is the move that makes it hopeless. The arrears on the day of the hearing decide the mandatory ground, so the next payment matters more than any before it.",
      },
    ],
    tool: {
      id: "notice",
      move: "This is the moment the tool is built for. It checks the notice under the May 2026 rules, lays out the earliest each step could come, works out what takes you under the ground 8 line, and writes the letters to the landlord and the council.",
    },
    essays: ["the-date-on-the-notice"],
  },
  {
    id: "council-turned-away",
    title: "The council told you to come back when the bailiffs come",
    scene:
      "Dee rents a flat with two children. The landlord is selling, and the section 8 notice has a date six weeks away. Rents nearby are £300 a month more. At the council's front desk Dee is told, kindly, to come back when there's a court date. Dee goes home and waits.",
    question: "Do I really have to wait for bailiffs before anyone helps?",
    models: [
      {
        id: "authority-bias",
        move: "The person at the desk sounds like the council speaking. But a conversation isn't a decision: once there's reason to believe you may be homeless within 56 days, the council must take an application, and any no has to come in writing, with reasons and a right to review. Treat what you were told as an opinion until it's on paper.",
      },
      {
        id: "administrative-burden",
        move: "Being sent away is a cost put between you and what the law says you're owed: one more trip, one more call, the feeling of having been told. Most people don't come back. An email with your application in it costs ten minutes and moves the burden back to the council.",
      },
      {
        id: "cost-of-delay",
        move: "The 56 days before the date are the prevention window: time to negotiate with the landlord, find a deposit, line up somewhere else. Waiting for the bailiffs spends the window and leaves only emergency options, usually temporary accommodation far from school.",
      },
    ],
    tool: {
      id: "homeless",
      move: "This is the moment the tool is built for. It says what the council owes Dee today (the prevention duty, an assessment and a written plan, and as a family with children, somewhere to stay if they lose the flat), dates the 56 days, and writes the application that turns the conversation into a case.",
    },
    essays: ["the-desk-is-not-the-decision"],
  },
  {
    id: "redundancy-offer",
    title: "You're being made redundant",
    scene:
      "Eight years in the job, £38,000 a year. HR confirms your role is going, with a month's pay in lieu of notice, and slides a settlement agreement across the table: £16,000 if you sign within the week. It's about four months' salary. It sounds like a lot, and you'd like this to be over.",
    question: "Is this a good offer, and should I sign?",
    models: [
      {
        id: "mental-accounting",
        move: "Don't judge the total as one windfall. Split it into jars: what the law owes you anyway (redundancy pay, notice, holiday) and what's on top. Only the jar on top is being paid for your signature.",
      },
      {
        id: "batna",
        move: "Your alternative to signing isn't nothing. It's everything you're owed by law, plus any claim you keep. Work that out before you judge the offer against it.",
      },
    ],
    tool: {
      id: "redundancy",
      move: "This is the moment the tool is built for. It works out the three lines owed by law on the 2026 rates, splits the offer, turns it into months of your outgoings, dates the Acas deadline and writes the email asking for the breakdown.",
    },
    essays: ["the-price-of-your-signature"],
  },
  {
    id: "final-payslip",
    title: "You've left a job and the last payslip is in",
    scene:
      "You resigned, worked your month's notice, and the final payslip has arrived: six days of holiday at £85.48 a day, and £450 off for a course they sent you on last year. It's exact to the penny, so it looks like someone checked it.",
    question: "Is my final pay right, and can they take that money?",
    models: [
      {
        id: "denominator-neglect",
        move: "The day rate is a fraction. Your salary on top is right; check what it was divided by. A salary pays for the days you work, about 260 a year on five days a week, not 365.",
      },
      {
        id: "mental-accounting",
        move: "Don't treat the last payslip as a bonus to bank. Split it into what's owed (days worked, holiday built up, any notice cut short) and what's been taken, and check each jar on its own.",
      },
    ],
    tool: {
      id: "leaving",
      move: "This is the moment the tool is built for. It works out the holiday and notice owed, shows the day rate both ways, judges each deduction against what you signed, dates the Acas deadline and writes the email.",
    },
    essays: ["check-the-denominator"],
  },
  {
    id: "dismissed",
    title: "You've been sacked and told there's nothing you can do",
    scene:
      "Eight months into the job you asked why your holiday pay was short. Three weeks later you were called in and told you were going, \"for performance\", with a week's pay in lieu. A friend says you need two years before you can claim anything, and you've got three months anyway, so you'll see how the appeal goes first.",
    question: "Do I actually have a claim, and how long have I got?",
    models: [
      {
        id: "notches",
        move: "Two lines decide this, and both moved: the deadline went from three months to six for jobs ending from 1 October 2026, and the service from two years to six months for jobs ending from 1 January 2027. Count your distance from each in days, the law's way: service runs to the end of your notice, including notice you were paid instead of working.",
      },
      {
        id: "backward-planning",
        move: "Count back from the deadline, not forward from the appeal. Acas has to be contacted before it, and the appeal doesn't stop the clock. Put the date in the calendar today.",
      },
    ],
    tool: {
      id: "dismissed",
      move: "This is the moment the tool is built for. It dates the Acas deadline, counts your service against the line that applies, goes through each claim (including the ones that need no service) and writes the letters.",
    },
    essays: ["the-day-before-the-line"],
  },
  {
    id: "tax-code",
    title: "Your payslip's tax looks wrong and you've never read the code",
    scene:
      "You started a new job in October after six months off work. You had no P45, and the starter form asked about other jobs and benefits, so you ticked the middle box to be safe. The first payslip took £270 in tax with the code 1257L M1. It seemed a lot, but you assumed that's just what tax is.",
    question: "Is my tax code right, and if it isn't, what do I lose by waiting?",
    models: [
      {
        id: "running-totals",
        move: "Ask whether the system remembers. A cumulative code recomputes your tax on the whole year at every payslip, so fixing it before 5 April gives back everything. The M1 on the end means it doesn't: each month is taxed alone, and the allowance for the months you didn't work is never used.",
      },
      {
        id: "half-life-of-facts",
        move: "\"That's just what tax is\" is a remembered rule with no date on it. Put a number on it instead: the code's digits times ten are your tax-free pay, and you can check that in a minute.",
      },
    ],
    tool: {
      id: "taxcode",
      move: "This is the moment the tool is built for. It reads the code, builds the one your details give, runs both through the year, says what the gap costs by 5 April and how much has gone, and writes what to tell HMRC and payroll.",
    },
    essays: ["before-the-total-closes"],
  },
  {
    id: "work-costs-unclaimed",
    title: "You pay for things your job needs, and nobody has said it's a tax claim",
    scene:
      "You're a home care worker. The agency's tunic goes in your washing machine every night, and you drive about 6,000 miles a year between clients in your own car. The agency pays 25p a mile. You've done it for five years and assumed the 25p was the end of it.",
    question: "Can I get any of it back, for how many years, and is it worth the form?",
    models: [
      {
        id: "cost-of-delay",
        move: "Ask what waiting costs. A claim reaches back four tax years, so it doesn't lapse all at once: every 5 April the oldest year drops off. Put off the form one more spring and a whole year's relief goes with it.",
      },
      {
        id: "sludge",
        move: "The relief has always been there; the work of claiming it is the only thing between you and it, and nobody's job is to tell you. One claim covers every open year, and the flat rates need no receipts.",
      },
    ],
    tool: {
      id: "workcosts",
      move: "It works out each open year (the £60 uniform flat rate, the gap to the approved rate of 45p a mile, 55p since April 2026), dates the year about to close, and writes the claim. Here, about £1,380.",
    },
    essays: ["one-year-falls-off-each-april"],
  },
  {
    id: "uc-two-paydays",
    title: "Your Universal Credit dropped by hundreds the month after an extra payday",
    scene:
      "You work in a care home, paid every four weeks, and you're on Universal Credit with your daughter. It's usually about £1,036. In August it was £459, with no warning, and the rent was due. The journal just said your earnings had gone up. They hadn't: you were paid the same as always.",
    question: "Why did it drop, will it happen again, and have I lost that money?",
    models: [
      {
        id: "aliasing",
        move: "Two calendars that don't line up: thirteen four-weekly paydays across twelve monthly periods. Once a year a period catches two. Your pay didn't change; the window it was measured in did.",
      },
      {
        id: "mental-accounting",
        move: "The extra payday feels like a bonus, so it gets spent like one. Give it a label the day it lands: next month's Universal Credit, moved early.",
      },
    ],
    tool: {
      id: "uc",
      move: "It lays the next twelve periods against your paydays, shows which payment drops and when, checks whether the year comes out the same as even pay (usually to the pound), and dates what to put aside.",
    },
    essays: ["the-month-with-two-paydays"],
  },
  {
    id: "uc-unlocks",
    title: "You're on Universal Credit, and you think the award is all there is",
    scene:
      "Robin works part-time, has a baby and an eight-year-old, and gets a few hundred pounds of Universal Credit a month. Nobody has mentioned school meals, a Healthy Start card or a cheaper broadband tariff, and Robin pays for the inhaler every month because the free-prescription box looked like a trap.",
    question: "What else does the claim get us, and what do I have to do to get it?",
    models: [
      {
        id: "gateway-value",
        move: "Price the claim by what it opens, not by what it pays. A small award is enough for school meals, the Warm Home Discount, a social tariff and Help to Save.",
      },
      {
        id: "administrative-burden",
        move: "Most of these keys need an application, and the effort falls hardest on the people with least time. Do the once-only ones in one sitting, with the messages written for you.",
      },
      {
        id: "notches",
        move: "The monthly keys have sharp lines: £408 of take-home for Healthy Start, £435 or £935 for prescriptions. Know which side this month's statement is on before you tick a box.",
      },
    ],
    tool: {
      id: "unlocks",
      move: "This is the moment the tool is built for. It lists what the claim opens in your nation, prices each (here about £1,760 a year), sorts them by when you have to act, flags the ones a high month changes, and writes the messages.",
    },
    essays: ["every-key-has-its-own-clock"],
  },
  {
    id: "flexible-refused",
    title: "You asked to change your hours and got a two-line no",
    scene:
      "The after-school club closes at 5:30 and the drive takes forty minutes, so you emailed your team leader asking to work 8 to 4 instead of 9 to 5. Twelve days later: no, \"we need full cover until 5pm.\" Nobody sat down with you, and nobody asked who takes the calls at 8.",
    question: "Is that the end of it, and how would I ask so it's harder to say no?",
    models: [
      {
        id: "pre-mortem",
        move: "Imagine the refusal before you send the request. The law allows eight reasons, and for any one change two or three are obvious. Answer them in the request, one line each, and the no has to disagree with something specific.",
      },
      {
        id: "reversibility",
        move: "An agreed change is permanent, so the manager is deciding forever on a guess. Offer a twelve-week trial with a review, and yes stops being a one-way door.",
      },
    ],
    tool: {
      id: "flexible",
      move: "It checks the refusal (refusing without consulting you has been a breach since April 2024), dates the safe day to contact Acas, and writes the appeal answering their reason with a trial offered.",
    },
    essays: ["write-their-no-first"],
  },
  {
    id: "off-sick",
    title: "You're off sick and the payslip looks thin",
    scene:
      "You work three days a week and were off for twelve days with flu, then a chest infection. The payslip had no sick pay on it. You didn't ask: everyone knows the first three days aren't paid, and you don't earn enough to get it anyway.",
    question: "Am I actually owed anything, and how would I know?",
    models: [
      {
        id: "half-life-of-facts",
        move: "Both rules you remember were true until 6 April 2026. Neither is now. A rule that says you're not owed anything never gets tested, because you never ask. Put a date on it: when did you learn it, and from whom?",
      },
      {
        id: "backward-planning",
        move: "If you're off for longer, count back from where SSP stops at 28 weeks: the ESA claim up to three months before, the SSP1 form by week 23, a fit note from day eight. Those dates come round whether or not anyone mentions them.",
      },
    ],
    tool: {
      id: "sick",
      move: "This is the moment the tool is built for. It prices your days off under the rule now, next to the rule you remember, checks what's been paid, draws the weeks ahead to the 28-week cliff, dates each step and writes the messages.",
    },
    essays: ["the-rule-you-remember"],
  },
  {
    id: "keep-re-deciding",
    title: "You keep re-deciding the same thing",
    scene:
      "The second drink. Checking work email at dinner. The exception you make 'just this once' and have now made a dozen times. Each instance feels reasonable on its own, and each somehow goes the way you'd rather it didn't.",
    question: "Should I be deciding this case by case at all — or settle it once, as a rule, and stop spending willpower relitigating it?",
    models: [
      {
        id: "bright-line-rules",
        move: "Some calls are cheaper to decide once than every time. A bright line — 'no email after seven', 'never on margin' — takes the recurring choice out of the moment, where you're tired and the exception always sounds reasonable, and settles it in the cool hour when you can see the pattern. The clean rule beats case-by-case judgment precisely because it won't negotiate.",
      },
      {
        id: "implementation-intentions",
        move: "A rule that lives only in your head gets renegotiated the instant it's tested. Tie it to the trigger — 'when the waiter offers the second, I say no by default' — so it fires on the cue instead of waiting on resolve you won't have in the moment.",
      },
      {
        id: "incentive-structures",
        move: "Look at what keeps pulling you across the line — what the exception gives you each time. If the rule has to fight an incentive you leave in place, add a small one on the other side, or make crossing the line cost something you'll actually feel.",
      },
      {
        id: "second-order-effects",
        move: "Judge the pattern, not the instance. Any single exception is minor; the second-order effect is the precedent — once 'just this once' works, it becomes the rule, and the line stops meaning anything.",
      },
    ],
    tool: {
      id: "rule",
      move: "This is the exact moment the make-it-a-rule tool is built for. It takes a call you keep making and turns it into one standing decision — the bright line, the trigger that fires it, and the rare exception you'll allow named in advance so it can't quietly expand — then sets a date to review whether the rule still earns its place, so you decide it once instead of a hundred tired times.",
    },
    essays: ["decide-it-once"],
  },
  {
    id: "whether-or-not",
    title: "You're deciding whether or not to do one thing",
    scene:
      "Should I take the job, or not? Make the move, or not? It feels like a decision — you can list the pros and cons, sleep on it, ask a friend. But the question has already shrunk a wide-open situation to a single yes-or-no about one option, and everything you didn't name has quietly left the room.",
    question: "Is this a real choice between options, or one option dressed up as a decision?",
    models: [
      {
        id: "narrow-framing",
        move: "There's a tell, and it's almost grammatical: any time the decision has the word “whether” in it, or exactly two sides — in or out, this or nothing — you're probably in a narrow frame. The failure to beat isn't a hard choice; it's a frame with one option in it. Refuse to decide between one thing and nothing, and make yourself name just one more real alternative — going from one option to two is where almost all the value lives.",
      },
      {
        id: "opportunity-cost",
        move: "The hidden alternative is almost always there. Run the vanishing test: if this option were suddenly off the table — gone, impossible — what would you do instead? Whatever you'd scramble toward is a real option you had the whole time; the frame just painted it over. And it's the true cost of a yes — the next-best thing the same time or money would have bought.",
      },
      {
        id: "base-rates",
        move: "Most of your decisions aren't original. Someone has taken this job, made this move, had this exact hard conversation — find them and ask how it went. Their experience is a cheaper teacher than your own future regret, and it swaps the single vivid path in your head for what actually tends to happen.",
      },
      {
        id: "reversibility",
        move: "Widening has a trap on its own side: past a handful, more options mostly produce anxiety and stall, and generating endless alternatives is a comfortable way to never decide. So check the door — if the call is cheap to reverse, get to two or three real options and move, rather than manufacturing a tenth to hide behind.",
      },
    ],
    tool: {
      id: "widen",
      move: "This is the exact moment the widener is built for. It catches the whether-or-not frame — the single most common decision mistake — and forces it open: the vanishing-options test and three more lenses to surface the alternatives nobody named, a guard against decoy options that only flatter the first, then it hands the real slate on to be compared or weighed.",
    },
    essays: ["whether-or-not"],
  },
  {
    id: "stuck-between-two",
    title: "You're down to two options and keep re-arguing the odds",
    scene:
      "Take the job or stay. Sell or hold. This treatment or that one. You've made the case both ways more than once, and now you're re-litigating the same number — is it 60/40 or 70/30? — as if one more round will finally pin a probability you can't actually know. The needle won't settle, and the deciding won't end.",
    question: "Which side of the break-even line am I on — the odds at which this call would flip?",
    models: [
      {
        id: "decision-threshold",
        move: "Stop trying to pin the exact odds. Find the probability where the decision flips instead — p* = R/(B+R), how much better it is if it works over how much worse if it doesn't — and then all you have to judge is which side of that one line you're on. That's a call you can actually make; 'exactly 65%' never was.",
      },
      {
        id: "expected-value",
        move: "Weigh each side by magnitude, not just likelihood. A near-even split on probability isn't near-even at all if one side's downside dwarfs the other's upside — size the better-if-right against the worse-if-wrong before you argue the percent again.",
      },
      {
        id: "loss-aversion",
        move: "Notice if the number won't settle because losing looms larger than the same-size gain. The sting of being wrong runs about twice the pleasure of being right, so your gut quietly tilts the odds toward the cautious side — correct for the tilt before you trust the estimate.",
      },
      {
        id: "reversibility",
        move: "Before you spend another hour on the exact odds, ask whether the door swings back. A reversible call doesn't earn this much precision — decide on the rough side you're on and let moving teach you the rest; save the agonizing for the doors that don't reopen.",
      },
    ],
    tool: {
      id: "weigh",
      move: "This is the exact moment the flip point is built for. Instead of pinning the odds you can't know, it finds the probability where the call tips — p* = R/(B+R) — so all you judge is which side of that line you're on. It keeps your gut read separate and last, and tells you plainly when it's genuinely too close to call rather than pretending a coin-flip is a decision.",
    },
    essays: ["the-flip-point", "loss-aversion"],
  },
  {
    id: "neither-wins",
    title: "Two good options, and neither one wins",
    scene:
      "The job you trained for or the town your family is in. The steady partner track or the thing you'd always wonder about. You know the facts, you've made the list four times, and it comes out even every time. You've started to suspect something's wrong with you for not being able to choose.",
    question: "Is this a tie, a missing fact, or a real hard choice — and if it's a hard choice, which one will I stand behind?",
    models: [
      {
        id: "parity",
        move: "Run the small-improvement test. Make one option a little better: a bit more pay, a slightly shorter commute. If that settles it, they were equal, so flip a coin. If it doesn't, they're on a par, and no further weighing will find an answer, because there isn't one to find. You settle a par by committing.",
      },
      {
        id: "value-of-information",
        move: "Before calling it a par, check that it isn't ignorance. Name any fact you could still find out and ask what you'd do under each answer. If one would settle it and you can learn it in time, that's your next step, not soul-searching.",
      },
      {
        id: "self-distancing",
        move: "Ask what you'd tell a friend in exactly this spot. When the honest advice is 'either is fine, pick the one that's you', take that seriously: it's the right answer to a par, not a dodge.",
      },
      {
        id: "loss-aversion",
        move: "Whichever you choose, you'll lose the best thing about the other, and that loss will sting more than the gain feels good. Expect the sting, and don't read it as proof you chose wrong.",
      },
    ],
    tool: {
      id: "par",
      move: "This is the exact moment Neither One Wins is built for. It separates a real hard choice from the three things it's mistaken for (one option is better, a fact is missing, a plain tie), using Ruth Chang's small-improvement test. If the two are on a par, it stops the weighing, asks what each choice would make you, warns you if one of them wins by default, and writes your commitment as a sentence you can keep.",
    },
    essays: ["neither-is-better"],
  },
  {
    id: "weigh-it-through",
    title: "Any other decision — weigh it through",
    scene:
      "It doesn't fit a neat category. Two jobs, a hard conversation, whether to move, whether to commit — just a real choice you keep turning over. Start here and work it like any good decision.",
    question: "What am I actually choosing between — and what would have to be true for this to be the right call?",
    models: [
      {
        id: "narrow-framing",
        move: "Notice if you've framed this as 'whether or not.' That framing hides every option you didn't name. Before anything else, write down at least one more real choice — and ask who has already solved this exact problem.",
      },
      {
        id: "base-rates",
        move: "Set the story you're telling yourself against what usually happens. What's the base rate for people who've made this move? Go find it, or ask someone who has, before you trust your gut on how it'll go.",
      },
      {
        id: "expected-value",
        move: "Weigh each option by how likely each outcome is, not how vivid it is. A small chance of a big loss and a vivid worst case are not the same thing — name the real probabilities, even roughly.",
      },
      {
        id: "self-distancing",
        move: "Get some distance before you commit. How will this look in ten months, ten years? What would you tell a friend who described this exact choice to you? The advice you'd give them is usually clearer than the one you're giving yourself.",
      },
      {
        id: "pre-mortem",
        move: "Assume it's a year out and this went badly. Write the story of why — then set the tripwire: the specific thing that, if you saw it, would tell you to stop and reconsider rather than ride it down.",
      },
      {
        id: "reversibility",
        move: "Ask whether this is a one-way or two-way door. If you can undo it cheaply, decide fast and learn by moving; agonizing over a reversible choice is its own kind of mistake. Save the slow, careful deliberation for the doors that don't swing back.",
      },
    ],
    tool: {
      id: "compare",
      move: "Once you've named the real options — not just 'the thing' vs 'nothing' — this is the instrument for choosing among them. It scores each option one factor at a time so a single strong impression can't halo the whole choice, keeps your gut call separate and last, and hands you the gap between the two to examine.",
    },
    essays: ["whether-or-not", "decision-quality"],
  },
  {
    id: "make-it-happen",
    title: "You've made the call — now make sure it happens",
    scene:
      "The decision is made, and it was the right one. But 'decided' and 'done' are different things, and the week after a decision is where most of them quietly die — never started, or never revisited when something changed.",
    question:
      "What is the first concrete move, exactly when and where will I make it — and what would tell me to stop and reconsider?",
    models: [
      {
        id: "implementation-intentions",
        move: "Don't leave it at 'I'll get to it.' Write the if-then: when X happens — a specific time, place, or event you'll actually notice — I will do Y. Make Y the smallest first step you could finish this week, and hand it to the cue instead of to your future, busier self.",
      },
      {
        id: "pre-mortem",
        move: "Set the tripwire before you start. Decide now the one signal that would tell you to stop and reconsider rather than ride it down — 'if I see X, I revisit this.' It's an if-then aimed at the reconsidering, and it keeps a decision that's slowly going wrong from coasting past the moment you should have changed course.",
      },
      {
        id: "reversibility",
        move: "If the first step is cheap and easy to undo, take it now rather than planning it perfectly. Action creates information that no amount of deliberation can — and for a two-way door, starting is how you find out whether you were right.",
      },
    ],
    tool: {
      id: "act",
      move: "This is the exact moment the make-it-happen tool is built for. It first checks the honest thing most planning skips — whether the trouble is the doing or the wanting, because no cue rescues a goal you don't actually want — then turns the call into an if-then plan that fires on a concrete cue: the smallest first move, a backup for the obstacle that would stop it, and a tripwire to reconsider. It refuses a vague cue and a first step too big to finish this week, and hands you a plan you can put where you'll see it.",
    },
    essays: ["deciding-and-doing", "decision-quality"],
  },
];

const kindLabels = { essay: "Essay", model: "Model", note: "Reading note" } as const;

export type ResolvedSituationModel = {
  id: string;
  name: string;
  tagline: string;
  href: string;
  move: string;
};

export type ResolvedReference = {
  kind: "essay" | "note";
  label: string;
  title: string;
  href: string;
};

export type ResolvedSituationTool = {
  id: string;
  /** The tool's full name, e.g. "The Pre-mortem". */
  name: string;
  /** Short label, e.g. "Pre-mortem". */
  short: string;
  href: string;
  move: string;
};

export type ResolvedSituation = {
  id: string;
  title: string;
  scene: string;
  question: string;
  models: ResolvedSituationModel[];
  tool?: ResolvedSituationTool;
  references: ResolvedReference[];
};

export function resolveSituation(situation: Situation): ResolvedSituation {
  const resolvedModels = situation.models.map((sm): ResolvedSituationModel => {
    const model = models.find((m) => m.id === sm.id);
    if (!model) {
      throw new Error(`Situation "${situation.id}" references unknown model "${sm.id}"`);
    }
    return {
      id: model.id,
      name: model.name,
      tagline: model.tagline,
      href: `/models#${model.id}`,
      move: sm.move,
    };
  });

  const references: ResolvedReference[] = [];
  for (const slug of situation.essays ?? []) {
    const post = posts.find((p) => p.slug === slug);
    if (!post) {
      throw new Error(`Situation "${situation.id}" references unknown essay "${slug}"`);
    }
    references.push({
      kind: "essay",
      label: kindLabels.essay,
      title: post.title,
      href: `/writing/${post.slug}`,
    });
  }
  for (const slug of situation.notes ?? []) {
    const note = notes.find((n) => n.slug === slug);
    if (!note) {
      throw new Error(`Situation "${situation.id}" references unknown note "${slug}"`);
    }
    references.push({
      kind: "note",
      label: kindLabels.note,
      title: note.title,
      href: `/notes#${note.slug}`,
    });
  }

  let resolvedTool: ResolvedSituationTool | undefined;
  if (situation.tool) {
    // getTool throws at build if the id is unknown — same discipline as models.
    const t = getTool(situation.tool.id);
    resolvedTool = {
      id: t.id,
      name: t.name,
      short: t.short,
      href: t.href,
      move: situation.tool.move,
    };
  }

  return {
    id: situation.id,
    title: situation.title,
    scene: situation.scene,
    question: situation.question,
    models: resolvedModels,
    tool: resolvedTool,
    references,
  };
}

/**
 * Flat, fully-resolved view of every situation — the shape the decision
 * worksheet (`/decide`) renders. Reuses resolveSituation so the worksheet, the
 * playbook, and search all draw from the same curated source and can't drift.
 */
export function getWorksheetSituations() {
  return situations.map((s) => {
    const r = resolveSituation(s);
    return {
      id: r.id,
      title: r.title,
      scene: r.scene,
      question: r.question,
      models: r.models.map((m) => ({
        id: m.id,
        name: m.name,
        move: m.move,
        href: m.href,
      })),
      references: r.references.map((ref) => ({
        label: ref.label,
        title: ref.title,
        href: ref.href,
      })),
    };
  });
}

/**
 * Reverse lookup: which situations call for this model. Lets the models page
 * show "Reach for this when…" without the model having to declare anything in
 * the situation's direction — declared once in `situations`, surfaced in both
 * directions, can't drift.
 */
export function getSituationsForModel(id: string): { id: string; title: string }[] {
  return situations
    .filter((s) => s.models.some((m) => m.id === id))
    .map((s) => ({ id: s.id, title: s.title }));
}

/**
 * Reverse lookup: which situations does this tool serve as the purpose-built
 * instrument for. Declared once on the situation (`tool`), surfaced in both
 * directions — the playbook hands you the instrument, and the toolkit names the
 * moments it was built for — and the two can't drift.
 */
export function getSituationsForTool(id: string): { id: string; title: string }[] {
  return situations
    .filter((s) => s.tool?.id === id)
    .map((s) => ({ id: s.id, title: s.title }));
}

/**
 * A labelled cluster of situations for the playbook's contents. Twenty-five
 * moments in authoring order are the same wall the guided router's "what's
 * making it hard?" node used to be, so the playbook sorts them under the same
 * kinds of hard the router uses (options, stakes, your own read, going in
 * circles, other people) — the two front doors should read alike — plus the two
 * kinds the router reaches by a different question: a number in front of you,
 * and the call that's already made. Display order only: the `situations` array
 * keeps its order for the worksheet and search, and every `#id` anchor is
 * unchanged.
 */
export type SituationGroup = {
  /** Stable — used for the in-page anchor. */
  id: string;
  /** The cluster's heading, in the playbook's second person. */
  label: string;
  /** The situation ids in this cluster, in display order. */
  situationIds: string[];
};

export const situationGroups: SituationGroup[] = [
  {
    id: "options",
    label: "It's the options themselves",
    situationIds: ["whether-or-not", "stuck-between-two", "neither-wins", "cant-stop-looking", "weigh-it-through"],
  },
  {
    id: "stakes",
    label: "It's what could go wrong — or whether it's as big as it feels",
    situationIds: [
      "one-way-door",
      "bad-tail",
      "over-thinking-reversible",
      "promising-a-date",
      "long-haul",
    ],
  },
  {
    id: "head",
    label: "It's your own read you can't trust",
    situationIds: [
      "deciding-while-hot",
      "cant-advise-myself",
      "pull-wont-settle",
      "fairly-sure-already",
      "vivid-story",
    ],
  },
  {
    id: "loop",
    label: "You keep going round in circles",
    situationIds: ["not-enough-to-decide", "time-to-quit", "keep-re-deciding"],
  },
  {
    id: "people",
    label: "It's other people — or the system they're in",
    situationIds: [
      "someone-selling-you",
      "about-to-negotiate",
      "far-off-ask",
      "deadlocked-with-someone",
      "group-needs-a-number",
      "splitting-the-rent",
      "sharing-chores",
      "splitting-bills",
      "lending-money",
      "message-wants-money",
      "something-went-wrong",
      "insurance-claim-refused",
      "flight-went-wrong",
      "train-late-again",
      "pothole-refused",
      "deposit-deductions",
      "parking-ticket",
      "speeding-letter",
      "catchup-bill",
      "cant-pay-everyone",
      "energy-arrears-meter",
      "old-debt-letter",
      "court-claim-form",
      "council-tax-behind",
      "mortgage-behind",
      "tax-return-due",
      "bailiff-letter",
      "scammed-bank-says-no",
      "broadband-locked-in",
      "holiday-changed",
      "file-you-havent-seen",
      "benefit-decision",
      "overpaid-benefit",
      "lost-money",
      "repair-not-fixed",
      "rent-going-up",
      "service-charge-bill",
      "planning-next-door",
      "notice-to-leave",
      "council-turned-away",
      "redundancy-offer",
      "final-payslip",
      "tax-code",
      "work-costs-unclaimed",
      "uc-two-paydays",
      "uc-unlocks",
      "off-sick",
      "flexible-refused",
      "dismissed",
      "someone-has-died",
      "baby-on-the-way",
      "childcare-codes",
      "school-place-refused",
      "ehcp-refused",
      "exclusion-short-ones",
      "transport-section-i",
      "dla-normal-for-us",
      "child-maintenance-figure",
      "carers-allowance-limit",
      "parent-forgetting",
      "care-at-home",
      "care-home-house",
      "no-will-unmarried",
      "parent-wont-claim",
      "parent-says-i-manage",
      "pip-it-depends",
      "blue-badge-refused",
      "uc-health-form",
      "nhs-waiting-referral",
      "nhs-penalty-letter",
      "fixed-rate-ending",
      "car-finance-out",
      "student-loan-overpay",
      "state-pension-gaps",
      "pension-withdrawal",
      "designing-incentives",
      "stubborn-system",
    ],
  },
  {
    id: "numbers",
    label: "There's a number in it",
    situationIds: ["a-number-appears", "time-or-money", "offered-cover", "repair-or-replace", "unused-things", "pay-monthly", "several-debts", "subscriptions", "free-trial", "need-an-estimate"],
  },
  {
    id: "after",
    label: "The call's already made",
    situationIds: ["make-it-happen", "judging-a-decision"],
  },
];

/**
 * The playbook's situations, resolved and clustered. Every situation must sit
 * in exactly one group — one left out would silently vanish from the playbook
 * (and break every `/playbook#id` link to it), which is worse than the wall.
 * Throws at build time, the same discipline `validateTriage` uses.
 */
export function getGroupedSituations(): {
  group: SituationGroup;
  situations: ResolvedSituation[];
}[] {
  const byId = new Map(situations.map((s) => [s.id, s]));
  const placed = new Set<string>();
  const groupIds = new Set<string>();
  const grouped = situationGroups.map((group) => {
    if (groupIds.has(group.id)) {
      throw new Error(`Duplicate situation group id "${group.id}"`);
    }
    groupIds.add(group.id);
    return {
      group,
      situations: group.situationIds.map((id) => {
        const s = byId.get(id);
        if (!s) throw new Error(`Situation group "${group.id}" names unknown situation "${id}"`);
        if (placed.has(id)) throw new Error(`Situation "${id}" is in more than one group`);
        placed.add(id);
        return resolveSituation(s);
      }),
    };
  });
  for (const s of situations) {
    if (!placed.has(s.id)) throw new Error(`Situation "${s.id}" is in no playbook group`);
  }
  return grouped;
}
