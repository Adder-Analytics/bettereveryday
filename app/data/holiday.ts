/**
 * The read behind "Package Holiday: Changed, Cancelled or Ruined — What Are
 * You Owed?" (/holiday).
 *
 * When a package holiday goes wrong, people get passed between the hotel, the
 * airline and the tour operator, accept a voucher they didn't want, or pay a
 * cancellation fee they didn't owe. The Package Travel and Linked Travel
 * Arrangements Regulations 2018 (UK-wide) answer most of it with one name and
 * one date:
 *
 *   - One name. The organiser (the company that put the package together, or
 *     sold it as one) is responsible for every part of it, whoever actually
 *     runs the hotel or flies the plane (reg 15).
 *   - One date. Before departure, a change gives you a choice; during the
 *     holiday, a fault gives you a remedy; after it, a claim.
 *
 * The rules used here:
 *
 *   - Price rises (reg 10). Only if the contract expressly allows them, only
 *     for passenger transport fuel, taxes and fees set by third parties, or
 *     exchange rates, and only with notice, a justification and a calculation
 *     at least 20 days before departure. Over 8% of the total price, you can
 *     cancel instead (reg 10(4), reg 11).
 *   - Changes (reg 11). Minor changes are allowed if the contract says so.
 *     A significant change to a main characteristic (dates, the hotel or its
 *     location or standard, flight times that eat into the holiday, the
 *     destination), or a price rise over 8%: you can accept, take a
 *     substitute, or end the contract with no fee and a full refund within
 *     14 days. The organiser sets a reasonable deadline and must say what
 *     happens if you don't reply.
 *   - The organiser cancels. Full refund within 14 days, plus compensation,
 *     unless it was too few bookings and you were told in time (20 days
 *     before a trip of more than six days, 7 days for two to six, 48 hours
 *     for shorter), or unavoidable and extraordinary circumstances. A
 *     voucher or credit note is an offer; the right is to money.
 *   - You cancel (reg 12). At any time before departure, for a termination
 *     fee that has to be reasonable (justified on request), or with no fee
 *     and a full refund within 14 days if unavoidable and extraordinary
 *     circumstances at or near the destination significantly affect the
 *     holiday or getting there (FCDO advice against travel is the usual
 *     test). You can instead transfer the booking to someone else, on
 *     reasonable notice at least 7 days before departure, paying only the
 *     actual extra costs.
 *   - It goes wrong (regs 15–16). Tell the organiser or its rep without undue
 *     delay. The organiser must put it right; if not, an appropriate price
 *     reduction for the affected period and compensation, including for
 *     loss of enjoyment, unless the organiser proves it was your fault, an
 *     unconnected third party's, or unavoidable and extraordinary. If you
 *     can't get home because of such circumstances, up to three nights'
 *     accommodation at the organiser's cost.
 *   - Insolvency (reg 19 onward). Every organiser must protect what you've
 *     paid: ATOL for flight-inclusive packages sold in the UK, a bond,
 *     insurance or a trust otherwise. Card routes on top: section 75 of the
 *     Consumer Credit Act 1974 (credit card, item over £100 up to £30,000),
 *     chargeback for debit cards (card scheme rules, not law).
 *   - Time limits: six years for a contract claim in England and Wales (five
 *     in Scotland); three years for illness or injury.
 *   - The Package Travel (Amendment) Regulations 2026 (SI 2026/455) abolish
 *     "linked travel arrangements" and widen what counts as a package; they
 *     were reported as coming into force in April 2027. Not used in the
 *     read yet.
 *
 * legislation.gov.uk, gov.uk and the trade bodies' sites were blocked from
 * this environment; the rules are from search summaries of the regulations'
 * text and the EU directive they implement (2015/2302).
 * Pure data and functions, no React, so the read can be checked by a script.
 */

import { addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";
import { daysBetween } from "./repairs";

export { isISODate, letterDate, todayISO };

export type Booking = "" | "package" | "separate" | "flightonly" | "unsure";
export type Problem = "" | "price" | "change" | "cancelled" | "wecancel" | "bad" | "refund" | "bust";
export type YesNo = "" | "yes" | "no";
export type Pay = "" | "credit" | "debit" | "other";
export type ChangeKind = "" | "hotel" | "flight" | "dates" | "downgrade" | "minor";
export type CancelReason = "" | "numbers" | "circumstances" | "none";
export type WhyCancel = "" | "fcdo" | "disaster" | "ill" | "personal";
export type BadKind = "" | "hotel" | "missing" | "ill" | "stranded" | "other";
export type Severity = "" | "minor" | "spoiled" | "unusable";
export type ToldRep = "" | "yes" | "no" | "norep";

export type HolidayInputs = {
  booking: Booking;
  problem: Problem;
  /** Does the package include a flight? (ATOL.) */
  hasFlight: YesNo;
  departOn: string;
  returnOn: string;
  /** The total price of the package, as typed. */
  total: string;
  pay: Pay;
  /** Price rise: the surcharge and the date of the notice. */
  surcharge: string;
  surchargeOn: string;
  /** Change: what changed, when they told you, and their reply-by date. */
  changeKind: ChangeKind;
  changeOn: string;
  replyBy: string;
  /** Cancelled by them, or by you: the day it was cancelled. */
  cancelledOn: string;
  cancelReason: CancelReason;
  voucher: YesNo;
  /** You cancel: why, and the fee they quote. */
  whyCancel: WhyCancel;
  feeQuoted: string;
  /** It went wrong. */
  badKind: BadKind;
  nightsAffected: string;
  severity: Severity;
  toldRep: ToldRep;
  extraCosts: string;
  complainedOn: string;
  yourName: string;
  company: string;
  bookingRef: string;
};

export const BLANK_HOLIDAY: HolidayInputs = {
  booking: "",
  problem: "",
  hasFlight: "",
  departOn: "",
  returnOn: "",
  total: "",
  pay: "",
  surcharge: "",
  surchargeOn: "",
  changeKind: "",
  changeOn: "",
  replyBy: "",
  cancelledOn: "",
  cancelReason: "",
  voucher: "",
  whyCancel: "",
  feeQuoted: "",
  badKind: "",
  nightsAffected: "",
  severity: "",
  toldRep: "",
  extraCosts: "",
  complainedOn: "",
  yourName: "",
  company: "",
  bookingRef: "",
};

/** A surcharge over this share of the price lets you cancel free. */
export const SURCHARGE_EXIT_PCT = 8;
/** No surcharge can be notified later than this many days before departure. */
export const SURCHARGE_CUTOFF_DAYS = 20;
/** Refunds are due within this many days of the contract ending. */
export const REFUND_DAYS = 14;
/** A transfer to someone else needs at least this much notice. */
export const TRANSFER_DAYS = 7;
/** Section 75 range (the cash price of the item). */
export const S75_MIN = 100;
export const S75_MAX = 30000;
/** Chargeback windows are usually about this long from the service date. */
export const CHARGEBACK_DAYS = 120;
/** Up to this many nights' accommodation if you can't get home. */
export const STRANDED_NIGHTS = 3;

/** A starting range for a price reduction, by how bad it was. Not a rule. */
export const REDUCTION: Record<Exclude<Severity, "">, [number, number]> = {
  minor: [0.1, 0.25],
  spoiled: [0.25, 0.5],
  unusable: [0.5, 1],
};

export type Note = { tone: "for" | "against" | "plain"; head: string; body: string };

export type HolidayRead = {
  /** Package rules apply (true), don't (false), or probably do (null: unsure). */
  isPackage: boolean | null;
  nights: number;
  daysToGo: number | null;
  started: boolean;
  over: boolean;
  total: number;
  /** Price rise. */
  surcharge: number;
  surchargePct: number;
  surchargeTooLate: boolean;
  surchargeExit: boolean;
  /** Change: significant, so you choose. */
  significant: boolean;
  /** A free cancellation with a full refund is open. */
  freeCancel: boolean;
  /** The refund date, if the contract ended (or would, today). */
  refundBy: string | null;
  refundLate: boolean;
  /** Cancelled by them: is compensation due on top? */
  compDue: boolean | null;
  noticeNeeded: number;
  noticeGiven: number | null;
  /** You cancel. */
  uec: boolean;
  canTransfer: boolean;
  transferBy: string | null;
  fee: number;
  feePct: number;
  /** Went wrong. */
  perNight: number;
  affected: number;
  reductionLow: number;
  reductionHigh: number;
  extra: number;
  /** Card routes. */
  s75: boolean;
  chargeback: boolean;
  chargebackBy: string | null;
  atol: boolean | null;
  /** The last day to start a court claim. */
  claimBy: string | null;
  injuryBy: string | null;
  notes: Note[];
};

export function num(s: string): number {
  const n = Number(String(s).replace(/[£,\s]|nights?/gi, ""));
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : 0;
}

export function money(n: number): string {
  const r = Math.round(n * 100) / 100;
  return `£${r.toLocaleString("en-GB", { minimumFractionDigits: r % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
}

function round(n: number): number {
  return Math.round(n);
}

function d(iso: string | null): string {
  return iso ? letterDate(iso) : "";
}

export function holidayReady(inp: HolidayInputs): boolean {
  if (!inp.booking) return false;
  if (inp.booking === "separate" || inp.booking === "flightonly") return true;
  return !!inp.problem;
}

/** Days of notice a too-few-bookings cancellation needs, by trip length. */
export function noticeFor(nights: number): number {
  if (nights > 6) return 20;
  if (nights >= 2) return 7;
  return 2;
}

export function readHoliday(inp: HolidayInputs, today = todayISO()): HolidayRead | null {
  if (!holidayReady(inp)) return null;
  const isPackage = inp.booking === "package" ? true : inp.booking === "unsure" ? null : false;
  const hasDepart = isISODate(inp.departOn);
  const nights = hasDepart && isISODate(inp.returnOn) ? Math.max(0, daysBetween(inp.departOn, inp.returnOn)) : 0;
  const daysToGo = hasDepart ? daysBetween(today, inp.departOn) : null;
  const started = hasDepart && inp.departOn <= today;
  const over = isISODate(inp.returnOn) ? inp.returnOn < today : false;
  const total = num(inp.total);
  const p = inp.problem;

  // Price rise.
  const surcharge = p === "price" ? num(inp.surcharge) : 0;
  const surchargePct = total && surcharge ? Math.round((surcharge / total) * 1000) / 10 : 0;
  const surchargeTooLate = p === "price" && hasDepart && isISODate(inp.surchargeOn) && daysBetween(inp.surchargeOn, inp.departOn) < SURCHARGE_CUTOFF_DAYS;
  const surchargeExit = p === "price" && surchargePct > SURCHARGE_EXIT_PCT;

  // Change.
  const significant = p === "change" && !!inp.changeKind && inp.changeKind !== "minor";

  // You cancel.
  const uec = p === "wecancel" && (inp.whyCancel === "fcdo" || inp.whyCancel === "disaster");
  const transferBy = hasDepart ? addDaysISO(inp.departOn, -TRANSFER_DAYS) : null;
  const canTransfer = p === "wecancel" && !uec && !!transferBy && today <= transferBy;
  const fee = p === "wecancel" ? num(inp.feeQuoted) : 0;
  const feePct = total && fee ? Math.round((fee / total) * 100) : 0;

  // Cancelled by them: compensation on top?
  const noticeNeeded = noticeFor(nights || 7);
  const noticeGiven = p === "cancelled" && hasDepart && isISODate(inp.cancelledOn) ? daysBetween(inp.cancelledOn, inp.departOn) : null;
  let compDue: boolean | null = null;
  if (p === "cancelled") {
    if (inp.cancelReason === "circumstances") compDue = false;
    else if (inp.cancelReason === "numbers") compDue = noticeGiven === null ? null : noticeGiven < noticeNeeded;
    else if (inp.cancelReason === "none") compDue = true;
  }

  const freeCancel =
    p === "cancelled" || p === "refund" || uec || significant || (surchargeExit && !surchargeTooLate);

  // The refund date.
  let refundBy: string | null = null;
  if ((p === "cancelled" || p === "refund" || (p === "wecancel" && uec)) && isISODate(inp.cancelledOn)) {
    refundBy = addDaysISO(inp.cancelledOn, REFUND_DAYS);
  } else if ((p === "wecancel" && uec) || significant || surchargeExit) {
    refundBy = addDaysISO(today, REFUND_DAYS);
  }
  const refundLate = (p === "cancelled" || p === "refund" || (p === "wecancel" && uec)) && !!refundBy && isISODate(inp.cancelledOn) && refundBy < today;

  // Went wrong.
  const nightsAff = p === "bad" ? Math.round(num(inp.nightsAffected)) : 0;
  const affected = nights ? Math.min(nightsAff, nights) : nightsAff;
  const perNight = total && nights ? total / nights : 0;
  const share = inp.severity ? REDUCTION[inp.severity] : null;
  const reductionLow = share && perNight ? round(perNight * affected * share[0]) : 0;
  const reductionHigh = share && perNight ? round(perNight * affected * share[1]) : 0;
  const extra = p === "bad" ? num(inp.extraCosts) : 0;

  // Card routes.
  const s75 = inp.pay === "credit" && total > S75_MIN && total <= S75_MAX;
  const chargeback = inp.pay === "debit";
  const serviceDate = p === "bad" && isISODate(inp.returnOn) ? inp.returnOn : hasDepart ? inp.departOn : null;
  const chargebackBy = chargeback && serviceDate ? addDaysISO(serviceDate, CHARGEBACK_DAYS) : null;
  const atol = inp.hasFlight === "yes" ? true : inp.hasFlight === "no" ? false : null;

  const endDate = isISODate(inp.returnOn) ? inp.returnOn : hasDepart ? inp.departOn : null;
  const claimBy = endDate && p === "bad" ? addMonthsISO(endDate, 72) : null;
  const injuryBy = endDate && p === "bad" && inp.badKind === "ill" ? addMonthsISO(endDate, 36) : null;

  const read: HolidayRead = {
    isPackage,
    nights,
    daysToGo,
    started,
    over,
    total,
    surcharge,
    surchargePct,
    surchargeTooLate,
    surchargeExit,
    significant,
    freeCancel,
    refundBy,
    refundLate,
    compDue,
    noticeNeeded,
    noticeGiven,
    uec,
    canTransfer,
    transferBy,
    fee,
    feePct,
    perNight,
    affected,
    reductionLow,
    reductionHigh,
    extra,
    s75,
    chargeback,
    chargebackBy,
    atol,
    claimBy,
    injuryBy,
    notes: [],
  };
  read.notes = notesOf(inp, read, today);
  return read;
}

function who(inp: HolidayInputs): string {
  return inp.company.trim() || "the company";
}

function capital(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const CHANGE_WORD: Record<Exclude<ChangeKind, "">, string> = {
  hotel: "a different hotel or resort",
  flight: "flight times that cut into the holiday",
  dates: "different dates",
  downgrade: "a lower standard of room, board or hotel",
  minor: "a small change",
};

export function holidayHeadline(inp: HolidayInputs, read: HolidayRead): string {
  if (read.isPackage === false) {
    return inp.booking === "flightonly"
      ? "A flight on its own isn't a package. The flight rules apply instead."
      : "Booked separately, it isn't a package, so each part stands on its own terms.";
  }
  switch (inp.problem) {
    case "price":
      if (read.surchargeTooLate) return "Too late: no surcharge is allowed within 20 days of departure.";
      if (read.surchargeExit) return `That's a ${read.surchargePct}% rise. Over 8%, you can cancel for a full refund instead.`;
      if (read.surchargePct) return `A ${read.surchargePct}% rise: under 8%, so you can't cancel free, but they have to show the sum.`;
      return "A surcharge is only allowed if your contract says so, for a few reasons, with the sum shown.";
    case "change":
      if (inp.changeKind === "minor") return "A small change is allowed if the contract says so. But check it really is small.";
      if (read.significant)
        return `That's a significant change, so it's your choice: accept it, take an alternative, or cancel for a full refund${read.total ? ` of ${money(read.total)}` : ""}.`;
      return "If a main part of the holiday changes, you can cancel for a full refund instead of accepting it.";
    case "cancelled":
      if (read.refundLate) return `They cancelled, so the refund was due by ${d(read.refundBy)}. It's late.`;
      return `They cancelled, so you're owed a full refund${read.total ? ` of ${money(read.total)}` : ""}${read.refundBy ? ` by ${d(read.refundBy)}` : " within 14 days"}${read.compDue ? ", and compensation on top" : ""}. A voucher is optional.`;
    case "wecancel":
      if (read.uec) return `With the destination affected, you can cancel with no fee and get everything back${read.refundBy ? ` by ${d(read.refundBy)}` : " within 14 days"}.`;
      if (read.canTransfer) return "Before you pay the fee: you can give the holiday to someone else instead.";
      return read.fee ? `The fee has to be reasonable, and they have to justify ${money(read.fee)} if you ask.` : "Cancelling for your own reasons costs a fee, but it has to be reasonable and justified.";
    case "bad":
      if (read.started && !read.over) return "Tell the rep today, in writing. They have to put it right, and a claim later depends on it.";
      if (read.reductionHigh)
        return `A fair price reduction looks like ${money(read.reductionLow)} to ${money(read.reductionHigh)}, plus compensation for the spoiled time.`;
      return "You're owed a price reduction for the days it was wrong, and compensation, from the company you booked with.";
    case "refund":
      return read.refundLate
        ? `The refund was due by ${d(read.refundBy)}. Ask once in writing, then go to your card provider.`
        : `The refund is due${read.refundBy ? ` by ${d(read.refundBy)}` : " within 14 days of cancelling"}, in money. You don't have to take a voucher.`;
    case "bust":
    default:
      if (read.atol) return "With a flight in it, your package should be ATOL protected: you get your money back, or home.";
      return "Every package has to be protected against the company going bust. Find out by whom.";
  }
}

