/**
 * The read behind "What Universal Credit Unlocks: What's Waiting, and What Do
 * You Have to Ask For?" (/unlocks).
 *
 * A Universal Credit award is a key ring as well as a payment. Holding it, at
 * almost any amount, opens free school meals, Healthy Start, free
 * prescriptions and dental care, the Warm Home Discount, Cold Weather
 * Payments, a social broadband tariff, a water social tariff, Help to Save,
 * funded childcare for a two-year-old, Council Tax Reduction and, in Scotland,
 * the Scottish Child Payment and the Best Start grants. Policy in Practice's
 * Missing Out 2025 put unclaimed income-related benefits and social tariffs at
 * about £24 billion a year; Ofcom found about 8.6% of households who could
 * take a social broadband tariff had done so.
 *
 * The site's Pension Credit tool already makes the gateway point for
 * pensioners. The working-age version has a twist that tool didn't need:
 * **each key has its own clock.** Some you ask for once and they keep going
 * (school meals, broadband, Help to Save, the two-year-old offer). Some are
 * one-offs with a window (the Sure Start grant, the Best Start payments). Some
 * are decided on a single date (the Warm Home Discount on 23 August; Cold
 * Weather Payments during a cold spell). And some are re-checked against each
 * month's earnings (free prescriptions and dental care, Healthy Start). For a
 * person whose pay moves, the same claim can open a door one month and not the
 * next, and ticking the prescription box in the wrong month brings a penalty
 * charge. So the read sorts the keys by clock, not by department.
 *
 * The figures (gov.uk, nidirect, citizensadvice.org.uk and data.parliament.uk
 * were DNS-blocked from the sandbox; these are from search summaries where
 * several agreed, see docs/2026-12-03-session-notes.md):
 *
 *   - Free school meals, England: from September 2026 every child in a UC
 *     household (DfE, councils). Net earned income of £7,400 a year or less
 *     is "targeted" FSM, which also brings the pupil premium and the Holiday
 *     Activities and Food programme; above it, "expanded" FSM is meals only.
 *     Families still have to apply. Reception to Year 2 already get universal
 *     infant meals. Wales: all primary pupils get free meals; secondary and
 *     the School Essentials Grant (£125, £200 in Year 7, 1 July 2026 to
 *     31 May 2027) need UC with earnings of £7,400 or less. Scotland: P1–P5
 *     universal; UC with earnings of £995 a month or less from April 2026
 *     (mygov.scot via search) for older pupils and the clothing grant (at
 *     least £120 primary, £150 secondary). Northern Ireland: UC with net
 *     earnings of £15,390 a year or less (2025/26; one source says £15,900
 *     for 2026/27). **Verify** the NI and Scottish figures.
 *   - Value of a school meal: about £2.60 (the universal infant rate is in that
 *     region), 190 school days, about £494 a child a year. An estimate.
 *   - Healthy Start (England, Wales, NI): £4.65 a week in pregnancy (from 10
 *     weeks) and for children aged 1 to 3, £9.30 under 1, from 6 April 2026;
 *     UC with family take-home pay from work of £408 a month or less.
 *     Scotland's Best Start Foods: £5.60 / £11.20, pregnancy to age 3, no
 *     earnings limit on UC since 2023 (from memory). **Verify.**
 *   - NHS costs (England): UC with net earnings of £435 or less in the last
 *     assessment period, or £935 or less with a child element or limited
 *     capability for work; couples combined (NHSBSA via search). Prescription
 *     £9.90 an item, 12-month prepayment certificate £114.50, 3-month £32.05,
 *     frozen for 2026/27. Penalty charges up to £100 plus the charge. Wales,
 *     Scotland and NI have free prescriptions; the UC rule still applies to
 *     dental treatment and glasses vouchers there.
 *   - Warm Home Discount £150 for 2026/27: on UC (or another qualifying
 *     benefit) with your name or your partner's on the electricity bill on
 *     23 August 2026; mostly automatic in England and Wales, and in Scotland
 *     now too. Not in Northern Ireland.
 *   - Cold Weather Payment £25 a 7-day spell at or below 0°C, 1 November 2026
 *     to 31 March 2027 (England, Wales, NI). On UC: a disabled child element,
 *     or not working with limited capability for work or a child under 5.
 *     Scotland: Winter Heating Payment £62 for 2026/27, automatic. **Verify**
 *     Scotland's conditions.
 *   - Social broadband: about £12 to £25 a month (Ofcom list, ISPreview,
 *     thinkbroadband). The read prices against £20.
 *   - Help to Save: UC with earnings of £1 or more in the last assessment
 *     period (since April 2025); save up to £50 a month, 50% bonus at two and
 *     four years, up to £1,200. Once open it runs four years.
 *   - Two-year-olds, England: 15 hours a week, 38 weeks, on UC with household
 *     take-home earnings of £15,400 a year or less; kept once it starts.
 *   - Scotland: Scottish Child Payment £28.20 a week per child under 16 from
 *     April 2026; Best Start Grant Pregnancy and Baby Payment £796.65 (first
 *     child) or £398.35, Early Learning Payment £331.95 (age 2 to 3½), School
 *     Age Payment £331.95 (born 1 March 2021 to 28 February 2022, apply by
 *     28 February 2027).
 *   - Sure Start Maternity Grant £500 (England, Wales, NI), usually only if
 *     there are no other children under 16; claim from 11 weeks before the due
 *     date to 6 months after the birth.
 *   - Crisis and Resilience Fund (England, 1 April 2026 to 31 March 2029)
 *     replaced the Household Support Fund and Discretionary Housing Payments.
 *
 * Pure data and functions, no React. It doesn't calculate the UC award (the
 * independent calculators do that well); it reads what the award opens.
 */

