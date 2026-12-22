/**
 * The read behind "Phone and Broadband: Can You Leave Without Paying, and
 * What Are You Owed?" (/broadband).
 *
 * A broadband, landline, TV or mobile contract feels like a wall: 24 months,
 * and a fee to get out. Most people who want out never ask, and most who are
 * owed money for a fault never claim it. The read starts from what's
 * happened, because each problem opens a different door, and then puts a
 * number on staying and on leaving.
 *
 *   - A price rise. Since 17 January 2025 (Ofcom's ban on inflation-linked
 *     mid-contract rises), any rise in a new contract has to be set out in
 *     pounds and pence before you sign. A rise that is in the contract (in
 *     pounds, or for older contracts as CPI plus a percentage) gives no right
 *     to leave. A rise that isn't is a change to the contract: the provider
 *     must give at least a month's notice, and you can leave penalty-free
 *     within a month of being told (General Conditions C1, the "contract
 *     modification" exit right). An inflation-linked rise in a contract
 *     signed on or after 17 January 2025 breaks Ofcom's rule.
 *   - Slow broadband. Ofcom's voluntary Broadband Speeds Codes of Practice,
 *     signed by most big providers: a minimum guaranteed speed at the point
 *     of sale; if your speed falls below it, report it, and if the provider
 *     can't fix it within 30 days you can leave penalty-free, with any
 *     landline or TV bought in the same bundle.
 *   - No service, a missed engineer, a late start. Ofcom's voluntary
 *     automatic compensation scheme for landline and broadband (most big
 *     providers; not mobile, satellite or most 4G/5G home broadband). Rates
 *     from 1 April 2026 (search summaries of Ofcom's page and BT, EE and
 *     Virgin Media's own pages, December 2026): £10.34 a day once a fault
 *     isn't fixed after two full working days; £32.31 a missed or late-
 *     cancelled engineer appointment; £6.46 a day for a new service that
 *     starts late. Rates rise each April with CPI; paid within 30 days.
 *   - Just leaving. Out of contract: no exit fee, only the notice period,
 *     and Ofcom's switching rules mean you can't be charged notice beyond the
 *     switch date (One Touch Switch for landline broadband; PAC to 65075 or
 *     STAC to 75075 for mobile). In contract: an early termination charge
 *     that shouldn't exceed what you'd have paid for the rest of the term and
 *     is usually less (providers deduct VAT or costs they save; Ofcom fined EE
 *     in 2018 for working it out on the undiscounted price). Within 14 days
 *     of a contract made online or by phone: the Consumer Contracts
 *     Regulations 2013 cooling-off period.
 *   - A phone on a contract. After the minimum term, a handset bundle often
 *     keeps charging for a phone you've paid off; move to SIM-only. A
 *     separate device plan keeps running if you leave the airtime.
 *   - A complaint going nowhere. From 8 April 2026 (Ofcom's ADR review,
 *     statement July 2025) you can take a complaint to the provider's
 *     ombudsman scheme (the Communications Ombudsman or CISAS) six weeks
 *     after you first raised it, or straight away with a deadlock letter;
 *     eight weeks for complaints raised before then. Free. The
 *     Communications Ombudsman asks for disputes within 12 months of the
 *     deadlock letter.
 *
 * ofcom.org.uk and the schemes' sites were blocked from this environment;
 * the figures are from search summaries where several sources agreed.
 * Pure data and functions, no React, so the read can be checked by a script.
 */

import { addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";
import { addWorkingDaysISO, daysBetween } from "./repairs";

export { isISODate, letterDate, todayISO };

export type Service = "" | "broadband" | "handset" | "simonly";
export type Problem = "" | "price" | "slow" | "down" | "engineer" | "late" | "leave" | "fee" | "complaint";
export type RiseTerms = "" | "pounds" | "inflation" | "no" | "unsure";
export type YesNo = "" | "yes" | "no";
export type Term = "" | "12" | "18" | "24" | "out" | "unsure";

export type BroadbandInputs = {
  service: Service;
  problem: Problem;
  /** The day the current contract started. */
  startOn: string;
  term: Term;
  /** What you pay a month now, as typed. */
  monthly: string;
  /** Price rise: the date of the letter or email. */
  riseNoticeOn: string;
  /** Price rise: the day it takes effect. */
  riseFrom: string;
  /** Price rise: how much more a month. */
  riseAmount: string;
  riseTerms: RiseTerms;
  /** Speed: the minimum guaranteed speed, Mbps. */
  guaranteed: string;
  /** Speed: what you're getting, Mbps. */
  measured: string;
  /** Speed or fault: the day you reported it. */
  reportedOn: string;
  /** Fault: is it fixed? */
  fixed: YesNo;
  fixedOn: string;
  /** Missed appointments, as typed. */
  missed: string;
  /** Late start: the agreed start date. */
  startDue: string;
  /** Late start: the day it actually worked (blank if it still doesn't). */
  startActual: string;
  /** A cheaper deal you've found, a month. */
  newPrice: string;
  /** The exit fee or final bill they've charged. */
  feeAmount: string;
  /** Did you switch (to a new provider) before the bill? */
  switchedOn: string;
  complainedOn: string;
  deadlock: YesNo;
  yourName: string;
  provider: string;
  account: string;
};

export const BLANK_BROADBAND: BroadbandInputs = {
  service: "",
  problem: "",
  startOn: "",
  term: "",
  monthly: "",
  riseNoticeOn: "",
  riseFrom: "",
  riseAmount: "",
  riseTerms: "",
  guaranteed: "",
  measured: "",
  reportedOn: "",
  fixed: "",
  fixedOn: "",
  missed: "",
  startDue: "",
  startActual: "",
  newPrice: "",
  feeAmount: "",
  switchedOn: "",
  complainedOn: "",
  deadlock: "",
  yourName: "",
  provider: "",
  account: "",
};

/** Ofcom's ban on inflation-linked mid-contract price rises in new contracts. */
export const PRICE_RULE_START = "2025-01-17";
/** Automatic compensation, from 1 April 2026. */
export const COMP_REPAIR = 10.34;
export const COMP_MISSED = 32.31;
export const COMP_LATE = 6.46;
export const COMP_RATES_FROM = "2026-04-01";
/** Working days a fault can run before compensation starts. */
export const REPAIR_GRACE_WD = 2;
/** Days the provider has to fix speed below the guarantee. */
export const SPEED_FIX_DAYS = 30;
/** The six-week route to the ombudsman, for complaints from this date. */
export const ADR_SIX_FROM = "2026-04-08";
export const COOLING_OFF_DAYS = 14;
/** A typical SIM-only price, if they don't give one. */
export const SIM_ONLY_GUESS = 10;

export type Note = { tone: "for" | "against" | "plain"; head: string; body: string };

export type BroadbandRead = {
  /** The contract's minimum term ends. */
  endOn: string | null;
  /** In contract today (true), out (false), or not known (null). */
  inContract: boolean | null;
  /** Whole months left, rounded up. */
  monthsLeft: number;
  monthly: number;
  /** The most an exit fee should be: the rest of the term at today's price. */
  feeCeiling: number;
  /** The same with VAT taken off, as many providers do. */
  feeLikely: number;
  /** Still inside 14 days of starting. */
  coolingOff: boolean;
  coolingOffBy: string | null;
  /** A way out without the fee is open, or will be (speed). */
  freeExit: boolean;
  /** Price rise: is there a free way out, and by when? */
  riseExit: boolean;
  riseExitBy: string | null;
  /** An inflation-linked rise in a contract signed after the ban. */
  riseBanned: boolean;
  /** What the rise costs to the end of the term (or a year). */
  riseCost: number;
  riseMonths: number;
  /** Speed: below the guarantee, the 30 days and whether they've passed. */
  belowGuarantee: boolean | null;
  speedFixBy: string | null;
  speedExitNow: boolean;
  /** Compensation owed. */
  compDays: number;
  compFrom: string | null;
  compOwed: number;
  compKind: "" | "repair" | "missed" | "late";
  /** Handset: likely still paying for a phone you own. */
  handsetPaid: boolean;
  /** Leaving: the sums. */
  stayCost: number;
  leaveCost: number;
  saving: number | null;
  /** Complaint: the ombudsman's door. */
  adrFrom: string | null;
  adrWeeks: number;
  adrOpen: boolean;
  feeBilled: number;
  notes: Note[];
};

export function num(s: string): number {
  const n = Number(String(s).replace(/[£,\s]|mbps|mb\/s|a month|\/month|pm/gi, ""));
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : 0;
}

export function money(n: number): string {
  const r = Math.round(n * 100) / 100;
  return `£${r.toLocaleString("en-GB", { minimumFractionDigits: r % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
}

export function broadbandReady(inp: BroadbandInputs): boolean {
  return !!inp.service && !!inp.problem;
}

/** Whole months from today to the end date, rounded up; 0 if past. */
export function monthsTo(today: string, endOn: string): number {
  if (endOn <= today) return 0;
  let m = 0;
  while (addMonthsISO(today, m) < endOn && m < 60) m += 1;
  return m;
}

function d(iso: string | null): string {
  return iso ? letterDate(iso) : "";
}

export function readBroadband(inp: BroadbandInputs, today = todayISO()): BroadbandRead | null {
  if (!broadbandReady(inp)) return null;
  const termMonths = inp.term === "12" || inp.term === "18" || inp.term === "24" ? Number(inp.term) : 0;
  const endOn = isISODate(inp.startOn) && termMonths ? addMonthsISO(inp.startOn, termMonths) : null;
  // For a disputed exit fee, the contract is measured on the day you left.
  const ref = inp.problem === "fee" && isISODate(inp.switchedOn) ? inp.switchedOn : today;
  const inContract = inp.term === "out" ? false : endOn ? endOn > ref : null;
  const monthsLeft = endOn ? monthsTo(ref, endOn) : 0;
  const monthly = num(inp.monthly);
  const feeCeiling = inContract ? monthsLeft * monthly : 0;
  const feeLikely = Math.round((feeCeiling / 1.2) * 100) / 100;
  const coolingOffBy = isISODate(inp.startOn) ? addDaysISO(inp.startOn, COOLING_OFF_DAYS) : null;
  const coolingOff = !!coolingOffBy && today <= coolingOffBy && inp.startOn <= today;

  // Price rise.
  const signedAfterBan = isISODate(inp.startOn) ? inp.startOn >= PRICE_RULE_START : null;
  const riseExit = inp.problem === "price" && inp.riseTerms === "no";
  const riseExitBy = riseExit && isISODate(inp.riseNoticeOn) ? addMonthsISO(inp.riseNoticeOn, 1) : null;
  const riseBanned = inp.problem === "price" && inp.riseTerms === "inflation" && signedAfterBan === true;
  const riseAmt = num(inp.riseAmount);
  const riseStart = isISODate(inp.riseFrom) ? inp.riseFrom : today;
  const riseMonths = inp.problem !== "price" ? 0 : endOn && inContract ? monthsTo(riseStart > today ? riseStart : today, endOn) : 12;
  const riseCost = riseAmt * riseMonths;

  // Speed.
  const g = num(inp.guaranteed);
  const m = num(inp.measured);
  const belowGuarantee = inp.problem === "slow" && g && m ? m < g : null;
  const speedFixBy = inp.problem === "slow" && isISODate(inp.reportedOn) ? addDaysISO(inp.reportedOn, SPEED_FIX_DAYS) : null;
  const speedExitNow = !!speedFixBy && today > speedFixBy && belowGuarantee !== false;

  // Compensation.
  let compDays = 0;
  let compFrom: string | null = null;
  let compOwed = 0;
  let compKind: BroadbandRead["compKind"] = "";
  const fixedLine = inp.service === "broadband";
  if (inp.problem === "down" && fixedLine && isISODate(inp.reportedOn)) {
    compKind = "repair";
    compFrom = addWorkingDaysISO(inp.reportedOn, REPAIR_GRACE_WD);
    const until = inp.fixed === "yes" && isISODate(inp.fixedOn) ? inp.fixedOn : today;
    compDays = Math.max(0, daysBetween(compFrom, until));
    compOwed = compDays * COMP_REPAIR;
  } else if (inp.problem === "engineer" && fixedLine) {
    compKind = "missed";
    const n = Math.max(1, Math.round(num(inp.missed)) || 1);
    compDays = n;
    compOwed = n * COMP_MISSED;
  } else if (inp.problem === "late" && fixedLine && isISODate(inp.startDue)) {
    compKind = "late";
    compFrom = inp.startDue;
    const until = isISODate(inp.startActual) ? inp.startActual : today;
    compDays = Math.max(0, daysBetween(inp.startDue, until));
    compOwed = compDays * COMP_LATE;
  }

  // Handset.
  const handsetPaid = inp.service === "handset" && inContract === false;

  // Leaving.
  const np = num(inp.newPrice);
  const horizon = inContract ? monthsLeft : 12;
  const stayCost = monthly * horizon + (inp.problem === "price" ? riseAmt * Math.min(riseMonths, horizon) : 0);
  const freeExit = coolingOff || riseExit || (inp.problem === "slow" && belowGuarantee !== false && isISODate(inp.reportedOn));
  const leaveCost = (inContract && !freeExit ? feeLikely : 0) + np * horizon;
  const saving = monthly && np ? Math.round((stayCost - leaveCost) * 100) / 100 : null;

  // Complaint.
  const adrWeeks = isISODate(inp.complainedOn) && inp.complainedOn < ADR_SIX_FROM ? 8 : 6;
  const adrFrom = isISODate(inp.complainedOn) ? addDaysISO(inp.complainedOn, adrWeeks * 7) : null;
  const adrOpen = inp.deadlock === "yes" || (!!adrFrom && today >= adrFrom);

  const read: BroadbandRead = {
    endOn,
    inContract,
    monthsLeft,
    monthly,
    feeCeiling,
    feeLikely,
    coolingOff,
    coolingOffBy,
    freeExit,
    riseExit,
    riseExitBy,
    riseBanned,
    riseCost,
    riseMonths,
    belowGuarantee,
    speedFixBy,
    speedExitNow,
    compDays,
    compFrom,
    compOwed,
    compKind,
    handsetPaid,
    stayCost,
    leaveCost,
    saving,
    adrFrom,
    adrWeeks,
    adrOpen,
    feeBilled: num(inp.feeAmount),
    notes: [],
  };
  read.notes = notesOf(inp, read, today);
  return read;
}

function who(inp: BroadbandInputs): string {
  return inp.provider.trim() || "your provider";
}

function capital(s: string): string {
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}

export function broadbandHeadline(inp: BroadbandInputs, read: BroadbandRead): string {
  if (read.coolingOff && inp.problem !== "complaint") {
    return `You're inside the 14-day cooling-off period. Cancel by ${d(read.coolingOffBy)} and there's no exit fee.`;
  }
  switch (inp.problem) {
    case "price":
      if (read.riseBanned) return "An inflation-linked rise in a contract signed after 17 January 2025 breaks Ofcom's rule. Challenge it.";
      if (read.riseExit) {
        return read.riseExitBy ? `A rise that wasn't in your contract lets you leave free. Tell them by ${d(read.riseExitBy)}.` : "A rise that wasn't in your contract lets you leave free, within a month of being told.";
      }
      if (inp.riseTerms === "unsure") return "Find the price-rise clause in your contract first. It decides whether you can leave free.";
      return read.inContract === false
        ? "You're out of contract, so you can leave for nothing but the notice. Switch, or ask for a new deal."
        : `The rise was in your contract, so no free exit. It costs about ${money(read.riseCost)} to the end of the term: weigh that against the exit fee.`;
    case "slow":
      if (read.belowGuarantee === false) return "That's above your minimum guaranteed speed, so the speed code doesn't give you a way out yet.";
      if (!isISODate(inp.reportedOn)) return "Report the speed in writing today. That starts their 30 days to fix it.";
      if (read.speedExitNow) return "Their 30 days are up. If it's still below the guarantee, you can leave without a fee.";
      return `They have until ${d(read.speedFixBy)} to fix it. If they can't, you can leave without a fee.`;
    case "down":
      if (inp.service !== "broadband") return "No automatic compensation for mobile, but you can ask for money back for the days without service.";
      if (!isISODate(inp.reportedOn)) return "Report the fault today. Compensation counts from two working days after you report it.";
      return read.compOwed > 0
        ? `You're owed about ${money(read.compOwed)} in automatic compensation${inp.fixed === "yes" ? "" : " so far, and it's still rising"}.`
        : `Compensation starts if it isn't fixed by the end of ${d(read.compFrom)}: ${money(COMP_REPAIR)} a day after that.`;
    case "engineer":
      if (inp.service !== "broadband") return "Ask for compensation for the missed appointment in writing.";
      return `A missed engineer is ${money(COMP_MISSED)} each. That's ${money(read.compOwed)} for you, paid without asking, if they're in the scheme.`;
    case "late":
      if (inp.service !== "broadband") return "Ask for a credit for each day the service should have been working.";
      return read.compDays > 0
        ? `It started late, so you're owed about ${money(read.compOwed)} (${money(COMP_LATE)} a day)${isISODate(inp.startActual) ? "" : " so far"}.`
        : "If it doesn't start on the agreed day, compensation is £6.46 a day after that.";
    case "fee":
      return read.feeBilled && read.feeCeiling && read.feeBilled > read.feeCeiling + 1
        ? `That's more than the rest of your contract would have cost (${money(read.feeCeiling)}). Ask how they worked it out.`
        : "Ask them to show how the fee was worked out, and check whether you had a free way out.";
    case "complaint":
      if (read.adrOpen) return "You can take it to the ombudsman now. It's free, and if you accept its decision, the provider has to carry it out.";
      return read.adrFrom ? `If it isn't sorted, you can go to the ombudsman from ${d(read.adrFrom)}, or now with a deadlock letter.` : "Put the complaint in writing today. That starts the six weeks to the ombudsman.";
    case "leave":
    default:
      if (read.handsetPaid) return "Your minimum term is over, so you've probably paid off the phone. Go SIM-only and stop paying for it.";
      if (read.inContract === false) return "You're out of contract: no exit fee, and no notice to pay beyond the day you switch.";
      if (read.inContract && read.saving !== null) {
        return read.saving > 0
          ? `Even with the exit fee, leaving saves about ${money(read.saving)} by the end of the term.`
          : `Staying is cheaper by about ${money(-read.saving)}. Ask them to match the deal instead.`;
      }
      return read.inContract ? `The fee is the rest of the contract, not a penalty: at most ${money(read.feeCeiling)}, usually less.` : "Find your contract end date first: it decides whether there's a fee at all.";
  }
}

