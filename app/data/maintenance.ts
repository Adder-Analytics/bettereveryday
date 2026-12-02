/**
 * The read behind "Child Maintenance: What's the Fair Figure, and Do You Need
 * the CMS?" (/maintenance).
 *
 * Most separated parents never open a Child Maintenance Service case. They
 * agree something between themselves, often a round number picked in a hard
 * week, and argue about it for years. But every private arrangement is struck
 * in the shadow of the statutory formula (Mnookin and Kornhauser, "Bargaining
 * in the Shadow of the Law", 1979): either parent can walk to the CMS, so the
 * figure the CMS would set is the figure a private deal has to beat for both
 * of them. The tool computes that figure, shows where the overnight-stay
 * bands (notches) sit, prices the ways to pay, and writes the agreement.
 *
 * The 2012 scheme (Child Support Act 1991, Schedule 1; the Child Support
 * Maintenance Calculation Regulations 2012), as searched in December 2026.
 * gov.uk, nidirect and legislation.gov.uk were DNS-blocked from where this was
 * written, so the figures come from search results quoting them:
 *
 *   - Income: the paying parent's gross weekly income (the CMS starts from
 *     HMRC's figure for the latest tax year; if current income is 25% or more
 *     above or below, it uses current income). Pension contributions reduce
 *     it. The receiving parent's income never counts.
 *   - Nil rate: under £7 a week (and other cases: under 16, in prison...).
 *   - Flat rate £7 a week: income £100 a week or less, or the paying parent
 *     (or partner) gets a qualifying benefit.
 *   - Reduced rate, income over £100 and under £200: £7 + T% of income over
 *     £100. T by qualifying children (1, 2, 3+) and relevant other children
 *     (0, 1, 2, 3+): 17 / 14.1 / 13.2 / 12.4; 25 / 21.2 / 19.9 / 18.9;
 *     31 / 26.4 / 24.9 / 23.8 (regulation 43 as substituted by SI 2013/1654;
 *     several sources agree on all but the 3+ other-children column, which
 *     one source gave; verify).
 *   - Basic rate, £200 and over: income first reduced by 11% / 14% / 16% for
 *     1 / 2 / 3+ relevant other children (children the paying parent lives
 *     with and gets Child Benefit for, their own or a partner's); then 12% /
 *     16% / 19% of the first £800 for 1 / 2 / 3+ qualifying children, and
 *     9% / 12% / 15% of the rest up to £3,000 a week (basic plus). Income over
 *     £3,000 a week is ignored (a variation can reach it).
 *   - More than one receiving parent: the amount is shared by the number of
 *     qualifying children with each.
 *   - Shared care (overnight stays with the paying parent a year): 52–103
 *     cuts it by 1/7, 104–155 by 2/7, 156–174 by 3/7, 175+ by 1/2 plus £7 a
 *     week for each child in that band. It can't go below £7 a week. On the
 *     flat rate because of a benefit, 52+ nights takes that child to nil; on
 *     the flat rate for low income without a benefit, nights don't change it.
 *     If parents agree there's shared care but not how much, the CMS assumes
 *     52 nights.
 *   - Fees: no application fee since 26 February 2024. Direct Pay (the CMS
 *     works out the figure, parents pay each other) is free. Collect and Pay:
 *     20% on top for the paying parent, 4% off for the receiving parent. The
 *     June 2025 consultation response said Direct Pay will go and every case
 *     will be collected, with a 2% fee for parents who pay on time and 20%
 *     for those who don't; it needs legislation, and one source puts it at
 *     2027–28. Not in force.
 *   - Benefits: child maintenance received is ignored for Universal Credit and
 *     other benefits.
 *   - It ends at 16, or at 20 if the child stays in full-time non-advanced
 *     education (A levels, T levels, Highers; not a degree) or approved
 *     training. Scotland draws the line at SCQF level 7 with exceptions.
 *   - From memory, not verified: variations for special expenses (contact
 *     costs, boarding school, debts of the relationship, a mortgage on the
 *     home the children live in) and additional income (unearned income of
 *     £2,500 a year or more; income diverted to avoid maintenance); a child
 *     of 12 or over in Scotland can apply themselves.
 *
 * Northern Ireland has its own Child Maintenance Service with the same rates;
 * the tool runs the same formula there and points to nidirect.
 *
 * Not legal advice. Pure data and functions, no React, so the read can be
 * checked by a script.
 */

import { parseMoney } from "./worth";
import { actDate, addDaysISO, isISODate, letterDate, todayISO } from "./refund";

export { actDate, isISODate, letterDate, todayISO };

export type CmRole = "" | "pay" | "receive" | "both";
export type CmRegion = "" | "gb" | "ni";
export type CmBasis = "" | "earn" | "benefits";
export type CmPeriod = "year" | "month" | "week";
export type CmStage = "" | "none" | "family" | "direct" | "collect";
export type CmYesNo = "" | "yes" | "no";

