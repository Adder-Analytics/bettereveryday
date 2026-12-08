/**
 * The read behind "Universal Credit and Your Pay: Which Months Drop, and Is
 * the Extra Shift Worth It?" (/uc).
 *
 * Universal Credit is worked out over a monthly assessment period (AP), and
 * counts whatever pay lands inside it. Pay that comes every week, fortnight or
 * four weeks doesn't fit a month: four-weekly pay gives 13 paydays across 12
 * periods, so one period a year has two; weekly pay gives four periods a year
 * with five paydays; fortnightly gives two with three. In that period UC falls,
 * sometimes to nothing, and the drop arrives in the payment about a week after
 * the period ends, when the extra pay has usually been spent.
 *
 * The thing almost nobody is told: between the work allowance and zero, the
 * award is a straight line (it falls 55p for each £1 of take-home pay), so a
 * doubled month usually costs nothing over the year. The money isn't lost;
 * it's moved. The pay came early and the UC catches up. The tool shows that by
 * setting the year as paid against the same pay spread evenly, and says when
 * it doesn't hold:
 *
 *   - A month with less pay than the work allowance wastes some of it.
 *   - A month pushed to nil can close the claim (reclaim at once; within six
 *     months you keep your dates), and earnings more than £2,500 above the nil
 *     point carry into the next period (the surplus earnings rule).
 *   - Monthly pay moved by a weekend or bank holiday can put two salaries in
 *     one period. Since 16 November 2020 (after R (Johnson) v SSWP [2020] EWCA
 *     Civ 778) regulation 61 lets the DWP treat one as paid in the period it
 *     would normally have fallen in. The tool models it that way, and flags it
 *     so you can check the statement.
 *
 * Figures, 2026/27, monthly (from search results; gov.uk was DNS-blocked, see
 * docs/2026-12-01-session-notes.md):
 *   - Standard allowance: single under 25 £338.58, 25+ £424.90; couple both
 *     under 25 £528.34, one or both 25+ £666.97.
 *   - Child element £303.94 each (first child born before 6 April 2017
 *     £351.88). The two-child limit was removed from 6 April 2026.
 *   - LCWRA £217.26 for new assessments from 6 April 2026; £429.80 for those
 *     who had it before. Carer element £209.34.
 *   - Childcare 85% of costs, up to £1,071.09 (one child) or £1,836.16 (two
 *     or more).
 *   - Work allowance £427 with a housing element, £710 without; only for a
 *     claim with a child or limited capability for work. Taper 55%.
 *   - Capital: ignored to £6,000; £4.35 a month per £250 (or part) between
 *     £6,000 and £16,000; nothing over £16,000.
 *   - Surplus earnings threshold £2,500 to 31 March 2027 (DWP determination,
 *     January 2026).
 *   - Earned income is take-home pay as UC counts it: gross less income tax,
 *     National Insurance and pension contributions. Student loan repayments
 *     and other deductions are not taken off.
 *
 * Pure data and functions, no React. Not advice; the DWP decides.
 */

import { formatMoney, parseMoney } from "./worth";
import { addDaysISO, isISODate, letterDate, todayISO } from "./refund";

export { isISODate, letterDate, todayISO, addDaysISO };

export type YesNo = "" | "yes" | "no";
export type Source = "" | "statement" | "build";
export type Household = "" | "single" | "couple";
export type Lcw = "" | "no" | "new" | "protected";
export type Freq = "" | "weekly" | "fortnightly" | "fourweekly" | "monthly" | "lastworking" | "none";

export type Earner = {
  freq: Freq;
  /** Take-home pay as UC counts it, per payday. */
  pay: string;
  /** Next payday (for monthly: the usual date). */
  next: string;
};

export type UcInputs = {
  source: Source;
  household: Household;
  /** Statement: the total of the standard allowance and elements, before anything is taken off. */
  maxAmount: string;
  /** Statement: the award includes a housing element. */
  hasHousing: YesNo;
  /** Statement: a child on the claim, or limited capability for work. */
  hasWa: YesNo;
  /** Build: anyone 25 or over. */
  over25: YesNo;
  children: string;
  firstPre2017: YesNo;
  lcw: Lcw;
  carer: YesNo;
  /** Build: housing element a month (rent UC covers). */
  housing: string;
  /** Build: childcare paid a month. */
  childcare: string;
  /** Day of the month the assessment period starts. */
  apDay: string;
  you: Earner;
  partner: Earner;
  /** Other income UC counts, a month (Carer's Allowance, new-style JSA or ESA, some pensions). */
  other: string;
  savings: string;
  extraHours: string;
  hourly: string;
  taxpayer: YesNo;
};

const BLANK_EARNER: Earner = { freq: "", pay: "", next: "" };

export const BLANK_UC: UcInputs = {
  source: "",
  household: "",
  maxAmount: "",
  hasHousing: "",
  hasWa: "",
  over25: "",
  children: "",
  firstPre2017: "",
  lcw: "",
  carer: "",
  housing: "",
  childcare: "",
  apDay: "",
  you: BLANK_EARNER,
  partner: BLANK_EARNER,
  other: "",
  savings: "",
  extraHours: "",
  hourly: "",
  taxpayer: "",
};

