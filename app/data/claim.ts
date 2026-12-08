/**
 * The read behind "A Court Claim Form: Pay, Admit, Defend, or Do Nothing?"
 * (/claim).
 *
 * An envelope arrives from the County Court Business Centre (or an email from
 * the online money claims service). Inside is a claim form for a debt, a bill,
 * a parking charge or an argument about money. It has a claim number, a total
 * with a court fee and "legal representative's costs" added, and a response
 * pack. Most people do one of two things: put it in a drawer, or panic and
 * pay something they can't afford. In 2025 about 1.16 million county court
 * judgments were registered in England and Wales, the most since 2019
 * (Registry Trust); in the first quarter of 2026, 45% of consumer judgments
 * were for less than £500, and the most common was £283. And 92–94% of
 * judgments in each quarter of 2025 were default judgments (MoJ Civil
 * Justice Statistics Quarterly): nobody answered.
 *
 * The rules this reads (England and Wales, Civil Procedure Rules):
 *   - Service (CPR 6.14, 6.26): a claim form sent by first class post is
 *     deemed served on the second business day after it was posted. A
 *     business day isn't a Saturday, Sunday or bank holiday. The court usually
 *     posts it on the issue date.
 *   - Responding (CPR 9.2, 10.3, 15.4): within 14 days of service of the
 *     particulars of claim (usually served with the form), you pay, admit
 *     (all or part), defend, or file an acknowledgment of service. An
 *     acknowledgment admits nothing and moves the defence to 28 days after
 *     service.
 *   - Extension (CPR 15.5): the claimant can agree up to 28 more days for the
 *     defence, so 56 days after service at most; you must tell the court in
 *     writing. Beyond that only the court can extend.
 *   - Periods (CPR 2.8): a period of more than five days counts weekends; if
 *     the last day falls when the court office is closed, the next day it's
 *     open counts. The read shows the plain date and says so.
 *   - Default judgment (CPR 12.3): once the time has passed with no
 *     acknowledgment or defence, the claimant can ask for judgment without a
 *     hearing. A response filed late but before they ask still stops it.
 *   - Admission (CPR 14): admit and offer instalments on form N9A with a
 *     statement of means. If the claimant rejects the offer the court sets the
 *     rate. Either way, judgment is entered: a CCJ.
 *   - The Register (Register of Judgments, Orders and Fines Regulations
 *     2005): a judgment stays on the register for six years. Paid in full
 *     within one calendar month of the judgment date, it's cancelled and
 *     removed, as if it was never there (apply with proof of payment for a
 *     certificate of cancellation on form N443). Paid later, it's marked
 *     satisfied but stays for the six years.
 *   - Setting aside (CPR 13): the court must set aside a judgment wrongly
 *     entered (for example, you'd already paid or filed a defence in time);
 *     otherwise it may, if you have a real prospect of defending or another
 *     good reason, and it asks first whether you acted promptly. Application
 *     on form N244, with a fee (help with fees if you're on a low income).
 *   - Varying (CPR 40.9A / form N245): you can ask the court to change the
 *     instalments set in a judgment, or to pay by instalments a judgment
 *     ordered "forthwith".
 *   - Small claims (CPR 26, 27): defended claims up to £10,000 usually go to
 *     the small claims track, where the loser pays little beyond the court
 *     fees and fixed issue costs; lawyers' fees aren't recoverable unless
 *     someone behaves unreasonably. Since 22 May 2024, defended small money
 *     claims are referred to a free one-hour telephone mediation (the Small
 *     Claims Mediation Service). Fast track to £25,000, intermediate track to
 *     £100,000 (fixed recoverable costs since October 2023).
 *   - The Pre-Action Protocol for Debt Claims (from 1 October 2017): a
 *     business suing an individual should first send a letter of claim with
 *     an information sheet and reply form, and wait 30 days. Not following it
 *     can lead the court to pause the claim or penalise the claimant in costs.
 *   - Consumer Credit Act 1974 s.77–78: you can ask for a copy of the credit
 *     agreement (£1); while the creditor fails to send one it can't enforce
 *     the agreement (s.78(6)).
 *   - Limitation Act 1980 s.5: six years for an ordinary debt. It's a defence
 *     you have to raise; the court won't raise it for you.
 *
 * Scotland (simple procedure, claims up to £5,000) and Northern Ireland
 * (small claims up to £5,000) have their own forms and dates. The read takes
 * the response date printed on the papers there and gives pointers.
 *
 * The insight the tool is built on: the four answers lead to very different
 * places, and the one that decides your credit file for six years is
 * usually the one nobody chose (silence). So the read leads with the clock,
 * then lays the four doors side by side with where each one ends, including
 * the line almost nobody knows: pay a judgment in full within a month and it
 * disappears.
 *
 * Not legal advice. Pure data and functions, no React, so the read can be
 * checked by a script.
 */

