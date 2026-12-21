/**
 * The read behind "Scammed or Money Taken: Will Your Bank Pay It Back, and
 * What Do You Write?" (/fraud).
 *
 * /scam stops at "call your bank now". This picks up the next day, when the
 * bank has said no, or "it's a civil dispute", or paid back all but £100, or
 * said nothing at all. It answers one question first, because everything else
 * follows from it: who pressed the button?
 *
 *   - Someone else made the payment (your card used, your account got into,
 *     a code you read out used by them). It's *unauthorised*. The Payment
 *     Services Regulations 2017 say the bank must refund it by the end of the
 *     next business day (reg 76), you can be asked to bear at most £35
 *     (reg 77), and you lose that only if you acted fraudulently or with
 *     "gross negligence", which the bank has to prove, with evidence it gives
 *     you (reg 75). Tell the bank within 13 months of the debit (reg 74).
 *   - You made it, because you were tricked. It's an *authorised push
 *     payment* scam. For UK transfers by Faster Payments or CHAPS made on or
 *     after 7 October 2024, the Payment Systems Regulator's mandatory
 *     reimbursement rules apply: reimbursed within five business days of the
 *     claim (up to 35 if the bank "stops the clock" to ask for information),
 *     up to £85,000 a claim, an optional excess of up to £100, claims within
 *     13 months of the last payment. The bank can refuse only if you were
 *     "grossly negligent" against the consumer standard of caution (ignoring
 *     a specific intervention from the bank or police, not reporting
 *     promptly, not answering reasonable requests for information, not
 *     agreeing to a police report), or if it's a private civil dispute, or
 *     first-party fraud. The standard of caution and the excess don't apply if
 *     you were vulnerable and it affected your ability to protect yourself.
 *     It's all or nothing: there's no "shared blame" half refund under the
 *     rules. Sources (search summaries, December 2026; psr.org.uk was blocked
 *     from this environment): PSR PS23/4 and SR1 (December 2023), PS24/7 on
 *     the £85,000 cap, PS24/6 and the civil dispute guidance (September 2024,
 *     the burden is on the bank to show it's a civil dispute; dishonesty that
 *     goes to the purpose of the payment makes it a scam; receiving
 *     "returns" doesn't make an investment scam a civil dispute). The PSR's
 *     dashboard (July 2026): 82% of claims resolved within five days in
 *     Q1 2026, about 88–89% of money claimed returned. HM Treasury confirmed
 *     in April 2026 that the PSR's functions move to the FCA, with the
 *     reimbursement rules preserved.
 *   - Outside both: a card payment (chargeback or section 75 instead), money
 *     sent abroad, cash, gift cards, crypto, a payment app's own balance, or
 *     money moved first into an account in your own name. There's no
 *     automatic right, but there is still a complaint: the bank should have
 *     spotted a payment that was out of character and stopped to ask. The
 *     Financial Ombudsman decides on what's fair and reasonable and has
 *     ordered refunds from the point a bank should have stepped in
 *     (Philipp v Barclays [2023] UKSC 25 removed a strict legal duty, not the
 *     ombudsman's view of good practice or the FCA's Consumer Duty).
 *
 * Complaints: eight weeks for the bank to send a final response (15 business
 * days for complaints about payment services rights, such as an unauthorised
 * payment), then six months to take it to the Financial Ombudsman.
 *
 * Pure data and functions, no React, so the read can be checked by a script.
 */

import { addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";
import { addWorkingDaysISO } from "./repairs";

export { isISODate, letterDate, todayISO };

export type How = "" | "tricked" | "taken" | "code";
export type CodeWho = "" | "they" | "me";
export type Pay = "" | "uk" | "own" | "card" | "abroad" | "cash" | "app";
export type Scam = "" | "purchase" | "impersonation" | "investment" | "romance" | "invoice" | "family" | "job" | "other";
export type Stage = "" | "notyet" | "waiting" | "info" | "refused" | "civil" | "partial" | "final";
export type Warned = "" | "none" | "screen" | "call" | "told";
export type YesNo = "" | "yes" | "no";

export type FraudInputs = {
  how: How;
  /** For "code": who made the payment in the end. */
  codeWho: CodeWho;
  pay: Pay;
  scam: Scam;
  /** Total lost, in pounds, as typed. */
  amount: string;
  firstOn: string;
  lastOn: string;
  /** Was anything making it harder to protect yourself? */
  vulnerable: YesNo;
  warned: Warned;
  /** Did the scammer tell you what to say to the bank? */
  coached: YesNo;
  stage: Stage;
  /** The day you told the bank (the claim). */
  reportedOn: string;
  /** The date of the bank's answer. */
  responseOn: string;
  /** The day you made a formal complaint. */
  complainedOn: string;
  policeRef: string;
  yourName: string;
  bankName: string;
  reference: string;
  /** Who the money went to, as the bank showed it. */
  payee: string;
};

export const BLANK_FRAUD: FraudInputs = {
  how: "",
  codeWho: "",
  pay: "",
  scam: "",
  amount: "",
  firstOn: "",
  lastOn: "",
  vulnerable: "",
  warned: "",
  coached: "",
  stage: "",
  reportedOn: "",
  responseOn: "",
  complainedOn: "",
  policeRef: "",
  yourName: "",
  bankName: "",
  reference: "",
  payee: "",
};

/** The first day the mandatory reimbursement rules apply to. */
export const SCHEME_START = "2024-10-07";
export const CAP = 85_000;
export const EXCESS = 100;
export const SCHEME_DAYS = 5;
export const STOP_CLOCK_DAYS = 35;
export const CLAIM_MONTHS = 13;
export const UNAUTH_LIABILITY = 35;
export const COMPLAINT_WEEKS = 8;
export const PSD_COMPLAINT_DAYS = 15;
export const FOS_MONTHS = 6;

/** Which rulebook the money sits under. */
export type Route = "unauth" | "scheme" | "old" | "card" | "own" | "outside";

export type FraudRead = {
  route: Route;
  /** Some payments before 7 October 2024 and some after. */
  mixed: boolean;
  /** Past the 13 months for a claim under the route's own rules. */
  late: boolean;
  /** The 13-month date, if we know the last payment. */
  claimBy: string | null;
  /** When the bank should have paid, if a claim is in. */
  dueOn: string | null;
  /** The outer limit if the bank stopped the clock. */
  outerOn: string | null;
  /** When a complaint answer is due. */
  complaintDue: string | null;
  /** The last day to take it to the ombudsman, from a final response. */
  fosBy: string | null;
  /** The bank is past its own deadline. */
  overdue: boolean;
  amount: number;
  overCap: boolean;
  notes: Note[];
};

export type Note = { tone: "for" | "against" | "plain"; head: string; body: string };

export function amountOf(inp: FraudInputs): number {
  const n = Number(inp.amount.replace(/[£,\s]/g, ""));
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : 0;
}

export function money(n: number): string {
  return `£${n.toLocaleString("en-GB", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
}

function authorised(inp: FraudInputs): boolean {
  return inp.how === "tricked" || (inp.how === "code" && inp.codeWho === "me");
}

export function fraudReady(inp: FraudInputs): boolean {
  if (!inp.how || !inp.stage) return false;
  if (inp.how === "code" && !inp.codeWho) return false;
  if (authorised(inp) && !inp.pay) return false;
  return true;
}

export function routeOf(inp: FraudInputs): Route {
  if (!authorised(inp)) return "unauth";
  switch (inp.pay) {
    case "card":
      return "card";
    case "own":
      return "own";
    case "abroad":
    case "cash":
    case "app":
      return "outside";
    default:
      if (isISODate(inp.lastOn) && inp.lastOn < SCHEME_START) return "old";
      return "scheme";
  }
}

export function readFraud(inp: FraudInputs, today = todayISO()): FraudRead | null {
  if (!fraudReady(inp)) return null;
  const route = routeOf(inp);
  const mixed = route === "scheme" && isISODate(inp.firstOn) && inp.firstOn < SCHEME_START;
  const claimBy = isISODate(inp.lastOn) ? addMonthsISO(inp.lastOn, CLAIM_MONTHS) : null;
  const late =
    (route === "scheme" || route === "unauth") &&
    !!claimBy &&
    (inp.stage === "notyet" ? today > claimBy : isISODate(inp.reportedOn) && inp.reportedOn > claimBy);
  const claimed = inp.stage !== "notyet" && isISODate(inp.reportedOn);
  let dueOn: string | null = null;
  let outerOn: string | null = null;
  if (claimed && route === "scheme") {
    dueOn = addWorkingDaysISO(inp.reportedOn, SCHEME_DAYS);
    outerOn = addWorkingDaysISO(inp.reportedOn, STOP_CLOCK_DAYS);
  } else if (claimed && route === "unauth") {
    dueOn = addWorkingDaysISO(inp.reportedOn, 1);
  }
  const complaintDue = isISODate(inp.complainedOn)
    ? route === "unauth"
      ? addWorkingDaysISO(inp.complainedOn, PSD_COMPLAINT_DAYS)
      : addDaysISO(inp.complainedOn, COMPLAINT_WEEKS * 7)
    : null;
  const fosBy = inp.stage === "final" && isISODate(inp.responseOn) ? addMonthsISO(inp.responseOn, FOS_MONTHS) : null;
  const waitingOn = inp.stage === "info" ? outerOn : dueOn;
  const overdue = (inp.stage === "waiting" || inp.stage === "info") && !!waitingOn && today > waitingOn;
  const amount = amountOf(inp);
  const overCap = route === "scheme" && amount > CAP;
  const read: FraudRead = { route, mixed, late, claimBy, dueOn, outerOn, complaintDue, fosBy, overdue, amount, overCap, notes: [] };
  read.notes = notesOf(inp, read);
  return read;
}

function d(iso: string | null): string {
  return iso ? letterDate(iso) : "";
}

export function fraudHeadline(inp: FraudInputs, read: FraudRead): string {
  if (inp.stage === "notyet") {
    return "Call your bank now, on 159 or the number on your card. Then put the claim in writing.";
  }
  if (inp.stage === "final") {
    return read.fosBy ? `Take it to the Financial Ombudsman by ${d(read.fosBy)}.` : "Take it to the Financial Ombudsman. It's free.";
  }
  if (read.overdue) {
    return read.route === "unauth" ? "They're late. This should have been refunded by now." : "They're past the deadline. Chase it today, and complain.";
  }
  if (read.late) return "It's past 13 months, so the automatic rules have closed. A complaint can still work.";
  switch (inp.stage) {
    case "refused":
      if (read.route === "scheme") return "A refusal has to show you were grossly negligent. Ask them to prove it.";
      if (read.route === "unauth") return "They have to prove you authorised it, or were grossly negligent. Ask for their evidence.";
      if (read.route === "old") return "Under the old code, a refusal has to show you ignored a clear warning. Ask them to show it.";
      return "Complain: the question is whether they should have stopped it.";
    case "civil":
      return read.route === "scheme" || read.route === "old"
        ? "It's for the bank to show this is a civil dispute, not you to show it isn't."
        : "Complain: the question is whether they should have stopped it.";
    case "partial":
      return read.route === "scheme" ? "Under the rules it's all or nothing, less £100 at most. Ask for the rest." : "Ask for the rest, and say why in writing.";
    case "info":
      return read.outerOn ? `Answer them quickly. Their outer limit is ${d(read.outerOn)}.` : "Answer them quickly, in writing.";
    default:
      break;
  }
  switch (read.route) {
    case "unauth":
      return read.dueOn ? `This wasn't you. They should refund it by ${d(read.dueOn)}.` : "This wasn't you, so the bank should refund it by the end of the next working day.";
    case "scheme":
      return read.dueOn ? `Your bank should pay this back by ${d(read.dueOn)}.` : "Your bank should pay this back within five working days of your claim.";
    case "old":
      return "Before October 2024, so the old voluntary code applies. Claim, then complain.";
    case "card":
      return "A card payment: ask for a chargeback, or claim under section 75.";
    case "own":
      return "Claim for the payment that left an account in your name to someone else.";
    case "outside":
      return "No automatic refund here. Complain that the bank should have stopped it.";
  }
}