// ---- 2026/27 figures, a month ----
export const STANDARD = { singleUnder25: 338.58, single25: 424.9, coupleUnder25: 528.34, couple25: 666.97 };
export const CHILD = 303.94;
export const CHILD_FIRST_PRE2017 = 351.88;
export const LCWRA_NEW = 217.26;
export const LCWRA_PROTECTED = 429.8;
export const CARER = 209.34;
export const CHILDCARE_RATE = 0.85;
export const CHILDCARE_MAX_ONE = 1071.09;
export const CHILDCARE_MAX_TWO = 1836.16;
export const WA_HOUSING = 427;
export const WA_NO_HOUSING = 710;
export const TAPER = 0.55;
export const CAPITAL_LOWER = 6000;
export const CAPITAL_UPPER = 16000;
export const TARIFF_PER_250 = 4.35;
export const SURPLUS_THRESHOLD = 2500;
/** Benefit cap earnings exemption, a month, from April 2026. */
export const CAP_EARNINGS = 881.23;
/** Tax and NI on extra pay for a basic-rate taxpayer. */
const TAX_NI = 0.28;
/** Assessment periods shown. */
export const PERIODS = 12;

/** Bank holidays in England and Wales, 2026 to 2028. */
export const BANK_HOLIDAYS = new Set([
  "2026-01-01", "2026-04-03", "2026-04-06", "2026-05-04", "2026-05-25", "2026-08-31", "2026-12-25", "2026-12-28",
  "2027-01-01", "2027-03-26", "2027-03-29", "2027-05-03", "2027-05-31", "2027-08-30", "2027-12-27", "2027-12-28",
  "2028-01-03", "2028-04-14", "2028-04-17", "2028-05-01", "2028-05-29", "2028-08-28", "2028-12-25", "2028-12-26",
]);

export const FREQ_NAME: Record<Exclude<Freq, "" | "none">, string> = {
  weekly: "weekly",
  fortnightly: "fortnightly",
  fourweekly: "every four weeks",
  monthly: "monthly",
  lastworking: "on the last working day of the month",
};

export function money(n: number): string {
  return formatMoney(Math.round(n), "£");
}

