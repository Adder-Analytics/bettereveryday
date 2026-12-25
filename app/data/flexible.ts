/**
 * The read behind "Flexible Working: Ask So It's Hard to Refuse, and What If
 * They Say No?" (/flexible).
 *
 * Since 6 April 2024 every employee in Great Britain can make a statutory
 * request for flexible working from their first day (Employment Relations
 * (Flexible Working) Act 2023 and the Flexible Working (Amendment)
 * Regulations 2023). The rules most people never read:
 *
 *   - **The request has a form.** In writing, dated, saying it is a statutory
 *     request, the change wanted and the date it should start, and whether
 *     (and when) you've made one before (Employment Rights Act 1996 s.80F;
 *     Acas Code of Practice 2024). Since April 2024 you no longer have to say
 *     how the employer would cope, but you still can.
 *   - **Two requests in any 12 months, one at a time.**
 *   - **Two months.** The employer must decide, including any appeal, within
 *     two months beginning with the day the request arrives, unless you agree
 *     to extend it (s.80G(1B)).
 *   - **No refusal without consulting you first** (s.80G(1)(aa), from April
 *     2024), and **only for one of eight business reasons** (s.80G(1)(b)):
 *     extra costs; customer demand; can't reorganise work among staff; can't
 *     recruit; quality; performance; not enough work when you want to work;
 *     planned structural changes.
 *   - **The remedy is small**: a tribunal can order the employer to
 *     reconsider and award up to eight weeks' pay, with a week's pay capped
 *     at £751 from 6 April 2026, so £6,008 at most (Flexible Working
 *     Regulations 2014 reg. 6; Slaughter and May, DWF and Davidson Morris
 *     rates tables 2026/27). The bigger levers are elsewhere: a refusal that
 *     hits a parent's childcare can be indirect sex discrimination
 *     (Dobson v North Cumbria [2021] UKEAT, on the "childcare disparity"),
 *     and a change asked for because of a disability is a reasonable
 *     adjustment, which has no eight reasons, no two-a-year limit and no cap.
 *   - **An agreed change is permanent** unless you agree otherwise: there's
 *     no right to go back. A trial period or a fixed end date has to be asked
 *     for.
 *   - **Coming, not here yet**: the Employment Rights Act 2025 adds that a
 *     refusal must be reasonable, with a new Acas Code (consultation closed
 *     17 December 2026), expected in autumn 2027.
 *
 * Tribunal time: a complaint is three months from the decision (or the end of
 * the two months) with Acas early conciliation first; most claims got six
 * months from 1 October 2026 under the Employment Rights Act 2025. We date the
 * three-month line because it is safe either way.
 *
 * Northern Ireland has its own rules (from memory: 26 weeks' service, one
 * request a year, three months to decide); the tool reads those cautiously
 * and points to the Labour Relations Agency.
 *
 * gov.uk, acas.org.uk and legislation.gov.uk were blocked from this
 * environment; the figures are from search summaries where sources agreed.
 * Pure data and functions, no React, so the read can be checked by a script.
 */

import { addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";

export { isISODate, letterDate, todayISO };

export type Region = "" | "gb" | "ni";
export type Status = "" | "employee" | "agency" | "worker";
export type Stage = "" | "planning" | "waiting" | "refused" | "agreed";
export type Change = "hours" | "days" | "compressed" | "times" | "home" | "term" | "share" | "other";
export type Why = "" | "childcare" | "caring" | "health" | "study" | "other" | "private";
export type Prior = "" | "0" | "1" | "2";
export type YesNo = "" | "yes" | "no";
export type Permanence = "" | "permanent" | "trial" | "temporary";
export type Reason =
  | "costs"
  | "customers"
  | "reorganise"
  | "recruit"
  | "quality"
  | "performance"
  | "work"
  | "structural"
  | "none"
  | "other";

export type FlexibleInputs = {
  region: Region;
  status: Status;
  /** NI only: has the employee worked there 26 weeks? */
  service: YesNo;
  stage: Stage;
  changes: Change[];
  /** The pattern asked for, in the person's words. */
  pattern: string;
  why: Why;
  /** Statutory requests made in the 12 months before this one. */
  prior: Prior;
  /** The first of those, for when the next one is allowed. */
  priorDate: string;
  /** Another request still being dealt with. */
  pending: YesNo;
  permanence: Permanence;
  trialWeeks: string;
  endDate: string;
  startDate: string;
  /** How the work would be covered, in the person's words. */
  cover: string;
  /** The day the request reached the employer. */
  sentDate: string;
  /** The day the refusal (or agreement) was given. */
  decisionDate: string;
  consulted: YesNo;
  reasons: Reason[];
  factsWrong: YesNo;
  appealOffered: YesNo;
  /** Was the person treated badly for asking? */
  detriment: YesNo;
  yourName: string;
  manager: string;
  employer: string;
  jobTitle: string;
};

export const BLANK_FLEXIBLE: FlexibleInputs = {
  region: "",
  status: "",
  service: "",
  stage: "",
  changes: [],
  pattern: "",
  why: "",
  prior: "",
  priorDate: "",
  pending: "",
  permanence: "",
  trialWeeks: "",
  endDate: "",
  startDate: "",
  cover: "",
  sentDate: "",
  decisionDate: "",
  consulted: "",
  reasons: [],
  factsWrong: "",
  appealOffered: "",
  detriment: "",
  yourName: "",
  manager: "",
  employer: "",
  jobTitle: "",
};

/** A week's pay cap for tribunal awards, from 6 April 2026. */
export const WEEK_CAP = 751;
export const AWARD_WEEKS = 8;
export const MAX_AWARD = WEEK_CAP * AWARD_WEEKS;
/** The reasonableness test's expected start (Employment Rights Act 2025). */
export const REASONABLE_FROM = "autumn 2027";

export const REASON_LABEL: Record<Reason, string> = {
  costs: "The burden of additional costs",
  customers: "A detrimental effect on meeting customer demand",
  reorganise: "Can't reorganise the work among existing staff",
  recruit: "Can't recruit additional staff",
  quality: "A detrimental impact on quality",
  performance: "A detrimental impact on performance",
  work: "Not enough work during the periods you want to work",
  structural: "Planned structural changes",
  none: "No reason given",
  other: "A reason that isn't one of these",
};

export const EIGHT: Reason[] = ["costs", "customers", "reorganise", "recruit", "quality", "performance", "work", "structural"];

const CHANGE_PHRASE: Record<Change, string> = {
  hours: "fewer hours",
  days: "fewer days a week",
  compressed: "my hours compressed into fewer days",
  times: "different start and finish times",
  home: "working from home for part or all of the week",
  term: "term-time working",
  share: "a job share",
  other: "a change to my working pattern",
};

/** Which of the eight reasons an employer is likeliest to reach for, by change. */
const LIKELY: Record<Change, Reason[]> = {
  hours: ["reorganise", "recruit", "customers"],
  days: ["reorganise", "recruit", "customers"],
  compressed: ["customers", "performance", "reorganise"],
  times: ["customers", "work", "reorganise"],
  home: ["quality", "performance", "customers"],
  term: ["reorganise", "recruit", "customers"],
  share: ["recruit", "costs", "quality"],
  other: ["customers", "reorganise"],
};

/** What to say before they do, for each reason. */
const ANSWER: Record<Exclude<Reason, "none" | "other">, string> = {
  costs: "Say what it costs: often nothing. Fewer hours lowers the wage bill; working from home can free a desk. If you need kit, say what you already have.",
  customers: "Say how customers and colleagues reach you, and which hours stay covered: the core hours you'll keep, the days you'll be in, who answers when you're not there.",
  reorganise: "Name how the gap is filled: which tasks move, to whom, which stop, the handover you'll write. If a colleague has said they'd cover, say so (with their OK).",
  recruit: "If you're freeing hours, say whether they'd make a part-time post or a job share, or why the work can be absorbed without hiring.",
  quality: "Offer a measure: the standard or targets you meet now, that you'll keep meeting, and a date to review it together.",
  performance: "Offer the same: what you deliver now, how you'll show it's held up, and a review date. A trial makes this easy to test.",
  work: "Show there's work in the hours you propose: what you'd do in the early hour or on the long day, and when the busy times are.",
  structural: "Ask whether any change is planned. If it is, say how your pattern fits it, or that you'll review it when the change lands.",
};

export function likelyReasons(changes: Change[]): Reason[] {
  const out: Reason[] = [];
  for (const c of changes) for (const r of LIKELY[c]) if (!out.includes(r)) out.push(r);
  return out;
}

export type Premortem = { reason: Reason; label: string; answer: string; likely: boolean };

/** The refusal they'd write, reason by reason, and the answer to put in first. */
export function premortemOf(inp: FlexibleInputs): Premortem[] {
  const likely = likelyReasons(inp.changes);
  const list = EIGHT.map((r) => ({
    reason: r,
    label: REASON_LABEL[r],
    answer: ANSWER[r as Exclude<Reason, "none" | "other">],
    likely: likely.includes(r),
  }));
  return [...list.filter((p) => p.likely), ...list.filter((p) => !p.likely)];
}

/** The last day of a period of `months` months beginning with `iso`. */
export function periodEnd(iso: string, months: number): string {
  return addDaysISO(addMonthsISO(iso, months), -1);
}

export function decisionMonths(region: Region): number {
  return region === "ni" ? 3 : 2;
}

/** "two months", "three months": the decision period in words. */
export function monthsWord(region: Region): string {
  return region === "ni" ? "three months" : "two months";
}

export function maxRequests(region: Region): number {
  return region === "ni" ? 1 : 2;
}

export function daysBetween(a: string, b: string): number {
  return Math.round((new Date(`${b}T00:00:00`).getTime() - new Date(`${a}T00:00:00`).getTime()) / 86_400_000);
}

export type Note = { tone: "for" | "against" | "plain"; head: string; body: string };
export type DateLine = { on: string; title: string; body: string };

export type FlexibleRead = {
  statutory: boolean;
  /** The request can't be a statutory one yet: limit reached or one pending. */
  blocked: "" | "limit" | "pending" | "service";
  nextAllowed: string;
  /** When the decision is due (for a request sent, or sent today). */
  due: string;
  late: boolean;
  /** Grounds a tribunal could look at, in a refusal. */
  breaches: string[];
  /** The same, worded for the appeal letter. */
  breachLetter: string[];
  /** The safe date to contact Acas or the LRA by, after a refusal or a missed deadline. */
  acasBy: string;
  premortem: Premortem[];
  notes: Note[];
};

export function flexibleReady(inp: FlexibleInputs): boolean {
  if (!inp.region || !inp.status || !inp.stage) return false;
  if (inp.stage === "planning") return inp.changes.length > 0;
  if (inp.stage === "waiting") return isISODate(inp.sentDate);
  if (inp.stage === "refused") return isISODate(inp.decisionDate);
  return true;
}

export function readFlexible(inp: FlexibleInputs, today = todayISO()): FlexibleRead | null {
  if (!flexibleReady(inp)) return null;
  const ni = inp.region === "ni";
  const statutory = inp.status === "employee" && !(ni && inp.service === "no");
  const months = decisionMonths(inp.region);

  let blocked: FlexibleRead["blocked"] = "";
  let nextAllowed = "";
  if (inp.status === "employee" && ni && inp.service === "no") blocked = "service";
  else if (inp.stage === "planning" && statutory) {
    if (inp.pending === "yes") blocked = "pending";
    else if (Number(inp.prior || 0) >= maxRequests(inp.region)) {
      blocked = "limit";
      if (isISODate(inp.priorDate)) nextAllowed = addMonthsISO(inp.priorDate, 12);
    }
  }

  const start = inp.stage === "planning" ? today : isISODate(inp.sentDate) ? inp.sentDate : "";
  const due = start ? periodEnd(start, months) : "";
  const late =
    statutory &&
    !!due &&
    ((inp.stage === "waiting" && today > due) || (inp.stage === "refused" && isISODate(inp.decisionDate) && inp.decisionDate > due));

  const breaches: string[] = [];
  const breachLetter: string[] = [];
  const add = (plain: string, letter: string) => {
    breaches.push(plain);
    breachLetter.push(letter);
  };
  if (inp.stage === "refused" && statutory) {
    if (inp.consulted === "no")
      add(
        "They refused without consulting you first, which the law has required since 6 April 2024.",
        "The request was refused without consulting me first, which the law has required since 6 April 2024.",
      );
    if (inp.reasons.includes("none"))
      add("They gave no business reason. A refusal has to rest on one of the eight in the law.", "No business reason was given. A refusal has to rest on one of the eight in section 80G.");
    if (inp.reasons.includes("other"))
      add("The reason they gave isn't one of the eight business reasons in the law.", "The reason given isn't one of the eight business reasons in section 80G.");
    if (inp.factsWrong === "yes")
      add(
        "The refusal rests on facts that aren't right. A decision based on incorrect facts can be challenged at a tribunal.",
        "The decision rests on facts that aren't right: [what's wrong, and what's true].",
      );
    if (late)
      add(
        `They decided after the ${monthsWord(inp.region)} ran out (${letterDate(due)}), without an extension you agreed to.`,
        `The decision came after the decision period ended on ${letterDate(due)}, and I didn't agree to extend it.`,
      );
  }
  if (inp.stage === "waiting" && late)
    add(`The ${monthsWord(inp.region)} ran out on ${letterDate(due)} with no decision and no extension you agreed to.`, `The decision period ended on ${letterDate(due)} without a decision.`);

  let acasBy = "";
  if (statutory && (inp.stage === "refused" || late)) {
    const from = inp.stage === "refused" && isISODate(inp.decisionDate) ? inp.decisionDate : addDaysISO(due, 1);
    acasBy = periodEnd(from, 3);
  }

  const notes: Note[] = [];
  // Who can ask.
  if (inp.status === "agency")
    notes.push({
      tone: "against",
      head: "Agency workers usually can't make a statutory request.",
      body: "The statutory right is for employees. You can still ask the agency and the hirer, and if it's because of a disability, the duty to make reasonable adjustments covers you too.",
    });
  if (inp.status === "worker")
    notes.push({
      tone: "against",
      head: "Workers (casual, zero-hours on a worker contract) don't have the statutory right.",
      body: "You can ask anyway, and the letter below works as an ordinary request. If it's because of a disability, the reasonable adjustments duty covers workers. If you're not sure whether you're an employee, you may be: a regular pattern of work you can't turn down usually points that way.",
    });
  if (inp.status === "employee" && !ni && inp.stage === "planning")
    notes.push({
      tone: "for",
      head: "You can ask from your first day.",
      body: "No qualifying service since 6 April 2024. You don't have to say why you want it, or how the employer would cope, though saying how it would work makes yes easier.",
    });
  if (ni)
    notes.push({
      tone: "plain",
      head: "Northern Ireland has its own rules.",
      body: "From memory: 26 weeks' service before you can make a statutory request, one request a year, and three months for the decision. Check with the Labour Relations Agency (lra.org.uk) before relying on the dates here.",
    });
  if (blocked === "service")
    notes.push({ tone: "against", head: "Not 26 weeks yet.", body: "In Northern Ireland a statutory request needs 26 weeks' service. You can still ask informally now, and make the statutory request when you reach it." });
  if (blocked === "pending")
    notes.push({
      tone: "against",
      head: "One request at a time.",
      body: "You can't make a new statutory request while another is being dealt with. Wait for the decision (or withdraw it in writing), then send this one.",
    });
  if (blocked === "limit")
    notes.push({
      tone: "against",
      head: `${maxRequests(inp.region) === 1 ? "One request" : "Two requests"} in any 12 months.`,
      body: nextAllowed
        ? `You can make the next statutory request from ${letterDate(nextAllowed)}, 12 months after the first. You can ask informally before then.`
        : "The next statutory request can go 12 months after the first of them. Put in the date of the first to see when.",
    });
  if (inp.stage === "planning" && statutory && !blocked && inp.prior === "1" && !ni)
    notes.push({ tone: "plain", head: "This is your second in 12 months.", body: "That's the last one until a year after the first. Make it the strongest version: the pre-mortem below helps." });

  // Why it matters which reason.
  if (inp.why === "health")
    notes.push({
      tone: "for",
      head: "If it's because of a disability, ask for it as a reasonable adjustment too.",
      body: "Under the Equality Act 2010 an employer must make reasonable adjustments for a disabled employee (a condition with a substantial, long-term effect on day-to-day life, which covers many mental health conditions). That duty has no list of eight reasons, no limit of two requests and no cap on compensation. You can make both requests at once; the message is below.",
    });
  if (inp.why === "childcare")
    notes.push({
      tone: inp.stage === "refused" ? "for" : "plain",
      head: "Childcare refusals can be indirect sex discrimination.",
      body: "Women still do more of the childcare, and tribunals accept that without needing statistics (Dobson v North Cumbria, EAT 2021). If you're a woman and a rule or refusal stops you working around it, the employer has to justify it as a proportionate means to a legitimate aim. That claim isn't capped at eight weeks' pay.",
    });
  if (inp.why === "caring")
    notes.push({
      tone: "plain",
      head: "Caring for someone? There's carer's leave too.",
      body: "Since April 2024 employees can take up to a week of unpaid carer's leave a year, in half or whole days, from day one, for someone with a long-term care need. It doesn't replace a pattern change, but it covers the appointments while you wait.",
    });

  if (inp.stage === "planning") {
    if (inp.permanence === "permanent" || !inp.permanence)
      notes.push({
        tone: "plain",
        head: "An agreed change is permanent unless you say otherwise.",
        body: "There's no right to go back. If you might want your old hours back (a child starting school, a treatment ending), ask for a fixed end date. A trial period also makes yes easier: the employer isn't deciding forever.",
      });
    else if (inp.permanence === "trial")
      notes.push({
        tone: "for",
        head: "A trial lowers the bar for yes.",
        body: "The employer isn't deciding forever, so the reasons that rest on guesses (quality, performance, customers) get tested instead of argued. Agree in writing what happens at the end: the change carries on unless there's a real problem, and you meet to review it.",
      });
    else
      notes.push({
        tone: "for",
        head: "A change for a fixed time ends on its own.",
        body: "You go back to your old pattern on the end date, without a new request. Say the date in the request.",
      });
  }

  if (inp.stage === "waiting" && statutory) {
    if (late)
      notes.push({
        tone: "for",
        head: "The decision is late.",
        body: "If you didn't agree to extend the period in writing, missing it is a breach you can complain about. The employer can still say yes; the message below asks them to.",
      });
    else
      notes.push({
        tone: "plain",
        head: `The decision, and any appeal, is due by ${letterDate(due)}.`,
        body: `That's ${daysBetween(today, due)} days away. If they ask for more time, agree only in writing with a new date. If they refuse, they must meet you (or talk to you) first.`,
      });
  }

  if (inp.stage === "refused") {
    if (statutory && !breaches.length)
      notes.push({
        tone: "plain",
        head: "On what you've entered, they followed the steps.",
        body: "They consulted, gave a reason from the list and decided in time. Until the reasonableness test arrives (expected autumn 2027), a tribunal can't second-guess a genuine business reason. The appeal, a better-framed second request, or a discrimination or adjustment angle are the routes left.",
      });
    if (statutory && breaches.length)
      notes.push({
        tone: "for",
        head: `${breaches.length === 1 ? "One thing" : `${breaches.length} things`} in how they refused can be challenged.`,
        body: `A tribunal can order them to reconsider and award up to ${AWARD_WEEKS} weeks' pay, with a week capped at £${WEEK_CAP} (£${MAX_AWARD.toLocaleString("en-GB")} at most). That's small, but naming it in the appeal is usually what gets the request looked at properly.`,
      });
    notes.push({
      tone: "plain",
      head: "There's no legal right of appeal, but the Acas Code says offer one.",
      body: `Appeal anyway, in writing${inp.appealOffered === "yes" ? ", within the time they gave" : ", within 14 days"}. The appeal must also fit inside the ${monthsWord(inp.region)} unless you agree to extend. Don't wait for it to contact Acas if a deadline is close.`,
    });
    if (inp.reasons.some((r) => EIGHT.includes(r)))
      notes.push({
        tone: "plain",
        head: "Answer the reason they gave, not the one you expected.",
        body: "If the reason is a guess about the future (quality, performance, customers), offer a trial with a review date. If it's about cover, name who covers and how. The pre-mortem list below has a line for each reason.",
      });
    if (statutory)
      notes.push({
        tone: "plain",
        head: "A second request is allowed.",
        body: ni
          ? "In Northern Ireland, one statutory request a year. Use the time to build the evidence."
          : "Two statutory requests in any 12 months, so you can send a different, stronger one now the first is decided: a different pattern, a trial, or answers to the reason they gave.",
      });
  }

  if (statutory && (inp.detriment === "yes" || inp.stage === "refused"))
    notes.push({
      tone: inp.detriment === "yes" ? "for" : "plain",
      head: "Being treated badly for asking is unlawful.",
      body: "You're protected from detriment for making a request or complaining about how it was handled, and dismissing you for it is automatically unfair, with no service needed. Write down what happened and when.",
    });

  if (inp.stage === "agreed")
    notes.push({
      tone: "for",
      head: "Get it in writing.",
      body: "Your employer must give you a written statement of the changed terms within a month of the change. Check it says what you agreed: the pattern, the start date, and whether it's permanent, a trial (with what happens at the end), or for a fixed time.",
    });

  if (inp.stage !== "agreed")
    notes.push({
    tone: "plain",
    head: `The rules tighten in ${REASONABLE_FROM}.`,
    body: "Under the Employment Rights Act 2025, a refusal will also have to be reasonable, with a new Acas Code. That's expected but not in force yet, so this read uses today's rules.",
  });

  return { statutory, blocked, nextAllowed, due, late, breaches, breachLetter, acasBy, premortem: premortemOf(inp), notes };
}

export function flexibleHeadline(inp: FlexibleInputs, read: FlexibleRead): string {
  if (inp.stage === "planning") {
    if (read.blocked === "limit") return "You've used this year's statutory requests";
    if (read.blocked === "pending") return "Wait for the first decision, then send this";
    if (read.blocked === "service") return "Ask informally now; the statutory request comes at 26 weeks";
    if (!read.statutory) return "No statutory right, but you can still ask";
    return `Send it today and they must decide by ${letterDate(read.due)}`;
  }
  if (inp.stage === "waiting") return read.late ? "They've missed the deadline" : `They must decide by ${letterDate(read.due)}`;
  if (inp.stage === "refused") {
    if (!read.statutory) return "Not a statutory request, but there may be another route";
    if (read.breaches.length) return `The refusal has ${read.breaches.length === 1 ? "a flaw" : `${read.breaches.length} flaws`} you can use`;
    return "A lawful no, but not the last word";
  }
  return "Agreed: now get it in writing";
}

export function flexibleBody(inp: FlexibleInputs, read: FlexibleRead, today = todayISO()): string {
  if (inp.stage === "planning") {
    if (!read.statutory)
      return "The letter below still works as a request; the employer just doesn't have to follow the statutory steps. Make it easy to say yes: how the work gets done, and a trial.";
    if (read.blocked) return "The letter is ready for when you can send it. Until then you can ask informally, and nothing stops the employer saying yes.";
    return `The employer has ${monthsWord(inp.region)} from the day it arrives, appeal included, and can't refuse without talking to you first, and then only for one of eight business reasons. Below, the reasons they're likeliest to use for what you're asking, and what to say in the request before they do.`;
  }
  if (inp.stage === "waiting") {
    if (read.late)
      return `The ${monthsWord(inp.region)} ran out on ${letterDate(read.due)}. Unless you agreed an extension in writing, that's a breach you can complain about. Ask for the decision in writing now. If you go to a tribunal, contact Acas first, by ${letterDate(read.acasBy)} to be safe.`;
    return `${daysBetween(today, read.due)} days left. If they want to refuse, they have to talk to you first. Put the date in your calendar, and chase two weeks before.`;
  }
  if (inp.stage === "refused") {
    if (!read.statutory)
      return "Without the statutory right the steps don't bind them, but discrimination and reasonable adjustments still apply to workers. The appeal below works as a second ask.";
    const s = read.breaches.length
      ? `${read.breaches.join(" ")} The appeal below names it. `
      : "Appeal with an answer to the reason they gave, or send a stronger second request. ";
    return `${s}If you'd go to a tribunal, contact ${inp.region === "ni" ? "the Labour Relations Agency" : "Acas"} by ${letterDate(read.acasBy)} (three months less a day, safe under either time limit). The appeal doesn't pause that clock.`;
  }
  return "Check the written statement of your new terms says what you agreed, including whether it's permanent, a trial or for a fixed time.";
}

export function stepsOf(inp: FlexibleInputs, read: FlexibleRead): string[] {
  const s: string[] = [];
  if (inp.stage === "planning") {
    s.push("Read the pre-mortem below: for each reason they could give, put one line of answer into your request.");
    if (inp.permanence !== "permanent") s.push(inp.permanence === "temporary" ? "Put the end date in the request." : "Offer a trial, with a review meeting before it ends.");
    s.push("Send it in writing (email is fine) and keep a copy. Note the day it arrived.");
    if (read.statutory && !read.blocked) s.push(`Put ${letterDate(read.due)} in your calendar: the decision, and any appeal, is due by then.`);
    if (inp.why === "health") s.push("Send the reasonable adjustments request alongside it.");
    s.push("If they ask to meet, you can bring a colleague or union rep. Take your answers to the likely reasons.");
  } else if (inp.stage === "waiting") {
    if (read.late) s.push("Send the message asking for the decision in writing.");
    else s.push("Two weeks before the deadline, send the chaser if you've heard nothing.");
    s.push("If they want more time, agree only in writing, with the new date.");
    s.push("Go to the meeting with your answers to the reasons they might give; offer a trial if they hesitate.");
  } else if (inp.stage === "refused") {
    s.push(`Appeal in writing${inp.appealOffered === "yes" ? " within the time they gave" : " within 14 days"}, answering their reason.`);
    if (read.statutory && read.breaches.length) s.push(`If the appeal doesn't fix it, contact ${inp.region === "ni" ? "the Labour Relations Agency" : "Acas"} for early conciliation by ${letterDate(read.acasBy)}. It's free, and you need it before any tribunal claim.`);
    if (inp.why === "childcare" || inp.why === "health")
      s.push("For a discrimination or reasonable adjustments claim, get advice (a union, Citizens Advice, the Equality Advisory Support Service, or Working Families for parents and carers): the award isn't capped.");
    if (read.statutory) s.push("Or make a second, stronger request: a different pattern, a trial, answers to their reason.");
  } else {
    s.push("Ask for the agreement in writing if you don't have it (the message is below).");
    if (inp.permanence === "trial") s.push("Put the review date in your calendar, and keep a note of how it's going.");
  }
  return s;
}

export function datesOf(inp: FlexibleInputs, read: FlexibleRead, today: string): DateLine[] {
  const out: DateLine[] = [];
  if (read.statutory && read.due && (inp.stage === "planning" ? !read.blocked : inp.stage === "waiting")) {
    const chase = addDaysISO(read.due, -14);
    if (chase > today) out.push({ on: chase, title: "Chase the flexible working decision", body: `The ${monthsWord(inp.region)} end on ${letterDate(read.due)}. If you've heard nothing, send the chaser.` });
    if (read.due >= today) out.push({ on: read.due, title: "Flexible working decision due", body: `The employer's decision, and any appeal, is due today unless you agreed an extension in writing.` });
  }
  if (read.nextAllowed && read.nextAllowed > today)
    out.push({ on: read.nextAllowed, title: "You can make another flexible working request", body: "12 months since the first of the last two statutory requests." });
  if (inp.stage === "refused" && isISODate(inp.decisionDate)) {
    const appealBy = addDaysISO(inp.decisionDate, 14);
    if (appealBy >= today && inp.appealOffered !== "yes")
      out.push({ on: appealBy, title: "Send the flexible working appeal", body: "Fourteen days from the refusal, if they gave no other time." });
  }
  if (read.acasBy && read.acasBy >= today)
    out.push({
      on: read.acasBy,
      title: `Last safe day to contact ${inp.region === "ni" ? "the Labour Relations Agency" : "Acas"}`,
      body: "Three months less a day from the refusal or missed deadline. Early conciliation comes before any tribunal claim.",
    });
  if (inp.stage === "agreed" && inp.permanence === "trial" && isISODate(inp.startDate) && Number(inp.trialWeeks) > 0) {
    const end = addDaysISO(inp.startDate, Math.round(Number(inp.trialWeeks)) * 7);
    if (end > today) out.push({ on: addDaysISO(end, -14), title: "Flexible working trial: book the review", body: `The trial ends on ${letterDate(end)}.` });
  }
  return out.sort((a, b) => a.on.localeCompare(b.on));
}

export type Message = { id: string; title: string; note: string; text: string };

function name(inp: FlexibleInputs): string {
  return inp.yourName.trim() || "[Your name]";
}
function to(inp: FlexibleInputs): string {
  return inp.manager.trim() ? `Dear ${inp.manager.trim()},` : "Dear [manager's name],";
}

function changeSentence(inp: FlexibleInputs): string {
  const phrases = inp.changes.map((c) => CHANGE_PHRASE[c]);
  const list = phrases.length > 1 ? `${phrases.slice(0, -1).join(", ")} and ${phrases[phrases.length - 1]}` : phrases[0] || "a change to my working pattern";
  return `I'd like to change to ${list}${inp.pattern.trim() ? `: ${inp.pattern.trim().replace(/\.$/, "")}` : " [describe the pattern: days, hours, where]"}.`;
}

function permanenceSentence(inp: FlexibleInputs): string {
  if (inp.permanence === "trial") {
    const w = Math.round(Number(inp.trialWeeks)) || 12;
    return `I'd be glad to start with a trial of ${w} weeks, with a review meeting before it ends, so we can both see how it works before it's made permanent.`;
  }
  if (inp.permanence === "temporary")
    return `I'm asking for this until ${isISODate(inp.endDate) ? letterDate(inp.endDate) : "[end date]"}, after which I'd return to my current pattern.`;
  return "";
}

function previousSentence(inp: FlexibleInputs): string {
  if (inp.prior === "1" || inp.prior === "2")
    return `I made a previous request ${isISODate(inp.priorDate) ? `on ${letterDate(inp.priorDate)}` : "on [date]"}.`;
  return "I have not made a previous request for flexible working.";
}

function workingSentence(inp: FlexibleInputs): string {
  const lines: string[] = [];
  if (inp.cover.trim()) lines.push(inp.cover.trim().replace(/\.?$/, "."));
  const likely = likelyReasons(inp.changes);
  if (likely.includes("customers")) lines.push("[Which hours stay covered, and how people reach you.]");
  if (likely.includes("reorganise")) lines.push("[Which tasks move, to whom, and the handover.]");
  if (likely.includes("quality") || likely.includes("performance")) lines.push("[What you deliver now, and how you'll show it holds up.]");
  return lines.join(" ");
}

export function messagesOf(inp: FlexibleInputs, read: FlexibleRead, today = todayISO()): Message[] {
  const out: Message[] = [];
  const law = inp.region === "ni" ? "the Employment Rights (Northern Ireland) Order 1996" : "Part 8A of the Employment Rights Act 1996";
  const reqDate = isISODate(inp.sentDate) ? letterDate(inp.sentDate) : "[date]";
  if (inp.stage === "planning") {
    const start = isISODate(inp.startDate) ? letterDate(inp.startDate) : "[date]";
    const stat = read.statutory;
    out.push({
      id: "request",
      title: stat ? "Your statutory request" : "Your request",
      note: stat
        ? "It has everything the law asks for: that it's a statutory request, the date, the change, when it should start, and any earlier request. Fill in the brackets with one honest line each."
        : "An ordinary request. The same shape works: the change, the date, how it would work, and a trial.",
      text: `${to(inp)}\n\n${stat ? `Statutory request for flexible working\n\nThis is a statutory request for flexible working under ${law}.\n\n` : "Request for flexible working\n\n"}Date of request: ${letterDate(today)}\n\n${changeSentence(inp)} I'd like the change to start on ${start}.\n\n${stat ? `${previousSentence(inp)}\n\n` : ""}How I think it would work: ${workingSentence(inp) || "[One line each on cover, how people reach you, and how you'll show the work holds up.]"}\n\n${permanenceSentence(inp) ? `${permanenceSentence(inp)}\n\n` : ""}I'm happy to talk it through${stat ? ", and I'd like to bring a colleague to any meeting" : ""}. ${stat ? `I understand the decision, including any appeal, is due within ${monthsWord(inp.region)} of the day you receive this.` : ""}\n\nThank you,\n${name(inp)}${inp.jobTitle.trim() ? `\n${inp.jobTitle.trim()}` : ""}`.replace(/ \n/g, "\n"),
    });
  }
  if (inp.why === "health" && inp.stage !== "agreed")
    out.push({
      id: "adjustment",
      title: "A reasonable adjustments request",
      note: "Send it with the flexible working request, or on its own. It doesn't count towards the two a year, and there's no list of eight reasons for refusing it.",
      text: `${to(inp)}\n\nRequest for reasonable adjustments\n\nI have a condition that I believe is a disability under the Equality Act 2010: [the condition, and in a line, how it affects your day-to-day life and your work]. I'm asking for the following as a reasonable adjustment: ${changeSentence(inp).replace(/^I'd like to change to /, "").replace(/\.$/, "")}.\n\nThis would [how it helps you do the job]. I'm happy to be referred to occupational health, and to talk about other adjustments that would do the same job.\n\nThank you,\n${name(inp)}`,
    });
  if (inp.stage === "waiting")
    out.push(
      read.late
        ? {
            id: "late",
            title: "The decision is late: asking for it now",
            note: "Polite and exact. It names the deadline that's passed without threatening anything.",
            text: `${to(inp)}\n\nMy flexible working request of ${reqDate}\n\nI made a statutory request for flexible working on ${reqDate}. The ${monthsWord(inp.region).replace(" months", "-month")} decision period ended on ${letterDate(read.due)}, and I haven't agreed to extend it. Please let me have your decision in writing within seven days.\n\nI'd still much rather we agree this together, and I'm happy to meet.\n\nThank you,\n${name(inp)}`,
          }
        : {
            id: "chase",
            title: "The chaser, two weeks before the deadline",
            note: "Send it if you've heard nothing. If they ask for more time, agree only in writing with a new date.",
            text: `${to(inp)}\n\nMy flexible working request of ${reqDate}\n\nI wanted to check on my request of ${reqDate}. The decision, including any appeal, is due by ${letterDate(read.due)}. Could we fix a time to talk it through before then? I've thought about how the work would be covered and I'd like to go through it with you.\n\nThank you,\n${name(inp)}`,
          },
    );
  if (inp.stage === "refused") {
    const decided = isISODate(inp.decisionDate) ? letterDate(inp.decisionDate) : "[date]";
    const given = inp.reasons.filter((r) => EIGHT.includes(r));
    const answers = given.length
      ? given.map((r) => `- ${REASON_LABEL[r]}: [your answer. ${ANSWER[r as Exclude<Reason, "none" | "other">]}]`).join("\n")
      : "- [The reason you were given, and your answer to it.]";
    const flaws = read.breaches.length ? `\n\nI also have concerns about how the request was handled:\n${read.breachLetter.map((b) => `- ${b}`).join("\n")}` : "";
    const disc =
      inp.why === "childcare"
        ? "\n\nThe change is for childcare. A refusal that stops a parent working around childcare has to be justified as a proportionate means of achieving a legitimate aim, and I'd ask you to consider that."
        : inp.why === "health"
          ? "\n\nThe change is because of a health condition I believe is a disability. Please also consider it as a request for a reasonable adjustment under the Equality Act 2010."
          : "";
    out.push({
      id: "appeal",
      title: "Your appeal",
      note: "Answer the reason they gave. Offer a trial if the reason is a guess about the future. Name any flaw in how it was handled, plainly.",
      text: `${to(inp)}\n\nAppeal against the refusal of my flexible working request\n\nI'd like to appeal the decision of ${decided} to refuse my ${read.statutory ? "statutory " : ""}request for flexible working${isISODate(inp.sentDate) ? ` of ${reqDate}` : ""}.\n\nThe reasons given, and my answers:\n${answers}${flaws}${disc}\n\nI'd be happy to start with a trial of [12] weeks with a review before it ends, so we can test the concerns rather than guess at them. I'd like to bring a colleague to the appeal meeting.\n\n${read.statutory ? `As the appeal needs to be decided within the ${monthsWord(inp.region).replace(" months", "-month")} period, I'd be grateful for a meeting soon.\n\n` : ""}Thank you,\n${name(inp)}`,
    });
  }
  if (inp.stage === "agreed")
    out.push({
      id: "confirm",
      title: "Getting the agreement in writing",
      note: "Your employer has to give you a written statement of the changed terms within a month. This asks for it, and pins down what you agreed.",
      text: `${to(inp)}\n\nThank you for agreeing to my flexible working request. Could you confirm in writing:\n- the new pattern: ${inp.pattern.trim() || "[days, hours, where]"}\n- that it starts on ${isISODate(inp.startDate) ? letterDate(inp.startDate) : "[date]"}\n- ${inp.permanence === "trial" ? `that it's a trial of ${Math.round(Number(inp.trialWeeks)) || "[N]"} weeks, with a review meeting before it ends, and that it continues unless there's a problem we've discussed` : inp.permanence === "temporary" ? `that it runs until ${isISODate(inp.endDate) ? letterDate(inp.endDate) : "[end date]"}, when I return to my current pattern` : "that it's a permanent change to my contract"}\n- any change to my pay, holiday or benefits that follows from it.\n\nThank you,\n${name(inp)}`,
    });
  return out;
}

export function keepList(inp: FlexibleInputs): string[] {
  const k = ["A copy of your request, and proof of the day it arrived (the sent email is enough)."];
  if (inp.stage !== "planning") k.push("Notes of every meeting or call: date, who, what was said.");
  if (inp.stage === "refused") k.push("The refusal itself, and the reasons as they were written.");
  if (inp.why === "health") k.push("Anything from your GP or occupational health about what helps.");
  k.push("Your contract and any flexible working policy at work (it may be better than the law).");
  return k;
}

export function flexibleRule(): string {
  return "My line: I write their no before I ask, and answer it in the request. I offer a trial so yes isn't forever, and I put the two-month date in my calendar the day I send it.";
}

export function flexibleSummary(inp: FlexibleInputs, read: FlexibleRead, today = todayISO()): string {
  const lines: string[] = [flexibleHeadline(inp, read), "", flexibleBody(inp, read, today)];
  for (const n of read.notes) lines.push(`- ${n.head} ${n.body}`);
  if (inp.stage === "planning" || inp.stage === "refused") {
    lines.push("", "The reasons they could give, and what to say first:");
    for (const p of read.premortem) lines.push(`- ${p.label}${p.likely ? " (likely)" : ""}: ${p.answer}`);
  }
  const steps = stepsOf(inp, read);
  if (steps.length) {
    lines.push("", "What to do:");
    steps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
  }
  const dates = datesOf(inp, read, today);
  if (dates.length) {
    lines.push("", "Dates:");
    for (const r of dates) lines.push(`- ${letterDate(r.on)}: ${r.title}`);
  }
  lines.push("", flexibleRule());
  return lines.join("\n");
}

const REGIONS: Region[] = ["", "gb", "ni"];
const STATUSES: Status[] = ["", "employee", "agency", "worker"];
const STAGES: Stage[] = ["", "planning", "waiting", "refused", "agreed"];
const CHANGES: Change[] = ["hours", "days", "compressed", "times", "home", "term", "share", "other"];
const WHYS: Why[] = ["", "childcare", "caring", "health", "study", "other", "private"];
const PRIORS: Prior[] = ["", "0", "1", "2"];
const YESNO: YesNo[] = ["", "yes", "no"];
const PERMS: Permanence[] = ["", "permanent", "trial", "temporary"];
const REASONS: Reason[] = [...EIGHT, "none", "other"];

function oneOf<T extends string>(v: unknown, list: readonly T[]): T {
  return typeof v === "string" && (list as readonly string[]).includes(v) ? (v as T) : list[0];
}
function str(v: unknown, max = 200): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}
function date(v: unknown): string {
  return typeof v === "string" && isISODate(v) ? v : "";
}
function listOf<T extends string>(v: unknown, list: readonly T[]): T[] {
  return Array.isArray(v) ? list.filter((x) => (v as unknown[]).includes(x)) : [];
}

