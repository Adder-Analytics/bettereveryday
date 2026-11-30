/**
 * The read behind "Paying for a Care Home: Who Should Pay, and How Long Does
 * the Money Last?" (/carehome).
 *
 * Families arrive at a care home with one question: "will the house have to
 * be sold?". It's the wrong first question. The first is whether the need is
 * a *health* need, because then the NHS pays everything (NHS Continuing
 * Healthcare, not means-tested), or at least the nursing part (NHS-funded
 * nursing care). The second is whether the house counts at all: it doesn't
 * while a partner, or a relative who is 60+ or disabled, lives there; it
 * doesn't for a temporary stay; it doesn't for the first 12 weeks of a
 * permanent one (England and Wales); and a deferred payment agreement means it
 * needn't be sold in the person's lifetime. Only then does the money question
 * make sense, and its useful answer is a date: when the savings reach the
 * limit, and so when to tell the council (people often find out months late
 * and pay the difference themselves).
 *
 * Figures (2026/27), as far as the sources I could reach agree (gov.uk was
 * DNS-blocked from the sandbox; see docs/2026-11-30-session-notes.md):
 *
 *   - England: upper capital limit £23,250, lower £14,250, unchanged for
 *     2026/27 (DHSC local authority circular, via search). Tariff income £1 a
 *     week per £250 (or part) between the limits. Personal expenses allowance
 *     £31.80 a week (Alzheimer's Society and Which?, via search).
 *   - Wales: one limit, £50,000, no tariff below it; minimum income amount
 *     £46.35 a week from 6 April 2026 (WSI 2026/22, via search).
 *   - Scotland: upper £36,750, lower £22,750 from 6 April 2026 (Renfrewshire
 *     and Shetland guidance, via search); tariff £1 per £250. Free personal
 *     care £260.30 a week and free nursing care £117.10 from 1 April 2026
 *     (SSI 2026/157). Personal expenses allowance £37.65.
 *   - Northern Ireland: £23,250 and £14,250 (NIDirect and Alzheimer's
 *     Society; not confirmed for 2026/27). Personal expenses allowance £36.62
 *     (Which? 2026/27 table; NIDirect's undated page says £34.10).
 *   - NHS-funded nursing care, England: £267.68 a week from 1 April 2026
 *     (DHSC announcement, via search), paid straight to the home.
 *   - Deferred payment interest (England): a national maximum reset every
 *     1 January and 1 July; 4.75% for January to June 2026 (council
 *     schedules, via search). The second-half 2026 rate wasn't found.
 *   - CHC eligibility: the King's Fund reported 16.65% of assessed referrals
 *     found eligible in January–March 2026, down from nearly one in three nine
 *     years earlier.
 *   - From memory, widely stated, not verified on gov.uk: the mandatory
 *     property disregards (partner; relative aged 60+ or incapacitated; a
 *     child under 18 the person is responsible for); the 12-week disregard on
 *     a permanent move (England and Wales; Scotland has one too, I think);
 *     10% off a property's value for the cost of selling; Attendance
 *     Allowance stopping after 28 days of council-funded care but continuing
 *     for self-funders; intermediate care free for up to six weeks (England);
 *     the Class E council tax exemption; deprivation of assets; councils
 *     asking for about three months' notice before savings reach the limit;
 *     third-party top-ups (first-party only during the 12 weeks or a deferred
 *     payment, in England). Scotland replaced CHC with Hospital Based Complex
 *     Clinical Care in 2015.
 *
 * Not advice. Pure data and functions, no React.
 */

import { formatMoney } from "./worth";
import { addDaysISO, isISODate, letterDate, todayISO } from "./refund";
import { AA_HIGHER, AA_LOWER } from "./pensioncredit";

export { isISODate, letterDate, todayISO, AA_HIGHER, AA_LOWER };

export type YesNo = "" | "yes" | "no";
export type Where = "" | "england" | "wales" | "scotland" | "ni";
export type Stage = "" | "hospital" | "home" | "carehome";
export type Kind = "" | "residential" | "nursing" | "unsure";
export type Stay = "" | "permanent" | "trial" | "temporary";
export type Home = "" | "owns" | "none";
export type Lives = "partner" | "relative" | "child" | "other" | "nobody";
export type Aa = "" | "higher" | "lower" | "none";
export type Need = "nurse" | "behaviour" | "breathing" | "unpredictable" | "cognition" | "moving" | "eating" | "endoflife";

export type CareInputs = {
  where: Where;
  /** What you call them, for the letters: "Mum", "Dad". Blank = "you". */
  name: string;
  self: boolean;
  stage: Stage;
  kind: Kind;
  stay: Stay;
  needs: Need[];
  /** Weekly fee the home quotes (£). */
  fee: string;
  /** Savings and investments in their name, plus half of any joint (£). */
  savings: string;
  /** Weekly income: State Pension, other pensions, other income (£). */
  income: string;
  aa: Aa;
  home: Home;
  /** Their share of the home's value (£). */
  homeValue: string;
  lives: Lives[];
  /** Gave away money or property in the last few years. */
  gifts: YesNo;
  /** The council's usual weekly rate for this kind of home, if known (£). */
  councilRate: string;
  /** When they moved in, or will (for the 12 weeks). */
  moveDate: string;
  /** Is there a registered power of attorney for money? */
  lpa: YesNo;
};

export const BLANK_CARE: CareInputs = {
  where: "",
  name: "",
  self: false,
  stage: "",
  kind: "",
  stay: "",
  needs: [],
  fee: "",
  savings: "",
  income: "",
  aa: "",
  home: "",
  homeValue: "",
  lives: [],
  gifts: "",
  councilRate: "",
  moveDate: "",
  lpa: "",
};