export function pounds2(n: number): string {
  return `£${n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function amt(raw: string): number {
  return parseMoney(raw) ?? 0;
}

function given(raw: string): boolean {
  return raw.trim() !== "" && parseMoney(raw) !== null;
}

function count(raw: string): number {
  const n = Number(raw.trim());
  return Number.isInteger(n) && n >= 0 && n <= 12 ? n : 0;
}

// ---- Dates ----

function iso(y: number, m: number, d: number): string {
  const p = (n: number) => String(n).padStart(2, "0");
  const dt = new Date(y, m, d);
  return `${dt.getFullYear()}-${p(dt.getMonth() + 1)}-${p(dt.getDate())}`;
}

function parts(s: string): [number, number, number] {
  const [y, m, d] = s.split("-").map(Number);
  return [y, m - 1, d];
}

function monthLen(y: number, m: number): number {
  return new Date(y, m + 1, 0).getDate();
}

/** The date in month m (0-based, may overflow) with day `day`, clamped to the month's end. */
function dayIn(y: number, m: number, day: number): string {
  const dt = new Date(y, m, 1);
  const yy = dt.getFullYear();
  const mm = dt.getMonth();
  return iso(yy, mm, Math.min(day, monthLen(yy, mm)));
}

function isWorkingDay(s: string): boolean {
  const [y, m, d] = parts(s);
  const wd = new Date(y, m, d).getDay();
  return wd !== 0 && wd !== 6 && !BANK_HOLIDAYS.has(s);
}

/** The date, or the working day before it if it falls on a weekend or bank holiday. */
export function workingDayOnOrBefore(s: string): string {
  let out = s;
  for (let i = 0; i < 7 && !isWorkingDay(out); i++) out = addDaysISO(out, -1);
  return out;
}

/** "14 Nov": short date for tables. */
export function shortDate(s: string): string {
  const [y, m, d] = parts(s);
  return new Date(y, m, d).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export function validDay(raw: string): number | null {
  const n = Number(raw.trim());
  return Number.isInteger(n) && n >= 1 && n <= 31 ? n : null;
}

// ---- The maximum amount ----

export type MaxPart = { label: string; value: number };

export function maxParts(inp: UcInputs): MaxPart[] {
  if (inp.source === "statement") return given(inp.maxAmount) ? [{ label: "From your statement", value: amt(inp.maxAmount) }] : [];
  if (inp.source !== "build" || !inp.household || !inp.over25) return [];
  const out: MaxPart[] = [];
  const couple = inp.household === "couple";
  const older = inp.over25 === "yes";
  out.push({
    label: `Standard allowance (${couple ? "couple" : "single"}, ${older ? "25 or over" : "under 25"})`,
    value: couple ? (older ? STANDARD.couple25 : STANDARD.coupleUnder25) : older ? STANDARD.single25 : STANDARD.singleUnder25,
  });
  const kids = count(inp.children);
  if (kids > 0) {
    const first = inp.firstPre2017 === "yes" ? CHILD_FIRST_PRE2017 : CHILD;
    out.push({ label: kids === 1 ? "Child element" : `Child elements (${kids})`, value: first + CHILD * (kids - 1) });
  }
  if (inp.lcw === "new") out.push({ label: "Limited capability for work and work-related activity", value: LCWRA_NEW });
  if (inp.lcw === "protected") out.push({ label: "Limited capability for work and work-related activity (before April 2026)", value: LCWRA_PROTECTED });
  if (inp.carer === "yes") out.push({ label: "Carer element", value: CARER });
  if (given(inp.housing) && amt(inp.housing) > 0) out.push({ label: "Housing element", value: amt(inp.housing) });
  if (given(inp.childcare) && amt(inp.childcare) > 0 && kids > 0) {
    const cap = kids >= 2 ? CHILDCARE_MAX_TWO : CHILDCARE_MAX_ONE;
    out.push({ label: "Childcare element (85%)", value: Math.min(cap, amt(inp.childcare) * CHILDCARE_RATE) });
  }
  return out;
}

function hasHousingOf(inp: UcInputs): boolean {
  if (inp.source === "statement") return inp.hasHousing === "yes";
  return given(inp.housing) && amt(inp.housing) > 0;
}

function hasWaOf(inp: UcInputs): boolean {
  if (inp.source === "statement") return inp.hasWa === "yes";
  return count(inp.children) > 0 || inp.lcw === "new" || inp.lcw === "protected";
}

export function workAllowanceOf(inp: UcInputs): number {
  if (!hasWaOf(inp)) return 0;
  return hasHousingOf(inp) ? WA_HOUSING : WA_NO_HOUSING;
}

export function tariffOf(savings: number): number {
  if (savings <= CAPITAL_LOWER) return 0;
  return Math.ceil((Math.min(savings, CAPITAL_UPPER) - CAPITAL_LOWER) / 250) * TARIFF_PER_250;
}

// ---- Assessment periods and paydays ----

export type Payday = {
  on: string;
  who: "you" | "partner";
  amount: number;
  /** Monthly pay moved by a weekend or bank holiday into another period, and counted where it would normally fall. */
  moved: boolean;
};

export type Period = {
  start: string;
  end: string;
  paidOn: string;
  paydays: Payday[];
  earnings: number;
  /** Surplus earnings carried in from the period before. */
  surplusIn: number;
  /** Surplus earnings carried on to the next period. */
  surplusOut: number;
  award: number;
  nil: boolean;
};

function periodsFrom(apDay: number, today: string, n: number): { start: string; end: string }[] {
  const [y, m] = parts(today);
  // The period containing today starts this month or last.
  let startMonth = m;
  if (dayIn(y, m, apDay) > today) startMonth = m - 1;
  const out: { start: string; end: string }[] = [];
  for (let i = 0; i < n; i++) {
    const start = dayIn(y, startMonth + i, apDay);
    const end = addDaysISO(dayIn(y, startMonth + i + 1, apDay), -1);
    out.push({ start, end });
  }
  return out;
}

function earnerReady(e: Earner): boolean {
  if (!e.freq || e.freq === "none") return false;
  if (!given(e.pay) || amt(e.pay) <= 0) return false;
  if (e.freq === "lastworking") return true;
  return isISODate(e.next);
}

/** Every payday in [from, to], with monthly pay placed in the period it would normally fall in. */
function paydaysOf(e: Earner, who: Payday["who"], from: string, to: string, periodIndex: (s: string) => number): Payday[] {
  if (!earnerReady(e)) return [];
  const amount = amt(e.pay);
  const out: Payday[] = [];
  if (e.freq === "weekly" || e.freq === "fortnightly" || e.freq === "fourweekly") {
    const step = e.freq === "weekly" ? 7 : e.freq === "fortnightly" ? 14 : 28;
    let d = e.next;
    while (d >= from) d = addDaysISO(d, -step);
    while (d < from) d = addDaysISO(d, step);
    for (; d <= to; d = addDaysISO(d, step)) out.push({ on: d, who, amount, moved: false });
    return out;
  }
  // Monthly: the nominal date each month, paid the working day before if it falls on a weekend or bank holiday.
  const [fy, fm] = parts(from);
  const day = e.freq === "lastworking" ? 31 : parts(e.next)[2];
  const raw: { on: string; nominal: string }[] = [];
  for (let i = -1; i <= PERIODS + 1; i++) {
    const nominal = dayIn(fy, fm + i, day);
    const on = workingDayOnOrBefore(nominal);
    if (on >= from && on <= to) raw.push({ on, nominal });
  }
  // Where two land in one period, count the moved one where it would normally have fallen (regulation 61).
  const byPeriod = new Map<number, number>();
  for (const r of raw) byPeriod.set(periodIndex(r.on), (byPeriod.get(periodIndex(r.on)) ?? 0) + 1);
  for (const r of raw) {
    const pi = periodIndex(r.on);
    const ni = periodIndex(r.nominal);
    const moved = (byPeriod.get(pi) ?? 0) > 1 && ni !== pi && ni >= 0;
    out.push({ on: r.on, who, amount, moved });
  }
  return out;
}

export type Verdict = "capital" | "toohigh" | "smooth" | "lumpy" | "nil";

export type SetAside = { from: string; amount: number; paidOn: string };

export type Extra = {
  hours: number;
  rate: number;
  grossMonth: number;
  taxMonth: number;
  netMonth: number;
  /** Part of the extra pay that falls inside unused work allowance. */
  sheltered: number;
  ucLoss: number;
  keepMonth: number;
  keepHour: number;
};

export type UcRead = {
  verdict: Verdict;
  max: number;
  parts: MaxPart[];
  wa: number;
  hasHousing: boolean;
  unearned: number;
  tariff: number;
  savings: number;
  periods: Period[];
  /** The median award: what a normal month pays. */
  usual: number;
  /** Periods paying noticeably less than usual. */
  low: Period[];
  lowest: Period;
  nilPeriods: Period[];
  surplusPeriods: Period[];
  movedPaydays: Payday[];
  yearActual: number;
  /** The same year's pay spread evenly over the periods. */
  yearEven: number;
  avgEarnings: number;
  /** Months where pay is under the work allowance, so some of it is wasted. */
  wastedAllowance: number;
  /** Take-home pay a month at which Universal Credit reaches nothing. */
  nilPoint: number;
  setAside: SetAside[];
  extra: Extra | null;
  /** Lowest period's earnings are under the benefit cap exemption. */
  capRisk: boolean;
  couple: boolean;
  partnerWorks: boolean;
};

export function ucReady(inp: UcInputs): boolean {
  if (!inp.source || !inp.household) return false;
  if (maxParts(inp).length === 0) return false;
  if (inp.source === "statement" && (!inp.hasHousing || !inp.hasWa)) return false;
  if (validDay(inp.apDay) === null) return false;
  return earnerReady(inp.you) || (inp.household === "couple" && earnerReady(inp.partner));
}

function awardFor(max: number, earnings: number, wa: number, unearned: number, tariff: number): number {
  return Math.max(0, max - TAPER * Math.max(0, earnings - wa) - unearned - tariff);
}

function median(xs: number[]): number {
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.floor((s.length - 1) / 2)];
}

export function readUc(inp: UcInputs, today = todayISO()): UcRead | null {
  if (!ucReady(inp)) return null;
  const parts = maxParts(inp);
  const max = parts.reduce((s, p) => s + p.value, 0);
  const wa = workAllowanceOf(inp);
  const unearned = amt(inp.other);
  const savings = amt(inp.savings);
  const tariff = tariffOf(savings);
  const couple = inp.household === "couple";
  const apDay = validDay(inp.apDay) as number;

  const spans = periodsFrom(apDay, today, PERIODS);
  const from = spans[0].start;
  const to = spans[spans.length - 1].end;
  const periodIndex = (s: string) => spans.findIndex((p) => s >= p.start && s <= p.end);
  const days = [
    ...paydaysOf(inp.you, "you", from, to, periodIndex),
    ...(couple ? paydaysOf(inp.partner, "partner", from, to, periodIndex) : []),
  ];

  // Place each payday: moved monthly pay goes to the period of its nominal date.
  const placed: Payday[][] = spans.map(() => []);
  for (const p of days) {
    let i = periodIndex(p.on);
    if (p.moved) i = Math.min(spans.length - 1, i + 1);
    if (i >= 0) placed[i].push(p);
  }

  const periods: Period[] = [];
  let carry = 0;
  for (let i = 0; i < spans.length; i++) {
    const earnings = placed[i].reduce((s, p) => s + p.amount, 0);
    const counted = earnings + carry;
    const award = awardFor(max, counted, wa, unearned, tariff);
    let surplusOut = 0;
    if (award === 0) {
      // Earnings at which the award reaches nil.
      const nilPoint = wa + Math.max(0, max - unearned - tariff) / TAPER;
      surplusOut = Math.max(0, counted - nilPoint - SURPLUS_THRESHOLD);
    }
    periods.push({
      start: spans[i].start,
      end: spans[i].end,
      paidOn: workingDayOnOrBefore(addDaysISO(spans[i].end, 7)),
      paydays: placed[i].sort((a, b) => (a.on < b.on ? -1 : 1)),
      earnings,
      surplusIn: carry,
      surplusOut,
      award,
      nil: award === 0,
    });
    carry = surplusOut;
  }

  const awards = periods.map((p) => p.award);
  const usual = median(awards);
  const low = periods.filter((p) => p.award < usual - 1);
  const lowest = periods.reduce((a, b) => (b.award < a.award ? b : a), periods[0]);
  const totalEarnings = periods.reduce((s, p) => s + p.earnings, 0);
  const avgEarnings = totalEarnings / periods.length;
  const yearActual = awards.reduce((s, a) => s + a, 0);
  const yearEven = awardFor(max, avgEarnings, wa, unearned, tariff) * periods.length;
  const wastedAllowance = periods.reduce((s, p) => s + Math.max(0, wa - p.earnings), 0);

  // Set aside the drop from the last payday inside each low period.
  const setAside: SetAside[] = low
    .filter((p) => p.paydays.length > 0)
    .map((p) => ({ from: p.paydays[p.paydays.length - 1].on, amount: usual - p.award, paidOn: p.paidOn }));

  let verdict: Verdict = low.length ? "lumpy" : "smooth";
  if (periods.some((p) => p.nil) && usual > 0) verdict = "nil";
  if (usual === 0) verdict = "toohigh";
  if (savings > CAPITAL_UPPER) verdict = "capital";

  // Extra hours.
  let extra: Extra | null = null;
  const hours = Number(inp.extraHours.trim());
  if (Number.isFinite(hours) && hours > 0 && given(inp.hourly) && amt(inp.hourly) > 0) {
    const rate = amt(inp.hourly);
    const grossMonth = (hours * rate * 52) / 12;
    const taxMonth = inp.taxpayer === "yes" ? grossMonth * TAX_NI : 0;
    const netMonth = grossMonth - taxMonth;
    const sheltered = Math.min(netMonth, Math.max(0, wa - avgEarnings));
    const usualAvgAward = awardFor(max, avgEarnings, wa, unearned, tariff);
    const ucLoss = Math.min(usualAvgAward, TAPER * (netMonth - sheltered));
    const keepMonth = netMonth - ucLoss;
    extra = {
      hours,
      rate,
      grossMonth,
      taxMonth,
      netMonth,
      sheltered,
      ucLoss,
      keepMonth,
      keepHour: keepMonth / ((hours * 52) / 12),
    };
  }

  return {
    verdict,
    max,
    parts,
    wa,
    hasHousing: hasHousingOf(inp),
    unearned,
    tariff,
    savings,
    periods,
    usual,
    low,
    lowest,
    nilPeriods: periods.filter((p) => p.nil),
    surplusPeriods: periods.filter((p) => p.surplusOut > 0),
    movedPaydays: days.filter((p) => p.moved),
    yearActual,
    yearEven,
    avgEarnings,
    wastedAllowance,
    nilPoint: wa + Math.max(0, max - unearned - tariff) / TAPER,
    setAside,
    extra,
    capRisk: inp.lcw !== "new" && inp.lcw !== "protected" && inp.carer !== "yes" && periods.some((p) => p.earnings < CAP_EARNINGS),
    couple,
    partnerWorks: couple && earnerReady(inp.partner),
  };
}

// ---- Words ----

function periodName(p: Period): string {
  return `${shortDate(p.start)} to ${shortDate(p.end)}`;
}

const WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

function numWord(n: number): string {
  return WORDS[n] ?? String(n);
}

function cap(w: string): string {
  return w ? `${w[0].toUpperCase()}${w.slice(1)}` : w;
}

function paydayWord(n: number): string {
  return `${numWord(n)} payday${n === 1 ? "" : "s"}`;
}

export function ucHeadline(read: UcRead): string {
  if (read.verdict === "capital")
    return `Savings over £16,000 rule out Universal Credit, whatever the pay.`;
  if (read.verdict === "toohigh")
    return `At this pay, Universal Credit comes to nothing in a normal month.`;
  if (read.verdict === "nil") {
    const p = read.nilPeriods[0];
    return `The payment on ${letterDate(p.paidOn)} could be nothing, and the claim may close. Plan for it now.`;
  }
  if (read.verdict === "lumpy") {
    const n = read.low.length;
    return `${cap(numWord(n))} month${n === 1 ? "" : "s"} in the next year ${n === 1 ? "pays" : "pay"} less. The lowest is about ${money(read.lowest.award)} on ${letterDate(read.lowest.paidOn)}, against a usual ${money(read.usual)}.`;
  }
  return `Your pay fits the assessment periods: about ${money(read.usual)} a month, no doubled months ahead.`;
}

export function ucBody(read: UcRead): string {
  if (read.verdict === "capital")
    return `Universal Credit isn't paid when a household has more than £16,000 in savings and investments (some things are ignored, like a home you live in and some compensation). Between £6,000 and £16,000, each £250 counts as £4.35 a month of income. If the savings are about to fall under £16,000, put the date in the calendar and claim then.`;
  const out: string[] = [];
  if (read.verdict === "toohigh") {
    out.push(
      `Universal Credit stops when take-home pay in a period reaches about ${money(read.nilPoint)}, and yours is above that most months. ${read.periods.some((p) => p.award > 0) ? "A month with less pay in it can still bring a payment, so keep the claim open if you can." : "If the claim closes, you can reclaim within six months and keep your dates if your pay drops, hours fall, or something changes, like a new child or rent rise."}`,
    );
    return out.join(" ");
  }
  if (read.low.length) {
    const p = read.lowest;
    out.push(
      `Universal Credit counts the pay that lands in each assessment period. From ${periodName(p)} there ${p.paydays.length === 1 ? "is" : "are"} ${paydayWord(p.paydays.length)}, so the award for that period, paid on ${letterDate(p.paidOn)}, drops to about ${money(p.award)}.`,
    );
    const diff = read.yearActual - read.yearEven;
    if (Math.abs(diff) < 12)
      out.push(
        `That isn't a cut. Over the year you get the same Universal Credit as you would if the same pay came in evenly, to within a few pounds: the extra pay came early and the UC catches up. The problem is timing, and the fix is to put some of the extra payday aside for the thin month.`,
      );
    else if (diff < 0)
      out.push(
        `Over the year this pattern costs about ${money(-diff)} against the same pay coming in evenly, ${read.wastedAllowance > 1 && read.wa > 0 ? "mostly because some months have less pay than your work allowance, so part of it goes unused" : "because a month hits nothing and the pay above that point isn't counted again"}. The rest is timing: set some of the extra payday aside.`,
      );
    else
      out.push(
        `Over the year you get about ${money(diff)} more than if the same pay came evenly: a month that hits nothing can't go lower, so the pay above that point isn't counted against you, unless it's big enough for the surplus earnings rule. Still, the thin month needs money put aside.`,
      );
  } else {
    out.push(
      `Each assessment period has the same pay in it, so each payment should be about the same: about ${money(read.usual)}. If one isn't, check the earnings figure on the statement against your payslips first.`,
    );
  }
  if (read.nilPeriods.length)
    out.push(
      `When an award comes to nothing because of earnings, the claim can close. If it does, reclaim straight away: within six months you keep your assessment period dates and don't start a new five-week wait. Some help that comes with UC can depend on getting a payment that month, so ask before it happens.`,
    );
  if (read.movedPaydays.length)
    out.push(
      `${read.movedPaydays.length === 1 ? "One monthly payday moves" : `${cap(numWord(read.movedPaydays.length))} monthly paydays move`} earlier for a weekend or bank holiday into the period before. The DWP should count it in the period it would normally have fallen in. This read assumes it does; check the statement.`,
    );
  return out.join(" ");
}