export function holidayBody(inp: HolidayInputs, read: HolidayRead): string {
  const c = who(inp);
  if (read.isPackage === false) {
    return inp.booking === "flightonly"
      ? "If the flight was cancelled or delayed, the airline owes you a refund or rerouting and, often, fixed compensation of up to £520. That's a different set of rules, with its own tool. If you also booked a hotel separately, its own cancellation terms apply, and a card payment may still help."
      : "When the flight and the hotel are booked separately, from different companies, each is its own contract. The airline answers for the flight (with the flight rules on cancellations and delays), and the hotel for the room, on its own cancellation terms. Nobody is responsible for the whole trip. If you paid by card, section 75 or chargeback can still reach a part that went wrong.";
  }
  const unsure = read.isPackage === null ? " (If it's a package: see the note on how to tell.)" : "";
  switch (inp.problem) {
    case "price":
      return `A package price can only go up after you've booked if your contract says it can, and only because of fuel for the flight, taxes or fees set by someone else (like airport or tourist taxes), or exchange rates. ${capital(c)} has to tell you clearly, with the reason and the calculation, at least 20 days before you go. If the rise is more than 8% of the price, you can cancel and get everything back within 14 days. And if those costs fall, the contract has to give you a reduction too.${unsure}`;
    case "change":
      return `Before you travel, ${c} can make small changes if the contract allows them. But if it changes a main part of the holiday (the dates, the hotel or where it is, its standard, the destination, flight times that cost you holiday), you choose: accept it, take an alternative they offer (with money back if it's worth less), or end the contract with no fee and a full refund within 14 days. They have to give you a reasonable time to decide, and tell you what happens if you don't reply. You may be owed compensation as well, unless the change was forced by circumstances nobody could avoid.${unsure}`;
    case "cancelled":
      return `When the organiser cancels a package, you get a full refund of everything you paid within 14 days. You can be offered a voucher or a different holiday, but you don't have to take either: the right is to your money. On top of that, you're owed compensation unless they cancelled because too few people booked and told you in time, or because of unavoidable and extraordinary circumstances (a hurricane, a war, an outbreak).${unsure}`;
    case "wecancel":
      if (read.uec) {
        return `You can cancel a package at any time before you go. Normally that costs a fee. But if unavoidable and extraordinary circumstances at or near the destination significantly affect the holiday or getting there, there's no fee at all, and everything you paid comes back within 14 days. The Foreign, Commonwealth and Development Office advising against travel to where you're going is the usual test.${unsure}`;
      }
      return `You can cancel a package at any time before you go, for a fee. The fee can be a standard scale set by how close to departure you cancel, but it has to be reasonable, reflecting what ${c} saves and can resell, and they have to justify it if you ask. Two things usually beat paying it: transferring the booking to someone else (allowed with reasonable notice, at least 7 days before departure, for the actual extra costs only), and, if you're cancelling because of illness, your travel insurance.${unsure}`;
    case "bad":
      return `${capital(c)} is responsible for every part of the package, whoever runs the hotel or flies the plane, so don't let the hotel or the airline pass you on. If something isn't as booked, tell their rep (or ${c}) as soon as you can, ideally in writing. They have to put it right. If they don't, or can't, you're owed a price reduction for the time it was wrong, and compensation for what it cost you, including the spoiled holiday itself, unless they can prove it was your fault or something nobody could have avoided.${unsure}`;
    case "refund":
      return `Whenever a package is ended with a right to a full refund (they cancelled, a significant change, a big surcharge, or trouble at the destination), the money is due within 14 days. A voucher or credit note is only an offer. If it's late, ask once in writing with a date, and if it still doesn't come, your card provider can often get it back instead.${unsure}`;
    case "bust":
    default:
      return `Every company selling packages has to protect what you've paid if it goes bust. For a package with a flight sold in the UK that's ATOL, run by the Civil Aviation Authority: if you're abroad you get home, and if you haven't gone you get your money back. Without a flight, it's a bond, insurance or a trust (ABTA members are covered by ABTA's scheme). And if you paid by card, the card provider is a second route.${unsure}`;
  }
}