export function fraudBody(inp: FraudInputs, read: FraudRead): string {
  const bank = inp.bankName.trim() || "your bank";
  switch (read.route) {
    case "unauth":
      return `Someone else made this payment, so in law you didn't authorise it${inp.how === "code" ? ", even if you read out or typed a code" : ""}. ${capital(bank)} must refund it as soon as possible, and by the end of the next business day after you tell them. You can be asked to bear up to £${UNAUTH_LIABILITY} at most. They can refuse only if they show you acted fraudulently or with gross negligence, a high bar, and they have to give you their evidence. Telling them within 13 months of the payment keeps the right.`;
    case "scheme":
      return `You sent it, but you were tricked, and it went by UK bank transfer${read.mixed ? " (at least partly after 7 October 2024)" : ""}. Under the reimbursement rules that started on 7 October 2024, ${bank} must pay you back within five working days of your claim, or up to 35 if it pauses to ask for information. Up to £85,000, less an excess of up to £100 (none if you were vulnerable). It can refuse only if it shows you were grossly negligent, or that this is a civil dispute rather than a scam. There's no half refund for "sharing the blame".`;
    case "old":
      return `The payments were before 7 October 2024, when the mandatory rules began. Most big banks had signed the voluntary Contingent Reimbursement Model code, which also expected scam victims to be refunded unless they ignored effective warnings or had no reasonable basis for believing the payee. Claim under it, and if ${bank} says no, complain. The Financial Ombudsman decides on what's fair, and looks at whether the bank should have stepped in.`;
    case "card":
      return `The reimbursement rules cover bank transfers, not card payments. But cards have their own route: a chargeback through your card provider (for debit and credit cards), and for a credit card purchase between £100 and £30,000, section 75, which makes the card company jointly liable with the seller. If you never got what you paid for, that's usually the stronger route.`;
    case "own":
      return `Moving money into an account in your own name (a crypto exchange, an account they told you to open) isn't covered, because the payee is you. What matters is the payment that left that account to someone else. If that was a UK bank transfer from an account in your name, claim from the firm that sent it. If it was crypto, there's no automatic right; complain to your first bank that it should have spotted the pattern.`;
    case "outside":
      return `${inp.pay === "abroad" ? "Payments to accounts abroad" : inp.pay === "app" ? "A payment app's own balance" : "Cash, gift cards and crypto"} aren't covered by the reimbursement rules. You can still complain to ${bank}: banks are expected to watch for payments that are out of character and stop to ask, and the Financial Ombudsman has ordered refunds from the point a bank should have stepped in.`;
  }
}

function capital(s: string): string {
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}

