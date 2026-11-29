/**
 * The read behind "Can't Pay Everyone: Who Comes First, and What Do You Offer
 * the Rest?" (/budget).
 *
 * Several tools on the site end with the same instruction: write your offer,
 * with your income and spending attached. /energy, /counciltax, /bailiff and
 * /collector all assume the person has that sheet, and /debts sends anyone who
 * can't cover the minimums to "free debt advice first". This is the sheet, and
 * the arithmetic a debt adviser does with it:
 *
 *   1. Income and essential spending, each converted to a month (weekly ×52÷12,
 *      fortnightly ×26÷12, four-weekly ×13÷12, yearly ÷12). The UK's Standard
 *      Financial Statement (SFS, Money and Pensions Service, 2017) is the format
 *      creditors accept; this follows its shape (income, fixed costs, flexible
 *      costs, priority debts, then what's left for everyone else) without
 *      claiming to be it. The SFS's spending guidelines aren't reproduced,
 *      because they couldn't be checked from where this was written.
 *   2. Priority debts first: the ones whose creditors can take the home, the
 *      supply, the car you need, or your liberty. Rent and mortgage arrears,
 *      council tax, magistrates' fines, child maintenance, gas and electricity,
 *      the TV licence, income tax or VAT, hire purchase on a car you need.
 *      (National Debtline, Citizens Advice, StepChange and the Money Advice
 *      Trust's priority-debts chart, via search.) If what's left doesn't cover
 *      what they ask, the money is shared between them in proportion to the
 *      ask, so every priority creditor sees a payment, and free advice comes
 *      first.
 *   3. What's left after that is shared between the other creditors in
 *      proportion to what each is owed ("pro rata"). That's how advisers do it,
 *      and the Standards of Lending Practice treat an SFS-based offer as the
 *      basis for pro rata distribution. Nobody is paid in full while another's
 *      payment is cut. Below about £1 a creditor, the offer is a token £1 a
 *      month. With nothing left, the ask is to hold collection while you get
 *      advice.
 *   4. If the plan is very long, or what's left is small and the total owed
 *      under the limit, a formal solution may be better than years of small
 *      payments. In England and Wales a Debt Relief Order needs surplus income
 *      of no more than £75 a month and debts of no more than £50,000; there's
 *      no fee since April 2024; assets up to £2,000 and a vehicle up to £4,000
 *      (Shelter, the Insolvency Service and the RPC's review, via search). The
 *      tool says "may", and points to an adviser, who checks the rest.
 *
 * The behavioural point it's built around: when money is short, attention
 * tunnels onto what's loudest (Mullainathan and Shafir, Scarcity, 2013), and
 * people spread payments by balance or by pressure rather than by consequence
 * (Gathergood, Mahoney, Stewart and Weber, AER 2019, on balance-matching). The
 * card company that phones daily gets paid; the council tax, which goes quiet
 * until the whole year falls due and a bailiff writes, doesn't. So the order is
 * by consequence, and the split is by a rule both sides can check.
 *
 * Months to clear assume interest and charges are frozen, which the letters ask
 * for: FCA rules (CONC 7.3) say lenders must treat customers in arrears with
 * forbearance, and suspending or waiving interest is one of the measures the
 * FCA names. Not every lender agrees; the months are a guide.
 *
 * Not legal or debt advice. Pure data and functions, no React, so the read can
 * be checked by a script.
 */