function notesOf(inp: HolidayInputs, read: HolidayRead, today: string): Note[] {
  const n: Note[] = [];
  const p = inp.problem;
  if (read.isPackage === null) {
    n.push({
      tone: "plain",
      head: "How to tell if it's a package.",
      body: "It is if you booked a flight and a hotel (or a hire car, or another part that's a big share of the trip) together, from one company, at one time or for one price, or it was sold as a holiday or package. It also counts if one site passed your details to another and you booked the second part within 24 hours. Two bookings on two sites, on different days, usually aren't. From 2027 the rules widen what counts.",
    });
  }
  if (p === "price") {
    if (read.surchargeTooLate) {
      n.push({ tone: "for", head: "The 20 days are a hard line.", body: "No price rise can be notified later than 20 days before departure, whatever the contract says. Refuse to pay it." });
    }
    n.push({
      tone: "plain",
      head: "Ask for the calculation.",
      body: "The notice has to say why the price is going up and how it was worked out. A round figure with \"rising costs\" isn't enough. If the contract doesn't mention surcharges at all, there's no right to add one.",
    });
    if (!read.total) n.push({ tone: "plain", head: "Add the total price.", body: "The 8% line is a share of the whole package price, so the read needs it." });
  }
  if (p === "change") {
    if (isISODate(inp.replyBy)) {
      n.push({
        tone: inp.replyBy < today ? "against" : "plain",
        head: inp.replyBy < today ? "Their deadline has passed." : "Reply before their deadline.",
        body:
          inp.replyBy < today
            ? `Their deadline was ${d(inp.replyBy)}. Reply now anyway: if they didn't explain what silence meant, or the deadline wasn't reasonable, the choice may still be yours.`
            : `They've asked for an answer by ${d(inp.replyBy)}. Contracts often treat no reply as accepting the change, so say what you want in writing before then.`,
      });
    }
    if (inp.changeKind === "flight") {
      n.push({ tone: "plain", head: "When a flight change is significant.", body: "A few hours on a two-week trip may be minor. A change that costs you a day of a short break, an overnight departure, a different airport far from home, or a flight that no longer fits work or school is significant." });
    }
    if (inp.changeKind === "minor") {
      n.push({ tone: "plain", head: "Small, or just called small?", body: "A change is only minor if it doesn't affect a main part of the holiday. A different hotel \"of a similar standard\" is still a different hotel. If it matters to why you booked, say so in writing and ask to cancel for a refund." });
    }
  }
  if (p === "cancelled") {
    if (inp.voucher === "yes") {
      n.push({ tone: "for", head: "You can say no to the voucher.", body: "A credit note or a voucher is only an offer. If you accept, you may lose the right to the cash, so ask for the money unless you really want another holiday with them." });
    }
    if (inp.cancelReason === "numbers") {
      n.push({
        tone: read.compDue ? "for" : "plain",
        head: "Too few bookings has a deadline.",
        body: `For a trip of ${read.nights > 6 || !read.nights ? "more than six days" : read.nights >= 2 ? "two to six days" : "under two days"}, they had to tell you at least ${read.noticeNeeded === 2 ? "48 hours" : `${read.noticeNeeded} days`} before departure${read.noticeGiven !== null ? `. They told you ${read.noticeGiven} day${read.noticeGiven === 1 ? "" : "s"} before` : ""}. ${read.compDue ? "That was too late, so compensation is due on top of the refund." : "In time, there's a refund but no compensation."}`,
      });
    }
    if (inp.cancelReason === "circumstances") {
      n.push({ tone: "plain", head: "Circumstances have to be real.", body: "A storm, an outbreak or unrest at the destination means no compensation, only the full refund. Staff shortages, overbooking or a hotel closing for refurbishment don't count: ask for compensation." });
    }
  }
  if (p === "wecancel") {
    if (inp.whyCancel === "fcdo") {
      n.push({ tone: "plain", head: "Check the advice on the day.", body: "Save a copy of the FCDO travel advice page for your destination, dated, when you cancel. Advice that's lifted before you cancel may not help; advice in force when you cancel is strong evidence." });
    }
    if (inp.whyCancel === "ill") {
      n.push({ tone: "plain", head: "Illness is for the insurance.", body: "Your own illness isn't a destination problem, so the fee applies. But cancellation cover in travel insurance usually pays it: get a doctor's note dated before you cancel." });
    }
    if (read.feePct >= 90 && read.daysToGo !== null && read.daysToGo > 42) {
      n.push({ tone: "for", head: "That fee looks high for the date.", body: `${read.feePct}% of the price, ${read.daysToGo} days out, when they can still resell much of it. Ask how it was worked out: the fee should reflect what they lose, less what they save.` });
    }
    if (!read.uec && read.transferBy && today > read.transferBy) {
      n.push({ tone: "against", head: "Too close to transfer.", body: "Transferring needs at least 7 days' notice before departure. Ask anyway: some companies allow a name change later." });
    }
  }
  if (p === "bad") {
    if (inp.toldRep === "no") {
      n.push({
        tone: "against",
        head: "Not reporting it at the time can cut the claim.",
        body: "The rules expect you to tell them without undue delay so they can fix it. It doesn't wipe out the claim, but they can argue you'd have had less to complain about. Say why you didn't (no rep, no answer, the problem only showed later).",
      });
    }
    if (inp.toldRep === "norep") {
      n.push({ tone: "plain", head: "No rep there?", body: "The company has to give you a way to contact it during the holiday, usually a phone line or app in the booking documents. A message there, or an email, counts as telling them." });
    }
    if (inp.badKind === "ill") {
      n.push({ tone: "plain", head: "Illness from food or water.", body: "See a doctor there or when you're home, keep receipts and the note, and write down who else was ill. Injury claims have three years, and a specialist solicitor usually works on no win, no fee." });
    }
    if (inp.badKind === "stranded") {
      n.push({ tone: "for", head: "If you can't get home.", body: "If circumstances nobody could avoid stop the return, the organiser pays for up to three nights' accommodation, and has to help you get home. Keep every receipt." });
    }
    n.push({ tone: "for", head: "The spoiled holiday itself counts.", body: "Compensation isn't only for what you spent. Courts have long awarded damages for disappointment and loss of enjoyment on a holiday, on top of a price reduction." });
  }
  if (p === "refund" && inp.voucher === "yes") {
    n.push({ tone: "for", head: "A voucher isn't the refund.", body: "If you haven't accepted it in writing, you can still ask for the money. If you did accept it under pressure, or without being told you could have cash, say so." });
  }
  if (p === "bust" && read.atol === null) {
    n.push({ tone: "plain", head: "Look for the ATOL certificate.", body: "If a flight was included, you should have received an ATOL certificate when you paid. It names who protects you." });
  }
  if (read.s75 && (p === "cancelled" || p === "refund" || p === "bust" || p === "change" || read.uec)) {
    n.push({ tone: "for", head: "Your credit card is jointly liable.", body: "Paid by credit card, even only the deposit, for a package over £100? Under section 75 the card provider is equally responsible for the refund, and for a holiday that wasn't as described." });
  }
  return n;
}

