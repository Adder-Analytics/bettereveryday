/**
 * The read behind "Car on Finance: Hand It Back, Sell It, or Keep Paying,
 * and Are You Owed Commission?" (/carfinance).
 *
 * Most new and nearly-new cars in the UK are bought on finance, usually a
 * personal contract purchase (PCP) or hire purchase (HP). When the payment
 * becomes too much, or the car stops suiting, people assume they're locked in
 * until the end, or that leaving costs whatever the "settlement figure" says.
 * The law prices the exit, and has done since 1938:
 *
 *   - Consumer Credit Act 1974, s99 and s100 (voluntary termination). On a
 *     regulated hire-purchase or conditional-sale agreement (PCPs are written
 *     as one or the other) the borrower can end it at any time before the
 *     final payment falls due, by notice in writing, and hand the car back.
 *     What's owed is capped: the amount by which half the "total price" (the
 *     total amount payable, including the deposit, fees and any final
 *     "balloon" payment) exceeds what has been paid and what has already
 *     fallen due, plus those arrears, plus the cost of any damage beyond
 *     reasonable care (s100(4)). A court can order less than half if the
 *     lender's loss is smaller (s100(3)). The right isn't conditional on
 *     having paid half first (Financial Ombudsman decisions say so plainly;
 *     consumer guides often get this wrong). It's lost once the lender has
 *     itself terminated the agreement, which a lender can do after a default
 *     notice (s87, at least 14 days) expires unpaid.
 *   - s90 and s91 (protected goods). Once a third of the total price has been
 *     paid, the lender can't repossess without a court order or the
 *     borrower's consent. If it does, the agreement ends and the borrower can
 *     recover everything paid under it. In court, the borrower can ask for a
 *     time order (s129) to pay the arrears over time and keep the car.
 *   - Early settlement (s94, s97, the Consumer Credit (Early Settlement)
 *     Regulations 2004): the right to pay off early with a rebate of future
 *     interest; the lender gives a settlement statement on request, free.
 *     The settlement date can be up to 28 days after the request.
 *   - Voluntary surrender (asking the lender to take the car and sell it) is
 *     not a legal right and has no cap: the borrower owes any shortfall after
 *     an auction sale. It's the route people get steered into by mistake.
 *
 * Damage and mileage after a hand-back: lenders charge using the BVRLA fair
 * wear and tear guide. Excess-mileage charges on a voluntary termination are
 * contested: ombudsman decisions go both ways, some saying s100(4) only
 * covers a failure to take reasonable care, others allowing a charge that
 * had accrued under the agreement. The tool says so.
 *
 * Commission (agreements 6 April 2007 to 1 November 2024): after the Supreme
 * Court's August 2025 judgment (Johnson v FirstRand: unfair relationship
 * under s140A where commission was high and hidden), the FCA made a redress
 * scheme (PS26/3, 30 March 2026; about 12 million agreements, an average of
 * about £830 each by its estimate). Lenders challenged it in the Upper
 * Tribunal. On 15 December 2026 the FCA said it would no longer defend the
 * challenges, found further data errors, asked for the litigation to be
 * stayed until 16 February 2027, said a replacement scheme was "very
 * unlikely", and that complaints would be handled under the normal rules
 * (eight weeks for the firm, then the Financial Ombudsman), perhaps through
 * redress programmes agreed with individual lenders paying at least what the
 * scheme would have, with an update by the end of January 2027. The FCA's
 * own site was blocked from the sandbox; this is from several trade and law
 * firm reports that agree (see docs/2026-12-18-session-notes.md). Check
 * before relying on it; the tool says it is still moving.
 *
 * Not legal or financial advice. Pure data and functions, no React, so the
 * read can be checked by a script.
 */

