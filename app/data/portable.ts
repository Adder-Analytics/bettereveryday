/**
 * Site-wide data portability: back up everything, restore it anywhere.
 *
 * Every tool on this site keeps what you write in your own browser and sends
 * nothing anywhere. That is the whole privacy story, and it is a good one. But
 * it has a cost the site spent a month quietly accumulating: localStorage is
 * not durable. Clear your browsing data, switch devices, or let the cache
 * evict, and a month of logged decisions, armed tripwires, and practice history
 * is simply gone — and the site's entire premise is that you come back in three
 * months to see what actually happened. A record you will lose is a review you
 * will never do.
 *
 * The decision journal already faced this and answered it: it can export its
 * log to a file and merge one back in ("the escape hatch that makes [browser-
 * only storage] defensible — a backup you own"). But that escape hatch was only
 * ever cut for one of ten stores. The pre-mortem's future-dated tripwire checks
 * — commitments you are trusting the site to hold — had no backup. Neither did
 * the trainers' month-spanning records that answer the question in the site's
 * own name. This module generalizes the journal's own principle to everything.
 *
 * This is the local-first "longevity" and "you own your data" ideals (Ink &
 * Switch, 2019), done in the only honest way a zero-backend site can: a file
 * you hold. See the essay "A Record You Can Hold."
 *
 * Design: the bundle stores each key's RAW string value, exactly as it sits in
 * localStorage — a faithful snapshot, not a re-serialization. Restore writes
 * those strings straight back, byte for byte. That means this module never has
 * to understand any tool's internal schema, so it can never corrupt one, and it
 * keeps working when a tool's shape changes. Each tool already parses its own
 * key defensively on load, so a restored value flows back through unchanged.
 */

/** The current bundle format. Bumped only on a breaking change to the wrapper
 *  (never for a tool's own schema — those are opaque strings here). */
import { keepSubject, parseKeepInputs } from "./keep";
import { choresSubject, parseChoresInputs } from "./chores";
import { billsSubject, parseBillsInputs, readBills } from "./bills";

export const BUNDLE_VERSION = 1 as const;

/** Stable tag identifying our own export files, so import can tell a backup
 *  from an unrelated JSON file the user picked by mistake. */
export const BUNDLE_APP = "bettereveryday" as const;
export const BUNDLE_KIND = "full-backup" as const;

/**
 * Every localStorage key the site writes, with a human label and the tool it
 * belongs to. This registry is the single source of truth: add a tool's key
 * here and it is automatically backed up, restored, and shown in the summary.
 * `describe` is an OPTIONAL, defensive introspector that turns a raw stored
 * string into a friendly one-line count ("12 decisions, 3 awaiting review").
 * It must never throw and must return null on any shape it doesn't recognize —
 * the backup itself never depends on it, it is only for the on-screen preview.
 */
export type StoreDescriptor = {
  key: string;
  /** The tool this store belongs to, for grouping in the summary. */
  tool: string;
  /** Where that tool lives, so the summary can link to it. */
  href: string;
  /** What this store holds, in one plain phrase. */
  label: string;
  /** Optional friendly count of what's inside. Defensive; returns null if the
   *  shape is unfamiliar. Never throws. */
  describe?: (raw: string) => string | null;
  /**
   * True for an "answer-now" worksheet — a tool that gives you a conclusion in a
   * single sitting and keeps only the *last* worksheet you reached it on (one
   * slot, overwritten next time), as opposed to the tools that keep a durable
   * log of every record. The decision home (/decisions) reads this flag to
   * surface those single-slot worksheets as resumable "in progress" drafts, so
   * work you left half-done in a tool that keeps no log isn't invisible.
   */
  answerNow?: boolean;
  /**
   * Pull the decision line out of a stored worksheet — the "what are you
   * deciding?" field the carry through-line seeds. Co-located here with
   * `describe` because both are the per-tool schema knowledge this file already
   * owns; the decision home stays schema-agnostic and just calls this. Defensive:
   * returns a trimmed non-empty string, or null for a blank or unfamiliar shape,
   * and never throws. Only meaningful on an `answerNow` store.
   */
  subject?: (raw: string) => string | null;
};

/**
 * A defensive extractor factory: read the named string field out of a stored
 * worksheet object and return it trimmed, or null for a blank value or a shape
 * that isn't a plain object. Never throws — the decision home uses this only for
 * grouping and display, so a malformed store degrades to "nothing to show," not
 * a crash. Each answer-now store names the field its subject lives in (the field
 * the carry through-line pre-fills): `decision` for most, `question` for the
 * outside view, `thing` for quit-or-stay, `move` for the consequence trace.
 */
function subjectField(field: string): (raw: string) => string | null {
  return (raw) => {
    const v = parse(raw);
    if (!v || typeof v !== "object") return null;
    const s = (v as Record<string, unknown>)[field];
    return typeof s === "string" && s.trim() !== "" ? s.trim() : null;
  };
}