export function broadbandBody(inp: BroadbandInputs, read: BroadbandRead): string {
  const p = who(inp);
  const ends = read.endOn ? ` Your minimum term ${read.endOn > todayISO() ? "ends" : "ended"} on ${d(read.endOn)}.` : "";
  switch (inp.problem) {
    case "price":
      if (read.riseExit) {
        return `If a provider raises the price in a way your contract didn't set out, that's a change to the contract. It must tell you at least a month ahead, and you can then leave without paying an exit fee, as long as you tell it within a month of the notice. Tell ${p} in writing, and switch: the new provider handles the move.${ends}`;
      }
      if (read.riseBanned) {
        return `Since 17 January 2025, Ofcom's rules say any price rise in a new phone, broadband or TV contract has to be set out in pounds and pence before you sign. A rise worked out from inflation or a percentage isn't allowed in a contract that started after that. Ask ${p} to cancel it, or to let you leave without a fee, and complain if it won't.${ends}`;
      }
      return `A rise written into your contract (in pounds and pence, or for contracts before 17 January 2025, as inflation plus a percentage) is allowed, and it doesn't give you the right to leave free. But it's still a number you can compare: what the rise costs you to the end of the term, against what leaving would cost.${ends}`;
    case "slow":
      return `Most big providers have signed Ofcom's Broadband Speeds Code of Practice. When you bought, they had to give you a minimum guaranteed speed. If your speed falls below it, they have 30 days from your report to fix it. If they can't, you can leave without an exit fee, and that includes a landline or TV you bought in the same bundle. Test on a wired connection, more than once, at different times, and keep the results.${ends}`;
    case "down":
      if (inp.service !== "broadband") {
        return "Ofcom's automatic compensation covers landline and broadband, not mobile. But a service that doesn't work isn't what you paid for. Ask for a credit for the days without it, and if the signal at your home has always been poor, ask to leave without a fee: check the network's own coverage checker, and Ofcom's, for your postcode.";
      }
      return `Most big providers have signed Ofcom's automatic compensation scheme. If your landline or broadband stops working and isn't fixed after two full working days, you get ${money(COMP_REPAIR)} for each day after that until it's fixed, credited without needing to ask. It's voluntary, and doesn't cover satellite or most 4G and 5G home broadband, so if ${p} isn't in it, ask for the same.`;
    case "engineer":
      return `Under Ofcom's automatic compensation scheme, if an engineer doesn't turn up, or cancels with less than 24 hours' notice, you get ${money(COMP_MISSED)} for each missed appointment. It should arrive on your bill within 30 days without you asking. If it doesn't, or ${p} isn't in the scheme, ask in writing.`;
    case "late":
      return `Under the automatic compensation scheme, if a new landline or broadband service doesn't start on the agreed date, you get ${money(COMP_LATE)} for each day of delay. If you're switching, the old provider should keep you connected until the new one is live.`;
    case "fee":
      return `An exit fee isn't a fine. It's meant to cover what the provider loses when you leave early, so it shouldn't be more than you'd have paid for the rest of the contract, and most providers take off VAT or the costs they save, so it's usually less. It should be worked out on the price you actually paid, not the full price before a discount: Ofcom fined EE in 2018 for getting that wrong. And there's no fee at all if you were out of contract, used a free way out (a price rise not in the contract, a speed below the guarantee), or cancelled within 14 days.${ends}`;
    case "complaint":
      return `Every provider has to belong to an ombudsman scheme: the Communications Ombudsman or CISAS. For complaints made since 8 April 2026, you can go to it six weeks after you first complained (eight weeks for older complaints), or straight away if ${p} sends a "deadlock" letter. It's free and independent, and can order an apology, a fix, a refund or compensation. ${capital(p)} has to tell you which scheme it uses.`;
    case "leave":
    default:
      if (read.handsetPaid) {
        return "On a contract that bundles the phone with the airtime, the monthly price usually stays the same after the minimum term, so you keep paying for a phone you already own. Ask to move to SIM-only, with the same provider or another. If your phone is on a separate device plan, that keeps running whatever you do with the airtime.";
      }
      if (read.inContract === false) {
        return "Out of contract, there's no exit fee, only the notice period (often 30 days). And you don't pay notice beyond the switch date: for landline broadband the new provider arranges the switch (One Touch Switch), and for mobile you text PAC to 65075 to keep your number, or STAC to 75075 if you don't need it. Switching takes about a day.";
      }
      return `Leaving early means an exit fee, but it's the rest of the contract, not a penalty, so it's a number you can compare. If the new deal is cheap enough, it can pay for the fee and still leave you ahead. Either way, tell ${p} you're leaving and why: the retention team can often match the price.${ends}`;
  }
}