export type Tile = { label: string; value: string; note: string };

export function tilesOf(read: UcRead): Tile[] {
  if (read.verdict === "capital" || read.verdict === "toohigh") return [];
  const diff = read.yearActual - read.yearEven;
  return [
    { label: "A usual month", value: money(read.usual), note: `the middle of the next ${read.periods.length}` },
    {
      label: "The lowest month",
      value: money(read.lowest.award),
      note: `paid ${shortDate(read.lowest.paidOn)}`,
    },
    {
      label: "Over the year",
      value: Math.abs(diff) < 12 ? "Same" : diff < 0 ? `−${money(-diff)}` : `+${money(diff)}`,
      note: "against the same pay spread evenly",
    },
  ];
}

export function checksOf(read: UcRead): string[] {
  if (read.verdict === "capital") return [];
  const out: string[] = [];
  out.push(
    `Check every statement's earnings line against your payslips. The figure comes from your employer's payroll report (Real Time Information), and a late or wrong report, or one put in the wrong period, is common. If it's wrong, say so in your journal with the payslip, and ask for a mandatory reconsideration within a month of the statement.`,
  );
  if (read.wa > 0)
    out.push(
      `Your work allowance is ${money(read.wa)} a month: that much take-home pay in a period doesn't reduce your Universal Credit at all. After it, each £1 more reduces it by 55p, and it reaches nothing at about ${money(read.nilPoint)} of take-home pay in a period.`,
    );
  else
    out.push(
      `You don't get a work allowance (it needs a child on the claim, or limited capability for work), so every £1 of take-home pay reduces your Universal Credit by 55p. It reaches nothing at about ${money(read.nilPoint)} of take-home pay in a period.`,
    );
  if (read.surplusPeriods.length)
    out.push(
      `In ${periodName(read.surplusPeriods[0])} your earnings are more than £2,500 above the point where Universal Credit stops, so the excess is carried into the next period as surplus earnings. That rule only bites if you reclaim within six months; the £2,500 level is set to 31 March 2027.`,
    );
  if (read.nilPeriods.length) {
    out.push(
      `If you moved to Universal Credit from tax credits or another old benefit and have a transitional element, ask before a nil month how to keep it. There are rules for keeping it when earnings stop an award for a short time, but you have to reclaim quickly.`,
    );
    out.push(
      `Free prescriptions, dental treatment and sight tests in England on Universal Credit depend on your take-home pay in the last assessment period being under a limit. A doubled month can take you over it for that month: check with the NHS Business Services Authority before you rely on it.`,
    );
  }
  if (read.capRisk)
    out.push(
      `In a month where take-home pay is under £881.23 (adding a partner's), the benefit cap can apply, unless someone gets the limited capability for work element, the carer element, or PIP, DLA or Attendance Allowance. For nine months after earnings fall there's a grace period. This read doesn't apply the cap.`,
    );
  if (read.movedPaydays.length)
    out.push(
      `Monthly pay moved by a weekend or bank holiday: since November 2020 the DWP can count it in the period it would normally have fallen in (after the Johnson case at the Court of Appeal). It's meant to happen automatically. If your statement shows two salaries, ask in your journal.`,
    );
  out.push(
    `You can't change your assessment period dates, and employers rarely change paydays for one person. Asking can still be worth it if you're paid weekly or four-weekly and a monthly payday is possible.`,
  );
  out.push(
    `The figures change every April. Rerun this with the new rates in April 2027.`,
  );
  return out;
}