export type Rules = {
  label: string;
  upper: number;
  /** Equal to upper where there's no tariff band (Wales). */
  lower: number;
  /** Weekly personal expenses allowance (Wales: minimum income amount). */
  pea: number;
  peaName: string;
  council: string;
  /** NHS name for the full-funding route, or "" where there isn't one. */
  chcName: string;
};

export const RULES: Record<Exclude<Where, "">, Rules> = {
  england: {
    label: "England",
    upper: 23250,
    lower: 14250,
    pea: 31.8,
    peaName: "personal expenses allowance",
    council: "the council",
    chcName: "NHS Continuing Healthcare",
  },
  wales: {
    label: "Wales",
    upper: 50000,
    lower: 50000,
    pea: 46.35,
    peaName: "minimum income amount",
    council: "the council",
    chcName: "Continuing NHS Healthcare",
  },
  scotland: {
    label: "Scotland",
    upper: 36750,
    lower: 22750,
    pea: 37.65,
    peaName: "personal expenses allowance",
    council: "the council",
    chcName: "",
  },
  ni: {
    label: "Northern Ireland",
    upper: 23250,
    lower: 14250,
    pea: 36.62,
    peaName: "personal expenses allowance",
    council: "the Health and Social Care Trust",
    chcName: "",
  },
};

export const FNC_ENGLAND = 267.68;
export const SCOT_PERSONAL = 260.3;
export const SCOT_NURSING = 117.1;
export const DPA_RATE = 4.75;
export const CHC_RATE = "about one in six";
export const DISREGARD_DAYS = 84;
/** Days before the limit to tell the council (they commonly ask for ~3 months). */
export const NOTICE_DAYS = 91;
/** Share of a property's value taken off for the cost of selling. */
export const SALE_COSTS = 0.1;

export const NEEDS: { id: Need; label: string; hint: string }[] = [
  { id: "nurse", label: "Needs a nurse", hint: "injections, wound or pressure-sore care, a catheter or stoma, a feeding tube, oxygen" },
  { id: "behaviour", label: "Behaviour that puts them or others at risk", hint: "aggression, resisting care, wandering into danger, needing someone with them all the time" },
  { id: "breathing", label: "Breathing difficulties", hint: "breathless at rest, needs suction or oxygen, a tracheostomy" },
  { id: "unpredictable", label: "Their condition changes quickly or unpredictably", hint: "seizures, sudden drops, frequent hospital admissions" },
  { id: "cognition", label: "Severe confusion", hint: "doesn't recognise danger or familiar people; can't make basic choices" },
  { id: "moving", label: "Can't move without two people or a hoist", hint: "or needs turning in bed, high risk of falls" },
  { id: "eating", label: "Needs help to eat or drink safely", hint: "choking risk, thickened fluids, tube feeding, losing weight" },
  { id: "endoflife", label: "Getting rapidly worse, or nearing the end of life", hint: "a doctor or nurse has said so" },
];

export function money(n: number): string {
  return formatMoney(Math.round(n), "£");
}