function notesOf(inp: FraudInputs, read: FraudRead): Note[] {
  const n: Note[] = [];
  const schemeish = read.route === "scheme" || read.route === "old";
  if (read.late) {
    n.push({
      tone: "against",
      head: "Past 13 months.",
      body: `The 13 months from the last payment ended on ${d(read.claimBy)}. Claim anyway, and complain: the ombudsman's own time limit is six years from the event, or three from when you knew, and it still asks whether the bank should have stopped the payment.`,
    });
  }
  if (inp.vulnerable === "yes") {
    n.push({
      tone: "for",
      head: "What made you vulnerable counts.",
      body: read.route === "scheme"
        ? "Illness, grief, age, money worries, being alone, being under pressure: if it affected your ability to protect yourself, the standard of caution doesn't apply and neither does the excess. Say what it was, and how it played a part."
        : "Banks have to treat customers in vulnerable circumstances with particular care. Say what it was, and how it made the scam harder to spot.",
    });
  }
  if (read.route === "unauth" && inp.how === "code") {
    n.push({
      tone: "for",
      head: "Reading out a code isn't automatically gross negligence.",
      body: "Banks often say it is. The bar is a serious degree of carelessness, and the ombudsman has often found that someone tricked by a convincing call from \"the bank\" didn't meet it. The bank has to prove it, and give you its evidence.",
    });
  }
  if (schemeish && inp.warned === "screen") {
    n.push({
      tone: "for",
      head: "A general on-screen warning isn't an intervention.",
      body: "The rules mean a specific warning about this payment, with a clear view of how likely it was a scam, from the bank or the police. Clicking past a standard pop-up isn't gross negligence on its own.",
    });
  }
  if (inp.warned === "told") {
    n.push({
      tone: "against",
      head: "Being told it was a scam is the bank's strongest card.",
      body: "If the bank or the police told you plainly it was a scam and you went ahead, a refusal can stand. But it has to have been a clear, specific warning, and if you were vulnerable, or the scammer was coaching you through it, say so.",
    });
  }
  if (inp.warned === "call" && schemeish) {
    n.push({
      tone: "plain",
      head: "Ask for the call recording.",
      body: "If the bank called or paused the payment, what it actually said decides a lot. Ask for the recording; a subject access request gets it if they won't.",
    });
  }
  if (inp.coached === "yes") {
    n.push({
      tone: "plain",
      head: "Say they told you what to tell the bank.",
      body: "Scammers script the answers to the bank's questions. Say so plainly: it's common, the ombudsman knows it, and it explains why the bank's questions didn't stop you. Hiding it makes your account harder to trust.",
    });
  }
  if (inp.scam === "purchase" && (schemeish || inp.stage === "civil")) {
    n.push({
      tone: "plain",
      head: "Bought something that never came?",
      body: "Banks sometimes call this a civil dispute. It's a scam if the seller never meant to send it: they vanished or blocked you, the listing or photos were copied, the account name didn't match the seller, other buyers were caught the same way. It's a civil dispute if a real seller sent something poor or late. The bank has to show which.",
    });
  }
  if (inp.scam === "investment") {
    n.push({
      tone: "for",
      head: "Getting some \"returns\" doesn't make it a civil dispute.",
      body: "Small early payouts are how investment scams build trust. The regulator's guidance says a bank shouldn't treat returns as proof it was a real investment.",
    });
  }
  if (inp.scam === "invoice") {
    n.push({
      tone: "for",
      head: "Changed bank details are a classic scam.",
      body: "A builder's, solicitor's or supplier's \"new account details\" by email. Tell the real firm too: its email may have been hacked, and it should know.",
    });
  }
  if (read.overCap) {
    n.push({
      tone: "plain",
      head: `Over £${CAP.toLocaleString("en-GB")}.`,
      body: `The rules reimburse up to £${CAP.toLocaleString("en-GB")} a claim. For the rest, complain that the bank should have stopped the payments; the ombudsman can award well above that.`,
    });
  }
  if (read.mixed) {
    n.push({
      tone: "plain",
      head: "Some payments were before 7 October 2024.",
      body: "Those fall under the old voluntary code and the ombudsman's view of fairness; the later ones are under the mandatory rules. Claim for all of them in one letter and list the dates.",
    });
  }
  return n;
}

export type DateLine = { on: string; title: string; body: string };

export function datesOf(inp: FraudInputs, read: FraudRead, today: string): DateLine[] {
  const out: DateLine[] = [];
  if (read.dueOn && (inp.stage === "waiting" || inp.stage === "info")) {
    out.push({
      on: read.dueOn,
      title: read.route === "unauth" ? "Refund due" : "Reimbursement due",
      body: read.route === "unauth" ? "End of the next business day after you told them." : "Five business days from your claim.",
    });
  }
  if (read.outerOn && inp.stage === "info") {
    out.push({ on: read.outerOn, title: "Outer limit", body: "35 business days from your claim, if they paused to ask for information." });
  }
  if (read.claimBy && (read.route === "scheme" || read.route === "unauth") && today <= read.claimBy && inp.stage === "notyet") {
    out.push({ on: read.claimBy, title: "Last day to claim", body: "13 months from the last payment." });
  }
  if (read.complaintDue) {
    out.push({
      on: read.complaintDue,
      title: "Complaint answer due",
      body: read.route === "unauth" ? "15 business days for a payment services complaint (35 in exceptional cases)." : "Eight weeks from your complaint. After that you can go to the ombudsman.",
    });
  }
  if (read.fosBy) out.push({ on: read.fosBy, title: "Ombudsman by", body: "Six months from the bank's final response." });
  return out.sort((a, b) => (a.on < b.on ? -1 : 1));
}

export function remindersOf(inp: FraudInputs, read: FraudRead, today: string): DateLine[] {
  return datesOf(inp, read, today).filter((r) => r.on >= today);
}