/** Safe JSON.parse — returns null instead of throwing on bad input. */
function parse(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function count(n: number, one: string, many = one + "s"): string {
  return `${n} ${n === 1 ? one : many}`;
}

/** How many entries in an array carry a non-empty `label` — the count of the
 *  things a person actually named (options, factors, alternatives). Defensive:
 *  returns 0 for anything that isn't a well-formed array of labelled objects. */
function countLabeled(v: unknown): number {
  if (!Array.isArray(v)) return 0;
  return v.filter(
    (x) =>
      x &&
      typeof x === "object" &&
      typeof (x as { label?: unknown }).label === "string" &&
      (x as { label: string }).label.trim() !== ""
  ).length;
}

export const STORES: StoreDescriptor[] = [
  {
    key: "decide:log:v1",
    tool: "Decision journal",
    href: "/decide",
    label: "Your logged decisions and their reviews",
    describe: (raw) => {
      const v = parse(raw);
      if (!Array.isArray(v)) return null;
      const reviewed = v.filter(
        (e) => e && typeof e === "object" && (e as { reviewedOn?: unknown }).reviewedOn
      ).length;
      const pending = v.length - reviewed;
      if (v.length === 0) return "no decisions yet";
      return pending > 0
        ? `${count(v.length, "decision")}, ${pending} awaiting review`
        : `${count(v.length, "decision")}, all reviewed`;
    },
  },
  {
    key: "decide:v1",
    tool: "Decision journal",
    href: "/decide",
    label: "The worksheet you're part-way through",
    describe: (raw) => (parse(raw) ? "a worksheet in progress" : null),
  },
  {
    key: "premortem:v1",
    tool: "Pre-mortem room",
    href: "/premortem",
    label: "Your pre-mortems and their armed tripwires",
    describe: (raw) => {
      const v = parse(raw);
      if (!v || typeof v !== "object") return null;
      const reasons = (v as { reasons?: unknown }).reasons;
      if (!Array.isArray(reasons)) return "a pre-mortem in progress";
      const tripwires = reasons.filter(
        (r) => r && typeof r === "object" && (r as { triage?: unknown }).triage === "tripwire"
      ).length;
      return tripwires > 0
        ? `${count(reasons.length, "failure named", "failures named")}, ${count(tripwires, "tripwire")}`
        : count(reasons.length, "failure named", "failures named");
    },
  },
  {
    key: "premortem:draft:v1",
    tool: "Pre-mortem room",
    href: "/premortem",
    label: "A pre-mortem draft",
  },
  {
    key: "calibrate:v1",
    tool: "Calibration trainer",
    href: "/calibrate",
    label: "Your calibration practice record",
    describe: describeTrainer,
  },
  {
    key: "estimate:v1",
    tool: "Estimation trainer",
    href: "/estimate",
    label: "Your estimation practice record",
    describe: describeTrainer,
  },
  {
    key: "update:v1",
    tool: "Base-rate trainer",
    href: "/update",
    label: "Your base-rate practice record",
    describe: describeTrainer,
  },
  {
    key: "weigh:v1",
    tool: "Flip point",
    href: "/weigh",
    label: "The either/or you last weighed",
    answerNow: true,
    subject: subjectField("decision"),
    describe: (raw) => (parse(raw) ? "a decision in progress" : null),
  },
  {
    key: "rule:v1",
    tool: "Make it a rule",
    href: "/rule",
    label: "The recurring call you last turned into a standing rule",
    answerNow: true,
    subject: subjectField("decision"),
    describe: (raw) => (parse(raw) ? "a rule in progress" : null),
  },
  {
    key: "cool:v1",
    tool: "Cooling-off tool",
    href: "/cool",
    label: "A hot decision you're sleeping on",
    describe: (raw) => (parse(raw) ? "a decision in progress" : null),
  },
  {
    key: "cool:parked:v1",
    tool: "Cooling-off tool",
    href: "/cool",
    label: "Decisions you parked to decide cold, and their return dates",
    describe: (raw) => {
      const v = parse(raw);
      if (!Array.isArray(v)) return null;
      if (v.length === 0) return "nothing parked";
      const waiting = v.filter(
        (p) =>
          p &&
          typeof p === "object" &&
          !(p as { resolvedOn?: unknown }).resolvedOn
      ).length;
      return waiting > 0
        ? `${count(v.length, "parked decision")}, ${waiting} still waiting`
        : `${count(v.length, "parked decision")}, all decided`;
    },
  },
  {
    key: "renewals:v1",
    tool: "Before the trial ends",
    href: "/trial",
    label: "Free trials you're tracking, and the subscriptions you dated to look at again",
    describe: (raw) => {
      const v = parse(raw);
      if (!Array.isArray(v)) return null;
      if (v.length === 0) return "nothing dated";
      const waiting = v.filter(
        (r) =>
          r &&
          typeof r === "object" &&
          !(r as { resolvedOn?: unknown }).resolvedOn
      ).length;
      return waiting > 0
        ? `${count(v.length, "dated renewal")}, ${waiting} still waiting`
        : `${count(v.length, "dated renewal")}, all answered`;
    },
  },
  {
    key: "trace:v1",
    tool: "Consequence trace",
    href: "/trace",
    label: "The consequence chain you last traced",
    answerNow: true,
    subject: subjectField("move"),
    describe: (raw) => (parse(raw) ? "a trace in progress" : null),
  },
  // The answer-now instruments. Each one gives you a conclusion in a single
  // sitting, but it also keeps the worksheet you reached it on — so you can
  // close the tab and pick the same call back up. That kept worksheet is real
  // decision work, and for a month it sat outside the backup: nine tools whose
  // records this "back up everything" file quietly didn't hold, so a person who
  // sorted a door, forecast against a class, or graded a past call, then moved
  // devices, lost exactly that. Registering them here closes the gap — and makes
  // a restore replace them like every other store, instead of leaving them as a
  // silent mix of the backup and whatever this browser already held.
  {
    key: "doors:v1",
    tool: "Which door is this?",
    href: "/doors",
    label: "The call you last sorted into a one-way or two-way door",
    answerNow: true,
    subject: subjectField("decision"),
    describe: (raw) => {
      const v = parse(raw);
      if (!v || typeof v !== "object") return null;
      switch ((v as { undo?: unknown }).undo) {
        case "easy":
          return "sorted: a two-way door";
        case "costly":
          return "sorted: reversible, but costly";
        case "none":
          return "sorted: a one-way door";
        default:
          return "a door being sorted";
      }
    },
  },
  {
    key: "widen:v1",
    tool: "What else could you do?",
    href: "/widen",
    label: "The either/or you last cracked open, and the options you named",
    answerNow: true,
    subject: subjectField("decision"),
    describe: (raw) => {
      const v = parse(raw);
      if (!v || typeof v !== "object") return null;
      const named = countLabeled((v as { added?: unknown }).added);
      return named > 0
        ? count(named, "alternative named", "alternatives named")
        : "a framing in progress";
    },
  },
  {
    key: "compare:v1",
    tool: "The halo comes off",
    href: "/compare",
    label: "The options and factors in your last side-by-side comparison",
    answerNow: true,
    subject: subjectField("decision"),
    describe: (raw) => {
      const v = parse(raw);
      if (!v || typeof v !== "object") return null;
      const options = countLabeled((v as { options?: unknown }).options);
      const factors = countLabeled((v as { factors?: unknown }).factors);
      if (options === 0 && factors === 0) return "a comparison in progress";
      return `${count(options, "option")} across ${count(factors, "factor")}`;
    },
  },
  {
    key: "outside:v1",
    tool: "You are not the exception",
    href: "/outside",
    label: "The forecast you last set against its reference class",
    answerNow: true,
    subject: subjectField("question"),
    describe: (raw) => {
      const v = parse(raw);
      if (!v || typeof v !== "object") return null;
      const cases = (v as { cases?: unknown }).cases;
      const withData = Array.isArray(cases)
        ? cases.filter(
            (c) => c && typeof c === "object" && typeof (c as { value?: unknown }).value === "number"
          ).length
        : 0;
      return withData > 0
        ? count(withData, "comparable case")
        : "a forecast in progress";
    },
  },
  {
    key: "test:v1",
    tool: "Could you be wrong?",
    href: "/test",
    label: "The assumption you last stress-tested for what would prove it wrong",
    answerNow: true,
    subject: subjectField("decision"),
    describe: (raw) => (parse(raw) ? "a reality-test in progress" : null),
  },
  {
    key: "incentives:v1",
    tool: "Who gains if you say yes?",
    href: "/incentives",
    label: "The recommendation you last checked for the messenger's incentive",
    answerNow: true,
    subject: subjectField("decision"),
    describe: (raw) => (parse(raw) ? "an incentive check in progress" : null),
  },
  {
    key: "crux:v1",
    tool: "Where do you actually disagree?",
    href: "/crux",
    label: "The joint disagreement you last sorted into facts, values, and risk",
    answerNow: true,
    subject: subjectField("decision"),
    describe: (raw) => (parse(raw) ? "a disagreement in progress" : null),
  },
  {
    key: "par:v1",
    tool: "Neither one wins",
    href: "/par",
    label: "The two options you last tested for whether they're on a par",
    answerNow: true,
    subject: subjectField("decision"),
    describe: (raw) => (parse(raw) ? "a hard choice in progress" : null),
  },
  {
    key: "round:v1",
    tool: "Before anyone speaks",
    href: "/round",
    label: "The number your group last estimated in a blind round",
    answerNow: true,
    subject: subjectField("question"),
    describe: (raw) => (parse(raw) ? "a blind round in progress" : null),
  },
  {
    key: "walkaway:v1",
    tool: "Where's your line?",
    href: "/walkaway",
    label: "The walk-away point and target you last set before a negotiation",
    answerNow: true,
    subject: subjectField("deal"),
    describe: (raw) => (parse(raw) ? "a negotiation line in progress" : null),
  },
  {
    key: "later:v1",
    tool: "If it were next week",
    href: "/later",
    label: "The far-off request you last ran the next-week test on",
    answerNow: true,
    subject: subjectField("ask"),
    describe: (raw) => (parse(raw) ? "a far-off ask in progress" : null),
  },
  {
    key: "worth:v1",
    tool: "Is it worth the time?",
    href: "/worth",
    label: "The time-for-money trade you last priced",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a time-for-money trade in progress" : null),
  },
  {
    key: "split:v1",
    tool: "Who gets which room?",
    href: "/split",
    label: "The rent split you last worked out",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a rent split in progress" : null),
  },
  {
    key: "cover:v1",
    tool: "Insure it or carry it?",
    href: "/cover",
    label: "The cover you last weighed",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a cover-or-carry call in progress" : null),
  },
  {
    key: "fix:v1",
    tool: "Fix it or replace it?",
    href: "/fix",
    label: "The repair you last weighed",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a fix-or-replace call in progress" : null),
  },
  {
    key: "lend:v1",
    tool: "Lend it, give it, or say no?",
    href: "/lend",
    label: "The ask to borrow money you last worked through",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a lend-or-give call in progress" : null),
  },
  {
    key: "debts:v1",
    tool: "Which debt first?",
    href: "/debts",
    label: "Your debts and the order to pay them",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a debt payoff plan in progress" : null),
  },
  {
    key: "flight:v1",
    tool: "Flight delayed or cancelled",
    href: "/flight",
    label: "The flight you last claimed for",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a flight compensation claim in progress" : null),
  },
  {
    key: "train:v1",
    tool: "Train late or cancelled: what's Delay Repay worth, and by when?",
    href: "/train",
    label: "Your ticket, the log of delays and where each claim has got to",
    answerNow: true,
    subject: subjectField("route"),
    describe: (raw) => (parse(raw) ? "a log of train delays to claim" : null),
  },
  {
    key: "pothole:v1",
    tool: "Hit a pothole: can you claim, and what if the council says it didn't know?",
    href: "/pothole",
    label: "Where it happened, the evidence, the claim and what the council's records showed",
    answerNow: true,
    subject: subjectField("place"),
    describe: (raw) => (parse(raw) ? "a pothole claim in progress" : null),
  },
  {
    key: "parking:v1",
    tool: "Parking ticket: pay or appeal?",
    href: "/parking",
    label: "The parking ticket you last answered",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a parking ticket appeal in progress" : null),
  },
  {
    key: "budget:v1",
    tool: "Can't pay everyone",
    href: "/budget",
    label: "Your income, spending and debts from your last visit",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "an income and spending statement and the offers to make" : null),
  },
  {
    key: "energy:v1",
    tool: "Behind on energy bills",
    href: "/energy",
    label: "Your energy arrears, meter and household from your last visit",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "energy arrears and what to offer" : null),
  },
  {
    key: "catchup:v1",
    tool: "A catch-up energy bill",
    href: "/catchup",
    label: "The catch-up energy bill you last answered",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a catch-up energy bill in dispute" : null),
  },
  {
    key: "collector:v1",
    tool: "An old debt, a new letter",
    href: "/collector",
    label: "The old debt you last answered",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "an old debt being checked" : null),
  },
  {
    key: "bereavement:v1",
    tool: "Someone has died: what's due, and when?",
    href: "/bereavement",
    label: "The dates and answers from your last visit",
    describe: (raw) => (parse(raw) ? "a list of what's due after a death" : null),
  },
  {
    key: "baby:v1",
    tool: "A baby's coming: what to tell, claim, and by when?",
    href: "/baby",
    label: "The due date and answers from your last visit",
    describe: (raw) => (parse(raw) ? "the dates for a baby on the way" : null),
  },
  {
    key: "carers:v1",
    tool: "Carer's Allowance: can you get it, and can you earn this?",
    href: "/carers",
    label: "Your caring and pay details from your last visit",
    describe: (raw) => (parse(raw) ? "the Carer's Allowance earnings you were checking" : null),
  },
  {
    key: "childcare:v1",
    tool: "Childcare codes: what you can get, and by when?",
    href: "/childcare",
    label: "The childcare dates and answers from your last visit",
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "the childcare codes and reconfirmation dates" : null),
  },
  {
    key: "remortgage:v1",
    tool: "Fixed rate ending: what does waiting cost, and by when?",
    href: "/remortgage",
    label: "The mortgage dates and offers from your last visit",
    describe: (raw) => (parse(raw) ? "the mortgage deal ending and the offers" : null),
  },
  {
    key: "lpa:v1",
    tool: "Power of attorney: is it too late, and what does waiting cost?",
    href: "/lpa",
    label: "Whose power of attorney, how they are, and what's pressing, from your last visit",
    describe: (raw) => (parse(raw) ? "the power of attorney you were working out" : null),
  },
  {
    key: "badge:v1",
    tool: "Blue Badge: do you qualify, and what do you write?",
    href: "/badge",
    label: "Who it's for, the benefits that count, the journey from the car to the door, and where the application has got to",
    describe: (raw) => (parse(raw) ? "the Blue Badge application you were writing" : null),
  },
  {
    key: "pip:v1",
    tool: "PIP: could you get it, and what do you write?",
    href: "/pip",
    label: "Who it's for, and the bad days and how often for each activity, from your last visit",
    describe: (raw) => (parse(raw) ? "the PIP claim you were scoring" : null),
  },
  {
    key: "wca:v1",
    tool: "The Universal Credit health form: which test, and what do you write?",
    href: "/wca",
    label: "Where things are, the dates, and the bad days and how often for each activity",
    describe: (raw) => (parse(raw) ? "the Universal Credit health form you were working through" : null),
  },
  {
    key: "waiting:v1",
    tool: "NHS waiting list: can you be seen sooner, and what do you write?",
    href: "/waiting",
    label: "Where you are on the wait, the referral date, and the names for the letters",
    describe: (raw) => (parse(raw) ? "the NHS wait you were working through" : null),
  },
  {
    key: "servicecharge:v1",
    tool: "Service charge bill: do you have to pay it, and what do you write?",
    href: "/servicecharge",
    label: "The demand's amount and dates, what came with it, the works, older costs and what you dispute",
    describe: (raw) => (parse(raw) ? "the service charge bill you were checking" : null),
  },
  {
    key: "planning:v1",
    tool: "A planning application next door: object, and what actually counts?",
    href: "/planning",
    label: "The application, where it's got to, what worries you and the specifics, and the conditions you'd accept",
    describe: (raw) => (parse(raw) ? "the planning application you were responding to" : null),
  },
  {
    key: "holiday:v1",
    tool: "Package holiday: changed, cancelled or ruined — what are you owed?",
    href: "/holiday",
    label: "The holiday's dates and price, how you paid, what changed or went wrong, and the names for the letters",
    describe: (raw) => (parse(raw) ? "the package holiday you were checking" : null),
  },
  {
    key: "broadband:v1",
    tool: "Phone and broadband: can you leave without paying, and what are you owed?",
    href: "/broadband",
    label: "The contract dates and price, what's happened, the speeds, fault and complaint dates, and the names for the letters",
    describe: (raw) => (parse(raw) ? "the phone or broadband contract you were checking" : null),
  },
  {
    key: "fraud:v1",
    tool: "Scammed or money taken: will your bank pay it back, and what do you write?",
    href: "/fraud",
    label: "How the money went, the amounts and dates, where you are with the bank, and the names for the letters",
    describe: (raw) => (parse(raw) ? "the scam refund claim you were working on" : null),
  },
  {
    key: "records:v1",
    tool: "Your records: get what they hold on you, and what if they don't reply?",
    href: "/records",
    label: "Who holds your records, what you asked for, the dates and the names for the letters",
    describe: (raw) => (parse(raw) ? "the subject access request you were tracking" : null),
  },
  {
    key: "unclaimed:v1",
    tool: "Money you've lost track of: is some of it yours, and where do you look?",
    href: "/unclaimed",
    label: "Old names, addresses and employers, what you once had, and where each search has got to",
    answerNow: true,
    describe: (raw) => (parse(raw) ? "a search for lost money in progress" : null),
  },
  {
    key: "carfinance:v1",
    tool: "Car on finance: hand it back, sell it, or keep paying, and are you owed commission?",
    href: "/carfinance",
    label: "The agreement's figures, the car's value, the lender's letters and the commission details",
    describe: (raw) => (parse(raw) ? "the car finance you were working out" : null),
  },
  {
    key: "insurance:v1",
    tool: "Insurance claim turned down or cut: was that fair, and what do you write?",
    href: "/insurance",
    label: "The claim, the insurer's reason, the premiums and the complaint dates",
    describe: (raw) => (parse(raw) ? "the insurance claim you were challenging" : null),
  },
  {
    key: "healthcosts:v1",
    tool: "Prescriptions, dentist and eye tests: do you pay, and what if a penalty letter comes?",
    href: "/healthcosts",
    label: "Your age, benefits, items a month, and the penalty letter's dates",
    describe: (raw) => (parse(raw) ? "the NHS charges you were checking" : null),
  },
  {
    key: "attendance:v1",
    tool: "Attendance Allowance: could they get it, and what do you write?",
    href: "/attendance",
    label: "Who it's for, the help needed by day and night, and the household from your last visit",
    describe: (raw) => (parse(raw) ? "the Attendance Allowance claim you were drafting" : null),
  },
  {
    key: "pensioncredit:v1",
    tool: "Pension Credit: could you get it, and what does it unlock?",
    href: "/pensioncredit",
    label: "Who it's for, the pensions, savings and home from your last visit",
    describe: (raw) => (parse(raw) ? "the Pension Credit check you were working out" : null),
  },
  {
    key: "ehcp:v1",
    tool: "Support at school: getting an EHC plan, and when the council says no",
    href: "/ehcp",
    label: "Where you are with the EHC plan, the dates, and what you were told",
    describe: (raw) => (parse(raw) ? "an EHC plan request or appeal you were working on" : null),
  },
  {
    key: "admission:v1",
    tool: "Refused a school place: can you win the appeal, and what do you write?",
    href: "/admission",
    label: "The school, the dates, any mistakes and your reasons, tested",
    answerNow: true,
    subject: subjectField("wanted"),
    describe: (raw) => (parse(raw) ? "a school place appeal you were preparing" : null),
  },
  {
    key: "exclusion:v1",
    tool: "Excluded from school: which meeting, which clock, and what do you write?",
    href: "/exclusion",
    label: "What the school did, the days this term, and the dates",
    describe: (raw) => (parse(raw) ? "the school exclusion you were working through" : null),
  },
  {
    key: "transport:v1",
    tool: "School transport: will the council pay, and what do you write?",
    href: "/transport",
    label: "Your child's age and route, section I, and the council's decision",
    describe: (raw) => (parse(raw) ? "the school transport application or appeal you were working on" : null),
  },
  {
    key: "claim:v1",
    tool: "A court claim form: pay, admit, defend, or do nothing?",
    href: "/claim",
    label: "The claim, its dates, and whether you owe it",
    describe: (raw) => (parse(raw) ? "the court claim you were working on" : null),
  },
  {
    key: "dla:v1",
    tool: "DLA for a child: could they get it, and what do you write?",
    href: "/dla",
    label: "Your child's age, the extra help by day and night, and getting about",
    describe: (raw) => (parse(raw) ? "the DLA claim for your child you were working on" : null),
  },
  {
    key: "maintenance:v1",
    tool: "Child maintenance: what's the fair figure, and do you need the CMS?",
    href: "/maintenance",
    label: "The income, children and nights from your last visit",
    describe: (raw) => (parse(raw) ? "the child maintenance figure you were working out" : null),
  },
  {
    key: "unlocks:v1",
    tool: "What Universal Credit unlocks: what's waiting, and what do you have to ask for?",
    href: "/unlocks",
    label: "Your nation, take-home pay, children and the keys you've ticked off",
    describe: (raw) => (parse(raw) ? "the list of what your Universal Credit opens" : null),
  },
  {
    key: "uc:v1",
    tool: "Universal Credit and your pay: which months drop, and is the extra shift worth it?",
    href: "/uc",
    label: "Your claim, assessment period and paydays from your last visit",
    describe: (raw) => (parse(raw) ? "the Universal Credit months you were planning around" : null),
  },
  {
    key: "care:v1",
    tool: "Help at home: get the council to assess, and what counts?",
    href: "/care",
    label: "Who it's for, what's hard and how, where it's got to, and what caring is doing to you",
    describe: (raw) => (parse(raw) ? "the care assessment you were asking for" : null),
  },
  {
    key: "carehome:v1",
    tool: "Paying for a care home: who should pay, and how long does the money last?",
    href: "/carehome",
    label: "The health needs, savings, income and home from your last visit",
    describe: (raw) => (parse(raw) ? "who should pay for a care home and how long the money lasts" : null),
  },
  {
    key: "will:v1",
    tool: "No will yet: who would get what, and what would you change?",
    href: "/will",
    label: "Your family, your home and what you own, from your last visit",
    describe: (raw) => (parse(raw) ? "who your estate would go to without a will" : null),
  },
  {
    key: "pension:v1",
    tool: "Taking money from your pension: how much tax, and what does it start?",
    href: "/pension",
    label: "Your pension pot, the sum and your income from your last visit",
    describe: (raw) => (parse(raw) ? "the pension withdrawal you were pricing" : null),
  },
  {
    key: "statepension:v1",
    tool: "State Pension gaps: worth paying, and by when?",
    href: "/statepension",
    label: "Your State Pension forecast and the gap years from your last visit",
    describe: (raw) => (parse(raw) ? "the State Pension gaps you were weighing" : null),
  },
  {
    key: "studentloan:v1",
    tool: "Student loan: overpay, or let it run out?",
    href: "/studentloan",
    label: "The student loan plan, balance and pay from your last visit",
    describe: (raw) => (parse(raw) ? "the student loan and the overpayment you were weighing" : null),
  },
  {
    key: "taxreturn:v1",
    tool: "A tax return due: what does late cost, and what stops it?",
    href: "/taxreturn",
    label: "The year and answers from your last visit",
    describe: (raw) => (parse(raw) ? "the dates and costs for a tax return" : null),
  },
  {
    key: "counciltax:v1",
    tool: "Behind on council tax: what happens next?",
    href: "/counciltax",
    label: "The council tax letter you last answered",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a council tax letter being dealt with" : null),
  },
  {
    key: "mortgage:v1",
    tool: "Behind on the mortgage: what can the lender do, and what do you offer?",
    href: "/mortgage",
    label: "Your stage, the mortgage figures and what you can pay",
    describe: (raw) => (parse(raw) ? "the mortgage arrears plan you were working out" : null),
  },
  {
    key: "bailiff:v1",
    tool: "A bailiff's letter",
    href: "/bailiff",
    label: "The bailiff's letter you last answered",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a bailiff's letter being dealt with" : null),
  },
  {
    key: "speeding:v1",
    tool: "A speeding letter",
    href: "/speeding",
    label: "The speeding letter you last answered",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a speeding letter being dealt with" : null),
  },
  {
    key: "workcosts:v1",
    tool: "Tax back on work costs: what can you claim, and for which years?",
    href: "/workcosts",
    label: "Your tax rate, the work costs you pay for and the years, and the names for the claim",
    describe: (raw) => (parse(raw) ? "the work costs you were claiming tax relief on" : null),
  },
  {
    key: "flexible:v1",
    tool: "Flexible working: ask so it's hard to refuse, and what if they say no?",
    href: "/flexible",
    label: "The change you're asking for, where the request is, and the names for the letters",
    describe: (raw) => (parse(raw) ? "a flexible working request" : null),
  },
  {
    key: "taxcode:v1",
    tool: "Is your tax code right?",
    href: "/taxcode",
    label: "The tax code you last checked",
    answerNow: true,
    subject: subjectField("code"),
    describe: (raw) => (parse(raw) ? "a tax code being checked" : null),
  },
  {
    key: "sick:v1",
    tool: "Off sick: what are you owed, and what do you send?",
    href: "/sick",
    label: "The sick leave you last checked",
    answerNow: true,
    subject: subjectField("employer"),
    describe: (raw) => (parse(raw) ? "sick pay being checked" : null),
  },
  {
    key: "dismissed:v1",
    tool: "Dismissed: do you have a claim, and by when?",
    href: "/dismissed",
    label: "The dismissal you last checked",
    answerNow: true,
    subject: subjectField("employer"),
    describe: (raw) => (parse(raw) ? "a dismissal being checked" : null),
  },
  {
    key: "leaving:v1",
    tool: "Leaving a job: is your last pay right?",
    href: "/leaving",
    label: "The final payslip you last checked",
    answerNow: true,
    subject: subjectField("employer"),
    describe: (raw) => (parse(raw) ? "a final payslip being checked" : null),
  },
  {
    key: "redundancy:v1",
    tool: "Made redundant: is the money right?",
    href: "/redundancy",
    label: "The redundancy offer you last checked",
    answerNow: true,
    subject: subjectField("employer"),
    describe: (raw) => (parse(raw) ? "a redundancy offer being checked" : null),
  },
  {
    key: "notice:v1",
    tool: "A notice to leave: do you have to go?",
    href: "/notice",
    label: "The notice to leave you last checked",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a notice to leave being checked" : null),
  },
  {
    key: "homeless:v1",
    tool: "Losing your home: what does the council have to do?",
    href: "/homeless",
    label: "Where you are with the council, and your household",
    describe: (raw) => (parse(raw) ? "a homelessness application you were working on" : null),
  },
  {
    key: "rent:v1",
    tool: "The rent's going up",
    href: "/rent",
    label: "The rent increase you last checked",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a rent increase being checked" : null),
  },
  {
    key: "challenge:v1",
    tool: "The DWP said no: challenge it?",
    href: "/challenge",
    label: "The benefit decision you last challenged",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a benefit decision being challenged" : null),
  },
  {
    key: "overpaid:v1",
    tool: "Told you were overpaid benefit: do you have to pay it back, and how fast?",
    href: "/overpaid",
    label: "The overpayment letter, what caused it and the rate you're paying",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a benefit overpayment being sorted out" : null),
  },
  {
    key: "repairs:v1",
    tool: "The landlord won't fix it: what now?",
    href: "/repairs",
    label: "The repair you last chased",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a repair being chased" : null),
  },
  {
    key: "deposit:v1",
    tool: "Get your deposit back",
    href: "/deposit",
    label: "The deposit you last chased",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a deposit claim in progress" : null),
  },
  {
    key: "refund:v1",
    tool: "Get your money back",
    href: "/refund",
    label: "The purchase you last chased",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a refund claim in progress" : null),
  },
  {
    key: "scam:v1",
    tool: "Is it real?",
    href: "/scam",
    label: "The message you last checked",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a message check in progress" : null),
  },
  {
    key: "sell:v1",
    tool: "Sell it, keep it, or let it go?",
    href: "/sell",
    label: "The unused thing you last worked through",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a sell-or-keep call in progress" : null),
  },
  {
    key: "monthly:v1",
    tool: "Pay now or pay monthly?",
    href: "/monthly",
    label: "The payment plan you last added up",
    answerNow: true,
    subject: subjectField("what"),
    describe: (raw) => (parse(raw) ? "a pay-now-or-monthly call in progress" : null),
  },
  {
    key: "trial:v1",
    tool: "Before the trial ends",
    href: "/trial",
    label: "The free trial you last worked out a cancel-by date for",
    answerNow: true,
    subject: subjectField("name"),
    describe: (raw) => (parse(raw) ? "a free trial in progress" : null),
  },
  {
    key: "keep:v1",
    tool: "Still worth paying for?",
    href: "/keep",
    label: "The subscriptions you last went through",
    answerNow: true,
    subject: (raw) => keepSubject(parseKeepInputs(parse(raw))),
    describe: (raw) => {
      const v = parse(raw);
      if (!v) return null;
      const n = parseKeepInputs(v).rows.filter((r) => r.name.trim() || r.price.trim()).length;
      return n ? `${n} subscription${n === 1 ? "" : "s"} listed` : null;
    },
  },
  {
    key: "chores:v1",
    tool: "Who does which chore?",
    href: "/chores",
    label: "The chores you last split",
    answerNow: true,
    subject: (raw) => choresSubject(parseChoresInputs(parse(raw))),
    describe: (raw) => {
      const v = parse(raw);
      if (!v) return null;
      const n = parseChoresInputs(v).chores.filter((c) => c.name.trim() || c.minutes.trim()).length;
      return n ? `${n} chore${n === 1 ? "" : "s"} listed` : null;
    },
  },
  {
    key: "bills:v1",
    tool: "Who pays for what?",
    href: "/bills",
    label: "The bills you last split",
    answerNow: true,
    subject: (raw) => billsSubject(parseBillsInputs(parse(raw))),
    describe: (raw) => {
      const v = parse(raw);
      if (!v) return null;
      const inp = parseBillsInputs(v);
      const n = inp.costs.filter((c) => c.name.trim() || c.amount.trim()).length;
      if (!n) return null;
      return `${n} shared cost${n === 1 ? "" : "s"} listed${readBills(inp) && inp.rule ? ", a rule chosen" : ""}`;
    },
  },
  {
    key: "enough:v1",
    tool: "Enough to decide?",
    href: "/enough",
    label: "The thing you last weighed whether you needed to know before deciding",
    answerNow: true,
    subject: subjectField("decision"),
    describe: (raw) => (parse(raw) ? "a value-of-information check in progress" : null),
  },
  {
    key: "stop:v1",
    tool: "When do you stop looking?",
    href: "/stop",
    label: "The search you last worked out a look-then-leap rule for",
    answerNow: true,
    subject: subjectField("search"),
    describe: (raw) => (parse(raw) ? "a stopping-rule check in progress" : null),
  },
  {
    key: "ruin:v1",
    tool: "Can you survive the worst case?",
    href: "/ruin",
    label: "The call you last checked for a downside you couldn't recover from",
    answerNow: true,
    subject: subjectField("decision"),
    describe: (raw) => (parse(raw) ? "a survivability check in progress" : null),
  },
  {
    key: "quit:v1",
    tool: "Would you start it today?",
    href: "/quit",
    label: "The commitment you last weighed quitting, sunk cost set aside",
    answerNow: true,
    subject: subjectField("thing"),
    describe: (raw) => (parse(raw) ? "a quit-or-stay in progress" : null),
  },
  {
    key: "regret:v1",
    tool: "Ask your older self",
    href: "/regret",
    label: "The pull you last played forward to ten minutes, months, and years",
    answerNow: true,
    subject: subjectField("decision"),
    describe: (raw) => (parse(raw) ? "an older-self check in progress" : null),
  },
  {
    key: "advise:v1",
    tool: "Advise a friend",
    href: "/advise",
    label: "The call you last put in a friend's name to hear your own advice on it",
    answerNow: true,
    subject: subjectField("decision"),
    describe: (raw) => (parse(raw) ? "an advise-a-friend pass in progress" : null),
  },
  {
    key: "act:v1",
    tool: "Decided isn't done",
    href: "/act",
    label: "The if-then plan you last built to make a decision actually move",
    answerNow: true,
    subject: subjectField("decision"),
    describe: (raw) => (parse(raw) ? "an action plan in progress" : null),
  },
  {
    key: "debrief:v1",
    tool: "The outcome isn't the verdict",
    href: "/debrief",
    label: "The past call you last graded apart from how it happened to turn out",
    answerNow: true,
    subject: subjectField("decision"),
    describe: (raw) => (parse(raw) ? "a debrief in progress" : null),
  },
  {
    key: "answerlog:v1",
    tool: "Answer-now history",
    href: "/decisions",
    label: "The quick calls you've worked in the answer-now tools",
    describe: (raw) => {
      const v = parse(raw);
      if (!Array.isArray(v)) return null;
      if (v.length === 0) return "no calls recorded yet";
      const tools = new Set(
        v
          .filter((e) => e && typeof e === "object")
          .map((e) => (e as { key?: unknown }).key)
          .filter((k) => typeof k === "string")
      );
      return `${count(v.length, "call recorded", "calls recorded")} across ${count(
        tools.size,
        "tool"
      )}`;
    },
  },
  {
    key: "tripwires:v1",
    tool: "Tripwires",
    href: "/tripwire",
    label: "The tripwires you've armed across the tools",
    describe: (raw) => {
      const v = parse(raw);
      if (!Array.isArray(v)) return null;
      if (v.length === 0) return "no tripwires yet";
      const armed = v.filter(
        (t) =>
          t &&
          typeof t === "object" &&
          !(t as { checkedOn?: unknown }).checkedOn
      ).length;
      return armed > 0
        ? `${count(v.length, "tripwire")}, ${armed} still armed`
        : `${count(v.length, "tripwire")}, all answered`;
    },
  },
];

