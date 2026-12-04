/**
 * The read behind "Behind on the Mortgage: What Can the Lender Do, and What
 * Do You Offer?" (/mortgage).
 *
 * About 76,000 homeowner mortgages in the UK were 2.5% or more of the balance
 * behind in Q3 2026 (UK Finance), and many more households are a month or two
 * from it as fixed rates taken out at 1–2% reset at 4–5%. The site had tools
 * for rent, energy and council tax arrears, and a tool for a fixed rate ending,
 * but nothing for a homeowner who can't make the payment.
 *
 * The insight that shaped it: **the lender's letter and the law start from
 * different clocks.** Arrears letters usually ask for the arrears to be
 * cleared within 6, 12 or 24 months. But in England and Wales, when a lender
 * asks a court for possession, the court can adjourn or suspend if the
 * borrower is likely to pay within "a reasonable period" (Administration of
 * Justice Act 1970, s.36), and the Court of Appeal held in Cheltenham &
 * Gloucester BS v Norgan [1996] 1 WLR 343 that the starting point for that
 * period is the whole remaining term of the mortgage. £3,000 of arrears over
 * 20 years is £12.50 a month. A plan the lender would refuse on the phone can
 * be the one a judge would order, and lenders know it. So the read computes
 * the term-spread figure and puts it next to the 12-month demand.
 *
 * The figures (gov.uk, Shelter, legislation.gov.uk and justice.gov.uk were
 * DNS-blocked from the sandbox; these are from search summaries where several
 * agreed, see docs/2026-12-04-session-notes.md):
 *
 *   - FCA MCOB 13 (strengthened by PS24/2, in force from late 2024): applies
 *     to borrowers in arrears *or who may have payment difficulties*. Firms
 *     must consider a non-exhaustive list of forbearance options suited to the
 *     customer (MCOB 13.3.4AR), be able to justify the option offered, publish
 *     a list of options on their website, tell customers about government
 *     schemes, and treat repossession as a last resort. Forbearance variations
 *     don't need the usual affordability assessment (MCOB 11.6.3R(3)(c)).
 *   - Mortgage Charter (2023, reaffirmed 26 March 2026; most big lenders):
 *     customers up to date can switch to interest-only for six months, or
 *     extend the term with the option to revert within six months, without a
 *     new affordability check; no repossession without consent within 12
 *     months of the first missed payment, barring exceptional circumstances.
 *     Not for buy-to-let.
 *   - Pre-Action Protocol for Possession Claims based on Mortgage Arrears
 *     (England and Wales): first-charge and second-charge residential
 *     mortgages, not buy-to-let. The lender should consider postponing if the
 *     borrower has claimed Support for Mortgage Interest, is selling, or has a
 *     complaint with the Financial Ombudsman; it must write 5 business days
 *     before issuing; it proves compliance on form N123. Non-compliance can
 *     get a hearing adjourned.
 *   - Scotland: statutory pre-action requirements (Home Owner and Debtor
 *     Protection (Scotland) Act 2010); the sheriff must be satisfied they were
 *     met and that possession is reasonable. Mortgage to Rent via the Home
 *     Owners' Support Fund, through a money adviser.
 *   - Northern Ireland: Pre-Action Protocol for Possession Proceedings (2021).
 *   - Support for Mortgage Interest: a loan, secured on the home, paid to the
 *     lender. On Universal Credit after three assessment periods (since April
 *     2023; earnings no longer bar it), interest on up to £200,000; on Pension
 *     Credit, no wait, up to £100,000. Calculated at a standard rate of 3.66%
 *     (2026), whatever your actual rate. The loan accrues compound interest at
 *     a gilt-linked rate (about 4.5% in 2026; sources differ) and is repaid on
 *     sale or death (not if the home passes to a surviving partner).
 *   - Free legal advice at a possession hearing in England and Wales, whatever
 *     your income: the Housing Loss Prevention Advice Service (since August
 *     2023). From memory, not verified: the N11M defence form within 14 days;
 *     N244 to suspend a warrant. **Verify.**
 *
 * Pure data and functions, no React.
 */

import { formatMoney, parseMoney } from "./worth";
import { addMonthsISO, addDaysISO, isISODate, letterDate, todayISO } from "./refund";

export { isISODate, letterDate, todayISO };

export type Nation = "" | "ew" | "scotland" | "ni";
export type Kind = "" | "home" | "secured" | "btl";
export type Stage = "" | "worried" | "behind" | "letter" | "court" | "order";
export type RepType = "" | "repayment" | "interest";
export type Benefit = "" | "uc" | "pc" | "none";

export type MortgageInputs = {
  nation: Nation;
  kind: Kind;
  stage: Stage;
  /** The contractual monthly payment now. */
  monthly: string;
  /** Total arrears (0 if not behind yet). */
  arrears: string;
  /** Balance outstanding. */
  balance: string;
  /** Interest rate now, % a year. */
  rate: string;
  /** Years left on the term. */
  years: string;
  repType: RepType;
  /** What you can realistically pay towards the mortgage each month. */
  afford: string;
  /** Your age (the elder of you), for how far a term can stretch. Optional. */
  age: string;
  /** What the home would sell for. Optional. */
  value: string;
  benefit: Benefit;
  /** When the Universal Credit claim started (ISO). Optional. */
  ucStart: string;
  /** The first missed payment (ISO). Optional. */
  firstMissed: string;
  /** Hearing or eviction date (ISO). Optional. */
  hearing: string;
  /** The lender's name, for the letters. Optional. */
  lender: string;
};