export function pounds2(n: number): string {
  return `£${n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function num(s: string): number {
  const n = Number(String(s).replace(/[£,\s]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function monthYear(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  if (!Number.isFinite(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
}

export function spanText(weeks: number): string {
  if (weeks < 9) return `${Math.max(1, Math.round(weeks))} week${Math.round(weeks) === 1 ? "" : "s"}`;
  const months = Math.round(weeks / 4.345);
  if (months < 24) return `${months} months`;
  const y = Math.floor(months / 12);
  const m = months % 12;
  return m ? `${y} years ${m} month${m === 1 ? "" : "s"}` : `${y} years`;
}

export type Health = "fasttrack" | "strong" | "some" | "none";
export type HomeStatus = "none" | "protected" | "discretion" | "temporary" | "twelve" | "counts";
export type Verdict = "council" | "twelve" | "runway" | "covered" | "rules";

export type CareRead = {
  today: string;
  inp: CareInputs;
  rules: Rules;
  where: Exclude<Where, "">;
  /** "Mum" or "you", for sentences. */
  who: string;
  health: Health;
  nursing: boolean;
  fee: number;
  /** What the NHS (or Scotland's free care) pays towards the fee, weekly. */
  nhsPart: number;
  nhsLabel: string;
  netFee: number;
  income: number;
  aaRate: number;
  savings: number;
  homeValue: number;
  homeStatus: HomeStatus;
  /** Home value after selling costs, when it counts. */
  homeCounted: number;
  /** Capital counted now (savings, plus the home if it counts). */
  capital: number;
  /** Capital counted after the 12 weeks, when the home starts to count. */
  capitalLater: number;
  /** Weekly amount coming out of savings while self-funding. */
  burn: number;
  /** Weeks until capital reaches the upper limit, or null. */
  weeks: number | null;
  reachOn: string;
  tellOn: string;
  twelveEnds: string;
  /** Weekly contribution once the council funds (income − allowance + tariff). */
  contribution: number;
  tariff: number;
  councilRate: number;
  /** Weekly gap above the council's rate that someone must top up. */
  topUp: number;
  verdict: Verdict;
};

export function careReady(inp: CareInputs): boolean {
  return Boolean(inp.where && inp.stage && inp.home && inp.savings.trim() !== "");
}

function healthOf(needs: Need[], kind: Kind): Health {
  if (needs.includes("endoflife")) return "fasttrack";
  const strongOnes: Need[] = ["behaviour", "breathing", "unpredictable", "nurse"];
  const strong = needs.filter((n) => strongOnes.includes(n)).length;
  if (strong >= 2 || needs.length >= 3) return "strong";
  if (needs.length || kind === "nursing") return "some";
  return "none";
}

function homeStatusOf(inp: CareInputs): HomeStatus {
  if (inp.home !== "owns") return "none";
  if (inp.lives.some((l) => l === "partner" || l === "relative" || l === "child")) return "protected";
  if (inp.stay === "temporary" || inp.stay === "trial") return "temporary";
  if (inp.lives.includes("other")) return "discretion";
  return "counts";
}

function tariffOf(capital: number, r: Rules): number {
  if (capital <= r.lower || r.upper === r.lower) return 0;
  return Math.ceil((Math.min(capital, r.upper) - r.lower) / 250);
}

export function readCare(inp: CareInputs, today = todayISO()): CareRead | null {
  if (!careReady(inp)) return null;
  const where = inp.where as Exclude<Where, "">;
  const rules = RULES[where];
  const who = inp.self ? "you" : inp.name.trim() || "they";
  const nursing = inp.kind === "nursing";
  const health = healthOf(inp.needs, inp.kind);
  const fee = num(inp.fee);
  const income = num(inp.income);
  const aaRate = inp.aa === "higher" ? AA_HIGHER : inp.aa === "lower" ? AA_LOWER : 0;
  const savings = num(inp.savings);
  const homeValue = inp.home === "owns" ? num(inp.homeValue) : 0;

  let nhsPart = 0;
  let nhsLabel = "";
  if (where === "england" && nursing) {
    nhsPart = FNC_ENGLAND;
    nhsLabel = "NHS-funded nursing care";
  } else if (where === "scotland") {
    nhsPart = SCOT_PERSONAL + (nursing ? SCOT_NURSING : 0);
    nhsLabel = nursing ? "free personal and nursing care" : "free personal care";
  }
  if (fee) nhsPart = Math.min(nhsPart, fee);
  const netFee = Math.max(0, fee - nhsPart);

  let homeStatus = homeStatusOf(inp);
  const englandWales = where === "england" || where === "wales";
  if (homeStatus === "counts" && englandWales && inp.stay !== "temporary") homeStatus = "twelve";
  const homeCounted = homeValue * (1 - SALE_COSTS);
  const countsLater = homeStatus === "counts" || homeStatus === "twelve";
  const capitalLater = savings + (countsLater ? homeCounted : 0);
  const capital = savings + (homeStatus === "counts" ? homeCounted : 0);

  const pea = rules.pea;
  // Self-funders keep Attendance Allowance; personal money comes out too.
  const burn = fee ? Math.round((netFee + pea - income - aaRate) * 100) / 100 : 0;

  // Runway is measured on the capital that counts after any 12 weeks.
  const runCap = capitalLater;
  let weeks: number | null = null;
  if (fee && runCap > rules.upper && burn > 0) weeks = (runCap - rules.upper) / burn;

  const reachOn = weeks !== null ? addDaysISO(today, Math.round(weeks * 7)) : "";
  const tellRaw = reachOn ? addDaysISO(reachOn, -NOTICE_DAYS) : "";
  const tellOn = tellRaw && tellRaw > today ? tellRaw : reachOn ? today : "";
  const twelveEnds =
    homeStatus === "twelve" && isISODate(inp.moveDate) ? addDaysISO(inp.moveDate, DISREGARD_DAYS) : "";

  const atLimit = Math.min(runCap, rules.upper);
  const tariff = tariffOf(capital > rules.upper ? rules.upper : capital, rules);
  const contribution = Math.max(0, Math.round((income - pea + tariffOf(atLimit, rules)) * 100) / 100);
  const councilRate = num(inp.councilRate);
  const topUp = councilRate && fee ? Math.max(0, Math.round((netFee - councilRate) * 100) / 100) : 0;

  let verdict: Verdict;
  if (!fee) verdict = capital <= rules.upper && homeStatus !== "twelve" ? "council" : "rules";
  else if (homeStatus === "twelve" && savings <= rules.upper && capitalLater > rules.upper) verdict = "twelve";
  else if (capitalLater <= rules.upper) verdict = "council";
  else if (burn <= 0) verdict = "covered";
  else verdict = "runway";

  return {
    today,
    inp,
    rules,
    where,
    who,
    health,
    nursing,
    fee,
    nhsPart,
    nhsLabel,
    netFee,
    income,
    aaRate,
    savings,
    homeValue,
    homeStatus,
    homeCounted,
    capital,
    capitalLater,
    burn,
    weeks,
    reachOn,
    tellOn,
    twelveEnds,
    contribution,
    tariff,
    councilRate,
    topUp,
    verdict,
  };
}

/* ---------------- words ---------------- */

function cap(s: string): string {
  return s.replace(/[a-z]/, (ch) => ch.toUpperCase());
}
const isYou = (r: CareRead) => r.who === "you";
const their = (r: CareRead) => (isYou(r) ? "your" : "their");
const them = (r: CareRead) => (isYou(r) ? "you" : "them");
const is = (r: CareRead) => (isYou(r) ? "are" : r.who === "they" ? "are" : "is");
const pays = (r: CareRead) => (isYou(r) || r.who === "they" ? "pay" : "pays");

/** "an NHS Continuing Healthcare", "a Continuing NHS Healthcare". */
function an(name: string): string {
  return /^[AEIOU]|^NHS/.test(name) ? `an ${name}` : `a ${name}`;
}

/** Whether there's an NHS full-funding route to ask about here. */
function chcRoute(r: CareRead): boolean {
  return Boolean(r.rules.chcName);
}

export function healthHeadline(r: CareRead): string {
  if (r.health === "fasttrack")
    return chcRoute(r)
      ? `Ask for Fast Track ${r.rules.chcName} today.`
      : "Ask the doctor or nurse about NHS-funded end-of-life care today.";
  if (r.health === "strong")
    return chcRoute(r)
      ? `Ask for the ${r.rules.chcName} checklist before anyone talks about money.`
      : "Ask whether this is a health need before anyone talks about money.";
  return "";
}

export function careHeadline(r: CareRead): string {
  const h = healthHeadline(r);
  if (h) return h;
  const u = money(r.rules.upper);
  switch (r.verdict) {
    case "council":
      return r.homeStatus === "protected"
        ? `The house doesn't count, and ${r.rules.council} should be paying now.`
        : `Under ${u}: ${r.rules.council} should be paying now.`;
    case "twelve":
      return "The council helps for 12 weeks. Then the house counts, but needn't be sold.";
    case "covered":
      return `${cap(isYou(r) ? "your" : r.who === "they" ? "their" : `${r.who}'s`)} income covers the fees: the savings won't fall.`;
    case "runway":
      return `The money reaches ${u} around ${monthYear(r.reachOn)}. Tell ${r.rules.council} by ${letterDate(r.tellOn)}.`;
    default:
      return r.homeStatus === "protected"
        ? "The house doesn't count. Add the weekly fee to see how long the savings last."
        : "Add the weekly fee to see how long the money lasts.";
  }
}

export function careBody(r: CareRead): string {
  const paras: string[] = [];
  const u = money(r.rules.upper);
  const c = r.rules.council;

  if (r.health === "fasttrack" || r.health === "strong") {
    if (chcRoute(r)) {
      paras.push(
        r.health === "fasttrack"
          ? `When someone is getting rapidly worse and may be nearing the end of life, a doctor or nurse can complete a Fast Track form, and the NHS should arrange and pay for the whole package within days: the care home fees too, with no means test. Ask the ward, the GP or the district nurse to do it today. The money below only matters if they don't.`
          : `What you've described sounds like a lot of health need. ${r.rules.chcName} is assessed on needs, not diagnosis, and if ${r.who} ${is(r)} eligible the NHS pays the whole care home fee, whatever the savings or the house. It starts with a short checklist, which a nurse, social worker or GP can do. A positive checklist leads to a full assessment. Only ${CHC_RATE} of the full assessments in early 2026 ended in funding, so it's a long shot as well as a big one. It costs nothing to ask, and in a nursing home a "no" still usually brings the NHS nursing contribution.`,
      );
    } else if (r.where === "scotland") {
      paras.push(
        `Scotland replaced Continuing Healthcare in 2015 with Hospital Based Complex Clinical Care: the NHS pays only when someone's needs can only be met in hospital. Everyone else assessed as needing personal care gets free personal care (${pounds2(SCOT_PERSONAL)} a week towards the fee) and, in a nursing home, free nursing care (${pounds2(SCOT_NURSING)}). Ask the consultant directly whether the needs could only be met in hospital before a care home is agreed.`,
      );
    } else {
      paras.push(
        `In Northern Ireland, ask the Health and Social Care Trust in writing whether ${their(r)} needs are primarily health needs and so should be fully funded, and for its decision and reasons in writing. Nursing care itself isn't charged for.`,
      );
    }
  }

  if (r.homeStatus === "protected")
    paras.push(
      `The home isn't counted while ${r.inp.lives.includes("partner") ? "a husband, wife or partner" : r.inp.lives.includes("child") ? "a child under 18 they're responsible for" : "a relative who is 60 or over, or disabled,"} lives there. This is a rule, not a favour: ${c} must ignore it. Nobody has to sell it to pay for care.`,
    );
  else if (r.homeStatus === "temporary")
    paras.push(
      `For a temporary stay or a trial, the home isn't counted as long as the plan is to go back to it. If the move becomes permanent, ask ${c} to reassess, and ask about the 12-week rule then.`,
    );
  else if (r.homeStatus === "discretion")
    paras.push(
      `Someone else lives in the home. The rules don't make ${c} ignore it automatically, but ${c} can choose to, for example for a carer who gave up their own home or a relative under 60 with nowhere else to go. Ask in writing, and say why.`,
    );

  if (r.nhsPart > 0 && r.fee)
    paras.push(
      r.where === "england"
        ? `In a nursing home, the NHS pays ${pounds2(FNC_ENGLAND)} a week straight to the home for the nursing (NHS-funded nursing care), after a nurse's assessment. Check the invoice: the ${money(r.fee)} quoted should either already have it taken off or show it as a credit. That leaves ${pounds2(r.netFee)} a week.`
        : `Once ${c} has assessed ${them(r)} as needing it, Scotland pays ${pounds2(r.nhsPart)} a week (${r.nhsLabel}) straight to the home, even if ${r.who} ${pays(r)} ${their(r)} own fees. Self-funders lose it if nobody asks for the assessment. That leaves ${pounds2(r.netFee)} a week.`,
    );

  switch (r.verdict) {
    case "council":
      paras.push(
        r.fee
          ? `Counted savings of ${money(r.capitalLater)} are under ${u}, so ${c} should be arranging and paying for the care now. ${cap(r.who)} ${pays(r)} a contribution from income, about ${pounds2(r.contribution)} a week (income less the ${pounds2(r.rules.pea)} ${r.rules.peaName}${r.rules.upper !== r.rules.lower && r.capitalLater > r.rules.lower ? ", plus a tariff from savings over " + money(r.rules.lower) : ""}), and ${c} pays the rest up to its usual rate. Ask for a needs assessment and a financial assessment in writing today.`
          : `Counted savings of ${money(r.capital)} are under ${u}, so ${c} should help pay. Ask for a needs assessment and a financial assessment in writing.`,
      );
      if (r.aaRate) paras.push(`Attendance Allowance stops after 28 days once ${c} pays for the home. Tell the DWP when that starts, or it becomes an overpayment.`);
      break;
    case "twelve":
      paras.push(
        `For the first 12 weeks of a permanent move the home is ignored, and savings of ${money(r.savings)} are under ${u}, so ${c} should help from the start. After that the home counts (about ${money(r.homeCounted)} after selling costs), so ${r.who} would be paying the full fee again. Selling isn't the only way: a deferred payment agreement lets the fees build up as a debt against the home, repaid when it's sold, later or after death. ${r.where === "england" ? `Interest is charged (a national maximum, ${DPA_RATE}% for the first half of 2026). ` : "Interest can be charged. "}Ask for one before the 12 weeks end${r.twelveEnds ? `, on ${letterDate(r.twelveEnds)}` : ""}.`,
      );
      break;
    case "covered":
      paras.push(
        `${cap(isYou(r) ? "your" : "their")} income${r.aaRate ? " and Attendance Allowance" : ""} (${pounds2(r.income + r.aaRate)} a week) cover${isYou(r) || r.who === "they" ? "" : "s"} the ${pounds2(r.netFee)} fee and ${pounds2(r.rules.pea)} of personal money, so the savings shouldn't fall. Check the fee rises each April against the pension rises.`,
      );
      break;
    case "runway":
      paras.push(
        `${r.homeStatus === "twelve" || r.homeStatus === "counts" ? `With the home counted (about ${money(r.homeCounted)} after selling costs), counted capital` : "Counted savings"} of ${money(r.capitalLater)} ${r.homeStatus === "twelve" ? "after the first 12 weeks " : ""}${r.homeStatus === "twelve" || r.homeStatus === "counts" ? "is" : "are"} over ${u}, so ${r.who} ${pays(r)} the full fee for now. The fee is ${pounds2(r.netFee)} a week, plus about ${pounds2(r.rules.pea)} of personal money, against income of ${pounds2(r.income)}${r.aaRate ? ` and Attendance Allowance of ${pounds2(r.aaRate)}` : ""}. That leaves ${pounds2(r.burn)} a week from savings, about ${money(r.burn * 52)} a year.`,
        `At that pace the counted money reaches ${u} in about ${spanText(r.weeks ?? 0)}, around ${letterDate(r.reachOn)}. From then ${c} pays, but only if it knows. Councils commonly ask for about three months' notice, and the assessment takes weeks; families who find out late pay the difference themselves. So write by ${letterDate(r.tellOn)}.`,
      );
      if (r.homeStatus === "twelve" || r.homeStatus === "counts")
        paras.push(
          r.where === "england" || r.where === "wales"
            ? "Most of that runway is the house. It needn't be sold now: a deferred payment agreement lets the fees build up against it, repaid on sale or after death."
            : `Most of that runway is the house. It needn't be sold now: ask ${c} whether it can defer the charge against the home, to be repaid on sale or after death.`,
        );
      break;
    default:
      break;
  }

  if (r.topUp > 0 && r.verdict !== "covered")
    paras.push(
      `The home charges ${pounds2(r.netFee)} and ${c}'s usual rate is ${pounds2(r.councilRate)}, a gap of ${pounds2(r.topUp)} a week (${money(r.topUp * 52)} a year). Once ${c} pays, someone else (usually family) has to agree to top that up, in writing, for as long as the stay lasts, or ${r.who} may have to move. ${c === "the council" ? "The council has to offer at least one suitable home at its rate. " : ""}Ask about this before choosing, not after.`,
    );

  if (r.inp.gifts === "yes")
    paras.push(
      `Money or property given away can be counted as if ${r.who} still had it ("deprivation of assets") if avoiding care fees was a significant reason, for example once care was likely. There's no fixed time limit. Gifts long before any care need usually aren't a problem. Be honest on the financial assessment form, and get advice if ${c} raises it.`,
    );

  return paras.join("\n\n");
}