export type DateLine = { on: string; title: string; body: string };

export function datesOf(inp: HolidayInputs, read: HolidayRead, today: string): DateLine[] {
  const out: DateLine[] = [];
  const p = inp.problem;
  if (read.isPackage === false) return out;
  if (p === "change" && isISODate(inp.replyBy)) out.push({ on: inp.replyBy, title: "Reply to the change by", body: "Accept, take an alternative, or cancel for a full refund, in writing." });
  if (read.refundBy && (p === "cancelled" || p === "refund" || isISODate(inp.cancelledOn))) {
    out.push({ on: read.refundBy, title: "Refund due by", body: "14 days after the contract ended. Not paid? Send the follow-up." });
  }
  if (p === "wecancel" && read.canTransfer && read.transferBy) out.push({ on: read.transferBy, title: "Last day to transfer the booking", body: "Seven days before departure." });
  if (p === "price" && isISODate(inp.departOn) && !read.started) {
    out.push({ on: addDaysISO(inp.departOn, -SURCHARGE_CUTOFF_DAYS), title: "No surcharge after this", body: "20 days before departure." });
  }
  if (isISODate(inp.departOn) && !read.started && p !== "bad") out.push({ on: inp.departOn, title: "Departure", body: "" });
  if (read.chargebackBy && (p === "refund" || p === "bust" || p === "cancelled" || p === "bad") && read.chargebackBy >= today) {
    out.push({ on: read.chargebackBy, title: "Ask your bank for a chargeback by", body: "Roughly 120 days from the holiday date; check your bank's limit." });
  }
  if (read.injuryBy) out.push({ on: read.injuryBy, title: "Illness claims must be started by", body: "Three years from the holiday." });
  if (read.claimBy) out.push({ on: read.claimBy, title: "Court claims must be started by", body: "Six years in England and Wales (five in Scotland)." });
  return out.sort((a, b) => (a.on < b.on ? -1 : 1));
}

export function remindersOf(inp: HolidayInputs, read: HolidayRead, today: string): DateLine[] {
  const list = datesOf(inp, read, today).filter((r) => r.on >= today && r.title !== "Departure");
  if (read.refundBy && read.refundBy >= today && isISODate(inp.cancelledOn)) {
    list.push({ on: addDaysISO(read.refundBy, 1), title: "Refund arrived? If not, chase it", body: "Ask once in writing, then go to your card provider." });
  }
  return list.sort((a, b) => (a.on < b.on ? -1 : 1));
}

export type Sum = { label: string; value: string; note?: string };

export function sumsOf(inp: HolidayInputs, read: HolidayRead): Sum[] {
  const s: Sum[] = [];
  const p = inp.problem;
  if (read.isPackage === false) return s;
  if (p === "price" && read.surcharge) {
    s.push({ label: "The surcharge", value: money(read.surcharge), note: read.total ? `${read.surchargePct}% of ${money(read.total)}` : "add the total price to see the share" });
    if (read.total) s.push({ label: "The 8% line", value: money(Math.round(read.total * 0.08 * 100) / 100), note: read.surchargeTooLate ? "it's too late for any surcharge anyway" : read.surchargeExit ? "the rise is over it: you can cancel free" : "the rise is under it" });
  }
  if (read.freeCancel && read.total && p !== "price" && p !== "bad") {
    const ended = p === "cancelled" || p === "refund" || isISODate(inp.cancelledOn);
    s.push({ label: ended ? "Full refund" : "If you cancel today", value: money(read.total), note: read.refundBy ? `back by ${d(read.refundBy)}` : "back within 14 days" });
  }
  if (p === "price" && read.freeCancel && read.total) s.push({ label: "If you cancel instead", value: money(read.total), note: "back within 14 days" });
  if (p === "wecancel" && read.fee) {
    s.push({ label: "The fee they quote", value: money(read.fee), note: read.total ? `${read.feePct}% of the price${read.daysToGo !== null ? `, ${read.daysToGo} days before departure` : ""}` : undefined });
    if (read.total) s.push({ label: "Back to you", value: money(Math.max(0, read.total - read.fee)), note: "if the fee stands" });
  }
  if (p === "bad") {
    if (read.perNight) s.push({ label: "The holiday, per night", value: money(Math.round(read.perNight)), note: `${money(read.total)} over ${read.nights} nights` });
    if (read.reductionHigh) {
      const share = inp.severity ? REDUCTION[inp.severity] : [0, 0];
      s.push({
        label: "A price reduction to ask for",
        value: `${money(read.reductionLow)}–${money(read.reductionHigh)}`,
        note: `${read.affected} night${read.affected === 1 ? "" : "s"} × ${Math.round(share[0] * 100)}–${Math.round(share[1] * 100)}% of the nightly price: a starting point, not a rule`,
      });
    }
    if (read.extra) s.push({ label: "What it cost you", value: money(read.extra), note: "taxis, meals, another room: claim with receipts" });
    if (read.reductionHigh || read.extra) s.push({ label: "Before loss of enjoyment", value: `${money(read.reductionLow + read.extra)}–${money(read.reductionHigh + read.extra)}`, note: "compensation for the spoiled time comes on top" });
  }
  return s;
}