export type CmInputs = {
  /** A few words about it. Carried between tools. */
  what: string;
  role: CmRole;
  region: CmRegion;
  stage: CmStage;
  /** The paying parent: earning, or on a qualifying benefit. */
  basis: CmBasis;
  gross: string;
  period: CmPeriod;
  /** Pension contributions in the same period, if not already off the gross. */
  pension: string;
  /** Children this arrangement is for. */
  here: string;
  /** Children the paying parent lives with (their own or a partner's). */
  others: string;
  /** The paying parent's other children, living with another parent. */
  elsewhere: string;
  /** Nights a year the children stay with the paying parent. */
  nights: string;
  /** Does the receiving parent get Universal Credit or another benefit? */
  receiverBenefits: CmYesNo;
  /** Dates of birth of the children this arrangement is for. */
  births: string[];
  /** What's being paid now, a month, if anything. */
  now: string;
};

export const BLANK_CM: CmInputs = {
  what: "",
  role: "",
  region: "",
  stage: "",
  basis: "",
  gross: "",
  period: "year",
  pension: "",
  here: "1",
  others: "0",
  elsewhere: "0",
  nights: "",
  receiverBenefits: "",
  births: [],
  now: "",
};

export const FLAT = 7;
export const NIL_BELOW = 7;
export const REDUCED_FROM = 100;
export const BASIC_FROM = 200;
export const BASIC_BAND = 800;
export const CAP = 3000;
export const CP_PAYER = 0.2;
export const CP_RECEIVER = 0.04;
export const REFORM_FEE = 0.02;
export const CHANGE_TRIGGER = 0.25;
export const ASSUMED_NIGHTS = 52;

/** T for the reduced rate: [qualifying children 1, 2, 3+][relevant other children 0, 1, 2, 3+]. */
const T: number[][] = [
  [0.17, 0.141, 0.132, 0.124],
  [0.25, 0.212, 0.199, 0.189],
  [0.31, 0.264, 0.249, 0.238],
];
const ROC_CUT = [0, 0.11, 0.14, 0.16];
const BASIC = [0.12, 0.16, 0.19];
const BASIC_PLUS = [0.09, 0.12, 0.15];

export type CmBand = { id: number; from: number; to: number | null; cut: number; label: string };

export const BANDS: CmBand[] = [
  { id: 0, from: 0, to: 51, cut: 0, label: "Fewer than 52 nights" },
  { id: 1, from: 52, to: 103, cut: 1 / 7, label: "52 to 103 nights" },
  { id: 2, from: 104, to: 155, cut: 2 / 7, label: "104 to 155 nights" },
  { id: 3, from: 156, to: 174, cut: 3 / 7, label: "156 to 174 nights" },
  { id: 4, from: 175, to: null, cut: 1 / 2, label: "175 nights or more" },
];

/** Patterns people describe, as nights a year. */
export const PATTERNS: { nights: number; label: string }[] = [
  { nights: 0, label: "No overnight stays, or daytime only" },
  { nights: 26, label: "One night a fortnight" },
  { nights: 52, label: "Every other weekend (two nights a fortnight)" },
  { nights: 78, label: "Every other weekend, and a night in the other week" },
  { nights: 104, label: "Every weekend, or every other weekend plus a night every week" },
  { nights: 156, label: "Three nights a week" },
  { nights: 182, label: "Week on, week off" },
];

export function bandFor(nights: number): CmBand {
  for (let i = BANDS.length - 1; i >= 0; i--) if (nights >= BANDS[i].from) return BANDS[i];
  return BANDS[0];
}

export type CmRate = "nil" | "flat" | "reduced" | "basic" | "basicplus";
export type CmStep = { label: string; value: string };

export type CmRead = {
  region: "gb" | "ni";
  rate: CmRate;
  /** Gross weekly income after pension, before the cap. */
  gwi: number | null;
  here: number;
  others: number;
  elsewhere: number;
  nights: number;
  nightsGiven: boolean;
  band: CmBand;
  /** Weekly liability for all qualifying children, before shared care. */
  liability: number;
  /** This family's share, before shared care. */
  share: number;
  /** What this family's children get, a week. */
  weekly: number;
  monthly: number;
  yearly: number;
  steps: CmStep[];
  /** The weekly figure at every nights band, everything else the same. */
  ladder: { band: CmBand; weekly: number }[];
  /** Nights more a year to reach the next band, and the weekly figure there. */
  next: { more: number; band: CmBand; weekly: number } | null;
  /** Nights fewer to drop to the band below, and the weekly figure there. */
  prev: { fewer: number; band: CmBand; weekly: number } | null;
  /** Collect and Pay, today: what the payer pays and the receiver gets, a month. */
  cpPays: number;
  cpGets: number;
  /** What's paid now, a month, if given; and the gap to the figure. */
  now: number | null;
  /** Each child's 16th and 20th, and the weekly figure once they've left. */
  timeline: CmEnd[];
};