import { formatMoney, parseMoney } from "./worth";
import { actDate, addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";
import { BANK_HOLIDAYS } from "./uc";

export { actDate, isISODate, letterDate, todayISO };

export type ClaimRegion = "" | "ew" | "scot" | "ni";
export type ClaimKind = "" | "money" | "possession";
export type ClaimRoute = "" | "paper" | "online";
export type ClaimStage = "" | "new" | "acknowledged" | "defended" | "judgment";
export type Owe = "" | "all" | "some" | "none" | "unsure";
export type CanPay = "" | "now" | "month" | "instalments" | "nothing";
export type JudgmentWhy = "" | "never" | "dispute" | "owe";
export type Reason = "notmine" | "paid" | "amount" | "barred" | "faulty" | "protocol" | "agreement" | "parking";

export const REASONS: { id: Reason; label: string; hint: string }[] = [
  { id: "notmine", label: "I don't recognise it, or it isn't mine", hint: "Never had the account, or it's someone with a similar name." },
  { id: "paid", label: "I've already paid it, or some of it", hint: "You have bank statements, receipts or a settlement letter." },
  { id: "amount", label: "The amount is wrong", hint: "Charges, interest or fees added that you didn't agree to, or payments not counted." },
  { id: "barred", label: "It's more than six years since I last paid or wrote admitting it", hint: "An ordinary debt can't be taken to court after six years, but only if you say so." },
  { id: "faulty", label: "What I was charged for was faulty, not delivered or not as agreed", hint: "Work not done properly, goods that broke, a service that never started." },
  { id: "protocol", label: "I never got a letter warning me first, with a reply form", hint: "A business suing a person should send a letter of claim and wait 30 days." },
  { id: "agreement", label: "I want to see the signed agreement before I accept anything", hint: "For a loan, credit card, catalogue or overdraft: they must send a copy if you ask." },
  { id: "parking", label: "It's for a private parking charge", hint: "A ticket from a company on private land, not the council." },
];
const REASON_IDS = REASONS.map((r) => r.id);

export type ClaimInputs = {
  /** Who's suing: the name on the claim form. */
  claimant: string;
  /** What it's about, in a few words: "the old catalogue account". */
  about: string;
  region: ClaimRegion;
  kind: ClaimKind;
  /** England and Wales: a paper claim form in the post, or the online money claims service. */
  route: ClaimRoute;
  stage: ClaimStage;
  /** England and Wales paper claim: the issue date printed on the form. */
  issued: string;
  /** The date the papers say to respond by (online claims, Scotland, Northern Ireland). */
  respondBy: string;
  /** The date of the judgment, if there is one. */
  judgmentOn: string;
  /** The total on the claim form, with fees and costs. */
  total: string;
  owe: Owe;
  /** For a part admission: the amount you accept you owe. */
  owed: string;
  canPay: CanPay;
  /** What you could pay a month, after essentials. */
  monthly: string;
  reasons: Reason[];
  judgmentWhy: JudgmentWhy;
};

export const BLANK_CLAIM: ClaimInputs = {
  claimant: "",
  about: "",
  region: "",
  kind: "",
  route: "",
  stage: "",
  issued: "",
  respondBy: "",
  judgmentOn: "",
  total: "",
  owe: "",
  owed: "",
  canPay: "",
  monthly: "",
  reasons: [],
  judgmentWhy: "",
};

/** Days to respond after service (CPR 9.2, 10.3, 15.4). */
export const RESPOND_DAYS = 14;
/** Days after service for the defence when you acknowledge first. */
export const DEFENCE_DAYS = 28;
/** The most the claimant can agree to add to the defence date (CPR 15.5). */
export const EXTENSION_DAYS = 28;
/** The small claims track limit in England and Wales. */
export const SMALL_CLAIMS_LIMIT = 10_000;
export const FAST_TRACK_LIMIT = 25_000;
export const INTERMEDIATE_LIMIT = 100_000;
/** Scotland's simple procedure and Northern Ireland's small claims limit. */
export const SMALL_LIMIT_SCOT_NI = 5_000;

export type Door =
  | "pay"
  | "payby"
  | "instal"
  | "token"
  | "part"
  | "defend"
  | "ack"
  | "possession"
  | "defended"
  | "setaside"
  | "cancel"
  | "vary";

export type Track = "" | "small" | "fast" | "intermediate" | "multi";

export type ClaimRead = {
  inp: ClaimInputs;
  today: string;
  door: Door;
  /** England and Wales paper claim: the deemed date of service. */
  servedOn: string;
  /** The day to respond by (pay, admit, defend or acknowledge). */
  replyBy: string;
  /** The defence date after an acknowledgment. "" when it can't be worked out here. */
  defenceBy: string;
  /** The latest the claimant can agree to move the defence to. */
  extendedBy: string;
  /** The first day the claimant can ask for judgment in default. */
  judgmentFrom: string;
  /** Days from today to the live deadline (negative once it's passed). */
  daysLeft: number | null;
  /** True when the live deadline has passed and there's no judgment yet. */
  late: boolean;
  /** True when the live deadline falls on a weekend or bank holiday. */
  closedDay: boolean;
  /** Paid in full by this date, a judgment is cancelled. */
  cancelBy: string;
  total: number | null;
  owed: number | null;
  monthly: number | null;
  /** Months to clear the total (or the part owed) at the monthly offer. */
  months: number | null;
  track: Track;
};

const CUR = "£";
function money(n: number): string {
  return formatMoney(n, CUR);
}
function pos(raw: string): number | null {
  const n = parseMoney(raw);
  return n !== null && n > 0 ? n : null;
}

function daysBetween(fromISO: string, toISO: string): number {
  const a = new Date(`${fromISO}T00:00:00`).getTime();
  const b = new Date(`${toISO}T00:00:00`).getTime();
  if (!Number.isFinite(a) || !Number.isFinite(b)) return 0;
  return Math.round((b - a) / 86_400_000);
}

function isBusinessDay(iso: string): boolean {
  const day = new Date(`${iso}T00:00:00`).getDay();
  return day !== 0 && day !== 6 && !BANK_HOLIDAYS.has(iso);
}

/** Add business days, skipping weekends and bank holidays in England and Wales. */
export function addBusinessDays(iso: string, n: number): string {
  let d = iso;
  let left = n;
  let guard = 0;
  while (left > 0 && guard < 60) {
    d = addDaysISO(d, 1);
    if (isBusinessDay(d)) left -= 1;
    guard += 1;
  }
  return d;
}

/** England and Wales paper claims are dated from the issue date; everything else from the date printed on the papers. */
export function usesIssueDate(inp: ClaimInputs): boolean {
  return inp.region === "ew" && inp.route === "paper";
}

function liveStage(inp: ClaimInputs): boolean {
  return inp.stage === "new" || inp.stage === "acknowledged";
}

export function claimReady(inp: ClaimInputs): boolean {
  if (!inp.region || !inp.kind) return false;
  if (inp.kind === "possession") return true;
  if (inp.region === "ew" && !inp.route) return false;
  if (!inp.stage) return false;
  if (inp.stage === "judgment") {
    if (!isISODate(inp.judgmentOn) || !inp.judgmentWhy) return false;
    if (inp.judgmentWhy === "owe" && !inp.canPay) return false;
    return true;
  }
  if (inp.stage === "defended") return true;
  if (usesIssueDate(inp) ? !isISODate(inp.issued) : !isISODate(inp.respondBy)) return false;
  if (!inp.owe) return false;
  if (inp.owe === "all" && !inp.canPay) return false;
  return true;
}

function trackOf(inp: ClaimInputs, total: number | null): Track {
  if (inp.region !== "ew" || total === null) return "";
  if (total <= SMALL_CLAIMS_LIMIT) return "small";
  if (total <= FAST_TRACK_LIMIT) return "fast";
  if (total <= INTERMEDIATE_LIMIT) return "intermediate";
  return "multi";
}

function doorOf(inp: ClaimInputs): Door {
  if (inp.kind === "possession") return "possession";
  if (inp.stage === "defended") return "defended";
  if (inp.stage === "judgment") {
    if (inp.judgmentWhy === "never" || inp.judgmentWhy === "dispute") return "setaside";
    return inp.canPay === "now" || inp.canPay === "month" ? "cancel" : "vary";
  }
  if (inp.owe === "all") {
    if (inp.canPay === "now") return "pay";
    if (inp.canPay === "month") return "payby";
    if (inp.canPay === "instalments") return "instal";
    return "token";
  }
  if (inp.owe === "some") return "part";
  if (inp.owe === "none") return "defend";
  return "ack";
}

export function readClaim(inp: ClaimInputs, today = todayISO()): ClaimRead | null {
  if (!claimReady(inp)) return null;
  const door = doorOf(inp);
  const total = pos(inp.total);
  const owed = inp.owe === "some" ? pos(inp.owed) : null;
  const monthly = pos(inp.monthly);
  const base = door === "part" && owed !== null ? owed : total;
  const months = monthly !== null && base !== null && door !== "pay" ? Math.ceil(base / monthly) : null;

  let servedOn = "";
  let replyBy = "";
  let defenceBy = "";
  let extendedBy = "";
  let judgmentFrom = "";
  if (liveStage(inp) && inp.kind === "money") {
    if (usesIssueDate(inp)) {
      servedOn = addBusinessDays(inp.issued, 2);
      replyBy = addDaysISO(servedOn, RESPOND_DAYS);
      defenceBy = addDaysISO(servedOn, DEFENCE_DAYS);
      extendedBy = addDaysISO(servedOn, DEFENCE_DAYS + EXTENSION_DAYS);
      judgmentFrom = addDaysISO(inp.stage === "acknowledged" ? defenceBy : replyBy, 1);
    } else {
      // Online claims, Scotland and NI: the papers give the date. After an
      // acknowledgment (or an agreed extension) the user enters the new date.
      replyBy = inp.respondBy;
      if (inp.region === "ew" && inp.stage === "new") extendedBy = addDaysISO(inp.respondBy, EXTENSION_DAYS);
      judgmentFrom = addDaysISO(inp.respondBy, 1);
    }
  }
  const live = inp.stage === "acknowledged" && defenceBy ? defenceBy : replyBy;
  const daysLeft = live ? daysBetween(today, live) : null;
  const cancelBy = inp.stage === "judgment" && isISODate(inp.judgmentOn) ? addMonthsISO(inp.judgmentOn, 1) : "";

  return {
    inp,
    today,
    door,
    servedOn,
    replyBy,
    defenceBy: inp.stage === "acknowledged" || inp.stage === "new" ? defenceBy : "",
    extendedBy,
    judgmentFrom,
    daysLeft,
    late: daysLeft !== null && daysLeft < 0,
    closedDay: live ? !isBusinessDay(live) : false,
    cancelBy,
    total,
    owed,
    monthly,
    months,
    track: trackOf(inp, total),
  };
}

// ---- Words ----

function who(read: ClaimRead): string {
  return read.inp.claimant.trim() || "the claimant";
}
function Who(read: ClaimRead): string {
  const w = who(read);
  return w[0].toUpperCase() + w.slice(1);
}
function totalWords(read: ClaimRead): string {
  return read.total !== null ? money(read.total) : "the total on the form";
}
function isEW(read: ClaimRead): boolean {
  return read.inp.region === "ew";
}
function liveDeadline(read: ClaimRead): string {
  return read.inp.stage === "acknowledged" && read.defenceBy ? read.defenceBy : read.replyBy;
}
function byWhen(read: ClaimRead): string {
  const d = liveDeadline(read);
  if (!d) return "";
  if (read.late) return "today, as the deadline has passed";
  if (read.daysLeft === 0) return "today";
  return `by ${actDate(d)}`;
}
function monthsWords(n: number): string {
  if (n <= 12) return `${n} month${n === 1 ? "" : "s"}`;
  const y = Math.floor(n / 12);
  const m = n % 12;
  return `${y} year${y === 1 ? "" : "s"}${m ? ` and ${m} month${m === 1 ? "" : "s"}` : ""}`;
}

export function claimHeadline(read: ClaimRead): string {
  const by = byWhen(read);
  const lateLead = read.late && read.inp.stage !== "acknowledged" ? "The date has passed, but until they ask for judgment you can still answer. " : "";
  const bothPassed = read.late && read.inp.stage === "new" && read.defenceBy !== "" && read.defenceBy < read.today;
  if (bothPassed && (read.door === "ack" || read.door === "defend"))
    return `${lateLead}File a defence today, even a short one saying what you dispute and why, and ask for their documents at the same time.`;
  switch (read.door) {
    case "possession":
      return "This is a claim for your home, not a money claim. The rules and the dates are different.";
    case "pay":
      return `${lateLead}Pay ${totalWords(read)} ${by}, get it confirmed in writing, and there's no judgment at all.`;
    case "payby":
      return isEW(read)
        ? `${lateLead}Answer ${by} and offer to pay in full by a date. If a judgment is entered, paying it within a month wipes it.`
        : `${lateLead}Answer ${by} and offer to pay in full by a date you can keep.`;
    case "instal":
      return `${lateLead}Admit it ${by} and offer ${read.monthly !== null ? `${money(read.monthly)} a month` : "what you can afford each month"}. Ask ${who(read)} to put the claim on hold, or expect a CCJ.`;
    case "token":
      return `${lateLead}Answer ${by} with an admission and a small offer, and talk to a free debt adviser this week.`;
    case "part":
      return `${lateLead}Admit ${read.owed !== null ? `the ${money(read.owed)}` : "the part"} you owe and defend the rest, ${by}.`;
    case "defend":
      return read.inp.stage === "acknowledged"
        ? `${lateLead}File your defence ${by}. Say why you don't owe it; the court won't work it out for you.`
        : `${lateLead}Defend it ${by}, or acknowledge it ${by} and defend by ${read.defenceBy ? actDate(read.defenceBy) : "the later date"}.`;
    case "ack":
      return read.inp.stage === "acknowledged"
        ? `${lateLead}Decide ${by}: admit, defend, or ask ${who(read)} for more time. You can't just wait.`
        : `${lateLead}Acknowledge the claim ${by}. It admits nothing, and ${read.defenceBy ? `gives you until ${actDate(read.defenceBy)} to decide` : "gives you more time to decide"}.`;
    case "defended":
      return "You've defended. Next comes a questionnaire, a free mediation call if it's a small claim, and maybe a short hearing.";
    case "setaside":
      return "Apply to set the judgment aside now. The first thing the court asks is how quickly you acted.";
    case "cancel":
      return isEW(read)
        ? `Pay it in full by ${actDate(read.cancelBy)} and the CCJ comes off the register as if it was never there.`
        : `Pay it in full as soon as you can, and get proof that it's paid.`;
    case "vary":
      return "The judgment stands, but if the payments are more than you can manage, you can ask the court to lower them.";
  }
}

export function claimBody(read: ClaimRead): string {
  const w = who(read);
  const ew = isEW(read);
  switch (read.door) {
    case "possession":
      return read.inp.region === "ew"
        ? "A possession claim (form N5, with N119 or N120) asks the court for an order to take back your home. It isn't answered with the money claim forms. The defence form (N11R for a tenant, N11M for a mortgage, N11B for an accelerated claim) is due within 14 days of service, but the most important date is the hearing on the front of the form: go to it, even if you haven't filed anything. Free advice on the day is usually available at court. Get advice now from Shelter (0808 800 4444) or Citizens Advice."
        : "A claim for possession of your home has its own forms and a hearing date. Go to the hearing even if you haven't filed anything, and get free advice now: Shelter Scotland or Citizens Advice Scotland; in Northern Ireland, Housing Rights or Advice NI.";
    case "pay":
      return `If you pay before ${w} asks for judgment, there's no judgment, so nothing goes on the register and nothing affects your credit file through the court. Pay the total on the form, which includes the court fee and fixed costs${ew ? " (if you pay within 14 days of service the costs are often lower; the form says)" : ""}, and any daily interest it mentions up to the day you pay. Pay ${w}, not the court, in a way you can prove, and write first asking them to confirm the claim will be withdrawn.`;
    case "payby":
      return ew
        ? `Two routes. Ask ${w} to put the claim on hold (a "stay") while you raise the money: if they agree in writing, there's no judgment. Or use the admission form (N9A) to admit the claim and offer to pay in full by a date. If judgment is entered, it's cancelled and removed from the register when it's paid in full within one calendar month of the judgment date, as if it was never there; judgment can follow soon after you respond, so offer a date a few weeks away, not months. Either way, answer by the date. Silence lets ${w} ask for judgment on their terms.`
        : `Use the response form to admit the claim and ask for time to pay in full by a date. Ask ${w} too: many will agree a short delay rather than spend more on the case.`;
    case "instal": {
      const m = read.months !== null ? ` At that rate it's cleared in about ${monthsWords(read.months)}.` : "";
      return ew
        ? `On the admission form (N9A), with your income and spending, offer what you can actually keep up.${m} If ${w} accepts, or the court sets a rate, judgment is entered: a CCJ on the register for six years, marked satisfied when it's paid off. The only way to avoid it is an agreement before judgment, so write to ${w} now offering the same amount and asking them to put the claim on hold. Many won't agree, but it costs nothing to ask. Never offer more than you can keep up: if a court-ordered payment is missed, ${w} can enforce for the whole balance.`
        : `On the response form, admit the claim and ask for time to pay at the rate you can keep up.${m} The court can set the rate if ${w} won't accept it. Offer only what you can keep up.`;
    }
    case "token":
      return `If you can't pay anything now, still answer: admit it on the form and offer a small amount (even £1 a month) with your income and spending, so the court sees why. A free debt adviser can check whether this debt is the one to deal with first, whether a breathing space (which pauses most creditor action for 60 days) or a debt solution fits, and help with the form. If you do nothing, ${w} can ask for judgment and choose what to ask the court for.`;
    case "part":
      return ew
        ? `Use the admission form (N9A) for the part you owe and the defence form (N9B) for the rest, and say exactly what you dispute and why. ${Who(read)} can accept your figure (judgment for that amount) or go on with the claim. ${read.track === "small" || read.track === "" ? "A defended claim of £10,000 or less goes to the small claims track: a free mediation call first, then if needed a short, informal hearing where you won't normally pay their lawyers' fees." : "Over £10,000, costs can follow the result, so get advice before you file."}`
        : `Use the response form to admit the part you owe and dispute the rest, saying exactly why. The court will then decide the disputed part.`;
    case "defend":
      return ew
        ? `On the defence form (N9B) or online, say which parts you deny and why, and what you think the true position is. A defence that just says "I dispute this" can be struck out. If you need their documents first (the agreement, statements, proof they own the debt), file an acknowledgment of service now: it admits nothing and adds 14 days. ${read.track === "small" || read.track === "" ? "A defended claim of £10,000 or less goes to the small claims track: a free one-hour mediation call first, then if needed a short, informal hearing, where the loser doesn't normally pay the other side's lawyers." : "Over £10,000, costs can follow the result, so get advice before you file."}`
        : `On the response form, say you dispute the claim and exactly why. The court will then fix how it's decided.`;
    case "ack":
      return ew
        ? `An acknowledgment of service (form N9, or online with the password on the form) tells the court you've received the claim and that you intend to defend all or part. It admits nothing, it costs nothing, and it moves your deadline from 14 days after service to 28. Use the time to ask ${w} for the documents behind the claim and work out what you owe. Before the new date, you'll still need to pay, admit or file a defence. If you need longer, ${w} can agree up to 28 more days.`
        : "Respond by the date on the form. If you need more time to see the documents, say on the response form that you dispute the claim, and ask the claimant for the paperwork.";
    case "defended":
      return ew
        ? "The court sends a notice of proposed allocation with a directions questionnaire (N180 for small claims); return it by the date given, or the defence can be struck out. For a defended money claim of £10,000 or less, the Small Claims Mediation Service then rings both sides for a free one-hour mediation; many claims settle there. If not, the court sets a hearing and tells you what to send (usually your documents and a short witness statement) and when. Go to the hearing. On the small claims track the loser doesn't normally pay the other side's lawyers."
        : "The court will tell you how the claim is decided and send any dates. Keep to them, and go to any hearing.";
    case "setaside":
      return ew
        ? `If the judgment was entered after you'd already paid or filed a defence in time, the court must set it aside. Otherwise it can, if you have a real prospect of defending the claim (or another good reason, such as never receiving the papers), and it asks first whether you applied promptly once you found out. Apply on form N244 to the court named on the judgment, with a short witness statement and a draft defence. There's a fee; ask for help with fees if you're on a low income. Weeks matter here: write today.`
        : "Ask the court that made the order about recalling or setting it aside, and do it straight away: the time limits are short. Citizens Advice Scotland or Advice NI can help.";
    case "cancel":
      return ew
        ? `A county court judgment stays on the register for six years, unless it's paid in full within one calendar month of the judgment date. Then it's cancelled and removed completely. Pay ${w} by ${actDate(read.cancelBy)}, get written proof, and ask the court for a certificate of cancellation (form N443, small fee) so the register is updated. Paid even a day later, it's marked "satisfied" but stays for the full six years.`
        : `Pay in full, get written proof, and ask for the register to be updated to show it's paid.`;
    case "vary":
      return ew
        ? `If the judgment says pay "forthwith", or sets instalments you can't keep up, apply on form N245 to pay by instalments you can afford, with your income and spending. There's a fee, with help with fees on a low income. Keep paying what you can meanwhile. When it's paid off, ask for a certificate of satisfaction (N443). If you never saw the claim, or don't owe it, setting the judgment aside is the route instead.`
        : "Ask the court to change the payment order to an amount you can afford (in Scotland, a time to pay order), with your income and spending.";
  }
}

/** The four doors, each with where it leads. */
export type DoorRow = { id: "pay" | "admit" | "defend" | "nothing"; title: string; form: string; leads: string; file: string; pick: boolean };

export function doorsOf(read: ClaimRead): DoorRow[] {
  if (!liveStage(read.inp) || read.door === "possession") return [];
  const ew = isEW(read);
  const d = read.door;
  return [
    {
      id: "pay",
      title: "Pay it in full",
      form: `Pay ${who(read)}; ask them to confirm the claim is withdrawn.`,
      leads: "The claim ends. No judgment.",
      file: "Nothing from the court.",
      pick: d === "pay",
    },
    {
      id: "admit",
      title: "Admit it, and offer to pay over time",
      form: ew ? "Admission form N9A, with your income and spending." : "The response form, asking for time to pay.",
      leads: "Judgment at the rate agreed or set by the court, unless the claimant agrees to put the claim on hold.",
      file: ew ? "A CCJ for six years, unless paid in full within a month of the judgment." : "A court decree or judgment on your record.",
      pick: d === "payby" || d === "instal" || d === "token",
    },
    {
      id: "defend",
      title: "Defend it (all or part)",
      form: ew ? "Defence form N9B (and N9A for any part you admit). Acknowledge first (N9) for 14 more days." : "The response form, saying what you dispute and why.",
      leads: ew ? "Mediation, then a hearing if it doesn't settle. Small claims: low costs risk." : "The court decides the dispute.",
      file: "Nothing unless you lose; then as above.",
      pick: d === "part" || d === "defend" || d === "ack",
    },
    {
      id: "nothing",
      title: "Do nothing",
      form: "Nothing.",
      leads: read.judgmentFrom
        ? `From ${letterDate(read.judgmentFrom)} the claimant can ask for judgment without a hearing, for the full amount, paid how they ask.`
        : "The claimant can ask for judgment without a hearing, for the full amount, paid how they ask.",
      file: ew ? "A CCJ for six years. Then bailiffs, deductions from wages or a charge on your home can follow." : "A decree or judgment, and enforcement can follow.",
      pick: false,
    },
  ];
}

export type DateLine = { on: string; title: string; body: string };

export function datesOf(read: ClaimRead): DateLine[] {
  const out: DateLine[] = [];
  const t = read.today;
  if (read.servedOn) out.push({ on: read.servedOn, title: "The claim counts as served", body: "The second business day after the court posted it. Your days run from here." });
  if (read.replyBy && read.inp.stage === "new")
    out.push({
      on: read.replyBy,
      title: usesIssueDate(read.inp) ? "Pay, admit, defend or acknowledge by" : "Respond by",
      body: usesIssueDate(read.inp) ? "14 days after service. Online or by post; posted forms must arrive by then." : "The date on your papers.",
    });
  if (read.defenceBy)
    out.push({
      on: read.defenceBy,
      title: read.inp.stage === "acknowledged" ? "Defence (or admission) due" : "Defence due, if you acknowledge first",
      body: "28 days after service.",
    });
  if (read.extendedBy && (read.door === "defend" || read.door === "ack" || read.door === "part"))
    out.push({
      on: read.extendedBy,
      title: "The latest the claimant can agree to",
      body: usesIssueDate(read.inp) ? "Up to 28 days more for the defence, if they agree. Tell the court in writing." : "Up to 28 days more, if the claimant agrees. Record it in the online account.",
    });
  if (read.judgmentFrom)
    out.push({ on: read.judgmentFrom, title: "Judgment can be asked for from", body: "If nothing has been filed by the day before. A late response still counts until they ask." });
  if (read.cancelBy && read.door === "cancel")
    out.push({ on: read.cancelBy, title: "Paid in full by now, the CCJ is cancelled", body: "One calendar month from the judgment date. Then ask for a certificate of cancellation (N443)." });
  if (read.door === "setaside") out.push({ on: t, title: "Send the set-aside application", body: "Promptness is the first thing the court weighs." });
  return out.filter((d) => isISODate(d.on)).sort((a, b) => (a.on < b.on ? -1 : a.on > b.on ? 1 : 0));
}

/** The dates worth a calendar reminder: the ones still ahead. */
export function remindersOf(read: ClaimRead): DateLine[] {
  return datesOf(read).filter((d) => d.on >= read.today && d.title !== "The claim counts as served");
}

export type Draft = { id: string; title: string; note: string; text: string };

function ref(): string {
  return "Claim number: [claim number]";
}
function sign(): string[] {
  return ["", "Yours faithfully,", "[Your name]", "[Your address]"];
}
function dear(read: ClaimRead): string {
  const w = read.inp.claimant.trim();
  return w && !/^the /i.test(w) ? `Dear ${w},` : "Dear Sir or Madam,";
}
function aboutLine(read: ClaimRead): string {
  const a = read.inp.about.trim();
  return a ? ` about ${a}` : "";
}

function payLetter(read: ClaimRead): Draft {
  return {
    id: "pay",
    title: "Letter to the claimant: paying in full",
    note: "Send it first (email is fine), then pay once they reply with the figure and how to pay. Keep the reply and the proof of payment.",
    text: [
      dear(read),
      "",
      ref(),
      "",
      `I've received the claim form${aboutLine(read)}. I intend to pay the claim in full, ${totalWords(read)} including the court fee and costs on the form, plus any interest due to the date of payment.`,
      "",
      "Please confirm by return the exact amount to settle the claim in full, how to pay it, and that once it's paid you will not ask for judgment and will file a notice of discontinuance with the court.",
      ...sign(),
    ].join("\n"),
  };
}

function stayLetter(read: ClaimRead, inFull: boolean): Draft {
  const offer = inFull
    ? "I can pay the claim in full by [date, within the next few weeks]."
    : `I can pay ${read.monthly !== null ? money(read.monthly) : "£[amount]"} a month, starting on [date]. I enclose a statement of my income and spending showing that this is what I can afford.`;
  return {
    id: "stay",
    title: "Letter to the claimant: asking them to put the claim on hold",
    note: "Send it now, and still file your admission by the deadline unless they agree in writing. An agreed pause (a stay) before judgment means no CCJ.",
    text: [
      dear(read),
      "",
      ref(),
      "",
      `I've received the claim form${aboutLine(read)} and I accept the debt. ${offer}`,
      "",
      `I'd like to settle this without a court judgment, which would cost us both more. Please agree to put the claim on hold (a stay) on those terms, and confirm that you will not ask for judgment ${inFull ? "before that date" : "while the payments are made"}.${isEW(read) ? " If you agree, I'll send a consent order for us both to sign, or please send one." : ""}`,
      "",
      read.late ? "As the response date has passed, please reply today." : `Please reply before ${actDate(liveDeadline(read))}, the date my response to the claim is due.`,
      ...sign(),
    ].join("\n"),
  };
}

function admissionWords(read: ClaimRead, inFull: boolean): Draft {
  const ew = isEW(read);
  const t = read.door === "part"
    ? `I admit ${read.owed !== null ? money(read.owed) : "£[amount]"} of the claim, for the reasons in my defence. I [will pay it by [date] / offer £[amount] a month, starting [date]], as shown in my statement of means.`
    : inFull
    ? "I admit the claim. I can't pay it all at once but can pay it in full by [date], when [the money will be available: savings maturing, a family loan, wages]."
    : read.door === "token"
      ? "I admit the claim. My income only covers essential living costs and priority bills at present, as shown in my statement of means. I offer £[1] a month until my circumstances improve, and will tell the claimant if they change."
      : `I admit the claim and offer ${read.monthly !== null ? money(read.monthly) : "£[amount]"} a month, starting [date]. This is what's left after my essential living costs and priority bills, as shown in my statement of means.`;
  return {
    id: "admission",
    title: ew ? "What to write on the admission form (N9A)" : "What to write on the response form",
    note: ew
      ? "Fill in every box of the income and spending section honestly; it's what the court uses if the claimant rejects your offer. A debt adviser can check it."
      : "Include your income and spending, so the court can see the offer is fair.",
    text: t,
  };
}

function docsLetter(read: ClaimRead): Draft {
  const credit = read.inp.reasons.includes("agreement");
  const lines = [
    dear(read),
    "",
    ref(),
    "",
    `I've received the claim form${aboutLine(read)}. ${read.inp.stage === "acknowledged" ? "I have filed an acknowledgment of service and" : "I am filing an acknowledgment of service and"} intend to defend the claim. Nothing in this letter admits the debt.`,
    "",
    "Under Civil Procedure Rule 31.14, please send me copies of the documents referred to in the particulars of claim, and in any event:",
    "- the agreement or contract the claim is based on;",
    "- a statement of account showing every charge and payment, with the date of the last payment;",
    "- the default notice, or notice of termination, if any;",
    "- if the debt was sold to you, the notice of assignment;",
    "- the letter of claim you sent under the Pre-Action Protocol for Debt Claims, if any.",
  ];
  if (credit)
    lines.push(
      "",
      "Separately, under section 78 of the Consumer Credit Act 1974 (section 77 for a loan), please send a copy of the executed agreement and a statement. I enclose a £1 postal order for the fee.",
    );
  lines.push(
    "",
    `So that I can respond properly once I have the documents, please agree under CPR 15.5 to extend the time for my defence by 28 days${read.extendedBy && usesIssueDate(read.inp) ? `, to ${letterDate(read.extendedBy)}` : ""}. I'll tell the court of the agreement in writing.`,
    ...sign(),
  );
  return {
    id: "docs",
    title: "Letter to the claimant: the documents, and 28 more days",
    note: "Send it the day you acknowledge. If they agree to the extra time, write to the court with the new date. If they don't reply, file your defence by the date anyway, saying which documents you asked for and didn't get.",
    text: lines.join("\n"),
  };
}

const DEFENCE_PARAS: Record<Reason, (read: ClaimRead) => string> = {
  notmine: () =>
    "The Defendant does not recognise the alleged debt and denies that they entered into any agreement with the Claimant or its predecessor. The Claimant is put to strict proof of the agreement, of the Defendant's liability and of the sums claimed.",
  paid: () =>
    "The Defendant has paid [all / £[amount] of] the sum claimed, on [date(s)] by [method], as shown by [bank statements / receipts], copies of which will be provided. The Defendant denies that the sum claimed is owed.",
  amount: () =>
    "The Defendant denies the amount claimed. [Charges / interest / fees] of £[amount] have been added which were not agreed under the contract [or: are unfair under the Consumer Rights Act 2015], and payments of £[amount] have not been credited. The Claimant is put to proof of how the sum claimed is calculated.",
  barred: () =>
    "The Defendant's last payment towards, and last written acknowledgment of, the alleged debt was more than six years before the claim was issued, on or about [date]. The claim is statute-barred under section 5 of the Limitation Act 1980.",
  faulty: () =>
    "The Defendant denies that the sum claimed is due because [the goods were faulty / the work was not carried out with reasonable care and skill / the service was not provided as agreed], in breach of the Consumer Rights Act 2015. In particular: [what went wrong, with dates]. [The Defendant counterclaims £[amount] for the cost of putting it right.]",
  protocol: () =>
    "The Claimant did not send a letter of claim in accordance with the Pre-Action Protocol for Debt Claims before issuing this claim. The Defendant asks the court to stay the claim so that the Protocol can be followed, and to take the Claimant's non-compliance into account when deciding costs.",
  agreement: () =>
    `The Defendant requested a copy of the executed credit agreement under section 78 of the Consumer Credit Act 1974 on [date]. [The Claimant has not complied, and while that continues it is not entitled to enforce the agreement (section 78(6)).] The Claimant is put to proof that a properly executed agreement exists.`,
  parking: () =>
    "The Defendant denies liability for the parking charge. [The signage did not make the terms clear / the Defendant was not the driver and the requirements of Schedule 4 of the Protection of Freedoms Act 2012 for keeper liability were not met / the charge exceeds the sum stated on the signs / there was a grace period / the Defendant had a permit.] The Claimant is put to strict proof of its claim, including its authority from the landowner.",
};

function defenceDraft(read: ClaimRead): Draft {
  const reasons = read.inp.reasons.length ? read.inp.reasons : (["notmine"] as Reason[]);
  const paras: string[] = [];
  if (read.door === "part")
    paras.push(
      `The Defendant admits that ${read.owed !== null ? money(read.owed) : "£[amount]"} is owed${aboutLine(read)} and has completed the admission form for that sum. The rest of the claim is denied, for the reasons below.`,
    );
  for (const r of reasons) paras.push(DEFENCE_PARAS[r](read));
  paras.push("Save as admitted above, the Defendant denies the claim and denies that the Claimant is entitled to the sum claimed, interest or costs.");
  const numbered = paras.map((p, i) => `${i + 1}. ${p}`);
  return {
    id: "defence",
    title: read.door === "part" ? "Defence to the part you dispute: a starting draft" : "Defence: a starting draft",
    note: "Keep only what's true for you, replace every [bracket], and add dates and amounts. The court reads it at face value, so say what happened. Sign the statement of truth only when it's accurate. A free adviser can check it before you file.",
    text: ["DEFENCE", "", ...numbered, "", "Statement of truth: I believe that the facts stated in this defence are true. I understand that proceedings for contempt of court may be brought against anyone who makes, or causes to be made, a false statement in a document verified by a statement of truth without an honest belief in its truth."].join("\n"),
  };
}

function setAsideDraft(read: ClaimRead): Draft {
  const never = read.inp.judgmentWhy === "never";
  return {
    id: "setaside",
    title: "Witness statement to set the judgment aside: a starting draft",
    note: "Attach it to form N244, with a draft defence (the defence draft above is a starting point). Say when and how you found out, and why you acted when you did. Ask for help with the fee if you're on a low income.",
    text: [
      "WITNESS STATEMENT OF [YOUR NAME]",
      "",
      `1. I am the Defendant. I make this statement in support of my application to set aside the judgment entered on ${isISODate(read.inp.judgmentOn) ? letterDate(read.inp.judgmentOn) : "[date]"}.`,
      never
        ? "2. I did not receive the claim form. At the time it was sent I was living at [address], having moved from [address the claim was sent to] on [date]. [The Claimant knew my new address because ...]. I first learned of the judgment on [date], when [I received a letter / checked my credit file]."
        : "2. I received the claim form but did not respond in time because [reason]. I first learned that judgment had been entered on [date].",
      `3. I have acted promptly: I am making this application [number] days after learning of the judgment.`,
      "4. I have a real prospect of successfully defending the claim, because [short reasons]. A draft defence is attached.",
      "5. I ask the court to set the judgment aside and to allow me to file my defence.",
      "",
      "Statement of truth: I believe that the facts stated in this witness statement are true. I understand that proceedings for contempt of court may be brought against anyone who makes, or causes to be made, a false statement in a document verified by a statement of truth without an honest belief in its truth.",
      "",
      "Signed: [your name]   Date: [date]",
    ].join("\n"),
  };
}

function cancelLetter(read: ClaimRead): Draft {
  return {
    id: "cancel",
    title: "Letter to the court: the certificate of cancellation",
    note: `Send it with form N443, the fee and proof of payment, once ${who(read)} has the money. Paid within the month, the entry is removed from the register.`,
    text: [
      "Dear Sir or Madam,",
      "",
      ref(),
      "",
      `Judgment was entered against me in this claim on ${isISODate(read.inp.judgmentOn) ? letterDate(read.inp.judgmentOn) : "[date]"}. I paid the judgment in full to ${who(read)} on [date], within one month of the judgment. I enclose proof of payment, form N443 and the fee.`,
      "",
      "Please issue a certificate of cancellation and notify the Register of Judgments, Orders and Fines that the entry should be removed.",
      ...sign(),
    ].join("\n"),
  };
}

export function draftsOf(read: ClaimRead): Draft[] {
  switch (read.door) {
    case "pay":
      return [payLetter(read)];
    case "payby":
      return [stayLetter(read, true), admissionWords(read, true)];
    case "instal":
    case "token":
      return [stayLetter(read, false), admissionWords(read, false)];
    case "part":
      return [defenceDraft(read), admissionWords(read, false), docsLetter(read)];
    case "defend":
    case "ack":
      return [docsLetter(read), defenceDraft(read)];
    case "setaside":
      return [setAsideDraft(read), defenceDraft(read)];
    case "cancel":
      return isEW(read) ? [cancelLetter(read)] : [];
    default:
      return [];
  }
}

/** Where each outcome leaves your credit file (England and Wales). */
export type FileRow = { outcome: string; file: string; mine: boolean };

export function fileRows(read: ClaimRead): FileRow[] {
  if (!isEW(read) || read.door === "possession") return [];
  const d = read.door;
  return [
    { outcome: "Paid in full, or settled and put on hold, before judgment", file: "No CCJ at all.", mine: d === "pay" },
    { outcome: "Defended and won", file: "No CCJ.", mine: false },
    { outcome: "Judgment, then paid in full within one calendar month", file: "Cancelled and removed from the register.", mine: d === "payby" || d === "cancel" },
    { outcome: "Judgment, paid by instalments or later", file: "On the register for six years; marked satisfied once paid.", mine: d === "instal" || d === "token" || d === "vary" },
    { outcome: "Default judgment (nobody answered)", file: "Six years, at the rate the claimant asked for, unless set aside.", mine: d === "setaside" },
  ];
}

export function checksOf(read: ClaimRead): string[] {
  const out: string[] = [];
  const ew = isEW(read);
  const rs = read.inp.reasons;
  if (read.door === "possession") return out;
  if (liveStage(read.inp)) {
    out.push(
      ew
        ? "Check it's a real claim. A genuine one comes from the court (usually the County Court Business Centre or Civil National Business Centre), has a claim number and a response pack, and can be checked with the court using the contact details on gov.uk, not a number on the letter. A \"letter before action\" from a firm isn't a court claim yet."
        : "Check it's a real court form with a case reference, not a firm's letter dressed up to look like one. Check with the court using contact details you find yourself.",
    );
    if (read.closedDay) out.push("The deadline falls on a weekend or bank holiday. The rules let you file on the next day the court office is open, but don't rely on it: file before.");
    if (ew && read.inp.route === "paper") out.push("If you received the papers late, the date still runs from deemed service, but tell the court in your response. If the form says the particulars of claim will follow, your 14 days run from when they're served, but acknowledge anyway.");
    if (ew && read.inp.route === "online") out.push("For an online claim, respond in the online account with the details on the letter or email. You can record an extension of up to 28 days there if the claimant agrees.");
  }
  if (rs.includes("barred")) out.push("A debt over six years old (five in Scotland) can't be enforced in court, but the court won't notice by itself. It has to be in your defence, with the date of your last payment.");
  if (rs.includes("protocol")) out.push("Missing the letter of claim doesn't end the claim by itself. Say so in the defence and ask for the claim to be paused while the protocol is followed.");
  if (rs.includes("agreement")) out.push("A section 78 request costs £1 by postal order. If the creditor can't produce the agreement, it can't enforce it while that lasts; it doesn't wipe the debt.");
  if (rs.includes("parking")) out.push("Private parking claims have their own common defences (signs, keeper liability, the landowner's contract). The parking ticket tool goes through them.");
  if (read.track === "small") out.push("At £10,000 or under, a defended claim goes to the small claims track. The losing side doesn't normally pay the other's lawyers, only fixed costs, court fees and limited expenses.");
  if (read.track === "fast" || read.track === "intermediate" || read.track === "multi") out.push(`At ${totalWords(read)}, this is above the small claims limit, and costs can follow the result. Get advice before you defend.`);
  if (read.inp.region !== "ew" && read.total !== null && read.total > SMALL_LIMIT_SCOT_NI) out.push("Above £5,000 the claim is outside simple procedure (Scotland) or small claims (Northern Ireland). Get advice.");
  if (read.door === "instal" || read.door === "token" || read.door === "vary") out.push("If you have other debts too, put the priority ones (rent or mortgage, council tax, energy) first. A court judgment for an ordinary debt isn't automatically a priority, though enforcement can follow if you miss payments.");
  if (read.door === "cancel" || read.door === "payby") out.push("Pay the claimant directly, never the court, in a way you can prove. Keep the receipt with the judgment.");
  if (ew) out.push("If you've moved, give the court and the claimant your new address. Papers sent to your last known address usually count as served.");
  out.push("Ignoring a hearing date is as costly as ignoring the claim. If you can't go, tell the court in writing at once.");
  return out;
}

export function regionNote(read: ClaimRead): string {
  if (read.inp.region === "scot")
    return "Scotland: most money claims up to £5,000 use simple procedure. The claim form gives a last date for response; reply on the Response Form, admitting (with an application for time to pay), or disputing. Citizens Advice Scotland and the Scottish Courts and Tribunals Service guides explain the forms. The England and Wales dates and CCJ rules here don't apply.";
  if (read.inp.region === "ni")
    return "Northern Ireland: claims up to £5,000 are usually small claims, larger debts by civil bill; judgments are enforced by the Enforcement of Judgments Office. Use the response date on your papers. Advice NI (0800 915 4604) can help. The England and Wales dates and CCJ rules here don't apply.";
  return "";
}

export function claimRule(read: ClaimRead): string {
  if (read.door === "setaside") return "A judgment I never answered can be undone, but the clock that matters now is how fast I act.";
  if (read.door === "cancel") return "A judgment paid in full within a month is wiped; a day later, it stays six years.";
  if (read.door === "possession") return "With a claim for my home, the date that matters most is the hearing, and I'll be there.";
  if (read.door === "defended") return "Every date in the court's letters is a deadline, and I'll meet each one, hearing included.";
  return "Silence is an answer, and it's the worst one: whatever I decide, the court hears it by the date.";
}

export function claimSummary(read: ClaimRead): string {
  const lines: string[] = [];
  lines.push(`A court claim${read.inp.about.trim() ? `: ${read.inp.about.trim()}` : ""}${read.inp.claimant.trim() ? ` (${read.inp.claimant.trim()})` : ""}`, "");
  lines.push(claimHeadline(read), "", claimBody(read), "");
  const doors = doorsOf(read);
  if (doors.length) {
    lines.push("The four answers:");
    for (const d of doors) lines.push(`- ${d.title}${d.pick ? " (the fit here)" : ""}: ${d.leads} Credit file: ${d.file}`);
    lines.push("");
  }
  const ds = datesOf(read);
  if (ds.length) {
    lines.push("The dates:");
    for (const d of ds) lines.push(`- ${letterDate(d.on)}: ${d.title}. ${d.body}`);
    lines.push("");
  }
  const checks = checksOf(read);
  if (checks.length) {
    lines.push("Worth knowing:");
    for (const c of checks) lines.push(`- ${c}`);
    lines.push("");
  }
  for (const dr of draftsOf(read)) lines.push(`${dr.title}:`, dr.text, "");
  const rn = regionNote(read);
  if (rn) lines.push(rn, "");
  lines.push(`The line: ${claimRule(read)}`);
  lines.push("", "Not legal advice. National Debtline (0808 808 4000), StepChange, Citizens Advice and Advice NI help with court forms for free.");
  return lines.join("\n");
}

// ---- Storage ----

const REGIONS: ClaimRegion[] = ["ew", "scot", "ni"];
const KINDS: ClaimKind[] = ["money", "possession"];
const ROUTES: ClaimRoute[] = ["paper", "online"];
const STAGES: ClaimStage[] = ["new", "acknowledged", "defended", "judgment"];
const OWES: Owe[] = ["all", "some", "none", "unsure"];
const CANPAYS: CanPay[] = ["now", "month", "instalments", "nothing"];
const WHYS: JudgmentWhy[] = ["never", "dispute", "owe"];

function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}
function str(v: unknown, max = 40): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}
function date(v: unknown): string {
  const s = str(v, 10);
  return isISODate(s) ? s : "";
}