/** Every trainer folds each answer into a per-day bucket (see history.ts), so
 *  the number of days is an exact, meaningful count that reads the same across
 *  all three trainers without depending on their differing tallies. */
function describeTrainer(raw: string): string | null {
  const v = parse(raw);
  if (!v || typeof v !== "object") return null;
  const days = (v as { days?: unknown }).days;
  if (Array.isArray(days) && days.length > 0) {
    return `practised on ${count(days.length, "day")}`;
  }
  return "practice recorded";
}

/**
 * A device-local marker recording the last date a full backup was written from
 * this browser. Deliberately NOT in the STORES registry: it is metadata about
 * this device's backup habit, not part of the record itself, so it must never
 * travel inside a bundle (a record restored onto a new device shouldn't inherit
 * the old one's "last backed up" date and be told it's safe when it isn't).
 * The return desk (/review) reads it to nudge; the /data page writes it on a
 * successful export.
 */
export const LAST_BACKUP_KEY = "data:lastBackupOn:v1";

/** Record that a backup was made today (ISO date). Never throws. */
export function markBackedUp(iso: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LAST_BACKUP_KEY, iso);
  } catch {
    /* a locked-down browser can refuse; the backup itself still succeeded */
  }
}

/** The ISO date of the last backup written from this browser, or null. */
export function readLastBackup(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(LAST_BACKUP_KEY);
    return v && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null;
  } catch {
    return null;
  }
}

