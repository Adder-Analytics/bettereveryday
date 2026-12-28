/**
 * The read behind "Told You Were Overpaid Benefit: Do You Have to Pay It Back,
 * and How Fast?" (/overpaid).
 *
 * The letter says "you have been overpaid £2,140" and names a weekly sum that
 * will start coming out of your money. It reads like one fact. It is three
 * separate decisions, each made by a different part of the system, on a
 * different clock, and challenged a different way:
 *
 *   1. The sum. Were you overpaid at all, and by how much? A decision maker's
 *      decision, challenged by mandatory reconsideration within one month of
 *      the letter (a late request up to 13 months with a good reason), then an
 *      appeal to the tribunal. The calculation is often wrong in its dates.
 *   2. Recovery. Can they take it back? This depends entirely on the benefit:
 *        - Universal Credit, New Style JSA and New Style ESA: any overpayment
 *          is recoverable, including one caused only by the DWP's own mistake
 *          (Social Security Administration Act 1992, s.71ZB). The tribunal can
 *          look only at whether there was an overpayment and how much (SSWP v
 *          IL [2025] UKUT 200 (AAC), following LP [2018] UKUT 332 (AAC)). What
 *          is left is a discretionary waiver from DWP Debt Management, which
 *          its guidance allows in exceptional circumstances and where official
 *          error caused it; it is rarely granted (Public Law Project: 75 of
 *          686,756 official-error UC debts waived in 2023/24).
 *        - Other DWP benefits (Pension Credit, State Pension, PIP, DLA,
 *          Attendance Allowance, Carer's Allowance, income-based JSA and ESA,
 *          Income Support): recoverable only if you misrepresented or failed
 *          to disclose a material fact, and that caused the overpayment
 *          (s.71). Innocent mistakes count, but an overpayment caused only by
 *          official error isn't recoverable, and it is for the DWP to show the
 *          failure and the causation. Recoverability is appealable.
 *        - Housing Benefit (the council): any overpayment is recoverable
 *          except one caused by official error that you couldn't reasonably
 *          have realised was an overpayment, at the time of the payment or of
 *          any letter about it (HB Regulations 2006, reg 100).
 *   3. The rate. How fast? Never fixed by law at the figure in the letter.
 *        - From Universal Credit: all deductions together are capped at 15%
 *          of the standard allowance (the Fair Repayment Rate, from 30 April
 *          2025); fraud debts can be taken faster.
 *        - From other DWP benefits and Housing Benefit: £14.40 a week standard
 *          and £24.00 where there was fraud or an admission, 2026/27 (council
 *          rate tables for April 2026; DWP sets them each April).
 *        - Off benefit: a repayment plan with DWP Debt Management (0800 916
 *          0647) based on what you can afford. If you don't engage, it can ask
 *          your employer for a Direct Earnings Attachment and, since the
 *          Public Authorities (Fraud, Error and Recovery) Act 2025 came into
 *          force in 2026, as a last resort a Direct Deduction Order on a bank
 *          account, after an affordability check.
 *        - Hardship at any stage: guidance allows a lower rate, a pause, or a
 *          write-off where repaying causes severe hardship or harms health.
 *      Recovery from UC carries on during a reconsideration.
 *
 * There's no time limit on recovery by deduction from benefit, so an old debt
 * isn't a reason to ignore it.
 *
 * Carer's Allowance: the Sayce review (published 25 November 2025) found the
 * DWP's own guidance on averaging fluctuating earnings was unclear; about
 * 200,000 cases are being reassessed and about 25,000 debts reduced or
 * cancelled. Earnings limit £204 a week net from April 2026.
 *
 * Out of scope, with a pointer: Social Security Scotland benefits (its own
 * rules), tax credits (debts moved to DWP), and Northern Ireland.
 *
 * gov.uk, legislation.gov.uk, cpag.org.uk and shelter.org.uk don't resolve
 * from the sandbox; this rests on what agreed across search summaries of those
 * sources, Upper Tribunal decisions and council pages (session notes, 28
 * December 2026). Not legal advice. Pure data and functions, no React.
 */