export type DateLine = { on: string; title: string; body: string };

export function remindersOf(read: UcRead, today: string): DateLine[] {
  if (read.verdict === "capital") return [];
  const out: DateLine[] = [];
  for (const s of read.setAside) {
    if (s.from >= today)
      out.push({
        on: s.from,
        title: `Put aside ${money(s.amount)} from today's pay`,
        body: `It covers the lower Universal Credit payment on ${letterDate(s.paidOn)}.`,
      });
    if (s.paidOn >= today)
      out.push({
        on: s.paidOn,
        title: `Lower Universal Credit payment, about ${money(s.amount)} less`,
        body: "Use what you put aside. Check the earnings on the statement against your payslips.",
      });
  }
  for (const p of read.nilPeriods)
    if (p.paidOn >= today)
      out.push({
        on: p.paidOn,
        title: "Universal Credit may be nothing this month",
        body: "If the claim closes, reclaim today in your online account: within six months you keep your dates.",
      });
  for (const p of read.periods)
    for (const d of p.paydays)
      if (d.moved && d.on >= today)
        out.push({
          on: addDaysISO(p.paidOn, 1),
          title: "Check the statement: moved payday",
          body: `Pay from ${letterDate(d.on)} should be counted in the period from ${letterDate(p.start)}. If it's counted twice, write in your journal.`,
        });
  const april = "2027-04-06";
  if (april >= today) out.push({ on: april, title: "New Universal Credit rates", body: "Rerun the Universal Credit and pay tool with the 2027/28 figures." });
  return out.sort((a, b) => (a.on < b.on ? -1 : 1));
}