export type Bundle = {
  app: typeof BUNDLE_APP;
  kind: typeof BUNDLE_KIND;
  version: number;
  exportedOn: string;
  keys: Record<string, string>;
};

/** A single store's live state, for the on-screen summary. */
export type StoreSummary = {
  descriptor: StoreDescriptor;
  present: boolean;
  bytes: number;
  detail: string | null;
};

/** Read every registered key from localStorage, keeping only those present.
 *  Returns the raw strings — no parsing, so nothing here can throw on bad data. */
export function collect(): Record<string, string> {
  const out: Record<string, string> = {};
  if (typeof window === "undefined") return out;
  for (const { key } of STORES) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw != null) out[key] = raw;
    } catch {
      /* a locked-down browser can throw on access; skip that key */
    }
  }
  return out;
}

/** Build the downloadable bundle from whatever is currently stored. */
export function buildBundle(exportedOn: string): Bundle {
  return {
    app: BUNDLE_APP,
    kind: BUNDLE_KIND,
    version: BUNDLE_VERSION,
    exportedOn,
    keys: collect(),
  };
}

/** Per-store live summary for the page: what's here, and roughly how much. */
export function summarize(): StoreSummary[] {
  const present = collect();
  return STORES.map((descriptor) => {
    const raw = present[descriptor.key];
    return {
      descriptor,
      present: raw != null,
      bytes: raw != null ? raw.length : 0,
      detail: raw != null && descriptor.describe ? safeDescribe(descriptor, raw) : null,
    };
  });
}