import { actDate, addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";
import { parseMoney } from "./worth";

export { actDate, isISODate, letterDate, todayISO };

export type OverRegion = "" | "gb" | "ni";
export type OverBenefit =
  | ""
  | "uc"
  | "newstyle"
  | "pc"
  | "sp"
  | "pip"
  | "dla"
  | "aa"
  | "legacy"
  | "carers"
  | "hb"
  | "scot"
  | "taxcredits";
/** What the letter says, or what you think, caused it. */
export type Cause = "" | "unreported" | "reported" | "theirs" | "wrong" | "unknown";
export type YesNoUnsure = "" | "yes" | "no" | "unsure";
/** Whether you accept the figure. */
export type Calc = "" | "agree" | "disagree" | "unseen";
export type OverStage = "" | "letter" | "asked" | "upheld";
export type Household = "" | "single-u25" | "single" | "couple-u25" | "couple";
export type Hardship = "food" | "priority" | "health" | "kids";

export type OverInputs = {
  /** A few words about it, in your own words. */
  what: string;
  region: OverRegion;
  benefit: OverBenefit;
  /** The sum the letter says you owe. */
  amount: string;
  /** The period it covers, if the letter says. */
  fromOn: string;
  toOn: string;
  /** The date on the overpayment decision letter. */
  letterOn: string;
  cause: Cause;
  /** When and how you told them, if you did. */
  toldHow: string;
  toldOn: string;
  /** Could you have realised at the time that you were being paid too much? */
  realise: YesNoUnsure;
  calc: Calc;
  /** The letter mentions fraud, an interview under caution or a penalty. */
  fraud: YesNoUnsure;
  /** Still getting the benefit (or another one they can deduct from). */
  onBenefit: YesNoUnsure;
  household: Household;
  /** What they're taking, or say they'll take: a sum per month (UC) or week. */
  taking: string;
  /** What you could manage. */
  afford: string;
  hardship: Hardship[];
  stage: OverStage;
  askedOn: string;
  /** The date on the mandatory reconsideration notice, if it came back no. */
  noticeOn: string;
};

export const BLANK_OVER: OverInputs = {
  what: "",
  region: "",
  benefit: "",
  amount: "",
  fromOn: "",
  toOn: "",
  letterOn: "",
  cause: "",
  toldHow: "",
  toldOn: "",
  realise: "",
  calc: "",
  fraud: "",
  onBenefit: "",
  household: "",
  taking: "",
  afford: "",
  hardship: [],
  stage: "",
  askedOn: "",
  noticeOn: "",
};

/** Universal Credit standard allowance per month from April 2026. */
export const UC_STANDARD: Record<Exclude<Household, "">, number> = {
  "single-u25": 338.58,
  single: 424.9,
  "couple-u25": 528.34,
  couple: 666.97,
};
export const UC_CAP_SHARE = 0.15;
/** Weekly deductions from other DWP benefits and Housing Benefit, 2026/27. */
export const LEGACY_WEEKLY = 14.4;
export const LEGACY_WEEKLY_FRAUD = 24.0;
export const RATES_FROM = "April 2026";
export const CA_LIMIT = 204;

export const BENEFITS: { id: Exclude<OverBenefit, "">; label: string; name: string }[] = [
  { id: "uc", label: "Universal Credit", name: "Universal Credit" },
  { id: "newstyle", label: "New Style JSA or New Style ESA", name: "New Style benefit" },
  { id: "pc", label: "Pension Credit", name: "Pension Credit" },
  { id: "sp", label: "State Pension", name: "State Pension" },
  { id: "pip", label: "PIP", name: "PIP" },
  { id: "dla", label: "DLA", name: "DLA" },
  { id: "aa", label: "Attendance Allowance", name: "Attendance Allowance" },
  { id: "legacy", label: "Income-based JSA or ESA, or Income Support", name: "income-based benefit" },
  { id: "carers", label: "Carer's Allowance", name: "Carer's Allowance" },
  { id: "hb", label: "Housing Benefit, from the council", name: "Housing Benefit" },
  { id: "scot", label: "A Social Security Scotland benefit (Adult or Child Disability Payment, Carer Support Payment, Scottish Child Payment)", name: "Scottish benefit" },
  { id: "taxcredits", label: "Tax credits", name: "tax credits" },
];

export function benefitName(b: OverBenefit): string {
  return BENEFITS.find((x) => x.id === b)?.name ?? "benefit";
}

/** Which rule decides whether they can take it back. */
export type Rule = "any" | "disclosure" | "realise" | "pointer";

export function ruleOf(inp: OverInputs): Rule {
  if (inp.region === "ni") return "pointer";
  switch (inp.benefit) {
    case "uc":
    case "newstyle":
      return "any";
    case "pc":
    case "sp":
    case "pip":
    case "dla":
    case "aa":
    case "legacy":
    case "carers":
      return "disclosure";
    case "hb":
      return "realise";
    default:
      return "pointer";
  }
}

/** True when the cause points at their side, not yours. */
export function theirSide(c: Cause): boolean {
  return c === "reported" || c === "theirs";
}

/** Whether they can take it back, on what you've said. */
export type Recover = "yes" | "maybe-not" | "unclear" | "always";

export function recoverOf(inp: OverInputs): Recover {
  const rule = ruleOf(inp);
  if (rule === "any") return "always";
  if (rule === "pointer") return "unclear";
  if (inp.fraud === "yes") return "yes";
  if (rule === "disclosure") {
    if (theirSide(inp.cause)) return "maybe-not";
    if (inp.cause === "unknown" || inp.cause === "") return "unclear";
    return "yes";
  }
  // Housing Benefit.
  if (theirSide(inp.cause)) {
    if (inp.realise === "yes") return "yes";
    if (inp.realise === "no") return "maybe-not";
    return "unclear";
  }
  if (inp.cause === "unknown" || inp.cause === "") return "unclear";
  return "yes";
}

export type OverKind =
  | "pointer"
  | "fraud"
  | "recover"
  | "sum"
  | "late"
  | "appeal"
  | "waiting"
  | "waive"
  | "rate";

export type RateRead = {
  /** "month" for UC, "week" otherwise. */
  per: "month" | "week";
  /** The usual most they take from benefit, or null off benefit. */
  cap: number | null;
  /** What they're taking, if given. */
  taking: number | null;
  /** What you could manage, if given. */
  afford: number | null;
  /** Periods to clear at what they're taking (or the cap), and at your offer. */
  periodsTaking: number | null;
  periodsAfford: number | null;
  /** They're taking more than the usual cap. */
  over: boolean;
};

export type OverRead = {
  kind: OverKind;
  rule: Rule;
  recover: Recover;
  amount: number | null;
  /** The last day for a reconsideration, a month from the letter. */
  mrBy: string;
  /** The outer limit for a late one. */
  lateBy: string;
  /** The last day to appeal, a month from the reconsideration notice. */
  appealBy: string;
  /** Days left on whichever clock is running, or null. */
  daysLeft: number | null;
  /** Past the month but inside 13. */
  pastMonth: boolean;
  /** Past 13 months as well. */
  pastAll: boolean;
  rate: RateRead;
  hardship: boolean;
};

function daysBetween(fromISO: string, toISO: string): number {
  const a = new Date(`${fromISO}T00:00:00`).getTime();
  const b = new Date(`${toISO}T00:00:00`).getTime();
  return Math.round((b - a) / 86400000);
}

export function money(n: number): string {
  const whole = Math.abs(n - Math.round(n)) < 0.005;
  return `£${n.toLocaleString("en-GB", {
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function readRate(inp: OverInputs, amount: number | null): RateRead {
  const uc = inp.benefit === "uc";
  const per: "month" | "week" = uc ? "month" : "week";
  const on = inp.onBenefit !== "no";
  let cap: number | null = null;
  if (on) {
    if (uc) cap = inp.household ? Math.round(UC_STANDARD[inp.household] * UC_CAP_SHARE * 100) / 100 : null;
    else if (inp.benefit !== "scot" && inp.benefit !== "taxcredits")
      cap = inp.fraud === "yes" ? LEGACY_WEEKLY_FRAUD : LEGACY_WEEKLY;
  }
  const taking = parseMoney(inp.taking);
  const afford = parseMoney(inp.afford);
  const pace = taking && taking > 0 ? taking : cap;
  const periods = (rate: number | null) =>
    amount && rate && rate > 0 ? Math.ceil(amount / rate - 1e-9) : null;
  const over = Boolean(uc && cap && taking && inp.fraud !== "yes" && taking > cap + 0.01);
  return {
    per,
    cap,
    taking: taking && taking > 0 ? taking : null,
    afford: afford && afford > 0 ? afford : null,
    periodsTaking: periods(pace),
    periodsAfford: periods(afford && afford > 0 ? afford : null),
    over,
  };
}

/** Enough to read: where, which benefit, and the stage. */
export function overReady(inp: OverInputs): boolean {
  if (inp.region === "ni") return true;
  return Boolean(inp.region && inp.benefit && inp.stage);
}

export function readOver(inp: OverInputs, today = todayISO()): OverRead | null {
  if (!overReady(inp)) return null;
  const rule = ruleOf(inp);
  const recover = recoverOf(inp);
  const amount = parseMoney(inp.amount);
  const letter = isISODate(inp.letterOn) ? inp.letterOn : "";
  const mrBy = letter ? addMonthsISO(letter, 1) : "";
  const lateBy = letter ? addMonthsISO(letter, 13) : "";
  const notice = isISODate(inp.noticeOn) ? inp.noticeOn : "";
  const appealBy = notice ? addMonthsISO(notice, 1) : "";
  const pastMonth = Boolean(mrBy && today > mrBy);
  const pastAll = Boolean(lateBy && today > lateBy);
  const rate = readRate(inp, amount);
  const hardship = inp.hardship.length > 0;

  let kind: OverKind;
  let daysLeft: number | null = null;
  if (rule === "pointer") kind = "pointer";
  else if (inp.fraud === "yes") kind = "fraud";
  else if (inp.stage === "upheld") {
    kind = "appeal";
    if (appealBy) daysLeft = daysBetween(today, appealBy);
  } else if (inp.stage === "asked") kind = "waiting";
  else {
    const challengeable =
      recover === "maybe-not" || recover === "unclear" || inp.calc === "disagree" || inp.calc === "unseen";
    if (challengeable && pastMonth && !pastAll) kind = "late";
    else if (challengeable && !pastMonth && recover === "maybe-not") kind = "recover";
    else if (challengeable && !pastMonth && (inp.calc === "disagree" || inp.calc === "unseen")) kind = "sum";
    else if (challengeable && !pastMonth && recover === "unclear") kind = "recover";
    else if (rule === "any" && theirSide(inp.cause)) kind = "waive";
    else kind = "rate";
    if (mrBy && !pastMonth) daysLeft = daysBetween(today, mrBy);
  }
  return { kind, rule, recover, amount, mrBy, lateBy, appealBy, daysLeft, pastMonth, pastAll, rate, hardship };
}

function per(r: RateRead): string {
  return r.per === "month" ? "a month" : "a week";
}

function duration(periods: number, unit: "month" | "week"): string {
  if (unit === "week") {
    if (periods < 9) return `${periods} week${periods === 1 ? "" : "s"}`;
    const months = Math.round((periods * 7) / 30.44);
    if (months < 24) return `about ${months} months`;
    return `about ${Math.round((months / 12) * 10) / 10} years`;
  }
  if (periods < 24) return `${periods} month${periods === 1 ? "" : "s"}`;
  return `about ${Math.round((periods / 12) * 10) / 10} years`;
}

/** "18 months", "about 2.9 years": how long the debt runs at a rate. */
export function howLong(r: RateRead, which: "taking" | "afford"): string | null {
  const n = which === "taking" ? r.periodsTaking : r.periodsAfford;
  return n ? duration(n, r.per) : null;
}

export function overHeadline(inp: OverInputs, read: OverRead): string {
  const name = benefitName(inp.benefit);
  switch (read.kind) {
    case "pointer":
      if (inp.region === "ni") return "Northern Ireland has its own rules. Get free advice before you agree to anything.";
      if (inp.benefit === "scot") return "Social Security Scotland has its own rules. Check the sum and ask how it happened.";
      return "Tax credit debts now sit with the DWP. Check the sum, then agree a rate you can manage.";
    case "fraud":
      return "Get free advice before you answer, go to an interview, or accept a penalty.";
    case "recover":
      return read.recover === "maybe-not"
        ? `If you told them, they may not be able to take it back. Challenge it by ${read.mrBy ? actDate(read.mrBy) : "a month from the letter"}.`
        : `Ask them to show how it happened before you accept it. Challenge it by ${read.mrBy ? actDate(read.mrBy) : "a month from the letter"}.`;
    case "sum":
      return `Don't accept the figure yet. Ask for the calculation and challenge it by ${read.mrBy ? actDate(read.mrBy) : "a month from the letter"}.`;
    case "late":
      return "The month has gone, but you can still ask late, with a reason.";
    case "appeal":
      return read.appealBy
        ? `Appeal to the tribunal by ${actDate(read.appealBy)}.`
        : "Appeal to the tribunal within a month of the reconsideration notice.";
    case "waiting":
      return "Wait for the answer, and sort out the rate now. It doesn't have to wait.";
    case "waive":
      return `It was their mistake, but ${name} can still take it back. Ask them to waive it, and set a rate you can manage.`;
    case "rate":
      return read.hardship
        ? "You can't refuse it, but you can slow it down. Ask for a lower rate now."
        : "The sum isn't up for debate, but the rate is. Pick one you can manage.";
  }
}