export type CmEnd = { child: number; at16: string; at20: string; weeklyAfter: number; monthlyAfter: number };

const CUR = "£";

export function money(n: number): string {
  const r = Math.round(n * 100) / 100;
  return Number.isInteger(r)
    ? `${CUR}${r.toLocaleString("en-GB")}`
    : `${CUR}${r.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function whole(n: number): string {
  return money(Math.round(n));
}

/** Weekly to monthly, the way the CMS converts: ×52÷12. */
export function toMonthly(weekly: number): number {
  return (weekly * 52) / 12;
}

function toWeekly(n: number, period: CmPeriod): number {
  return period === "week" ? n : period === "month" ? (n * 12) / 52 : n / 52;
}

function count(raw: string, max: number): number {
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) ? Math.max(0, Math.min(max, n)) : 0;
}

function idx3(n: number): number {
  return Math.max(0, Math.min(2, n - 1));
}

/** The liability for all qualifying children, before shared care and sharing between receiving parents. */
export function baseLiability(
  gwi: number | null,
  onBenefits: boolean,
  qc: number,
  roc: number,
): { rate: CmRate; weekly: number; steps: CmStep[] } {
  const steps: CmStep[] = [];
  const q = idx3(qc);
  const r = Math.max(0, Math.min(3, roc));
  if (onBenefits) {
    steps.push({ label: "On a qualifying benefit: the flat rate", value: `${money(FLAT)} a week` });
    return { rate: "flat", weekly: FLAT, steps };
  }
  if (gwi === null) return { rate: "flat", weekly: FLAT, steps };
  if (gwi < NIL_BELOW) {
    steps.push({ label: `Income under ${money(NIL_BELOW)} a week: the nil rate`, value: money(0) });
    return { rate: "nil", weekly: 0, steps };
  }
  if (gwi <= REDUCED_FROM) {
    steps.push({ label: `Income ${money(REDUCED_FROM)} a week or less: the flat rate`, value: `${money(FLAT)} a week` });
    return { rate: "flat", weekly: FLAT, steps };
  }
  if (gwi < BASIC_FROM) {
    const t = T[q][r];
    const w = FLAT + t * (gwi - REDUCED_FROM);
    steps.push({
      label: `Reduced rate: ${money(FLAT)}, plus ${(t * 100).toFixed(1).replace(/\.0$/, "")}% of the ${money(gwi - REDUCED_FROM)} over ${money(REDUCED_FROM)}`,
      value: `${money(w)} a week`,
    });
    return { rate: "reduced", weekly: w, steps };
  }
  let inc = gwi;
  if (inc > CAP) {
    steps.push({ label: `Income over ${money(CAP)} a week is ignored`, value: `${money(CAP)} a week` });
    inc = CAP;
  }
  if (r > 0) {
    const cut = ROC_CUT[r];
    inc = inc * (1 - cut);
    steps.push({
      label: `Less ${Math.round(cut * 100)}% for ${r === 3 ? "three or more children" : r === 1 ? "the child" : "the two children"} living with the paying parent`,
      value: `${money(inc)} a week`,
    });
  }
  const first = Math.min(inc, BASIC_BAND);
  const rest = Math.max(0, inc - BASIC_BAND);
  const w = first * BASIC[q] + rest * BASIC_PLUS[q];
  const kids = qc >= 3 ? "three or more children" : qc === 2 ? "two children" : "one child";
  steps.push({
    label: `Basic rate for ${kids}: ${Math.round(BASIC[q] * 100)}% of ${rest > 0 ? `the first ${money(BASIC_BAND)}` : money(first)}`,
    value: `${money(first * BASIC[q])} a week`,
  });
  if (rest > 0)
    steps.push({
      label: `Basic plus: ${Math.round(BASIC_PLUS[q] * 100)}% of the ${money(rest)} above ${money(BASIC_BAND)}`,
      value: `${money(rest * BASIC_PLUS[q])} a week`,
    });
  return { rate: rest > 0 ? "basicplus" : "basic", weekly: w, steps };
}

/** This family's weekly figure after shared care, from its share of the liability. */
export function afterNights(share: number, rate: CmRate, onBenefits: boolean, here: number, band: CmBand, shareOfAll: number): number {
  if (rate === "nil") return 0;
  if (rate === "flat") {
    if (onBenefits && band.id > 0) return 0;
    return share;
  }
  let w = share * (1 - band.cut);
  if (band.id === 4) w -= FLAT * here;
  const floor = FLAT * shareOfAll;
  return Math.max(floor, w);
}

export function readMaintenance(inp: CmInputs, today = todayISO()): CmRead | null {
  if ((inp.region !== "gb" && inp.region !== "ni") || !inp.role || !inp.basis) return null;
  const here = Math.max(1, count(inp.here, 6));
  const others = count(inp.others, 3);
  const elsewhere = count(inp.elsewhere, 6);
  const onBenefits = inp.basis === "benefits";
  let gwi: number | null = null;
  const steps: CmStep[] = [];
  if (!onBenefits) {
    const gross = parseMoney(inp.gross);
    if (gross === null) return null;
    const pension = parseMoney(inp.pension) ?? 0;
    const g = toWeekly(gross, inp.period);
    const p = toWeekly(pension, inp.period);
    gwi = Math.max(0, g - p);
    steps.push({ label: "Gross income, a week (before tax and National Insurance)", value: money(g) });
    if (p > 0) steps.push({ label: "Less pension contributions", value: `${money(gwi)} a week` });
  }
  const qc = here + elsewhere;
  const base = baseLiability(gwi, onBenefits, qc, others);
  steps.push(...base.steps);
  const shareOfAll = here / qc;
  const share = base.weekly * shareOfAll;
  if (elsewhere > 0)
    steps.push({
      label: `Shared with the paying parent's other ${elsewhere === 1 ? "child" : "children"}: ${here} of ${qc}`,
      value: `${money(share)} a week`,
    });
  const nightsRaw = Number.parseInt(inp.nights, 10);
  const nightsGiven = Number.isFinite(nightsRaw) && inp.nights.trim() !== "";
  const nights = nightsGiven ? Math.max(0, Math.min(366, nightsRaw)) : 0;
  const band = bandFor(nights);
  const weekly = afterNights(share, base.rate, onBenefits, here, band, shareOfAll);
  if (band.id > 0 && base.rate !== "nil") {
    if (base.rate === "flat")
      steps.push({
        label: onBenefits ? `${band.label} on the flat rate: nothing for these children` : `${band.label}: the flat rate isn't reduced for nights unless it's paid because of a benefit`,
        value: `${money(weekly)} a week`,
      });
    else
      steps.push({
        label: `${band.label}: less ${band.id === 4 ? "half, and £7 for each child" : `${band.id}/7`}${weekly <= FLAT * shareOfAll + 0.001 ? `, but not below ${money(FLAT * shareOfAll)}` : ""}`,
        value: `${money(weekly)} a week`,
      });
  }
  const ladder = BANDS.map((b) => ({ band: b, weekly: afterNights(share, base.rate, onBenefits, here, b, shareOfAll) }));
  const nb = BANDS[band.id + 1];
  const pb = band.id > 0 ? BANDS[band.id - 1] : null;
  const next = nb ? { more: nb.from - nights, band: nb, weekly: ladder[nb.id].weekly } : null;
  const prev = pb && nightsGiven ? { fewer: nights - (pb.to ?? 0), band: pb, weekly: ladder[pb.id].weekly } : null;

  // When each child turns 16 and 20, and what the figure becomes once the eldest still counted leaves.
  const births = inp.births.slice(0, here).filter(isISODate).sort();
  const timeline: CmEnd[] = [];
  births.forEach((b, i) => {
    const at16 = birthday(b, 16);
    const at20 = birthday(b, 20);
    if (at20 < today) return;
    const left = here - (i + 1);
    let wAfter = 0;
    if (left > 0) {
      const qc2 = left + elsewhere;
      const base2 = baseLiability(gwi, onBenefits, qc2, others);
      const s2 = left / qc2;
      wAfter = afterNights(base2.weekly * s2, base2.rate, onBenefits, left, band, s2);
    }
    timeline.push({ child: i + 1, at16, at20, weeklyAfter: wAfter, monthlyAfter: toMonthly(wAfter) });
  });

  const monthly = toMonthly(weekly);
  return {
    region: inp.region,
    rate: base.rate,
    gwi,
    here,
    others,
    elsewhere,
    nights,
    nightsGiven,
    band,
    liability: base.weekly,
    share,
    weekly,
    monthly,
    yearly: weekly * 52,
    steps,
    ladder,
    next,
    prev,
    cpPays: monthly * (1 + CP_PAYER),
    cpGets: monthly * (1 - CP_RECEIVER),
    now: parseMoney(inp.now),
    timeline,
  };
}