export type Tile = { label: string; value: string; note: string };

export function tilesOf(r: CareRead): Tile[] {
  const t: Tile[] = [];
  t.push({
    label: "Counted capital",
    value: money(r.capitalLater),
    note:
      r.homeStatus === "protected"
        ? "home ignored: someone it protects lives there"
        : r.homeStatus === "twelve"
          ? "after the first 12 weeks, home included"
          : r.homeStatus === "counts"
            ? "home included, less 10% selling costs"
            : r.homeStatus === "temporary"
              ? "home ignored for a temporary stay"
              : "savings and investments",
  });
  if (r.fee) {
    if (r.verdict === "runway" || r.verdict === "covered")
      t.push({
        label: "From savings",
        value: r.burn > 0 ? pounds2(r.burn) : "£0",
        note: r.burn > 0 ? "a week while self-funding" : "income covers it",
      });
    else
      t.push({ label: "They'd pay", value: pounds2(r.contribution), note: "a week from income, roughly" });
  }
  if (r.verdict === "runway") t.push({ label: `Reaches ${money(r.rules.upper)}`, value: monthYear(r.reachOn), note: `in about ${spanText(r.weeks ?? 0)}` });
  else if (r.nhsPart > 0 && r.fee) t.push({ label: "Paid by the NHS", value: pounds2(r.nhsPart), note: r.nhsLabel });
  else if (r.verdict === "twelve") t.push({ label: "12 weeks end", value: r.twelveEnds ? letterDate(r.twelveEnds) : "12 weeks in", note: "ask for a deferred payment first" });
  return t;
}