/** The three questions, each with where it stands. */
export type Door = { id: "sum" | "recover" | "rate"; q: string; status: string; route: string; open: boolean };

export function doorsOf(inp: OverInputs, read: OverRead): Door[] {
  const doors: Door[] = [];
  const clock =
    inp.stage === "upheld"
      ? read.appealBy
        ? `The reconsideration said no, so the next step is the tribunal: appeal by ${actDate(read.appealBy)}.`
        : "The reconsideration said no, so the next step is the tribunal, within a month of the notice."
      : inp.stage === "asked"
        ? "You've asked for a reconsideration; wait for the notice, and send the calculation's errors when you have them."
        : read.mrBy
    ? read.pastMonth
      ? read.pastAll
        ? "The 13 months have passed too, so only a new decision or a complaint is left."
        : `The month ended on ${letterDate(read.mrBy)}; a late request with a reason can go in until ${letterDate(read.lateBy)}.`
      : `Ask by ${actDate(read.mrBy)}.`
    : "Ask within a month of the date on the letter.";
  const sumOpen = inp.calc !== "agree";
  doors.push({
    id: "sum",
    q: "Were you overpaid, and by how much?",
    status:
      inp.calc === "agree"
        ? "You've checked the figure and accept it."
        : inp.calc === "disagree"
          ? "You think the figure is wrong."
          : "You haven't seen how they worked it out.",
    route: sumOpen
      ? `${inp.stage === "letter" ? "A mandatory reconsideration, then an appeal. " : ""}${clock} Get the calculation period by period, and check the dates: when the change happened, when you told them, and when payments should have changed.`
      : "Nothing to do here, unless the dates in their calculation don't match yours.",
    open: sumOpen,
  });
  let rstatus = "";
  let rroute = "";
  switch (read.recover) {
    case "always":
      rstatus = "Any overpayment of this benefit can be taken back, even one that was only their mistake.";
      rroute = theirSide(inp.cause)
        ? "Not appealable. But you can ask DWP Debt Management to waive some or all of it. Official error is a reason its guidance accepts, and so is hardship. It's rarely granted, but it costs one letter."
        : "Not appealable. A waiver is possible only in exceptional circumstances, such as serious hardship or ill health.";
      break;
    case "maybe-not":
      rstatus =
        read.rule === "realise"
          ? "If it was the council's or the DWP's mistake and you couldn't have realised you were being paid too much, it can't be taken back."
          : "This benefit can only be taken back if you misrepresented or failed to report something and that caused it. If you told them and they didn't act, that's their error, and it's for them to prove otherwise.";
      rroute =
        inp.stage === "upheld"
          ? "Say so in the appeal, with when and how you told them. The tribunal decides it afresh."
          : `Say so in the reconsideration${read.rule === "realise" ? " (the council's own review)" : ""}, with ${inp.cause === "theirs" ? "what their mistake was" : "when and how you told them"}. If they say no, it can go to the tribunal.`;
      break;
    case "unclear":
      rstatus =
        read.rule === "realise"
          ? "It depends on whose mistake it was, and whether you could have realised at the time."
          : read.rule === "disclosure"
            ? "It depends on what caused it. Only a change you didn't report, or wrong information you gave, makes it recoverable."
            : "It depends on that benefit's own rules.";
      rroute = "Ask them, in the reconsideration, to say exactly what caused it and what they say you failed to tell them, and when.";
      break;
    case "yes":
      rstatus = "On what you've said, they can take it back.";
      rroute = "Check the dates still: a change you reported partway through cuts the overpayment from the day you told them.";
      break;
  }
  doors.push({
    id: "recover",
    q: "Can they take it back?",
    status: rstatus,
    route: rroute,
    open: read.recover !== "yes",
  });
  const r = read.rate;
  let rateStatus: string;
  if (inp.onBenefit === "no")
    rateStatus = "You're not on benefit, so it's a repayment plan with DWP Debt Management, at what you can afford.";
  else if (r.cap !== null && r.per === "month")
    rateStatus = `From Universal Credit, all deductions together are usually capped at ${money(r.cap)} a month (15% of your standard allowance).${r.over ? ` They're taking ${money(r.taking ?? 0)}, more than that: ask why.` : ""}`;
  else if (r.cap !== null)
    rateStatus = `From this benefit, the usual rate is ${money(r.cap)} a week (${RATES_FROM}).`;
  else if (inp.benefit === "uc") rateStatus = "From Universal Credit, all deductions together are usually capped at 15% of your standard allowance.";
  else rateStatus = "There's a usual rate, set each April, and it can be lowered.";
  const len = howLong(r, "taking");
  doors.push({
    id: "rate",
    q: "How fast?",
    status: rateStatus + (len && read.amount ? ` At ${money(r.taking ?? r.cap ?? 0)} ${per(r)}, ${money(read.amount)} takes ${len}.` : ""),
    route: `Always negotiable, and no deadline. ${
      inp.benefit === "hb"
        ? "Ring the council's benefits service"
        : "Ring DWP Debt Management on 0800 916 0647"
    } with your income and spending. If repaying leaves you short of essentials, ask for a lower rate or a pause.${
      inp.benefit === "uc" || inp.benefit === "newstyle"
        ? " Recovery carries on while a reconsideration is decided, so don't wait for it."
        : ""
    }${
      inp.onBenefit === "no"
        ? " Ignoring it is the one thing to avoid: the DWP can then ask your employer to take it from your pay and, as a last resort since 2026, take it from a bank account."
        : ""
    }`,
    open: true,
  });
  return doors;
}