export const BLANK_MORTGAGE: MortgageInputs = {
  nation: "",
  kind: "",
  stage: "",
  monthly: "",
  arrears: "",
  balance: "",
  rate: "",
  years: "",
  repType: "",
  afford: "",
  age: "",
  value: "",
  benefit: "",
  ucStart: "",
  firstMissed: "",
  hearing: "",
  lender: "",
};

/** Support for Mortgage Interest: the standard rate it pays at (2026). */
export const SMI_RATE = 3.66;
export const SMI_CAP_UC = 200000;
export const SMI_CAP_PC = 100000;
/** Assessment periods on UC before SMI can start. */
export const SMI_WAIT_MONTHS = 3;
/** Most lenders won't run a term past about this age. */
export const AGE_LIMIT = 75;
/** Charter: months from the first missed payment before repossession without consent. */
export const CHARTER_MONTHS = 12;

export function money(n: number): string {
  return formatMoney(Math.round(n), "£");
}

/** Pounds and pence, for the small term-spread figures. */
export function money2(n: number): string {
  if (n >= 100) return money(n);
  return `£${n.toFixed(2)}`;
}

function amt(raw: string): number {
  return Math.max(0, parseMoney(raw) ?? 0);
}

function given(raw: string): boolean {
  return raw.trim() !== "" && parseMoney(raw) !== null;
}

function pct(raw: string): number | null {
  const s = raw.trim().replace(/%$/, "").trim();
  if (!s) return null;
  const n = Number(s.replace(",", "."));
  return Number.isFinite(n) && n >= 0 && n < 30 ? n : null;
}

/** The monthly repayment that clears `p` over `months` at `ratePct` a year. */
export function annuity(p: number, ratePct: number, months: number): number {
  if (months <= 0) return p;
  const r = ratePct / 100 / 12;
  if (r === 0) return p / months;
  return (p * r) / (1 - Math.pow(1 + r, -months));
}

export type Option = {
  id: "plan" | "spread" | "capitalise" | "extend" | "interest" | "smi" | "reduced";
  label: string;
  /** What you'd pay a month under it. */
  payment: number;
  fits: boolean;
  /** One line: what it is. */
  what: string;
  /** One line: the catch. */
  cost: string;
  /** How the letter asks for it: "I'd like you to consider …". */
  ask: string;
};

export type Step = { title: string; body: string };

export type Verdict = "clear" | "spread" | "capitalise" | "lower" | "gap" | "worried";

export type MortgageRead = {
  nation: Exclude<Nation, "">;
  kind: Exclude<Kind, "">;
  stage: Exclude<Stage, "">;
  monthly: number;
  arrears: number;
  balance: number;
  rate: number;
  years: number;
  months: number;
  interestOnly: boolean;
  afford: number;
  /** Interest alone, a month. */
  interest: number;
  /** Arrears as months of payments. */
  arrearsMonths: number;
  /** Arrears spread over the remaining term, a month. */
  spread: number;
  /** Arrears cleared over 12 months, a month (the typical letter). */
  plan12: number;
  /** How many months the affordable surplus would take to clear the arrears. */
  clearMonths: number | null;
  /** Capitalising the arrears: the new payment. */
  capitalised: number;
  options: Option[];
  best: Option | null;
  verdict: Verdict;
  /** Shortfall against the cheapest option, a month (gap verdict). */
  gap: number;
  smi: { monthly: number; cap: number; from: string | null; waiting: boolean } | null;
  equity: number | null;
  charterDate: string | null;
  hearing: string | null;
  lender: string;
  benefit: Benefit;
  today: string;
};

export function mortgageReady(inp: MortgageInputs): boolean {
  return (
    inp.nation !== "" &&
    inp.kind !== "" &&
    inp.stage !== "" &&
    given(inp.monthly) &&
    given(inp.balance) &&
    pct(inp.rate) !== null &&
    given(inp.years) &&
    given(inp.afford) &&
    (inp.stage === "worried" || given(inp.arrears))
  );
}