export function parseClaimInputs(raw: unknown): ClaimInputs {
  if (!raw || typeof raw !== "object") return BLANK_CLAIM;
  const v = raw as Record<string, unknown>;
  return {
    claimant: str(v.claimant, 60),
    about: str(v.about, 60),
    region: oneOf(v.region, REGIONS),
    kind: oneOf(v.kind, KINDS),
    route: oneOf(v.route, ROUTES),
    stage: oneOf(v.stage, STAGES),
    issued: date(v.issued),
    respondBy: date(v.respondBy),
    judgmentOn: date(v.judgmentOn),
    total: str(v.total, 20),
    owe: oneOf(v.owe, OWES),
    owed: str(v.owed, 20),
    canPay: oneOf(v.canPay, CANPAYS),
    monthly: str(v.monthly, 20),
    reasons: Array.isArray(v.reasons) ? REASON_IDS.filter((id) => (v.reasons as unknown[]).includes(id)) : [],
    judgmentWhy: oneOf(v.judgmentWhy, WHYS),
  };
}

function weekdayOnOrBefore(iso: string): string {
  let d = iso;
  for (let i = 0; i < 7 && !isBusinessDay(d); i++) d = addDaysISO(d, -1);
  return d;
}

/**
 * The worked example: Alex gets a claim form from a debt buyer for an old
 * catalogue account: £1,050 plus interest, an £80 court fee and £80 of
 * costs, £1,276 in all, issued nine days ago. Alex owes it, can't pay it this
 * week, but a sister has offered to lend the money at the end of the month.
 * Alex's plan was to wait until then and pay.
 */
export function claimExample(today = todayISO()): ClaimInputs {
  return {
    ...BLANK_CLAIM,
    claimant: "Lowfield Credit Ltd",
    about: "the old catalogue account",
    region: "ew",
    kind: "money",
    route: "paper",
    stage: "new",
    issued: weekdayOnOrBefore(addDaysISO(today, -9)),
    total: "£1,276",
    owe: "all",
    canPay: "month",
  };
}