export type OverLetter = { id: string; title: string; note: string; text: string };

function you(inp: OverInputs): string {
  return inp.benefit === "hb" ? "the council" : "the DWP";
}

export function overLetters(inp: OverInputs, read: OverRead, today = todayISO()): OverLetter[] {
  const out: OverLetter[] = [];
  if (read.kind === "pointer" || read.kind === "fraud") return out;
  const name = benefitName(inp.benefit);
  const amt = read.amount ? money(read.amount) : "[amount]";
  const period =
    isISODate(inp.fromOn) && isISODate(inp.toOn)
      ? ` for ${letterDate(inp.fromOn)} to ${letterDate(inp.toOn)}`
      : "";
  const letterRef = isISODate(inp.letterOn) ? `your letter dated ${letterDate(inp.letterOn)}` : "your overpayment letter";
  const told =
    inp.cause === "theirs"
      ? `The mistake was ${inp.benefit === "hb" ? "the council's" : "the DWP's"}: [say what, for example my earnings were entered twice, or the wrong rent was used]. The information I gave was correct.`
      : inp.toldOn || inp.toldHow
      ? `I told ${you(inp)} about the change${isISODate(inp.toldOn) ? ` on ${letterDate(inp.toldOn)}` : ""}${inp.toldHow.trim() ? ` (${inp.toldHow.trim()})` : ""}.`
      : `I told ${you(inp)} about the change on [date] by [phone / journal / letter / in person].`;

  if (read.kind === "recover" || read.kind === "sum" || read.kind === "late") {
    const lines: string[] = [];
    lines.push(`Re: ${name} overpayment of ${amt}${period}`);
    lines.push("National Insurance number: [your NI number]");
    lines.push("");
    lines.push(
      inp.benefit === "hb"
        ? `I am asking the council to reconsider the decision in ${letterRef} that I was overpaid Housing Benefit and that the overpayment is recoverable.`
        : `I am asking for a mandatory reconsideration of the decision in ${letterRef} that I was overpaid ${name}${read.rule === "disclosure" ? " and that the overpayment is recoverable from me" : ""}.`,
    );
    if (read.kind === "late") {
      lines.push("");
      lines.push(
        "I know this is outside the one-month limit. It is late because [your reason: for example, I was ill, I was caring for someone, I didn't receive the letter, I was waiting for the calculation]. It is within 13 months of the decision, and I ask you to accept it.",
      );
    }
    lines.push("");
    if (read.recover === "maybe-not") {
      lines.push(told);
      if (read.rule === "disclosure") {
        lines.push(
          "The overpayment was therefore caused by official error, not by any misrepresentation or failure to disclose on my part. Under section 71 of the Social Security Administration Act 1992 it is not recoverable from me. If you say I failed to disclose something, please say what, when I should have disclosed it, and how that failure caused the overpayment.",
        );
      } else {
        lines.push(
          "The overpayment was caused by official error. I could not reasonably have realised at the time that I was being overpaid, [because the award letters I received showed the change / I was not told what my entitlement should be / reason]. Under regulation 100 of the Housing Benefit Regulations 2006 it is not recoverable.",
        );
      }
      lines.push("");
    } else if (read.recover === "unclear") {
      lines.push(
        read.rule === "realise"
          ? "Please tell me what caused the overpayment, and whether it arose from an official error. If it did, I say I could not reasonably have realised that I was being overpaid, and it is not recoverable."
          : read.rule === "disclosure"
            ? "Please tell me what caused the overpayment: what you say I misrepresented or failed to disclose, when, and how that caused it. Unless that is shown, the overpayment is not recoverable under section 71 of the Social Security Administration Act 1992."
            : "Please tell me what caused the overpayment.",
      );
      lines.push("");
    }
    if (inp.calc !== "agree") {
      lines.push(
        inp.calc === "disagree"
          ? "I also don't accept the amount. [Say what you think is wrong: for example, the start date, earnings counted in the wrong period, a change counted before it happened.]"
          : "I have not been shown how the amount was worked out, so I don't accept it yet.",
      );
      lines.push(
        "Please send me a schedule of the overpayment, period by period, showing what was paid, what you say should have been paid, and why, together with any record of my contact with you about this change. Please also check whether any underpayment in the same period should be offset.",
      );
      lines.push("");
    }
    lines.push("I will send further evidence when I have the calculation.");
    if (read.rate.cap !== null && inp.benefit === "uc")
      lines.push("Separately, I am contacting DWP Debt Management about the rate of recovery while this is decided.");
    lines.push("");
    lines.push("[Your name]");
    lines.push(`[Your address]`);
    lines.push(letterDate(today));
    out.push({
      id: "mr",
      title: inp.benefit === "hb" ? "Ask the council to look again" : "Mandatory reconsideration",
      note:
        inp.benefit === "uc"
          ? "Put it in your journal, or send it by post and keep a copy. Ask in writing, not only by phone."
          : inp.benefit === "hb"
            ? "Send it to the council's benefits service, and keep a copy and proof of posting."
            : "Send it to the address on the letter, and keep a copy and proof of posting. A phone request counts, but follow it up in writing.",
      text: lines.join("\n"),
    });
  }

  if (read.kind === "appeal") {
    const lines: string[] = [];
    lines.push(`Grounds of appeal: ${name} overpayment of ${amt}${period}`);
    lines.push("");
    if (read.recover === "maybe-not") {
      lines.push(told);
      lines.push(
        read.rule === "realise"
          ? "The overpayment arose from official error and I could not reasonably have realised I was being overpaid, so it is not recoverable (Housing Benefit Regulations 2006, regulation 100)."
          : "The overpayment was caused by official error, not by any misrepresentation or failure to disclose. The Secretary of State has not shown a failure to disclose or that it caused the overpayment, so it is not recoverable (Social Security Administration Act 1992, section 71).",
      );
    } else if (read.rule === "any") {
      lines.push(
        "I do not accept that I was overpaid this amount. [Say what's wrong: the dates, the earnings counted, a change counted before it happened.] I ask the tribunal to decide the correct amount.",
      );
    } else {
      lines.push("[Say why you were not overpaid, or not by this much, or why it isn't recoverable.]");
    }
    lines.push("");
    lines.push("I would like an oral hearing [by phone / video / in person].");
    out.push({
      id: "appeal",
      title: "Your reasons for the appeal",
      note: "Paste this into the online appeal on GOV.UK (or form SSCS1), with a copy of the reconsideration notice. A Universal Credit appeal can only decide whether you were overpaid and how much, not whether they can take it back.",
      text: lines.join("\n"),
    });
  }

  if (read.rule === "any" && (theirSide(inp.cause) || read.hardship)) {
    const lines: string[] = [];
    lines.push(`To: DWP Debt Management`);
    lines.push(`Re: request to waive recovery of a ${name} overpayment of ${amt}`);
    lines.push("National Insurance number: [your NI number]");
    lines.push("");
    lines.push("I am asking you to waive recovery of this overpayment, in whole or in part.");
    if (theirSide(inp.cause)) {
      lines.push("");
      lines.push(
        `It was caused by official error. ${told} I had no reason to think the payments were wrong. Your guidance allows waiver where an overpayment results from official error.`,
      );
    }
    if (read.hardship) {
      lines.push("");
      lines.push(`Repaying it would cause hardship: ${hardshipText(inp)}.`);
    }
    lines.push("");
    lines.push("I enclose a statement of my income and spending. Until you decide, please reduce or suspend recovery.");
    lines.push("");
    lines.push("[Your name]");
    lines.push(letterDate(today));
    out.push({
      id: "waive",
      title: "Ask them to waive it",
      note: "A request, not an appeal, and separate from any reconsideration: send both if both apply. Waivers are rare, so set a rate you can manage too.",
      text: lines.join("\n"),
    });
  }

  {
    const r = read.rate;
    const lines: string[] = [];
    lines.push(inp.benefit === "hb" ? "To: the council's benefits service" : "To: DWP Debt Management");
    lines.push(`Re: rate of recovery of a ${name} overpayment of ${amt}`);
    lines.push("National Insurance number: [your NI number]");
    lines.push("");
    if (inp.onBenefit === "no") {
      lines.push(
        `I am not receiving benefit at the moment. I would like to agree a repayment plan of ${r.afford ? money(r.afford) : "[amount]"} a month, which is what I can afford after essential spending.`,
      );
    } else {
      lines.push(
        `${r.taking ? `You are recovering ${money(r.taking)} ${per(r)}` : "You have told me you will recover this from my benefit"}. I am asking you to reduce this to ${r.afford ? `${money(r.afford)} ${per(r)}` : `[amount] ${per(r)}`}.`,
      );
    }
    if (read.hardship) lines.push(`The current rate would cause hardship: ${hardshipText(inp)}.`);
    lines.push("A statement of my income and spending is attached.");
    if (read.kind === "waiting" || read.kind === "recover" || read.kind === "sum" || read.kind === "late" || read.kind === "appeal")
      lines.push("I have also challenged the decision itself. Please note that agreeing a rate does not mean I accept the overpayment.");
    lines.push("");
    lines.push("[Your name]");
    lines.push(letterDate(today));
    out.push({
      id: "rate",
      title: "Ask for a lower rate",
      note: "Ring 0800 916 0647 first (the council, for Housing Benefit), then send this to confirm. Write out your income and spending before you ring: a free debt adviser (StepChange, National Debtline, Citizens Advice) can help with the figures.",
      text: lines.join("\n"),
    });
  }
  return out;
}