export function readMortgage(inp: MortgageInputs, today = todayISO()): MortgageRead | null {
  if (!mortgageReady(inp) || inp.nation === "" || inp.kind === "" || inp.stage === "") return null;
  const monthly = amt(inp.monthly);
  const balance = amt(inp.balance);
  const rate = pct(inp.rate) ?? 0;
  const years = Math.min(40, Math.max(0.5, amt(inp.years)));
  const months = Math.round(years * 12);
  const arrears = inp.stage === "worried" ? 0 : amt(inp.arrears);
  const afford = amt(inp.afford);
  if (monthly <= 0 || balance <= 0) return null;
  const interestOnly = inp.repType === "interest";
  const interest = (balance * rate) / 100 / 12;

  const spread = arrears / months;
  const plan12 = arrears / 12;
  const surplus = afford - monthly;
  const clearMonths = arrears > 0 && surplus > 0 ? Math.ceil(arrears / surplus) : null;

  // The term-based figures are taken as differences from the annuity at the
  // current term, so they sit on the person's real payment even if the
  // contract's figure differs a little from a textbook annuity.
  const base = interestOnly ? interest : annuity(balance, rate, months);
  const capitalised = interestOnly
    ? monthly + ((arrears * rate) / 100 / 12)
    : monthly + (annuity(balance + arrears, rate, months) - base);

  const age = given(inp.age) ? amt(inp.age) : null;
  const maxExtendYears = age !== null ? Math.max(0, Math.min(10, Math.floor(AGE_LIMIT - age - years))) : 10;

  const options: Option[] = [];

  if (arrears > 0) {
    if (clearMonths !== null && clearMonths <= months) {
      options.push({
        id: "plan",
        label: `Pay ${money(monthly)} plus ${money(Math.min(surplus, arrears))} towards the arrears`,
        payment: Math.min(afford, monthly + arrears),
        fits: true,
        what: `Clears the arrears in about ${clearMonths} month${clearMonths === 1 ? "" : "s"} from what you can pay.`,
        cost: "Nothing extra if the lender stops adding arrears charges, which you should ask for in writing.",
        ask: "an arrangement to pay the full monthly payment plus what I can towards the arrears",
      });
    }
    options.push({
      id: "spread",
      label: `Spread the arrears over the ${fmtYears(years)} left`,
      payment: monthly + spread,
      fits: afford >= monthly + spread - 0.005,
      what:
        inp.nation === "ew"
          ? `${money(monthly)} plus ${money2(spread)} a month. In England and Wales, the court's starting point for a reasonable time to catch up.`
          : `${money(monthly)} plus ${money2(spread)} a month: the longest plan a lender can be asked for.`,
      cost:
        inp.nation === "ew"
          ? "The lender may ask for faster. Offer it in writing with your budget, and say a court would start from the whole term."
          : "The lender may ask for faster. Offer it in writing with your budget, and offer more if you can.",
      ask: "an arrangement to clear the arrears over the remaining term",
    });
    options.push({
      id: "capitalise",
      label: "Add the arrears to the balance",
      payment: capitalised,
      fits: afford >= capitalised - 0.005,
      what: `The arrears are cleared on paper and the payment rises by about ${money2(capitalised - monthly)} a month.`,
      cost: `You pay interest on the ${money(arrears)} for the rest of the term. Usually offered once you've kept up the full payment for a few months.`,
      ask: "adding the arrears to the balance (capitalising them)",
    });
  }

  if (!interestOnly && maxExtendYears >= 1) {
    // The smallest whole-year extension (with the arrears added) that brings
    // the payment within reach, or the longest allowed if none does.
    const curBase = annuity(balance, rate, months);
    const payAt = (ext: number) => monthly + (annuity(balance + arrears, rate, months + ext * 12) - curBase);
    let ext = maxExtendYears;
    for (let e = 1; e <= maxExtendYears; e++) {
      if (payAt(e) <= afford) {
        ext = e;
        break;
      }
    }
    const payment = payAt(ext);
    const newBase = annuity(balance + arrears, rate, months + ext * 12);
    const extraInterest = newBase * (months + ext * 12) - curBase * months - arrears;
    const label = `Extend the term by ${ext} year${ext === 1 ? "" : "s"}${arrears > 0 ? " and add the arrears" : ""}`;
    options.push({
      id: "extend",
      label,
      payment,
      fits: afford >= payment - 0.005,
      what: `The payment becomes about ${money(payment)}${age !== null ? `, with the mortgage ending at ${Math.round(age + years + ext)}` : ""}.`,
      cost: `About ${money(Math.max(0, extraInterest))} more interest over the life of the mortgage, unless you shorten it again later.${age === null ? ` Lenders rarely go past ${AGE_LIMIT}; add your age to see how far it can stretch.` : ""}`,
      ask: `extending the term by ${ext} year${ext === 1 ? "" : "s"}${arrears > 0 ? " and adding the arrears to the balance" : ""}, which would make the payment about ${money(payment)}`,
    });
  }

  if (!interestOnly) {
    options.push({
      id: "interest",
      label: "Interest-only for six months",
      payment: interest + (arrears > 0 ? spread : 0),
      fits: afford >= interest + (arrears > 0 ? spread : 0) - 0.005,
      what: `About ${money(interest)} a month while the balance stands still${arrears > 0 ? `, plus ${money2(spread)} towards the arrears` : ""}.`,
      cost: "Temporary. The repayment afterwards is a little higher, because the same balance has less time. Use it to bridge a gap with an end.",
      ask: `a switch to interest-only for six months (about ${money(interest)} a month)`,
    });
  }

  let smi: MortgageRead["smi"] = null;
  if (inp.benefit === "uc" || inp.benefit === "pc") {
    const cap = inp.benefit === "pc" ? SMI_CAP_PC : SMI_CAP_UC;
    const smiMonthly = (Math.min(balance, cap) * SMI_RATE) / 100 / 12;
    let from: string | null = null;
    let waiting = false;
    if (inp.benefit === "uc" && isISODate(inp.ucStart)) {
      from = addMonthsISO(inp.ucStart, SMI_WAIT_MONTHS);
      waiting = from > today;
    }
    smi = { monthly: smiMonthly, cap, from, waiting };
    const yours = Math.max(0, monthly - smiMonthly) + (arrears > 0 ? spread : 0);
    options.push({
      id: "smi",
      label: "Support for Mortgage Interest paid to the lender",
      payment: yours,
      fits: afford >= yours - 0.005,
      what: `The DWP pays about ${money(smiMonthly)} a month straight to the lender (interest on up to ${money(cap)} at ${SMI_RATE}%), leaving you about ${money(yours)}.`,
      cost: `It's a loan, secured on the home, with interest, repaid when the home is sold. Most people find that better than losing the home.${inp.kind === "secured" ? " For a secured loan, only if it was taken to buy the home or for certain repairs or adaptations." : ""}`,
      ask: "accepting Support for Mortgage Interest from the DWP towards the interest, with me paying the rest",
    });
  }

  if (surplus < 0) {
    options.push({
      id: "reduced",
      label: `A reduced payment of ${money(afford)} for a set period`,
      payment: afford,
      fits: afford > 0,
      what: "The lender accepts less for three to six months while something changes (a new job, a benefit starting, a sale).",
      cost: `The arrears grow by ${money(-surplus)} a month meanwhile. Only worth it with an end date and a plan for after.`,
      ask: `accepting ${money(afford)} a month for a set period`,
    });
  }

  const fitting = options.filter((o) => o.fits && o.id !== "reduced");
  // Prefer the least costly route that fits: plan, then spread, then
  // capitalise, then SMI, then extension, then interest-only.
  const order: Option["id"][] = ["plan", "spread", "capitalise", "smi", "extend", "interest"];
  const best = order.map((id) => fitting.find((o) => o.id === id)).find(Boolean) ?? null;

  let verdict: Verdict;
  if (inp.stage === "worried" && surplus >= 0) verdict = "worried";
  else if (best?.id === "plan") verdict = "clear";
  else if (best?.id === "spread") verdict = "spread";
  else if (best?.id === "capitalise") verdict = "capitalise";
  else if (best) verdict = "lower";
  else verdict = "gap";
  if (inp.stage === "worried" && surplus < 0 && !best) verdict = "gap";

  const cheapest = options.filter((o) => o.id !== "reduced").reduce((m, o) => Math.min(m, o.payment), Infinity);
  const gap = verdict === "gap" && Number.isFinite(cheapest) ? Math.max(0, cheapest - afford) : 0;

  const equity = given(inp.value) ? amt(inp.value) - balance - arrears : null;
  const charterDate = isISODate(inp.firstMissed) ? addMonthsISO(inp.firstMissed, CHARTER_MONTHS) : null;

  return {
    nation: inp.nation,
    kind: inp.kind,
    stage: inp.stage,
    monthly,
    arrears,
    balance,
    rate,
    years,
    months,
    interestOnly,
    afford,
    interest,
    arrearsMonths: arrears / monthly,
    spread,
    plan12,
    clearMonths,
    capitalised,
    options,
    best,
    verdict,
    gap,
    smi,
    equity,
    charterDate,
    hearing: isISODate(inp.hearing) ? inp.hearing : null,
    lender: inp.lender.trim() || "the lender",
    benefit: inp.benefit,
    today,
  };
}