import { formatMoney, parseMoney } from "./worth";
import { actDate, addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";

export { actDate, isISODate, letterDate, todayISO };

export type Kind = "" | "pcp" | "hp" | "unsure" | "lease" | "loan";
export type Why = "" | "afford" | "change" | "end" | "faulty";
export type Letter = "" | "none" | "arrears" | "default" | "terminated" | "court";
export type Condition = "" | "fine" | "damage";
export type Miles = "" | "under" | "over";
export type Arranged = "" | "dealer" | "direct";
export type Told = "" | "no" | "may" | "amount";
export type Complaint = "" | "no" | "sent" | "rejected";

export type CarFinanceInputs = {
  kind: Kind;
  why: Why;
  /** The date the agreement was signed. */
  start: string;
  /** "Total amount payable" on the agreement: deposit, all payments, fees and any final payment. */
  total: string;
  /** What you put in at the start: cash and any part-exchange (not a dealer's deposit contribution). */
  deposit: string;
  monthly: string;
  /** Monthly payments made so far. Blank: worked out from the start date. */
  made: string;
  /** Monthly payments missed and still owed. */
  missed: string;
  /** PCP final ("balloon", "optional final") payment. */
  balloon: string;
  /** The lender's settlement figure, if asked for. */
  settle: string;
  /** What the car would sell for today. */
  value: string;
  condition: Condition;
  damage: string;
  miles: Miles;
  letter: Letter;
  /** The date a default notice says to pay by. */
  defaultBy: string;
  /** Lease: the early termination charge quoted. */
  leaseFee: string;
  arranged: Arranged;
  told: Told;
  complaint: Complaint;
  complainedOn: string;
};

export const BLANK_CARFINANCE: CarFinanceInputs = {
  kind: "",
  why: "",
  start: "",
  total: "",
  deposit: "",
  monthly: "",
  made: "",
  missed: "",
  balloon: "",
  settle: "",
  value: "",
  condition: "",
  damage: "",
  miles: "",
  letter: "",
  defaultBy: "",
  leaseFee: "",
  arranged: "",
  told: "",
  complaint: "",
  complainedOn: "",
};

/** The commission window covered by the FCA's (now abandoned) scheme. */
export const COMMISSION_FROM = "2007-04-06";
export const COMMISSION_TO = "2024-11-01";
export const FCA_DROPPED = "2026-12-15";
export const FCA_UPDATE_BY = "2027-01-31";
export const STAY_UNTIL = "2027-02-16";
/** The FCA's own estimate of the average payout per agreement under PS26/3. */
export const SCHEME_AVERAGE = 830;
export const COMPLAINT_DAYS = 56;
export const OMBUDSMAN_MONTHS = 6;
/** A default notice must give at least this many days. */
export const DEFAULT_NOTICE_DAYS = 14;
export const COURT_REPLY_DAYS = 14;
/** The settlement date can be up to this many days after the request. */
export const SETTLEMENT_DAYS = 28;

export function money(n: number): string {
  return formatMoney(Math.round(n), "£");
}

function amount(raw: string): number | null {
  return parseMoney(raw);
}

/** A whole number of payments, like "30". null if blank or not sensible. */
export function parseCount(raw: string): number | null {
  const s = raw.trim();
  if (!s) return null;
  if (!/^\d{1,3}$/.test(s)) return null;
  const n = Number(s);
  return n <= 120 ? n : null;
}

export function countInvalid(raw: string): boolean {
  return raw.trim() !== "" && parseCount(raw) === null;
}

function monthsBetween(a: string, b: string): number {
  const [ya, ma, da] = a.split("-").map(Number);
  const [yb, mb, db] = b.split("-").map(Number);
  let m = (yb - ya) * 12 + (mb - ma);
  if (db < da) m -= 1;
  return Math.max(0, m);
}

export function isRegulatedHP(kind: Kind): boolean {
  return kind === "pcp" || kind === "hp" || kind === "unsure";
}

export function carFinanceReady(inp: CarFinanceInputs): boolean {
  if (!inp.kind) return false;
  if (inp.kind === "lease" || inp.kind === "loan") return (amount(inp.monthly) ?? 0) > 0;
  const total = amount(inp.total) ?? 0;
  const monthly = amount(inp.monthly) ?? 0;
  if (!(total > 0 && monthly > 0)) return false;
  return parseCount(inp.made) !== null || isISODate(inp.start);
}

export type Route = {
  id: "sell" | "vt-now" | "vt-half" | "keep" | "handback-end" | "surrender" | "lease-end";
  label: string;
  /** Money you pay (positive) or receive (negative) to take this route. null when unknown. */
  cost: number | null;
  /** When you're out. */
  when: string;
  note: string;
  best?: boolean;
};

export type CommissionRead = {
  inWindow: boolean;
  /** Before the window, after it, or no date. */
  where: "before" | "in" | "after" | "unknown";
  likely: "strong" | "possible" | "weak" | "none";
};

export type Verdict =
  | "court"
  | "terminated"
  | "faulty"
  | "lease"
  | "loan"
  | "default"
  | "sell"
  | "free"
  | "half-later"
  | "balloon-half"
  | "vt-cheaper"
  | "sell-cheaper"
  | "end-equity"
  | "end-handback"
  | "vt-now";

export type CarFinanceRead = {
  today: string;
  verdict: Verdict;
  regulated: boolean;
  total: number;
  half: number;
  third: number;
  monthly: number;
  deposit: number;
  made: number;
  madeEstimated: boolean;
  missed: number;
  paid: number;
  arrears: number;
  /** Paid plus arrears: what counts toward the half line. */
  counted: number;
  /** What a voluntary termination costs today, before any damage charge. */
  vtNow: number;
  damage: number;
  /** Payments still to make (monthlies only) before the final payment. */
  monthliesLeft: number;
  /** Payments until halfway, or null if already there. */
  toHalf: number | null;
  /** True when halfway can't be reached before the final payment. */
  halfNeedsBalloon: boolean;
  halfDate: string | null;
  protectedGoods: boolean;
  /** How much more until a third is paid, if not yet. */
  toThird: number;
  balloon: number;
  settle: number | null;
  value: number | null;
  /** value − settle (or value − balloon at the end of a PCP). */
  equity: number | null;
  keepCost: number;
  routes: Route[];
  commission: CommissionRead;
};

function commissionOf(inp: CarFinanceInputs): CommissionRead {
  const where: CommissionRead["where"] = !isISODate(inp.start)
    ? "unknown"
    : inp.start < COMMISSION_FROM
      ? "before"
      : inp.start <= COMMISSION_TO
        ? "in"
        : "after";
  const inWindow = where === "in";
  if (inp.kind === "lease" || inp.arranged === "direct" || where === "before")
    return { inWindow, where, likely: "none" };
  if (inp.kind === "loan" && inp.arranged !== "dealer") return { inWindow, where, likely: "none" };
  if (where === "after") return { inWindow, where, likely: "weak" };
  if (inp.told === "amount") return { inWindow, where, likely: "weak" };
  if (where === "in" && (inp.told === "no" || inp.told === "may")) return { inWindow, where, likely: "strong" };
  return { inWindow, where, likely: "possible" };
}

export function readCarFinance(inp: CarFinanceInputs, today = todayISO()): CarFinanceRead | null {
  if (!carFinanceReady(inp)) return null;
  const regulated = isRegulatedHP(inp.kind);
  const total = amount(inp.total) ?? 0;
  const monthly = amount(inp.monthly) ?? 0;
  const deposit = amount(inp.deposit) ?? 0;
  const balloon = inp.kind === "pcp" ? (amount(inp.balloon) ?? 0) : 0;
  const missed = parseCount(inp.missed) ?? 0;
  const typedMade = parseCount(inp.made);
  const madeEstimated = typedMade === null;
  const maxMade = monthly > 0 && total > 0 ? Math.max(0, Math.floor((total - deposit - balloon + 0.5) / monthly) - missed) : 0;
  const made = typedMade ?? (isISODate(inp.start) ? Math.min(maxMade, Math.max(0, monthsBetween(inp.start, today) - missed)) : 0);
  const paid = deposit + monthly * made;
  const arrears = monthly * missed;
  const counted = paid + arrears;
  const half = total / 2;
  const third = total / 3;
  const damage = inp.condition === "damage" ? (amount(inp.damage) ?? 0) : 0;
  const shortOfHalf = Math.max(0, half - counted);
  const vtNow = shortOfHalf + arrears;
  const monthliesLeft = total > 0 ? Math.max(0, Math.round((total - counted - balloon) / Math.max(1, monthly))) : 0;

  let toHalf: number | null = null;
  let halfNeedsBalloon = false;
  let halfDate: string | null = null;
  const atEnd = inp.kind === "pcp" && inp.why === "end";
  if (regulated && !atEnd && shortOfHalf > 0.5) {
    toHalf = Math.ceil((shortOfHalf - 0.5) / monthly);
    if (toHalf > monthliesLeft) {
      halfNeedsBalloon = true;
    } else if (isISODate(inp.start)) {
      halfDate = addMonthsISO(inp.start, made + missed + toHalf);
      if (halfDate < today) halfDate = null;
    }
  }

  const protectedGoods = regulated && paid >= third - 0.5;
  const toThird = regulated ? Math.max(0, third - paid) : 0;
  const settle = amount(inp.settle);
  const value = amount(inp.value);
  const equity = value === null ? null : atEnd && balloon > 0 ? value - balloon : settle !== null ? value - settle : null;
  const keepCost = Math.max(0, total - paid);

  const routes: Route[] = [];
  if (inp.kind === "lease") {
    const fee = amount(inp.leaseFee);
    routes.push({
      id: "lease-end",
      label: "End the lease early",
      cost: fee,
      when: "now",
      note: fee === null ? "Ask the leasing company for the early termination figure. It's set by the contract, not the law: often half the rentals left." : "The figure the leasing company quoted. Ask how it's worked out.",
    });
  } else if (inp.kind === "loan") {
    routes.push({
      id: "sell",
      label: "Sell it and clear the loan",
      cost: settle !== null && value !== null ? settle - value : null,
      when: "now",
      note: "You own the car, so you can sell it whenever you like. The loan carries on until you clear it with the lender's settlement figure.",
    });
  } else if (inp.letter !== "terminated" && inp.letter !== "court" && inp.why !== "faulty") {
    routes.push({
      id: "sell",
      label: atEnd ? "Sell or part-exchange it and pay the final payment" : "Sell it and pay the settlement figure",
      cost: equity === null ? null : -equity,
      when: "now",
      note:
        equity === null
          ? atEnd
            ? "Add what the car would sell for to compare."
            : "Ask the lender for a settlement figure (free) and get a price for the car to compare."
          : equity >= 0
            ? `The car is worth ${money(equity)} more than ${atEnd ? "the final payment" : "the settlement figure"}: that's yours.`
            : `The car is worth ${money(-equity)} less than ${atEnd ? "the final payment" : "the settlement figure"}, so you'd top up the difference.`,
    });
    if (atEnd) {
      routes.push({
        id: "handback-end",
        label: "Hand it back at the end",
        cost: damage,
        when: "the end",
        note: "No final payment; the lender checks the condition and the mileage against the agreement.",
      });
    } else {
      routes.push({
        id: "vt-now",
        label: "Hand it back now (voluntary termination)",
        cost: vtNow + damage,
        when: "now",
        note:
          shortOfHalf <= 0.5
            ? `You've paid half the total. ${arrears > 0 ? `Only the ${money(arrears)} already overdue is owed` : "Nothing more is owed"}${damage ? ", plus the damage" : ""}.`
            : `Half the total is ${money(half)}; you've paid ${money(counted)}${arrears ? " counting the arrears" : ""}, so ${money(shortOfHalf)} tops it up${arrears ? `, plus the ${money(arrears)} overdue` : ""}${damage ? ", plus the damage" : ""}.`,
      });
      if (toHalf !== null && !halfNeedsBalloon && toHalf > 0) {
        routes.push({
          id: "vt-half",
          label: `Keep paying ${toHalf} more month${toHalf === 1 ? "" : "s"}, then hand it back`,
          cost: toHalf * monthly + arrears + damage,
          when: halfDate ? letterDate(halfDate) : `in ${toHalf} months`,
          note: "Much the same money as handing it back today, paid monthly, and you keep driving the car until then.",
        });
      }
      routes.push({
        id: "keep",
        label: inp.kind === "pcp" && balloon > 0 ? "Keep paying, then hand it back at the end" : "Keep paying to the end",
        cost: inp.kind === "pcp" && balloon > 0 ? Math.max(0, keepCost - balloon) : keepCost,
        when: "the end",
        note:
          inp.kind === "pcp" && balloon > 0
            ? `The monthly payments left${arrears ? " and the arrears" : ""}. Or pay the ${money(balloon)} final payment and keep the car.`
            : `Everything left on the agreement${arrears ? ", arrears included" : ""}; then the car is yours.`,
      });
      routes.push({
        id: "surrender",
        label: "Ask the lender to take it back (voluntary surrender)",
        cost: null,
        when: "now",
        note: "Not the same thing. The lender sells it at auction and you owe the shortfall, with no cap. Don't agree to it by mistake.",
      });
    }
  }

  // The cheapest way out today, among the routes with a number.
  const nowRoutes = routes.filter((r) => (r.id === "sell" || r.id === "vt-now" || r.id === "lease-end") && r.cost !== null);
  let best: Route | null = null;
  for (const r of nowRoutes) if (!best || (r.cost as number) < (best.cost as number)) best = r;
  if (best) best.best = true;

  let verdict: Verdict;
  if (inp.letter === "court") verdict = "court";
  else if (inp.letter === "terminated") verdict = "terminated";
  else if (inp.why === "faulty") verdict = "faulty";
  else if (inp.kind === "lease") verdict = "lease";
  else if (inp.kind === "loan") verdict = "loan";
  else if (inp.letter === "default") verdict = "default";
  else if (atEnd) verdict = equity !== null && equity > 0 ? "end-equity" : "end-handback";
  else if (equity !== null && equity >= 0) verdict = "sell";
  else if (shortOfHalf <= 0.5) verdict = "free";
  else if (equity !== null && -equity < vtNow) verdict = "sell-cheaper";
  else if (halfNeedsBalloon) verdict = "balloon-half";
  else if (equity !== null) verdict = "vt-cheaper";
  else if (inp.why === "afford") verdict = "vt-now";
  else verdict = "half-later";

  return {
    today,
    verdict,
    regulated,
    total,
    half,
    third,
    monthly,
    deposit,
    made,
    madeEstimated,
    missed,
    paid,
    arrears,
    counted,
    vtNow,
    damage,
    monthliesLeft,
    toHalf,
    halfNeedsBalloon,
    halfDate,
    protectedGoods,
    toThird,
    balloon,
    settle,
    value,
    equity,
    keepCost,
    routes,
    commission: commissionOf(inp),
  };
}

const KIND_NAME: Record<Exclude<Kind, "">, string> = {
  pcp: "PCP",
  hp: "hire purchase",
  unsure: "finance",
  lease: "lease",
  loan: "car loan",
};

export function carFinanceHeadline(inp: CarFinanceInputs, read: CarFinanceRead): string {
  const r = read;
  switch (r.verdict) {
    case "court":
      return r.protectedGoods
        ? "Reply to the court within 14 days. You've paid over a third, so they need the court's order to take the car, and you can ask it for time to pay."
        : "Reply to the court within 14 days, and offer what you can afford. The court can give you time to pay and let you keep the car.";
    case "terminated":
      return r.protectedGoods
        ? "The lender has ended the agreement, but you've paid over a third: it can't take the car without a court order or your agreement. Don't hand it over yet."
        : "The lender has ended the agreement, so handing it back for half is no longer open. Ring them today and offer a plan for the arrears.";
    case "faulty":
      return "A faulty car is a different problem with a better answer: the finance company is the seller in law, and it has to put it right.";
    case "lease":
      return "A lease isn't covered by the half rule. The way out is the contract's early termination charge, so ask for the figure in writing.";
    case "loan":
      return r.equity !== null
        ? r.equity >= 0
          ? `You own the car: sell it and the loan can be cleared with ${money(r.equity)} to spare.`
          : `You own the car: selling it would leave ${money(-r.equity)} of the loan to clear.`
        : "You own the car, so you can sell it any time. The loan carries on until it's settled.";
    case "default":
      return `Pay the arrears or hand it back before ${inp.defaultBy && isISODate(inp.defaultBy) ? letterDate(inp.defaultBy) : "the date on the default notice"}: handing it back would cost ${money(r.vtNow + r.damage)}${r.vtNow - r.arrears <= 0.5 ? ", only what's overdue" : ""}. Once the lender ends the agreement, the half rule is gone.`;
    case "sell":
      return `Sell it, don't hand it back. The car is worth ${money(r.equity ?? 0)} more than the settlement figure, and handing it back would give that to the lender.`;
    case "free":
      return r.arrears > 0
        ? `You've passed halfway. Hand it back and you owe only the ${money(r.arrears)} overdue, whatever the settlement figure says.`
        : r.damage > 0
          ? `You've passed halfway. Hand it back and you owe nothing more on the finance, only the damage.`
          : "You've passed halfway. You can hand it back and owe nothing more, whatever the settlement figure says.";
    case "half-later":
      return r.halfDate
        ? `Handing it back today would cost ${money(r.vtNow + r.damage)}. Keep paying until ${letterDate(r.halfDate)} and it costs nothing more.`
        : `Handing it back today would cost ${money(r.vtNow + r.damage)}; ${r.toHalf} more payment${r.toHalf === 1 ? "" : "s"} and it costs nothing more.`;
    case "vt-now":
      return r.halfDate
        ? `The most you can owe to hand it back today is ${money(r.vtNow + r.damage)}, not the settlement figure. From ${letterDate(r.halfDate)} it's nothing.`
        : `The most you can owe to hand it back today is ${money(r.vtNow + r.damage)}, not the settlement figure.`;
    case "vt-cheaper":
      return `Hand it back rather than sell: ${money(r.vtNow + r.damage)} against the ${money(-(r.equity ?? 0))} you'd top up to sell it.${r.halfDate ? ` Keep paying until ${letterDate(r.halfDate)} and it's nothing more.` : ""}`;
    case "sell-cheaper":
      return `Selling is cheaper than handing it back today: ${money(-(r.equity ?? 0))} to top up, against ${money(r.vtNow + r.damage)}.`;
    case "balloon-half":
      return `On this ${KIND_NAME[inp.kind as Exclude<Kind, "">]}, the final payment is so big that halfway never comes before it. Handing it back costs ${money(r.vtNow + r.damage)} today.`;
    case "end-equity":
      return `Don't hand it back: the car is worth ${money(r.equity ?? 0)} more than the final payment. Sell it, or part-exchange it, and keep the difference.`;
    case "end-handback":
      return r.equity !== null
        ? `Hand it back at the end, unless you want to keep it: it's worth ${money(-(r.equity ?? 0))} less than the final payment.`
        : "Add what the car is worth: if it's more than the final payment, that difference is yours, and handing it back gives it away.";
  }
}

export function carFinanceBody(inp: CarFinanceInputs, read: CarFinanceRead): string {
  const r = read;
  const parts: string[] = [];
  if (r.regulated && r.verdict !== "faulty") {
    if (inp.kind === "unsure")
      parts.push(
        "Most car finance is hire purchase or a PCP, which in law is hire purchase or conditional sale. Check the title at the top of the agreement; if it says hire purchase or conditional sale, this all applies.",
      );
    parts.push(
      `The total amount payable is ${money(r.total)}, so the half line is ${money(r.half)} and the third line ${money(r.third)}. You've paid about ${money(r.paid)}${r.madeEstimated ? " (worked out from the start date; type the payments made for a closer figure)" : ""}${r.arrears ? `, and ${money(r.arrears)} is overdue` : ""}.`,
    );
    if (r.verdict === "end-equity" || r.verdict === "end-handback")
      parts.push(
        r.balloon > 0
          ? `At the end of a PCP you choose: pay the ${money(r.balloon)} final payment and keep the car, hand it back with nothing more to pay (if it's within the mileage and in fair condition), or sell or part-exchange it and pay the final payment from the proceeds. The final payment was set as a guess at what the car would be worth now; whichever side of it the real value lands decides which is best.`
          : "At the end of a PCP you choose: pay the final payment and keep the car, hand it back, or sell or part-exchange it and pay the final payment from the proceeds.",
      );
    else if (r.verdict !== "terminated" && r.verdict !== "court") {
      parts.push(
        r.vtNow - r.arrears <= 0.5
          ? "Under section 99 of the Consumer Credit Act you can end the agreement in writing at any time before the last payment is due and hand the car back. You've already reached half."
          : `Under section 99 of the Consumer Credit Act you can end the agreement in writing at any time before the last payment is due and hand the car back, and section 100 caps what you then owe at the gap to half: ${money(r.vtNow - r.arrears)}${r.arrears ? `, plus the ${money(r.arrears)} overdue` : ""}. You don't need to have reached half first.`,
      );
      if (r.toHalf && !r.halfNeedsBalloon)
        parts.push(
          `Before halfway, each payment lowers that figure pound for pound, so handing back early doesn't save money: it only stops you driving the car sooner. If you can manage the payments, ${r.toHalf} more get you to halfway${r.halfDate ? ` on ${letterDate(r.halfDate)}` : ""}. After that, every payment buys only another month of driving, unless you want to keep the car.`,
        );
      if (r.halfNeedsBalloon)
        parts.push(
          `The final payment of ${money(r.balloon)} is in the total, so the monthly payments alone never reach half. The gap shrinks with each one, to about ${money(Math.max(0, r.half - r.counted - r.monthliesLeft * r.monthly))} by the last.`,
        );
    }
    if (r.protectedGoods)
      parts.push(
        "You've paid more than a third, so the car is protected: the lender can't take it back without a court order or your agreement, and if it did, the agreement would end and you could claim back everything you'd paid.",
      );
    else if (inp.why === "afford" || inp.letter === "arrears" || inp.letter === "default")
      parts.push(
        `Below a third (${money(r.toThird)} to go), the lender can repossess without going to court once it has ended the agreement, so keep talking to it.`,
      );
  }
  if (r.verdict === "loan")
    parts.push(
      "A personal loan isn't hire purchase: the car is yours from the start, so the half rule and the protected-goods rule don't apply, and the lender can't take the car (unless the loan was secured on it, which is rare; a logbook loan is a different thing). You can settle the loan early at any time, with a rebate of the interest not yet due.",
    );
  if (r.verdict === "lease")
    parts.push(
      "Personal contract hire is hiring, not buying, so sections 99 and 100 don't apply. The charge is in the contract: often half the rentals left. Some companies allow a transfer to someone else. Ask, and compare it with keeping the car to the end.",
    );
  if (r.verdict === "faulty")
    parts.push(
      "Under the Consumer Rights Act, a fault in the first 30 days means you can reject the car and get your money back, deposit and payments included; in the first six months a fault is presumed to have been there all along. Write to the finance company, not only the dealer. If it says no, the Financial Ombudsman can look at it.",
    );
  if (r.equity !== null && r.verdict !== "loan" && r.verdict !== "lease" && r.verdict !== "end-equity" && r.verdict !== "end-handback" && r.equity >= 0 && r.verdict !== "sell")
    parts.push(`The car is worth ${money(r.equity)} more than the settlement figure, so selling it beats handing it back.`);
  return parts.join(" ");
}

export function commissionLine(inp: CarFinanceInputs, read: CarFinanceRead): { title: string; body: string } | null {
  const c = read.commission;
  if (inp.kind === "lease") return null;
  if (c.likely === "none") {
    if (c.where === "before") return { title: "Commission", body: "Agreements from before 6 April 2007 weren't in the FCA's scheme, and most are now too old for the ombudsman." };
    if (inp.arranged === "direct") return { title: "Commission", body: "Finance you arranged yourself, straight from a bank or lender, didn't pay a dealer commission, so the commission complaints don't apply." };
    return null;
  }
  const status = `On ${letterDate(FCA_DROPPED)} the FCA said it would no longer defend its compensation scheme in court and that a new one is "very unlikely". Complaints go back to the normal route: the lender has eight weeks, then the Financial Ombudsman, which is free. The FCA wants lenders to pay at least what the scheme would have (its estimate averaged about £${SCHEME_AVERAGE} an agreement, plus interest) and has promised an update by ${letterDate(FCA_UPDATE_BY)}. This changed in December 2026 and is still moving; check before you rely on it.`;
  if (c.likely === "weak")
    return {
      title: "Commission: possible, but weaker",
      body: `${c.where === "after" ? "Agreements from after 1 November 2024 came after the courts tightened the disclosure rules, so a complaint is harder." : "You were told the amount, which makes a complaint about hidden commission weaker. A very high amount (in the Supreme Court case it was 55% of the loan) or a dealer tied to the lender can still be unfair."} ${status}`,
    };
  return {
    title: c.likely === "strong" ? "Commission: worth a complaint" : "Commission: possibly",
    body: `${c.where === "in" ? "The agreement is inside the window, 6 April 2007 to 1 November 2024, when most dealers were paid commission by the lender, often more for a higher rate, and few customers were told how much." : "Add the date the agreement started: the window is 6 April 2007 to 1 November 2024."} ${status} You don't need a claims company or a law firm: they'd take a share (up to 30% on smaller claims), and the complaint is one letter.`,
  };
}

export type DateLine = { on: string; title: string; body: string };

export function datesOf(inp: CarFinanceInputs, read: CarFinanceRead, today: string): DateLine[] {
  const out: DateLine[] = [];
  if (inp.letter === "default" && isISODate(inp.defaultBy))
    out.push({ on: inp.defaultBy, title: "The default notice runs out", body: "Pay the arrears, or give notice to hand the car back, before this date." });
  if (read.halfDate) out.push({ on: read.halfDate, title: "Halfway: handing it back costs nothing more", body: `After this payment you've paid half of the ${money(read.total)} total.` });
  const c = read.commission;
  if (c.likely !== "none") {
    if (inp.complaint === "sent" && isISODate(inp.complainedOn)) {
      const eight = addDaysISO(inp.complainedOn, COMPLAINT_DAYS);
      out.push({ on: eight, title: "Eight weeks since the commission complaint", body: "No final answer? You can go to the Financial Ombudsman. Check the FCA's latest on motor finance first." });
    }
    out.push({ on: FCA_UPDATE_BY, title: "The FCA's promised update on car finance commission", body: "Whether lenders will run their own redress programmes, and on what terms." });
    out.push({ on: STAY_UNTIL, title: "The court stay the FCA asked for ends", body: "After this, lenders handle commission complaints under the normal rules." });
  }
  return out.filter((d) => d.on >= today).sort((a, b) => (a.on < b.on ? -1 : a.on > b.on ? 1 : 0));
}

export function remindersOf(inp: CarFinanceInputs, read: CarFinanceRead, today: string): DateLine[] {
  const out: DateLine[] = [];
  for (const d of datesOf(inp, read, today)) {
    if (d.title.startsWith("The default notice")) {
      const before = addDaysISO(d.on, -3);
      out.push({ on: before >= today ? before : today, title: "Car finance: act before the default notice runs out", body: `It runs out ${letterDate(d.on)}. Pay the arrears or send the section 99 notice.` });
    } else out.push({ ...d, title: `Car finance: ${d.title.charAt(0).toLowerCase()}${d.title.slice(1)}` });
  }
  return out.filter((d) => d.on >= today);
}

export type Message = { id: string; title: string; note: string; text: string };

export function messagesOf(inp: CarFinanceInputs, read: CarFinanceRead): Message[] {
  const out: Message[] = [];
  const r = read;
  const agreement = "[agreement number]";
  const car = "[make, model and registration]";
  if (r.regulated && r.verdict !== "terminated" && r.verdict !== "court" && r.verdict !== "faulty") {
    out.push({
      id: "figures",
      title: "To the lender: the figures, before you choose",
      note: "Free to ask. The settlement statement usually comes within days; the copy of the agreement under section 77 can cost £1. Ask in writing, through the lender's app or email, and keep the reply.",
      text: `Hello,

Agreement ${agreement}, ${car}.

Please send me:

1. A settlement statement under section 97 of the Consumer Credit Act 1974, with the settlement figure, the date it applies to and the rebate of interest.
2. A statement under section 77: the total amount payable, the amounts paid so far, the amounts due and not yet paid, and the amounts still to fall due.
3. The amount I would have to pay if I ended the agreement under section 99, and how you've worked it out under section 100.

I'm not ending the agreement yet. Please don't treat this as notice or as a request to collect the car.

Thank you,
[Your name]
[Address]`,
    });
  }
  const vtRoute = r.regulated && (r.verdict === "free" || r.verdict === "vt-now" || r.verdict === "vt-cheaper" || r.verdict === "half-later" || r.verdict === "default" || r.verdict === "balloon-half");
  if (vtRoute) {
    const owe = r.vtNow - r.arrears;
    out.push({
      id: "vt",
      title: "To the lender: the notice to hand it back (section 99)",
      note: `Send it in writing (email is usually fine; keep proof). ${r.verdict === "half-later" && r.halfDate ? `If you can manage the payments, send it after the ${letterDate(r.halfDate)} payment has gone out; the figure will then be nil. ` : ""}Before collection: clean it, take dated photos and a video of every panel, the wheels, the interior and the mileage, and keep both keys, the service book and the V5C ready. Be there for the inspection if you can. Don't sign anything that calls it a "voluntary surrender".`,
      text: `Hello,

Agreement ${agreement}, ${car}.

I am giving notice under section 99 of the Consumer Credit Act 1974 that I am terminating this agreement.

By my calculation, half the total amount payable is ${money(r.half)}, and I have paid ${money(r.paid)}${r.arrears ? ` with ${money(r.arrears)} due and unpaid` : ""}. ${owe > 0.5 ? `Under section 100(1) the amount I owe to bring my payments up to one half is ${money(owe)}${r.arrears ? `, plus the ${money(r.arrears)} already due` : ""}.` : r.arrears ? `I have therefore already paid at least half, and owe only the ${money(r.arrears)} already due.` : "I have therefore already paid at least half, and nothing further is owed under section 100(1)."}

The car is available for collection from [address]. Please contact me to arrange a date. I would like to be present for the inspection, and to receive a copy of the inspection report with photographs. I have taken reasonable care of the car; any charge under section 100(4) should be limited to damage beyond fair wear and tear, with evidence.

Please confirm in writing that the agreement has been terminated under section 99, the final balance (if any), and that it will be reported to the credit reference agencies as a voluntary termination, not a default.

${r.verdict === "vt-now" && owe > 0.5 ? "I would like to pay the balance in instalments I can afford. I can offer £[amount] a month.\n\n" : ""}Thank you,
[Your name]
[Address]`,
    });
  }
  if (r.verdict === "default" || r.verdict === "terminated" || r.verdict === "court" || (inp.why === "afford" && r.regulated)) {
    out.push({
      id: "help",
      title: "To the lender: if you can't keep up",
      note: "Lenders must treat customers in financial difficulty with forbearance (FCA rules, CONC 7): a reduced payment for a while, more time, or adding arrears to the end. Free debt advice: StepChange, National Debtline, Citizens Advice. If other bills are behind too, see the budget tool first: car finance is a priority debt if you need the car.",
      text: `Hello,

Agreement ${agreement}, ${car}.

I'm writing because I'm struggling to keep up with the payments of ${money(r.monthly)} a month${r.arrears ? `, and ${money(r.arrears)} is now overdue` : ""}. [One or two lines on why: reduced hours, illness, a separation.]

Please put the account on hold from further action while we agree a way forward. I can afford £[amount] a month at the moment and can send an income and spending statement.

${r.protectedGoods ? "I have paid more than one third of the total amount payable, so I understand the car is protected goods under section 90 of the Consumer Credit Act 1974 and cannot be repossessed without a court order. " : ""}I'm also considering ending the agreement under section 99; please include the amount payable under section 100 in your reply.

Thank you,
[Your name]
[Address]`,
    });
  }
  const c = commissionLine(inp, read);
  if (c && r.commission.likely !== "none" && inp.complaint !== "rejected" && inp.complaint !== "sent") {
    out.push({
      id: "commission",
      title: "To the lender: the commission complaint",
      note: "Send it to the lender (the finance company on the agreement), not the dealer; the FCA keeps a list of their contact details. No company needed. Keep a copy and the date. If it was settled, closed or the agreement was with a different lender, say what you remember.",
      text: `Hello,

I'm making a complaint about the commission paid to the dealer or broker on my car finance agreement.

Agreement: ${agreement} (or my name, date of birth and the address I lived at then)
Car: ${car}
Started: ${isISODate(inp.start) ? letterDate(inp.start) : "[month and year]"}
Dealer: [name and town]

${inp.told === "amount" ? "I was told an amount of commission, but I don't believe it was fair, or that I was told how it affected my interest rate or any tie between the dealer and you." : inp.told === "may" ? "The paperwork may have said the dealer could receive commission, but I wasn't told how much, how it was worked out, or whether it depended on my interest rate." : "I wasn't told that the dealer was paid commission by you, how much, or whether it depended on my interest rate."}

Please:
1. Tell me whether commission was paid, how much, and how it was worked out, including whether the dealer could set my interest rate;
2. Tell me whether you had any contractual tie, first-refusal arrangement or exclusive arrangement with the dealer;
3. Put right any loss, with interest, under the FCA's rules and any redress programme you agree with the FCA.

I understand you have eight weeks to send a final response, and that I can then go to the Financial Ombudsman Service. Please keep all records about this agreement.

Thank you,
[Your name]
[Address]
[Email and phone]`,
    });
  }
  return out;
}

export function stepsOf(inp: CarFinanceInputs, read: CarFinanceRead): string[] {
  const r = read;
  const s: string[] = [];
  if (r.verdict === "court")
    s.push(
      "Fill in the reply pack within 14 days of service. Form N9C lets you admit the claim and offer what you can pay; ask the court for a time order (section 129) so you can keep the car while you pay the arrears. A court can also order the car returned but suspend that while you keep to the payments. Free help: National Debtline, Citizens Advice.",
    );
  if (r.verdict === "terminated")
    s.push(
      r.protectedGoods
        ? "Don't let anyone take the car without a court order. If it's taken without one, the agreement ends and you can claim back everything you paid (section 91). Ring the lender and offer a plan for the arrears; ask whether it will reinstate the agreement."
        : "Ring the lender today, offer what you can, and ask it to reinstate the agreement. Get free debt advice first if other bills are behind too. If the car is collected, you'll get a bill for any shortfall after it's sold: ask for the sale price and the auction details, and check the charges.",
    );
  if (r.verdict === "faulty")
    s.push("Write to the finance company with the fault, the dates, and what you want (rejection, or a repair). The tool for faults is linked below.");
  if (r.regulated && r.verdict !== "court" && r.verdict !== "terminated" && r.verdict !== "faulty") {
    s.push("Find the agreement. The total amount payable is on the first page. If you can't find it, ask for a copy (the message below).");
    s.push("Get a price for the car: a buying website gives a floor in minutes; a dealer's part-exchange offer and a private sale usually beat it.");
    if (r.settle === null) s.push("Ask for the settlement figure. It's free, and it's the number to compare a sale with.");
    if (inp.kind === "pcp" && inp.miles === "over")
      s.push("Over the mileage? Ombudsman decisions split on whether excess-mileage charges apply after a section 99 hand-back. If one is charged, ask what it's based on and complain if it isn't in the agreement.");
    if (inp.condition === "damage")
      s.push("Get a quote to fix the damage yourself before handing back: a smart repairer is often cheaper than the lender's charge. Check it against the BVRLA fair wear and tear guide first; small chips and light marks are usually fine.");
  }
  if (inp.why === "afford" && r.verdict !== "faulty") s.push("Before you choose: is this the only bill behind? The budget tool puts the priority debts first.");
  return s;
}

export function keepList(read: CarFinanceRead): string[] {
  const out = [
    "The finance agreement, the pre-contract information (SECCI) and any dealer paperwork.",
    "Every statement and letter from the lender, especially anything headed default notice or termination.",
  ];
  if (read.regulated) out.push("Dated photos and a video of the car on the day it's collected, and the inspection report.");
  out.push("A copy of each message you send, and the date you sent it.");
  return out;
}

export function carFinanceRule(inp: CarFinanceInputs, read: CarFinanceRead): string {
  void inp;
  if (!read.regulated) return "Before I sign for a car on finance, I ask what leaving early would cost, and get it in writing.";
  return `Half the total price is the most leaving can cost: ${money(read.half)} here. The settlement figure is a price for keeping the car, not for giving it back.`;
}

export function carFinanceSummary(inp: CarFinanceInputs, read: CarFinanceRead, today = todayISO()): string {
  const lines = [`Car finance: ${carFinanceHeadline(inp, read)}`, "", carFinanceBody(inp, read), ""];
  if (read.routes.length) {
    lines.push("The ways out:");
    for (const r of read.routes)
      lines.push(`- ${r.label}: ${r.cost === null ? "ask for the figure" : r.cost < 0 ? `you get about ${money(-r.cost)}` : money(r.cost)} (${r.when}). ${r.note}`);
    lines.push("");
  }
  const c = commissionLine(inp, read);
  if (c) lines.push(`${c.title}: ${c.body}`, "");
  const d = datesOf(inp, read, today);
  if (d.length) {
    lines.push("Dates:");
    for (const x of d) lines.push(`- ${letterDate(x.on)}: ${x.title}. ${x.body}`);
    lines.push("");
  }
  lines.push(`Rule: ${carFinanceRule(inp, read)}`, "", "From https://bettereveryday.vercel.app/carfinance. Not legal or financial advice.");
  return lines.join("\n");
}

const KINDS: Exclude<Kind, "">[] = ["pcp", "hp", "unsure", "lease", "loan"];
const WHYS: Exclude<Why, "">[] = ["afford", "change", "end", "faulty"];
const LETTERS: Exclude<Letter, "">[] = ["none", "arrears", "default", "terminated", "court"];
const CONDITIONS: Exclude<Condition, "">[] = ["fine", "damage"];
const MILES: Exclude<Miles, "">[] = ["under", "over"];
const ARRANGED: Exclude<Arranged, "">[] = ["dealer", "direct"];
const TOLD: Exclude<Told, "">[] = ["no", "may", "amount"];
const COMPLAINTS: Exclude<Complaint, "">[] = ["no", "sent", "rejected"];

function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}