export type Step = { title: string; body: string };

export function stepsOf(r: CareRead): Step[] {
  const s: Step[] = [];
  const c = r.rules.council;
  if (r.inp.stage === "hospital" && r.health !== "fasttrack")
    s.push({
      title: "Don't agree a permanent placement from the ward",
      body: `Ask whether ${r.where === "england" ? "reablement or intermediate care (free for up to six weeks in England)" : "reablement or a short-term placement"} comes first, and whether ${chcRoute(r) ? `${an(r.rules.chcName)} checklist has been done` : "the needs are health needs"}. Decisions made in a hurry to free a bed are hard to undo.`,
    });
  if (chcRoute(r) && r.health !== "none")
    s.push({
      title: r.health === "fasttrack" ? "Fast Track today" : "Ask for the checklist",
      body:
        r.health === "fasttrack"
          ? "A doctor or nurse completes the Fast Track tool. The NHS should arrange care within days."
          : `In writing, to the ward, GP or social worker. Ask for a copy and the reasons. If it's positive, a full assessment follows, and you can be there for it. If it's negative, you can ask for it to be looked at again.`,
    });
  s.push({
    title: `Ask ${c} for a needs assessment`,
    body:
      r.where === "scotland"
        ? "Even if paying your own way: it's what unlocks free personal care."
        : "Even if self-funding. It's free and it records what care is needed, which matters later.",
  });
  if (r.verdict === "council" || r.verdict === "twelve" || r.verdict === "rules")
    s.push({ title: "Ask for a financial assessment", body: "With bank statements, pension letters and any property details. Ask for the result and calculation in writing." });
  if (r.verdict === "twelve" || (r.verdict === "runway" && (r.homeStatus === "twelve" || r.homeStatus === "counts")))
    s.push({ title: r.homeStatus === "twelve" ? "Ask about a deferred payment" : "Ask about deferring the charge", body: `${r.homeStatus === "twelve" ? `Before ${r.twelveEnds ? letterDate(r.twelveEnds) : "the 12 weeks end"}.` : "So the house needn't be sold while they're alive."} It needs whoever can sign for ${them(r)}: ${r.inp.lpa === "yes" ? "the attorney can" : "a registered power of attorney, or a deputy"}.` });
  if (r.verdict === "runway") s.push({ title: `Write to ${c} by ${letterDate(r.tellOn)}`, body: `Savings reach ${money(r.rules.upper)} around ${letterDate(r.reachOn)}. Ask them to start the assessment now so funding starts on time.` });
  if (r.aaRate === 0 && (r.verdict === "runway" || r.verdict === "covered" || r.verdict === "twelve") && r.where !== "scotland")
    s.push({ title: "Claim Attendance Allowance", body: `Self-funders keep it: up to ${pounds2(AA_HIGHER)} a week, not means-tested, which slows how fast the savings fall.` });
  if (r.where === "scotland" && r.aaRate === 0 && r.verdict !== "council")
    s.push({ title: "Claim Pension Age Disability Payment", body: "Scotland's replacement for Attendance Allowance. Self-funders keep it." });
  return s;
}