function safeDescribe(d: StoreDescriptor, raw: string): string | null {
  try {
    return d.describe ? d.describe(raw) : null;
  } catch {
    return null;
  }
}

export type ParsedBundle =
  | { ok: true; bundle: Bundle; keys: Record<string, string>; source: "full" | "legacy-log" }
  | { ok: false; error: string };

/**
 * Validate and normalize an imported file. Accepts two shapes:
 *   - a full-backup bundle written by this page, and
 *   - the decision journal's own older `{ app: "bettereveryday-decision-log",
 *     …, log }` export, so a backup made before this page existed still
 *     restores. That legacy file is re-expressed as a one-key bundle.
 * Only keys in the registry are ever accepted; anything else is dropped, so an
 * import can only ever touch this site's own stores.
 */
export function parseBundle(text: string): ParsedBundle {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { ok: false, error: "That file isn't valid JSON — it doesn't look like a backup." };
  }
  if (!parsed || typeof parsed !== "object") {
    return { ok: false, error: "That file doesn't look like a Better Every Day backup." };
  }
  const obj = parsed as Record<string, unknown>;

  // Legacy decision-log export → re-express as a one-key bundle.
  if (obj.app === "bettereveryday-decision-log" && Array.isArray(obj.log)) {
    const raw = JSON.stringify(obj.log);
    const bundle: Bundle = {
      app: BUNDLE_APP,
      kind: BUNDLE_KIND,
      version: BUNDLE_VERSION,
      exportedOn: typeof obj.exportedAt === "string" ? obj.exportedAt : "",
      keys: { "decide:log:v1": raw },
    };
    return { ok: true, bundle, keys: bundle.keys, source: "legacy-log" };
  }

  if (obj.app !== BUNDLE_APP || obj.kind !== BUNDLE_KIND || typeof obj.keys !== "object" || obj.keys === null) {
    return { ok: false, error: "That file doesn't look like a Better Every Day backup." };
  }

  const known = new Set(STORES.map((s) => s.key));
  const keys: Record<string, string> = {};
  for (const [k, v] of Object.entries(obj.keys as Record<string, unknown>)) {
    if (known.has(k) && typeof v === "string") keys[k] = v;
  }
  if (Object.keys(keys).length === 0) {
    return { ok: false, error: "That backup is empty — there's nothing in it to restore." };
  }

  const bundle: Bundle = {
    app: BUNDLE_APP,
    kind: BUNDLE_KIND,
    version: typeof obj.version === "number" ? obj.version : BUNDLE_VERSION,
    exportedOn: typeof obj.exportedOn === "string" ? obj.exportedOn : "",
    keys,
  };
  return { ok: true, bundle, keys, source: "full" };
}