function birthday(iso: string, years: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const p = (n: number) => String(n).padStart(2, "0");
  // 29 February birthdays fall on 28 February in a non-leap year for this purpose.
  const leap = (yy: number) => (yy % 4 === 0 && yy % 100 !== 0) || yy % 400 === 0;
  const dd = m === 2 && d === 29 && !leap(y + years) ? 28 : d;
  return `${y + years}-${p(m)}-${p(dd)}`;
}

function kidsWord(n: number): string {
  return n === 1 ? "the child" : n === 2 ? "both children" : `all ${n === 3 ? "three" : n === 4 ? "four" : n === 5 ? "five" : "six"} children`;
}

function rateName(r: CmRate): string {
  switch (r) {
    case "nil":
      return "the nil rate";
    case "flat":
      return "the flat rate";
    case "reduced":
      return "the reduced rate";
    case "basic":
      return "the basic rate";
    case "basicplus":
      return "the basic plus rate";
  }
}

export function cmHeadline(inp: CmInputs, read: CmRead): string {
  const fig = `${money(read.weekly)} a week (${whole(read.monthly)} a month)`;
  if (read.weekly === 0)
    return read.rate === "nil"
      ? "On this income the CMS would set nothing for now. That changes when the income does."
      : "With the children staying 52 nights or more, the flat rate drops to nothing for them.";
  const gap =
    read.now !== null && read.now > 0 && Math.abs(read.now - read.monthly) >= 10
      ? read.now < read.monthly
        ? ` That's ${whole(read.monthly - read.now)} a month more than the ${whole(read.now)} paid now.`
        : ` That's ${whole(read.now - read.monthly)} a month less than the ${whole(read.now)} paid now.`
      : "";
  switch (inp.role) {
    case "pay":
      return `The CMS would put it at about ${fig}.${gap}`;
    case "receive":
      return `The CMS would expect about ${fig} for ${kidsWord(read.here)}.${gap}`;
    default:
      return `A starting figure you can both check: about ${fig}.${gap}`;
  }
}