export type Message = { id: string; title: string; note: string; text: string };

export function messagesOf(read: UcRead): Message[] {
  if (read.verdict === "capital") return [];
  const out: Message[] = [];
  const p = read.lowest;
  out.push({
    id: "earnings",
    title: "Journal message: the earnings figure is wrong",
    note: "Use this if a statement's earnings don't match your payslips. Attach the payslips. If it's not put right, ask for a mandatory reconsideration within a month.",
    text: [
      `My statement for the assessment period ${letterDate(p.start)} to ${letterDate(p.end)} shows earnings of £[amount on statement].`,
      ``,
      `My payslips for that period show take-home pay of £[amount], paid on [dates]. I've attached them.`,
      ``,
      `Please correct the earnings for this period and recalculate my award. If you can't, please treat this as a request for a mandatory reconsideration of the award for that period, and tell me what evidence you need.`,
    ].join("\n"),
  });
  if (read.movedPaydays.length) {
    const d = read.movedPaydays[0];
    out.push({
      id: "moved",
      title: "Journal message: two salaries in one period",
      note: "For monthly pay moved earlier by a weekend or bank holiday. Send it once the statement arrives, if it counts both.",
      text: [
        `I'm paid monthly. My pay due in the next assessment period was paid early, on ${letterDate(d.on)}, because the usual date fell on a weekend or bank holiday, so my statement counts two months' pay in one period.`,
        ``,
        `Under regulation 61 of the Universal Credit Regulations 2013, as amended in November 2020, please treat that payment as received in the assessment period it would normally have been paid in, and recalculate both periods.`,
        ``,
        `If you won't, please treat this as a request for a mandatory reconsideration.`,
      ].join("\n"),
    });
  }
  if (read.nilPeriods.length) {
    out.push({
      id: "nil",
      title: "Journal message: before a nil month",
      note: "Send it before the period starts, so the answer is on record.",
      text: [
        `I'm paid ${read.periods.some((x) => x.paydays.length >= 2) ? "more than once a month" : "on a pattern that"} puts extra pay in the assessment period from ${letterDate(read.nilPeriods[0].start)}, and I expect my award for that period to be nil.`,
        ``,
        `Please tell me: will my claim stay open, or will I need to reclaim? If I need to reclaim, I'd like to keep my assessment period and payment dates. Will a nil award affect any transitional element, or anything else that depends on my Universal Credit?`,
      ].join("\n"),
    });
  }
  return out;
}