function str(v: unknown, max = 20): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

function date(v: unknown): string {
  return typeof v === "string" && isISODate(v) ? v : "";
}

export function parseCarFinanceInputs(raw: unknown): CarFinanceInputs {
  if (!raw || typeof raw !== "object") return BLANK_CARFINANCE;
  const v = raw as Record<string, unknown>;
  return {
    kind: oneOf(v.kind, KINDS),
    why: oneOf(v.why, WHYS),
    start: date(v.start),
    total: str(v.total),
    deposit: str(v.deposit),
    monthly: str(v.monthly),
    made: str(v.made, 4),
    missed: str(v.missed, 4),
    balloon: str(v.balloon),
    settle: str(v.settle),
    value: str(v.value),
    condition: oneOf(v.condition, CONDITIONS),
    damage: str(v.damage),
    miles: oneOf(v.miles, MILES),
    letter: oneOf(v.letter, LETTERS),
    defaultBy: date(v.defaultBy),
    leaseFee: str(v.leaseFee),
    arranged: oneOf(v.arranged, ARRANGED),
    told: oneOf(v.told, TOLD),
    complaint: oneOf(v.complaint, COMPLAINTS),
    complainedOn: date(v.complainedOn),
  };
}

/**
 * The worked example: a PCP signed in mid-2024 (inside the commission
 * window), 30 payments in, hours cut at work. The dealer quoted the
 * settlement figure as the price of getting out.
 */
export function carFinanceExample(today = todayISO()): CarFinanceInputs {
  const start = addMonthsISO(today, -30);
  return {
    kind: "pcp",
    why: "afford",
    start: start < COMMISSION_TO ? start : "2024-06-14",
    total: "£23,543",
    deposit: "£2,000",
    monthly: "£289",
    made: "30",
    missed: "",
    balloon: "£7,960",
    settle: "£11,740",
    value: "£9,800",
    condition: "fine",
    damage: "",
    miles: "under",
    letter: "none",
    defaultBy: "",
    leaseFee: "",
    arranged: "dealer",
    told: "may",
    complaint: "no",
    complainedOn: "",
  };
}
