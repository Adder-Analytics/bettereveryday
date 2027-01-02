import { getTool } from "./tools";

/**
 * The guided front door: two or three questions that hand you the one instrument.
 *
 * The toolkit has over a dozen instruments and a good browse-by-moment index at
 * `/tools`. But that page *organizes* the doors — its own header admits the
 * problem it can't solve ("you don't arrive knowing which one you need") — it
 * doesn't *reduce* them. A first-time visitor standing in front of a real,
 * loaded decision won't read a dozen-plus "when you're here" paragraphs to
 * self-diagnose; choice overload at the point of need is exactly how a good tool
 * goes unused. What was missing was the interactive version: answer *which of
 * these is you?*, once or twice, and be handed the single instrument — with your
 * decision already carried in, and the honest next step named.
 *
 * The value this adds over the static index is three things the index can't:
 *   1. It narrows instead of listing — one tight question at a time, not a wall.
 *   2. It carries your decision through — the subject you type here rides the
 *      handoff (see `carry.ts`) so you land on the tool pre-filled, not blank.
 *   3. It names the *itinerary* — most real calls aren't one tool but a short
 *      chain (weigh, then arm a tripwire; pre-mortem, then log it), and each
 *      leaf names the natural next step, which the `/example` walkthroughs show
 *      for one decision but you could never get for your own.
 *
 * This module is data only — a small decision tree — rendered by `FindClient`.
 * Same throw-on-unknown discipline the rest of the site runs on: every tool id a
 * leaf points to is checked against `tools.ts` at module load (via `getTool`),
 * and every `next` is checked to name a real node, so the tree can't silently
 * drift from the toolkit it routes into. It knows nothing about state and
 * persists nothing — it only decides which door to open.
 */

/** A leaf: the instrument an answer routes to, why, and the next step if any. */
export type TriageRec = {
  /** The instrument this answer lands on. Must be an id in `tools.ts`. */
  toolId: string;
  /** Why this one, for the answer that led here — second person, tight. */
  because: string;
  /** The natural next step in the itinerary, if there is one. */
  then?: {
    /** Must be an id in `tools.ts`. */
    toolId: string;
    /** What that next step does *after* this one — second person. */
    note: string;
  };
};

/** One answer at a node: a tell, and where it goes — deeper, or to a leaf. */
export type TriageChoice = {
  /** Stable, unique within its node — the token a chosen path is built from. */
  id: string;
  /** The tell: "which of these is you?" — second person. */
  label: string;
  /** An optional muted sub-line that sharpens the tell. */
  detail?: string;
} & ({ next: string } | { rec: TriageRec });

/**
 * A labelled cluster of a node's choices. A node with a long list of answers
 * (the "what's making it hard?" node has eighteen) would otherwise hand the
 * visitor the exact wall this module exists to remove. Grouping keeps it one
 * click — no extra question is asked — but lets the eye skip whole clusters by
 * their heading and read only the three or four lines that could be you.
 */
export type TriageGroup = {
  /** Stable, unique within its node — used for in-page anchors. */
  id: string;
  /** The cluster's heading — what kind of hard this is. */
  label: string;
  /** Short name for the jump row above the list. */
  short: string;
  /** The choice ids in this cluster, in display order. */
  choiceIds: string[];
};

/** A question and its answers. */
export type TriageNode = {
  id: string;
  /** The question asked here. */
  question: string;
  /** An optional one-line framing under the question. */
  hint?: string;
  choices: TriageChoice[];
  /**
   * Optional clusters for a long list. When present, every choice must sit in
   * exactly one group (checked at module load), and the groups set the order.
   */
  groups?: TriageGroup[];
};

/** Where the walk starts. */
export const TRIAGE_ROOT = "root";