export function keepList(read: UcRead): string[] {
  if (read.verdict === "capital") return ["Bank and savings statements, to show when the savings fall below £16,000."];
  return [
    "Every payslip, by date: the earnings on your statement come from your employer, and payslips are how you prove them wrong.",
    "Every Universal Credit statement, with the assessment period dates.",
    "A note of your assessment period start day and your paydays for the year.",
    ...(read.nilPeriods.length ? ["The date any claim closes, and the date you reclaim."] : []),
  ];
}

export function ucRule(read: UcRead): string {
  if (read.verdict === "capital") return "I recheck when the savings fall under £16,000.";
  if (read.low.length) return "The extra payday isn't extra money. I put the drop aside the day it lands, and check the statement against my payslips.";
  return "I check every statement's earnings against my payslips, and rerun this when my pay or hours change.";
}

export function ucSummary(read: UcRead, today = todayISO()): string {
  const lines: string[] = [];
  lines.push("UNIVERSAL CREDIT AND YOUR PAY");
  lines.push(ucHeadline(read));
  lines.push("");
  lines.push(ucBody(read));
  if (read.verdict !== "capital") {
    lines.push("");
    lines.push(`Maximum (before income is taken off): ${pounds2(read.max)} a month. Work allowance: ${money(read.wa)}.`);
    lines.push("");
    lines.push("THE NEXT 12 ASSESSMENT PERIODS");
    for (const p of read.periods)
      lines.push(`${periodName(p)}: ${paydayWord(p.paydays.length)}, earnings ${money(p.earnings)}, UC about ${money(p.award)}, paid ${shortDate(p.paidOn)}`);
    if (read.setAside.length) {
      lines.push("");
      lines.push("PUT ASIDE");
      for (const s of read.setAside) lines.push(`${letterDate(s.from)}: put aside ${money(s.amount)} for the payment on ${letterDate(s.paidOn)}`);
    }
    if (read.extra) {
      const e = read.extra;
      lines.push("");
      lines.push(
        `EXTRA HOURS: ${e.hours} a week at ${pounds2(e.rate)} is about ${money(e.grossMonth)} a month before tax, ${money(e.netMonth)} after. Universal Credit falls by about ${money(e.ucLoss)}, so you keep about ${money(e.keepMonth)} a month, ${pounds2(e.keepHour)} an hour.`,
      );
    }
    lines.push("");
    lines.push("WORTH KNOWING");
    for (const c of checksOf(read)) lines.push(`- ${c}`);
  }
  lines.push("");
  lines.push(`Your line: ${ucRule(read)}`);
  lines.push("");
  lines.push(`Worked out ${letterDate(today)} with 2026/27 rates. An estimate, not advice; the DWP decides.`);
  return lines.join("\n");
}

