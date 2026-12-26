/**
 * The read behind "Train Late or Cancelled" (/train).
 *
 * The 07:32 is 22 minutes late into Paddington, again. You mean to claim, the
 * form wants the ticket photo and the departure time, and you're already late
 * for the meeting. Four weeks later the claim has quietly expired. The ORR's
 * own figures, and the government's, put the share of eligible passengers who
 * claim well under half.
 *
 *   - Delay Repay pays whatever caused the delay. Unlike a flight, there's no
 *     "extraordinary circumstances" clause: weather, a signal failure,
 *     trespass, another company's train, all count. The delay is measured at
 *     the station on your ticket, against the timetable (on a strike day,
 *     usually the emergency timetable published the night before).
 *   - Most companies run Delay Repay 15 (from 15 minutes); some Delay Repay 30.
 *     On a single: 25% of the fare for 15–29 minutes, 50% for 30–59, 100% for
 *     60 or more. On a return, each leg counts on its own: 12.5%, 25% and 50%
 *     of the return fare, and 100% of it at two hours or more.
 *   - A season ticket is turned into a per-journey value first: weekly ÷ 10,
 *     monthly ÷ 40, annual ÷ 464, Flexi Season ÷ 16 (most companies), then the
 *     same percentages. At two hours some pay double (the day's return), some
 *     don't, so the tool shows both.
 *   - The claim has to reach the company within 28 days. That clock, not the
 *     cause, is the company's real defence: a claim not made is never paid.
 *   - Didn't travel because the train was cancelled or badly delayed? Then
 *     it's a full refund of the unused ticket with no admin fee, Advance
 *     tickets included (National Rail Conditions of Travel).
 *   - Refused, underpaid or ignored: appeal on the claim form, then complain.
 *     After 40 working days, or a final "deadlock" response, the Rail
 *     Ombudsman takes it, free, within 12 months of that final response.
 *   - Extra costs (a taxi, a missed flight, a hotel) aren't Delay Repay. The
 *     Conditions of Travel limit them, but the Consumer Rights Act 2015 says a
 *     service must be provided with reasonable care and skill, and the
 *     Ombudsman can consider them. A fair ask, not a sure one.
 *
 * The read, checked in order:
 *   1. "refund"    — didn't travel: the fee-free refund of the unused ticket.
 *   2. "under"     — nothing qualifies: every delay was under the threshold.
 *   3. "late"      — something qualified, but every one is past 28 days.
 *   4. "claim"     — not claimed: what each delay is worth, and by when.
 *   5. "wait"      — claimed, inside the month the company aims to settle in.
 *   6. "complain"  — refused, underpaid, or a month of silence: the appeal.
 *   7. "ombudsman" — complained, and 40 working days or a deadlock: escalate.
 *
 * Not legal advice. Pure data and functions, no React, so the read can be
 * checked by a script.
 */