export function stepsOf(inp: FraudInputs, read: FraudRead, today: string): string[] {
  const s: string[] = [];
  const bank = inp.bankName.trim() || "your bank";
  if (inp.stage === "notyet") {
    s.push("Call your bank now: 159 connects you to most UK banks, or use the number on your card. Say \"I've been scammed\" and ask them to stop or recall the payment and contact the bank it went to. Minutes matter.");
    s.push("Then put the claim in writing (the letter below), so there's a dated record of what you told them and when.");
    s.push("Report it to Report Fraud (reportfraud.police.uk, 0300 123 2040; in Scotland, Police Scotland on 101) and keep the reference. If the bank asks to report it to the police for you, agree: refusing can count against you.");
  }
  if (read.route === "card") {
    s.push("Ask your card provider for a chargeback, in writing, quoting the date and amount. Card schemes have time limits, often 120 days from the payment or from when the goods were due.");
    s.push("If it was a credit card and the item cost between £100 and £30,000, claim under section 75 of the Consumer Credit Act too. The card company is liable with the seller.");
  }
  if (read.route === "own") {
    s.push("Work out where the money went from the account in your name. If a UK bank transfer took it on to someone else, claim from that firm under the reimbursement rules.");
    s.push(`Complain to ${bank} as well: moving savings to a new account or an exchange, quickly and out of character, is a pattern banks are expected to spot.`);
  }
  if (inp.stage === "waiting" && !read.overdue && read.dueOn) {
    s.push(`Wait until ${d(read.dueOn)}. If nothing has arrived, send the chaser below that day.`);
  }
  if (read.overdue) s.push("Send the chaser below today, and say you're making a formal complaint.");
  if (inp.stage === "info") s.push("Answer what they asked, in writing, with what you have. Delay on your side can count against you; on theirs, it runs out at 35 business days.");
  if (inp.stage === "refused" || inp.stage === "civil" || inp.stage === "partial") {
    s.push("Check their letter: if it says it's their final response and mentions the Financial Ombudsman, you can go straight there.");
    s.push("If not, send the reply below as a formal complaint. Ask for the call recordings and the notes they relied on.");
  }
  if (inp.stage === "final") {
    s.push("Go to the Financial Ombudsman (financial-ombudsman.org.uk, 0800 023 4567). It's free. Don't pay a claims firm: the ombudsman doesn't need one and they take a cut.");
    s.push("Send your timeline, the scam messages, the bank's letters and your complaint. The text below is a start for the form.");
  }
  s.push("Expect a \"recovery\" call or message offering to get your money back for a fee. It's a second scam, often by the same people.");
  if (read.claimBy && today <= read.claimBy && inp.stage !== "notyet" && (read.route === "scheme" || read.route === "unauth") && !isISODate(inp.reportedOn)) {
    s.push(`If you haven't claimed in writing yet, do it before ${d(read.claimBy)}.`);
  }
  return s;
}

export type Message = { id: string; title: string; note: string; text: string };

function sign(inp: FraudInputs): string {
  return `Yours faithfully,\n${inp.yourName.trim() || "[Your name]"}`;
}

function head(inp: FraudInputs, subject: string): string {
  const ref = inp.reference.trim() ? `\nAccount / claim reference: ${inp.reference.trim()}` : "";
  return `To: ${inp.bankName.trim() || "[Bank name]"} — fraud claims / complaints${ref}\n\nSubject: ${subject}\n\nDear Sir or Madam,`;
}

function paymentsLine(inp: FraudInputs, read: FraudRead): string {
  const amt = read.amount ? money(read.amount) : "[total]";
  const when = isISODate(inp.firstOn) && isISODate(inp.lastOn) && inp.firstOn !== inp.lastOn
    ? `between ${letterDate(inp.firstOn)} and ${letterDate(inp.lastOn)}`
    : isISODate(inp.lastOn)
      ? `on ${letterDate(inp.lastOn)}`
      : "on [date(s)]";
  const to = inp.payee.trim() ? ` to ${inp.payee.trim()}` : "";
  return `${amt} ${when}${to} [if there was more than one payment, list each: date, amount, payee name, sort code and account number]`;
}

function policeLine(inp: FraudInputs): string {
  return inp.policeRef.trim()
    ? `I have reported it to Report Fraud (reference ${inp.policeRef.trim()}).`
    : "I have reported it to Report Fraud [reference], and I consent to you sharing information with the police.";
}

function vulnLine(inp: FraudInputs): string {
  return inp.vulnerable === "yes"
    ? "\n\nAt the time I was [say what: illness, bereavement, money worries, age, isolation, pressure], which affected my ability to protect myself from this scam. The consumer standard of caution and the excess therefore don't apply."
    : "";
}

const SCAM_WORDS: Record<Exclude<Scam, "">, string> = {
  purchase: "I paid for [the item] advertised on [site]. It was never sent, and the seller stopped responding",
  impersonation: "Someone posing as [my bank / the police / HMRC] persuaded me to move my money",
  investment: "I was persuaded to invest in what turned out to be a fake investment",
  romance: "Someone I met online and came to trust persuaded me to send them money",
  invoice: "I received what looked like a genuine invoice or new bank details for [firm], and paid it",
  family: "Someone pretending to be [a family member] on a new number asked me for money",
  job: "I was told to pay for [training / equipment] to start a job that didn't exist",
  other: "[In two or three sentences: how it started, what they said, why it seemed genuine]",
};

function story(inp: FraudInputs): string {
  return `${inp.scam ? SCAM_WORDS[inp.scam] : SCAM_WORDS.other}. [Add when you realised, and how.]${inp.coached === "yes" ? " They told me what to say if the bank asked about the payment, which is why my answers to your questions didn't reflect what was really happening." : ""}`;
}