const HARDSHIP_TEXT: Record<Hardship, string> = {
  food: "I can't afford food or heating",
  priority: "I'm behind on rent, council tax or energy",
  health: "the stress is affecting my health",
  kids: "it leaves my children without essentials",
};

export function hardshipText(inp: OverInputs): string {
  const list = inp.hardship.map((h) => HARDSHIP_TEXT[h]);
  if (list.length <= 1) return list[0] ?? "";
  return `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}`;
}

/** Things to do before anything else, when the letter mentions fraud. */
export function fraudSteps(): string[] {
  return [
    "Don't ignore it, and don't panic. A letter about an interview, or a penalty offered instead of prosecution, means it's being treated as possible fraud. Most overpayments aren't.",
    "Before you reply, get free advice: Citizens Advice, a local welfare rights service, or a solicitor (free legal advice is available at an interview under caution at a police station, and you can ask for a solicitor at a DWP one).",
    "Don't accept an administrative penalty, or sign anything admitting the overpayment, before advice. A penalty is added on top of the overpayment.",
    "Collect what shows you told them: journal entries, letters, phone records, the date and the name of anyone you spoke to.",
    "You can still challenge the overpayment decision itself, within a month of its letter. A fraud investigation doesn't stop that clock.",
  ];
}

export type Step = { on: string; title: string; note: string; key?: boolean };