/** Read stored inputs defensively: anything malformed falls back to blank. */
export function parseFlexibleInputs(raw: unknown): FlexibleInputs {
  if (!raw || typeof raw !== "object") return BLANK_FLEXIBLE;
  const v = raw as Record<string, unknown>;
  return {
    region: oneOf(v.region, REGIONS),
    status: oneOf(v.status, STATUSES),
    service: oneOf(v.service, YESNO),
    stage: oneOf(v.stage, STAGES),
    changes: listOf(v.changes, CHANGES),
    pattern: str(v.pattern, 400),
    why: oneOf(v.why, WHYS),
    prior: oneOf(v.prior, PRIORS),
    priorDate: date(v.priorDate),
    pending: oneOf(v.pending, YESNO),
    permanence: oneOf(v.permanence, PERMS),
    trialWeeks: str(v.trialWeeks, 4),
    endDate: date(v.endDate),
    startDate: date(v.startDate),
    cover: str(v.cover, 600),
    sentDate: date(v.sentDate),
    decisionDate: date(v.decisionDate),
    consulted: oneOf(v.consulted, YESNO),
    reasons: listOf(v.reasons, REASONS),
    factsWrong: oneOf(v.factsWrong, YESNO),
    appealOffered: oneOf(v.appealOffered, YESNO),
    detriment: oneOf(v.detriment, YESNO),
    yourName: str(v.yourName),
    manager: str(v.manager),
    employer: str(v.employer),
    jobTitle: str(v.jobTitle),
  };
}

/**
 * The worked example: Alex, a customer service adviser at a housing
 * association in England, asked by email to work 8 to 4 instead of 9 to 5 so
 * they can collect their son from after-school club. Twelve days later the
 * team leader replied in two lines: no, "we need full cover until 5pm".
 * Nobody met Alex. Read: a refusal without consulting first, a breach since
 * April 2024; the reason (customer demand) is on the list, so the appeal
 * answers it (the 8am hour, the rota) and offers a 12-week trial; the
 * three-month Acas date; and the childcare note.
 */
export function flexibleExample(today = todayISO()): FlexibleInputs {
  const sent = addDaysISO(today, -20);
  return {
    ...BLANK_FLEXIBLE,
    region: "gb",
    status: "employee",
    stage: "refused",
    changes: ["times"],
    pattern: "8am to 4pm, Monday to Friday, instead of 9am to 5pm",
    why: "childcare",
    prior: "0",
    sentDate: sent,
    decisionDate: addDaysISO(sent, 12),
    consulted: "no",
    reasons: ["customers"],
    factsWrong: "no",
    appealOffered: "no",
    detriment: "no",
    yourName: "Alex Morgan",
    manager: "Dana",
    employer: "Northfield Homes",
    jobTitle: "Customer service adviser",
  };
}