import { parseMoney } from "./worth";
import { actDate, addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";

export { actDate, isISODate, letterDate, todayISO };

export type BuRegion = "" | "ew" | "scot" | "ni";
export type BuFreq = "month" | "week" | "fortnight" | "4week" | "year";

export type BuLine = { id: string; label: string; amount: string; freq: BuFreq };

export type BuKind =
  | ""
  // priority
  | "rent"
  | "mortgage"
  | "counciltax"
  | "fine"
  | "maintenance"
  | "energy"
  | "tvlicence"
  | "hmrc"
  | "hp"
  // other
  | "card"
  | "overdraft"
  | "loan"
  | "catalogue"
  | "payday"
  | "water"
  | "overpayment"
  | "family"
  | "other";

export type BuDebt = {
  id: string;
  name: string;
  kind: BuKind;
  owed: string;
  /** Priority: what they're asking a month towards the arrears. Others: the contractual monthly payment. */
  asked: string;
};

export type BuInputs = {
  /** A few words about the situation. Carried between tools. */
  what: string;
  region: BuRegion;
  income: BuLine[];
  spending: BuLine[];
  debts: BuDebt[];
};

export const FREQ_OPTIONS: { id: BuFreq; label: string; short: string }[] = [
  { id: "month", label: "monthly", short: "month" },
  { id: "week", label: "weekly", short: "week" },
  { id: "fortnight", label: "fortnightly", short: "2 wks" },
  { id: "4week", label: "4-weekly", short: "4 wks" },
  { id: "year", label: "yearly", short: "year" },
];

const FACTOR: Record<BuFreq, number> = {
  month: 1,
  week: 52 / 12,
  fortnight: 26 / 12,
  "4week": 13 / 12,
  year: 1 / 12,
};

export function toMonthly(amount: number, freq: BuFreq): number {
  return amount * FACTOR[freq];
}

function line(id: string, label: string, freq: BuFreq = "month"): BuLine {
  return { id, label, amount: "", freq };
}

export const INCOME_PRESET: BuLine[] = [
  line("pay", "Take-home pay (yours and a partner's)"),
  line("uc", "Universal Credit or other benefits"),
  line("cb", "Child Benefit", "4week"),
  line("other", "Anything else (maintenance received, a pension, help from family)"),
];

export const SPENDING_PRESET: BuLine[] = [
  line("housing", "Rent or mortgage (the regular payment)"),
  line("ctax", "Council tax (the regular instalment)"),
  line("energy", "Gas and electricity (what you use)"),
  line("water", "Water"),
  line("phone", "Phone, broadband and TV"),
  line("food", "Food, toiletries and cleaning", "week"),
  line("travel", "Travel: fares, or fuel, insurance, tax and MOT for a car", "month"),
  line("children", "Childcare, school costs and children's things"),
  line("care", "Prescriptions, care, pets"),
  line("insurance", "Home contents and other insurance"),
  line("clothes", "Clothes, haircuts, presents"),
  line("yearly", "Once-a-year costs: TV licence, Christmas, uniform, birthdays", "year"),
];

export type KindInfo = {
  id: Exclude<BuKind, "">;
  label: string;
  priority: boolean;
  /** Lower is more serious. Only meaningful for priority debts. */
  rank: number;
  /** FCA-regulated consumer credit: the forbearance line applies. */
  fca: boolean;
  /** Who to address when no name is given. */
  who: string;
  /** A short word for what it is, for the statement. */
  short: string;
};

export const KINDS: KindInfo[] = [
  { id: "rent", label: "Rent arrears", priority: true, rank: 1, fca: false, who: "Your landlord", short: "rent arrears" },
  { id: "mortgage", label: "Mortgage or secured loan arrears", priority: true, rank: 1, fca: false, who: "Your mortgage lender", short: "mortgage arrears" },
  { id: "counciltax", label: "Council tax arrears", priority: true, rank: 2, fca: false, who: "The council", short: "council tax arrears" },
  { id: "fine", label: "A magistrates' court fine", priority: true, rank: 2, fca: false, who: "The court's fines office", short: "court fine" },
  { id: "maintenance", label: "Child maintenance arrears", priority: true, rank: 2, fca: false, who: "The Child Maintenance Service", short: "child maintenance" },
  { id: "energy", label: "Gas or electricity arrears", priority: true, rank: 3, fca: false, who: "Your energy supplier", short: "energy arrears" },
  { id: "hmrc", label: "Income tax or VAT owed to HMRC", priority: true, rank: 3, fca: false, who: "HMRC", short: "tax owed" },
  { id: "hp", label: "Car finance (hire purchase) on a car you need", priority: true, rank: 3, fca: false, who: "The car finance company", short: "car finance" },
  { id: "tvlicence", label: "TV licence", priority: true, rank: 4, fca: false, who: "TV Licensing", short: "TV licence" },
  { id: "card", label: "Credit or store card", priority: false, rank: 9, fca: true, who: "The card company", short: "card" },
  { id: "overdraft", label: "Overdraft", priority: false, rank: 9, fca: true, who: "The bank", short: "overdraft" },
  { id: "loan", label: "Personal loan", priority: false, rank: 9, fca: true, who: "The loan company", short: "loan" },
  { id: "catalogue", label: "Catalogue or buy now, pay later", priority: false, rank: 9, fca: true, who: "The catalogue or BNPL company", short: "catalogue" },
  { id: "payday", label: "Payday or short-term loan", priority: false, rank: 9, fca: true, who: "The payday lender", short: "payday loan" },
  { id: "water", label: "Water bill arrears", priority: false, rank: 9, fca: false, who: "The water company", short: "water" },
  { id: "overpayment", label: "Benefit or tax credit overpayment", priority: false, rank: 9, fca: false, who: "The department taking it back", short: "overpayment" },
  { id: "family", label: "Money owed to family or friends", priority: false, rank: 9, fca: false, who: "Family or a friend", short: "money borrowed" },
  { id: "other", label: "Something else", priority: false, rank: 9, fca: false, who: "The creditor", short: "other" },
];

export function kindInfo(k: BuKind): KindInfo | null {
  return KINDS.find((x) => x.id === k) ?? null;
}

export function isPriority(k: BuKind): boolean {
  return kindInfo(k)?.priority ?? false;
}

/** What the creditor can do, in a phrase: why it's priority, or why it isn't. */
export function consequence(k: BuKind, region: BuRegion): string {
  switch (k) {
    case "rent":
      return "can lead to eviction";
    case "mortgage":
      return "can lead to the home being repossessed";
    case "counciltax":
      return region === "scot"
        ? "can lead to a summary warrant: money taken from wages or a bank account"
        : region === "ni"
          ? "can go to court, then money taken from wages or benefits"
          : region === "ew"
            ? "can make the whole year due at once, then bailiffs and deductions from wages or benefits (and, in England, prison as a last resort)"
            : "can make the whole year due at once, then bailiffs or deductions from wages or benefits";
    case "fine":
      return "can lead to bailiffs, deductions from wages or benefits, and ultimately prison";
    case "maintenance":
      return "can lead to deductions from pay or a bank account, losing a driving licence, and ultimately prison";
    case "energy":
      return "can lead to a prepayment meter, or rarely disconnection";
    case "hmrc":
      return "can lead to enforcement, including bailiffs, without going to court first";
    case "hp":
      return "can lead to the car being taken back (after a third is paid, only with a court order)";
    case "tvlicence":
      return "can lead to prosecution and a fine";
    case "water":
      return region === "scot"
        ? "is billed with council tax in Scotland, so treat it as council tax"
        : "can't lead to a home's water being cut off";
    case "overpayment":
      return "is usually taken back as deductions from benefits; ask for a lower rate if it leaves too little";
    case "family":
      return "has no legal pressure behind it, but should get a fair share too";
    default:
      return "can go to court for a judgment, but can't take your home or liberty without much more";
  }
}

export type BuAlloc = {
  id: string;
  name: string;
  kind: Exclude<BuKind, "">;
  priority: boolean;
  owed: number;
  /** What they ask a month (priority: towards arrears; others: contractual). */
  asked: number | null;
  /** True when no ask was given for a priority debt and a year's pace was assumed. */
  assumed: boolean;
  /** The offer a month. */
  offer: number;
  /** Share of the non-priority pot (0–1), for non-priority debts. */
  share: number | null;
  /** Months to clear at the offer, interest frozen. */
  months: number | null;
};

export type BuStatus =
  | "budget" // a budget, no debts
  | "deficit" // essentials cost more than comes in
  | "priorityShort" // can't cover what the priority creditors ask
  | "hold" // priority covered, nothing left for the others
  | "token" // under £1 a creditor left
  | "prorata" // shared by balance
  | "covered"; // can pay everyone what they ask

export type BuRead = {
  status: BuStatus;
  income: number;
  spending: number;
  /** income − spending. */
  available: number;
  incomeLines: { label: string; monthly: number }[];
  spendingLines: { label: string; monthly: number }[];
  priority: BuAlloc[];
  others: BuAlloc[];
  /** Total a month to priority debts. */
  priorityTotal: number;
  /** What the priority creditors ask, in total. */
  priorityNeed: number;
  /** Left for the other creditors after priority. */
  remaining: number;
  /** Total offered a month to the other creditors. */
  othersTotal: number;
  /** Total the other creditors ask (contractual), if every one is known. */
  othersAsked: number | null;
  totalOwed: number;
  /** Longest months-to-clear among the other creditors. */
  longest: number | null;
  /** The priority debt that clears soonest, and what it frees up. */
  freed: { name: string; kind: Exclude<BuKind, "">; months: number; amount: number } | null;
  /** A Debt Relief Order may fit (England and Wales). */
  dro: boolean;
  /** Missing pieces a creditor would query. */
  checks: string[];
};

export const DRO_SURPLUS = 75;
export const DRO_DEBT = 50000;
/** Months beyond which a formal solution is worth asking about. */
export const LONG_MONTHS = 60;
export const REVIEW_MONTHS = 3;
const EPS = 0.005;

const CUR = "£";

export function money(n: number): string {
  const r = Math.round(n * 100) / 100;
  return Number.isInteger(r)
    ? `${CUR}${r.toLocaleString("en-GB")}`
    : `${CUR}${r.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/** Always two decimals: for the statement's columns. */
export function money2(n: number): string {
  return `${CUR}${n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function whole(n: number): string {
  return money(Math.round(n));
}

/** Pennies, rounded down, so shares never add up to more than the pot. */
function floor2(n: number): number {
  return Math.floor(n * 100 + 1e-6) / 100;
}

function plural(n: number, one: string, many = `${one}s`): string {
  return `${n} ${n === 1 ? one : many}`;
}

export function monthsText(m: number): string {
  if (m < 24) return plural(m, "month");
  const y = Math.floor(m / 12);
  const r = m % 12;
  return r === 0 ? plural(y, "year") : `${plural(y, "year")} ${plural(r, "month")}`;
}

function capFirst(t: string): string {
  return t.charAt(0).toUpperCase() + t.slice(1);
}

function listJoin(xs: string[]): string {
  if (xs.length <= 1) return xs.join("");
  return `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
}

function debtName(d: BuDebt, info: KindInfo): string {
  return d.name.trim() || info.who;
}

/** "The council" + "council tax arrears", for a line in the statement or a sentence. */
export function allocLabel(a: { name: string; kind: Exclude<BuKind, ""> }): string {
  const info = kindInfo(a.kind);
  if (!info) return a.name;
  return a.name.toLowerCase().includes(info.short.split(" ")[0].toLowerCase()) ? a.name : `${a.name} (${info.short})`;
}

/** "the council tax arrears clear" vs "the card clears": plural for arrears. */
function clears(a: { name: string; kind: Exclude<BuKind, ""> }): string {
  const info = kindInfo(a.kind);
  const what = info ? info.short : a.name.toLowerCase();
  return `${what.startsWith("the ") ? what : `the ${what}`} ${/arrears$/.test(what) ? "clear" : "clears"}`;
}

/** Share a pot by weights, pennies rounded down, at least `min` each when the pot allows. */
export function shareOut(pot: number, weights: number[], min = 0): number[] {
  const n = weights.length;
  if (!n || pot <= EPS) return weights.map(() => 0);
  const total = weights.reduce((s, w) => s + w, 0);
  if (total <= 0) return weights.map(() => floor2(pot / n));
  let fixed = new Set<number>();
  // Lift anyone below the floor to the floor, re-share the rest, repeat.
  for (let pass = 0; pass < n; pass++) {
    const free = weights.map((_, i) => i).filter((i) => !fixed.has(i));
    const freeW = free.reduce((s, i) => s + weights[i], 0);
    const freePot = pot - fixed.size * min;
    const under = free.filter((i) => (freeW > 0 ? (freePot * weights[i]) / freeW : 0) < min - EPS);
    if (!under.length) break;
    fixed = new Set([...fixed, ...under]);
  }
  const free = weights.map((_, i) => i).filter((i) => !fixed.has(i));
  const freeW = free.reduce((s, i) => s + weights[i], 0);
  const freePot = Math.max(0, pot - fixed.size * min);
  return weights.map((w, i) => (fixed.has(i) ? min : freeW > 0 ? floor2((freePot * w) / freeW) : 0));
}

export function readBudget(inp: BuInputs): BuRead | null {
  if (!inp.region) return null;
  const incomeLines = inp.income
    .map((l) => ({ label: l.label.trim() || "Income", amt: parseMoney(l.amount), freq: l.freq }))
    .filter((l) => l.amt !== null && l.amt > 0)
    .map((l) => ({ label: l.label, monthly: toMonthly(l.amt as number, l.freq) }));
  const spendingLines = inp.spending
    .map((l) => ({ label: l.label.trim() || "Spending", amt: parseMoney(l.amount), freq: l.freq }))
    .filter((l) => l.amt !== null && l.amt > 0)
    .map((l) => ({ label: l.label, monthly: toMonthly(l.amt as number, l.freq) }));
  if (!incomeLines.length) return null;
  const income = incomeLines.reduce((s, l) => s + l.monthly, 0);
  const spending = spendingLines.reduce((s, l) => s + l.monthly, 0);
  const available = income - spending;

  const debts = inp.debts
    .map((d) => ({ d, info: kindInfo(d.kind), owed: parseMoney(d.owed), asked: parseMoney(d.asked) }))
    .filter((x): x is { d: BuDebt; info: KindInfo; owed: number; asked: number | null } => x.info !== null && x.owed !== null && x.owed > 0);

  const pri = debts
    .filter((x) => x.info.priority)
    .sort((a, b) => a.info.rank - b.info.rank);
  const oth = debts.filter((x) => !x.info.priority).sort((a, b) => b.owed - a.owed);

  // Priority: the ask, or a year's pace if none given (never more than owed).
  const priAsk = pri.map((x) => {
    const assumed = x.asked === null || x.asked <= 0;
    const ask = Math.min(x.owed, assumed ? Math.ceil((x.owed / 12) * 100) / 100 : (x.asked as number));
    return { ask, assumed };
  });
  const priorityNeed = priAsk.reduce((s, a) => s + a.ask, 0);
  const priPot = Math.max(0, Math.min(available, priorityNeed));
  const priOffers =
    available + EPS >= priorityNeed ? priAsk.map((a) => a.ask) : shareOut(priPot, priAsk.map((a) => a.ask));
  const priority: BuAlloc[] = pri.map((x, i) => ({
    id: x.d.id,
    name: debtName(x.d, x.info),
    kind: x.info.id,
    priority: true,
    owed: x.owed,
    asked: priAsk[i].assumed ? null : priAsk[i].ask,
    assumed: priAsk[i].assumed,
    offer: priOffers[i],
    share: null,
    months: priOffers[i] > EPS ? Math.ceil(x.owed / priOffers[i] - 1e-9) : null,
  }));
  const priorityTotal = priority.reduce((s, a) => s + a.offer, 0);
  const remaining = Math.max(0, available - priorityTotal);

  const othersAskedList = oth.map((x) => (x.asked !== null && x.asked > 0 ? x.asked : null));
  const othersAsked = othersAskedList.every((a) => a !== null) && oth.length ? othersAskedList.reduce((s, a) => s + (a as number), 0) : null;
  const othOwed = oth.reduce((s, x) => s + x.owed, 0);

  let status: BuStatus;
  if (!debts.length) status = available < -EPS ? "deficit" : "budget";
  else if (available <= EPS) status = "deficit";
  else if (available + EPS < priorityNeed) status = "priorityShort";
  else if (!oth.length) status = "covered";
  else if (othersAsked !== null && remaining + EPS >= othersAsked) status = "covered";
  else if (remaining < 1 - EPS) status = "hold";
  else if (remaining < oth.length - EPS) status = "token";
  else status = "prorata";

  let othOffers: number[];
  if (status === "covered") othOffers = othersAskedList.map((a) => a ?? 0);
  else if (status === "prorata") othOffers = shareOut(remaining, oth.map((x) => x.owed), 1).map((o, i) => Math.min(o, oth[i].owed));
  else if (status === "token") othOffers = oth.map(() => 1);
  else othOffers = oth.map(() => 0);

  const others: BuAlloc[] = oth.map((x, i) => ({
    id: x.d.id,
    name: debtName(x.d, x.info),
    kind: x.info.id,
    priority: false,
    owed: x.owed,
    asked: othersAskedList[i],
    assumed: false,
    offer: othOffers[i],
    share: othOwed > 0 ? x.owed / othOwed : null,
    months: othOffers[i] > EPS ? Math.ceil(x.owed / othOffers[i] - 1e-9) : null,
  }));
  const othersTotal = others.reduce((s, a) => s + a.offer, 0);
  const longestList = others.map((a) => a.months).filter((m): m is number => m !== null);
  const longest = longestList.length ? Math.max(...longestList) : null;

  const clearing = priority.filter((a) => a.months !== null && a.offer > EPS).sort((a, b) => (a.months as number) - (b.months as number));
  const freed =
    clearing.length && others.length && status !== "covered"
      ? { name: clearing[0].name, kind: clearing[0].kind, months: clearing[0].months as number, amount: clearing[0].offer }
      : null;

  const totalOwed = debts.reduce((s, x) => s + x.owed, 0);
  const dro = inp.region === "ew" && debts.length > 0 && available <= DRO_SURPLUS && totalOwed <= DRO_DEBT && status !== "covered";

  const checks: string[] = [];
  const has = (id: string) => {
    const l = inp.spending.find((x) => x.id === id);
    if (!l) return true; // removed on purpose
    const a = parseMoney(l.amount);
    return a !== null && a > 0;
  };
  if (!has("food"))
    checks.push("Food is blank. Every statement has an amount there, and one without it looks unreal to a creditor.");
  if (!has("housing"))
    checks.push("Rent or mortgage is blank. If you live with family and pay something towards the house, put that in.");
  if (!has("energy")) checks.push("Gas and electricity are blank. Put in what you use, not what you owe.");
  if (!has("yearly"))
    checks.push("Once-a-year costs are blank. Christmas, school uniform, the TV licence and car MOT break budgets that leave them out.");
  if (pri.some((x) => x.info.id === "counciltax") && !has("ctax"))
    checks.push("You owe council tax but the regular instalment is blank. Put this year's instalment in spending, and only what's behind under debts.");
  if (pri.some((x) => x.info.id === "rent") && !has("housing"))
    checks.push("You owe rent but the regular rent is blank. The ongoing rent goes in spending; only the arrears go under debts.");

  return {
    status,
    income,
    spending,
    available,
    incomeLines,
    spendingLines,
    priority,
    others,
    priorityTotal,
    priorityNeed,
    remaining,
    othersTotal,
    othersAsked,
    totalOwed,
    longest,
    freed,
    dro,
    checks,
  };
}

function advice(region: BuRegion): string {
  return region === "scot"
    ? "Advice Direct Scotland, StepChange or Citizens Advice Scotland"
    : region === "ni"
      ? "Advice NI, StepChange or Citizens Advice"
      : "National Debtline, StepChange or Citizens Advice";
}

export function buHeadline(read: BuRead): string {
  const n = read.others.length;
  switch (read.status) {
    case "budget":
      return read.available > EPS
        ? `You have ${whole(read.available)} a month after essentials.`
        : "Your income and essentials just about meet.";
    case "deficit":
      return read.available < -EPS
        ? `Your essentials cost ${whole(-read.available)} a month more than comes in. Don't offer anyone money you don't have: get free advice this week.`
        : "Nothing is left after essentials. Don't offer anyone money you don't have: get free advice this week.";
    case "priorityShort":
      if (read.priority.length === 1)
        return `${capFirst(addressee(read.priority[0]))} asks ${whole(read.priorityNeed)} a month and you have ${whole(read.available)}. Offer all of it, say why, and ask the others to wait.`;
      return `Your priority creditors ask ${whole(read.priorityNeed)} a month and you have ${whole(read.available)}. Offer it all to them, shared fairly, and ask the others to wait.`;
    case "hold":
      return `Priority bills take everything that's left. Ask your other ${plural(n, "creditor")} to hold collection for ${REVIEW_MONTHS} months.`;
    case "token":
      return `After priority bills, ${money(read.remaining)} is left. Offer each of your other ${plural(n, "creditor")} a token £1 a month.`;
    case "prorata":
      return read.priority.length
        ? `Priority bills first: ${money(read.priorityTotal)} a month. Then share the ${money(read.remaining)} left between your other ${plural(n, "creditor")}, by what each is owed.`
        : `Share ${money(read.remaining)} a month between your ${plural(n, "creditor")}, by what each is owed.`;
    case "covered": {
      const spare = read.remaining - read.othersTotal;
      return spare > 1
        ? `You can pay everyone what they ask, with ${whole(spare)} a month to spare.`
        : "You can pay everyone what they ask, just.";
    }
  }
}

export function buBody(inp: BuInputs, read: BuRead): string {
  const parts: string[] = [];
  const priNames = read.priority.map((a) => kindInfo(a.kind)?.short ?? a.name.toLowerCase());
  switch (read.status) {
    case "budget":
      parts.push(
        "Add what you owe below and the tool will put the debts in order, split what's left fairly, and write the letters. Or copy the statement as it is: it's the sheet creditors and advisers ask for.",
      );
      break;
    case "deficit":
      parts.push(
        `Offers you can't keep make things worse: a broken plan is how a creditor ends up in court. A free adviser (${advice(inp.region)}) will check you're getting every benefit and discount you're due, look at the spending with you, and contact the people you owe.`,
      );
      if (inp.region === "ew")
        parts.push("They can also apply for Breathing Space, which pauses most interest, charges and collection for 60 days while you sort it out.");
      if (read.priority.length)
        parts.push(`Meanwhile, keep in touch with the ones that can do the most harm (${listJoin(priNames)}): a letter saying you're getting advice is better than silence.`);
      break;
    case "priorityShort":
      parts.push(
        read.priority.length > 1
          ? "Each priority creditor gets the same share of what it asks, so every one sees a payment and none can say it was passed over. Tell them it's less than they asked and why: the statement shows it's everything that's left."
          : "Tell them it's less than they asked and why: the statement shows it's everything that's left.",
      );
      if (read.others.length)
        parts.push(`Your other creditors get nothing for now. Write to them too, the same day, asking them to hold collection and freeze interest for ${REVIEW_MONTHS} months while you get advice.`);
      parts.push(`This is the point to call ${advice(inp.region)}: the gap won't close by trying harder.`);
      break;
    case "hold":
    case "token":
    case "prorata": {
      if (read.priority.length)
        parts.push(
          `Priority debts come first because of what can follow. ${read.priority
            .slice(0, 3)
            .map((a) => {
              const t = `${kindInfo(a.kind)?.label ?? a.name} ${consequence(a.kind, inp.region)}.`;
              return t.charAt(0).toUpperCase() + t.slice(1);
            })
            .join(" ")}`,
        );
      if (read.status === "prorata")
        parts.push(
          "Every other creditor gets the same share of what it's owed. That's the split advisers use and lenders recognise, and it means none can say you're favouring another. The one that phones most doesn't get more.",
        );
      else if (read.status === "token")
        parts.push("A token payment won't clear anything, but it shows you're dealing with it and is what lenders expect when there's almost nothing left. Ask them to freeze interest and review in three months.");
      else parts.push("With nothing left, ask them to hold collection and freeze interest while you get advice. Write rather than ignore: silence is what turns into court letters.");
      if (read.freed)
        parts.push(
          `When ${clears(read.freed)} in ${monthsText(read.freed.months)}, ${money(read.freed.amount)} a month frees up: send the others a new statement then.`,
        );
      break;
    }
    case "covered": {
      const spare = read.remaining - read.othersTotal;
      parts.push(
        read.others.length
          ? "Nobody needs a reduced offer. Keep paying what's due, priority bills first if anything slips."
          : "Pay the priority arrears at these rates and keep the regular bills going.",
      );
      if (spare > 1 && read.others.length > 1)
        parts.push(`Put the ${whole(spare)} spare on one debt, the one with the highest rate, rather than a bit on each: that's where it saves most.`);
      break;
    }
  }
  if (read.longest !== null && read.longest > LONG_MONTHS && read.status === "prorata")
    parts.push(
      `At this pace the longest takes ${monthsText(read.longest)}. Plans that long rarely survive; an adviser will look at whether a formal solution would end it sooner.`,
    );
  if (read.dro)
    parts.push(
      `You might qualify for a Debt Relief Order: ${whole(Math.max(0, read.available))} left a month (the limit is ${money(DRO_SURPLUS)}) and ${whole(read.totalOwed)} owed (the limit is ${money(DRO_DEBT)}). It writes most debts off after a year, with no fee. There are limits on savings, a car and what you own, and some debts (fines, child maintenance) aren't covered, so an adviser checks and applies.`,
    );
  return parts.join(" ");
}

export type BuAction = { id: string; title: string; detail: string };

export function buActions(inp: BuInputs, read: BuRead, today = todayISO()): BuAction[] {
  const out: BuAction[] = [];
  const urgent =
    read.status === "deficit" ||
    read.status === "priorityShort" ||
    read.status === "hold" ||
    read.status === "token" ||
    read.dro ||
    (read.status === "prorata" && (read.longest ?? 0) > LONG_MONTHS);
  if (urgent)
    out.push({
      id: "advice",
      title: "Talk to a free debt adviser this week",
      detail: `${advice(inp.region)}. Free, confidential, and they'll deal with the creditors for you.${inp.region === "ew" ? " Ask about Breathing Space." : ""} Avoid firms that advertise debt write-offs: the free services do the same without a fee.`,
    });
  out.push({
    id: "income",
    title: "Check the income side first",
    detail: "A free benefits calculator (Turn2us or entitledto) takes ten minutes, and a council tax reduction or a social tariff for broadband can change the numbers more than any cut.",
  });
  if (read.status === "budget") return out;
  if (read.priority.length && read.status !== "deficit" && (read.status !== "covered" || read.priority.some((a) => a.assumed)))
    out.push({
      id: "priority",
      title: "Write to the priority creditors first",
      detail: `${capFirst(listJoin(read.priority.map((a) => addressee(a))))}. The statement goes with every letter.`,
    });
  if (read.others.length && read.status !== "covered" && read.status !== "deficit")
    out.push({
      id: "others",
      title: "Write to everyone else the same day",
      detail: "Same statement, same rule. Ask each to freeze interest and charges and to write rather than phone.",
    });
  if (read.status !== "covered" && read.status !== "deficit")
    out.push({
      id: "control",
      title: "Pay by standing order you set up",
      detail: "Not a card payment they can take whenever they like. Cancel any continuous payment authority on a card, by telling the lender or your bank, so the money for rent and food stays put.",
    });
  out.push({
    id: "review",
    title: `Look again on ${actDate(addMonthsISO(today, REVIEW_MONTHS))}`,
    detail: "Creditors usually review a reduced plan every few months. A fresh statement, before they ask, keeps the plan yours.",
  });
  return out;
}

/** Fixed-width statement, for attaching to letters. */
export function buStatement(inp: BuInputs, read: BuRead, today = todayISO()): string {
  const W = 60;
  const row = (label: string, amount: string) => {
    const l = label.length > W - amount.length - 2 ? `${label.slice(0, W - amount.length - 3)}…` : label;
    return `  ${l.padEnd(W - amount.length)}${amount}`;
  };
  const out: string[] = [
    "INCOME AND SPENDING STATEMENT",
    `Date: ${letterDate(today)}`,
    "Name: [your name]    Address: [your address]",
    "All figures are a month. Weekly amounts ×52÷12, fortnightly ×26÷12,",
    "four-weekly ×13÷12, yearly ÷12.",
    "",
    "INCOME",
  ];
  for (const l of read.incomeLines) out.push(row(l.label, money2(l.monthly)));
  out.push(row("Total income", money2(read.income)), "", "ESSENTIAL SPENDING");
  for (const l of read.spendingLines) out.push(row(l.label, money2(l.monthly)));
  out.push(row("Total essential spending", money2(read.spending)), "");
  out.push(row("Left after essential spending", money2(read.available)));
  if (read.priority.length) {
    out.push("", "PRIORITY DEBTS (arrears owed; offer a month)");
    for (const a of read.priority) out.push(row(`${allocLabel(a)}, ${whole(a.owed)}`, money2(a.offer)));
    out.push(row("Total to priority debts", money2(read.priorityTotal)));
  }
  if (read.others.length) {
    out.push("", row("Left for other creditors", money2(read.remaining)), "", "OTHER CREDITORS (owed, share; offer a month)");
    for (const a of read.others) {
      const pct = a.share !== null ? ` ${Math.round(a.share * 1000) / 10}%` : "";
      out.push(row(`${allocLabel(a)}, ${whole(a.owed)}${pct ? `,${pct}` : ""}`, money2(a.offer)));
    }
    out.push(row("Total to other creditors", money2(read.othersTotal)));
    if (read.status === "prorata")
      out.push("", "What's left is shared between all creditors in proportion to the", "balance owed to each. No creditor is paid in full while another's", "payment is reduced.");
    if (read.status === "hold" || read.status === "priorityShort")
      out.push("", "Nothing is left for these creditors at present. I am asking each", `to hold collection and freeze interest for ${REVIEW_MONTHS} months.`);
  }
  if (inp.what.trim()) out.push("", `Notes: ${inp.what.trim()}`);
  return out.join("\n");
}

export type BuLetter = { id: string; title: string; note: string; text: string };

function addressee(a: { name: string; kind: Exclude<BuKind, ""> }): string {
  const info = kindInfo(a.kind);
  return info && a.name === info.who ? info.who.charAt(0).toLowerCase() + info.who.slice(1) : a.name;
}

function opening(name: string, today: string): string[] {
  return [
    "[Your name]",
    "[Your address]",
    letterDate(today),
    "",
    `To: ${name}`,
    "Account or reference: [number]",
    "",
    "Dear Sir or Madam,",
    "",
  ];
}

function priorityLetter(inp: BuInputs, read: BuRead, a: BuAlloc, today: string): BuLetter {
  const start = addDaysISO(today, 7);
  const lines = opening(a.name, today);
  const regular =
    a.kind === "rent"
      ? "I am paying the rent as it falls due"
      : a.kind === "mortgage"
        ? "I am paying the monthly mortgage payment as it falls due"
        : a.kind === "counciltax"
          ? "I will pay this year's instalments as they fall due"
          : a.kind === "energy"
            ? "I will keep paying for the energy I use"
            : "";
  lines.push(
    `I am writing about the arrears of ${money(a.owed)} on this account. I want to clear them${regular ? `, and ${regular}` : ""}.`,
    "",
  );
  if (a.offer > EPS) {
    lines.push(
      `I can pay ${money(a.offer)} a month towards the arrears, starting ${letterDate(start)}.${a.months !== null ? ` That clears them in ${monthsText(a.months)}.` : ""} My income and spending are in the statement attached, which shows this is what I can afford after essential costs.`,
    );
    if (a.asked !== null && a.offer + EPS < a.asked)
      lines.push(
        "",
        `I know this is less than the ${money(a.asked)} a month you asked for. Paying more would leave me unable to pay for essentials or my other priority bills.`,
      );
  } else {
    lines.push(
      "I can't pay anything towards the arrears at the moment: my income and spending are in the statement attached. I am getting free debt advice and will write again with an offer.",
    );
  }
  lines.push("");
  if (a.kind === "counciltax")
    lines.push(
      "If the rest of the year's bill has become due because of missed instalments, please put me back on instalments and add the arrears to this plan rather than passing the account to enforcement agents. Please also check whether I qualify for council tax reduction.",
      "",
    );
  if (a.kind === "energy")
    lines.push(
      "Your licence requires you to take my ability to pay into account when setting a repayment plan. Please do not fit a prepayment meter, and tell me about any hardship fund or other support you offer.",
      "",
    );
  if (a.kind === "rent" || a.kind === "mortgage")
    lines.push("I would like to agree this without going to court. Please confirm the plan in writing.", "");
  if (a.kind === "fine")
    lines.push("I am asking for the rate of payment to be set at this amount, given my circumstances.", "");
  if (a.kind === "hmrc") lines.push("I would like to agree this as a Time to Pay arrangement.", "");
  if (a.kind === "hp")
    lines.push("I need the car for [work / school runs / hospital appointments] and want to keep it. Please confirm you will accept this arrangement.", "");
  lines.push(
    "Please confirm in writing that you accept this, and hold any further action while you consider it.",
    "",
    "Yours faithfully,",
    "",
    "[Your name]",
    "",
    "Enclosed: income and spending statement",
  );
  return {
    id: a.id,
    title: `To ${addressee(a)}`,
    note: `Priority: it ${consequence(a.kind, inp.region)}.${a.assumed ? " You didn't give their ask, so this offers a year's pace; change it if you can't keep it." : ""}`,
    text: lines.join("\n"),
  };
}

function otherLetter(inp: BuInputs, read: BuRead, a: BuAlloc, today: string): BuLetter | null {
  if (a.kind === "family")
    return null;
  const info = kindInfo(a.kind);
  const lines = opening(a.name, today);
  const review = letterDate(addMonthsISO(today, REVIEW_MONTHS));
  lines.push("I am writing about the account above. I am in financial difficulty and can't keep up the contractual payments.", "");
  if (read.status === "prorata" || read.status === "token") {
    if (read.status === "prorata")
      lines.push(
        `My income and spending are in the statement attached. After essential spending${read.priority.length ? " and my priority bills" : ""}, I have ${money(read.remaining)} a month for the people I owe. I am sharing it between all of them in proportion to what each is owed. Your share is ${money(a.offer)} a month, on a balance of ${money(a.owed)}.`,
      );
    else
      lines.push(
        `My income and spending are in the statement attached. After essential spending${read.priority.length ? " and my priority bills" : ""}, almost nothing is left. I can offer a token payment of ${money(a.offer)} a month while my situation improves.`,
      );
  } else {
    lines.push(
      `My income and spending are in the statement attached. After essential spending${read.priority.length ? " and my priority bills" : ""}, nothing is left for the people I owe. I am getting free debt advice. Please hold collection for ${REVIEW_MONTHS} months; I will write again by ${review}.`,
    );
  }
  lines.push("", "Please:");
  if (read.status === "prorata" || read.status === "token") lines.push("- accept this offer and confirm it in writing;");
  if (info?.fca)
    lines.push("- freeze interest and charges while I pay this, as the FCA expects lenders to do for customers in financial difficulty;");
  else lines.push("- add no further interest or charges while I pay this;");
  lines.push("- contact me in writing rather than by phone.");
  if (a.kind === "overpayment")
    lines.push("", "If this is being taken from my benefits, please reduce the deduction to the amount above.");
  if (read.status !== "hold") lines.push("", `I will review my budget by ${review} and tell you if things change.`);
  lines.push("", "Yours faithfully,", "", "[Your name]", "", "Enclosed: income and spending statement");
  return {
    id: a.id,
    title: `To ${addressee(a)}`,
    note:
      read.status === "prorata"
        ? `${Math.round((a.share ?? 0) * 1000) / 10}% of what you owe others, so ${Math.round((a.share ?? 0) * 1000) / 10}% of what's left.${a.months !== null ? ` Clears in ${monthsText(a.months)} if interest is frozen.` : ""}`
        : read.status === "token"
          ? "A token payment: it shows you're dealing with it."
          : "A request to hold: nothing is left for now.",
    text: lines.join("\n"),
  };
}

export function buLetters(inp: BuInputs, read: BuRead, today = todayISO()): BuLetter[] {
  if (read.status === "budget" || read.status === "deficit") return [];
  const out: BuLetter[] = [];
  if (read.status === "covered") {
    // Everyone gets what they ask; only a priority debt with no ask yet needs an offer.
    for (const a of read.priority) if (a.assumed) out.push(priorityLetter(inp, read, a, today));
    return out;
  }
  for (const a of read.priority) out.push(priorityLetter(inp, read, a, today));
  for (const a of read.others) {
    const l = otherLetter(inp, read, a, today);
    if (l) out.push(l);
  }
  return out;
}

export function buReminders(inp: BuInputs, read: BuRead, today = todayISO()): { on: string; title: string; body: string }[] {
  const out = [
    {
      on: addMonthsISO(today, REVIEW_MONTHS),
      title: "Review the budget and send a fresh statement",
      body: "Income or spending changed? Send each creditor an updated statement before they ask.",
    },
  ];
  if (read.freed && read.freed.months > 0 && read.freed.months <= 36)
    out.push({
      on: addMonthsISO(today, read.freed.months),
      title: `Arrears to ${addressee(read.freed)} should be clear`,
      body: `${money(read.freed.amount)} a month frees up. Share it between the others with a new statement.`,
    });
  return out.sort((a, b) => (a.on < b.on ? -1 : 1));
}

export function buRule(read: BuRead): string {
  if (read.status === "budget") return "Write it down before anyone asks: the first statement on the table is usually the one used.";
  if (read.status === "covered") return "Pay by consequence first, then the spare on one debt at a time.";
  return "Pay by consequence, not by who's loudest. Then the same share to everyone else.";
}

export function buSummary(inp: BuInputs, read: BuRead, today = todayISO()): string {
  const lines = ["Can't pay everyone — the plan", "", buHeadline(read), "", buBody(inp, read)];
  const acts = buActions(inp, read, today);
  if (acts.length) {
    lines.push("", "Next:");
    for (const a of acts) lines.push(`- ${a.title}: ${a.detail}`);
  }
  lines.push("", buStatement(inp, read, today));
  for (const l of buLetters(inp, read, today)) lines.push("", `${l.title}:`, "", l.text);
  lines.push("", buRule(read), "", "From Better Every Day — /budget. Not legal or debt advice.");
  return lines.join("\n");
}

// ---------- storage ----------

const REGIONS: BuRegion[] = ["ew", "scot", "ni"];
const FREQS: BuFreq[] = FREQ_OPTIONS.map((f) => f.id);
const KIND_IDS: BuKind[] = KINDS.map((k) => k.id);

function str(v: unknown, max = 120): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}
function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}