function fmtYears(y: number): string {
  const r = Math.round(y * 2) / 2;
  return `${r} year${r === 1 ? "" : "s"}`;
}

const STAGE_SHORT: Record<Exclude<Stage, "">, string> = {
  worried: "not behind yet",
  behind: "behind",
  letter: "a letter warning of court action",
  court: "court papers or a hearing date",
  order: "a possession order or an eviction date",
};

export function mortgageHeadline(read: MortgageRead): string {
  if (read.kind === "btl") return "Buy-to-let has fewer protections: talk to the lender and an adviser now.";
  switch (read.verdict) {
    case "worried":
      return "You can still pay. Ask for the change now, while you're up to date and every option is open.";
    case "clear":
      return `Offer ${money(read.afford)} a month: the mortgage plus ${money(read.afford - read.monthly)} towards the arrears.`;
    case "spread":
      return `Offer ${money(read.monthly + read.spread)} a month: the mortgage plus ${money2(read.spread)}, spreading the arrears over the term.`;
    case "capitalise":
      return `Ask for the arrears to be added to the balance: about ${money(read.capitalised)} a month from then on.`;
    case "lower":
      if (read.afford >= read.monthly)
        return `Keep paying the ${money(read.monthly)}, and ask the lender to consider ${read.best?.ask ?? "a longer term"}.`;
      return `The payment needs to come down ${money(read.monthly - read.afford)} a month. ${bestShort(read)} gets it to about ${money(read.best?.payment ?? 0)}.`;
    case "gap":
      return `Even the cheapest option is ${money(read.gap)} a month more than you can pay. Plan now, while you still choose how it ends.`;
  }
}

function bestShort(read: MortgageRead): string {
  switch (read.best?.id) {
    case "smi":
      return "Support for Mortgage Interest";
    case "extend":
      return "A longer term";
    case "interest":
      return "Six months of interest-only";
    default:
      return read.best?.label ?? "";
  }
}