export function checksOf(r: CareRead): string[] {
  const out: string[] = [];
  const c = r.rules.council;
  if (r.inp.lpa !== "yes" && !isYou(r))
    out.push(
      "No power of attorney? Nobody can sign a deferred payment, sell the house or manage savings in their sole name without one, or a court order. If they can still understand it, make one now.",
    );
  if (r.homeStatus === "protected" || r.inp.lives.includes("partner"))
    out.push(
      "A husband, wife or partner at home: only the person in care's money is assessed, not theirs. Joint accounts count as half each. Half of a private pension paid to them can be passed to the partner at home and ignored.",
    );
  out.push(
    `${c === "the council" ? "The council" : "The Trust"} can only charge on what it assesses. Ask for the calculation in writing, and check it against income, savings and the ${r.rules.peaName} (${pounds2(r.rules.pea)} a week).`,
  );
  if (r.inp.home === "owns" && r.homeStatus !== "protected")
    out.push("An empty home left by someone who's moved permanently into care is usually exempt from council tax. Ask the council.");
  if (r.verdict !== "covered")
    out.push("Pension Credit still works in a care home, and has no upper savings limit. Savings over £10,000 reduce it; they don't rule it out.");
  if (r.where === "england" || r.where === "wales")
    out.push(`Fees go up most Aprils. Rerun this then, and when savings change.`);
  if (r.health === "none" && chcRoute(r))
    out.push(`If health needs grow (a nurse needed, breathing, behaviour, falls), ask for the ${r.rules.chcName} checklist then. Needs are reviewed, not fixed.`);
  return out;
}

export type DateLine = { on: string; title: string; body: string };

export function remindersOf(r: CareRead): DateLine[] {
  const out: DateLine[] = [];
  if (r.twelveEnds && r.twelveEnds > r.today) {
    const ask = addDaysISO(r.twelveEnds, -28);
    out.push({
      on: ask > r.today ? ask : r.today,
      title: "Ask for a deferred payment agreement",
      body: `The 12-week property disregard ends on ${letterDate(r.twelveEnds)}. Have the deferred payment agreed before then.`,
    });
  }
  if (r.verdict === "runway" && r.tellOn) {
    out.push({
      on: r.tellOn,
      title: `Write to ${r.rules.council}: savings near ${money(r.rules.upper)}`,
      body: `Counted savings should reach ${money(r.rules.upper)} around ${letterDate(r.reachOn)}. Ask for a financial assessment now.`,
    });
    out.push({ on: r.reachOn, title: `Savings reach ${money(r.rules.upper)} (estimate)`, body: "Check funding has started, and tell the DWP if Attendance Allowance should stop." });
  }
  const april = `${Number(r.today.slice(0, 4)) + (r.today.slice(5) >= "04-06" ? 1 : 0)}-04-06`;
  if (r.fee) out.push({ on: april, title: "Care fees and pensions change", body: "Rerun the care home sums with the new fee, income and allowance." });
  return out.sort((a, b) => a.on.localeCompare(b.on));
}