export function remindersOf(inp: OverInputs, read: OverRead, today: string): { on: string; title: string; body: string }[] {
  const out: { on: string; title: string; body: string }[] = [];
  const name = `${benefitName(inp.benefit)} overpayment`;
  const open = inp.calc !== "agree" || read.recover === "maybe-not" || read.recover === "unclear";
  const asking = open && (read.kind === "recover" || read.kind === "sum" || read.kind === "waive" || read.kind === "rate");
  if (asking && read.mrBy && read.mrBy >= today) {
    const early = addDaysISO(read.mrBy, -7);
    if (early > today) out.push({ on: early, title: `${name}: send the reconsideration this week`, body: `The last day is ${letterDate(read.mrBy)}.` });
    out.push({ on: read.mrBy, title: `${name}: last day to ask for a reconsideration`, body: "Send it today if you're challenging the sum or whether they can take it back." });
  }
  if (read.kind === "appeal" && read.appealBy && read.appealBy >= today) {
    const early = addDaysISO(read.appealBy, -7);
    if (early > today) out.push({ on: early, title: `${name}: send the appeal this week`, body: `The last day is ${letterDate(read.appealBy)}.` });
    out.push({ on: read.appealBy, title: `${name}: last day to appeal`, body: "Online on GOV.UK or form SSCS1, with the reconsideration notice." });
  }
  if (read.kind === "waiting" && isISODate(inp.askedOn)) {
    const chase = addDaysISO(inp.askedOn, 56);
    if (chase >= today) out.push({ on: chase, title: `${name}: chase the reconsideration`, body: "Eight weeks on. Ring and ask when to expect the answer." });
  }
  return out;
}