export function messagesOf(inp: FraudInputs, read: FraudRead): Message[] {
  const out: Message[] = [];
  const pays = paymentsLine(inp, read);

  // The first claim.
  if (inp.stage === "notyet" || inp.stage === "waiting") {
    if (read.route === "unauth") {
      out.push({
        id: "claim",
        title: inp.stage === "notyet" ? "The claim, in writing" : "The chaser",
        note: "After the phone call, by email, secure message or letter. It starts the next-business-day clock in writing.",
        text: `${head(inp, "Unauthorised payment(s): refund under regulation 76 of the Payment Services Regulations 2017")}

I did not authorise the following payment(s) from my account: ${pays}.

${inp.how === "code" ? "I was contacted by someone pretending to be [who], who tricked me into giving them a code. They then made the payment(s) themselves. I did not consent to these payments." : "I did not make these payments and did not give anyone permission to make them."} I told you on ${isISODate(inp.reportedOn) ? letterDate(inp.reportedOn) : "[date]"}. ${policeLine(inp)}

Under regulation 76 you must refund the amount by the end of the business day after you were notified${read.dueOn ? `, which was ${letterDate(read.dueOn)}` : ""}, and restore my account as if the payments had not been made, including any charges and interest. Under regulation 75, the fact that my card, details or a code were used is not on its own enough to show I authorised the payments or was grossly negligent. If you say I was, please send me the evidence you rely on.${vulnLine(inp)}

Please confirm the refund in writing. If you don't refund it, please treat this as a formal complaint.

${sign(inp)}`,
      });
    } else if (read.route === "scheme" || read.route === "old") {
      out.push({
        id: "claim",
        title: inp.stage === "notyet" ? "The claim, in writing" : "The chaser",
        note: inp.stage === "notyet" ? "After the phone call. Keep it to facts; you can add detail when they ask." : "Send it once the due date has passed.",
        text: `${head(inp, read.route === "scheme" ? "Claim for reimbursement of an authorised push payment scam" : "Claim for reimbursement of a scam payment (Contingent Reimbursement Model code)")}

I am the victim of a scam. I made the following payment(s) from my account by bank transfer: ${pays}.

${story(inp)}

I reported this to you on ${isISODate(inp.reportedOn) ? letterDate(inp.reportedOn) : "[date]"}. ${policeLine(inp)}

${read.route === "scheme" ? `These payments are covered by the mandatory reimbursement rules for authorised push payment scams that apply from 7 October 2024. Please reimburse me within five business days of my claim${read.dueOn ? ` (by ${letterDate(read.dueOn)})` : ""}. If you need more information, please ask for it straight away. Please also contact the receiving bank to freeze and recover any money that remains.` : "Please reimburse me under the Contingent Reimbursement Model code, and contact the receiving bank to recover any money that remains."}${vulnLine(inp)}

${inp.stage === "waiting" && read.overdue ? "The deadline has passed without reimbursement. Please treat this as a formal complaint.\n\n" : ""}${sign(inp)}`,
      });
    }
  }

  if (inp.stage === "info") {
    out.push({
      id: "info",
      title: "Answering their questions",
      note: "Answer what they asked, and no more than you know. Say what you don't have.",
      text: `${head(inp, "Your request for information about my scam claim")}

Thank you for your message of ${isISODate(inp.responseOn) ? letterDate(inp.responseOn) : "[date]"}. Here is the information you asked for:

1. [Their question] — [your answer]
2. [Their question] — [your answer]

I attach [screenshots of the messages / the advert / call log]. ${policeLine(inp)} [If there's something you don't have, say so and why.]

${read.outerOn ? `I understand that even where you pause the claim to ask for information, the decision must be made by ${letterDate(read.outerOn)}.` : "Please let me know your decision as soon as possible."}

${sign(inp)}`,
    });
  }

  if (inp.stage === "refused") {
    if (read.route === "scheme" || read.route === "old") {
      out.push({
        id: "refused",
        title: "Reply to the refusal (a formal complaint)",
        note: "It asks them to show, not assert, gross negligence, and for the evidence.",
        text: `${head(inp, "Formal complaint: refusal of my scam reimbursement claim")}

On ${isISODate(inp.responseOn) ? letterDate(inp.responseOn) : "[date]"} you refused my claim for ${pays}. I disagree, and this is a formal complaint.

${read.route === "scheme" ? `Under the reimbursement rules you must reimburse me unless you show that I failed the consumer standard of caution through gross negligence: a significant degree of carelessness, not ordinary carelessness. The burden is on you.` : "Under the code you can refuse only if you can show I ignored an effective warning or had no reasonable basis for believing the payment was genuine."} Please tell me which part you say I failed, and send me the evidence you rely on, including the recording and notes of any call and the exact wording of any warning you showed.

${inp.warned === "screen" || inp.warned === "none" ? "I was not given a specific warning about this payment. A general on-screen message is not an intervention that told me this payment was likely to be a scam.\n\n" : ""}${inp.warned === "call" ? "I did speak to you, but [say what was and wasn't said]. The questions did not tell me this was likely a scam.\n\n" : ""}${story(inp)} It seemed genuine because [say why].${vulnLine(inp)}

Please reimburse me in full. If you don't, please send your final response so I can refer this to the Financial Ombudsman.

${sign(inp)}`,
      });
    } else if (read.route === "unauth") {
      out.push({
        id: "refused",
        title: "Reply to the refusal (a formal complaint)",
        note: "The burden is theirs. Ask for the evidence.",
        text: `${head(inp, "Formal complaint: refusal to refund unauthorised payment(s)")}

On ${isISODate(inp.responseOn) ? letterDate(inp.responseOn) : "[date]"} you refused to refund ${pays}. I did not make or consent to these payments.

Under regulations 75 and 76 of the Payment Services Regulations 2017 you must refund unauthorised payments unless you prove I acted fraudulently or with gross negligence. The use of my card, details or a code is not, on its own, enough. Please send me the evidence you rely on, including authentication records and call recordings.

${inp.how === "code" ? "I gave a code because I was deceived by someone convincingly posing as [who]. Being tricked by a skilled criminal is not a serious disregard of an obvious risk.\n\n" : ""}Please refund the payments with interest. If you won't, send me your final response so I can go to the Financial Ombudsman.

${sign(inp)}`,
      });
    }
  }

  if (inp.stage === "civil") {
    out.push({
      id: "civil",
      title: "Reply to \"it's a civil dispute\"",
      note: "It sets out why the seller never meant to deliver, and asks the bank to show otherwise.",
      text: `${head(inp, "Formal complaint: my claim is a scam, not a civil dispute")}

On ${isISODate(inp.responseOn) ? letterDate(inp.responseOn) : "[date]"} you said my claim for ${pays} is a private civil dispute. I disagree, and this is a formal complaint.

This was a scam: the person I paid never intended to provide [what you paid for]. In particular:
- [they stopped replying / blocked me after payment]
- [the name on the account didn't match the seller]
- [the photos or listing were copied from elsewhere]
- [other people have reported the same seller / the account has been reported]
- [no genuine business or address exists]

The regulator's guidance puts the burden on you to show why a claim is a civil dispute, and to explain it clearly. Please tell me what evidence you have that the payee was a genuine seller who intended to deliver, and what the receiving bank told you about the account.

Please reimburse me. If you don't, please send your final response so I can refer this to the Financial Ombudsman.

${sign(inp)}`,
    });
  }

  if (inp.stage === "partial") {
    out.push({
      id: "partial",
      title: "Asking for the rest",
      note: "The rules don't allow a split for shared blame. Only the excess (up to £100) or the cap can reduce it.",
      text: `${head(inp, "Formal complaint: partial reimbursement of my scam claim")}

On ${isISODate(inp.responseOn) ? letterDate(inp.responseOn) : "[date]"} you reimbursed [amount] of the ${read.amount ? money(read.amount) : "[total]"} I lost.

${read.route === "scheme" ? `Under the reimbursement rules, a claim is either reimbursed in full (less an excess of no more than £${EXCESS}, and up to £${CAP.toLocaleString("en-GB")}) or refused on the grounds of gross negligence. There is no provision for a partial refund because of "shared responsibility".` : "I don't accept that I should bear part of the loss."}${inp.vulnerable === "yes" ? " Because I was vulnerable at the time, no excess should apply either." : ""}${read.overCap ? ` For the amount over £${CAP.toLocaleString("en-GB")}, I complain that you should have recognised these payments as unusual for my account and intervened.` : ""}${vulnLine(inp)}

Please pay the balance of [amount]. If you won't, please send your final response so I can refer this to the Financial Ombudsman.

${sign(inp)}`,
    });
  }

  // Outside the rules: the complaint that they should have stopped it.
  if ((read.route === "outside" || read.route === "own" || read.late || (read.route === "card" && inp.stage !== "notyet" && inp.stage !== "waiting")) && inp.stage !== "final") {
    out.push({
      id: "intervene",
      title: "The complaint: you should have stopped it",
      note: "For payments the rules don't cover. It's about how the payments looked from the bank's side.",
      text: `${head(inp, "Formal complaint: scam payments you should have stopped")}

I am the victim of a scam. I made these payments from my account: ${pays}.

${story(inp)}

These payments were out of character for my account: [say how: much larger than usual, to a new payee, a crypto exchange or abroad, several in quick succession, emptying savings]. A bank acting fairly, and in line with the FCA's Consumer Duty to avoid foreseeable harm, should have recognised the risk and stopped to ask me about them. ${inp.warned === "none" || inp.warned === "screen" ? "You did not." : "The questions you asked didn't uncover what was happening, though proper questions would have."} If you had, the scam would have been uncovered and I would not have lost the money.

${policeLine(inp)}${vulnLine(inp)}

Please refund the payments from the point you should have intervened, with interest. Please also send me the recordings and notes of any calls about these payments. If you don't agree, please send your final response so I can refer this to the Financial Ombudsman.

${sign(inp)}`,
    });
  }

  if (read.route === "card" && (inp.stage === "notyet" || inp.stage === "waiting")) {
    out.push({
      id: "card",
      title: "Chargeback and section 75 request",
      note: "To your card provider, not the seller.",
      text: `${head(inp, "Chargeback request, and section 75 claim (credit card)")}

I paid ${pays} by card for [what]. It was a scam: [it never arrived / the seller has disappeared].

Please raise a chargeback. If this is a credit card and the price was between £100 and £30,000, please also treat this as a claim under section 75 of the Consumer Credit Act 1974, under which you are jointly liable with the supplier.

${policeLine(inp)}

${sign(inp)}`,
    });
  }

  if (inp.stage === "final") {
    out.push({
      id: "fos",
      title: "For the ombudsman's form",
      note: "Plain and in order. Attach the letters; you don't need to quote the rules.",
      text: `What happened: ${story(inp)} I lost ${read.amount ? money(read.amount) : "[total]"} ${isISODate(inp.lastOn) ? `(the last payment on ${letterDate(inp.lastOn)})` : ""}.

What the bank did: I reported it on ${isISODate(inp.reportedOn) ? letterDate(inp.reportedOn) : "[date]"}. ${inp.bankName.trim() || "The bank"} ${inp.stage === "final" && isISODate(inp.responseOn) ? `sent its final response on ${letterDate(inp.responseOn)}` : "has not resolved it"}, [refusing / offering part].

Why I think that's wrong: ${read.route === "scheme" ? "The payments are covered by the mandatory reimbursement rules. The bank hasn't shown I was grossly negligent or that this is a civil dispute." : read.route === "unauth" ? "I didn't authorise the payments, and the bank hasn't shown I acted with gross negligence." : "The payments were unusual for my account, and the bank should have stopped to ask about them. If it had, the scam would have come to light."}${inp.vulnerable === "yes" ? " I was vulnerable at the time, which the bank didn't take into account." : ""}

What I want: a refund of ${read.amount ? money(read.amount) : "the money"} with interest, and [compensation for distress, if any].`,
    });
  }

  return out;
}