export function stepsOf(inp: HolidayInputs, read: HolidayRead): string[] {
  const s: string[] = [];
  const c = who(inp);
  if (read.isPackage === false) {
    if (inp.booking === "flightonly") s.push("For a cancelled or delayed flight, use the flight tool (linked below): it works out the compensation and writes the claim.");
    else {
      s.push("Deal with each part separately: the airline for the flight (the flight tool below), the hotel or booking site for the room, on its own terms.");
      s.push("If a part was paid by credit card and cost over £100, the card provider is jointly liable for it under section 75.");
    }
    return s;
  }
  switch (inp.problem) {
    case "price":
      if (read.surchargeTooLate) s.push(`Write to ${c} refusing the surcharge: it was notified less than 20 days before departure.`);
      else s.push(`Ask ${c} in writing for the clause that allows the surcharge and the calculation behind it.`);
      if (read.surchargeExit && !read.surchargeTooLate) s.push(`Decide: pay it, or cancel for a full refund. If you cancel, do it in writing now (the letter below); the money is due within 14 days.`);
      break;
    case "change":
      if (read.significant) {
        s.push(`Decide what you want: the changed holiday, an alternative (ask what they'll offer, and for money back if it's worth less), or a full refund.`);
        s.push(`Reply in writing${isISODate(inp.replyBy) ? ` before ${d(inp.replyBy)}` : " before their deadline"}. The letter below cancels for a refund; if you'd rather accept, say you're accepting without giving up any claim for compensation.`);
      } else {
        s.push(`Ask ${c} what exactly is changing. If it touches the dates, the hotel, where it is, its standard or the flight times, it isn't minor.`);
      }
      break;
    case "cancelled":
      s.push(`Ask for the full refund in writing${inp.voucher === "yes" ? ", and say no to the voucher" : ""}: the letter below.`);
      if (read.compDue !== false) s.push(`Ask for compensation too${read.compDue === null ? ", unless they cancelled because of real circumstances at the destination, or too few bookings with enough notice" : ""}. Say what it's cost you (a dearer holiday elsewhere, lost leave, kennels).`);
      if (read.refundLate) s.push("Already late: send the follow-up below, then go to your card provider.");
      break;
    case "wecancel":
      if (read.uec) {
        s.push("Save the evidence: the FCDO advice page, or news of the disaster, dated the day you cancel.");
        s.push(`Cancel in writing, citing the circumstances at the destination, and ask for the full refund within 14 days (the letter below).`);
      } else {
        if (read.canTransfer) s.push(`Before cancelling, ask ${c} what it costs to transfer the booking to a friend or relative${read.transferBy ? ` (tell them by ${d(read.transferBy)})` : ""}.`);
        if (inp.whyCancel === "ill") s.push("Get a doctor's note before you cancel, and claim the fee from your travel insurance.");
        s.push(`If you cancel, ask ${c} to justify the fee: what it saves and resells.`);
      }
      break;
    case "bad":
      if (read.started && !read.over) {
        s.push(`Tell the rep or ${c}'s holiday line now, in writing if you can (the message below), and ask them to put it right.`);
        s.push("Take photos and videos, keep receipts, and get names. If they offer a move, consider it: refusing a fair fix can cut the claim.");
      } else {
        s.push(`Write to ${c} (not the hotel) with what was wrong, when you told them, and what you're asking for: the letter below.`);
        s.push("Attach photos, receipts, and any reply from the rep.");
        s.push(`If they won't agree, ask whether ${c} is in ABTA's or another dispute scheme, or claim through the small claims court (Money Claim Online).`);
      }
      break;
    case "refund":
      s.push(read.refundLate ? "Send the follow-up below, with seven days to pay." : `Ask for the refund in writing, in money, by ${read.refundBy ? d(read.refundBy) : "14 days from cancelling"}.`);
      if (read.s75) s.push("Still not paid? Claim from your credit card provider under section 75.");
      else if (read.chargeback) s.push("Still not paid? Ask your bank for a chargeback (the request below).");
      else s.push("Still not paid? Make a formal complaint, and then a small claim (Money Claim Online).");
      break;
    case "bust":
    default:
      if (read.atol !== false) s.push("Find the ATOL certificate in your booking emails, then follow the Civil Aviation Authority's instructions for the failed company (on caa.co.uk). Abroad? Don't pay the hotel twice without asking the CAA first.");
      if (read.atol !== true) s.push("No flight: check the booking for who protects it (ABTA, a bond or an insurer) and claim from them.");
      if (read.s75) s.push("Or claim from your credit card provider under section 75: the letter below.");
      else if (read.chargeback) s.push("Or ask your bank for a chargeback: the request below.");
  }
  return s;
}

export type Message = { id: string; title: string; note: string; text: string };

function headOf(inp: HolidayInputs, subject: string, to?: string): string {
  const ref = inp.bookingRef.trim() ? `\nBooking reference: ${inp.bookingRef.trim()}` : "";
  return `To: ${to ?? `${inp.company.trim() || "[Holiday company]"} — customer services`}${ref}\n\nSubject: ${subject}\n\nDear Sir or Madam,`;
}

function signOf(inp: HolidayInputs): string {
  return `Yours faithfully,\n${inp.yourName.trim() || "[Your name]"}`;
}

function tripLine(inp: HolidayInputs, read: HolidayRead): string {
  const when = isISODate(inp.departOn) ? ` departing on ${letterDate(inp.departOn)}` : "";
  const price = read.total ? ` (total price ${money(read.total)})` : "";
  return `my package holiday${when}${price}`;
}