export function mortgageBody(read: MortgageRead): string {
  if (read.kind === "btl") {
    return "The Mortgage Charter, the FCA's arrears rules for home mortgages and the court pre-action protocol don't cover buy-to-let, and a lender can appoint a receiver to collect the rent or sell. If tenants live there, they have their own rights and must be told. Ask the lender what it offers in writing, and get advice from a solicitor or a free debt adviser this week. If the home you live in is mortgaged too, run this again for that one: it comes first.";
  }
  const parts: string[] = [];
  if (read.stage === "worried" && read.verdict !== "worried") {
    parts.push(
      "Nothing's missed yet, which is the best time to ask: the FCA's rules now cover people who may struggle, not only those already behind, and lenders that signed the Mortgage Charter let customers who are up to date go interest-only for six months or lengthen the term without a new affordability check.",
    );
  }
  if (read.arrears > 0) {
    parts.push(
      `You're ${money(read.arrears)} behind, about ${monthsWord(read.arrearsMonths)} of payments. A letter asking you to clear it in a year would want ${money(read.monthly + read.plan12)} a month. Spread over the ${fmtYears(read.years)} left, it's ${money(read.monthly)} plus ${money2(read.spread)}.`,
    );
    if (read.nation === "ew") {
      parts.push(
        "That second figure isn't a favour: in England and Wales a court deciding whether to give the lender the home starts from the whole remaining term as the time you can take to catch up, so a fair plan near it is one a judge would likely accept.",
      );
    } else {
      parts.push(
        "Lenders and courts accept longer plans than the first letter suggests when the monthly payment is being kept up and the plan is backed by a budget.",
      );
    }
  }
  switch (read.verdict) {
    case "worried":
      parts.push(
        `You can pay ${money(read.afford)} and the mortgage is ${money(read.monthly)}, so nothing's missed yet. The FCA's rules now cover people who may struggle, not only those already behind, and lenders that signed the Mortgage Charter let customers who are up to date go interest-only for six months (about ${money(read.interest)} here) or lengthen the term, without a new affordability check.`,
      );
      break;
    case "clear":
      parts.push(
        `You can pay ${money(read.afford)}, which clears the arrears in about ${read.clearMonths} month${read.clearMonths === 1 ? "" : "s"}. Put the offer in writing, and ask the lender to stop adding arrears fees while you keep to it.`,
      );
      break;
    case "spread":
      parts.push(
        `You can pay ${money(read.afford)}: the full payment plus something. Offer the term-spread figure (more if you can), with your budget attached.`,
      );
      break;
    case "capitalise":
      parts.push(
        `You can pay ${money(read.afford)}: enough for the payment but barely anything on top. Capitalising the arrears clears them on paper for about ${money2(read.capitalised - read.monthly)} a month more. Lenders usually want a few months of full payments first, so make those and then ask.`,
      );
      break;
    case "lower":
      parts.push(
        read.afford >= read.monthly
          ? `You can pay ${money(read.afford)}: the payment, but almost nothing towards the arrears. The lender has to consider options and justify what it offers. ${read.best?.what ?? ""}`
          : `You can pay ${money(read.afford)} against ${money(read.monthly)}. The lender has to consider ways to lower it and justify what it offers. ${read.best?.what ?? ""}`,
      );
      if (read.smi?.waiting && read.smi.from) {
        parts.push(`Support for Mortgage Interest can start from about ${letterDate(read.smi.from)}; until then, ask for a reduced payment with that end date.`);
      }
      break;
    case "gap":
      parts.push(
        `You can pay ${money(read.afford)}, and the cheapest way to make the payment fit (${cheapestLabel(read)}) is more than that. The arrears would grow every month. That's the point to look at the whole budget (is anything being paid ahead of the mortgage?), check every benefit, and, if it still doesn't meet, plan a sale you control rather than wait for one you don't.`,
      );
      if (read.equity !== null) {
        parts.push(
          read.equity > 0
            ? `With about ${money(read.equity)} of equity, a sale you arrange yourself usually gets more of it back than a repossession sale, which adds the lender's costs.`
            : "The home is worth less than you owe, so a sale wouldn't clear it. Ask the lender about an assisted sale and how it would treat the shortfall, and get free debt advice before agreeing anything.",
        );
      }
      break;
  }
  return parts.join(" ");
}

function cheapestLabel(read: MortgageRead): string {
  const opts = read.options.filter((o) => o.id !== "reduced");
  if (!opts.length) return `interest alone is about ${money(read.interest)}`;
  const c = opts.reduce((m, o) => (o.payment < m.payment ? o : m));
  return `${c.label.charAt(0).toLowerCase()}${c.label.slice(1)}, about ${money(c.payment)}`;
}

function monthsWord(n: number): string {
  if (n < 0.95) return "less than a month";
  const r = Math.round(n * 2) / 2;
  return `${r} month${r === 1 ? "" : "s"}`;
}

export type Tile = { label: string; value: string; note: string };

export function tilesOf(read: MortgageRead): Tile[] {
  const tiles: Tile[] = [];
  if (read.arrears > 0) {
    tiles.push({ label: "The letter's ask", value: money(read.monthly + read.plan12), note: "Arrears cleared in 12 months" });
    tiles.push({ label: "Over the term", value: money(read.monthly + read.spread), note: `${money(read.monthly)} plus ${money2(read.spread)}` });
  } else {
    tiles.push({ label: "The payment", value: money(read.monthly), note: `${read.rate}% over ${fmtYears(read.years)}` });
    tiles.push({ label: "Interest alone", value: money(read.interest), note: "What interest-only would be" });
  }
  tiles.push({ label: "You can pay", value: money(read.afford), note: read.afford >= read.monthly ? "Covers the payment" : `${money(read.monthly - read.afford)} short of the payment` });
  return tiles;
}