export function cmBody(inp: CmInputs, read: CmRead): string {
  const parts: string[] = [];
  if (read.rate === "flat" && inp.basis === "benefits")
    parts.push(
      `On a qualifying benefit (Universal Credit, JSA, ESA, Pension Credit, the State Pension and others), the paying parent pays the flat rate, ${money(FLAT)} a week, whatever the number of children${read.elsewhere ? ", shared between the families" : ""}. With Universal Credit it's usually taken from the payment.`,
    );
  else if (read.rate === "flat")
    parts.push(`At ${money(REDUCED_FROM)} a week or less, the paying parent pays the flat rate: ${money(FLAT)} a week.`);
  else if (read.rate === "nil") parts.push(`Under ${money(NIL_BELOW)} a week of income, the CMS sets nothing.`);
  else
    parts.push(
      `That's ${rateName(read.rate)}, worked out from the paying parent's gross income only; the other parent's income never counts. ${
        read.rate === "reduced"
          ? `Between ${money(REDUCED_FROM)} and ${money(BASIC_FROM)} a week it rises gently from ${money(FLAT)}.`
          : `It's a share of income: ${read.here + read.elsewhere >= 3 ? "19%" : read.here + read.elsewhere === 2 ? "16%" : "12%"} of the first ${money(BASIC_BAND)} a week after any cut for children at home, less above that.`
      }`,
    );
  if (read.band.id > 0 && read.rate !== "nil" && read.rate !== "flat")
    parts.push(
      `Overnight stays move it: ${read.nights} nights a year is the ${read.band.label.toLowerCase()} band, which takes off ${read.band.id === 4 ? "half, plus £7 a week for each child" : `${read.band.id}/7`}. Only nights count, not days.`,
    );
  else if (!read.nightsGiven && read.rate !== "nil" && read.rate !== "flat")
    parts.push("If the children stay overnight with the paying parent at least 52 nights a year, it comes down. Add the nights to see by how much.");
  if (inp.receiverBenefits === "yes")
    parts.push(
      "Child maintenance is ignored for Universal Credit and other benefits, so every pound paid reaches the children's home in full. Earnings lose 55p in the pound to the taper; maintenance loses nothing.",
    );
  if (inp.stage === "none" || inp.stage === "family" || inp.stage === "")
    parts.push(
      "You don't have to use the CMS to use its figure. Most parents agree privately, with no fees and no forms, and the CMS stays there if it stops working. Writing it down is what keeps it working.",
    );
  if (inp.stage === "collect")
    parts.push(
      `Collect and Pay costs ${Math.round(CP_PAYER * 100)}% on top for the paying parent and ${Math.round(CP_RECEIVER * 100)}% off for the receiving parent: on this figure, ${whole(read.cpPays - read.monthly)} and ${whole(read.monthly - read.cpGets)} a month that reach neither home. After 12 months of paying on time, you can ask to move to Direct Pay, which is free.`,
    );
  return parts.join(" ");
}

export function cmPayWays(read: CmRead): { id: string; title: string; pays: number; gets: number; note: string }[] {
  const m = read.monthly;
  return [
    {
      id: "family",
      title: "Between you (a family-based arrangement)",
      pays: m,
      gets: m,
      note: "No fees and no forms. You can use the CMS figure or agree your own, and change it together. Nobody enforces it, so write it down.",
    },
    {
      id: "direct",
      title: "CMS works it out, you pay each other (Direct Pay)",
      pays: m,
      gets: m,
      note: "No fees. The CMS sets the amount and reviews it each year; if payments stop, the receiving parent can ask to switch to Collect and Pay. No application fee since February 2024.",
    },
    {
      id: "collect",
      title: "CMS collects and passes it on (Collect and Pay)",
      pays: read.cpPays,
      gets: read.cpGets,
      note: `${Math.round(CP_PAYER * 100)}% on top for the paying parent, ${Math.round(CP_RECEIVER * 100)}% off for the receiving parent. The CMS can take it from wages or a bank account if it isn't paid. A planned reform would end Direct Pay and charge ${Math.round(REFORM_FEE * 100)}% to parents who pay on time; it needs new law first.`,
    },
  ];
}