export function keepList(inp: FraudInputs): string[] {
  const k = [
    "Screenshots of every message, advert, profile or email from them, with dates. Don't delete the chat, even if it's upsetting.",
    "Each payment: date, amount, the name and account details you paid, and any warning you were shown.",
    "A note of every call with the bank: date, time, who you spoke to, what they said.",
    "Your Report Fraud reference.",
  ];
  if (inp.scam === "purchase") k.push("The listing (save it before it's taken down), and the seller's profile.");
  if (inp.vulnerable === "yes") k.push("Anything that shows what you were going through at the time: a GP letter, a death certificate, a debt letter.");
  return k;
}

export function fraudRule(read: FraudRead): string {
  if (read.route === "unauth") return "My line: if I didn't make the payment, it's unauthorised, and the bank refunds it by the next working day unless it can prove I was grossly negligent. That's their burden, not mine.";
  if (read.route === "scheme" || read.route === "old") return "My line: if I was tricked into a UK bank transfer, the bank reimburses it in full, less £100 at most, unless it shows I was grossly negligent or it wasn't a scam. I ask them to show it, and I don't accept half.";
  return "My line: when the rules don't cover it, the question is whether the bank should have stopped it. I complain in writing, ask for the call recordings, and take it to the ombudsman if they say no.";
}