import { formatMoney, parseMoney } from "./worth";
import { actDate, addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";
import { addWorkingDaysISO } from "./repairs";

export { actDate, isISODate, todayISO };

export type Ticket = "" | "single" | "return" | "season";
export type Season = "" | "week" | "month" | "year" | "flexi";
export type Scheme = "" | "dr15" | "dr30" | "unsure";
/** How late at the station on the ticket. */
export type Late = "" | "lt15" | "15to29" | "30to59" | "60to119" | "120plus";
export type Travelled = "" | "yes" | "no";
export type Stage = "" | "none" | "waiting" | "refused" | "underpaid" | "ignored";
/** The reason they gave for refusing or paying less. */
export type Why = "" | "cause" | "late" | "proof" | "minutes" | "other";

export type Journey = {
  /** ISO date of the journey. */
  date: string;
  late: Late;
  /** Optional note: "07:32 Reading to Paddington". */
  note: string;
};

export type TrainInputs = {
  company: string;
  /** Where to where, in a few words: "Reading to Paddington". */
  route: string;
  ticket: Ticket;
  season: Season;
  /** What the ticket cost, as typed: the whole return, or the whole season. */
  price: string;
  scheme: Scheme;
  travelled: Travelled;
  /** For a single: one; a return: outward then back; a season: the log. */
  journeys: Journey[];
  /** Extra costs: a taxi, a missed connection, a hotel, as typed. */
  spent: string;
  spentWhat: string;
  stage: Stage;
  claimedOn: string;
  /** What they paid, when they paid less than due. */
  paid: string;
  why: Why;
  /** ISO date of the appeal or complaint, once made. */
  complainedOn: string;
  /** True when they've sent a final response ("deadlock"). */
  deadlock: boolean;
  finalOn: string;
};

export const BLANK_JOURNEY: Journey = { date: "", late: "", note: "" };

export const BLANK_TRAIN: TrainInputs = {
  company: "",
  route: "",
  ticket: "",
  season: "",
  price: "",
  scheme: "",
  travelled: "",
  journeys: [],
  spent: "",
  spentWhat: "",
  stage: "",
  claimedOn: "",
  paid: "",
  why: "",
  complainedOn: "",
  deadlock: false,
  finalOn: "",
};

/** The most delays the log keeps. */
export const MAX_JOURNEYS = 40;
/** A claim has to reach the company within 28 days of the journey. */
export const CLAIM_DAYS = 28;
/** Companies aim to settle a claim within a month; after that, chase. */
export const SETTLE_MONTHS = 1;
/** The Rail Ombudsman takes a complaint after 40 working days without a final answer. */
export const OMBUDSMAN_WD = 40;
/** ...and within 12 months of the final response. */
export const OMBUDSMAN_MONTHS = 12;
/** Days to ask them to pay within, in the complaint. */
export const PAY_DAYS = 14;

/** Single journeys a season ticket is counted as, at most companies. */
export const DIVISORS: Record<Exclude<Season, "">, number> = {
  week: 10,
  month: 40,
  year: 464,
  flexi: 16,
};

export type RowRead = {
  index: number;
  date: string;
  late: Late;
  /** What this delay is worth. 0 when it doesn't qualify. */
  amount: number;
  /** At two hours on a season: the double amount some companies pay. */
  high: number;
  /** True when it qualifies only under Delay Repay 15. */
  only15: boolean;
  /** True when cut so the ticket doesn't pay back more than it cost. */
  capped: boolean;
  /** ISO date the claim must reach the company by. */
  deadline: string;
  daysLeft: number;
  expired: boolean;
};

export type TrainKind = "refund" | "under" | "late" | "claim" | "wait" | "complain" | "ombudsman";

export type TrainRead = {
  kind: TrainKind;
  price: number;
  /** For a season: the value of one journey. */
  perJourney: number;
  rows: RowRead[];
  /** Still claimable, at the usual rates. */
  open: number;
  /** ...and with the double two-hour rate some companies pay. */
  openHigh: number;
  /** Qualified, but past 28 days. */
  lost: number;
  /** Open amounts that need Delay Repay 15, when the scheme isn't known. */
  open15: number;
  /** The soonest deadline among open rows. "" when none. */
  nextDeadline: string;
  /** For an annual season's log: the last four weeks × 13, if they're typical. */
  yearly: number | null;
  spent: number | null;
  paid: number | null;
  /** Owed beyond what was paid, when underpaid. */
  shortfall: number;
  chaseOn: string;
  ombudsmanFrom: string;
  ombudsmanBy: string;
};

export function priceOf(inp: TrainInputs): number | null {
  const n = parseMoney(inp.price);
  return n !== null && n > 0 ? n : null;
}

/** The value of one journey on a season ticket. */
export function perJourney(inp: TrainInputs, price: number): number {
  if (inp.ticket !== "season" || !inp.season) return 0;
  return price / DIVISORS[inp.season];
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** The share of the base this delay pays. Base is the single fare, the return fare, or a season journey. */
export function shareOf(ticket: Ticket, late: Late): number {
  if (ticket === "return") {
    switch (late) {
      case "15to29":
        return 0.125;
      case "30to59":
        return 0.25;
      case "60to119":
        return 0.5;
      case "120plus":
        return 1;
      default:
        return 0;
    }
  }
  switch (late) {
    case "15to29":
      return 0.25;
    case "30to59":
      return 0.5;
    case "60to119":
    case "120plus":
      return 1;
    default:
      return 0;
  }
}

/** The journeys the read uses: one for a single, two for a return, the log for a season. */
export function journeysOf(inp: TrainInputs): Journey[] {
  const j = inp.journeys.slice(0, MAX_JOURNEYS);
  if (inp.ticket === "single") return j.slice(0, 1);
  if (inp.ticket === "return") return j.slice(0, 2);
  return j;
}

function rowReady(j: Journey): boolean {
  return isISODate(j.date) && Boolean(j.late);
}

/** True when the read has what it needs. */
export function trainReady(inp: TrainInputs): boolean {
  if (!inp.ticket || !inp.travelled) return false;
  if (inp.ticket === "season" && !inp.season) return false;
  if (priceOf(inp) === null) return false;
  if (inp.travelled === "no") return true;
  if (!inp.scheme) return false;
  const rows = journeysOf(inp).filter(rowReady);
  if (rows.length === 0) return false;
  return Boolean(inp.stage);
}

export function readTrain(inp: TrainInputs, today = todayISO()): TrainRead | null {
  if (!trainReady(inp)) return null;
  const price = priceOf(inp) ?? 0;
  const pj = perJourney(inp, price);
  const spentN = parseMoney(inp.spent);
  const paidN = parseMoney(inp.paid);
  const read: TrainRead = {
    kind: "refund",
    price,
    perJourney: round2(pj),
    rows: [],
    open: 0,
    openHigh: 0,
    lost: 0,
    open15: 0,
    nextDeadline: "",
    yearly: null,
    spent: spentN && spentN > 0 ? spentN : null,
    paid: paidN !== null ? paidN : null,
    shortfall: 0,
    chaseOn: "",
    ombudsmanFrom: "",
    ombudsmanBy: "",
  };
  if (inp.travelled === "no") return read;

  const base = inp.ticket === "season" ? pj : price;
  const threshold30 = inp.scheme === "dr30";
  journeysOf(inp).forEach((j, index) => {
    if (!rowReady(j)) return;
    const date = j.date > today ? today : j.date;
    let share = shareOf(inp.ticket, j.late);
    if (threshold30 && j.late === "15to29") share = 0;
    const amount = round2(base * share);
    const high = inp.ticket === "season" && j.late === "120plus" ? round2(base * 2) : amount;
    const deadline = addDaysISO(date, CLAIM_DAYS);
    const daysLeft = Math.round((new Date(`${deadline}T00:00:00`).getTime() - new Date(`${today}T00:00:00`).getTime()) / 86_400_000);
    read.rows.push({
      index,
      date: j.date,
      late: j.late,
      amount,
      high,
      only15: inp.scheme === "unsure" && j.late === "15to29",
      capped: false,
      deadline,
      daysLeft,
      expired: daysLeft < 0,
    });
  });

  // A single or return can't pay back more than it cost: two bad legs of a
  // return stop at the return fare.
  if (inp.ticket !== "season") {
    let left = price;
    for (const r of read.rows) {
      if (r.amount > left) {
        r.amount = round2(left);
        r.capped = true;
      }
      r.high = r.amount;
      left = round2(left - r.amount);
    }
  }
  const paying = read.rows.filter((r) => r.amount > 0);
  const open = paying.filter((r) => !r.expired);
  read.open = round2(open.reduce((s, r) => s + r.amount, 0));
  read.openHigh = round2(open.reduce((s, r) => s + r.high, 0));
  read.lost = round2(paying.filter((r) => r.expired).reduce((s, r) => s + r.amount, 0));
  read.open15 = round2(open.filter((r) => r.only15).reduce((s, r) => s + r.amount, 0));
  read.nextDeadline = open.map((r) => r.deadline).sort()[0] ?? "";
  if (inp.ticket === "season" && inp.season === "year" && paying.length >= 2) {
    const from = addDaysISO(today, -CLAIM_DAYS);
    const recent = paying.filter((r) => r.date >= from && r.date <= today);
    const sum = recent.reduce((s, r) => s + r.amount, 0);
    read.yearly = recent.length >= 2 ? Math.round(sum * 13) : null;
  }

  if (inp.stage === "none") {
    if (paying.length === 0) read.kind = "under";
    else if (open.length === 0) read.kind = "late";
    else read.kind = "claim";
    return read;
  }

  const due = round2(paying.reduce((s, r) => s + r.amount, 0));
  if (inp.stage === "underpaid" && read.paid !== null) read.shortfall = Math.max(0, round2(due - read.paid));
  const claimed = isISODate(inp.claimedOn) ? (inp.claimedOn > today ? today : inp.claimedOn) : "";
  if (claimed) read.chaseOn = addMonthsISO(claimed, SETTLE_MONTHS);

  if (inp.stage === "waiting" && (!claimed || read.chaseOn > today)) {
    read.kind = "wait";
    return read;
  }
  const complained = isISODate(inp.complainedOn) ? (inp.complainedOn > today ? today : inp.complainedOn) : "";
  if (inp.deadlock) {
    read.kind = "ombudsman";
    read.ombudsmanFrom = today;
    const fin = isISODate(inp.finalOn) ? inp.finalOn : complained;
    read.ombudsmanBy = fin ? addMonthsISO(fin, OMBUDSMAN_MONTHS) : "";
    return read;
  }
  if (complained) {
    read.ombudsmanFrom = addWorkingDaysISO(complained, OMBUDSMAN_WD);
    if (read.ombudsmanFrom <= today) {
      read.kind = "ombudsman";
      return read;
    }
  }
  read.kind = "complain";
  return read;
}

function money(n: number): string {
  return formatMoney(n, "£");
}

/** Always to the penny: Delay Repay sums are small, and the pennies are the point. */
export function pence(n: number): string {
  return `£${n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function capital(s: string): string {
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}

export function lateWords(late: Late): string {
  switch (late) {
    case "lt15":
      return "under 15 minutes late";
    case "15to29":
      return "15 to 29 minutes late";
    case "30to59":
      return "30 to 59 minutes late";
    case "60to119":
      return "an hour to two hours late";
    case "120plus":
      return "two hours or more late";
    default:
      return "";
  }
}

function seasonWords(s: Season): string {
  switch (s) {
    case "week":
      return "weekly season ticket";
    case "month":
      return "monthly season ticket";
    case "year":
      return "annual season ticket";
    case "flexi":
      return "Flexi Season ticket";
    default:
      return "season ticket";
  }
}

export function ticketWords(inp: TrainInputs): string {
  if (inp.ticket === "season") return seasonWords(inp.season);
  if (inp.ticket === "return") return "return ticket";
  return "single ticket";
}

function shareWords(inp: TrainInputs, late: Late): string {
  const s = shareOf(inp.ticket, late);
  const pct = `${s * 100}%`.replace(".5%", "½%");
  if (inp.ticket === "season") return `${pct} of the journey value`;
  if (inp.ticket === "return") return `${pct} of the return fare`;
  return `${pct} of the fare`;
}

function companyName(inp: TrainInputs): string {
  return inp.company.trim() || "the train company";
}

function routeWords(inp: TrainInputs): string {
  return inp.route.trim();
}

/** One line per delay that pays: for the claim form or a letter. */
export function rowLines(inp: TrainInputs, read: TrainRead, includeExpired = false): string[] {
  const legs = ["outward", "return"];
  return read.rows
    .filter((r) => r.amount > 0 && (includeExpired || !r.expired))
    .map((r) => {
      const j = journeysOf(inp)[r.index];
      const note = j?.note.trim() ? `, ${j.note.trim()}` : "";
      const leg = inp.ticket === "return" ? ` (${legs[r.index] ?? "journey"})` : "";
      const cap = r.capped ? " (the rest of the fare: the ticket can't pay back more than it cost)" : "";
      return `${letterDate(r.date)}${leg}${note}: ${lateWords(r.late)}, ${shareWords(inp, r.late)}, ${pence(r.amount)}${cap}`;
    });
}

function baseLine(inp: TrainInputs, read: TrainRead): string {
  if (inp.ticket === "season") {
    return `My ${seasonWords(inp.season)} cost ${pence(read.price)}, a journey value of ${pence(read.perJourney)} (the price divided by ${DIVISORS[inp.season as Exclude<Season, "">]}).`;
  }
  return `My ${ticketWords(inp)} cost ${pence(read.price)}.`;
}

function spentPara(inp: TrainInputs, read: TrainRead): string {
  if (!read.spent) return "";
  const what = inp.spentWhat.trim() || "getting to my destination another way";
  return `Separately from Delay Repay, the delay cost me ${pence(read.spent)} (${what}). Under the Consumer Rights Act 2015 the service must be provided with reasonable care and skill, so I'm asking you to reimburse this too. Receipts are attached.`;
}

/** The answer to the reason they gave for refusing or paying less. */
export function whyLine(inp: TrainInputs): string {
  switch (inp.why) {
    case "cause":
      return "You've said the delay was caused by something outside your control. Delay Repay doesn't depend on the cause: compensation is due whatever caused the delay, including weather, trespass, infrastructure faults and other companies' trains.";
    case "late":
      return "You've said the claim was made too late. It was made within 28 days of the journey, as the dates above show, and I have the confirmation of when it was submitted.";
    case "proof":
      return "You've said you couldn't verify my ticket or journey. I've attached the ticket (or the booking confirmation and the card payment), and the delay is shown in the published arrival records for that service.";
    case "minutes":
      return "You've said the delay was shorter than I stated. The delay is measured at the station on my ticket against the timetable, and the arrival records for that service show the time I've given. If you measured from a different station or timetable, please tell me which.";
    case "other":
      return "Please tell me specifically which term of your Delay Repay scheme you're relying on to refuse.";
    default:
      return "";
  }
}

function signOff(lines: string[], ref = "the claim reference") {
  lines.push("");
  lines.push("Thank you,");
  lines.push(`[your name, ${ref}, and how to reach you]`);
}

/** The note for the claim form, or the claim by email or post. */
export function claimMessage(inp: TrainInputs, read: TrainRead): string {
  const lines: string[] = [];
  const route = routeWords(inp);
  if (read.kind === "refund") {
    lines.push("Hello,");
    lines.push("");
    lines.push(`I'm asking for a full refund of my unused ${ticketWords(inp)}${route ? ` (${route})` : ""}, which cost ${pence(read.price)}. My train was cancelled or delayed, so I decided not to travel. Under the National Rail Conditions of Travel, a ticket not used for that reason is refunded in full with no administration fee, whatever its type, Advance tickets included.`);
    lines.push("");
    lines.push("The ticket, or its booking reference, is attached.");
    signOff(lines, "the booking reference");
    return lines.join("\n");
  }
  if (read.kind === "late") {
    lines.push("Hello,");
    lines.push("");
    lines.push(`I'm claiming Delay Repay${route ? ` for ${route}` : ""}, and I know it is past 28 days. [Say why: you were ill, away, or the delay notice came late.] I'm asking you to accept it anyway.`);
    lines.push("");
    lines.push(baseLine(inp, read));
    lines.push("");
    rowLines(inp, read, true).forEach((l) => lines.push(`- ${l}`));
    signOff(lines, "the ticket or booking reference");
    return lines.join("\n");
  }
  lines.push(`Delay Repay claim${route ? `: ${route}` : ""}`);
  lines.push("");
  lines.push(baseLine(inp, read));
  lines.push("");
  rowLines(inp, read).forEach((l) => lines.push(`- ${l}`));
  lines.push("");
  lines.push(`Total: ${pence(read.open)}${read.openHigh > read.open ? ` (${pence(read.openHigh)} if you pay the return value for delays of two hours or more)` : ""}. Please pay it to my card or bank account, not in rail vouchers.`);
  const sp = spentPara(inp, read);
  if (sp) {
    lines.push("");
    lines.push(sp);
  }
  return lines.join("\n");
}

/** The appeal or complaint, when refused, underpaid or ignored. */
export function complaintMessage(inp: TrainInputs, read: TrainRead, today = todayISO()): string | null {
  if (read.kind !== "complain" && read.kind !== "ombudsman") return null;
  const lines: string[] = [];
  lines.push(inp.company.trim() && !/^(the|a|an|my)\s/i.test(inp.company.trim()) ? `Dear ${inp.company.trim()},` : "Hello,");
  lines.push("");
  const on = isISODate(inp.claimedOn) ? ` on ${letterDate(inp.claimedOn)}` : "";
  const route = routeWords(inp);
  const what =
    inp.stage === "refused"
      ? "You refused it."
      : inp.stage === "underpaid"
        ? `You paid ${read.paid !== null ? pence(read.paid) : "less than is due"}.`
        : "I haven't had a reply.";
  lines.push(`This is a complaint about my Delay Repay claim${route ? ` for ${route}` : ""}, made${on}. ${what}`);
  lines.push("");
  lines.push(baseLine(inp, read));
  lines.push("");
  rowLines(inp, read, true).forEach((l) => lines.push(`- ${l}`));
  const due = read.rows.reduce((s, r) => s + r.amount, 0);
  lines.push("");
  const ask = inp.stage === "underpaid" && read.paid !== null ? read.shortfall : due;
  lines.push(
    inp.stage === "underpaid" && read.paid !== null
      ? `That comes to ${pence(due)}, so ${pence(read.shortfall)} is still due.`
      : `That comes to ${pence(due)}.`,
  );
  const w = whyLine(inp);
  if (w && inp.stage !== "ignored") {
    lines.push("");
    lines.push(w);
  }
  const sp = spentPara(inp, read);
  if (sp) {
    lines.push("");
    lines.push(sp);
  }
  lines.push("");
  const by = letterDate(addDaysISO(today, PAY_DAYS));
  lines.push(`Please pay ${pence(ask + (read.spent ?? 0))} by ${by}. If you won't, please send your final response, so I can refer this to the Rail Ombudsman.`);
  signOff(lines);
  return lines.join("\n");
}

/** What to put in the Rail Ombudsman's form. */
export function ombudsmanMessage(inp: TrainInputs, read: TrainRead): string | null {
  if (read.kind !== "ombudsman") return null;
  const co = capital(companyName(inp));
  const lines: string[] = [];
  const claimed = isISODate(inp.claimedOn) ? ` on ${letterDate(inp.claimedOn)}` : "";
  const complained = isISODate(inp.complainedOn) ? ` I complained on ${letterDate(inp.complainedOn)}.` : "";
  const answer = inp.deadlock ? `${co} has sent its final response.` : `${co} has not resolved it in 40 working days.`;
  lines.push(`I claimed Delay Repay from ${companyName(inp)}${claimed}.${complained} ${answer}`);
  lines.push("");
  lines.push(baseLine(inp, read));
  lines.push("");
  rowLines(inp, read, true).forEach((l) => lines.push(`- ${l}`));
  const due = read.rows.reduce((s, r) => s + r.amount, 0);
  lines.push("");
  if (inp.why === "cause") lines.push("They said the cause was outside their control. Their Delay Repay scheme pays whatever the cause.");
  else if (inp.why === "minutes") lines.push("They said the delay was shorter. The arrival records for the service show the time I've given, at the station on my ticket.");
  else if (inp.why === "proof") lines.push("They said they couldn't verify the journey. The ticket and arrival records are attached.");
  else if (inp.why === "late") lines.push("They said the claim was late. It was made within 28 days of the journey.");
  const extra = read.spent ? ` and ${pence(read.spent)} in extra costs the delay caused (${inp.spentWhat.trim() || "receipts attached"})` : "";
  const ask = inp.stage === "underpaid" && read.paid !== null ? read.shortfall : due;
  lines.push(`I'm asking for ${pence(ask)} in Delay Repay${extra}. My claim, their replies and my ticket are attached.`);
  return lines.join("\n");
}

/** The answer's headline: the words printed largest, and spoken. */
export function trainHeadline(inp: TrainInputs, read: TrainRead, today = todayISO()): string {
  switch (read.kind) {
    case "refund":
      return `You didn't travel: ask for all ${money(read.price)} back, with no fee.`;
    case "under":
      return inp.scheme === "dr30" ? "Under 30 minutes on a Delay Repay 30 company: nothing this time." : "Under 15 minutes: nothing this time. Log the next one.";
    case "late":
      return `${pence(read.lost)} qualified, but the 28 days have gone. Ask anyway, with a reason.`;
    case "claim": {
      const n = read.rows.filter((r) => r.amount > 0 && !r.expired).length;
      const left = read.nextDeadline ? Math.round((new Date(`${read.nextDeadline}T00:00:00`).getTime() - new Date(`${today}T00:00:00`).getTime()) / 86_400_000) : 0;
      const when = left <= 0 ? "today" : left === 1 ? "by tomorrow" : left <= 7 ? `within ${left} days` : `by ${actDate(read.nextDeadline)}`;
      return n > 1 ? `Claim ${pence(read.open)} for ${n} delays. The first runs out ${when}.` : `Claim ${pence(read.open)}. It runs out ${when}.`;
    }
    case "wait":
      return read.chaseOn ? `They aim to pay within a month. Chase on ${actDate(read.chaseOn)}.` : "They aim to pay within a month of your claim. Then chase.";
    case "complain":
      if (inp.stage === "underpaid") return read.shortfall > 0 ? `They're ${pence(read.shortfall)} short. Appeal it, with the sum.` : "Appeal it, with the sum shown.";
      if (inp.stage === "refused") return inp.why === "cause" ? "The cause doesn't matter for Delay Repay. Appeal." : "Appeal, then complain. The Ombudsman is free after that.";
      return "A month of silence is a complaint. Send it today.";
    case "ombudsman":
      return "Take it to the Rail Ombudsman. It's free, and binding on them if you accept.";
  }
}

/** One paragraph under the headline: why this, in plain words. */
export function trainBody(inp: TrainInputs, read: TrainRead): string {
  const co = companyName(inp);
  switch (read.kind) {
    case "refund":
      return `When a train is cancelled or delayed and you decide not to travel, the unused ticket is refunded in full with no admin fee, under the National Rail Conditions of Travel. That includes Advance tickets, which are otherwise non-refundable, and it's separate from the April 2026 change that ended refunds on the day of travel for ordinary Anytime and Off-Peak tickets. Ask the retailer you bought it from (the train company's site, or an app such as Trainline), and say the service was disrupted. If only one leg of a return was used, the refund is for the unused part.`;
    case "under":
      return inp.scheme === "dr30"
        ? "On a Delay Repay 30 company, nothing is paid for 15 to 29 minutes. It's worth checking: most companies now pay from 15 minutes, and the scheme is on their Delay Repay page. And if this delay made you miss a connection on the same ticket, the delay counts at the station on your ticket, not where you changed."
        : "Delay Repay starts at 15 minutes at the station on your ticket. If you changed trains, it's how late you got to the end, not how late the first train was, so a missed connection that cost you half an hour counts as half an hour. Realtime Trains shows the actual arrival time of any service.";
    case "late":
      return `Every delay here that paid is now more than 28 days old, so ${co} can refuse. Some accept a late claim with a good reason (you were in hospital, abroad, or nobody told you about the scheme), so the message below asks, and says why. From now on, claim from the platform: most companies' forms work on a phone, and the 28 days is the only defence they need.`;
    case "claim": {
      const unsure = inp.scheme === "unsure" && read.open15 > 0 ? ` ${pence(read.open15)} of this assumes ${co} pays from 15 minutes, as most do; if it's Delay Repay 30, the delays under half an hour pay nothing.` : "";
      const high = read.openHigh > read.open ? ` At two hours or more, some companies pay double on a season (the day's return), which would make it ${pence(read.openHigh)}.` : "";
      return `Delay Repay is paid whatever caused the delay: weather, a signal failure, trespass, another company's train. There's no excuse clause to argue with, only a 28-day clock. Claim each delay on ${co}'s Delay Repay form (or the app you bought from), with a photo of the ticket, and ask for money to your card or bank, not vouchers. The lines below are what each delay is worth and what to put in the form.${unsure}${high}`;
    }
    case "wait":
      return `Train companies aim to settle Delay Repay within a month of the claim, and almost all do: the regulator reports 99% closed within 20 working days. If nothing has come by ${read.chaseOn ? actDate(read.chaseOn) : "then"}, chase it as a complaint, which starts the 40-working-day clock to the Rail Ombudsman.`;
    case "complain": {
      const first =
        inp.stage === "refused"
          ? "First, appeal through the same claim form if it offers one; most do."
          : inp.stage === "underpaid"
            ? "Underpayments are usually a mistake in the sum: the wrong fare, a return treated as a single, or the wrong band."
            : "A claim with no answer after a month is late.";
      const om = read.ombudsmanFrom ? ` If it's still not sorted by ${actDate(read.ombudsmanFrom)} (40 working days from your complaint), the Rail Ombudsman can take it.` : " Note the day you send it: 40 working days later, or sooner if they send a final response, the Rail Ombudsman can take it.";
      return `${first} The message below is the complaint: it sets out each delay, the sum, and the answer to the reason they gave, and asks for a final response if they won't pay.${om}`;
    }
    case "ombudsman":
      return `The Rail Ombudsman is free and independent, and covers every train company in Great Britain. It takes a complaint 40 working days after you complained, or as soon as you have a final ("deadlock") response, and within 12 months of that response${read.ombudsmanBy ? `, so by ${letterDate(read.ombudsmanBy)}` : ""}. If you accept its decision, ${co} has to follow it. Paste the summary below into its online form, with your ticket, the claim and their replies.`;
  }
}

/** What's owed on the day, whatever the scheme says. */
export function onTheDayLines(): string[] {
  return [
    "If your train is cancelled, you can take the next train, including another company's where the ticket allows, without paying more. Ask staff to note it on the ticket.",
    "If the last train is cancelled and you're stranded, the company should help you finish the journey: a replacement bus, a taxi, or a hotel. Ask before paying yourself, and keep the receipt.",
    "A delay that makes you miss a connection on the same ticket counts at the station on your ticket, not where you changed.",
    "On strike days, delays are usually measured against the emergency timetable published the night before, not the normal one.",
  ];
}

/** The standing rule: the reusable part. */
export function trainRule(): string {
  return "My line for trains: fifteen minutes late at my station, I claim it before I leave the platform, every time. The cause doesn't matter; the 28 days do.";
}

/** The plain-text record. */
export function trainSummary(inp: TrainInputs, read: TrainRead, today = todayISO()): string {
  const lines: string[] = [];
  const route = routeWords(inp);
  if (route) lines.push(`${capital(route)}${inp.company.trim() ? ` (${inp.company.trim()})` : ""}`);
  lines.push(trainHeadline(inp, read, today));
  lines.push("");
  lines.push(trainBody(inp, read));
  const om = ombudsmanMessage(inp, read);
  if (om) {
    lines.push("");
    lines.push("For the Rail Ombudsman:");
    lines.push(om);
  }
  const cm = complaintMessage(inp, read, today);
  if (cm) {
    lines.push("");
    lines.push("The complaint:");
    lines.push(cm);
  }
  if (read.kind === "claim" || read.kind === "refund" || read.kind === "late") {
    lines.push("");
    lines.push(read.kind === "refund" ? "The refund request:" : "The claim:");
    lines.push(claimMessage(inp, read));
  }
  const dated = read.rows.filter((r) => r.amount > 0 && !r.expired);
  if (dated.length && read.kind === "claim") {
    lines.push("");
    lines.push("Deadlines:");
    dated.forEach((r) => lines.push(`- ${letterDate(r.date)}: claim by ${letterDate(r.deadline)}`));
  }
  lines.push("");
  lines.push(trainRule());
  return lines.join("\n");
}

const TICKETS: Ticket[] = ["single", "return", "season"];
const SEASONS: Season[] = ["week", "month", "year", "flexi"];
const SCHEMES: Scheme[] = ["dr15", "dr30", "unsure"];
const LATES: Late[] = ["lt15", "15to29", "30to59", "60to119", "120plus"];
const TRAVELLED: Travelled[] = ["yes", "no"];
const STAGES: Stage[] = ["none", "waiting", "refused", "underpaid", "ignored"];
const WHYS: Why[] = ["cause", "late", "proof", "minutes", "other"];

function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}

function str(v: unknown, max = 200): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

function date(v: unknown): string {
  return typeof v === "string" && isISODate(v) ? v : "";
}

function parseJourney(raw: unknown): Journey {
  if (!raw || typeof raw !== "object") return BLANK_JOURNEY;
  const v = raw as Record<string, unknown>;
  return { date: date(v.date), late: oneOf(v.late, LATES), note: str(v.note, 80) };
}

/** Read stored inputs defensively: anything malformed falls back to blank. */
export function parseTrainInputs(raw: unknown): TrainInputs {
  if (!raw || typeof raw !== "object") return BLANK_TRAIN;
  const v = raw as Record<string, unknown>;
  return {
    company: str(v.company, 80),
    route: str(v.route, 120),
    ticket: oneOf(v.ticket, TICKETS),
    season: oneOf(v.season, SEASONS),
    price: str(v.price, 20),
    scheme: oneOf(v.scheme, SCHEMES),
    travelled: oneOf(v.travelled, TRAVELLED),
    journeys: Array.isArray(v.journeys) ? v.journeys.slice(0, MAX_JOURNEYS).map(parseJourney) : [],
    spent: str(v.spent, 20),
    spentWhat: str(v.spentWhat, 120),
    stage: oneOf(v.stage, STAGES),
    claimedOn: date(v.claimedOn),
    paid: str(v.paid, 20),
    why: oneOf(v.why, WHYS),
    complainedOn: date(v.complainedOn),
    deadlock: v.deadlock === true,
    finalOn: date(v.finalOn),
  };
}

/**
 * The worked example: Sam's annual season, Reading to Paddington, £5,104.
 * Five delays in five weeks; the oldest is already past 28 days.
 */
export function trainExample(today = todayISO()): TrainInputs {
  return {
    ...BLANK_TRAIN,
    company: "the train company",
    route: "Reading to London Paddington",
    ticket: "season",
    season: "year",
    price: "£5,104",
    scheme: "dr15",
    travelled: "yes",
    journeys: [
      { date: addDaysISO(today, -34), late: "30to59", note: "07:32 to Paddington" },
      { date: addDaysISO(today, -20), late: "15to29", note: "07:32 to Paddington" },
      { date: addDaysISO(today, -15), late: "30to59", note: "17:48 to Reading" },
      { date: addDaysISO(today, -9), late: "15to29", note: "07:32 to Paddington" },
      { date: addDaysISO(today, -3), late: "60to119", note: "18:15 to Reading" },
    ],
    stage: "none",
  };
}