function parseLines(v: unknown, preset: BuLine[]): BuLine[] {
  if (!Array.isArray(v)) return preset.map((l) => ({ ...l }));
  return v
    .slice(0, 30)
    .filter((x): x is Record<string, unknown> => !!x && typeof x === "object")
    .map((x, i) => ({
      id: str(x.id, 40) || `l${i}`,
      label: str(x.label, 80),
      amount: str(x.amount, 40),
      freq: oneOf(x.freq, FREQS) || "month",
    }));
}

export function blankDebt(id: string): BuDebt {
  return { id, name: "", kind: "", owed: "", asked: "" };
}

export const BLANK_BU: BuInputs = {
  what: "",
  region: "",
  income: INCOME_PRESET.map((l) => ({ ...l })),
  spending: SPENDING_PRESET.map((l) => ({ ...l })),
  debts: [blankDebt("d1")],
};

export function parseBuInputs(raw: unknown): BuInputs {
  if (!raw || typeof raw !== "object") return BLANK_BU;
  const v = raw as Record<string, unknown>;
  const debts = Array.isArray(v.debts)
    ? v.debts
        .slice(0, 20)
        .filter((x): x is Record<string, unknown> => !!x && typeof x === "object")
        .map((x, i) => ({
          id: str(x.id, 40) || `d${i}`,
          name: str(x.name, 80),
          kind: oneOf(x.kind, KIND_IDS),
          owed: str(x.owed, 40),
          asked: str(x.asked, 40),
        }))
    : BLANK_BU.debts;
  return {
    what: str(v.what),
    region: oneOf(v.region, REGIONS),
    income: parseLines(v.income, INCOME_PRESET),
    spending: parseLines(v.spending, SPENDING_PRESET),
    debts: debts.length ? debts : [blankDebt("d1")],
  };
}