export function cmNotes(inp: CmInputs, read: CmRead): string[] {
  const lines: string[] = [];
  lines.push(
    `The income: the CMS starts from what HMRC has for the latest tax year, so a recent pay rise or drop may not show yet. If current income is ${Math.round(CHANGE_TRIGGER * 100)}% or more higher or lower, either parent can ask for it to be used instead. Pension contributions come off.`,
  );
  if (read.rate !== "nil" && (inp.basis !== "benefits" || read.band.id === 0))
    lines.push(
      `The nights: the CMS counts overnight stays over a year, usually the coming 12 months on the pattern you expect, holidays included. If you agree the children stay over but not how often, it assumes ${ASSUMED_NIGHTS}. A diary of nights is the evidence if you disagree.`,
    );
  if (read.others > 0)
    lines.push(
      "Children the paying parent lives with count if they or their partner get Child Benefit for them. A stepchild counts; a partner's child who lives elsewhere doesn't.",
    );
  lines.push(
    "It can be changed for special costs (from memory: the cost of travelling to see the children, boarding school fees, debts from the relationship, a mortgage on the home the children live in) or for income the formula misses (rent, dividends and other unearned income over about £2,500 a year, or income moved to avoid paying). These are called variations; ask the CMS.",
  );
  lines.push(
    "It ends when a child turns 16, or at 20 if they stay in full-time education that isn't a degree (A levels, T levels, Highers) or approved training. It doesn't end when the paying parent has a new baby, but that child then counts as a child at home.",
  );
  if (inp.role !== "pay")
    lines.push(
      "If the other parent's whereabouts or safety is a worry, you don't have to deal with them directly: the CMS can handle it, and Collect and Pay keeps your address private. Tell the CMS about domestic abuse when you apply.",
    );
  if (inp.role !== "receive")
    lines.push(
      "Arrears of child maintenance are a priority debt: the CMS can take money from wages and bank accounts, and can go to court for a driving ban or, in the end, prison. If you can't pay what's set, ask for a review before arrears build.",
    );
  if (read.region === "ni")
    lines.push("Northern Ireland has its own Child Maintenance Service with the same rates. Check details on nidirect.");
  if (read.region === "gb")
    lines.push("In Scotland the age-20 rule covers courses up to SCQF level 7 (not HNCs), and a child of 12 or over can apply on their own.");
  return lines;
}

export type CmAction = { id: string; title: string; detail: string };

export function cmActions(inp: CmInputs, read: CmRead): CmAction[] {
  const a: CmAction[] = [];
  if (read.weekly === 0)
    a.push({
      id: "recheck",
      title: "Run it again when things change",
      detail: "A job, more hours or fewer nights changes the figure. Either parent can ask the CMS to look again at any time.",
    });
  else if (inp.stage === "none" || inp.stage === "")
    a.push(
      {
        id: "share",
        title: "Share the figure and how it was worked out",
        detail: "The working above shows every step, so it reads as the rule's number, not yours.",
      },
      {
        id: "write",
        title: "Write the arrangement down",
        detail: "Amount, day, how it's paid, and when you'll look at it again. The draft below has the shape.",
      },
    );
  if (inp.stage === "family")
    a.push({
      id: "check",
      title: "Check today's figure against what you agreed",
      detail: "If income or nights have changed, revisit it together before it becomes a grievance.",
    });
  if (inp.stage === "direct" || inp.stage === "collect")
    a.push({
      id: "report",
      title: "Report changes to the CMS straight away",
      detail: `Income up or down ${Math.round(CHANGE_TRIGGER * 100)}% or more, a change in nights, a child leaving education, a new child at home. Changes run from the day you tell them, not from when they happened.`,
    });
  if (inp.stage === "collect")
    a.push({
      id: "direct",
      title: "Ask about Direct Pay",
      detail: "After a year of paying on time, either of you can ask to switch, and the fees stop.",
    });
  a.push({
    id: "review",
    title: "Put a yearly review in the calendar",
    detail: "Same month each year. The dates below include it, and each child's 16th birthday.",
  });
  return a;
}