const nodes: Record<string, TriageNode> = {
  root: {
    id: "root",
    question: "Where are you with this decision?",
    choices: [
      {
        id: "making",
        label: "I have to make the call.",
        detail: "It's in front of me and I have to choose.",
        next: "making",
      },
      {
        id: "after",
        label: "I've made the call — now I have to act on it, or keep it from quietly going wrong.",
        next: "after",
      },
      {
        id: "past",
        label: "It already happened. I want to learn from it.",
        next: "learn",
      },
      {
        id: "sharpen",
        label: "No decision right now — I just want to get sharper.",
        detail: "There's nothing in front of me; I want to train the judgement underneath.",
        rec: {
          toolId: "practice",
          because:
            "No decision in front of you is the right time to train the three numbers under every one — how sure to be, how to reach a number at all, and how much a new fact should move you — drilled against feedback and shown beside your real record from the journal.",
        },
      },
    ],
  },

  making: {
    id: "making",
    question: "What's making it hard?",
    hint: "Most hard calls are hard for one of these reasons. Skim the headings, then pick the one line that fits best — you can back up and try another.",
    groups: [
      {
        id: "options",
        label: "It's the options themselves",
        short: "The options",
        choiceIds: ["whether-or-not", "two-odds", "even", "several", "keep-looking", "time-money", "repair", "sell", "remortgage", "carfinance", "studentloan", "statepension", "pension", "monthly", "debts", "subscriptions", "trial"],
      },
      {
        id: "stakes",
        label: "It's what could go wrong — or whether it's as big as it feels",
        short: "The stakes",
        choiceIds: ["downside-scary", "insure-it", "big-undo", "later-bill", "promise", "reversible"],
      },
      {
        id: "head",
        label: "It's my own read I can't trust",
        short: "My own read",
        choiceIds: ["hot", "advise-self", "leaning-unsure", "already-sure"],
      },
      {
        id: "loop",
        label: "I keep going round in circles",
        short: "Going in circles",
        choiceIds: ["need-more", "sunk", "recurring"],
      },
      {
        id: "people",
        label: "It's other people",
        short: "Other people",
        choiceIds: ["being-sold", "negotiate", "far-off-ask", "disagree", "group-number", "split-rooms", "chores", "bills", "lend", "scam", "fraud", "refund", "broadband", "insurance", "flight", "train", "pothole", "holiday", "deposit", "parking", "speeding", "catchup", "energy", "budget", "collector", "claim", "counciltax", "mortgage", "taxreturn", "bailiff", "challenge", "overpaid", "records", "unclaimed", "repairs", "rent", "notice", "homeless", "servicecharge", "planning", "redundancy", "leaving", "taxcode", "workcosts", "uc", "unlocks", "sick", "flexible", "dismissed", "bereavement", "will", "baby", "childcare", "admission", "ehcp", "exclusion", "transport", "dla", "maintenance", "carers", "care", "lpa", "carehome", "pensioncredit", "attendance", "pip", "badge", "wca", "waiting", "healthcosts"],
      },
    ],
    choices: [
      {
        id: "reversible",
        label: "Honestly, I might be over-thinking it.",
        detail: "I've been agonizing — but I could probably undo this if it went wrong.",
        rec: {
          toolId: "doors",
          because:
            "Before you spend another week on it, sort the call by how reversible it really is. Slow, careful deliberation is for the doors that don't swing back; a choice you can walk back deserves the speed you've been denying it.",
          then: {
            toolId: "premortem",
            note: "If it turns out to be a one-way door after all, stress-test it with a pre-mortem before you commit.",
          },
        },
      },
      {
        id: "recurring",
        label: "It's not one decision — it's the same call I keep facing.",
        detail: "The after-hours message, the impulse buy, the \"quick\" favour. I re-decide it every time, usually while tired or tempted, and usually the way I later regret.",
        rec: {
          toolId: "rule",
          because:
            "A decision you face over and over isn't solved by deciding it better each time — it's solved by deciding it once, as a standing rule, so the fight simply doesn't get held under pressure. Check it actually recurs, force the call into a bright line you can tell you've broken, and name the rare exceptions that should genuinely override it — binding against your predictable weakness, not against the news that you were wrong.",
          then: {
            toolId: "tripwire",
            note: "A rule is a standing decision, not a life sentence — arm its review as a tripwire so it comes back on its date to be re-endorsed, not obeyed on autopilot.",
          },
        },
      },
      {
        id: "downside-scary",
        label: "The upside is real — but there's a downside I keep waving off.",
        detail: "\"It probably won't happen.\" Maybe not — but if it did, I'm not sure I'd recover from it.",
        rec: {
          toolId: "ruin",
          because:
            "Before you weigh the odds or the upside, run the survival check they both assume: name the worst realistic outcome and ask whether you'd come back from it. If you'd recover, this is an ordinary risk call — go weigh it. If you wouldn't, no odds and no upside justify it, because there's no \"on average\" for someone who's out of the game — so don't refuse the goal, refuse the un-survivable version of it and cap the downside below ruin.",
          then: {
            toolId: "widen",
            note: "If the worst case is one you couldn't take, widen the frame to find the version of the same ambition whose downside you'd survive.",
          },
        },
      },
      {
        id: "hot",
        label: "I'm deciding while hot.",
        detail: "Angry, panicked, infatuated, or rushed by a clock.",
        rec: {
          toolId: "cool",
          because:
            "The first question isn't which way to go — it's whether to decide this now at all. Settle decide-now-or-later while you're hot, then borrow one of two research-backed ways to manufacture the distance to see it straight.",
        },
      },
      {
        id: "advise-self",
        label: "I could tell a friend exactly what to do — but I can't see my own version straight.",
        detail: "Not hot, just fogged: identical dilemma, obvious to me for anyone else, a blank for me.",
        rec: {
          toolId: "advise",
          because:
            "That's Solomon's paradox — you reason more wisely about a friend's dilemma than your own, and it needs no heat. Put your call in a friend's name, say what you'd tell them, then face the half the reframe skips: would you take that advice? If not, the decision was never unclear — the obstacle was, and naming it is the work.",
          then: {
            toolId: "regret",
            note: "If the pull is really about how a feeling will age rather than advice you won't take, play it forward to your older self across the three horizons.",
          },
        },
      },
      {
        id: "whether-or-not",
        label: "It's a yes-or-no — whether or not to do this one thing.",
        detail: "Take the job or not, make the move or not. One option, weighed against nothing.",
        rec: {
          toolId: "widen",
          because:
            "A “whether or not” is the most common decision trap: it feels like a choice, but it’s one option and its shadow, and it quietly throws away every alternative nobody named. Force the frame open before you weigh a single thing — the vanishing-options test surfaces the real choices you already have.",
          then: {
            toolId: "compare",
            note: "Once you’ve got a real slate, score them past the halo — or if it narrows to two, take those to the flip point.",
          },
        },
      },
      {
        id: "two-odds",
        label: "Two options, and I keep re-arguing the odds.",
        detail: "Is it 60% or 70%? I can't pin the number down.",
        rec: {
          toolId: "weigh",
          because:
            "You don't need the exact probability — you need to know which side of the line you're on. The flip point finds the probability where the decision tips, so all that's left is a higher-or-lower call you can actually make.",
          then: {
            toolId: "tripwire",
            note: "Once you've picked a side, set the signal that would tell you you were wrong.",
          },
        },
      },
      {
        id: "even",
        label: "Two good options, and however I weigh them it comes out even.",
        detail: "Each gives me something the other can't. I've made the list more than once, and I keep thinking one more pass will settle it.",
        rec: {
          toolId: "par",
          because:
            "First find out what kind of even this is. If a small gain to either option would settle it, they're simply equal: flip a coin and stop. If a fact you could find out would settle it, go and find it out. But if nothing small tips it, the two are on a par: good in different ways that no scale ranks. Then there's no hidden answer for more weighing to find, and you settle it by committing to the one you'll stand behind.",
          then: {
            toolId: "act",
            note: "Once you've committed, make the first move this week — a commitment that lives only in your head drifts back to whatever happens by default.",
          },
        },
      },
      {
        id: "time-money",
        label: "One option costs more money, the other more time, and I can't tell if it's worth it.",
        detail: "Delivery or the shop, the direct flight or the cheap one, the closer flat or the cheaper one.",
        rec: {
          toolId: "worth",
          because:
            "Time and money only compare once they're in the same unit. Work out what the trade costs or pays per hour, and set it against what an hour like that is worth to you. Then check the percentage isn't doing the deciding: the same saving looks big on a cheap thing and small on a dear one.",
          then: {
            toolId: "rule",
            note: "If it's a trade you face every week, make your answer a standing rule, so the next one doesn't need the sum.",
          },
        },
      },
      {
        id: "repair",
        label: "Something's broken: pay for the repair, or buy a new one?",
        detail: "The washing machine, the laptop, the car with a big garage quote, the boiler.",
        rec: {
          toolId: "fix",
          because:
            "Divide the quote by what a new one costs per year of use. That's how long the repair has to keep it going to win, and it's a question you can actually answer, or ask the repairer. What you've already spent on it doesn't count either way.",
          then: {
            toolId: "rule",
            note: "Something else will break. Make the division your standing rule, so the next quote is a lookup.",
          },
        },
      },
      {
        id: "sell",
        label: "Something I own sits unused: sell it, keep it, or let it go?",
        detail: "The bike in the hall, the camera in a drawer, the pram, last year's phone.",
        rec: {
          toolId: "sell",
          because:
            "Owning a thing makes it look worth more, and what you paid keeps setting the price in your head. Ask the buyer's question instead: would you buy it today for what similar ones actually sold for? If not, it goes, priced from sold listings, with your lowest offer decided before the first one arrives. If you're not sure, box it with a date.",
          then: {
            toolId: "rule",
            note: "There's always another thing in the cupboard. Make the buyer's question your standing rule.",
          },
        },
      },
      {
        id: "remortgage",
        label: "The fixed rate on my mortgage is ending, or has ended.",
        detail: "A letter or app banner about the deal ending, an offer from the lender, a broker's quote, or a payment that's just jumped.",
        rec: {
          toolId: "remortgage",
          because:
            "If nothing is booked, the loan moves to the lender's reversion rate the day after the fix ends, often two or three points above any deal. Your own lender will book a new deal up to six months ahead; another lender needs about three. It prices a month on the reversion rate, compares the offers with the fees counted, and dates the bookings.",
          then: {
            toolId: "bills",
            note: "If the payment's going up and you share it, rework who pays what before the first new bill.",
          },
        },
      },
      {
        id: "carfinance",
        label: "I want out of my car finance, or I'm falling behind on it.",
        detail: "A PCP or hire purchase, a settlement figure far above what the car is worth, a PCP ending, arrears letters, or the commission news.",
        rec: {
          toolId: "carfinance",
          because:
            "On a PCP or hire purchase, half the total amount payable is the most handing the car back can cost, by law, and once a third is paid the lender needs a court order to take it. The settlement figure is the price of keeping the car, not of leaving. It draws both lines on your agreement, sets the ways out side by side, writes the notice and says where the commission complaints stand.",
          then: {
            toolId: "budget",
            note: "If other bills are behind too, put the priority debts first before choosing.",
          },
        },
      },
      {
        id: "studentloan",
        label: "I could pay off some of my student loan, and I'm not sure I should.",
        detail: "A bonus, a gift or savings, a balance that keeps growing, and advice that points both ways.",
        rec: {
          toolId: "studentloan",
          because:
            "Repayments are a share of pay over a threshold and what's left is written off, so for anyone who won't clear it, overpaying only shrinks the write-off. It runs your loan forward to see which side of the line you're on, and prices an overpayment against letting it run.",
          then: {
            toolId: "debts",
            note: "If you have card or loan debt too, that almost always comes first.",
          },
        },
      },
      {
        id: "statepension",
        label: "My National Insurance record has gaps, and I could pay to fill them.",
        detail: "Years abroad, caring or out of work, a forecast short of the full State Pension, and a deadline in April.",
        rec: {
          toolId: "statepension",
          because:
            "A gap year costs about £957 and adds about £358 a year for life, but only if you'd be short without it. It sorts your gaps into the ones you'll need whatever happens, the ones work might fill, and the ones that add nothing, with the date each closes.",
          then: {
            toolId: "cover",
            note: "The same question underneath: insure what you couldn't pay yourself, and a long life is one of those.",
          },
        },
      },
      {
        id: "pension",
        label: "I'm over 55 and I want to take money out of my pension.",
        detail: "A lump sum for something big, help for the kids, income to live on, or worry about inheritance tax from April 2027.",
        rec: {
          toolId: "pension",
          because:
            "The same sum can cost a few hundred pounds in tax or thousands, depending on whether you take a quarter of each payment tax-free or the whole pot's quarter first, and which side of 5 April the taxable part lands. It prices each way on your income, shows the emergency tax on the day and the form to reclaim it, and what taking it starts.",
          then: {
            toolId: "statepension",
            note: "Before you spend pension money, check your State Pension forecast: a gap year is often the best-value buy there is.",
          },
        },
      },
      {
        id: "monthly",
        label: "There's a price, or a monthly plan for it, and the monthly one looks easier.",
        detail: "'Or £59.99 a month', interest-free over a year, four payments at the checkout, phone or car finance.",
        rec: {
          toolId: "monthly",
          because:
            "The monthly figure is the smallest number on the page and hides the rate. Add up every payment, compare it with the price today, and turn the difference into a yearly rate. Then ask whether you'd buy it at this price without the plan.",
          then: {
            toolId: "cover",
            note: "The same checkout usually offers cover on it next. Decide whether that loss is one to insure or one to carry.",
          },
        },
      },
      {
        id: "budget",
        label: "I can't pay everyone I owe, and I don't know who to pay first.",
        detail: "Rent or council tax behind as well as cards and loans, the minimums add up to more than there is, and the loudest one is getting paid.",
        rec: {
          toolId: "budget",
          because:
            "Pay by consequence, not by who phones most: the debts that can cost you your home, supply, car or liberty come first. What's left goes to everyone else in proportion to what each is owed, which is the split creditors recognise. It writes the income and spending statement they ask for, the offer to each, and the letters.",
          then: {
            toolId: "debts",
            note: "Once you can cover every minimum again, this says where the extra should go.",
          },
        },
      },
      {
        id: "debts",
        label: "I owe on a few cards or loans, and I'm not sure which to pay off first.",
        detail: "Credit cards, a store card, an overdraft, a loan: the minimums on each, and some money left over each month.",
        rec: {
          toolId: "debts",
          because:
            "After the minimums, put the rest on one debt at a time, never spread. The highest rate saves the most; the smallest balance gives the quickest win. On your own numbers the gap between them is usually smaller than paying only the minimums, so see both before you pick.",
          then: {
            toolId: "keep",
            note: "The fastest extra each month is usually a subscription you'd not sign up for today.",
          },
        },
      },
      {
        id: "subscriptions",
        label: "A subscription keeps renewing, and I'm not sure it's still worth it.",
        detail: "The gym, a streaming service, an app, a yearly membership, a box that arrives every fortnight.",
        rec: {
          toolId: "keep",
          because:
            "A renewal is a decision made by default. Count last month's uses, not the ones you plan, and ask the fresh-start question: would you sign up today at this price? If you're not sure and you could rejoin in a minute, cancelling is the cheap experiment.",
          then: {
            toolId: "rule",
            note: "The next free trial is already on its way. Make a once-a-year review your standing rule.",
          },
        },
      },
      {
        id: "trial",
        label: "I'm signing up for a free trial, and I'll cancel if it's not worth it.",
        detail: "A week free, a month free, the first box on the house. It asks for a card number.",
        rec: {
          toolId: "trial",
          because:
            "A free trial is a subscription whose default is already chosen: do nothing and it becomes a payment. The cheap moment to change that is now, at sign-up. If cancelling keeps the free time, cancel today. If not, put the cancel-by date where it'll fire, with the question waiting.",
          then: {
            toolId: "keep",
            note: "The trials you didn't catch are subscriptions now. Go through them with the fresh-start question.",
          },
        },
      },
      {
        id: "several",
        label: "Several options, and one keeps pulling ahead.",
        detail: "A few jobs, apartments, or offers — and one made the best first impression.",
        rec: {
          toolId: "compare",
          because:
            "Score them one factor at a time, so a single strong impression can't halo the whole choice — then set the tally against your gut and make the disagreement the thing you examine.",
          then: {
            toolId: "weigh",
            note: "If two finalists end up too close to call, take both to the flip point.",
          },
        },
      },
      {
        id: "keep-looking",
        label: "There's always another option — I can't tell when to stop looking.",
        detail: "Apartments, jobs, candidates coming one at a time; each is take-it-or-leave-it, and I might be settling early or holding out too long.",
        rec: {
          toolId: "stop",
          because:
            "When options arrive in a sequence and passing is final, there's a proven answer: look at (and pass) the first 37% to learn what good looks like, then take the first that beats them all. It names the two ways people fail — grabbing the first shiny thing, and passing the best one hoping — and tells you which side of the line you're on right now.",
          then: {
            toolId: "act",
            note: "When one clears the bar, commit it before it's gone — turn “this is the one” into the first concrete move.",
          },
        },
      },
      {
        id: "leaning-unsure",
        label: "I keep leaning one way, but can't tell if it's the real call or just how I feel right now.",
        detail: "Not hot exactly — a pull toward comfort, or a new thing's shine, that I can't tell is durable.",
        rec: {
          toolId: "regret",
          because:
            "Play the pull forward to ten minutes, ten months, ten years — a feeling that's loud now often lies about how long it lasts. Read whether it holds or evaporates, then weigh it against the regret you can't feel today: the road not taken.",
          then: {
            toolId: "act",
            note: "If your older self endorses it, turn the call into the first concrete move before the moment passes.",
          },
        },
      },
      {
        id: "insure-it",
        label: "I'm being offered cover against it going wrong, and I can't tell if it's worth it.",
        detail: "An extended warranty, phone cover, a rental car's waiver, a lower excess for a higher premium.",
        rec: {
          toolId: "cover",
          because:
            "Insure the losses you couldn't pay yourself, and carry the ones you could. For a loss you could carry, the cover's price over what it would pay is the chance of a claim it needs to beat — and sellers price above it, while buyers tend to guess the odds high.",
          then: {
            toolId: "rule",
            note: "The offer comes back at every till. Make your answer a standing rule so the next one is a lookup.",
          },
        },
      },
      {
        id: "later-bill",
        label: "It looks good right now, but I suspect the bill comes later.",
        rec: {
          toolId: "trace",
          because:
            "Follow the decision past its first-order effect — and then what, and then what — until you find where the effect you want turns into the one you'll have to live with.",
          then: {
            toolId: "tripwire",
            note: "If the later cost is real, set a tripwire for the turn so it can't sneak up on you.",
          },
        },
      },
      {
        id: "promise",
        label: "I'm about to promise a timeline or a budget.",
        detail: "Every step of the plan looks doable.",
        rec: {
          toolId: "outside",
          because:
            "Seal your own estimate first, then set it against what actually happened to everyone who tried something like this — the surprises the plan's best-case story quietly leaves out.",
          then: {
            toolId: "premortem",
            note: "If the plan still holds, pre-mortem the surprises the class already counts.",
          },
        },
      },
      {
        id: "already-sure",
        label: "I'm fairly sure it's the right call — I just want to pressure-test that before I commit.",
        detail: "I've mostly been collecting reasons it'll work. I haven't really tried to prove myself wrong.",
        rec: {
          toolId: "test",
          because:
            "“Fairly sure” is the exact state that stops you looking — once you're leaning, research quietly turns into building the case for what you already wanted. Name the one assumption the whole call rests on, force out what would prove it false, and check whether you've gone looking for that or only its opposite. Then, where you can, run the cheapest real test instead of trusting the prediction.",
          then: {
            toolId: "decide",
            note: "If it survives, log what you expect and how sure you are — so reality, not memory, grades the call later.",
          },
        },
      },
      {
        id: "being-sold",
        label: "Someone's pushing this — and they stand to gain from my yes.",
        detail: "An adviser, an agent, a salesperson, a boss, a friend with a stake. The advice might be right, but I can't tell how much is the advice and how much is their interest.",
        rec: {
          toolId: "incentives",
          because:
            "Before you weigh advice you were handed, find out whose side the incentive is on. Name what the messenger gains from your yes, then ask the question that sorts it: if the best thing for you were the worst thing for them, would they still be telling you this? If yes, weigh it on the merits. If no, the incentive is doing the talking — so don't just distrust them, get the same recommendation from someone paid differently, or change the structure so their pay tracks your outcome.",
          then: {
            toolId: "widen",
            note: "Then widen the frame to the options an incentivized messenger never mentions — the ones they don't get paid for.",
          },
        },
      },
      {
        id: "negotiate",
        label: "I'm about to negotiate a number — and I don't know where my line is.",
        detail: "A job offer, a raise, a car, a house, a rate for my work. I know roughly what I hope for and roughly what's too low.",
        rec: {
          toolId: "walkaway",
          because:
            "Set the line before you're in the room, because in the room it gets set by their first number and by how much you want the conversation over. Your walk-away comes from what you'll actually do if this falls through, adjusted for what this deal offers beyond the number. Then set a target you can justify out loud, and decide who names the first number.",
          then: {
            toolId: "decide",
            note: "Log the line and the deal you expect, so afterwards you can grade the preparation, not just the price.",
          },
        },
      },
      {
        id: "far-off-ask",
        label: "Someone's asked me to do something weeks or months away, and yes is easy to say now.",
        detail: "A talk, a committee, a favour, a trip. That week looks empty from here.",
        rec: {
          toolId: "later",
          because:
            "Future weeks always look emptier than they turn out to be, so a far-off yes is paid for with time you won't have. Count the real hours, prep and travel included, then picture it landing next week, out of the week you actually have. Whatever you'd say then is your answer now.",
          then: {
            toolId: "rule",
            note: "If you get this kind of ask often, decide it once as a rule, so the next one doesn't need a sitting.",
          },
        },
      },
      {
        id: "disagree",
        label: "It's not mine alone — someone I have to decide this with sees it differently.",
        detail: "A partner, a cofounder, family. We've argued it in circles and we're no closer.",
        rec: {
          toolId: "crux",
          because:
            "You're probably not having one argument — you're having up to three at once: a disagreement about what's true, a disagreement about what you each want, and a disagreement about how much risk is okay. Each has a different resolution — evidence for a fact, a fair procedure for a values split, a survival check for a risk gap — so arguing them as one is why it goes in circles. Separate the strands, then find the crux: the one thing that, if it went the other way, would change a mind.",
          then: {
            toolId: "compare",
            note: "If it comes down to a values split, make the weights explicit — you'll usually find you agree on every factor but one.",
          },
        },
      },
      {
        id: "group-number",
        label: "We have to agree on a number together — and whoever speaks first will set it.",
        detail: "A deadline, a budget, a price to offer, the odds it works. In the meeting, the first number said becomes everyone's.",
        rec: {
          toolId: "round",
          because:
            "Don't talk first. Have everyone commit a number privately, reveal them all at once, and read the spread. Close together means you already agree, so take the middle and stop. Far apart means you're picturing different things. The two ends explain what they were counting, then everyone answers again privately, and the group's number is the middle of that second round.",
          then: {
            toolId: "outside",
            note: "If the number is a timeline or a budget, check the group's middle against what happened to projects like it — a room shares its optimism.",
          },
        },
      },
      {
        id: "split-rooms",
        label: "We're sharing a place and have to split the rent — but the rooms aren't equal.",
        detail: "One has its own bathroom, one is the box room. Who takes which, and who pays what?",
        rec: {
          toolId: "split",
          because:
            "An equal split is only fair if you all want different rooms. Have each person privately price every room so they wouldn't mind which they got, with their prices adding up to the rent. Then give the rooms to whoever values them most as a set, and set the rents so nobody would rather have someone else's room at its price.",
          then: {
            toolId: "crux",
            note: "If someone won't accept the split, it's usually one room and one disagreement — a fact about it or what matters more. Find which, settle it, and price again.",
          },
        },
      },
      {
        id: "chores",
        label: "We share a home, and the chores have quietly landed on one of us.",
        detail: "Nobody divided them; they settled. Each of us thinks we do more than our share.",
        rec: {
          toolId: "chores",
          because:
            "Everyone overcounts their own share of joint work, because your own effort comes to mind more easily than anyone else's. So start with one list instead of two memories, and put the remembering on it too: the meal planning, the bills, noticing what's run out. Then have each person say how much they mind each chore. You won't mind the same ones, and that's the opening: give each chore to whoever minds it least, and each of you can do less than half as you count it.",
          then: {
            toolId: "crux",
            note: "If one chore stays stuck, it's usually one disagreement: about how long it takes, or how well it has to be done. Find which.",
          },
        },
      },
      {
        id: "bills",
        label: "We share the bills, but one of us earns a lot more.",
        detail: "We split everything in half when we moved in. Now it doesn't feel right, and neither of us has said so.",
        rec: {
          toolId: "bills",
          because:
            "Half each, in proportion to pay, and pooling it all are each fair, by a different principle: equal in, the same share of what you earn, or the same left over. So the row is rarely about the numbers. Put the three side by side in money first, so you can see what the choice is actually worth, then choose the principle that fits the two of you, together.",
          then: {
            toolId: "chores",
            note: "If one of you earns less partly because they do more at home, the bills are only half the picture. Split the housework on purpose too.",
          },
        },
      },
      {
        id: "lend",
        label: "Someone close has asked to borrow money, or to co-sign a loan.",
        detail: "A brother short for the car repair, a friend short on rent until payday, a cousin who needs a guarantor.",
        rec: {
          toolId: "lend",
          because:
            "A loan between friends puts a score inside a relationship that usually doesn't keep one, and a large share of these loans never come back. So start from the most you could give and never think about again. Up to that, give it and say it's a gift. Beyond it, lend only what you could wait for, written down with dates, or say no and help another way. Co-signing is promising to pay all of it.",
          then: {
            toolId: "rule",
            note: "Asks like this come again. Decide your line once, cold, so the next one isn't decided on the doorstep.",
          },
        },
      },
      {
        id: "scam",
        label: "A message or call wants money, a code or my details now, and I'm not sure it's real.",
        detail: "A parcel fee, my bank's fraud team, a new number saying it's family, a refund I wasn't expecting.",
        rec: {
          toolId: "scam",
          because:
            "Don't judge it by how it looks: logos, caller ID and knowing your name all cost a scammer nothing. Judge what it asks. A code, gift cards, crypto, cash at the door, a \"safe account\" or a secret settle it on their own. Anything else that came to you and wants something gets checked one way: contact them yourself, on details you found yourself.",
          then: {
            toolId: "rule",
            note: "There'll be another one. Decide your line once, so you never have to judge one on the spot.",
          },
        },
      },
      {
        id: "fraud",
        label: "I've lost money to a scam, or money left my account that I didn't send, and the bank won't pay it back.",
        detail: "A transfer for something that never came, a \"safe account\", a code I read out, payments I never made. The bank says no, or \"civil dispute\", or hasn't answered.",
        rec: {
          toolId: "fraud",
          because:
            "Who pressed the button decides the rules. If someone else made the payment, the bank must refund it by the next working day unless it proves gross negligence. If you were tricked into a UK bank transfer after 7 October 2024, it must reimburse you within five working days, up to £85,000, less £100 at most, unless it shows gross negligence or a genuine civil dispute. It gives you the dates and writes the reply.",
          then: {
            toolId: "records",
            note: "Ask for the recordings of your calls with the bank: what its warnings actually said decides a lot.",
          },
        },
      },
      {
        id: "holiday",
        label: "My package holiday has been changed, cancelled or wasn't as booked, or I need to cancel it.",
        detail: "A different hotel, a surcharge, a voucher instead of a refund, a cancellation fee, a room that wasn't as described.",
        rec: {
          toolId: "holiday",
          because:
            "On a package, the company you booked with answers for all of it. Before you go, a significant change or a surcharge over 8% lets you cancel for a full refund, and their cancellation means your money back within 14 days, not a voucher. If it went wrong while you were there, you're owed a price reduction and compensation.",
          then: {
            toolId: "flight",
            note: "A flight cancelled or delayed? The airline may owe fixed compensation on top.",
          },
        },
      },
      {
        id: "broadband",
        label: "My phone or broadband is going up, slow or broken, and I think I'm stuck in the contract.",
        detail: "A price rise letter, speeds below what they promised, a fault or a missed engineer, an exit fee I don't agree with.",
        rec: {
          toolId: "broadband",
          because:
            "A contract has doors in it. A price rise your contract didn't set out lets you leave free within a month of the notice. Broadband below the minimum guaranteed speed has to be fixed within 30 days of your report, or you can leave free. And most providers owe you money when the line goes down or the engineer doesn't come: £10.34 a day, £32.31 a visit.",
          then: {
            toolId: "unlocks",
            note: "On Universal Credit or other benefits? A social tariff can cut the bill more than switching.",
          },
        },
      },
      {
        id: "refund",
        label: "Something I paid for broke, never came or was done badly, and they're fobbing me off.",
        detail: "It's the manufacturer's problem, it's the courier's, it's out of warranty, or no reply at all.",
        rec: {
          toolId: "refund",
          because:
            "Ask once, in writing, for one remedy the law gives you, by a date, and decide before you send it what you'll do if they say no. A lost parcel is the seller's problem. A fault in the first six months is presumed to have been there all along. And if it cost £100 or more on a credit card, the card company is as liable as the seller.",
          then: {
            toolId: "rule",
            note: "Put anything over £100 on a credit card, and decide the next step before the first message. Decide that once.",
          },
        },
      },
      {
        id: "insurance",
        label: "My insurance claim was turned down, cut, or the policy was cancelled.",
        detail: "They say I didn't tell them something, it's wear and tear, it wasn't a storm, I told them too late, or it's just taking months.",
        rec: {
          toolId: "insurance",
          because:
            "An insurer's no is a reason, and each reason has its own test, most of them for the insurer to meet. An honest mistake on the application means a proportionate payment by law, not nothing. It names the test, works out the payment, dates the 8 weeks and the ombudsman's 6 months, and writes the complaint.",
          then: {
            toolId: "cover",
            note: "At the next renewal: insure the losses you couldn't absorb, and answer every question as if it'll be checked after a claim.",
          },
        },
      },
      {
        id: "flight",
        label: "My flight was hours late, cancelled or overbooked, and the airline says it's not their fault.",
        detail: "Extraordinary circumstances, a technical issue, or no reply. A claims company wants a share.",
        rec: {
          toolId: "flight",
          because:
            "The amount is fixed by distance, not negotiated: £220 to £520 a passenger once you're three hours late at the door. A technical fault or their own crew isn't extraordinary. Claim it yourself, in writing, and if they say no, the ADR scheme or the CAA is free after eight weeks.",
          then: {
            toolId: "rule",
            note: "Three hours late, claim it that week, money not vouchers. Decide that once.",
          },
        },
      },
      {
        id: "train",
        label: "My train was late or cancelled, or the company won't pay my Delay Repay claim.",
        detail: "Fifteen minutes late again on a season ticket, a cancelled train you didn't take, a claim refused because \"it wasn't our fault\".",
        rec: {
          toolId: "train",
          because:
            "Delay Repay pays whatever caused the delay, from 15 minutes at most companies, but only if the claim reaches them within 28 days. It prices each delay to the penny, singles, returns and seasons, dates each deadline, writes the refund if you didn't travel, and the complaint and the Rail Ombudsman summary if they say no.",
          then: {
            toolId: "rule",
            note: "Fifteen minutes late, claim it before you leave the platform. Decide that once.",
          },
        },
      },
      {
        id: "pothole",
        label: "A pothole damaged my car or bike, or the council refused my claim.",
        detail: "A burst tyre, a cracked wheel, a fall from a bike. Or a letter saying they inspect the road and didn't know about the hole.",
        rec: {
          toolId: "pothole",
          because:
            "Most pothole claims are refused on one ground: the council says it inspects the road and didn't know. That defence is in its own records. It says who to claim from and what to photograph before the hole is filled, writes the claim and the records request to send together, and checks what comes back against the council's own policy.",
          then: {
            toolId: "insurance",
            note: "If you claim on your own policy instead and it goes wrong, see what the insurer has to prove.",
          },
        },
      },
      {
        id: "deposit",
        label: "I've moved out, and the landlord wants most of my deposit.",
        detail: "A new carpet, a full repaint, a professional clean. Or no reply at all.",
        rec: {
          toolId: "deposit",
          because:
            "The deposit is your money, and the landlord has to justify every deduction with evidence. Fair wear and tear isn't chargeable, and a replacement is charged only for the life the old one had left. Price each line, ask for one number in writing, and if there's no agreement, the scheme's dispute service is free; it closes about three months after you move out.",
          then: {
            toolId: "rule",
            note: "Photos on the way in and out, the scheme checked in month one. Decide that once.",
          },
        },
      },
      {
        id: "parking",
        label: "I've got a parking ticket, and I'm about to pay it, or ignore it.",
        detail: "On the windscreen, or a camera letter in the post. A council or a private car park.",
        rec: {
          toolId: "parking",
          because:
            "Ask one thing first: what does appealing cost if you lose? Often nothing, because the discount is held while they decide, or has already gone. Sometimes it's the discount, and then it's worth it only when your chance beats the break-even. Ignoring it costs most: a council ticket goes up by half, a private one ends in a court claim.",
          then: {
            toolId: "rule",
            note: "A photo of the sign on the way in, the receipt kept for a month. Decide that once.",
          },
        },
      },
      {
        id: "speeding",
        label: "A speeding letter has come, and it's on the side.",
        detail: "A camera flashed, or a notice with a form asking who was driving. A shared car, or a speed you don't think was much.",
        rec: {
          toolId: "speeding",
          because:
            "The speed is usually a course or 3 points. The form that came with it is a separate duty: not naming the driver within 28 days is 6 points and up to £1,000 on its own. It prices every answer side by side, checks the 14 days, counts your points against 6 and 12, dates the form, and writes the letter if you can't say who was driving.",
          then: {
            toolId: "scam",
            note: "A text about the fine with a link isn't from the police. Check it before you pay.",
          },
        },
      },
      {
        id: "catchup",
        label: "A huge catch-up energy bill has arrived after months of estimates.",
        detail: "The smart meter stopped sending, or nobody read the meter, and now it's a year or two at once.",
        rec: {
          toolId: "catchup",
          because:
            "Check one date before you check the total. Energy used more than 12 months before the bill usually can't be charged at all, unless you blocked the meter being read. Split the bill at that date, dispute the old part, and ask for the rest spread over as long as it took to build up.",
          then: {
            toolId: "budget",
            note: "If it sits beside other debts, put the plan in with them: priority bills first, then a fair share to the rest.",
          },
        },
      },
      {
        id: "energy",
        label: "I'm behind on gas or electricity, or there's a letter about a prepayment meter.",
        detail: "Or the prepayment meter takes so much of each top-up that we're going without.",
        rec: {
          toolId: "energy",
          because:
            "Suppliers have to take what you can afford into account, so the first written offer usually sets the plan. Some homes (a child under 2, everyone over 75 with no support, a medical need for power, a serious illness) mustn't have a meter forced in at all. It flags which rules cover you, the winter money you may be missing, and writes the letter.",
          then: {
            toolId: "budget",
            note: "If energy sits beside other debts, write the income and spending statement the letter needs, and pay the ones with the worst consequences first.",
          },
        },
      },
      {
        id: "collector",
        label: "A debt collector is chasing a debt from years ago.",
        detail: "A company that bought the debt wants the balance, or a token payment to show goodwill.",
        rec: {
          toolId: "collector",
          because:
            "Before you pay anything, even £1, check one date: when you last paid or admitted it in writing. Six years on (five in Scotland) an ordinary debt can't be taken to court, but a payment before then starts the clock again. And never ignore court papers: the limit is a defence you have to raise.",
          then: {
            toolId: "claim",
            note: "If a court claim form has already arrived, the deadline comes first: answer it by the date, even if the debt is too old.",
          },
        },
      },
      {
        id: "claim",
        label: "A court claim form has arrived, or a county court judgment.",
        detail: "From the County Court Business Centre or the online money claims service: a debt, a bill, a parking charge, with a response pack.",
        rec: {
          toolId: "claim",
          because:
            "More than nine in ten county court judgments are by default: nobody answered. It works out your deadline from the date on the form, sets the four answers side by side with where each leaves your credit file (a judgment paid within a month is removed), and writes the letter, admission wording or starting defence for the one that fits.",
          then: {
            toolId: "budget",
            note: "If you owe it and can't pay at once, work out a fair monthly offer and the income and spending statement the admission form asks for.",
          },
        },
      },
      {
        id: "bereavement",
        label: "Someone close to me has died, and the paperwork is piling up.",
        detail: "The registrar, the bank, the pension, the council: I can't tell what's urgent.",
        rec: {
          toolId: "bereavement",
          because:
            "Most of it can wait, and the tool says which. A few things have a date that costs money if it passes, and they're the quiet ones: Bereavement Support Payment is worth up to £9,800 if claimed within three months, and less each month after. It dates those from the day they died and writes the letters for the rest.",
          then: {
            toolId: "scam",
            note: "Fraudsters read death notices. Check any call, text or letter about their money before you pay or click.",
          },
        },
      },
      {
        id: "baby",
        label: "A baby's on the way, and I don't know what I'll be paid or what to claim.",
        detail: "Maternity or paternity pay, when to tell work, Child Benefit, the grants.",
        rec: {
          toolId: "baby",
          because:
            "The pay is decided about fifteen weeks before the due date, by a week nobody marks: the qualifying week. The tool counts back to it, says whether statutory pay applies and how much, draws your pay through the year, and dates the claims after the birth that are only backdated a few months.",
          then: {
            toolId: "bills",
            note: "When one pay drops to statutory, a half-each split of the bills stops being fair. Rework it before leave starts.",
          },
        },
      },
      {
        id: "childcare",
        label: "The nursery bill is starting, and I don't know what help we get or when to apply.",
        detail: "The 30 hours, Tax-Free Childcare, reconfirming every three months, or one of us is near £100,000.",
        rec: {
          toolId: "childcare",
          because:
            "The help is worth thousands a year and ends by default: the code has to be issued by the day before the term, and the account reconfirmed every three months. It dates both for your child, prices the hours and the top-up, checks each parent against the two income lines, and shows what a pension contribution does near £100,000.",
          then: {
            toolId: "bills",
            note: "With the help counted, rework who pays what for the nursery between you.",
          },
        },
      },
      {
        id: "ehcp",
        label: "My child is struggling at school, and every answer about an EHC plan is no.",
        detail: "Told it needs a diagnosis, or they're making progress, or the school must spend £6,000 first. Or the council refused, went quiet, or sent a vague draft.",
        rec: {
          toolId: "ehcp",
          because:
            "You can ask the council yourself, and the test is only that your child may have special educational needs and may need a plan. It sets the council's legal deadlines against today, answers what you've been told with what the Act says, and writes the request, the chase, the response to a draft or the first steps of an appeal, which families win almost every time.",
          then: {
            toolId: "dla",
            note: "If your child needs far more looking after than others their age, check Disability Living Allowance: it needs no diagnosis either, and it opens Carer's Allowance.",
          },
        },
      },
      {
        id: "admission",
        label: "My child was refused a place at the school we wanted, and I want to appeal.",
        detail: "Offer day named a school two buses away, or a move mid-year and every school nearby says it's full. Or the appeal was heard and lost.",
        rec: {
          toolId: "admission",
          because:
            "The panel isn't asking whether the school is good; it's asking why your child needs this one and not the one offered, and in Reception to Year 2 it can barely weigh reasons at all. It checks for a mistake first, tests each reason, dates the deadline in school days, and writes the statement.",
          then: {
            toolId: "transport",
            note: "If the offered school is past the walking distance, the council may have to pay for the journey there.",
          },
        },
      },
      {
        id: "exclusion",
        label: "The school keeps sending my child home: a suspension, a permanent exclusion, or a call to come and collect them.",
        detail: "Or a part-time timetable that was meant to be temporary, or a suggestion that a move or home education would keep it off the record.",
        rec: {
          toolId: "exclusion",
          because:
            "The law counts suspension days per term, not one incident at a time: over 5 you can make the governors meet, over 15 they must, within 15 school days, and that meeting is the one place a decision can be undone. Being sent home without a letter is an exclusion with none of the protections. It counts your term, dates everything in school days, and writes the letter to the governors.",
          then: {
            toolId: "ehcp",
            note: "If the exclusions come from needs the school isn't meeting, ask the council for an EHC needs assessment yourself.",
          },
        },
      },
      {
        id: "transport",
        label: "The council won't pay for my child's school transport, or what it offers doesn't work.",
        detail: "\"Within walking distance\", \"not the nearest suitable school\", or a mileage allowance so you drive. Or an EHC plan is being drafted and the school isn't settled.",
        rec: {
          toolId: "transport",
          because:
            "There are four legal routes, and one is enough: needs that mean they can't walk it (any distance), over 2 or 3 miles by the walking route, no safe route, or low income. For a child with an EHC plan, section I decides the \"nearest suitable school\" before the transport form does. It checks each route, dates the appeal in working days, and writes the letter.",
          then: {
            toolId: "ehcp",
            note: "If the real argument is about which school section I names, that's the EHC plan, and the SEND Tribunal.",
          },
        },
      },
      {
        id: "dla",
        label: "My child needs far more looking after than other children their age, but we've never claimed anything.",
        detail: "Nappies past the usual age, awake every night, no sense of danger, hour-long meltdowns. No diagnosis yet, or the DLA form is on the table and every answer sounds like \"that's just how they are\".",
        rec: {
          toolId: "dla",
          because:
            "Disability Living Allowance needs no diagnosis and isn't means-tested; the test is how much more care your child needs than an ordinary child of the same age. It reads which rates the needs point to, counts what an award opens (Carer's Allowance or the UC carer element, the disabled child addition, a Blue Badge), drafts each answer as that comparison, and dates the claim from today's call.",
          then: {
            toolId: "carers",
            note: "With the middle or highest care rate, check Carer's Allowance and how much you can earn alongside it.",
          },
        },
      },
      {
        id: "maintenance",
        label: "We've separated, and we can't agree how much child maintenance is fair.",
        detail: "A round number picked in a hard week, a CMS letter we don't understand, or the nights have changed.",
        rec: {
          toolId: "maintenance",
          because:
            "Every private arrangement is struck in the shadow of the CMS formula, because either of you can ask for it. It works out that figure step by step from the paying parent's income, the children and the nights, shows where the nights bands have sharp edges, prices paying between you against the CMS's fees, and writes the agreement.",
          then: {
            toolId: "budget",
            note: "If paying it leaves other bills short, child maintenance is a priority debt. Put everything in order.",
          },
        },
      },
      {
        id: "carers",
        label: "I look after someone, and I work too. I don't know if I can get Carer's Allowance, or if extra hours will lose it.",
        detail: "The £204 a week limit, a pay rise or overtime, or a letter saying I was overpaid.",
        rec: {
          toolId: "carers",
          because:
            "The limit is a cliff: a pound over loses the whole £86.45 for the week. But it's tested after tax, National Insurance, half your pension and some care costs, so your gross pay isn't the number. It counts yours the way the rule does, shows your headroom, and shows when more hours leave you worse off.",
          then: {
            toolId: "statepension",
            note: "Years spent caring can leave gaps in your National Insurance record. Check whether credits filled them.",
          },
        },
      },
      {
        id: "will",
        label: "I haven't made a will, or mine is out of date.",
        detail: "I assume it would all go to my partner, or there isn't enough to bother.",
        rec: {
          toolId: "will",
          because:
            "Without one the law decides: an unmarried partner gets nothing, a spouse takes the first £322,000, children inherit outright at 18, and nobody you chose brings them up. It shows who would get what from your estate in pounds, what passes outside a will anyway, and the notes to take to whoever writes it.",
          then: {
            toolId: "lpa",
            note: "A will covers after you die; a power of attorney covers the years you might not be able to decide. Do both.",
          },
        },
      },
      {
        id: "lpa",
        label: "A parent's memory is going, and nobody has power of attorney.",
        detail: "Or I want to make my own, and I'm not sure where to start or what it costs.",
        rec: {
          toolId: "lpa",
          because:
            "It has to be made while they can still understand it, and a diagnosis alone doesn't mean it's too late. After that line the only route is the Court of Protection: about £841 in the first year, £320 a year after, and 6 to 10 months. It reads where you are, prices both, and writes the opening for the conversation.",
          then: {
            toolId: "carers",
            note: "If you're caring 35 hours a week or more, check Carer's Allowance and its earnings limit.",
          },
        },
      },
      {
        id: "care",
        label: "Someone I look after is struggling at home, and we haven't asked the council, or it said no.",
        detail: "Meals, washing, falls, the stairs; or you're doing it all and can't keep it up. Or they're in hospital and discharge is coming.",
        rec: {
          toolId: "care",
          because:
            "The council must assess anyone who may need care, whatever their money, and the house isn't counted for care at home. The test counts doing something only with help, or with pain, risk or far too slowly, as \"can't\", and it's carer-blind: your help doesn't count against them. It sorts what's hard into the ten areas the law lists, writes the request in those words with a carer's assessment for you, and handles the delay, the \"not eligible\" and the discharge.",
          then: {
            toolId: "attendance",
            note: "Over State Pension age and needing help with personal care? Attendance Allowance isn't means-tested, and the form asks the same questions.",
          },
        },
      },
      {
        id: "carehome",
        label: "A parent may need a care home, and we're worried the house will have to be sold.",
        detail: "They're in hospital and can't go home, or managing less and less, or already in a home and paying.",
        rec: {
          toolId: "carehome",
          because:
            "Ask who should pay before how much. If the needs are health needs the NHS pays the whole fee, with no means test. The house isn't counted while a partner or an older relative lives there, is ignored for the first 12 weeks, and needn't be sold if there's a deferred payment. It reads all three, dates when the money reaches the limit and when to tell the council, and drafts the letters.",
          then: {
            toolId: "lpa",
            note: "Nobody can sign a deferred payment or sell the house for them without a power of attorney. Check it can still be made.",
          },
        },
      },
      {
        id: "pensioncredit",
        label: "I'm, or a parent is, on the State Pension and money's tight, but surely Pension Credit isn't for us.",
        detail: "We own the house, or there's some savings, or a small private pension.",
        rec: {
          toolId: "pensioncredit",
          because:
            "None of those rules you out: the home isn't counted and savings only start to count over £10,000. Any award opens a free TV licence at 75 and the Warm Home Discount, and Attendance Allowance can turn a no into a yes. It estimates the award, counts what it opens, and dates the three-month backdating line.",
          then: {
            toolId: "lpa",
            note: "If you're helping a parent with forms and money, check nobody's left unable to sign for them.",
          },
        },
      },
      {
        id: "attendance",
        label: "A parent needs help with the bath, the stairs or their tablets, but says \"I manage\".",
        detail: "Or I've got the Attendance Allowance form and don't know what to write.",
        rec: {
          toolId: "attendance",
          because:
            "It isn't means-tested and needs no diagnosis: it's £76.70 or £114.60 a week for the help someone needs, even if nobody gives it. Claims are mostly lost on the form, by describing the good days. It reads which rate the needs point to, counts what an award opens, and drafts each answer in the words that count.",
          then: {
            toolId: "pensioncredit",
            note: "If they live alone, the award adds £86.05 a week to the Pension Credit minimum. Check what that does.",
          },
        },
      },
      {
        id: "pip",
        label: "My health stops me doing things on some days and not others, and someone says I should claim PIP.",
        detail: "Or the PIP form, or a PIP review form, is on the table and every answer is \"it depends\".",
        rec: {
          toolId: "pip",
          because:
            "PIP is scored, not diagnosed: 8 points for the standard rate, 12 for the enhanced, in daily living and in mobility. A descriptor counts if it applies on more than half the days, and nobody remembers that count. It scores each activity from what happens on bad days and how often, shows what a fortnight's count could change, and drafts each answer.",
          then: {
            toolId: "challenge",
            note: "Refused, or fewer points than the count supports? Ask for a mandatory reconsideration within a month.",
          },
        },
      },
      {
        id: "badge",
        label: "Walking from the car to the door is hard, or my child isn't safe in a car park, and we want a Blue Badge, or were refused one.",
        detail: "Breath, pain, falls or the time it takes; or no sense of danger, or overwhelming distress on any journey. Or the badge runs out soon.",
        rec: {
          toolId: "badge",
          because:
            "Some people qualify without any test, from a benefit they already get, and in England one PIP score that looks high enough (12 points for planning journeys) doesn't count. For everyone else the test is the journey, reliably, on a typical day: it checks the routes by nation, says what's missing, and writes the journey in the criteria's words, or the reconsideration when a desk check says no.",
          then: {
            toolId: "pip",
            note: "Can't reliably walk 50 metres? That's 8 points for moving around in PIP, which pays and opens the badge on its own.",
          },
        },
      },
      {
        id: "wca",
        label: "I'm on Universal Credit, I've sent a fit note, and the health form (WCA50 or UC50) has come.",
        detail: "Or I was put in the limited capability for work group and nothing changed on the statement.",
        rec: {
          toolId: "wca",
          because:
            "The form hides two tests. 15 points is limited capability for work, which pays nothing extra on a new claim. The health element (£217.26 or £429.80 a month) needs no points: any one of its descriptors is enough. It scores both from bad days and how often, marks the answers that meet the second test on their own, dates the three months from the first fit note, and drafts each answer.",
          then: {
            toolId: "challenge",
            note: "Found fit for work, or put in the wrong group? Ask for a mandatory reconsideration within a month.",
          },
        },
      },
      {
        id: "waiting",
        label: "I'm on an NHS waiting list, or about to be referred, and the wait is months.",
        detail: "Or a text asks if I still need my appointment, or my operation was cancelled on the day.",
        rec: {
          toolId: "waiting",
          because:
            "In England you can choose the hospital for a first appointment, and waits for the same specialty differ by months. After 18 weeks you can ask the ICB to offer somewhere faster. Neither happens unless you ask. It dates your 18 weeks, says which right fits, and writes the letter.",
          then: {
            toolId: "sick",
            note: "Off work while you wait? Sick pay, fit notes, and what your employer can do.",
          },
        },
      },
      {
        id: "healthcosts",
        label: "I've had a penalty letter for a prescription or dental treatment, or I'm not sure if I should be paying.",
        detail: "Or I'm on Universal Credit and don't know if the free prescription box is true this month, or I can't find an NHS dentist.",
        rec: {
          toolId: "healthcosts",
          because:
            "The box on the back of the prescription form is a declaration, checked months later; on Universal Credit it depends on last month's earnings. It reads what you pay, whether a prepayment certificate pays, and whether to challenge or pay a penalty, by when, with the letter.",
          then: {
            toolId: "unlocks",
            note: "On Universal Credit? What else it unlocks, and what you have to ask for.",
          },
        },
      },
      {
        id: "counciltax",
        label: "I'm behind on council tax: a reminder, a final notice or a summons.",
        detail: "Or I want to check the bill counts the right people in the house.",
        rec: {
          toolId: "counciltax",
          because:
            "One missed instalment, left seven days past the reminder, can make the rest of the year due at once, and then come court costs and bailiffs. It dates the step that keeps your instalments, shows what the next one adds, checks the bill for a discount you're missing, and writes the letter.",
          then: {
            toolId: "budget",
            note: "If there are other debts too, council tax comes first; this shares what's left fairly between the rest and writes the statement.",
          },
        },
      },
      {
        id: "mortgage",
        label: "I'm behind on the mortgage, or about to be.",
        detail: "The payment jumped when the fix ended, or the income dropped. A letter wants the arrears cleared in a year, or mentions court.",
        rec: {
          toolId: "mortgage",
          because:
            "The lender has to consider ways to make the payment fit and justify what it offers, and in England and Wales a court starts from the whole remaining term as the time you can take to catch up, not the year the letter asks for. It says what the lender can do at your stage, prices each option against what you can pay, and writes the offer.",
          then: {
            toolId: "budget",
            note: "Write the income and spending statement the lender will ask for: the mortgage comes before cards and loans.",
          },
        },
      },
      {
        id: "taxreturn",
        label: "My tax return is due or late, and I can't pay the bill.",
        detail: "Self Assessment: the 31 January deadline, a penalty letter, or a first bill bigger than expected.",
        rec: {
          toolId: "taxreturn",
          because:
            "The return and the money run on separate clocks, and waiting to file until you can pay lets both run at once. It prices each step of both, shows filing on time with a payment plan against waiting, explains the first-year January bill, and writes the appeal or the plan request.",
          then: {
            toolId: "budget",
            note: "Tax owed to HMRC is a priority debt. If there are others, put them in order and share what's left fairly.",
          },
        },
      },
      {
        id: "bailiff",
        label: "A bailiff's letter has come, or a bailiff has been to the door.",
        detail: "A notice of enforcement for council tax, a parking charge, a fine or a judgment, or a collector threatening a visit.",
        rec: {
          toolId: "bailiff",
          because:
            "Each stage of enforcement adds a fixed fee, so the cheapest day to deal with it is today. It dates the first day a bailiff can call, says what they can and can't do, checks the fees, and writes the offer to send before the knock. A debt collector with no court order can't send bailiffs at all.",
          then: {
            toolId: "budget",
            note: "If there are other debts too, council tax and fines come first; this shares what's left fairly between the rest.",
          },
        },
      },
      {
        id: "challenge",
        label: "A benefit decision went against me: PIP, Universal Credit, ESA.",
        detail: "Too few points, a sanction, an overpayment, a claim turned down or cut at review.",
        rec: {
          toolId: "challenge",
          because:
            "The decision is a first draft: you can ask the DWP to look again, then appeal to an independent tribunal, where about two in three PIP appeals go the claimant's way. Each step has a one-month deadline. It dates yours, shows how far your PIP points are from the line and what that's worth a week, and writes the letter.",
          then: {
            toolId: "budget",
            note: "If money is short while you wait, put the bills side by side and see which come first.",
          },
        },
      },
      {
        id: "overpaid",
        label: "A letter says I was overpaid benefit, and they want it back.",
        detail: "Universal Credit, Pension Credit, PIP, Carer's Allowance or Housing Benefit. Maybe I told them about the change, or it was their mistake.",
        rec: {
          toolId: "overpaid",
          because:
            "The letter is three decisions: whether you were overpaid and by how much, whether they can take it back, and how fast. For most benefits other than Universal Credit, an overpayment caused by their mistake can't be recovered at all, and the rate is always negotiable. It says which questions are open for your benefit, dates the month to challenge, and writes the letters.",
          then: {
            toolId: "budget",
            note: "If the deductions leave you short, put the bills side by side and see which come first.",
          },
        },
      },
      {
        id: "repairs",
        label: "Something in my rented home needs fixing, and the landlord hasn't.",
        detail: "Damp, mould, the heating, a leak, a door that won't lock. I've mentioned it, and nothing's happened.",
        rec: {
          toolId: "repairs",
          because:
            "A landlord's duty to repair starts when they know, and everything after (the council, a complaint, compensation) counts from a report you can show. It puts how long you've lived with it beside how long they've known in writing, gives them a fair date (Awaab's Law's deadlines if you rent from a council or housing association), dates the next step and writes each letter. Keep paying the rent while you do.",
          then: {
            toolId: "notice",
            note: "If a notice to leave arrives after you've complained, check it before you pack.",
          },
        },
      },
      {
        id: "rent",
        label: "The landlord says the rent's going up.",
        detail: "A notice, a letter or a text about a new rent from a date in a month or two, and I'm about to just pay it.",
        rec: {
          toolId: "rent",
          because:
            "Since 1 May 2026 in England, an increase has to come on the official form, with two months' notice, once a year, and a tribunal asked before the start date can't set the rent higher than the landlord did. It checks the notice, puts the new rent against similar homes rather than last year's rent, dates the last day to apply and writes the letter.",
          then: {
            toolId: "walkaway",
            note: "If you'd rather negotiate, set your line first: what moving would really cost you decides the most you'd agree to.",
          },
        },
      },
      {
        id: "notice",
        label: "The landlord has served a notice to leave.",
        detail: "A notice, a letter or a text with a date to be out by, and I don't know if I have to go then.",
        rec: {
          toolId: "notice",
          because:
            "The date on a notice is the earliest a landlord can ask a court, not the day you have to leave, and since 1 May 2026 in England a notice has to be on Form 3A with a legal ground and the right notice. It checks the notice, lays out the earliest each step could come, works out the arrears figure that matters, and writes the letters to the landlord and the council.",
          then: {
            toolId: "debts",
            note: "If rent arrears are part of it, see what to pay first: rent is a priority debt.",
          },
        },
      },
      {
        id: "homeless",
        label: "I'm losing my home, or have lost it, and the council isn't helping.",
        detail: "A notice, an eviction date, family saying go, nowhere safe tonight. Or the council sent me away, said no in a letter, or offered somewhere that won't work.",
        rec: {
          toolId: "homeless",
          because:
            "Once the council has reason to believe you may be homeless, or may be within 56 days, it has to take an application, and every decision after that comes in writing and can be reviewed. What you're told at the desk isn't one. It lists what the council owes you at your stage, dates the 56 days and the 21-day review deadline, and writes the application, the review request or the reply to an offer.",
          then: {
            toolId: "notice",
            note: "If it's a notice from a private landlord, check whether it's valid and when the landlord could really go to court.",
          },
        },
      },
      {
        id: "records",
        label: "They keep quoting a file about me I've never seen.",
        detail: "An insurer, employer, the DWP, a lender, the council or a school: a call recording, an assessor's report, notes, emails or witness statements.",
        rec: {
          toolId: "records",
          because:
            "A subject access request gets you a copy of what they hold about you: free, no reason needed, within one calendar month of the day they get it. It says what to ask for from whoever holds it, works out the deadline (including ID checks, pauses and extensions), warns you if another deadline comes first, and writes the request, the chaser and the complaint.",
          then: {
            toolId: "challenge",
            note: "If it's a benefit decision, the one-month reconsideration deadline doesn't wait for the file.",
          },
        },
      },
      {
        id: "unclaimed",
        label: "I might have money somewhere I've lost track of, or someone who died might.",
        detail: "A Child Trust Fund, a pension from an old job, an old bank account or Premium Bonds, credit on an old energy account.",
        rec: {
          toolId: "unclaimed",
          because:
            "Lost money is filed under the details that were true at the time: the old address, the old name, the old employer. It collects those once, lists the free searches likeliest first (a Child Trust Fund if you were born from September 2002 to January 2011, a pension for each job after auto-enrolment), says what each needs, writes the letters and dates the chase.",
          then: {
            toolId: "pension",
            note: "Found a pension and thinking of taking money from it? Work out the tax first.",
          },
        },
      },
      {
        id: "servicecharge",
        label: "The service charge on my flat is far more than I expected.",
        detail: "A leasehold flat or house: a share of major works I wasn't told about, a year-end balancing charge, fees added, or a letter threatening the lease.",
        rec: {
          toolId: "servicecharge",
          because:
            "Some faults delay a service charge (no landlord's name and address, no summary of your rights), one caps it (works over £250 a flat without consultation) and one deletes it (costs spent more than 18 months before they were demanded). It runs those checks first, dates the 18-month cut-off from your demand, splits the bill into what to pay now and what's in question, and writes the letters. Paying the clear part doesn't stop you challenging the rest.",
          then: {
            toolId: "budget",
            note: "If the bill lands on top of other arrears, see which come first.",
          },
        },
      },
      {
        id: "planning",
        label: "A neighbour has applied for planning permission, or is building something.",
        detail: "A council letter or a notice on a lamp post about an extension, a house in a garden or a change of use; or it's already granted, or being built with no permission.",
        rec: {
          toolId: "planning",
          because:
            "The decision is an officer's report that answers each objection, and only planning harm counts: privacy, light, a wall that looms, noise, parking, the look of the street. It sorts your worries into what counts and what doesn't (and where the rest goes instead), dates the 21 days, and writes the letter in the officer's terms, ending with the conditions you'd accept. It also covers a grant, an appeal and building without permission.",
          then: {
            toolId: "crux",
            note: "Want to talk to them before it turns into letters? Find where you actually disagree.",
          },
        },
      },
      {
        id: "redundancy",
        label: "I'm being made redundant and there's a figure on the table.",
        detail: "A redundancy letter, a payment, maybe a settlement agreement to sign, and no idea whether the number is right.",
        rec: {
          toolId: "redundancy",
          because:
            "Three lines are owed by law whether or not you sign anything: statutory redundancy pay (with two years' service), notice and untaken holiday. It works them out on the 2026 rates, splits the offer into owed-anyway and on top, dates the Acas deadline and writes the email asking for the breakdown.",
          then: {
            toolId: "walkaway",
            note: "If there's a package to negotiate, set your line first: what you'd get by not signing is your alternative.",
          },
        },
      },
      {
        id: "leaving",
        label: "I've left a job and I'm not sure the last pay is right.",
        detail: "Resigned or let go, and the final payslip has a holiday line, maybe a deduction, and numbers you can't check.",
        rec: {
          toolId: "leaving",
          because:
            "Holiday you built up and didn't take has to be paid, at a day's real pay (salary over the days you work, not over 365). It works that out, adds any notice cut short, checks each deduction against what you signed, dates the Acas deadline and writes the email.",
          then: {
            toolId: "monthly",
            note: "If there's a gap before the next job, see which monthly costs are worth keeping meanwhile.",
          },
        },
      },
      {
        id: "taxcode",
        label: "The tax on my payslip looks wrong.",
        detail: "A code I've never read, maybe with M1 or BR on it, a new job without a P45, two jobs, or a pension.",
        rec: {
          toolId: "taxcode",
          because:
            "Most tax codes are a running total: corrected before 5 April, every pound over-taken comes back in your next pay. After that it's a claim. It reads your code, builds the one your details should give, runs both through the year, says what the gap costs and how much has gone, and writes what to tell HMRC and payroll.",
          then: {
            toolId: "leaving",
            note: "If you left a job this year, check that final payslip too, and keep the P45.",
          },
        },
      },
      {
        id: "workcosts",
        label: "I pay for things my job needs (a uniform I wash, my own car, fees) and nobody pays me back.",
        detail: "Scrubs or a branded top in my own washing machine, mileage at 25p or nothing, a registration fee, or years when I had to work from home.",
        rec: {
          toolId: "workcosts",
          because:
            "Those are tax claims, and nobody makes them for you. A claim goes back four tax years, and every 5 April the oldest one falls off: 2022/23 closes on 5 April 2027. It works out the relief for each open year (the uniform flat rate, the gap to the approved mileage rate, now 55p, the past weeks you had to work from home), dates the deadline and writes the claim.",
          then: {
            toolId: "taxcode",
            note: "Once it goes through, your tax code should go up. Check it, and the rest of it.",
          },
        },
      },
      {
        id: "uc",
        label: "I'm on Universal Credit and one month's payment dropped, or I'm not sure extra hours are worth it.",
        detail: "Paid weekly, fortnightly or every four weeks, and a payment fell by hundreds, or to nothing, with no warning.",
        rec: {
          toolId: "uc",
          because:
            "UC counts the pay that lands in each monthly assessment period, so some periods catch an extra payday. Over the year it usually comes out the same as even pay: the drop is timing, not a cut. It lays the next twelve periods against your paydays, dates the thin payments and what to put aside, says when the pattern does cost you, and prices extra hours after the 55% taper.",
          then: {
            toolId: "budget",
            note: "If the thin month means something won't get paid, put the priority debts first.",
          },
        },
      },
      {
        id: "unlocks",
        label: "I'm on Universal Credit (or might be), and I don't know what else it gets us.",
        detail: "School meals, Healthy Start, the broadband tariff, free prescriptions: nobody's said what we can ask for.",
        rec: {
          toolId: "unlocks",
          because:
            "A Universal Credit award opens other things, and most of them need you to ask: being on UC doesn't tell the school, the council or the broadband company. It lists what your claim opens, prices each, sorts them by when you have to act (once, by a deadline, on a date, or every month), flags the lines your pay sits near, and writes the messages.",
          then: {
            toolId: "uc",
            note: "If your pay lands unevenly, see which months' payments drop and which keys go with them.",
          },
        },
      },
      {
        id: "sick",
        label: "I'm off sick and I'm not sure what I'm owed.",
        detail: "The payslip has little or no sick pay, or I've been off a while and don't know when it stops.",
        rec: {
          toolId: "sick",
          because:
            "Since April 2026 Statutory Sick Pay starts on the first day and there's no earnings floor, so the rule most people remember is out of date. It prices your days at £123.25 a week or 80% of your pay, shows what the old rule would have paid, dates the fit note, the SSP1 and the benefit claim before SSP stops at 28 weeks, and writes the messages.",
          then: {
            toolId: "monthly",
            note: "If you'll be on SSP for a while, see which monthly costs are worth pausing until your pay is back.",
          },
        },
      },
      {
        id: "flexible",
        label: "I want to change my hours or work from home, or I asked and they said no.",
        detail: "Different start and finish times for the school run, fewer days, home working, term-time, and a two-line refusal.",
        rec: {
          toolId: "flexible",
          because:
            "Every employee can ask from day one, twice a year. The employer has two months, must talk to you before refusing, and can refuse only for one of eight business reasons. It lists the ones they're likeliest to give for what you're asking and what to say first, writes the request with a trial offered, dates the decision, and checks a refusal and writes the appeal.",
          then: {
            toolId: "childcare",
            note: "If your hours change, check what it does to the free hours and Tax-Free Childcare.",
          },
        },
      },
      {
        id: "dismissed",
        label: "I've been sacked, or I think it's coming.",
        detail: "Dismissed, given notice or pushed into resigning, and told there's nothing I can do without two years.",
        rec: {
          toolId: "dismissed",
          because:
            "Since October 2026 you have six months, not three, to contact Acas, and an appeal doesn't pause it. From January 2027 six months' service is enough for unfair dismissal, counted with the notice you weren't given added on, and some claims need no service at all. It dates the deadline, counts your service against the line, goes through each claim and writes the letters.",
          then: {
            toolId: "leaving",
            note: "Then check the final payslip: holiday built up and notice are owed whatever the reason.",
          },
        },
      },
      {
        id: "need-more",
        label: "I keep feeling I need to know more before I can decide.",
        detail: "One more data point, one more opinion, one more week of research — and I can't tell if that's diligence or a way to put off deciding.",
        rec: {
          toolId: "enough",
          because:
            "Run the value-of-information test before you gather another thing: name the one fact you're waiting on, then say what you'd do under each way it could turn out. If your move is the same either way, you already have enough — more research is delay, not diligence. Only a fact that would actually change the call is worth chasing, and only when it's cheap and in time.",
          then: {
            toolId: "test",
            note: "If the missing fact would change the call, don't predict it — design the cheapest real test that would settle it before you commit.",
          },
        },
      },
      {
        id: "sunk",
        label: "I've put years or money in, and can't tell if I should walk away.",
        rec: {
          toolId: "quit",
          because:
            "Take the sunk cost out of the vote: ask whether you'd start this fresh today, and weigh one more push against the best other use of the same time and money.",
          then: {
            toolId: "tripwire",
            note: "If you carry on, set the kill criterion now — while you're calm enough to mean it.",
          },
        },
      },
      {
        id: "big-undo",
        label: "It's big and hard to undo — I want to stress-test it first.",
        rec: {
          toolId: "premortem",
          because:
            "Declare it already failed a year from now and write the history of what went wrong — imagining a failure as real surfaces the causes a hopeful forward look never will. Then turn each cause into a fix, an accepted risk, or a tripwire.",
          then: {
            toolId: "decide",
            note: "Then log what you expect, so reality can grade the call later — not just the outcome.",
          },
        },
      },
    ],
  },

  after: {
    id: "after",
    question: "You've decided. What does it need now?",
    hint: "The week after a decision is where most of them quietly die — never started, or never revisited when something changed.",
    choices: [
      {
        id: "stalled",
        label: "It's still just a call — nothing has actually moved.",
        rec: {
          toolId: "act",
          because:
            "Turn the decision into an if-then plan that fires on a cue: the smallest first move, a backup for the obstacle you'll hit, and a tripwire to reconsider — after a quick check that the plan is even the right fix.",
          then: {
            toolId: "tripwire",
            note: "Arm the reconsider signal too, so a good call can't quietly curdle after it's underway.",
          },
        },
      },
      {
        id: "protect",
        label: "I want to set the signal that would tell me to stop and reconsider.",
        rec: {
          toolId: "tripwire",
          because:
            "Turn the decision into a state and a date — an observable signal you can't argue with, set while you're calm — and have it handed back to you on that day at the return desk.",
          then: {
            toolId: "act",
            note: "Not actually started yet either? Turn the call into its first concrete move.",
          },
        },
      },
      {
        id: "record",
        label: "I want to write down what I expect, so I can grade it later.",
        rec: {
          toolId: "decide",
          because:
            "Record your reasoning and your forecast now, while you still remember what you knew — then schedule the one thing that teaches: coming back to compare it against what actually happened.",
          then: {
            toolId: "review",
            note: "The return desk gathers that look-back and hands it back to you when it's due.",
          },
        },
      },
    ],
  },

  learn: {
    id: "learn",
    question: "Back when you decided, did you write down what you expected?",
    hint: "It changes what there is to learn from — and how to keep hindsight from rewriting the story.",
    choices: [
      {
        id: "no-log",
        label: "No — I never logged it in advance.",
        rec: {
          toolId: "debrief",
          because:
            "Reconstruct the call under a hindsight guard — what you knew then, not what you know now — grade the decision apart from the outcome it happened to get, and land it on the four cells: the win to bank, the win to fix, the loss to keep, the loss to fix.",
          then: {
            toolId: "decide",
            note: "Start logging the next one in advance, so reality can grade it fairly instead of from memory.",
          },
        },
      },
      {
        id: "logged",
        label: "Yes — I logged it and scheduled a look-back.",
        rec: {
          toolId: "review",
          because:
            "Then it's already waiting for you. The return desk gathers every review and tripwire you scheduled across the tools into one queue, and links each straight to where you answer it.",
          then: {
            toolId: "debrief",
            note: "For the calls you never logged, the debrief grades them honestly after the fact.",
          },
        },
      },
    ],
  },
};