function withAmounts(preset: BuLine[], amounts: Record<string, [string, BuFreq?]>): BuLine[] {
  return preset.map((l) => (amounts[l.id] ? { ...l, amount: amounts[l.id][0], freq: amounts[l.id][1] ?? l.freq } : { ...l }));
}

/**
 * The worked example: Sam, a single parent in England with one child at
 * primary school. Works part-time, gets Universal Credit and Child Benefit.
 * Missed two council tax instalments in the autumn, so the council wants the
 * arrears back fast; behind on electricity; four other debts whose minimums
 * add up to £222 a month. About £166 is left after essentials.
 */
export const BU_EXAMPLE: BuInputs = {
  what: "",
  region: "ew",
  income: withAmounts(INCOME_PRESET, {
    pay: ["£1,150"],
    uc: ["£420"],
    cb: ["£107", "4week"],
  }),
  spending: withAmounts(SPENDING_PRESET, {
    housing: ["£650"],
    ctax: ["£110"],
    energy: ["£120"],
    water: ["£38"],
    phone: ["£45"],
    food: ["£80", "week"],
    travel: ["£60"],
    children: ["£80"],
    care: ["£0"],
    insurance: ["£15"],
    clothes: ["£25"],
    yearly: ["£360", "year"],
  }),
  debts: [
    { id: "e1", name: "", kind: "counciltax", owed: "£480", asked: "£96" },
    { id: "e2", name: "", kind: "energy", owed: "£300", asked: "£40" },
    { id: "e3", name: "", kind: "card", owed: "£2,400", asked: "£72" },
    { id: "e4", name: "", kind: "loan", owed: "£1,800", asked: "£95" },
    { id: "e5", name: "", kind: "overdraft", owed: "£600", asked: "£20" },
    { id: "e6", name: "", kind: "catalogue", owed: "£350", asked: "£35" },
  ],
};