export function messagesOf(inp: HolidayInputs, read: HolidayRead, today = todayISO()): Message[] {
  const out: Message[] = [];
  if (read.isPackage === false) return out;
  const p = inp.problem;
  const by = letterDate(addDaysISO(today, REFUND_DAYS));
  const trip = tripLine(inp, read);
  const refundLine = read.total ? `the full ${money(read.total)}` : "everything I have paid";

  if (p === "price") {
    if (read.surchargeTooLate || read.surchargeExit) {
      out.push({
        id: "price",
        title: read.surchargeTooLate ? "Refusing a late surcharge" : "Cancelling because of the surcharge",
        note: read.surchargeTooLate ? "Send it now. Keep paying nothing extra." : "Only if you'd rather have the money back than pay. Send it in writing.",
        text: read.surchargeTooLate
          ? `${headOf(inp, "Surcharge notified less than 20 days before departure")}

You have told me, on ${isISODate(inp.surchargeOn) ? letterDate(inp.surchargeOn) : "[date]"}, of a surcharge of ${read.surcharge ? money(read.surcharge) : "[amount]"} on ${trip}.

Under regulation 10 of the Package Travel and Linked Travel Arrangements Regulations 2018, a price increase must be notified no later than 20 days before the start of the package. This one was not, so I will not be paying it. Please confirm that the price remains as booked.

${signOf(inp)}`
          : `${headOf(inp, "Ending my package contract following a price increase over 8%")}

You have told me, on ${isISODate(inp.surchargeOn) ? letterDate(inp.surchargeOn) : "[date]"}, of a surcharge of ${money(read.surcharge)} on ${trip}. That is an increase of ${read.surchargePct}% of the total price.

Under regulations 10 and 11 of the Package Travel and Linked Travel Arrangements Regulations 2018, an increase of more than 8% entitles me to end the contract without paying a termination fee. I am doing so. Please refund ${refundLine} within 14 days, by ${by}.

${signOf(inp)}`,
      });
    } else {
      out.push({
        id: "price-ask",
        title: "Asking for the clause and the calculation",
        note: "Before you pay it.",
        text: `${headOf(inp, "Surcharge: please show the clause and the calculation")}

You have told me of a surcharge${read.surcharge ? ` of ${money(read.surcharge)}` : ""} on ${trip}.

Under regulation 10 of the Package Travel and Linked Travel Arrangements Regulations 2018, the price can only be increased if the contract expressly allows it, only as a direct result of changes in passenger transport fuel costs, taxes or fees set by third parties, or exchange rates, and the notice must give a justification and a calculation. Please send me the term of my contract you rely on and the calculation, showing which cost has changed and by how much. Until then, I do not accept the surcharge.

${signOf(inp)}`,
      });
    }
  }

  if (p === "change" && inp.changeKind) {
    out.push({
      id: "change-cancel",
      title: inp.changeKind === "minor" ? "Saying the change isn't minor, and cancelling" : "Cancelling for a full refund after the change",
      note: `Send it${isISODate(inp.replyBy) ? ` before ${letterDate(inp.replyBy)}` : " before their deadline"}, only if you want the money back rather than the changed holiday.`,
      text: `${headOf(inp, "Significant change to my package: ending the contract")}

You have told me${isISODate(inp.changeOn) ? `, on ${letterDate(inp.changeOn)},` : ""} that ${trip} will change to ${CHANGE_WORD[inp.changeKind]}${inp.changeKind === "minor" ? ". You describe this as minor. It is not: it changes one of the main characteristics of the holiday I booked" : ""}.

This is a significant alteration to the main characteristics of the package. Under regulation 11 of the Package Travel and Linked Travel Arrangements Regulations 2018, I do not accept it, and I am ending the contract without a termination fee. Please refund ${refundLine} within 14 days, by ${by}.

I also reserve my right to compensation for the change.

${signOf(inp)}`,
    });
    if (read.significant) {
      out.push({
        id: "change-accept",
        title: "Or: accepting the change, keeping your rights",
        note: "If you'd rather go. Ask for money back if the new arrangement is worth less.",
        text: `${headOf(inp, "Change to my package: accepted without prejudice")}

You have told me that ${trip} will change to ${CHANGE_WORD[inp.changeKind]}. I accept the change, but without giving up any claim. Since the package is now of a lower value than the one I booked, please tell me what price reduction you will make, and confirm the compensation you will pay for the change.

${signOf(inp)}`,
      });
    }
  }

  if (p === "cancelled" || p === "refund") {
    out.push({
      id: "refund",
      title: read.refundLate ? "Chasing a late refund" : "Asking for the refund in money",
      note: read.refundLate ? "Seven days, then your card provider or a small claim." : "Send it now, so the 14 days have a date in writing.",
      text: `${headOf(inp, read.refundLate ? "Late refund for a cancelled package: final request" : "Refund for my cancelled package")}

${p === "cancelled" ? `You cancelled ${trip}${isISODate(inp.cancelledOn) ? ` on ${letterDate(inp.cancelledOn)}` : ""}.` : `My package contract for ${trip} ended${isISODate(inp.cancelledOn) ? ` on ${letterDate(inp.cancelledOn)}` : ""} with a right to a full refund.`} Under the Package Travel and Linked Travel Arrangements Regulations 2018, you must refund all payments within 14 days${read.refundBy ? `, which was by ${letterDate(read.refundBy)}` : ""}.

${inp.voucher === "yes" ? "I do not accept a voucher or credit note. " : ""}Please refund ${refundLine} to the card or account I paid from${read.refundLate ? ` within 7 days, by ${letterDate(addDaysISO(today, 7))}. If it is not paid by then, I will ${read.s75 ? "claim from my credit card provider under section 75 of the Consumer Credit Act 1974" : read.chargeback ? "ask my bank to reverse the payment" : "start a claim in the county court"} without further notice` : ""}.${p === "cancelled" && read.compDue !== false ? `

Because you cancelled${read.compDue ? (inp.cancelReason === "numbers" ? " for too few bookings without giving the notice the regulations require" : " for a reason of your own") : ""}, I am also entitled to compensation. Please tell me what you propose.` : ""}

${signOf(inp)}`,
    });
  }

  if (p === "wecancel") {
    if (read.uec) {
      out.push({
        id: "uec",
        title: "Cancelling free because of the destination",
        note: "Attach the FCDO advice or news report, dated today.",
        text: `${headOf(inp, "Ending my package contract: unavoidable and extraordinary circumstances at the destination")}

I am ending the contract for ${trip}. ${inp.whyCancel === "fcdo" ? "The Foreign, Commonwealth and Development Office currently advises against travel to the destination" : "Unavoidable and extraordinary circumstances have arisen at the destination"}, which significantly affects the performance of the package${inp.hasFlight === "yes" ? " and the journey there" : ""}. A copy is attached.

Under regulation 12 of the Package Travel and Linked Travel Arrangements Regulations 2018, I may end the contract in these circumstances without paying any termination fee, and am entitled to a full refund within 14 days. Please refund ${refundLine} by ${by}.

${signOf(inp)}`,
      });
    } else {
      if (read.canTransfer) {
        out.push({
          id: "transfer",
          title: "Transferring the booking to someone else",
          note: `At least 7 days before departure${read.transferBy ? ` (by ${letterDate(read.transferBy)})` : ""}. Fill in their name.`,
          text: `${headOf(inp, "Transfer of my package to another traveller")}

I am unable to travel on ${trip}. I give notice that I am transferring the booking to [name], who satisfies all the conditions of the contract.

Under the Package Travel and Linked Travel Arrangements Regulations 2018 I may do this with reasonable notice before departure, paying only the reasonable additional costs the transfer actually causes. Please confirm the transfer and tell me what those costs are, with proof.

${signOf(inp)}`,
        });
      }
      out.push({
        id: "fee",
        title: "Asking them to justify the cancellation fee",
        note: "If you do cancel. You can pay what's undisputed and challenge the rest.",
        text: `${headOf(inp, "Cancellation of my package: justification of the termination fee")}

I am ending the contract for ${trip}. You have quoted a termination fee${read.fee ? ` of ${money(read.fee)}${read.feePct ? ` (${read.feePct}% of the price)` : ""}` : ""}.

Under regulation 12 of the Package Travel and Linked Travel Arrangements Regulations 2018, the fee must be reasonable, reflecting the expected cost savings and income from reselling the travel services, and you must justify it on request. Please send me that justification. Please refund anything above a justified fee within 14 days.

${signOf(inp)}`,
      });
    }
  }

  if (p === "bad") {
    if (read.started && !read.over) {
      out.push({
        id: "rep",
        title: "Telling the rep now",
        note: "By the app, email or WhatsApp to the rep, so there's a written record with a time on it.",
        text: `To: ${inp.company.trim() || "[Holiday company]"} — resort representative / holiday helpline${inp.bookingRef.trim() ? `\nBooking reference: ${inp.bookingRef.trim()}` : ""}

I am on ${trip}. I am reporting a problem: [what is wrong, since when].

This is not what I booked. Under the Package Travel and Linked Travel Arrangements Regulations 2018 you are responsible for every part of the package, and must put it right. Please tell me today what you will do. I am keeping photos and receipts.

${inp.yourName.trim() || "[Your name]"}, [room number], [phone]`,
      });
    }
    out.push({
      id: "claim",
      title: "The claim, after you're home",
      note: "To the company you booked with, not the hotel. Attach photos and receipts.",
      text: `${headOf(inp, "Complaint and claim: package holiday not as booked")}

I write about ${trip}${read.nights ? `, ${read.nights} nights` : ""}. [What was wrong, day by day.]

${inp.toldRep === "yes" ? `I reported this to your representative${isISODate(inp.complainedOn) ? ` on ${letterDate(inp.complainedOn)}` : ""}, and it was not put right.` : inp.toldRep === "norep" ? "There was no representative at the resort. [How and when you told them, or why you could not.]" : "[When and how you told them, or why you could not at the time.]"}

Under regulations 15 and 16 of the Package Travel and Linked Travel Arrangements Regulations 2018, you are responsible for the performance of all the services in the package, and must offer an appropriate price reduction for any period during which they did not conform to the contract, and compensation for the damage I suffered, including loss of enjoyment.

I ask for:
- a price reduction of ${read.reductionHigh ? money(read.reductionHigh) : "[amount]"}${read.affected ? ` for the ${read.affected} night${read.affected === 1 ? "" : "s"} affected` : ""};${read.extra ? `\n- ${money(read.extra)} I had to spend because of it (receipts attached);` : ""}
- compensation for the loss of enjoyment of the holiday.

Please reply within 14 days, by ${by}.

${signOf(inp)}`,
    });
  }

  if ((p === "refund" || p === "bust" || p === "cancelled" || (p === "bad" && read.over)) && (read.s75 || read.chargeback)) {
    out.push(
      read.s75
        ? {
            id: "s75",
            title: "Claiming from your credit card (section 75)",
            note: "If the company won't pay, or has gone. Send to the card provider's disputes team.",
            text: `${headOf(inp, "Section 75 claim: package holiday", "[Credit card provider] — card disputes")}

Card number ending: [last four digits]

I paid ${inp.company.trim() || "[holiday company]"} by this card for ${trip}. ${p === "bust" ? "The company has stopped trading and the holiday will not be provided." : p === "bad" ? "The holiday was not as described in the contract, and the company has not paid the price reduction and compensation I am owed." : "The contract ended with a right to a full refund, which has not been paid."}

Under section 75 of the Consumer Credit Act 1974, you are jointly and severally liable with the supplier for this breach of contract. Please refund ${p === "bad" ? (read.reductionHigh ? money(read.reductionHigh + read.extra) : "[amount]") : refundLine}. Copies of the booking and my correspondence are attached.

${signOf(inp)}`,
          }
        : {
            id: "chargeback",
            title: "Asking your bank for a chargeback",
            note: `Debit cards have no section 75, but the card scheme lets the bank reverse it. Ask soon: usually within ${CHARGEBACK_DAYS} days of the holiday date.`,
            text: `${headOf(inp, "Chargeback request: package holiday", "[Your bank] — card disputes")}

Card number ending: [last four digits]

I paid ${inp.company.trim() || "[holiday company]"} by debit card for ${trip}. ${p === "bust" ? "The company has stopped trading and the holiday will not be provided." : p === "bad" ? "The holiday was not as described." : "The holiday was cancelled and the refund I am owed has not been paid."} Please raise a chargeback under the card scheme's rules for services not provided${p === "bad" ? " as described" : ""}. Copies of the booking and my correspondence are attached.

${signOf(inp)}`,
          },
    );
  }

  return out;
}