export type CmLetter = { id: string; title: string; note: string; text: string };

export function cmLetters(inp: CmInputs, read: CmRead, today = todayISO()): CmLetter[] {
  const out: CmLetter[] = [];
  const fig = `${money(read.weekly)} a week (${whole(read.monthly)} a month)`;
  const working = read.steps.map((s) => `- ${s.label}: ${s.value}`).join("\n");
  const kids = read.here === 1 ? "our child" : "the children";
  const review = letterDate(addDaysISO(today, 365));
  if (inp.stage !== "direct" && inp.stage !== "collect" && read.weekly > 0) {
    const opener =
      inp.role === "pay"
        ? `I've worked out what the Child Maintenance Service formula would set for ${kids}, so we've got a fair starting point that isn't just my number or yours. It comes to ${fig}.`
        : inp.role === "receive"
          ? `I've worked out what the Child Maintenance Service formula would set for ${kids}, so we've got a starting point that isn't just my number or yours. It comes to ${fig}.`
          : `I've worked out what the Child Maintenance Service formula would set for ${kids}, as a starting point for both of us. It comes to ${fig}.`;
    out.push({
      id: "open",
      title: "To the other parent: a starting figure",
      note: "Send it when things are calm, not in the middle of an argument about something else. The working is there so it reads as the rule's number, not a demand.",
      text: `${opener}\n\nThis is how it's worked out:\n${working}\n\nIf any of the figures are wrong (income, pension, nights), tell me and I'll redo it. I'd rather we agree it between us and write it down than involve the CMS, which charges fees if it collects. Could we settle it by ${letterDate(addDaysISO(today, 14))}?`,
    });
    out.push({
      id: "agree",
      title: "The arrangement, written down",
      note: "A family-based arrangement isn't legally binding, but a written one is far easier to keep. Each keep a signed copy.",
      text: `Child maintenance arrangement\n\nBetween: [paying parent] and [receiving parent]\nFor: [children's names and dates of birth]\nDate agreed: ${letterDate(today)}\n\n1. Amount: ${whole(read.monthly)} a month${read.monthly ? ` (${money(read.weekly)} a week, as worked out by the Child Maintenance Service formula)` : ""}.\n2. Paid by standing order on the [day] of each month, starting [date], to [account].\n3. Overnight stays: about ${read.nightsGiven ? read.nights : "[number]"} nights a year with [paying parent], on the pattern [describe it]. Holidays: [describe]. If the pattern changes for more than a few weeks, we'll look at the amount again.\n4. Extras (school trips, uniform, clubs, phones): [shared half and half / paid by ___ / included in the amount].\n5. Changes: if either of us has a change in income of a quarter or more, or the nights change, we'll tell the other within a month and rework the figure the same way.\n6. Review: we'll look at it again on ${review}, and when each child turns 16.\n7. If we can't agree, either of us can ask the Child Maintenance Service to work it out.\n\nSigned: ______________  ______________`,
    });
  }
  if ((inp.stage === "direct" || inp.stage === "collect") && inp.role !== "receive")
    out.push({
      id: "change",
      title: "To the CMS: my income has changed",
      note: `Ring or use your online account; this is what to say. It only changes things if income is ${Math.round(CHANGE_TRIGGER * 100)}% or more different from the figure they use, and only from the day you tell them.`,
      text: `I'm the paying parent on case [number]. My income has changed since the tax year you're using. My gross income is now about ${read.gwi !== null ? `${money(read.gwi)} a week` : "[amount] a week"}${parseMoney(inp.pension) ? ", after pension contributions" : ""}. I can send payslips for the last [three months / 26 weeks]. Please recalculate from today, and confirm the new amount in writing.`,
    });
  if ((inp.stage === "direct" || inp.stage === "family") && inp.role !== "pay")
    out.push({
      id: "missed",
      title: inp.stage === "direct" ? "To the CMS: payments have stopped" : "To the CMS: we need a calculation",
      note:
        inp.stage === "direct"
          ? "Keep a list of what was due and what arrived, with dates; bank statements are the evidence."
          : "Ring 0800 171 2345 (Child Maintenance Options) first; they give the reference you need to apply. There's no application fee.",
      text:
        inp.stage === "direct"
          ? `I'm the receiving parent on case [number], on Direct Pay. Payments haven't been made in full since [date]: [list what was due and what was paid]. Please move the case to Collect and Pay and take action on the arrears.`
          : `We had a private arrangement for ${kids}, but it's no longer working: [what's happened]. I'd like to apply for a calculation. The paying parent's details: [name, date of birth, address and employer if known, National Insurance number if known].`,
    });
  return out;
}