// ---- Storage ----

const FREQS: Freq[] = ["weekly", "fortnightly", "fourweekly", "monthly", "lastworking", "none"];

function pick<T extends string>(v: unknown, allowed: readonly T[]): T | "" {
  return typeof v === "string" && (allowed as readonly string[]).includes(v) ? (v as T) : "";
}

function str(v: unknown, max = 40): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

function parseEarner(raw: unknown): Earner {
  const o = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  return { freq: pick(o.freq, FREQS), pay: str(o.pay), next: str(o.next, 10) };
}

export function parseUcInputs(raw: unknown): UcInputs {
  const o = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const yn = (v: unknown) => pick(v, ["yes", "no"] as const);
  return {
    source: pick(o.source, ["statement", "build"] as const),
    household: pick(o.household, ["single", "couple"] as const),
    maxAmount: str(o.maxAmount),
    hasHousing: yn(o.hasHousing),
    hasWa: yn(o.hasWa),
    over25: yn(o.over25),
    children: str(o.children, 2),
    firstPre2017: yn(o.firstPre2017),
    lcw: pick(o.lcw, ["no", "new", "protected"] as const),
    carer: yn(o.carer),
    housing: str(o.housing),
    childcare: str(o.childcare),
    apDay: str(o.apDay, 2),
    you: parseEarner(o.you),
    partner: parseEarner(o.partner),
    other: str(o.other),
    savings: str(o.savings),
    extraHours: str(o.extraHours, 5),
    hourly: str(o.hourly),
    taxpayer: yn(o.taxpayer),
  };
}

/**
 * The worked example: a single parent of one, renting, paid every four weeks.
 * Dates are set from today so the example always shows a doubled month ahead.
 */
export function ucExample(today = todayISO()): UcInputs {
  return {
    ...BLANK_UC,
    source: "build",
    household: "single",
    over25: "yes",
    children: "1",
    firstPre2017: "no",
    lcw: "no",
    carer: "no",
    housing: "650",
    childcare: "",
    apDay: "14",
    you: { freq: "fourweekly", pay: "1050", next: addDaysISO(today, 3) },
    other: "",
    savings: "",
    extraHours: "4",
    hourly: "12.71",
    taxpayer: "yes",
  };
}