import { formatMoney, parseMoney } from "./worth";
import { addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";

export { isISODate, letterDate, todayISO };

export type Nation = "" | "england" | "wales" | "scotland" | "ni";
export type Status = "" | "on" | "waiting" | "not";
export type YesNo = "" | "yes" | "no";
export type Varies = "" | "steady" | "varies";

export type UnlockInputs = {
  nation: Nation;
  status: Status;
  /** Take-home pay from work on the last UC statement, a month, household. */
  earnings: string;
  varies: Varies;
  /** Take-home in a high month, if pay moves. */
  highMonth: string;
  /** Children's ages in years, "8, 0". */
  ages: string;
  /** Due date if expecting (ISO), optional. */
  due: string;
  /** Anyone on the claim has limited capability for work (LCW or LCWRA). */
  lcw: YesNo;
  /** A disabled child element in the award (a child on DLA or ADP/CDP). */
  disabledChild: YesNo;
  /** Your name or your partner's is on the electricity bill. */
  billName: YesNo;
  /** Broadband, a month, what you pay now. */
  broadband: string;
  /** Prescription items a month (England). */
  items: string;
  /** Ids of keys already turned. */
  got: string[];
};

export const BLANK_UNLOCKS: UnlockInputs = {
  nation: "",
  status: "",
  earnings: "",
  varies: "",
  highMonth: "",
  ages: "",
  due: "",
  lcw: "",
  disabledChild: "",
  billName: "",
  broadband: "",
  items: "",
  got: [],
};

/* ---- 2026/27 figures ---- */

export const FSM_TARGETED_YEAR = 7400;
export const FSM_TARGETED_MONTH = FSM_TARGETED_YEAR / 12;
export const SCOT_FSM_MONTH = 995;
export const NI_FSM_YEAR = 15390;
export const NI_FSM_MONTH = NI_FSM_YEAR / 12;
export const MEAL_YEAR = 494;
export const HEALTHY_START_LIMIT = 408;
export const HS_LOW = 4.65;
export const HS_HIGH = 9.3;
export const BSF_LOW = 5.6;
export const BSF_HIGH = 11.2;
export const NHS_LIMIT = 435;
export const NHS_LIMIT_HIGH = 935;
export const PRESCRIPTION = 9.9;
export const PPC_YEAR = 114.5;
export const PPC_QUARTER = 32.05;
export const WHD = 150;
export const WHD_DATE = "2026-08-23";
export const WHD_BY = "2027-03-31";
export const CWP = 25;
export const WHP = 62;
export const SOCIAL_BROADBAND = 20;
export const HTS_BONUS_YEAR = 300;
export const TWOS_YEAR = 15400;
export const TWOS_MONTH = TWOS_YEAR / 12;
export const SCP_WEEK = 28.2;
export const BSG_PBP_FIRST = 796.65;
export const BSG_PBP_LATER = 398.35;
export const BSG_ELP = 331.95;
export const BSG_SAP = 331.95;
export const BSG_SAP_BY = "2027-02-28";
export const SSMG = 500;
export const SEG = 125;
export const SEG_Y7 = 200;
export const SEG_BY = "2027-05-31";
export const SCOT_CLOTHING_PRIMARY = 120;
export const SCOT_CLOTHING_SECONDARY = 150;
/** Within this much a month over a line counts as "just over". */
export const NEAR = 100;

export function money(n: number): string {
  return formatMoney(Math.round(n), "£");
}

export function pounds2(n: number): string {
  return `£${n.toFixed(2)}`;
}

function amt(raw: string): number {
  return Math.max(0, parseMoney(raw) ?? 0);
}

function given(raw: string): boolean {
  return raw.trim() !== "" && parseMoney(raw) !== null;
}

/** "8, 0, 3" → [8, 0, 3]. Ages 0–19, at most ten children. */
export function parseAges(raw: string): number[] {
  return raw
    .split(/[^0-9]+/)
    .filter((s) => s !== "")
    .map((s) => Number(s))
    .filter((n) => Number.isInteger(n) && n >= 0 && n <= 19)
    .slice(0, 10);
}

/* ---- The read ---- */

/**
 * The clock each key runs on, which is what decides when you have to act:
 *   once      ask once, and it keeps going while you're on UC
 *   deadline  a one-off, with a window that closes
 *   date      decided on a single date (or a cold spell, or a holiday)
 *   month     re-checked against each month's earnings, or each time you use it
 */
export type Clock = "once" | "deadline" | "date" | "month";

export const CLOCKS: { id: Clock; title: string; blurb: string }[] = [
  { id: "once", title: "Ask once, and it keeps going", blurb: "One application while you're on Universal Credit. These are the ones most often never made." },
  { id: "deadline", title: "One-offs with a window", blurb: "Miss the window and it's gone, however entitled you were." },
  { id: "date", title: "Decided on a date", blurb: "Usually automatic, if you were on the claim on the day that counts." },
  { id: "month", title: "Re-checked every month", blurb: "These follow your earnings. If your pay moves, so does the answer." },
];

/** yes: qualifies on what you entered. depends: yes this month, not in a high month (or the reverse). near: just over a line. */
export type Fit = "yes" | "depends" | "near";

export type Key = {
  id: string;
  label: string;
  clock: Clock;
  fit: Fit;
  /** A year, when it can be counted. */
  value: number | null;
  /** What the value is, or why there isn't one. */
  valueNote: string;
  /** Paid or applied without you doing anything. */
  auto: boolean;
  /** How to get it, one or two sentences. */
  how: string;
  /** The rule that decides it, in your numbers. */
  why: string;
};

export type UnlockRead = {
  nation: Exclude<Nation, "">;
  status: Exclude<Status, "">;
  earnings: number;
  high: number | null;
  ages: number[];
  pregnant: boolean;
  due: string;
  keys: Key[];
  /** Counted value of keys not yet turned, a year. */
  waiting: number;
  /** Counted value of keys already turned, a year. */
  turned: number;
  /** Keys not yet turned that need you to ask. */
  toAsk: number;
  /** Keys that follow the month. */
  monthly: number;
  /** The NHS line that applies to this household. */
  nhsLimit: number;
};

type Test = { fit: Fit | null; why: string };

/** Compare this month (and a high month) against a monthly line. */
function lineTest(limit: number, earn: number, high: number | null, label: string): Test {
  const lim = money(limit);
  if (earn <= limit) {
    if (high !== null && high > limit)
      return { fit: "depends", why: `Take-home of ${money(earn)} is under the ${lim} ${label} line; a ${money(high)} month isn't.` };
    return { fit: "yes", why: `Take-home of ${money(earn)} is under the ${lim} ${label} line.` };
  }
  if (earn - limit <= NEAR) return { fit: "near", why: `Take-home of ${money(earn)} is ${money(earn - limit)} over the ${lim} ${label} line.` };
  return { fit: null, why: "" };
}

export function unlockReady(inp: UnlockInputs): boolean {
  return inp.nation !== "" && inp.status !== "" && given(inp.earnings);
}

export function readUnlocks(inp: UnlockInputs, today = todayISO()): UnlockRead | null {
  if (!inp.nation || !inp.status) return null;
  if (!given(inp.earnings)) return null;
  const nation = inp.nation;
  const status = inp.status;
  const earn = amt(inp.earnings);
  const high = inp.varies === "varies" && given(inp.highMonth) && amt(inp.highMonth) > earn ? amt(inp.highMonth) : null;
  const ages = parseAges(inp.ages);
  const due = isISODate(inp.due) && inp.due >= addMonthsISO(today, -6) ? inp.due : "";
  const pregnant = due !== "" && due >= today;
  const kids = ages.length > 0;
  const under16 = ages.filter((a) => a < 16);
  const under5 = ages.some((a) => a < 5);
  const nhsLimit = kids || inp.lcw === "yes" ? NHS_LIMIT_HIGH : NHS_LIMIT;
  const keys: Key[] = [];
  const push = (k: Key) => keys.push(k);

  /* School meals */
  const school = ages.filter((a) => a >= 4 && a <= 15);
  if (school.length) {
    if (nation === "england") {
      const paying = school.filter((a) => a >= 7).length;
      const t = lineTest(FSM_TARGETED_MONTH, earn, high, "targeted");
      const targeted = t.fit === "yes" || t.fit === "depends";
      push({
        id: "fsm",
        label: "Free school meals",
        clock: "once",
        fit: "yes",
        value: paying ? paying * MEAL_YEAR : null,
        valueNote: paying
          ? `About ${money(MEAL_YEAR)} a child a year for ${paying === 1 ? "the child" : `${paying} children`} in Year 3 or above.`
          : "Reception to Year 2 already eat free, but registering still matters.",
        auto: false,
        how: "Apply through your council's free school meals page (or the school office), with your National Insurance number and date of birth. Being on Universal Credit isn't enough: the school only knows once you've applied.",
        why: targeted
          ? `Every child in a Universal Credit household in England since September 2026. ${t.why.replace(" targeted line", " line (£7,400 a year)")} That's "targeted" meals, which also brings the school pupil premium funding and free holiday clubs.`
          : "Every child in a Universal Credit household in England since September 2026, whatever you earn. Above £7,400 a year of take-home it's meals only (no pupil premium or holiday clubs).",
      });
      if (targeted) {
        push({
          id: "haf",
          label: "Free holiday clubs with food (HAF)",
          clock: "date",
          fit: t.fit as Fit,
          value: null,
          valueNote: "Free places at Christmas (usually four days), Easter and in the summer.",
          auto: false,
          how: "Search your council's name and \"HAF\". Places are booked each holiday, and the Christmas ones go first.",
          why: `For school-age children on benefits-related free school meals. ${t.why.replace(" targeted line", " line (£7,400 a year)")}`,
        });
      }
    } else if (nation === "wales") {
      const t = lineTest(FSM_TARGETED_MONTH, earn, high, "Welsh free school meals");
      const secondary = school.filter((a) => a >= 11).length;
      if (t.fit === "yes" || t.fit === "depends") {
        if (secondary)
          push({
            id: "fsm",
            label: "Free school meals (secondary)",
            clock: "once",
            fit: t.fit,
            value: secondary * MEAL_YEAR,
            valueNote: `About ${money(MEAL_YEAR)} a child a year. Primary pupils in Wales already eat free.`,
            auto: false,
            how: "Apply to your council. It's the same form for the School Essentials Grant.",
            why: `${t.why.replace(" Welsh free school meals line", " line (£7,400 a year)")}`,
          });
        const y7 = school.filter((a) => a === 11).length;
        push({
          id: "seg",
          label: "School Essentials Grant",
          clock: "deadline",
          fit: t.fit,
          value: (school.length - y7) * SEG + y7 * SEG_Y7,
          valueNote: `${money(SEG)} a child, ${money(SEG_Y7)} for Year 7, once each school year.`,
          auto: false,
          how: `Apply to your council by ${letterDate(SEG_BY)}. For uniform, shoes, kit and a school bag. Registering primary children for means-tested meals counts too, even though their meals are free anyway.`,
          why: `For children eligible for means-tested free school meals. ${t.why.replace(" Welsh free school meals line", " line (£7,400 a year)")}`,
        });
      } else if (t.fit === "near") {
        push({
          id: "fsm",
          label: "Free school meals (secondary) and the School Essentials Grant",
          clock: "once",
          fit: "near",
          value: null,
          valueNote: "Not on this month's figure.",
          auto: false,
          how: "If a lower month brings you under, apply then.",
          why: t.why.replace(" Welsh free school meals line", " line (£7,400 a year)"),
        });
      }
    } else if (nation === "scotland") {
      const t = lineTest(SCOT_FSM_MONTH, earn, high, "Scottish free school meals");
      const older = school.filter((a) => a >= 10).length;
      if (t.fit === "yes" || t.fit === "depends") {
        if (older)
          push({
            id: "fsm",
            label: "Free school meals (P6 and up)",
            clock: "once",
            fit: t.fit,
            value: older * MEAL_YEAR,
            valueNote: `About ${money(MEAL_YEAR)} a child a year. P1 to P5 already eat free.`,
            auto: false,
            how: "Apply to your council; the same form usually covers the clothing grant.",
            why: t.why,
          });
        const prim = school.filter((a) => a <= 11).length;
        const sec = school.length - prim;
        push({
          id: "clothing",
          label: "School clothing grant",
          clock: "deadline",
          fit: t.fit,
          value: prim * SCOT_CLOTHING_PRIMARY + sec * SCOT_CLOTHING_SECONDARY,
          valueNote: `At least ${money(SCOT_CLOTHING_PRIMARY)} a primary child and ${money(SCOT_CLOTHING_SECONDARY)} a secondary child, each school year.`,
          auto: false,
          how: "Apply to your council, once each school year. Some councils pay automatically if you already get free meals.",
          why: t.why,
        });
      } else if (t.fit === "near") {
        push({
          id: "fsm",
          label: "Free school meals and the clothing grant",
          clock: "once",
          fit: "near",
          value: null,
          valueNote: "Not on this month's figure.",
          auto: false,
          how: "If a lower month brings you under, apply then.",
          why: t.why,
        });
      }
    } else {
      const t = lineTest(NI_FSM_MONTH, earn, high, "Northern Ireland free school meals");
      if (t.fit) {
        push({
          id: "fsm",
          label: "Free school meals and the uniform grant",
          clock: "once",
          fit: t.fit,
          value: t.fit === "near" ? null : school.length * MEAL_YEAR,
          valueNote: t.fit === "near" ? "Not on this month's figure." : `About ${money(MEAL_YEAR)} a child a year in meals, plus a uniform grant.`,
          auto: false,
          how: "Apply to the Education Authority online. The same application covers the uniform grant.",
          why: `${t.why} (${money(NI_FSM_YEAR)} a year of net earnings, the 2025/26 figure; check the current one.)`,
        });
      }
    }
  }

  /* Healthy Start / Best Start Foods */
  const babies = ages.filter((a) => a === 0).length;
  const toddlers = ages.filter((a) => a >= 1 && a <= 3).length;
  const tenWeeks = pregnant && today >= addDaysISO(due, -30 * 7);
  if (nation === "scotland") {
    const t2 = ages.filter((a) => a >= 1 && a <= 2).length;
    if (babies || t2 || pregnant) {
      push({
        id: "bsf",
        label: "Best Start Foods",
        clock: "month",
        fit: "yes",
        value: Math.round((babies * BSF_HIGH + (t2 + (pregnant ? 1 : 0)) * BSF_LOW) * 52),
        valueNote: `${pounds2(BSF_HIGH)} a week under 1, ${pounds2(BSF_LOW)} for 1 and 2 and in pregnancy, on a card for healthy food.`,
        auto: false,
        how: "Apply to Social Security Scotland; one form covers this and the Best Start grants.",
        why: "On Universal Credit, with a child under 3 or a pregnancy. No earnings limit on Universal Credit.",
      });
    }
  } else if (babies || toddlers || pregnant) {
    const t = lineTest(HEALTHY_START_LIMIT, earn, high, "Healthy Start");
    if (t.fit) {
      const value = t.fit === "near" ? null : Math.round((babies * HS_HIGH + (toddlers + (pregnant ? 1 : 0)) * HS_LOW) * 52);
      push({
        id: "healthy",
        label: "Healthy Start card",
        clock: "month",
        fit: t.fit,
        value,
        valueNote: `${pounds2(HS_HIGH)} a week under 1, ${pounds2(HS_LOW)} for ages 1 to 3 and from 10 weeks pregnant, on a card for milk, fruit, vegetables and formula, plus free vitamins.`,
        auto: false,
        how:
          pregnant && !tenWeeks && !babies && !toddlers
            ? `Apply online at the NHS Healthy Start site from 10 weeks pregnant (${letterDate(addDaysISO(due, -30 * 7))}).`
            : "Apply online at the NHS Healthy Start site. It isn't automatic, and it isn't backdated.",
        why: `${t.why} It's family take-home pay from work, from the Universal Credit statement.`,
      });
    }
  }

  /* NHS costs */
  {
    const t = lineTest(nhsLimit, earn, high, "NHS");
    if (t.fit) {
      const items = amt(inp.items);
      const england = nation === "england";
      const value = england && items > 0 && t.fit !== "near" ? Math.round(items * PRESCRIPTION * 12) : null;
      push({
        id: "nhs",
        label: england ? "Free prescriptions, dental treatment and glasses vouchers" : "Free NHS dental treatment and glasses vouchers",
        clock: "month",
        fit: t.fit,
        value,
        valueNote: england
          ? items > 0
            ? `${items} item${items === 1 ? "" : "s"} a month at ${pounds2(PRESCRIPTION)}, plus dental charges and eye tests.`
            : `Prescriptions are ${pounds2(PRESCRIPTION)} an item; dental and eye tests on top.`
          : "Prescriptions are already free here; this covers dental charges, glasses and travel to hospital.",
        auto: false,
        how:
          t.fit === "near"
            ? england
              ? `Pay this month. If you have regular prescriptions, a prepayment certificate (${pounds2(PPC_QUARTER)} for three months, ${pounds2(PPC_YEAR)} for a year) caps it.`
              : "Pay this month, and check again when the next statement comes."
            : "Tick the Universal Credit box on the form, but only after checking the latest statement. It's that statement that counts, not the one before.",
        why: `${t.why} The line is ${money(nhsLimit)} because ${nhsLimit === NHS_LIMIT_HIGH ? (kids ? "your award includes a child element" : "your award includes limited capability for work") : "your award has no child element or limited capability for work"}. Couples count both earnings.`,
      });
    }
  }

  /* Warm Home Discount / Winter Heating Payment / Cold Weather Payment */
  if (nation !== "ni") {
    const named = inp.billName !== "no";
    push({
      id: "whd",
      label: "Warm Home Discount",
      clock: "date",
      fit: "yes",
      value: named && status === "on" ? WHD : null,
      valueNote: named ? `${money(WHD)} off the electricity bill, by ${letterDate(WHD_BY)}.` : "Only for the person named on the electricity account.",
      auto: true,
      how:
        status !== "on"
          ? `Decided on who was on a qualifying benefit on ${letterDate(WHD_DATE)}. Next winter's date will be in August 2027.`
          : named
            ? `Usually automatic. If nothing has arrived by ${letterDate(WHD_BY)}, ring your supplier or the Warm Home Discount helpline (0800 030 9322).`
            : "Ask to add your name (or your partner's) to the electricity account, so next winter's counts.",
      why: `On Universal Credit on ${letterDate(WHD_DATE)}, with your name or your partner's on the electricity bill.`,
    });
  }
  if (nation === "scotland") {
    const ok = inp.disabledChild === "yes" || ((inp.lcw === "yes" || under5) && earn === 0 && high === null);
    if (ok)
      push({
        id: "whp",
        label: "Winter Heating Payment",
        clock: "date",
        fit: "yes",
        value: WHP,
        valueNote: `${money(WHP)} once each winter, whatever the weather.`,
        auto: true,
        how: "Paid automatically by Social Security Scotland, usually by February.",
        why: "Paid on Universal Credit with a disabled child, or when not working with limited capability for work or a child under 5 (check the exact rule).",
      });
  } else {
    const route = inp.disabledChild === "yes" ? "disabled" : inp.lcw === "yes" || under5 ? "other" : "";
    if (route === "disabled" || (route === "other" && earn === 0 && high === null)) {
      push({
        id: "cwp",
        label: "Cold Weather Payments",
        clock: "date",
        fit: "yes",
        value: null,
        valueNote: `${money(CWP)} for each 7-day spell at or below 0°C where you live, 1 November to 31 March.`,
        auto: true,
        how: "Automatic, into the account Universal Credit is paid into. If a cold spell was announced for your postcode and nothing came, tell the DWP.",
        why:
          route === "disabled"
            ? "Your award includes a disabled child element, which qualifies whether or not you work."
            : `Not working, with ${inp.lcw === "yes" ? "limited capability for work" : "a child under 5"}.`,
      });
    }
  }

  /* Broadband */
  {
    const bb = amt(inp.broadband);
    const saving = given(inp.broadband) && bb > SOCIAL_BROADBAND ? (bb - SOCIAL_BROADBAND) * 12 : null;
    push({
      id: "broadband",
      label: "Social broadband tariff",
      clock: "once",
      fit: "yes",
      value: saving,
      valueNote:
        saving !== null
          ? `${money(bb)} a month now against about ${money(SOCIAL_BROADBAND)} on a social tariff.`
          : given(inp.broadband)
            ? "You already pay about what a social tariff costs."
            : "Social tariffs run about £12 to £25 a month, with no credit check and no exit fee to leave them.",
      auto: false,
      how: "Ask your current provider for its social tariff; most let you move to it mid-contract without a fee. Ofcom keeps the list of who offers one.",
      why: "On Universal Credit, whatever you earn. Fewer than one in ten households who could take one have.",
    });
  }

  /* Water */
  if (nation === "england" || nation === "wales") {
    const big = ages.filter((a) => a < 19).length >= 3;
    push({
      id: "water",
      label: big ? "Water social tariff, or WaterSure" : "Water social tariff",
      clock: "once",
      fit: "yes",
      value: null,
      valueNote: "Each water company sets its own discount, often a large one.",
      auto: false,
      how: big
        ? "Ask your water company for its social tariff. With a meter and three or more children under 19, WaterSure caps the bill at the company's average; reapply every year."
        : "Ask your water company for its social tariff. Each company has its own rules and form.",
      why: "Every water company in England and Wales has a scheme for low incomes, and Universal Credit is usually enough to start the conversation.",
    });
  }

  /* Help to Save */
  {
    const fit: Fit | null = earn >= 1 ? "yes" : high !== null && high >= 1 ? "depends" : null;
    if (fit)
      push({
        id: "hts",
        label: "Help to Save",
        clock: "once",
        fit,
        value: HTS_BONUS_YEAR,
        valueNote: `A 50% bonus: save £50 a month and the government adds £300 a year, up to £1,200 over four years.`,
        auto: false,
        how:
          fit === "depends"
            ? "Open it through gov.uk in a month when the statement shows earnings. Once it's open it runs for four years, even if your work or your claim changes."
            : "Open it through gov.uk or the HMRC app. Once it's open it runs for four years, even if your work or your claim changes. Even £1 a month earns the bonus.",
        why:
          fit === "depends"
            ? "You need £1 or more of earnings in the last assessment period to open it."
            : `Earnings of ${money(earn)} in the last assessment period (you need £1 or more to open it).`,
      });
  }

  /* Two-year-olds */
  const twos = ages.filter((a) => a === 2).length;
  if (twos) {
    if (nation === "england") {
      const t = lineTest(TWOS_MONTH, earn, high, "two-year-old");
      if (t.fit)
        push({
          id: "twos",
          label: "15 funded hours for your two-year-old",
          clock: "once",
          fit: t.fit,
          value: null,
          valueNote: "570 hours a year (15 a week, 38 weeks), worth thousands at nursery prices.",
          auto: false,
          how:
            t.fit === "near"
              ? "Not on this month's figure. Working parents may get 15 or 30 hours through the working-parent route instead: see the childcare tool."
              : "Apply to your council for a code, then take it to a nursery or childminder. Once it starts it carries on, even if your earnings go up.",
          why: `${t.why.replace(" two-year-old line", " line (£15,400 a year)")}`,
        });
    } else if (nation === "scotland") {
      push({
        id: "twos",
        label: "Funded early learning for your two-year-old",
        clock: "once",
        fit: "yes",
        value: null,
        valueNote: "Up to 1,140 hours a year.",
        auto: false,
        how: "Ask your council; families on Universal Credit with lower earnings usually qualify.",
        why: "Scotland funds early learning for eligible two-year-olds, and Universal Credit is one of the routes. Check the council's earnings line.",
      });
    }
  }

  /* Scotland: Scottish Child Payment and Best Start grants */
  if (nation === "scotland") {
    if (under16.length) {
      push({
        id: "scp",
        label: "Scottish Child Payment",
        clock: "once",
        fit: "yes",
        value: Math.round(under16.length * SCP_WEEK * 52),
        valueNote: `${pounds2(SCP_WEEK)} a week for each child under 16.`,
        auto: false,
        how: "Apply to Social Security Scotland online or on 0800 182 2222. Payments start from the date you apply, so apply now.",
        why: "On Universal Credit, with a child under 16. No earnings limit.",
      });
    }
    if (pregnant || babies) {
      const first = ages.filter((a) => a > 0 && a < 16).length === 0;
      push({
        id: "pbp",
        label: "Best Start Grant: Pregnancy and Baby Payment",
        clock: "deadline",
        fit: "yes",
        value: first ? BSG_PBP_FIRST : BSG_PBP_LATER,
        valueNote: `${pounds2(BSG_PBP_FIRST)} for a first child, ${pounds2(BSG_PBP_LATER)} for a later one.`,
        auto: false,
        how: pregnant
          ? `Apply from 24 weeks pregnant (${letterDate(addDaysISO(due, -16 * 7))}) until six months after the birth.`
          : "Apply within six months of the birth.",
        why: "On Universal Credit (or partner is). A one-off, with a window.",
      });
    }
    if (ages.some((a) => a === 2 || a === 3)) {
      push({
        id: "elp",
        label: "Best Start Grant: Early Learning Payment",
        clock: "deadline",
        fit: "yes",
        value: BSG_ELP,
        valueNote: `${pounds2(BSG_ELP)} once, between the ages of 2 and 3½.`,
        auto: false,
        how: "Apply to Social Security Scotland before the child is 3½. If you already get Scottish Child Payment, it's often paid automatically; check.",
        why: "On Universal Credit, with a child aged 2 to 3½.",
      });
    }
    if (ages.some((a) => a === 4 || a === 5) && today <= BSG_SAP_BY) {
      push({
        id: "sap",
        label: "Best Start Grant: School Age Payment",
        clock: "deadline",
        fit: "yes",
        value: BSG_SAP,
        valueNote: `${pounds2(BSG_SAP)} once, for a child born between 1 March 2021 and 28 February 2022.`,
        auto: false,
        how: `Apply by ${letterDate(BSG_SAP_BY)}. Often automatic with Scottish Child Payment; check it came.`,
        why: "On Universal Credit, with a child old enough to start school in August 2026.",
      });
    }
  } else {
    /* Sure Start Maternity Grant */
    const others = ages.filter((a) => a > 0 && a < 16).length;
    if ((pregnant || babies === 1) && others === 0) {
      push({
        id: "ssmg",
        label: "Sure Start Maternity Grant",
        clock: "deadline",
        fit: "yes",
        value: SSMG,
        valueNote: `${money(SSMG)} once, not paid back, and it doesn't touch other benefits.`,
        auto: false,
        how: pregnant
          ? `Claim on form SF100 from 11 weeks before the due date (${letterDate(addDaysISO(due, -77))}) until six months after the birth.`
          : "Claim on form SF100 within six months of the birth. Past six months it's gone.",
        why: "On Universal Credit, and no other children under 16 in the household (twins and other exceptions aside).",
      });
    }
  }

  /* Council tax */
  if (nation !== "ni") {
    push({
      id: "ctr",
      label: "Council Tax Reduction",
      clock: "once",
      fit: "yes",
      value: null,
      valueNote: nation === "england" ? "Each council sets its own scheme; often a large share of the bill." : "A national scheme here, up to the whole bill.",
      auto: false,
      how: "A separate claim to the council. Universal Credit doesn't make it for you, and it isn't backdated far, so claim the day you claim UC.",
      why: "Means-tested, and Universal Credit is the usual route in.",
    });
  } else {
    push({
      id: "ctr",
      label: "Help with rates",
      clock: "once",
      fit: "yes",
      value: null,
      valueNote: "Rate Relief from Land & Property Services.",
      auto: false,
      how: "Universal Credit doesn't cover rates in Northern Ireland: apply for Rate Relief separately.",
      why: "On Universal Credit, with a rates bill.",
    });
  }

  const got = new Set(inp.got);
  const counted = (k: Key) => (k.fit === "near" ? 0 : (k.value ?? 0));
  const waiting = keys.filter((k) => !got.has(k.id)).reduce((s, k) => s + counted(k), 0);
  const turned = keys.filter((k) => got.has(k.id)).reduce((s, k) => s + counted(k), 0);
  const toAsk = keys.filter((k) => !got.has(k.id) && !k.auto && k.fit !== "near").length;
  const monthly = keys.filter((k) => k.fit !== "near" && (k.clock === "month" || k.fit === "depends")).length;
  return { nation, status, earnings: earn, high, ages, pregnant, due, keys, waiting, turned, toAsk, monthly, nhsLimit };
}

export function isGot(inp: UnlockInputs, id: string): boolean {
  return inp.got.includes(id);
}

export function keysBy(read: UnlockRead, clock: Clock): Key[] {
  return read.keys.filter((k) => k.clock === clock);
}

/* ---- The words ---- */

export function unlockHeadline(read: UnlockRead): string {
  const w = money(read.waiting);
  if (read.status === "not") {
    return read.waiting > 0
      ? `A Universal Credit claim of any size would open about ${w} a year here, on top of the award.`
      : "A Universal Credit claim of any size would open the keys below, on top of the award.";
  }
  if (read.status === "waiting") {
    return read.waiting > 0
      ? `Once the first payment comes, about ${w} a year opens. Some of it you can ask for now.`
      : "Once the first payment comes, the keys below open. Some you can ask for now.";
  }
  if (read.waiting <= 0 && read.turned > 0) return "You've turned every key here that can be counted. Check the monthly ones each statement.";
  if (read.waiting <= 0) return `${read.toAsk} key${read.toAsk === 1 ? "" : "s"} to ask for, none of which can be priced from here.`;
  return `About ${w} a year waits on top of your Universal Credit, and ${read.toAsk} of the keys need you to ask.`;
}

export function unlockBody(read: UnlockRead): string {
  const bits: string[] = [];
  const live = read.keys.filter((k) => k.fit !== "near");
  const top = [...live].filter((k) => (k.value ?? 0) > 0).sort((a, b) => (b.value ?? 0) - (a.value ?? 0)).slice(0, 3);
  if (top.length)
    bits.push(`The biggest: ${top.map((k) => `${k.label} (${money(k.value ?? 0)})`).join("; ")}.`);
  if (read.status === "not")
    bits.push("The award itself depends on rent, children and savings (over £16,000 rules it out), so run an independent calculator for that. But price the claim by what it opens, not just what it pays: a few pounds of award is enough for most of these.");
  if (read.status === "waiting")
    bits.push("Most of these check that an award is in payment, so they start after the first assessment period. The one-offs with a window don't wait: claim the Sure Start grant or a Best Start payment now, and the decision follows the award.");
  const dep = live.filter((k) => k.fit === "depends");
  if (dep.length)
    bits.push(`Your pay moves, and ${dep.length === 1 ? "one key follows" : `${dep.length} keys follow`} it: ${dep.map((k) => k.label).join("; ")}. In a high month the answer changes, so check the statement before you use them.`);
  const near = read.keys.filter((k) => k.fit === "near");
  if (near.length)
    bits.push(`Just over a line this month: ${near.map((k) => k.label).join("; ")}. A lower month brings ${near.length === 1 ? "it" : "them"} back.`);
  const asks = live.filter((k) => !k.auto).length;
  const autos = live.filter((k) => k.auto).length;
  if (asks) bits.push(`${asks === asks + autos ? (asks === 1 ? "It needs" : `All ${asks} need`) : `${asks} of the ${asks + autos} need${asks === 1 ? "s" : ""}`} an application: being on Universal Credit doesn't tell the school, the council or the broadband provider.`);
  return bits.join(" ");
}

export type Tile = { label: string; value: string; note: string };

export function tilesOf(read: UnlockRead): Tile[] {
  return [
    { label: read.status === "on" ? "Still to claim" : "A claim would open", value: `${money(read.waiting)}/yr`, note: "Counted where it can be priced." },
    { label: "Needs you to ask", value: String(read.toAsk), note: read.toAsk === 1 ? "application" : "applications" },
    { label: "Follows the month", value: String(read.monthly), note: read.monthly === 1 ? "key to re-check" : "keys to re-check" },
  ];
}

export function checksOf(read: UnlockRead): string[] {
  const out: string[] = [];
  out.push(
    read.nation === "england"
      ? "Ticking the free-prescription box in a month you didn't qualify brings a penalty charge of up to £100 plus the charge. If one arrives and the statement shows you did qualify, challenge it with the statement."
      : "Ticking the free-dental box in a month you didn't qualify brings a penalty charge. If one arrives and the statement shows you did qualify, challenge it with the statement.",
  );
  if (read.ages.length)
    out.push("Paying for childcare while you work? Universal Credit pays back 85% of it (up to £1,071.09 a month for one child, £1,836.16 for two or more), but only if you report the cost in the journal by the end of the assessment period after the one you paid it in.");
  out.push(
    read.nation === "england"
      ? "In a crisis (a broken cooker, no money for food until payday) the council's Crisis and Resilience Fund can help. It replaced the Household Support Fund and Discretionary Housing Payments in April 2026."
      : read.nation === "wales"
        ? "In a crisis, the Discretionary Assistance Fund can give an emergency payment or household items."
        : read.nation === "scotland"
          ? "In a crisis, the council's Scottish Welfare Fund gives crisis grants and community care grants."
          : "In a crisis, ask the Department for Communities about Discretionary Support.",
  );
  if (read.nation !== "scotland" && read.earnings > 0 && cwpHintDue(read))
    out.push("Cold Weather Payments: with a child under 5 or limited capability for work, they're paid only for a cold week in which nobody on the claim works. A disabled child element qualifies whatever you earn.");
  out.push("A month with a nil award (earnings too high for any payment) can break the keys that check each month. If the claim closes, reclaim at once: inside six months you keep your old dates.");
  if (read.nation !== "ni") out.push("On the energy Priority Services Register you get warning before supply interruptions and help with meter readings. It's free, and anyone with a child under 5 can join.");
  if (read.status === "not") out.push("Over State Pension age? Pension Credit, not Universal Credit, is the key there, and it opens more.");
  return out;
}

function cwpHintDue(read: UnlockRead): boolean {
  return read.ages.some((a) => a < 5) && !read.keys.some((k) => k.id === "cwp");
}

export type DateLine = { on: string; title: string; body: string };

export function remindersOf(read: UnlockRead, today: string): DateLine[] {
  const out: DateLine[] = [];
  const has = (id: string) => read.keys.some((k) => k.id === id && k.fit !== "near");
  if (read.pregnant) {
    if (has("healthy")) {
      const from = addDaysISO(read.due, -30 * 7);
      if (from >= today) out.push({ on: from, title: "Apply for Healthy Start", body: "From 10 weeks pregnant. It isn't backdated." });
    }
    if (has("ssmg")) {
      const from = addDaysISO(read.due, -77);
      out.push({ on: from >= today ? from : today, title: "Claim the Sure Start Maternity Grant", body: `£500 on form SF100, from 11 weeks before the due date. The window closes six months after the birth.` });
    }
    if (has("pbp")) {
      const from = addDaysISO(read.due, -16 * 7);
      out.push({ on: from >= today ? from : today, title: "Apply for the Pregnancy and Baby Payment", body: "From 24 weeks pregnant, to Social Security Scotland, until six months after the birth." });
    }
    const last = addMonthsISO(read.due, 6);
    if (has("ssmg") || has("pbp")) out.push({ on: addDaysISO(last, -14), title: "Last fortnight for the baby grant", body: "The window closes six months after the birth. If the baby came on a different day, count from the birth." });
  }
  if (has("sap") && BSG_SAP_BY >= today) out.push({ on: addDaysISO(BSG_SAP_BY, -14), title: "School Age Payment closes in two weeks", body: `Apply to Social Security Scotland by ${letterDate(BSG_SAP_BY)} if it hasn't arrived.` });
  if (has("seg") && SEG_BY >= today) out.push({ on: addDaysISO(SEG_BY, -14), title: "School Essentials Grant closes in two weeks", body: `Apply to the council by ${letterDate(SEG_BY)}.` });
  if (has("whd") && read.status === "on" && WHD_BY >= today) out.push({ on: WHD_BY, title: "Has the Warm Home Discount arrived?", body: "£150 off the electricity bill. If not, ring the supplier or 0800 030 9322." });
  return out.filter((d) => d.on >= today).sort((a, b) => a.on.localeCompare(b.on));
}

export type Message = { id: string; title: string; note: string; text: string };

export function messagesOf(read: UnlockRead, inp: UnlockInputs): Message[] {
  const out: Message[] = [];
  const want = (id: string) => read.keys.some((k) => k.id === id && k.fit !== "near") && !inp.got.includes(id);
  if (want("broadband"))
    out.push({
      id: "broadband",
      title: "To your broadband provider",
      note: "By chat or phone. Most providers check Universal Credit with the DWP in a minute, with your permission.",
      text: `Hello,

I get Universal Credit, and I'd like to move to your social tariff. Please can you tell me the price and speed, confirm there's no fee to move to it from my current contract, and send me the steps to check my eligibility.

Account holder:
Account number:
Address:

Thank you.`,
    });
  if (want("water"))
    out.push({
      id: "water",
      title: "To your water company",
      note: "Most have a form on their website; this works by email or webchat too.",
      text: `Hello,

I get Universal Credit and I'm finding the water bill hard to manage. Please can you tell me what your social tariff would take off my bill${read.ages.filter((a) => a < 19).length >= 3 ? ", and whether I can get WaterSure (I have three or more children under 19; I can have a meter fitted if needed)" : ""}, and send me the application?

Account number:
Address:

Thank you.`,
    });
  if (want("ctr"))
    out.push({
      id: "ctr",
      title: read.nation === "ni" ? "To Land & Property Services" : "To the council",
      note: "Most councils have an online form; send this through the contact form if you can't find it, and keep a copy with the date.",
      text:
        read.nation === "ni"
          ? `Hello,

I get Universal Credit and I'd like to apply for Rate Relief. Please send me the form or the link, and tell me what evidence you need.

Name:
Address:
National Insurance number:

Thank you.`
          : `Hello,

I'd like to claim Council Tax Reduction. I get Universal Credit${read.status === "waiting" ? " (claimed, first payment due)" : ""}. Please treat this message as the date of my claim, and send me the form or the link.

Name:
Address:
Council tax account number:
National Insurance number:

Thank you.`,
    });
  if (want("fsm"))
    out.push({
      id: "fsm",
      title: read.nation === "ni" ? "To the Education Authority" : "To the school office",
      note: "Apply through the council's online form if there is one; this tells the school it's on its way.",
      text: `Hello,

We get Universal Credit, and I'm applying for free school meals${read.nation === "england" ? "" : " and the uniform or clothing grant"} for my child${read.ages.filter((a) => a >= 4 && a <= 15).length === 1 ? "" : "ren"}:

Name, class:

Please let me know if you need anything else from me, and when the meals will start.${read.nation === "england" ? " If we qualify for the holiday clubs as well, I'd be grateful for the details." : ""}

Thank you.`,
    });
  return out;
}

export function unlockRule(read: UnlockRead): string {
  const nhs = read.keys.find((k) => k.id === "nhs");
  if (nhs && read.nation === "england" && nhs.fit !== "near" && (nhs.fit === "depends" || read.high !== null))
    return `Before I tick the box at the pharmacy, I look at this month's statement: take-home of ${money(read.nhsLimit)} or less.`;
  if (read.status === "not") return "I price a claim by what it opens, not by what it pays.";
  return "Every key has its own clock: I ask once for the ones that keep going, and check the monthly ones each statement.";
}

export function unlockSummary(read: UnlockRead, inp: UnlockInputs, today = todayISO()): string {
  const lines: string[] = [];
  lines.push(`What Universal Credit unlocks (worked out ${letterDate(today)})`);
  lines.push("");
  lines.push(unlockHeadline(read));
  lines.push(unlockBody(read));
  for (const c of CLOCKS) {
    const ks = keysBy(read, c.id);
    if (!ks.length) continue;
    lines.push("");
    lines.push(c.title.toUpperCase());
    for (const k of ks) {
      const v = k.value && k.fit !== "near" ? ` (about ${money(k.value)} a year)` : "";
      const tag = isGot(inp, k.id) ? " [have it]" : k.fit === "near" ? " [just over the line]" : k.fit === "depends" ? " [depends on the month]" : "";
      lines.push(`- ${k.label}${v}${tag}: ${k.how}`);
    }
  }
  const dates = remindersOf(read, today);
  if (dates.length) {
    lines.push("");
    lines.push("DATES");
    for (const d of dates) lines.push(`- ${letterDate(d.on)}: ${d.title}`);
  }
  lines.push("");
  lines.push(`Line to keep: ${unlockRule(read)}`);
  lines.push("");
  lines.push("2026/27 figures; an estimate from what was entered, not advice. Each scheme decides for itself.");
  return lines.join("\n");
}

/* ---- Storage ---- */

const NATIONS: Exclude<Nation, "">[] = ["england", "wales", "scotland", "ni"];
const STATUSES: Exclude<Status, "">[] = ["on", "waiting", "not"];
const YESNOS: Exclude<YesNo, "">[] = ["yes", "no"];
const VARIES: Exclude<Varies, "">[] = ["steady", "varies"];

function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}