export function cmReminders(inp: CmInputs, read: CmRead, today = todayISO()): { on: string; title: string; body: string }[] {
  const out: { on: string; title: string; body: string }[] = [];
  out.push({
    on: addDaysISO(today, 365),
    title: "Child maintenance: yearly look",
    body: "Has income changed by a quarter or more? Have the nights changed? Rework the figure the same way.",
  });
  for (const t of read.timeline) {
    const before = addDaysISO(t.at16, -60);
    if (before >= today)
      out.push({
        on: before,
        title: `Child ${t.child} turns 16 in two months`,
        body: "Maintenance carries on to 20 only if they stay in full-time education below degree level or approved training. Tell the other parent (and the CMS if there's a case) what they plan to do.",
      });
    if (t.at20 >= today && t.at20 !== t.at16)
      out.push({
        on: t.at20,
        title: `Child ${t.child} turns 20`,
        body: "Child maintenance for them ends today if it hasn't already.",
      });
  }
  return out.sort((a, b) => (a.on < b.on ? -1 : 1)).slice(0, 12);
}

export function cmRule(inp: CmInputs): string {
  if (inp.role === "pay") return "Pay the figure the rule would set, on time, and let the nights be about the children.";
  if (inp.role === "receive") return "Start from the rule's number, not the one picked in a bad week, and write it down.";
  return "Agree the number the rule would set, write it down, and keep the nights about the children.";
}

export function cmSummary(inp: CmInputs, read: CmRead, today = todayISO()): string {
  const lines = ["Child maintenance — the read", "", cmHeadline(inp, read), "", cmBody(inp, read), "", "How it's worked out:"];
  for (const s of read.steps) lines.push(`- ${s.label}: ${s.value}`);
  lines.push(`- Result: ${money(read.weekly)} a week, ${whole(read.monthly)} a month`);
  lines.push("", "Next:");
  for (const a of cmActions(inp, read)) lines.push(`- ${a.title}: ${a.detail}`);
  if (read.rate !== "nil") {
    lines.push("", "By nights a year:");
    for (const l of read.ladder) lines.push(`- ${l.band.label}: ${money(l.weekly)} a week (${whole(toMonthly(l.weekly))} a month)`);
  }
  lines.push("", "Ways to pay (a month):");
  for (const w of cmPayWays(read)) lines.push(`- ${w.title}: pays ${whole(w.pays)}, gets ${whole(w.gets)}`);
  const notes = cmNotes(inp, read);
  if (notes.length) {
    lines.push("", "Worth knowing:");
    for (const n of notes) lines.push(`- ${n}`);
  }
  for (const l of cmLetters(inp, read, today)) lines.push("", `${l.title}:`, "", l.text);
  lines.push("", cmRule(inp), "", "From Better Every Day — /maintenance. Not legal advice.");
  return lines.join("\n");
}

const ROLES: CmRole[] = ["pay", "receive", "both"];
const REGIONS: CmRegion[] = ["gb", "ni"];
const BASES: CmBasis[] = ["earn", "benefits"];
const PERIODS: CmPeriod[] = ["year", "month", "week"];
const STAGES: CmStage[] = ["none", "family", "direct", "collect"];
const YN: CmYesNo[] = ["yes", "no"];

function str(v: unknown, max = 120): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}
function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}

export function parseCmInputs(raw: unknown): CmInputs {
  if (!raw || typeof raw !== "object") return BLANK_CM;
  const v = raw as Record<string, unknown>;
  const period = oneOf(v.period, PERIODS);
  return {
    what: str(v.what),
    role: oneOf(v.role, ROLES),
    region: oneOf(v.region, REGIONS),
    stage: oneOf(v.stage, STAGES),
    basis: oneOf(v.basis, BASES),
    gross: str(v.gross, 40),
    period: period || "year",
    pension: str(v.pension, 40),
    here: str(v.here, 2) || "1",
    others: str(v.others, 2) || "0",
    elsewhere: str(v.elsewhere, 2) || "0",
    nights: str(v.nights, 4),
    receiverBenefits: oneOf(v.receiverBenefits, YN),
    births: Array.isArray(v.births) ? v.births.slice(0, 6).map((b) => str(b, 10)) : [],
    now: str(v.now, 40),
  };
}

/**
 * The worked example: Sam and Alex separated in the summer. Two children live
 * with Alex and stay with Sam every other weekend and a night in the other
 * week (about 78 nights a year). Sam earns £36,000, pays £150 a month into a
 * pension, and lives with a partner whose daughter lives with them. Sam has
 * been paying £200 a month "for now".
 */
export const CM_EXAMPLE: CmInputs = {
  what: "child maintenance",
  role: "both",
  region: "gb",
  stage: "none",
  basis: "earn",
  gross: "£36,000",
  period: "year",
  pension: "£1,800",
  here: "2",
  others: "1",
  elsewhere: "0",
  nights: "78",
  receiverBenefits: "yes",
  births: ["2015-09-14", "2019-03-02"],
  now: "£200",
};