function notesOf(inp: BroadbandInputs, read: BroadbandRead, today: string): Note[] {
  const n: Note[] = [];
  if (inp.problem === "price") {
    if (inp.riseTerms === "unsure") {
      n.push({
        tone: "plain",
        head: "Where to look.",
        body: "The rise is usually in the summary you were given when you signed (the \"contract summary\"), or in a section called \"price changes\" or \"annual price change\". If it says a fixed amount (\"£3 a month every April\"), or \"CPI plus 3.9%\", it's in the contract. If it says nothing, or only that prices \"may change\", it isn't.",
      });
    }
    if (read.riseExit && read.riseExitBy && today > read.riseExitBy) {
      n.push({
        tone: "against",
        head: "The month may have passed.",
        body: `A month from the notice was ${d(read.riseExitBy)}. Ask anyway, in writing, saying when you saw it: some providers allow it, and if the notice was late or unclear, that's their problem.`,
      });
    }
    if (inp.riseTerms === "inflation" && read.riseBanned === false && isISODate(inp.startOn)) {
      n.push({
        tone: "plain",
        head: "Older contracts can still rise with inflation.",
        body: "The ban covers contracts made from 17 January 2025. A contract signed before then can still go up by CPI plus a set percentage, if it said so.",
      });
    }
    if (inp.riseTerms !== "no" && inp.riseTerms !== "unsure") {
      n.push({
        tone: "for",
        head: "If the letter changes the formula, that's a change.",
        body: "If your contract said one thing (inflation plus a percentage) and the letter says another (a bigger fixed amount), the provider is changing the terms. Ask whether that gives you the right to leave free.",
      });
    }
  }
  if (inp.problem === "slow") {
    n.push({
      tone: "plain",
      head: "Check it's not the wifi.",
      body: "Providers will ask. Test with a cable plugged into the router, other devices off, at a few different times. If the wired speed is fine and only wifi is slow, the code won't help, but a better router position or a mesh unit might.",
    });
    if (!num(inp.guaranteed)) {
      n.push({
        tone: "plain",
        head: "Find the guaranteed figure.",
        body: "It's in the welcome email or contract summary as the \"minimum guaranteed speed\". If you were never given one, that's itself a breach of the code: say so.",
      });
    }
  }
  if (inp.problem === "down" && inp.service === "broadband") {
    n.push({
      tone: "plain",
      head: "The clock starts when you report it.",
      body: "Report the fault as soon as it happens, and keep the reference. Faults that began before 1 April 2026 were paid at the previous year's slightly lower rates. It also doesn't count if the fault is your own equipment, or you missed an appointment.",
    });
    if (read.compDays >= 10) {
      n.push({
        tone: "for",
        head: "A long outage can mean leaving free.",
        body: "If the service keeps failing, it isn't being provided as agreed. Ask to leave without an exit fee as well as the compensation.",
      });
    }
  }
  if (inp.problem === "fee") {
    if (isISODate(inp.switchedOn)) {
      n.push({
        tone: "for",
        head: "No notice charges after you switch.",
        body: `You switched on ${d(inp.switchedOn)}. Under Ofcom's switching rules a provider can't charge you for a notice period that runs past the switch date. Any monthly charge for after that should come off.`,
      });
    }
    n.push({
      tone: "plain",
      head: "Don't just leave it unpaid.",
      body: "An unpaid bill can go to a debt collector and onto your credit file. Pay what isn't in dispute, dispute the rest in writing, and ask them to put collection on hold while the complaint is open.",
    });
  }
  if (inp.service === "handset" && inp.problem !== "leave" && read.inContract) {
    n.push({
      tone: "plain",
      head: "The phone may be a separate loan.",
      body: "If your phone is on its own device plan, leaving the airtime doesn't end it: you keep paying for the phone. If it's one bundled price, the exit fee usually covers both.",
    });
  }
  if (inp.problem === "leave" && read.inContract && !read.coolingOff) {
    n.push({
      tone: "for",
      head: "Check for a free door first.",
      body: "A price rise that wasn't in your contract, broadband below your minimum guaranteed speed for 30 days after reporting it, or being moved to worse terms: each lets you leave without the fee.",
    });
  }
  return n;
}