export function overRule(): string {
  return "When a letter says I was overpaid, I treat it as three questions, not one bill: was I overpaid and by how much, can they take it back, and how fast. I ask for the calculation inside the month, I say when I told them, and I agree a rate I can actually manage, whatever the letter proposes.";
}

export function overSummary(inp: OverInputs, read: OverRead, today = todayISO()): string {
  const lines: string[] = [];
  lines.push(`${benefitName(inp.benefit)} overpayment${read.amount ? ` of ${money(read.amount)}` : ""}${inp.what.trim() ? `: ${inp.what.trim()}` : ""}`);
  lines.push(overHeadline(inp, read));
  lines.push("");
  if (read.kind === "fraud") {
    fraudSteps().forEach((s, i) => lines.push(`${i + 1}. ${s}`));
  } else if (read.kind !== "pointer") {
    for (const d of doorsOf(inp, read)) {
      lines.push(`${d.q} ${d.status}`);
      lines.push(`  ${d.route}`);
    }
  }
  const rem = remindersOf(inp, read, today);
  if (rem.length) {
    lines.push("");
    for (const r of rem) lines.push(`${letterDate(r.on)}: ${r.title}`);
  }
  lines.push("");
  lines.push(overRule());
  return lines.join("\n");
}

const REGIONS: OverRegion[] = ["gb", "ni"];
const BENEFIT_IDS: OverBenefit[] = ["uc", "newstyle", "pc", "sp", "pip", "dla", "aa", "legacy", "carers", "hb", "scot", "taxcredits"];
const CAUSES: Cause[] = ["unreported", "reported", "theirs", "wrong", "unknown"];
const YNU: YesNoUnsure[] = ["yes", "no", "unsure"];
const CALCS: Calc[] = ["agree", "disagree", "unseen"];
const STAGES: OverStage[] = ["letter", "asked", "upheld"];
const HOUSEHOLDS: Household[] = ["single-u25", "single", "couple-u25", "couple"];
const HARDSHIPS: Hardship[] = ["food", "priority", "health", "kids"];