/** What the lender can and can't do at this stage, in this nation. */
export function stepsOf(read: MortgageRead): Step[] {
  if (read.kind === "btl") return [];
  const steps: Step[] = [];
  const secured = read.kind === "secured";
  steps.push({
    title: "Pay the monthly payment first, every month you can",
    body: `Before anything goes on the arrears, and before cards, loans or catalogues: the mortgage is a priority debt because the home is at stake. Lenders and courts look first at whether the arrears are still growing. ${secured ? "A secured loan comes after the first mortgage but before unsecured debts." : ""}`.trim(),
  });
  if (read.stage === "worried" || read.stage === "behind") {
    steps.push({
      title: "The lender has to work with you",
      body:
        "The FCA's rules say a lender must treat you fairly, consider a range of options suited to you (a longer term, interest-only for a while, adding the arrears, a reduced payment for a period) and be able to justify the one it offers. It must give you reasonable time, not pressure you, keep arrears charges to its costs, tell you about government help, and treat repossession as a last resort. Its website has to list the options.",
    });
  }
  if (read.stage === "worried") {
    steps.push({
      title: "Ask while you're up to date",
      body: "Under the Mortgage Charter (most big banks and building societies), customers up to date can switch to interest-only for six months, or lengthen the term and switch back within six months, without a new affordability check. Once a payment is missed, those become a negotiation instead of a request.",
    });
  }
  if (read.stage === "behind") {
    steps.push({
      title: "Charter lenders: 12 months before repossession",
      body: `Lenders that signed the Mortgage Charter have agreed not to repossess without your consent within 12 months of the first missed payment, unless something exceptional happens.${read.charterDate ? ` For you, that runs to ${letterDate(read.charterDate)}.` : ""} It's time to fix things, not a reason to wait.`,
    });
  }
  if (read.stage === "letter" || read.stage === "behind") {
    if (read.nation === "ew") {
      steps.push({
        title: "Before court: the pre-action protocol",
        body: "Before it can issue a claim, the lender has to send a statement of the arrears and charges, try to agree a plan, and consider any proposal you make. It should consider postponing if you've claimed Support for Mortgage Interest, are selling the home, or have a complaint with the Financial Ombudsman. It must write five business days before it issues. If it hasn't followed this, a judge can adjourn.",
      });
    } else if (read.nation === "scotland") {
      steps.push({
        title: "Before court: the pre-action requirements",
        body: "In Scotland these are law. The lender must give you clear information about the arrears and charges, make reasonable efforts to agree a plan, give you reasonable time, and not go to court while you're taking steps likely to lead to payment, such as a benefit claim or a sale. The sheriff must be satisfied they were met, and that repossession is reasonable.",
      });
    } else {
      steps.push({
        title: "Before court: the pre-action protocol",
        body: "Northern Ireland's pre-action protocol for possession proceedings expects the lender to give you information about the arrears, discuss a plan and consider your proposal before going to court.",
      });
    }
  }
  if (read.stage === "court") {
    steps.push({
      title: read.nation === "ew" ? "Reply, and go to the hearing" : "Reply, and go to court",
      body:
        read.nation === "ew"
          ? "Fill in the reply form that came with the claim (a defence form for mortgage claims, N11M) within 14 days, with your offer and budget. Go on the day even if you've agreed something: free legal advice is available at court, whatever your income, through the Housing Loss Prevention Advice Service. The judge can adjourn, make a suspended order on terms (you stay while you keep to the plan), or make an outright order. A plan backed by a budget and close to the term-spread figure is what gets a suspended order."
          : read.nation === "scotland"
            ? "Respond to the papers by the date on them, and go. The sheriff has to decide whether repossession is reasonable, and your plan, budget and circumstances are what that turns on. Get free advice first: Shelter Scotland, Citizens Advice Scotland or the council's money advice service, and ask about Mortgage to Rent if the plan can't work."
            : "Respond to the papers and go to court. Get free advice first from Housing Rights' mortgage debt advice service or Advice NI.",
    });
  }
  if (read.stage === "order") {
    steps.push({
      title: "It isn't over yet",
      body:
        read.nation === "ew"
          ? "A suspended order lets you stay as long as you keep to its terms: make every payment. With an outright order or an eviction date, you can apply to the court to suspend the warrant (form N244) with an offer you can keep, before the eviction date. Get advice today: Shelter's helpline, Citizens Advice, or the council's housing team, who have a duty to help if you may be homeless within 56 days."
          : "Get advice today. There may still be time to ask the court to recall or suspend, and the council has a duty to help if you may become homeless.",
    });
  }
  if (read.smi) {
    steps.push({
      title: "Support for Mortgage Interest",
      body: read.smi.waiting && read.smi.from
        ? `On Universal Credit, it can start after three assessment periods: from about ${letterDate(read.smi.from)}. Tell the lender you've claimed: the protocol asks it to consider postponing action while it's sorted.`
        : `About ${money(read.smi.monthly)} a month paid to the lender. Ask the DWP for it (on Universal Credit, through your journal; on Pension Credit, by phone). Tell the lender you've applied.`,
    });
  } else if (read.benefit === "none") {
    steps.push({
      title: "Could you claim Universal Credit?",
      body: "If your income has dropped and you have under £16,000 in savings, a Universal Credit claim may pay a little, and after three assessment periods it opens Support for Mortgage Interest, which pays the lender towards the interest. Over State Pension age, Pension Credit opens it with no wait.",
    });
  }
  if (read.nation === "scotland" && (read.verdict === "gap" || read.stage === "court" || read.stage === "order")) {
    steps.push({
      title: "Mortgage to Rent",
      body: "Scotland's Home Owners' Support Fund can have the council or a housing association buy the home and rent it back to you, so you stay. You apply through a money adviser, not directly.",
    });
  }
  return steps;
}

export function checksOf(read: MortgageRead): string[] {
  const out: string[] = [];
  if (read.kind === "btl") return out;
  out.push("Write down every call: the date, who you spoke to and what was agreed. Ask for anything agreed in writing.");
  out.push(
    "Arrears fees: lenders may only charge what arrears actually cost them to handle. Ask for a list of every charge added, and for them to stop while you keep to a plan.",
  );
  out.push(
    "If the lender refuses a plan you can afford, or won't say why it can't offer an option, complain in writing. After eight weeks (or a final response) you can take it to the Financial Ombudsman, for free; the protocol asks lenders to consider postponing court action while a complaint is open.",
  );
  out.push("A debt adviser can do a full budget and talk to the lender for you, for free: StepChange, National Debtline, Citizens Advice, or Shelter's helpline. Avoid anyone who charges to 'stop repossession' or offers to buy the home quickly for cash and rent it back.");
  if (read.verdict !== "worried" && read.nation === "ew") {
    out.push(
      "Breathing Space (England and Wales) pauses interest, fees and enforcement on the arrears for 60 days, but not the ongoing monthly payment, which you must keep paying.",
    );
  }
  if (read.equity !== null && read.equity > 0 && read.verdict === "gap") {
    out.push("Selling yourself usually gets a better price than a repossession sale. Tell the lender you're selling, with the estate agent's details: it's a reason for it to wait.");
  }
  if (read.rate >= 6) {
    out.push(`At ${read.rate}%, ask whether you can move to one of the lender's current deals. Some lenders will switch customers in arrears; if it says no, ask why in writing.`);
  }
  return out;
}

export type DateLine = { on: string; title: string; body: string };