export function keepList(inp: HolidayInputs): string[] {
  const k = [
    "The booking confirmation and the terms and conditions as they were when you booked.",
    "Every email or letter from the company, with the date it arrived.",
    "A note of each call: date, time, name, what they said.",
  ];
  if (inp.problem === "bad") k.push("Photos and videos with the date showing, receipts, and the names of other guests who saw it.");
  if (inp.problem === "wecancel") k.push("A dated copy of the FCDO advice page, or the doctor's note, from the day you cancel.");
  if (inp.problem === "bust") k.push("The ATOL certificate, or the name of the scheme protecting the booking.");
  return k;
}

export function holidayRule(inp: HolidayInputs): string {
  if (inp.booking === "separate" || inp.booking === "flightonly") return "My line: before I book, I check whether it's a package. One company answering for the whole trip is worth knowing about before anything goes wrong.";
  if (inp.problem === "bad") return "My line: on a package, the company I booked with answers for all of it. I tell them on the day, in writing, and I keep the photos.";
  return "My line: when a package changes before I go, it's my choice, not theirs. A big change, a surcharge over 8% or their cancellation means my money back in 14 days, not a voucher.";
}

export function holidaySummary(inp: HolidayInputs, read: HolidayRead, today = todayISO()): string {
  const lines: string[] = [holidayHeadline(inp, read), "", holidayBody(inp, read)];
  const sums = sumsOf(inp, read);
  if (sums.length) {
    lines.push("", "The sums:");
    for (const s of sums) lines.push(`- ${s.label}: ${s.value}${s.note ? ` (${s.note})` : ""}`);
  }
  if (read.notes.length) {
    lines.push("");
    for (const n of read.notes) lines.push(`- ${n.head} ${n.body}`);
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
  lines.push("", holidayRule(inp));
  return lines.join("\n");
}

const BOOKINGS: Booking[] = ["", "package", "separate", "flightonly", "unsure"];
const PROBLEMS: Problem[] = ["", "price", "change", "cancelled", "wecancel", "bad", "refund", "bust"];
const YESNO: YesNo[] = ["", "yes", "no"];
const PAYS: Pay[] = ["", "credit", "debit", "other"];
const CHANGES: ChangeKind[] = ["", "hotel", "flight", "dates", "downgrade", "minor"];
const REASONS: CancelReason[] = ["", "numbers", "circumstances", "none"];
const WHYS: WhyCancel[] = ["", "fcdo", "disaster", "ill", "personal"];
const BADS: BadKind[] = ["", "hotel", "missing", "ill", "stranded", "other"];
const SEVERITIES: Severity[] = ["", "minor", "spoiled", "unusable"];
const TOLD: ToldRep[] = ["", "yes", "no", "norep"];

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
export function parseHolidayInputs(raw: unknown): HolidayInputs {
  if (!raw || typeof raw !== "object") return BLANK_HOLIDAY;
  const v = raw as Record<string, unknown>;
  return {
    booking: oneOf(v.booking, BOOKINGS),
    problem: oneOf(v.problem, PROBLEMS),
    hasFlight: oneOf(v.hasFlight, YESNO),
    departOn: date(v.departOn),
    returnOn: date(v.returnOn),
    total: str(v.total, 40),
    pay: oneOf(v.pay, PAYS),
    surcharge: str(v.surcharge, 40),
    surchargeOn: date(v.surchargeOn),
    changeKind: oneOf(v.changeKind, CHANGES),
    changeOn: date(v.changeOn),
    replyBy: date(v.replyBy),
    cancelledOn: date(v.cancelledOn),
    cancelReason: oneOf(v.cancelReason, REASONS),
    voucher: oneOf(v.voucher, YESNO),
    whyCancel: oneOf(v.whyCancel, WHYS),
    feeQuoted: str(v.feeQuoted, 40),
    badKind: oneOf(v.badKind, BADS),
    nightsAffected: str(v.nightsAffected, 10),
    severity: oneOf(v.severity, SEVERITIES),
    toldRep: oneOf(v.toldRep, TOLD),
    extraCosts: str(v.extraCosts, 40),
    complainedOn: date(v.complainedOn),
    yourName: str(v.yourName),
    company: str(v.company),
    bookingRef: str(v.bookingRef),
  };
}

/**
 * The worked example: Dee booked seven nights in Lanzarote for the family,
 * flights and hotel together, £2,640, paid by credit card, leaving in about
 * seven weeks. Today's email: the hotel is "no longer available" and they've
 * been moved to another "of a similar standard", three kilometres from the
 * beach, with ten days to object or the change is accepted. Read: a different
 * hotel is a significant change, so it's Dee's choice, and cancelling means
 * the full £2,640 back within 14 days.
 */
export function holidayExample(today = todayISO()): HolidayInputs {
  const departOn = addDaysISO(today, 50);
  return {
    ...BLANK_HOLIDAY,
    booking: "package",
    problem: "change",
    hasFlight: "yes",
    departOn,
    returnOn: addDaysISO(departOn, 7),
    total: "2640",
    pay: "credit",
    changeKind: "hotel",
    changeOn: today,
    replyBy: addDaysISO(today, 10),
    yourName: "Dee Morgan",
    company: "Sunward Holidays",
  };
}