/** A node's choices, clustered by its groups (or one unlabelled cluster). */
export function groupChoices(
  node: TriageNode
): { group: TriageGroup | null; choices: TriageChoice[] }[] {
  if (!node.groups) return [{ group: null, choices: node.choices }];
  const byId = new Map(node.choices.map((c) => [c.id, c]));
  return node.groups.map((group) => ({
    group,
    choices: group.choiceIds.map((id) => byId.get(id)!),
  }));
}

export function getTriageNode(id: string): TriageNode {
  const n = nodes[id];
  if (!n) throw new Error(`Unknown triage node: ${id}`);
  return n;
}

/**
 * Validate the whole tree at module load, the same throw-on-unknown discipline
 * `resolveToolGroups` and `resolveSituation` use: every leaf must point at a
 * real tool, every branch at a real node, and every choice must do exactly one
 * of the two. A drift between this tree and the toolkit fails the build, not a
 * user's click.
 */
function validateTriage(): void {
  if (!nodes[TRIAGE_ROOT]) throw new Error(`Missing triage root node: ${TRIAGE_ROOT}`);
  for (const node of Object.values(nodes)) {
    const seen = new Set<string>();
    for (const choice of node.choices) {
      if (seen.has(choice.id)) {
        throw new Error(`Duplicate triage choice id "${choice.id}" in node "${node.id}"`);
      }
      seen.add(choice.id);
      const hasNext = "next" in choice;
      const hasRec = "rec" in choice;
      if (hasNext === hasRec) {
        throw new Error(
          `Triage choice "${node.id}/${choice.id}" must have exactly one of next|rec`
        );
      }
      if (hasNext) {
        if (!nodes[choice.next]) {
          throw new Error(
            `Triage choice "${node.id}/${choice.id}" points to unknown node "${choice.next}"`
          );
        }
      } else {
        // Throws if the tool id (or the next-step tool id) is unknown.
        getTool(choice.rec.toolId);
        if (choice.rec.then) getTool(choice.rec.then.toolId);
      }
    }
    if (node.groups) {
      // Every choice in exactly one group — a choice left out of the groups
      // would silently vanish from the page, which is worse than a wall.
      const placed = new Set<string>();
      const groupIds = new Set<string>();
      for (const group of node.groups) {
        if (groupIds.has(group.id)) {
          throw new Error(`Duplicate triage group id "${group.id}" in node "${node.id}"`);
        }
        groupIds.add(group.id);
        for (const id of group.choiceIds) {
          if (!seen.has(id)) {
            throw new Error(`Triage group "${node.id}/${group.id}" names unknown choice "${id}"`);
          }
          if (placed.has(id)) {
            throw new Error(`Triage choice "${node.id}/${id}" is in more than one group`);
          }
          placed.add(id);
        }
      }
      for (const id of seen) {
        if (!placed.has(id)) {
          throw new Error(`Triage choice "${node.id}/${id}" is in no group`);
        }
      }
    }
  }
}

validateTriage();