export function remindersOf(read: MortgageRead, today: string): DateLine[] {
  const out: DateLine[] = [];
  if (read.kind === "btl") return out;
  if (read.smi?.from && read.smi.from >= today) {
    out.push({ on: read.smi.from, title: "Support for Mortgage Interest can start", body: "Three assessment periods on Universal Credit. Check the DWP has it and the lender knows." });
  }
  if (read.charterDate && read.charterDate >= today && read.stage !== "order") {
    out.push({ on: read.charterDate, title: "12 months since the first missed payment", body: "The Mortgage Charter's protection ends. Have a plan agreed before this." });
  }
  if (read.hearing && read.hearing >= today) {
    if (read.stage === "order") {
      const prep = addDaysISO(read.hearing, -7);
      if (prep >= today) out.push({ on: prep, title: "Apply to suspend the eviction by now", body: "With an offer and a budget. Earlier is better." });
      out.push({ on: read.hearing, title: "The eviction date", body: "Get advice before it." });
    } else {
      const prep = addDaysISO(read.hearing, -7);
      if (prep >= today) out.push({ on: prep, title: "Send the offer and budget to the lender and the court", body: "A week before the hearing." });
      out.push({ on: read.hearing, title: "The hearing", body: "Go, even if you've agreed something. Free legal advice is available at court." });
    }
  }
  if (read.stage !== "worried") {
    out.push({ on: addDaysISO(today, 14), title: "Has the lender answered your offer?", body: "If not, ring and ask; if it refused, ask for the reason in writing." });
  }
  return out.sort((a, b) => a.on.localeCompare(b.on));
}

export type Message = { id: string; title: string; note: string; text: string };

export function messagesOf(read: MortgageRead, inp: MortgageInputs): Message[] {
  if (read.kind === "btl") return [];
  const msgs: Message[] = [];
  const to = read.lender === "the lender" ? "Dear Sir or Madam" : `Dear ${read.lender}`;
  const offer = read.best?.payment ?? read.afford;
  const offerLine = (() => {
    switch (read.verdict) {
      case "worried":
        return `I'm up to date, but I expect to struggle with the payment of ${money(read.monthly)}. I can afford about ${money(read.afford)} a month. Please consider a change before I miss a payment: a switch to interest-only for six months (about ${money(read.interest)} a month), or a longer term, as the Mortgage Charter allows for customers who are up to date.`;
      case "clear":
      case "spread":
        return `I can pay the full monthly payment of ${money(read.monthly)} plus ${money2(offer - read.monthly)} a month towards the arrears of ${money(read.arrears)}, a total of ${money(offer)} a month, starting on my next payment date.${read.verdict === "spread" ? ` This clears the arrears over the remaining term of the mortgage, which is the period a court would start from in deciding what is reasonable.` : ""}`;
      case "capitalise":
        return `I can keep up the full monthly payment of ${money(read.monthly)}, but not more. I'd like to ask you to add the arrears of ${money(read.arrears)} to the balance (capitalise them), which would make the payment about ${money(read.capitalised)} a month. If you need to see a few months of full payments first, I'll make them.`;
      case "lower":
        return `I can afford ${money(read.afford)} a month, against the payment of ${money(read.monthly)}. I'd like you to consider ${read.best?.ask ?? "the options that would lower it"}.`;
      case "gap":
        return `I can afford ${money(read.afford)} a month at present. I know this doesn't cover the payment of ${money(read.monthly)}, and I'm taking advice on what to do next. Please accept this as a reduced payment while I do, and tell me every option you can offer.`;
    }
  })();
  const extras: string[] = [];
  if (read.smi) extras.push(`I'm on ${inp.benefit === "pc" ? "Pension Credit" : "Universal Credit"} and have applied for (or will apply for) Support for Mortgage Interest, which would be paid to you directly.`);
  if (read.stage === "letter" && read.nation === "ew") extras.push("I'd ask you to follow the Pre-Action Protocol for Possession Claims based on Mortgage Arrears and not to start a claim while you consider this proposal.");
  if (read.stage === "letter" && read.nation === "scotland") extras.push("I'd ask you to comply with the pre-action requirements, and not to raise proceedings while I take these steps.");
  msgs.push({
    id: "offer",
    title: read.verdict === "worried" ? "To the lender: asking before you miss a payment" : "To the lender: your offer",
    note: "Send it in writing (email or the lender's online message service) and keep a copy. Attach an income and spending statement; the budget tool writes one.",
    text: `${to},

Mortgage account: [account number]
Property: [address]

I'm writing about my mortgage payments. [One or two sentences on what changed: hours cut, the fixed rate ended, illness, a separation.]

${offerLine}

${extras.length ? extras.join(" ") + "\n\n" : ""}Please:
- consider this under the FCA's rules for customers in payment difficulty (MCOB 13), and if you can't agree it, tell me which options you considered and why they don't suit;
- send me a statement of the arrears and every charge added;
- stop adding arrears charges while I keep to the arrangement.

I've attached an income and spending statement. I can be reached on [phone] or at this address.

Yours faithfully,
[Your name]`,
  });

  if (read.stage === "court" || read.stage === "order") {
    const ew = read.nation === "ew";
    msgs.push({
      id: "court",
      title: read.stage === "court" ? "At the hearing: what to ask for" : "Asking the court to suspend",
      note: ew
        ? "Notes to take with you, or for the reply form. Speak to the free duty adviser at court before you go in."
        : "Notes to take with you. Get advice before the date.",
      text: `I'm asking the court to ${read.stage === "court" ? "adjourn, or to make a possession order suspended on terms" : "suspend the warrant on terms"}.

What I can pay: ${money(Math.max(read.afford, 0))} a month${read.afford >= read.monthly + read.spread ? `, which is the monthly payment of ${money(read.monthly)} plus ${money2(read.afford - read.monthly)} towards the arrears` : ""}.
The arrears: ${money(read.arrears)}. The mortgage has ${fmtYears(read.years)} to run.
${read.afford >= read.monthly + read.spread ? `At this rate the arrears are cleared within the remaining term${ew ? ", which the Court of Appeal held is the starting point for a reasonable period (Cheltenham & Gloucester BS v Norgan [1996] 1 WLR 343)" : ""}.` : "[What will change, and when: a benefit starting, a new job, Support for Mortgage Interest from a date, a sale with an agent instructed.]"}
${read.smi ? `Support for Mortgage Interest: about ${money(read.smi.monthly)} a month paid to the lender${read.smi.from ? ` from about ${letterDate(read.smi.from)}` : ""}.\n` : ""}What I've paid since [date]: [list].
Budget: attached.${ew ? "\nPre-action protocol: [if the lender didn't send a statement, discuss a plan or answer your proposal, say so; ask to see the N123 checklist]." : ""}`,
    });
  }
  return msgs;
}