/** Describe what a parsed bundle contains, for the confirm-before-restore step.
 *  Uses the same defensive describers as the live summary. */
export function describeBundle(keys: Record<string, string>): { descriptor: StoreDescriptor; detail: string | null }[] {
  return STORES.filter((s) => keys[s.key] != null).map((descriptor) => ({
    descriptor,
    detail: descriptor.describe ? safeDescribe(descriptor, keys[descriptor.key]) : null,
  }));
}

/**
 * Write a restored bundle to localStorage. This is a REPLACE for the keys the
 * bundle carries: each such key is overwritten with the backup's value, and —
 * because a partial restore that left some keys behind would be a silent, hard-
 * to-notice mix of two histories — every OTHER registered key is cleared. The
 * result is that the browser now holds exactly the state the backup captured.
 * Callers are expected to snapshot the current state first (see the page's
 * safety backup) so this is never lossy in practice.
 */
export function applyBundle(keys: Record<string, string>): void {
  if (typeof window === "undefined") return;
  for (const { key } of STORES) {
    try {
      if (Object.prototype.hasOwnProperty.call(keys, key)) {
        window.localStorage.setItem(key, keys[key]);
      } else {
        window.localStorage.removeItem(key);
      }
    } catch {
      /* skip a key the browser won't let us write; the rest still restore */
    }
  }
}