function str(v: unknown, max = 20): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

export function parseUnlockInputs(raw: unknown): UnlockInputs {
  if (!raw || typeof raw !== "object") return BLANK_UNLOCKS;
  const r = raw as Record<string, unknown>;
  return {
    nation: oneOf(r.nation, NATIONS),
    status: oneOf(r.status, STATUSES),
    earnings: str(r.earnings),
    varies: oneOf(r.varies, VARIES),
    highMonth: str(r.highMonth),
    ages: str(r.ages, 40),
    due: isISODate(str(r.due)) ? str(r.due) : "",
    lcw: oneOf(r.lcw, YESNOS),
    disabledChild: oneOf(r.disabledChild, YESNOS),
    billName: oneOf(r.billName, YESNOS),
    broadband: str(r.broadband),
    items: str(r.items, 4),
    got: Array.isArray(r.got) ? r.got.filter((x): x is string => typeof x === "string" && x.length <= 20).slice(0, 30) : [],
  };
}

/**
 * The worked example: Robin, a single parent in England, on Universal Credit,
 * with a baby of eight months and a child of eight. Part-time work: £390
 * take-home on the last statement, £700 in a month with extra shifts. £38 a
 * month for broadband, an inhaler every month, electricity in their name.
 */
export function unlockExample(): UnlockInputs {
  return {
    nation: "england",
    status: "on",
    earnings: "390",
    varies: "varies",
    highMonth: "700",
    ages: "0, 8",
    due: "",
    lcw: "no",
    disabledChild: "no",
    billName: "yes",
    broadband: "38",
    items: "1",
    got: [],
  };
}