export function mortgageRule(read: MortgageRead): string {
  if (read.kind === "btl") return "Talk to the lender in writing this week, and get advice before agreeing anything.";
  if (read.verdict === "worried") return "I ask for the change before I miss a payment, not after.";
  if (read.verdict === "gap") return "I choose how this ends while I still can: a plan, a sale, or help to stay as a tenant.";
  return "The monthly payment goes first. Then the arrears, at a rate I can keep for as long as it takes.";
}

export function mortgageSummary(read: MortgageRead, inp: MortgageInputs, today = todayISO()): string {
  const lines: string[] = [];
  lines.push("BEHIND ON THE MORTGAGE: WHAT CAN THE LENDER DO, AND WHAT DO YOU OFFER?");
  lines.push(`Read on ${letterDate(today)}. Stage: ${STAGE_SHORT[read.stage]}.`);
  lines.push("");
  lines.push(mortgageHeadline(read));
  lines.push("");
  lines.push(mortgageBody(read));
  if (read.kind !== "btl") {
    lines.push("");
    lines.push("THE OPTIONS");
    for (const o of read.options) {
      lines.push(`- ${o.label}: ${money(o.payment)} a month${o.fits ? " (fits)" : ""}. ${o.what} ${o.cost}`);
    }
    lines.push("");
    lines.push("WHERE YOU ARE");
    for (const s of stepsOf(read)) lines.push(`- ${s.title}. ${s.body}`);
    lines.push("");
    lines.push("WORTH KNOWING");
    for (const c of checksOf(read)) lines.push(`- ${c}`);
    const r = remindersOf(read, today);
    if (r.length) {
      lines.push("");
      lines.push("DATES");
      for (const d of r) lines.push(`- ${letterDate(d.on)}: ${d.title}${/[.?!]$/.test(d.title) ? "" : "."} ${d.body}`);
    }
    for (const m of messagesOf(read, inp)) {
      lines.push("");
      lines.push(m.title.toUpperCase());
      lines.push(m.text);
    }
  }
  lines.push("");
  lines.push(`Your line: ${mortgageRule(read)}`);
  lines.push("");
  lines.push("Not legal advice. From what you entered; figures for 2026. Free advice: Shelter, Citizens Advice, StepChange, National Debtline.");
  return lines.join("\n");
}

const NATIONS: Nation[] = ["ew", "scotland", "ni"];
const KINDS: Kind[] = ["home", "secured", "btl"];
const STAGES: Stage[] = ["worried", "behind", "letter", "court", "order"];
const REPS: RepType[] = ["repayment", "interest"];
const BENEFITS: Benefit[] = ["uc", "pc", "none"];

function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}

function str(v: unknown, max = 16): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

export function parseMortgageInputs(raw: unknown): MortgageInputs {
  if (!raw || typeof raw !== "object") return BLANK_MORTGAGE;
  const r = raw as Record<string, unknown>;
  const date = (v: unknown) => (isISODate(str(v)) ? str(v) : "");
  return {
    nation: oneOf(r.nation, NATIONS),
    kind: oneOf(r.kind, KINDS),
    stage: oneOf(r.stage, STAGES),
    monthly: str(r.monthly),
    arrears: str(r.arrears),
    balance: str(r.balance),
    rate: str(r.rate, 8),
    years: str(r.years, 6),
    repType: oneOf(r.repType, REPS),
    afford: str(r.afford),
    age: str(r.age, 4),
    value: str(r.value),
    benefit: oneOf(r.benefit, BENEFITS),
    ucStart: date(r.ucStart),
    firstMissed: date(r.firstMissed),
    hearing: date(r.hearing),
    lender: str(r.lender, 60),
  };
}

/**
 * The worked example: Kai, 41, in England. The five-year fix at 1.9% ended in
 * the spring and the payment went from £720 to £1,040 at 5.4%. Hours were cut
 * in the summer and three payments were missed: £3,120 behind on a £148,000
 * balance with 19 years left. Kai can pay £900 a month. The lender's letter
 * asks for £1,040 plus £260 a month to clear the arrears in a year.
 */
export function mortgageExample(): MortgageInputs {
  return {
    nation: "ew",
    kind: "home",
    stage: "letter",
    monthly: "1040",
    arrears: "3120",
    balance: "148000",
    rate: "5.4",
    years: "19",
    repType: "repayment",
    afford: "900",
    age: "41",
    value: "215000",
    benefit: "none",
    ucStart: "",
    firstMissed: "",
    hearing: "",
    lender: "",
  };
}