export type Message = { id: string; title: string; note: string; text: string };

function signOff(r: CareRead): string {
  return isYou(r) ? "Yours sincerely,\n[Your name]" : `Yours sincerely,\n[Your name], ${r.inp.lpa === "yes" ? "attorney for" : "on behalf of"} [their full name]`;
}
function subj(r: CareRead): string {
  return isYou(r) ? "[Your full name], [date of birth], [address]" : "[Their full name], [date of birth], [address or ward]";
}

export function messagesOf(r: CareRead): Message[] {
  const out: Message[] = [];
  const c = r.rules.council;
  const nm = isYou(r) ? "me" : r.who === "they" ? "[their name]" : r.who;

  if (chcRoute(r) && r.health !== "none") {
    out.push({
      id: "chc",
      title: r.health === "fasttrack" ? `Asking for Fast Track ${r.rules.chcName}` : `Asking for the ${r.rules.chcName} checklist`,
      note: `To the ward manager or discharge team in hospital; otherwise the GP, district nurse or ${r.where === "wales" ? "health board" : "Integrated Care Board"} continuing healthcare team. Keep a copy.`,
      text: [
        `Re: ${subj(r)}`,
        "",
        "Dear [name],",
        "",
        r.health === "fasttrack"
          ? `${isYou(r) ? "My" : `${cap(nm)}'s`} condition is deteriorating rapidly and ${isYou(r) ? "I" : "they"} may be entering a terminal phase. Please complete the Fast Track Pathway Tool for ${r.rules.chcName} so that care can be arranged without delay.`
          : `Please carry out ${an(r.rules.chcName)} checklist for ${nm} before any decision about a long-term care home placement or funding is made.`,
        "",
        `${isYou(r) ? "My" : "Their"} needs include:`,
        ...(r.inp.needs.length
          ? r.inp.needs.map((n) => `- ${NEEDS.find((x) => x.id === n)?.label ?? n} [say what this looks like day to day, and how often]`)
          : ["- [what care is needed day and night, how often, and what happens without it]"]),
        "",
        `I'd like ${isYou(r) ? "to be" : "to be told when it will happen and to be"} present, and to have a copy of the completed checklist and the reasons for the outcome. If it is positive, please confirm when the full assessment will take place.`,
        "",
        signOff(r),
      ].join("\n"),
    });
  }

  const ask: string[] = [];
  ask.push(`- a needs assessment${r.where === "scotland" ? ", including for free personal care" : ""}${r.nursing && r.where === "england" ? ", and a referral for NHS-funded nursing care" : ""};`);
  if (r.verdict !== "covered" && r.verdict !== "runway") ask.push("- a financial assessment, with the calculation in writing;");
  if (r.homeStatus === "protected")
    ask.push(`- confirmation that the home is disregarded, because ${r.inp.lives.includes("partner") ? "my husband / wife / partner" : r.inp.lives.includes("child") ? "a child under 18 they're responsible for" : "a relative aged 60 or over (or disabled)"} lives there;`);
  if (r.homeStatus === "discretion") ask.push("- that you use your discretion to disregard the home, because [who lives there and why they have nowhere else];");
  if (r.homeStatus === "twelve") ask.push("- the 12-week property disregard from the date of the permanent move, and information about a deferred payment agreement;");
  if (r.homeStatus === "counts") ask.push("- whether you can defer the charge against the home rather than it being sold;");
  ask.push(`- your usual rate for a ${r.nursing ? "nursing" : "residential"} home, and the homes available at that rate.`);
  out.push({
    id: "council",
    title: `Asking ${c} for an assessment`,
    note: `To adult social care at ${c}. Email is fine; ask for a reference number.`,
    text: [
      `Re: ${subj(r)}`,
      "",
      "Dear Adult Social Care,",
      "",
      `${isYou(r) ? "I am" : `${cap(nm)} is`} ${r.inp.stage === "carehome" ? "living in" : r.inp.stage === "hospital" ? "in hospital and likely to need" : "likely to need"} a ${r.nursing ? "nursing" : "care"} home${r.inp.stage === "carehome" ? ` ([name of home])` : ""}. Please arrange:`,
      "",
      ...ask,
      "",
      r.inp.gifts === "yes" ? "I'll give full details of any gifts on the financial assessment form.\n" : "",
      `Please reply to the address below and confirm the date you received this request.`,
      "",
      signOff(r),
    ]
      .filter((l, i, a) => !(l === "" && a[i - 1] === ""))
      .join("\n"),
  });

  if (r.verdict === "runway") {
    out.push({
      id: "limit",
      title: `Telling ${c} the savings are nearly at the limit`,
      note: `Send on or before ${letterDate(r.tellOn)}. Councils commonly ask for about three months' notice.`,
      text: [
        `Re: ${subj(r)}`,
        "",
        "Dear Adult Social Care,",
        "",
        `${isYou(r) ? "I pay" : `${cap(nm)} pays`} the full fee at [name of home]. On current figures ${isYou(r) ? "my" : "their"} capital will fall to ${money(r.rules.upper)} around ${letterDate(r.reachOn)}.`,
        "",
        `Please start the financial assessment now so that ${c} takes over funding from the date the capital reaches the limit. I enclose recent bank statements and pension letters.`,
        "",
        r.topUp > 0
          ? `The home's fee is above your usual rate. Please tell me what you'll pay and what arrangements would be needed for a third-party top-up.\n`
          : "",
        signOff(r),
      ]
        .filter((l, i, a) => !(l === "" && a[i - 1] === ""))
        .join("\n"),
    });
  }
  return out;
}