export type DateLine = { on: string; title: string; body: string };

export function datesOf(inp: BroadbandInputs, read: BroadbandRead, today: string): DateLine[] {
  const out: DateLine[] = [];
  if (read.coolingOff && read.coolingOffBy) out.push({ on: read.coolingOffBy, title: "Cooling-off ends", body: "Cancel by here with no exit fee." });
  if (read.riseExitBy) out.push({ on: read.riseExitBy, title: "Tell them you're leaving", body: "A month from the price-rise notice." });
  if (inp.problem === "price" && isISODate(inp.riseFrom)) out.push({ on: inp.riseFrom, title: "The rise starts", body: "Switch before this to avoid paying it." });
  if (read.speedFixBy) out.push({ on: read.speedFixBy, title: "Their 30 days to fix the speed end", body: "Still below the guarantee? Ask to leave without a fee." });
  if (read.compKind === "repair" && read.compFrom && inp.fixed !== "yes") {
    out.push({ on: read.compFrom, title: "Compensation starts after today", body: `${money(COMP_REPAIR)} for each day it isn't fixed after this.` });
  }
  if (read.compKind && inp.problem !== "late" && inp.fixed === "yes" && isISODate(inp.fixedOn)) {
    out.push({ on: addDaysISO(inp.fixedOn, 30), title: "Compensation should be paid by", body: "30 days after the fix. Not on the bill? Ask." });
  }
  if (read.endOn && read.endOn > today && inp.problem !== "fee") out.push({ on: read.endOn, title: "Minimum term ends", body: "No exit fee from here. Shop around a month before." });
  if (read.adrFrom) out.push({ on: read.adrFrom, title: "Ombudsman from", body: `${read.adrWeeks} weeks after your complaint, if it isn't sorted.` });
  return out.sort((a, b) => (a.on < b.on ? -1 : 1));
}

export function remindersOf(inp: BroadbandInputs, read: BroadbandRead, today: string): DateLine[] {
  const list = datesOf(inp, read, today).filter((r) => r.on >= today);
  if (read.endOn && read.endOn > today) {
    const nudge = addMonthsISO(read.endOn, -1);
    if (nudge >= today) list.push({ on: nudge, title: "Contract ends in a month: compare deals", body: "Out of contract, there's no exit fee." });
  }
  return list.sort((a, b) => (a.on < b.on ? -1 : 1));
}

export type Sum = { label: string; value: string; note?: string };

export function sumsOf(inp: BroadbandInputs, read: BroadbandRead): Sum[] {
  const s: Sum[] = [];
  if (read.endOn) {
    s.push({ label: "Minimum term ends", value: letterDate(read.endOn), note: read.inContract ? `${read.monthsLeft} month${read.monthsLeft === 1 ? "" : "s"} left` : "Out of contract" });
  }
  if (read.inContract && read.monthly && !read.coolingOff) {
    s.push({ label: "Exit fee, at most", value: money(read.feeCeiling), note: `${read.monthsLeft} × ${money(read.monthly)}; about ${money(read.feeLikely)} if they take off VAT` });
  }
  if (inp.problem === "price" && num(inp.riseAmount)) {
    s.push({ label: "What the rise costs", value: money(read.riseCost), note: `${money(num(inp.riseAmount))} a month × ${read.riseMonths} month${read.riseMonths === 1 ? "" : "s"}${read.inContract ? " to the end of the term" : ", over a year"}` });
  }
  if (read.saving !== null && !read.handsetPaid) {
    const horizon = read.inContract ? `${read.monthsLeft} months` : "a year";
    s.push({ label: "Stay", value: money(read.stayCost), note: `over ${horizon}` });
    s.push({ label: "Leave", value: money(read.leaveCost), note: read.inContract && !read.freeExit ? `the new deal plus an exit fee of about ${money(read.feeLikely)}` : inp.problem === "slow" && read.inContract && !read.speedExitNow ? `the new deal, no exit fee if they can't fix it by ${d(read.speedFixBy)}` : "the new deal, no exit fee" });
  }
  if (read.handsetPaid && read.monthly) {
    const sim = num(inp.newPrice) || SIM_ONLY_GUESS;
    if (read.monthly > sim) s.push({ label: "Going SIM-only saves", value: `${money((read.monthly - sim) * 12)} a year`, note: `${money(read.monthly)} now against ${money(sim)}${num(inp.newPrice) ? "" : " (a typical SIM-only price)"}` });
  }
  if (read.compKind && read.compOwed > 0) {
    const label = read.compKind === "repair" ? "Compensation for the fault" : read.compKind === "missed" ? "Compensation for missed appointments" : "Compensation for the late start";
    const unit = read.compKind === "repair" ? COMP_REPAIR : read.compKind === "missed" ? COMP_MISSED : COMP_LATE;
    const what = read.compKind === "missed" ? `appointment${read.compDays === 1 ? "" : "s"}` : `day${read.compDays === 1 ? "" : "s"}`;
    s.push({ label, value: money(read.compOwed), note: `${read.compDays} ${what} × ${money(unit)}` });
  }
  return s;
}