function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}
function str(v: unknown): string {
  return typeof v === "string" ? v : "";
}
function date(v: unknown): string {
  return typeof v === "string" && (v === "" || isISODate(v)) ? v : "";
}

/** Read stored inputs defensively: anything malformed falls back to blank. */
export function parseOverInputs(raw: unknown): OverInputs {
  if (!raw || typeof raw !== "object") return BLANK_OVER;
  const v = raw as Record<string, unknown>;
  return {
    what: str(v.what),
    region: oneOf(v.region, REGIONS),
    benefit: oneOf(v.benefit, BENEFIT_IDS),
    amount: str(v.amount),
    fromOn: date(v.fromOn),
    toOn: date(v.toOn),
    letterOn: date(v.letterOn),
    cause: oneOf(v.cause, CAUSES),
    toldHow: str(v.toldHow),
    toldOn: date(v.toldOn),
    realise: oneOf(v.realise, YNU),
    calc: oneOf(v.calc, CALCS),
    fraud: oneOf(v.fraud, YNU),
    onBenefit: oneOf(v.onBenefit, YNU),
    household: oneOf(v.household, HOUSEHOLDS),
    taking: str(v.taking),
    afford: str(v.afford),
    hardship: Array.isArray(v.hardship) ? HARDSHIPS.filter((h) => (v.hardship as unknown[]).includes(h)) : [],
    stage: oneOf(v.stage, STAGES),
    askedOn: date(v.askedOn),
    noticeOn: date(v.noticeOn),
  };
}

/**
 * The worked example: Pat, 72, gets Pension Credit. A small private pension
 * started eleven months ago and Pat rang to report it that week. Payments didn't
 * change. Now a letter says £2,140 was overpaid through "failure to
 * disclose", to be taken at £14.40 a week. The letter is dated ten days before
 * `today`, so the month is always running.
 */
export function overExample(today = todayISO()): OverInputs {
  const letter = addDaysISO(today, -10);
  const start = addMonthsISO(letter, -11);
  return {
    ...BLANK_OVER,
    what: "Pension Credit, after my small work pension started",
    region: "gb",
    benefit: "pc",
    amount: "2140",
    fromOn: start,
    toOn: addDaysISO(letter, -14),
    letterOn: letter,
    cause: "reported",
    toldHow: "by phone to the Pension Service",
    toldOn: addDaysISO(start, 2),
    realise: "no",
    calc: "unseen",
    fraud: "no",
    onBenefit: "yes",
    taking: "14.40",
    afford: "",
    hardship: [],
    stage: "letter",
  };
}