export function keepList(r: CareRead): string[] {
  const out = [
    "The needs assessment and care plan",
    "The financial assessment, with the calculation",
    "Bank and savings statements (the council usually asks for a few months')",
    "Pension and benefit letters for this tax year",
    "The care home contract and fee letters",
  ];
  if (chcRoute(r) && r.health !== "none") out.splice(1, 0, `The ${r.rules.chcName} checklist and outcome`);
  if (r.inp.home === "owns") out.push("A recent valuation of the home");
  if (!isYou(r)) out.push("The power of attorney, or the court order");
  return out;
}

export function careRule(r: CareRead): string {
  if (r.health === "fasttrack" || r.health === "strong") return "Who should pay comes before how: health needs first, then the money.";
  if (r.homeStatus === "protected") return "The house doesn't count while someone it protects lives there. Nobody sells it to pay for care.";
  if (r.verdict === "runway") return `I write to ${r.rules.council} three months before the money reaches ${money(r.rules.upper)}, not after.`;
  if (r.verdict === "twelve") return "The 12 weeks are for agreeing a deferred payment, not for selling the house.";
  return "Ask who should pay before asking how much, and get every answer in writing.";
}

export function careSummary(r: CareRead): string {
  const lines = [`Paying for a care home: ${careHeadline(r)}`, "", careBody(r), ""];
  for (const t of tilesOf(r)) lines.push(`- ${t.label}: ${t.value} (${t.note})`);
  lines.push("");
  const steps = stepsOf(r);
  if (steps.length) {
    lines.push("Steps:");
    steps.forEach((s, i) => lines.push(`${i + 1}. ${s.title}. ${s.body}`));
    lines.push("");
  }
  lines.push("Worth knowing:");
  for (const c of checksOf(r)) lines.push(`- ${c}`);
  lines.push("");
  const rem = remindersOf(r);
  if (rem.length) {
    lines.push("Dates:");
    for (const d of rem) lines.push(`- ${letterDate(d.on)}: ${d.title}. ${d.body}`);
    lines.push("");
  }
  lines.push(
    `Rule: ${careRule(r)}`,
    "",
    `${r.rules.label} figures for 2026/27: upper limit ${money(r.rules.upper)}${r.rules.upper !== r.rules.lower ? `, lower ${money(r.rules.lower)}` : ""}, ${r.rules.peaName} ${pounds2(r.rules.pea)} a week. From https://bettereveryday.vercel.app/carehome. Not advice.`,
  );
  return lines.join("\n");
}

const WHERES: Exclude<Where, "">[] = ["england", "wales", "scotland", "ni"];
const STAGES: Exclude<Stage, "">[] = ["hospital", "home", "carehome"];
const KINDS: Exclude<Kind, "">[] = ["residential", "nursing", "unsure"];
const STAYS: Exclude<Stay, "">[] = ["permanent", "trial", "temporary"];
const HOMES: Exclude<Home, "">[] = ["owns", "none"];
const LIVES: Lives[] = ["partner", "relative", "child", "other", "nobody"];
const AAS: Exclude<Aa, "">[] = ["higher", "lower", "none"];
const NEED_IDS: Need[] = NEEDS.map((n) => n.id);
const YESNOS: Exclude<YesNo, "">[] = ["yes", "no"];

function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}
function str(v: unknown, max = 12): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}
function listOf<T extends string>(v: unknown, list: T[]): T[] {
  return Array.isArray(v) ? list.filter((x) => (v as unknown[]).includes(x)) : [];
}

export function parseCareInputs(raw: unknown): CareInputs {
  if (!raw || typeof raw !== "object") return BLANK_CARE;
  const v = raw as Record<string, unknown>;
  return {
    where: oneOf(v.where, WHERES),
    name: str(v.name, 30),
    self: v.self === true,
    stage: oneOf(v.stage, STAGES),
    kind: oneOf(v.kind, KINDS),
    stay: oneOf(v.stay, STAYS),
    needs: listOf(v.needs, NEED_IDS),
    fee: str(v.fee),
    savings: str(v.savings),
    income: str(v.income),
    aa: oneOf(v.aa, AAS),
    home: oneOf(v.home, HOMES),
    homeValue: str(v.homeValue),
    lives: listOf(v.lives, LIVES),
    gifts: oneOf(v.gifts, YESNOS),
    councilRate: str(v.councilRate),
    moveDate: typeof v.moveDate === "string" && isISODate(v.moveDate) ? v.moveDate : "",
    lpa: oneOf(v.lpa, YESNOS),
  };
}

/**
 * The worked example: Dad, 84, widowed, in England, owns his house (£240,000)
 * alone; £60,000 in savings; £330 a week from State Pension and a small works
 * pension; Attendance Allowance at the higher rate. Hospital after a fall;
 * the ward suggests a residential home at £1,250 a week. He needs two people
 * to move him and is very confused at night.
 */
export function careExample(): CareInputs {
  return {
    ...BLANK_CARE,
    where: "england",
    name: "Dad",
    stage: "hospital",
    kind: "residential",
    stay: "permanent",
    needs: ["moving", "cognition"],
    fee: "1250",
    savings: "60000",
    income: "330",
    aa: "higher",
    home: "owns",
    homeValue: "240000",
    lives: ["nobody"],
    gifts: "no",
    councilRate: "1050",
    lpa: "yes",
  };
}