export function stepsOf(inp: BroadbandInputs, read: BroadbandRead, today: string): string[] {
  const s: string[] = [];
  const p = who(inp);
  if (read.coolingOff) {
    s.push(`Cancel in writing by ${d(read.coolingOffBy)}: email, chat with a transcript, or the cancellation form. You may pay for what you used, but there's no exit fee.`);
  }
  switch (inp.problem) {
    case "price":
      if (read.riseExit) {
        s.push(`${read.riseExitBy && today > read.riseExitBy ? "The month has passed, but ask anyway. " : ""}Tell ${p} in writing that you're leaving because of the price change, and that you're using your right to leave without a fee. Do it ${read.riseExitBy ? `by ${d(read.riseExitBy)}` : "within a month of the notice"}.`);
        s.push("Find the new deal and let the new provider arrange the switch. Ask the old one to confirm in writing there's no exit fee.");
      } else if (read.riseBanned) {
        s.push(`Send ${p} the message below: the rise breaks Ofcom's rule for contracts made after 17 January 2025.`);
        s.push("If it doesn't reverse it, make it a formal complaint, and after six weeks take it to the ombudsman.");
      } else if (inp.riseTerms === "unsure") {
        s.push("Find your contract summary (the welcome email, or your online account) and look for the price-change clause.");
      } else {
        s.push("Compare: the rise to the end of the term, against the exit fee plus a new deal. The sums are above.");
        s.push(`Call ${p}'s leaving line and ask what it can do. A quote from another provider helps.`);
      }
      break;
    case "slow":
      if (!isISODate(inp.reportedOn)) s.push("Run three or four wired speed tests over a couple of days, at different times, and screenshot them.");
      s.push(isISODate(inp.reportedOn) ? `Keep testing and keep the results. If it's still below the guarantee on ${d(read.speedFixBy)}, send the exit message below.` : "Report it in writing (the message below), quoting your minimum guaranteed speed. That starts their 30 days.");
      s.push("Let their engineer check the line if they ask: refusing can stop the clock.");
      break;
    case "down":
      if (!isISODate(inp.reportedOn)) s.push(`Report the fault to ${p} today, and get a reference.`);
      s.push(inp.service === "broadband" ? "Check the next bill for the compensation. If it's not there within 30 days of the fix, send the message below." : "Ask for a credit for the days without service, in writing.");
      break;
    case "engineer":
    case "late":
      s.push(inp.service === "broadband" ? "Check the next bill for the compensation. If it isn't there, send the message below." : "Ask for compensation in writing.");
      break;
    case "fee":
      s.push("Ask for the breakdown: months left, the monthly price used, and what was deducted.");
      s.push("Pay what you agree you owe, dispute the rest in writing, and ask them to hold off collection while you do.");
      break;
    case "complaint":
      if (read.adrOpen) {
        s.push("Go to the ombudsman scheme your provider belongs to (it's on their complaints page and should be on your bill): the Communications Ombudsman (commsombudsman.org) or CISAS (cisas.org.uk).");
        s.push("Send your timeline, the provider's replies, bills and screenshots. The text below is a start.");
      } else {
        s.push("Make the complaint in writing, using the word \"complaint\", and keep the date.");
        s.push("Ask for a deadlock letter if they say they can't do any more: it lets you go to the ombudsman straight away.");
      }
      break;
    case "leave":
    default:
      if (read.handsetPaid) {
        s.push(`Ask ${p} to move you to SIM-only, or get a PAC and move to another network. Keep the phone.`);
      } else if (read.inContract === false) {
        s.push(inp.service === "broadband" ? "Sign up with the new provider. It arranges the switch; you don't need to call the old one first." : "Text PAC to 65075 (keeps your number) or STAC to 75075, and give the code to the new network.");
        s.push("Or, before you go, call the old provider's leaving line with the new price: it may beat it.");
      } else {
        s.push(`Before you pay anything, check for a free way out (the note above).`);
        s.push(`Call ${p}'s leaving line with the new price. If it won't match, ask for the exit fee in writing, then decide on the sums.`);
      }
  }
  if (read.inContract && read.endOn && inp.problem !== "leave" && inp.problem !== "fee") s.push(`Put ${d(read.endOn)} in your calendar: that's when the exit fee ends, and when the price usually goes up.`);
  return s;
}

export type Message = { id: string; title: string; note: string; text: string };

function headOf(inp: BroadbandInputs, subject: string): string {
  const acct = inp.account.trim() ? `\nAccount number: ${inp.account.trim()}` : "";
  return `To: ${inp.provider.trim() || "[Provider]"} — customer services / complaints${acct}\n\nSubject: ${subject}\n\nDear Sir or Madam,`;
}

function signOf(inp: BroadbandInputs): string {
  return `Yours faithfully,\n${inp.yourName.trim() || "[Your name]"}`;
}

const SERVICE_WORD: Record<Exclude<Service, "">, string> = {
  broadband: "broadband",
  handset: "mobile",
  simonly: "mobile",
};