export function fraudSummary(inp: FraudInputs, read: FraudRead, today = todayISO()): string {
  const lines: string[] = [fraudHeadline(inp, read), "", fraudBody(inp, read)];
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
  lines.push("", fraudRule(read));
  return lines.join("\n");
}

const HOWS: How[] = ["", "tricked", "taken", "code"];
const CODE_WHOS: CodeWho[] = ["", "they", "me"];
const PAYS: Pay[] = ["", "uk", "own", "card", "abroad", "cash", "app"];
const SCAMS: Scam[] = ["", "purchase", "impersonation", "investment", "romance", "invoice", "family", "job", "other"];
const STAGES: Stage[] = ["", "notyet", "waiting", "info", "refused", "civil", "partial", "final"];
const WARNEDS: Warned[] = ["", "none", "screen", "call", "told"];
const YESNO: YesNo[] = ["", "yes", "no"];

function oneOf<T extends string>(v: unknown, list: readonly T[]): T {
  return typeof v === "string" && (list as readonly string[]).includes(v) ? (v as T) : list[0];
}
function str(v: unknown): string {
  return typeof v === "string" ? v.slice(0, 300) : "";
}
function date(v: unknown): string {
  return typeof v === "string" && isISODate(v) ? v : "";
}

/** Read stored inputs defensively: anything malformed falls back to blank. */
export function parseFraudInputs(raw: unknown): FraudInputs {
  if (!raw || typeof raw !== "object") return BLANK_FRAUD;
  const v = raw as Record<string, unknown>;
  return {
    how: oneOf(v.how, HOWS),
    codeWho: oneOf(v.codeWho, CODE_WHOS),
    pay: oneOf(v.pay, PAYS),
    scam: oneOf(v.scam, SCAMS),
    amount: str(v.amount),
    firstOn: date(v.firstOn),
    lastOn: date(v.lastOn),
    vulnerable: oneOf(v.vulnerable, YESNO),
    warned: oneOf(v.warned, WARNEDS),
    coached: oneOf(v.coached, YESNO),
    stage: oneOf(v.stage, STAGES),
    reportedOn: date(v.reportedOn),
    responseOn: date(v.responseOn),
    complainedOn: date(v.complainedOn),
    policeRef: str(v.policeRef),
    yourName: str(v.yourName),
    bankName: str(v.bankName),
    reference: str(v.reference),
    payee: str(v.payee),
  };
}

/**
 * The worked example: Sam paid £420 by bank transfer for a games console on a
 * marketplace, two weeks before Christmas. The seller blocked Sam after the
 * payment. The bank said it was a civil dispute. Read: the burden is the
 * bank's, and the reply sets out why it was a scam.
 */
export function fraudExample(today = todayISO()): FraudInputs {
  return {
    ...BLANK_FRAUD,
    how: "tricked",
    pay: "uk",
    scam: "purchase",
    amount: "420",
    firstOn: addDaysISO(today, -12),
    lastOn: addDaysISO(today, -12),
    vulnerable: "no",
    warned: "screen",
    coached: "no",
    stage: "civil",
    reportedOn: addDaysISO(today, -11),
    responseOn: addDaysISO(today, -4),
    yourName: "Sam Okafor",
    bankName: "Northgate Bank",
    payee: "J Mills (the seller's profile said \"Dan\")",
  };
}