export function messagesOf(inp: BroadbandInputs, read: BroadbandRead, today = todayISO()): Message[] {
  const out: Message[] = [];
  const svc = inp.service ? SERVICE_WORD[inp.service] : "service";
  const by = letterDate(addDaysISO(today, 14));

  if (read.coolingOff) {
    out.push({
      id: "cool",
      title: "Cancelling inside 14 days",
      note: "By email or chat, so you have a record. Send it before the cooling-off date.",
      text: `${headOf(inp, "Cancellation within the 14-day cancellation period")}

I am cancelling my ${svc} contract, which I entered into on ${isISODate(inp.startOn) ? letterDate(inp.startOn) : "[date]"}, under the Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013. This is within the 14-day cancellation period.

Please confirm the cancellation, that no early termination charge applies, and how to return any equipment.

${signOf(inp)}`,
    });
  }

  if (inp.problem === "price" && (read.riseExit || read.riseBanned)) {
    out.push(
      read.riseExit
        ? {
            id: "rise-exit",
            title: "Leaving because of the price change",
            note: "Send it inside a month of the notice. Then switch: the new provider can start straight away.",
            text: `${headOf(inp, "Ending my contract following your notice of a price change")}

Your notice of ${isISODate(inp.riseNoticeOn) ? letterDate(inp.riseNoticeOn) : "[date]"} says my price will go up by ${num(inp.riseAmount) ? `${money(num(inp.riseAmount))} a month` : "[amount]"}${isISODate(inp.riseFrom) ? ` from ${letterDate(inp.riseFrom)}` : ""}. My contract did not set out this price rise, so it is a change to my contract that is not to my benefit.

Under Ofcom's General Conditions I am entitled to end the contract within one month of your notice without paying an early termination charge. I am doing so. Please confirm in writing that no early termination charge or other exit fee will be applied, and the final date of service.

${signOf(inp)}`,
          }
        : {
            id: "rise-banned",
            title: "Challenging the rise",
            note: "If they won't reverse it, this becomes your formal complaint.",
            text: `${headOf(inp, "Formal complaint: inflation-linked price rise")}

My contract began on ${isISODate(inp.startOn) ? letterDate(inp.startOn) : "[date]"}. Your notice of ${isISODate(inp.riseNoticeOn) ? letterDate(inp.riseNoticeOn) : "[date]"} raises my price by an amount linked to inflation [or: by a percentage].

Since 17 January 2025, Ofcom's General Conditions require any price rise in a new contract to be set out in pounds and pence at the point of sale. A rise linked to inflation or set as a percentage is not permitted in my contract.

Please cancel the rise and confirm my price will stay at ${read.monthly ? money(read.monthly) : "[current price]"} a month. If you will not, please let me end the contract without an early termination charge. If this isn't resolved I will take it to your ombudsman scheme.

${signOf(inp)}`,
          },
    );
  }

  if (inp.problem === "slow") {
    const ready = isISODate(inp.reportedOn);
    out.push(
      ready
        ? {
            id: "speed-exit",
            title: read.speedExitNow ? "Leaving: speed still below the guarantee" : `Ready for ${d(read.speedFixBy)}: leaving if it isn't fixed`,
            note: read.speedExitNow ? "Attach the speed tests since your first report." : "Don't send it yet. If it's still slow after their 30 days, send it with the tests since your first report.",
            text: `${headOf(inp, "Right to exit under the Broadband Speeds Code of Practice")}

On ${isISODate(inp.reportedOn) ? letterDate(inp.reportedOn) : "[date]"} I reported that my download speed was below the minimum guaranteed speed of ${num(inp.guaranteed) ? `${num(inp.guaranteed)} Mbps` : "[X] Mbps"} you gave me when I took out the contract. More than 30 days have passed, and it is still ${num(inp.measured) ? `around ${num(inp.measured)} Mbps` : "below that"} [tests attached].

Under Ofcom's Broadband Speeds Code of Practice, which you have signed, I am entitled to leave without penalty, including any landline and TV services bought with the broadband. I am doing so. Please confirm that no early termination charge will apply.

${signOf(inp)}`,
          }
        : {
            id: "speed-report",
            title: "Reporting the speed",
            note: "Starts the 30 days. Attach the wired speed tests.",
            text: `${headOf(inp, "Speed below my minimum guaranteed speed")}

When I took out my contract you gave me a minimum guaranteed download speed of ${num(inp.guaranteed) ? `${num(inp.guaranteed)} Mbps` : "[X] Mbps"}. My speed on a wired connection has been ${num(inp.measured) ? `around ${num(inp.measured)} Mbps` : "[Y] Mbps"} [dates and times of the tests attached].

Please treat this as a report under Ofcom's Broadband Speeds Code of Practice. If you can't bring the speed back above the guarantee within 30 days, I'll expect to be able to leave without an early termination charge, including any landline and TV bought with the broadband.

${signOf(inp)}`,
          },
    );
  }

  if (inp.problem === "down" || inp.problem === "engineer" || inp.problem === "late") {
    const fixedLine = inp.service === "broadband";
    const what =
      inp.problem === "down"
        ? `My ${svc} stopped working${isISODate(inp.reportedOn) ? ` and I reported it on ${letterDate(inp.reportedOn)}` : ""}. ${inp.fixed === "yes" && isISODate(inp.fixedOn) ? `It was fixed on ${letterDate(inp.fixedOn)}.` : "It is still not fixed."}`
        : inp.problem === "engineer"
          ? `Your engineer did not come to ${Math.max(1, Math.round(num(inp.missed)) || 1) === 1 ? "the appointment" : `${Math.round(num(inp.missed))} appointments`} on [date(s)] [or cancelled with less than 24 hours' notice].`
          : `My new service was due to start on ${isISODate(inp.startDue) ? letterDate(inp.startDue) : "[date]"}${isISODate(inp.startActual) ? ` and started on ${letterDate(inp.startActual)}` : " and still isn't working"}.`;
    out.push({
      id: "comp",
      title: fixedLine ? "Asking for the compensation" : "Asking for a credit",
      note: fixedLine ? "Only needed if it isn't on your bill within 30 days, or your provider isn't in the scheme." : "Mobile isn't in the automatic scheme, so ask.",
      text: `${headOf(inp, fixedLine ? "Automatic compensation" : "Credit for loss of service")}

${what}

${fixedLine
  ? `Under Ofcom's automatic compensation scheme this comes to ${read.compOwed ? money(read.compOwed) : "[amount]"}${read.compKind === "repair" ? ` (${read.compDays} day${read.compDays === 1 ? "" : "s"} at ${money(COMP_REPAIR)}, after the first two full working days)` : read.compKind === "late" ? ` (${read.compDays} day${read.compDays === 1 ? "" : "s"} at ${money(COMP_LATE)})` : ""}. It hasn't appeared on my bill. Please credit it, or if you're not part of the scheme, please pay the equivalent.`
  : "I paid for a service I couldn't use. Please credit my account for the days without service, and tell me what you are doing to fix it."}${read.compDays >= 10 && inp.problem === "down" ? "\n\nThe service has not been provided as agreed. If it can't be made reliable, I'd like to end the contract without an early termination charge." : ""}

Please reply by ${by}.

${signOf(inp)}`,
    });
  }

  if (inp.problem === "fee") {
    out.push({
      id: "fee",
      title: "Disputing the exit fee or final bill",
      note: "Pay what isn't in dispute. This makes the rest a complaint.",
      text: `${headOf(inp, "Formal complaint: early termination charge / final bill")}

You have charged me ${read.feeBilled ? money(read.feeBilled) : "[amount]"} ${isISODate(inp.switchedOn) ? `after I switched on ${letterDate(inp.switchedOn)}` : "on leaving my contract"}.

Please send me a breakdown: the number of months you have charged for, the monthly price used, and what you deducted for VAT and the costs you no longer bear. An early termination charge should not exceed what I would have paid for the rest of the minimum term at the price I was actually paying${read.feeCeiling ? ` (at most ${money(read.feeCeiling)})` : ""}.${isISODate(inp.switchedOn) ? " I also can't be charged for any notice period after my switch date, under Ofcom's switching rules." : ""} [If it applies: I had the right to leave without a fee because (the price change was not in my contract / my speed was below the minimum guarantee and wasn't fixed within 30 days / I cancelled within 14 days).]

Please don't pass the disputed amount to a collection agency while this complaint is open. Please reply by ${by}.

${signOf(inp)}`,
    });
  }

  if (inp.problem === "complaint" || inp.problem === "price" || inp.problem === "fee") {
    if (read.adrOpen) {
      out.push({
        id: "adr",
        title: "For the ombudsman form",
        note: "Communications Ombudsman or CISAS: the one your provider names. Free.",
        text: `What happened: [two or three sentences, with dates].

When I complained: ${isISODate(inp.complainedOn) ? letterDate(inp.complainedOn) : "[date]"}.${inp.deadlock === "yes" ? " The provider has sent a deadlock letter." : ` More than ${read.adrWeeks} weeks have passed without a resolution.`}

Why I think the provider is wrong: [the rule: the price change wasn't in my contract / the speed was below the minimum guarantee / the fee is more than the rest of the contract / the compensation scheme].

What I want: [cancel the charge / let me leave without a fee / a refund of £X / compensation for the time and trouble].`,
      });
    } else if (inp.problem === "complaint") {
      out.push({
        id: "complaint",
        title: "The formal complaint",
        note: "Use the word \"complaint\". The six weeks start from the first time you raised it.",
        text: `${headOf(inp, "Formal complaint")}

I am making a formal complaint about [what's wrong, with dates].

[What you've already done: calls on (dates), references.]

I would like you to [what would put it right] by ${by}. If you can't resolve it, please send me a deadlock letter so I can take it to your ombudsman scheme.

${signOf(inp)}`,
      });
    }
  }

  if (inp.problem === "leave" && read.handsetPaid) {
    out.push({
      id: "sim",
      title: "Moving to SIM-only",
      note: "By chat or message. Or just get a PAC and move.",
      text: `${headOf(inp, "Move me to a SIM-only tariff")}

My minimum term ${read.endOn ? `ended on ${letterDate(read.endOn)}` : "has ended"}, so I have paid for my handset. Please move me to your best SIM-only tariff with a similar allowance, and confirm I'm no longer paying anything towards the phone. If you can't match ${num(inp.newPrice) ? `${money(num(inp.newPrice))} a month` : "the SIM-only prices on offer elsewhere"}, please send my PAC.

${signOf(inp)}`,
    });
  }

  if (inp.problem === "leave" && read.inContract && !read.handsetPaid && !read.coolingOff) {
    out.push({
      id: "leaving-line",
      title: "What to say to the leaving line",
      note: "A script for the call or chat.",
      text: `I'd like to leave. ${num(inp.newPrice) ? `I've been offered ${money(num(inp.newPrice))} a month elsewhere` : "I've found a cheaper deal elsewhere"}, and I'm paying ${read.monthly ? money(read.monthly) : "[price]"} now.

Can you match it? If not, please tell me the exact early termination charge, how you've worked it out, and confirm it in writing.`,
    });
  }

  return out;
}

export function keepList(inp: BroadbandInputs): string[] {
  const k = [
    "Your contract summary (from when you signed): it has the price, the term, the price-rise terms and any speed guarantee.",
    "Every letter or email about price changes, with the date it arrived.",
    "A note of each call: date, time, name, reference, what they said.",
  ];
  if (inp.problem === "slow") k.push("Wired speed tests with the date and time showing, over several days.");
  if (inp.problem === "down" || inp.problem === "engineer" || inp.problem === "late") k.push("The fault reference and the appointment dates, and each bill after.");
  if (inp.problem === "fee") k.push("The final bill, and proof of the switch date.");
  return k;
}

export function broadbandRule(inp: BroadbandInputs): string {
  if (inp.problem === "down" || inp.problem === "engineer" || inp.problem === "late") return "My line: when it breaks, I report it the same day and get a reference, and I check the next bill for the compensation I'm owed.";
  return "My line: a contract has doors in it. Before I pay to leave, I check for a free one (a price rise not in the contract, a speed below the guarantee, the end of the term), and I put the end date in my calendar the day I sign.";
}

export function broadbandSummary(inp: BroadbandInputs, read: BroadbandRead, today = todayISO()): string {
  const lines: string[] = [broadbandHeadline(inp, read), "", broadbandBody(inp, read)];
  const sums = sumsOf(inp, read);
  if (sums.length) {
    lines.push("", "The sums:");
    for (const s of sums) lines.push(`- ${s.label}: ${s.value}${s.note ? ` (${s.note})` : ""}`);
  }
  if (read.notes.length) {
    lines.push("");
    for (const n of read.notes) lines.push(`- ${n.head} ${n.body}`);
  }
  const steps = stepsOf(inp, read, today);
  if (steps.length) {
    lines.push("", "What to do:");
    steps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
  }
  const dates = datesOf(inp, read, today);
  if (dates.length) {
    lines.push("", "Dates:");
    for (const r of dates) lines.push(`- ${letterDate(r.on)}: ${r.title}`);
  }
  lines.push("", broadbandRule(inp));
  return lines.join("\n");
}

const SERVICES: Service[] = ["", "broadband", "handset", "simonly"];
const PROBLEMS: Problem[] = ["", "price", "slow", "down", "engineer", "late", "leave", "fee", "complaint"];
const RISE_TERMS: RiseTerms[] = ["", "pounds", "inflation", "no", "unsure"];
const YESNO: YesNo[] = ["", "yes", "no"];
const TERMS: Term[] = ["", "12", "18", "24", "out", "unsure"];

function oneOf<T extends string>(v: unknown, list: readonly T[]): T {
  return typeof v === "string" && (list as readonly string[]).includes(v) ? (v as T) : list[0];
}
function str(v: unknown, max = 200): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}
function date(v: unknown): string {
  return typeof v === "string" && isISODate(v) ? v : "";
}

/** Read stored inputs defensively: anything malformed falls back to blank. */
export function parseBroadbandInputs(raw: unknown): BroadbandInputs {
  if (!raw || typeof raw !== "object") return BLANK_BROADBAND;
  const v = raw as Record<string, unknown>;
  return {
    service: oneOf(v.service, SERVICES),
    problem: oneOf(v.problem, PROBLEMS),
    startOn: date(v.startOn),
    term: oneOf(v.term, TERMS),
    monthly: str(v.monthly, 40),
    riseNoticeOn: date(v.riseNoticeOn),
    riseFrom: date(v.riseFrom),
    riseAmount: str(v.riseAmount, 40),
    riseTerms: oneOf(v.riseTerms, RISE_TERMS),
    guaranteed: str(v.guaranteed, 40),
    measured: str(v.measured, 40),
    reportedOn: date(v.reportedOn),
    fixed: oneOf(v.fixed, YESNO),
    fixedOn: date(v.fixedOn),
    missed: str(v.missed, 10),
    startDue: date(v.startDue),
    startActual: date(v.startActual),
    newPrice: str(v.newPrice, 40),
    feeAmount: str(v.feeAmount, 40),
    switchedOn: date(v.switchedOn),
    complainedOn: date(v.complainedOn),
    deadlock: oneOf(v.deadlock, YESNO),
    yourName: str(v.yourName),
    provider: str(v.provider),
    account: str(v.account),
  };
}

/**
 * The worked example: Priya's broadband promised at least 30 Mbps and has
 * been giving about 9 most evenings. Priya reported it three weeks ago, has
 * 14 months left at £34, and has been quoted £24 elsewhere. Read: the speed
 * code's 30 days end in nine days; after that Priya can leave free, and the
 * TV bundle with it, instead of paying an exit fee of up to £476.
 */
export function broadbandExample(today = todayISO()): BroadbandInputs {
  return {
    ...BLANK_BROADBAND,
    service: "broadband",
    problem: "slow",
    startOn: addMonthsISO(today, -10),
    term: "24",
    monthly: "34",
    guaranteed: "30",
    measured: "9",
    reportedOn: addDaysISO(today, -21),
    newPrice: "24",
    yourName: "Priya Shah",
    provider: "Brightline Broadband",
  };
}
