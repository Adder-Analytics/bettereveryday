/**
 * The read behind "Prescriptions, Dentist and Eye Tests: Do You Pay, and What
 * If a Penalty Letter Comes?" (/healthcosts).
 *
 * In England most adults pay for NHS prescriptions (£9.90 an item in 2026/27,
 * frozen for a second year), NHS dentistry (three bands: £27.90, £76.60 and
 * £332.10 from 1 April 2026) and sight tests. A long list of people don't, and
 * the list is easy to get wrong in both directions:
 *
 *   - **People who pay when they needn't.** Diabetes on medication, an
 *     underactive thyroid on levothyroxine, epilepsy on continuous treatment,
 *     cancer treatment: all bring a medical exemption certificate (MedEx), but
 *     only if the GP signs an application. Pregnancy and the 12 months after a
 *     birth bring a maternity exemption certificate (MatEx), from the midwife
 *     or GP. Someone on two or more items a month who has no exemption saves
 *     money with a prescription prepayment certificate (PPC): £32.05 for 3
 *     months, £114.50 for 12 (10 monthly payments allowed), £19.80 a year for
 *     listed HRT medicines only. 12 items a year and the annual PPC has paid
 *     for itself.
 *   - **People who tick a box they don't qualify for.** The back of the
 *     prescription form is a declaration. Pharmacies don't check it at the
 *     counter; the NHS Business Services Authority (NHSBSA) checks later,
 *     against DWP records, and sends a penalty charge notice (PCN): the
 *     original charge plus a penalty of five times it, capped at £100, plus a
 *     surcharge of half the penalty (capped at £50) if nothing is paid or
 *     challenged within 28 days. The National Audit Office counted 5.6
 *     million healthcare PCNs from 2014 to 2018 and found about 30% later
 *     cancelled because a valid exemption turned out to exist (NAO, May 2019).
 *   - **The Universal Credit notch.** Universal Credit gives free prescriptions,
 *     dental treatment, sight tests, glasses vouchers and hospital travel only
 *     if net earnings in the *last assessment period* were £435 or less (£935
 *     if the award includes a child element or limited capability for work),
 *     combined for a couple. One month of overtime and the next month's tick
 *     is false. It's decided month by month; most people think of it as a
 *     status.
 *   - **Age 60 covers prescriptions and sight tests, not the dentist.**
 *     Dental treatment is free under 18 (19 in full-time education), when
 *     pregnant or within 12 months of a birth, and on the low-income benefits
 *     or an HC2 certificate. Not for age, and not for a MedEx.
 *
 * The NHS Low Income Scheme (form HC1) gives full help (HC2) or partial help
 * (HC3) on income, with savings under £16,000 (£23,250 in a care home). HC3
 * doesn't cover prescriptions. Refunds for charges paid while entitled: within
 * 3 months, with the FP57 receipt the pharmacy gives at the time (prescriptions)
 * or form HC5.
 *
 * Dentistry: a single charge covers a whole course of treatment; more
 * treatment in the same or a lower band within 2 months of finishing is free;
 * a filling, root filling, inlay, veneer or crown that fails within 12 months
 * should be redone free by the same practice. There's no registration with an
 * NHS dentist: for urgent care with no dentist, call 111; ICBs commission
 * dentistry and must help people find care.
 *
 * Scotland, Wales and Northern Ireland: prescriptions are free; dental and
 * sight test rules differ, and the tool points there.
 *
 * nhsbsa.nhs.uk, nhs.uk, gov.uk and legislation.gov.uk were blocked from the
 * sandbox. This rests on search summaries that agreed: Community Pharmacy
 * England and the Pharmaceutical Journal (2026/27 charges frozen); NHSBSA's
 * dental charges FAQ and SI 2026/265 (April 2026 bands); NHSBSA's "help your
 * patients avoid costly mistakes" and penalty charge pages, Tameside's
 * advice sheet and MoneySavingExpert (March 2026) on UC thresholds and PCNs;
 * NHSBSA's MedEx page; nhs.uk's Low Income Scheme and HTCS pages; Age UK
 * factsheet 61; the NAO's 2019 investigation. **Verify:** what changed for
 * MedEx applications from 16 July 2026 (NHSBSA says those before then
 * "usually last 5 years"); whether PPCs can still be backdated by a month;
 * which legacy benefits still pass people (Income Support and income-based
 * JSA were migrated to UC by April 2026).
 *
 * Not medical, legal or financial advice. Pure data and functions, no React.
 */

import { addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";

export { isISODate, letterDate, todayISO };

export type Region = "" | "eng" | "scot" | "wales" | "ni";
export type YN = "" | "yes" | "no";
/** Pregnant now, or a baby (or a stillbirth) in the last 12 months. */
export type Maternity = "" | "no" | "pregnant" | "baby";
/** The benefit or certificate that could pass someone. */
export type Benefit = "" | "none" | "uc" | "pc" | "legacy" | "hc2" | "hc3";
/** Conditions that bring a medical exemption certificate. */
export type Condition = "diabetes" | "thyroid" | "epilepsy" | "cancer" | "endocrine" | "myasthenia" | "fistula" | "housebound";
/** Conditions that bring a free sight test. */
export type Eye = "glaucoma" | "family" | "sight";
/** What's happening at the dentist. */
export type Dental = "" | "none" | "band1" | "urgent" | "band2" | "band3" | "repair" | "find";
/** The prescriptions: ongoing, or a short course. */
export type Course = "" | "ongoing" | "short";
/** What the NHSBSA letter is. */
export type LetterKind = "" | "pcn" | "check";
export type LetterFor = "" | "rx" | "dental" | "eyes";
/** Were you entitled at the time? */
export type Entitled = "" | "yes" | "no" | "unsure";

export type HealthInputs = {
  region: Region;
  age: string;
  /** 16 to 18 and in full-time education. */
  fte: YN;
  maternity: Maternity;
  conditions: Condition[];
  eyes: Eye[];
  /** Holds a valid MedEx or MatEx now. */
  cert: YN;
  benefit: Benefit;
  /** UC: net earnings (combined for a couple) in the last assessment period. */
  earnings: string;
  /** UC: the award includes a child element or limited capability for work. */
  higher: YN;
  /** Prescription items a month. */
  items: string;
  /** How many of those are HRT. */
  hrt: string;
  course: Course;
  dental: Dental;
  /** Has a letter come from the NHSBSA? */
  letter: YN;
  letterKind: LetterKind;
  letterFor: LetterFor;
  letterOn: string;
  /** The original charge on the letter, in pounds. */
  charge: string;
  entitled: Entitled;
  /** The date of the prescription or treatment the letter is about. */
  claimedOn: string;
  /** For the letters. */
  reference: string;
  gp: string;
  dentist: string;
};

export const BLANK_HEALTH: HealthInputs = {
  region: "",
  age: "",
  fte: "",
  maternity: "",
  conditions: [],
  eyes: [],
  cert: "",
  benefit: "",
  earnings: "",
  higher: "",
  items: "",
  hrt: "",
  course: "",
  dental: "",
  letter: "",
  letterKind: "",
  letterFor: "",
  letterOn: "",
  charge: "",
  entitled: "",
  claimedOn: "",
  reference: "",
  gp: "",
  dentist: "",
};

/** England, 2026/27 (frozen for a second year). */
export const RX_ITEM = 9.9;
export const PPC_3 = 32.05;
export const PPC_12 = 114.5;
/** The 12-month PPC can be paid in 10 monthly instalments. */
export const PPC_12_INSTALMENTS = 10;
export const PPC_HRT = 19.8;
/** England, from 1 April 2026. */
export const BAND_1 = 27.9;
export const BAND_2 = 76.6;
export const BAND_3 = 332.1;
/** Universal Credit: net earnings in the last assessment period. */
export const UC_LIMIT = 435;
export const UC_LIMIT_HIGHER = 935;
/** The NHS Low Income Scheme savings limit (higher in a care home). */
export const LIS_SAVINGS = 16000;
export const LIS_SAVINGS_CAREHOME = 23250;
/** Penalty: five times the charge, capped. Surcharge: half the penalty, capped. */
export const PENALTY_TIMES = 5;
export const PENALTY_CAP = 100;
export const SURCHARGE_CAP = 50;
export const PCN_DAYS = 28;
/** Refunds (FP57, HC5): within three months of paying. */
export const REFUND_MONTHS = 3;
/** Dental: failed restorations redone free within 12 months; more treatment free within 2 months. */
export const REPAIR_MONTHS = 12;
export const FOLLOWON_MONTHS = 2;
/** NAO, Investigation into penalty charge notices in healthcare, May 2019. */
export const NAO_PCNS_MILLIONS = 5.6;
export const NAO_CANCELLED_PCT = 30;

export const CONDITION_LABEL: Record<Condition, string> = {
  diabetes: "Diabetes treated with tablets or insulin (not diet alone)",
  thyroid: "An underactive thyroid treated with thyroxine (levothyroxine)",
  epilepsy: "Epilepsy that needs continuous treatment",
  cancer: "Being treated for cancer, or the effects of cancer or its treatment",
  endocrine: "Addison's disease, hypopituitarism or diabetes insipidus, or hypoparathyroidism",
  myasthenia: "Myasthenia gravis",
  fistula: "A permanent stoma or fistula that needs a dressing or appliance",
  housebound: "A continuing physical disability that means I can't go out without help",
};

export const EYE_LABEL: Record<Eye, string> = {
  glaucoma: "Glaucoma, or an eye doctor says I'm at risk of it",
  family: "I'm 40 or over and a parent, brother, sister or child has glaucoma",
  sight: "I'm registered sight impaired or severely sight impaired",
};

export type Status = "free" | "pay" | "partial" | "check" | "na";
export type RowId = "rx" | "dental" | "sight" | "glasses" | "travel";
export type Row = { id: RowId; label: string; status: Status; value: string; why: string };

export type Plan = { id: "item" | "ppc3" | "ppc12" | "hrt"; label: string; cost: number };

export type Verdict =
  | "challenge" // a letter, and you were entitled
  | "owe" // a letter, and you weren't
  | "unsure" // a letter, and you're not sure
  | "ucover" // UC, earnings over the line: don't tick
  | "uccheck" // UC, earnings not entered
  | "getcert" // a condition or pregnancy and no certificate
  | "free" // prescriptions free
  | "ppc" // paying, and a PPC saves money
  | "pay" // paying, per item is cheapest (or no prescriptions)
  | "dentist" // no prescriptions, the dental question is the point
  | "other"; // Scotland, Wales, Northern Ireland

export type HealthRead = HealthInputs & {
  verdict: Verdict;
  ageN: number | null;
  itemsN: number;
  hrtN: number;
  earningsN: number | null;
  chargeN: number | null;
  ucLimit: number;
  /** UC passes this month: true, false, or null if earnings aren't entered. */
  ucPasses: boolean | null;
  /** Why prescriptions are free, if they are (or would be with a certificate). */
  rxReasons: string[];
  rxFree: boolean;
  needsCert: "" | "medex" | "matex";
  rows: Row[];
  plans: Plan[];
  best: Plan | null;
  saving: number;
  penalty: number | null;
  surcharge: number | null;
  surchargeOn: string;
  refundBy: string;
};

function num(s: string, max: number): number | null {
  const v = parseFloat(s.replace(/[^\d.]/g, ""));
  return Number.isFinite(v) && v >= 0 ? Math.min(v, max) : null;
}

export function money(n: number): string {
  const r = Math.round(n * 100) / 100;
  return `£${Number.isInteger(r) ? r.toLocaleString("en-GB") : r.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/** A penalty for a given original charge: 5×, capped at £100; the surcharge is half of that, capped at £50. */
export function penaltyOf(charge: number): { penalty: number; surcharge: number } {
  const penalty = Math.min(Math.round(charge * PENALTY_TIMES * 100) / 100, PENALTY_CAP);
  return { penalty, surcharge: Math.min(Math.round(penalty * 50) / 100, SURCHARGE_CAP) };
}

/** Plans for a year (ongoing) or three months (a short course), cheapest first. */
export function plansOf(items: number, hrt: number, course: Course): Plan[] {
  if (items <= 0) return [];
  const h = Math.min(hrt, items);
  if (course === "short") {
    const p: Plan[] = [
      { id: "item", label: "Pay per item for 3 months", cost: Math.round(items * 3 * RX_ITEM * 100) / 100 },
      { id: "ppc3", label: "A 3-month prepayment certificate", cost: PPC_3 },
    ];
    return p.sort((a, b) => a.cost - b.cost);
  }
  const p: Plan[] = [
    { id: "item", label: "Pay per item for a year", cost: Math.round(items * 12 * RX_ITEM * 100) / 100 },
    { id: "ppc3", label: "Four 3-month certificates", cost: Math.round(PPC_3 * 4 * 100) / 100 },
    { id: "ppc12", label: "A 12-month prepayment certificate", cost: PPC_12 },
  ];
  if (h > 0) p.push({ id: "hrt", label: h === items ? "The HRT certificate" : "The HRT certificate, and pay for the rest", cost: Math.round((PPC_HRT + (items - h) * 12 * RX_ITEM) * 100) / 100 });
  return p.sort((a, b) => a.cost - b.cost || (a.id === "item" ? -1 : 0));
}

const LOW_BENEFIT_WORD: Record<"pc" | "legacy" | "hc2", string> = {
  pc: "Pension Credit Guarantee Credit",
  legacy: "income-based JSA, income-related ESA or Income Support",
  hc2: "an HC2 certificate",
};

export function readHealth(inp: HealthInputs): HealthRead | null {
  if (!inp.region) return null;
  const ageN = num(inp.age, 120);
  const itemsN = Math.round(num(inp.items, 30) ?? 0);
  const hrtN = Math.min(Math.round(num(inp.hrt, 30) ?? 0), itemsN);
  const earningsN = num(inp.earnings, 100000);
  const chargeN = num(inp.charge, 5000);
  const ucLimit = inp.higher === "yes" ? UC_LIMIT_HIGHER : UC_LIMIT;
  const ucPasses = inp.benefit !== "uc" ? null : earningsN === null ? null : earningsN <= ucLimit;

  const base: Omit<HealthRead, "verdict"> = {
    ...inp,
    ageN,
    itemsN,
    hrtN,
    earningsN,
    chargeN,
    ucLimit,
    ucPasses,
    rxReasons: [],
    rxFree: false,
    needsCert: "",
    rows: [],
    plans: [],
    best: null,
    saving: 0,
    penalty: null,
    surcharge: null,
    surchargeOn: "",
    refundBy: "",
  };

  if (inp.region !== "eng") return { ...base, verdict: "other" };
  if (ageN === null) return null;

  const young = ageN < 16;
  const student = ageN >= 16 && ageN < 19 && inp.fte === "yes";
  const sixty = ageN >= 60;
  const mat = inp.maternity === "pregnant" || inp.maternity === "baby";
  const med = inp.conditions.length > 0;
  const low = inp.benefit === "pc" || inp.benefit === "legacy" || inp.benefit === "hc2" || (inp.benefit === "uc" && ucPasses === true);
  const lowWord =
    inp.benefit === "uc"
      ? `Universal Credit, with earnings of ${money(ucLimit)} or less last assessment period`
      : inp.benefit === "pc" || inp.benefit === "legacy" || inp.benefit === "hc2"
        ? LOW_BENEFIT_WORD[inp.benefit]
        : "";

  const ucWhy = `Free if your net earnings last assessment period were ${money(ucLimit)} or less. Check your Universal Credit statement first.`;
  const hc3Why = "Your HC3 certificate says how much you pay towards it; the NHS pays the rest.";

  // Prescriptions.
  const rx: string[] = [];
  if (young) rx.push("under 16");
  if (student) rx.push("16 to 18 and in full-time education");
  if (sixty) rx.push("60 or over");
  if (low) rx.push(lowWord);
  if (mat) rx.push(inp.maternity === "pregnant" ? "pregnant (with a MatEx)" : "a baby in the last 12 months (with a MatEx)");
  if (med) rx.push("a listed medical condition (with a MedEx)");
  const automatic = young || student || sixty || low;
  const needsCert: HealthRead["needsCert"] = automatic || inp.cert === "yes" ? "" : mat ? "matex" : med ? "medex" : "";
  const rxFree = rx.length > 0;

  const plans = rxFree ? [] : plansOf(itemsN, hrtN, inp.course);
  const itemPlan = plans.find((p) => p.id === "item");
  const best = plans[0] ?? null;
  const saving = best && itemPlan && best.id !== "item" ? Math.round((itemPlan.cost - best.cost) * 100) / 100 : 0;

  const ucUnknown = inp.benefit === "uc" && ucPasses === null;
  const ucFails = inp.benefit === "uc" && ucPasses === false;

  const rows: Row[] = [];
  rows.push({
    id: "rx",
    label: "Prescriptions",
    status: rxFree ? (needsCert ? "check" : "free") : ucUnknown ? "check" : itemsN === 0 ? "pay" : "pay",
    value: rxFree ? (needsCert ? "Free, with the certificate" : "Free") : ucUnknown ? "Depends on last month" : `${money(RX_ITEM)} an item`,
    why: rxFree
      ? `Because: ${rx.join("; ")}.${needsCert ? ` You need the ${needsCert === "matex" ? "maternity" : "medical"} exemption certificate before you tick the box.` : ""}`
      : ucUnknown
        ? `Free if your net earnings last assessment period were ${money(ucLimit)} or less. Check your Universal Credit statement before you tick.`
        : ucFails
          ? `Your earnings last assessment period were over ${money(ucLimit)}, so Universal Credit doesn't pass you this month.`
          : best && best.id !== "item"
            ? `${best.label} would save about ${money(saving)}.`
            : "No exemption from what you entered.",
  });

  // Dentist.
  const dentFree = ageN < 18 || (ageN < 19 && inp.fte === "yes") || mat || low;
  const dentWhy: string[] = [];
  if (ageN < 18) dentWhy.push("under 18");
  else if (ageN < 19 && inp.fte === "yes") dentWhy.push("under 19 and in full-time education");
  if (mat) dentWhy.push(inp.maternity === "pregnant" ? "pregnant" : "a baby in the last 12 months");
  if (low) dentWhy.push(lowWord);
  rows.push({
    id: "dental",
    label: "NHS dentist",
    status: dentFree ? "free" : inp.benefit === "hc3" ? "partial" : ucUnknown ? "check" : "pay",
    value: dentFree ? "Free" : inp.benefit === "hc3" ? "Part, per your HC3" : ucUnknown ? "Depends on last month" : `${money(BAND_1)} / ${money(BAND_2)} / ${money(BAND_3)}`,
    why: dentFree
      ? `Because: ${dentWhy.join("; ")}.`
      : ucUnknown
        ? ucWhy
        : inp.benefit === "hc3"
          ? hc3Why
          : sixty || med
        ? `${sixty ? "Free prescriptions at 60 don't extend to the dentist" : "A medical exemption certificate doesn't cover the dentist"}. One charge per course of treatment, by band.`
        : "One charge per course of treatment: Band 1 (check-up, X-rays, urgent care), Band 2 (fillings, root canals, extractions), Band 3 (crowns, dentures, bridges).",
  });

  // Sight test.
  const sightFree = young || student || sixty || low || inp.conditions.includes("diabetes") || inp.eyes.length > 0;
  const sightWhy: string[] = [];
  if (young) sightWhy.push("under 16");
  if (student) sightWhy.push("16 to 18 and in full-time education");
  if (sixty) sightWhy.push("60 or over");
  if (inp.conditions.includes("diabetes")) sightWhy.push("diabetes");
  if (inp.eyes.includes("glaucoma")) sightWhy.push("glaucoma, or at risk of it");
  if (inp.eyes.includes("family")) sightWhy.push("40 or over with close family glaucoma");
  if (inp.eyes.includes("sight")) sightWhy.push("registered sight impaired");
  if (low) sightWhy.push(lowWord);
  rows.push({
    id: "sight",
    label: "NHS sight test",
    status: sightFree ? "free" : inp.benefit === "hc3" ? "partial" : ucUnknown ? "check" : "pay",
    value: sightFree ? "Free" : inp.benefit === "hc3" ? "Part, per your HC3" : ucUnknown ? "Depends on last month" : "Opticians set the price",
    why: sightFree
      ? `Because: ${sightWhy.join("; ")}.`
      : ucUnknown
        ? ucWhy
        : inp.benefit === "hc3"
          ? hc3Why
          : `Opticians charge for a private test; many run offers.${mat ? " Pregnancy doesn't make it free." : ""}`,
  });

  // Glasses voucher.
  const voucher = young || student || low;
  rows.push({
    id: "glasses",
    label: "Glasses or contact lenses",
    status: voucher ? "free" : inp.benefit === "hc3" ? "partial" : ucUnknown ? "check" : "pay",
    value: voucher ? "A voucher" : inp.benefit === "hc3" ? "A smaller voucher" : ucUnknown ? "Depends on last month" : "You pay",
    why: ucUnknown && !voucher
      ? ucWhy
      : voucher
      ? "The optician gives an NHS voucher towards glasses or lenses; its value depends on the prescription. A pair within the voucher's value costs nothing."
      : sixty
        ? "At 60 the test is free but the glasses aren't, unless you're on one of the low-income benefits, or need complex lenses."
        : "Unless you need complex lenses, or you're on one of the low-income benefits.",
  });

  // Hospital travel.
  rows.push({
    id: "travel",
    label: "Travel to hospital appointments",
    status: low ? "free" : inp.benefit === "hc3" ? "partial" : ucUnknown ? "check" : "pay",
    value: low ? "Refunded" : inp.benefit === "hc3" ? "Part refunded" : ucUnknown ? "Depends on last month" : "You pay",
    why: ucUnknown && !low
      ? ucWhy
      : low
      ? `When a doctor or dentist has referred you to hospital for specialist treatment or tests. Claim at the hospital's cashier, or within ${REFUND_MONTHS} months on form HC5(T).`
      : "The Healthcare Travel Costs Scheme refunds fares only on the low-income benefits or an HC2 or HC3 certificate.",
  });

  // A letter.
  let penalty: number | null = null;
  let surcharge: number | null = null;
  if (inp.letter === "yes" && chargeN !== null && chargeN > 0) {
    const p = penaltyOf(chargeN);
    penalty = p.penalty;
    surcharge = p.surcharge;
  }
  const surchargeOn = inp.letter === "yes" && isISODate(inp.letterOn) ? addDaysISO(inp.letterOn, PCN_DAYS) : "";
  const refundBy = isISODate(inp.claimedOn) ? addMonthsISO(inp.claimedOn, REFUND_MONTHS) : "";

  let verdict: Verdict;
  if (inp.letter === "yes" && inp.entitled === "yes") verdict = "challenge";
  else if (inp.letter === "yes" && inp.entitled === "no") verdict = "owe";
  else if (inp.letter === "yes") verdict = "unsure";
  else if (ucFails && !automatic && !(mat || med) && itemsN > 0) verdict = "ucover";
  else if (ucUnknown && !automatic && !(mat || med)) verdict = "uccheck";
  else if (needsCert) verdict = "getcert";
  else if (rxFree) verdict = "free";
  else if (best && best.id !== "item") verdict = "ppc";
  else if (itemsN === 0 && inp.dental && inp.dental !== "none") verdict = "dentist";
  else verdict = "pay";

  return { ...base, verdict, rxReasons: rx, rxFree, needsCert, rows, plans, best, saving, penalty, surcharge, surchargeOn, refundBy };
}

const REGION_NAME: Record<Exclude<Region, "" | "eng">, string> = { scot: "Scotland", wales: "Wales", ni: "Northern Ireland" };

function bandOf(d: Dental): number | null {
  return d === "band1" || d === "urgent" ? BAND_1 : d === "band2" ? BAND_2 : d === "band3" ? BAND_3 : null;
}

export function healthHeadline(r: HealthRead): string {
  switch (r.verdict) {
    case "challenge":
      return r.surchargeOn ? `Challenge it, with proof, before ${letterDate(r.surchargeOn)}` : "Challenge it, with proof, within 28 days";
    case "owe":
      return r.surchargeOn ? `Pay or set up a Direct Debit by ${letterDate(r.surchargeOn)}` : "Pay or set up a Direct Debit within 28 days";
    case "unsure":
      return "Find the month first, then decide";
    case "ucover":
      return "Don't tick the Universal Credit box this month";
    case "uccheck":
      return "Check last month's earnings before you tick the box";
    case "getcert":
      return r.needsCert === "matex" ? "Get the maternity exemption certificate first" : "Ask the GP for a medical exemption certificate";
    case "free":
      return r.dental && !["none", ""].includes(r.dental) && r.rows.find((x) => x.id === "dental")?.status === "pay"
        ? "Prescriptions free; the dentist isn't"
        : "Your prescriptions are free";
    case "ppc":
      return r.saving < 10
        ? `The 12-month certificate just about pays: ${money(r.saving)} a year`
        : `${r.best?.id === "hrt" ? "Buy the HRT certificate" : r.best?.id === "ppc3" ? "Buy the 3-month certificate" : "Buy the 12-month certificate"}: it saves about ${money(r.saving)}`;
    case "dentist":
      return r.dental === "repair"
        ? "Failed within a year? Ask for it to be redone free"
        : r.dental === "find"
          ? "No NHS dentist: who has to help"
          : `The dentist: ${money(bandOf(r.dental) ?? BAND_1)} for the whole course`;
    case "pay":
      return r.itemsN > 0 ? "Paying per item is cheapest for now" : "No exemption from what you entered";
    case "other":
      return `${REGION_NAME[r.region as Exclude<Region, "" | "eng">]}: prescriptions are free`;
  }
}

export function healthBody(r: HealthRead): string {
  const what = r.letterFor === "dental" ? "free dental treatment" : r.letterFor === "eyes" ? "a free sight test or glasses voucher" : "a free prescription";
  switch (r.verdict) {
    case "challenge":
      return `If you were entitled on the day you claimed ${what}, the penalty should be cancelled, but only if you show it. Challenge through the NHSBSA's "respond to your letter" service, or in writing, with the proof for that date: the certificate, or the Universal Credit statement for the assessment period before it. Do it within ${PCN_DAYS} days of the letter, or a surcharge is added.`;
    case "owe":
      return `If you weren't entitled, the NHSBSA charges the original amount plus a penalty of up to five times it, capped at ${money(PENALTY_CAP)}.${r.penalty !== null && r.chargeN !== null ? ` On your letter that's ${money(r.chargeN)} plus ${money(r.penalty)}.` : ""} Nothing paid or set up within ${PCN_DAYS} days adds a surcharge of half the penalty${r.surcharge !== null ? ` (${money(r.surcharge)})` : ""}, and after that it goes to debt recovery. You can pay in instalments by Direct Debit. Being misadvised at the pharmacy isn't usually accepted, but if you have a real reason, say so.`;
    case "unsure":
      return `Most letters about Universal Credit come down to one month: the assessment period before the day you claimed. Find the statement for it and look at your earnings. ${money(UC_LIMIT)} or less passes; ${money(UC_LIMIT_HIGHER)} if the award includes a child or limited capability for work. If you had a valid certificate that day, that settles it. Then challenge or pay, within ${PCN_DAYS} days of the letter.`;
    case "ucover":
      return `Universal Credit only passes you for free prescriptions, dental treatment and sight tests in a month after an assessment period with net earnings of ${money(r.ucLimit)} or less${r.higher === "yes" ? "" : ` (${money(UC_LIMIT_HIGHER)} if the award includes a child or limited capability for work)`}. Yours were ${money(r.earningsN ?? 0)}. Tick the box anyway and the NHSBSA will match it against DWP records months later and send a penalty. Pay this month${r.itemsN > 0 && r.course !== "short" ? `. If your pay often goes over the line, a 12-month prepayment certificate (${money(PPC_12)}) covers every month whatever you earn; at ${r.itemsN} item${r.itemsN === 1 ? "" : "s"} a month it pays for itself if about ${Math.ceil(PPC_12 / (r.itemsN * RX_ITEM))} months a year are over` : ""}.`;
    case "uccheck":
      return `On Universal Credit, free prescriptions and dental treatment depend on one number: your net earnings in the last assessment period (combined, for a couple). ${money(UC_LIMIT)} or less, or ${money(UC_LIMIT_HIGHER)} if the award includes a child or limited capability for work. It can change month by month, so the tick that was true in March can be false in April. Look at your latest statement, then come back with the number.`;
    case "getcert":
      return r.needsCert === "matex"
        ? "Pregnancy, and the 12 months after a birth, make prescriptions and NHS dental treatment free. For prescriptions you need a maternity exemption certificate (MatEx), applied for through your midwife, GP or health visitor. Until it arrives, ask the pharmacy for an FP57 refund receipt when you pay, and claim it back."
        : "What you've ticked brings a medical exemption certificate (MedEx), which makes every prescription free, for anything, not just the condition. But it isn't automatic: the GP practice has to apply for you. Without it, ticking the box is a claim you can't prove. Until it arrives, pay and ask for an FP57 refund receipt.";
    case "free":
      return `Your prescriptions are free: ${r.rxReasons.join("; ")}. Tick the box that matches on the back of the form (or tell the pharmacy) every time. ${r.rows.find((x) => x.id === "dental")?.status === "free" ? "The dentist is free too." : "The dentist isn't: that's charged by band, per course of treatment."}`;
    case "ppc": {
      const b = r.best!;
      return `At ${r.itemsN} item${r.itemsN === 1 ? "" : "s"} a month, paying per item costs about ${money(r.plans.find((p) => p.id === "item")?.cost ?? 0)} ${r.course === "short" ? "over three months" : "a year"}. ${b.label} costs ${money(b.cost)}${b.id === "ppc12" ? ` (or ${PPC_12_INSTALMENTS} monthly payments of ${money(PPC_12 / PPC_12_INSTALMENTS)})` : ""}. It covers every NHS prescription in England${b.id === "hrt" ? " for the listed HRT medicines" : ""} for the period, however many. Buy it online from the NHSBSA or at a pharmacy.`;
    }
    case "dentist":
      if (r.dental === "repair")
        return `A filling, root filling, inlay, veneer or crown that fails within ${REPAIR_MONTHS} months should be redone free by the same NHS practice (unless another dentist has worked on the tooth). Ask in writing.`;
      if (r.dental === "find")
        return "There's no registration with an NHS dentist and no catchment: any practice with NHS capacity can take you. Practices fill up and open again, so ring around. For pain, swelling or a broken tooth, call 111: urgent NHS dental care doesn't need a regular dentist. And the integrated care board (ICB) commissions dentistry: if you can't find one, write and ask it to help.";
      return `NHS dental charges are per course of treatment, not per visit: one charge covers everything in that course, however many appointments. More treatment in the same or a lower band within ${FOLLOWON_MONTHS} months of finishing is free. A practice can't refuse you NHS treatment and offer the same thing privately.`;
    case "pay":
      return r.itemsN > 0
        ? `At ${r.itemsN} item${r.itemsN === 1 ? "" : "s"} a month, paying per item (${money(RX_ITEM)}) is cheaper than a prepayment certificate. The 12-month certificate pays for itself at 12 items a year; the 3-month one at 4 in three months. If your income is low, the NHS Low Income Scheme may still help.`
        : "From what you entered, nothing makes NHS charges free for you. If your income is low, the NHS Low Income Scheme can give full or partial help (form HC1), with savings under £16,000.";
    case "other":
      return r.region === "scot"
        ? "Prescriptions are free for everyone in Scotland, and so are NHS eye examinations. NHS dental check-ups are free; treatment is charged at 80% of the cost up to a cap, with exemptions much like England's (under 26 free, pregnant, low-income benefits). Ask the practice for its charges."
        : r.region === "wales"
          ? "Prescriptions are free for everyone in Wales. NHS dental treatment has its own bands, lower than England's, with exemptions for under-25s for check-ups, pregnancy and low-income benefits. Some sight tests are free (60+, under 16, diabetes, glaucoma risk, low-income benefits). Ask the practice for its charges."
          : "Prescriptions are free for everyone in Northern Ireland. NHS dental treatment is charged at 80% of the cost up to a cap, with exemptions for under 18s, pregnancy and low-income benefits. Ask the practice for its charges.";
  }
}

export type Tile = { label: string; value: string; note: string };

export function tilesOf(r: HealthRead): Tile[] {
  if (r.region !== "eng") return [];
  const t: Tile[] = [];
  if (r.verdict === "challenge" || r.verdict === "owe" || r.verdict === "unsure") {
    if (r.chargeN !== null && r.penalty !== null) {
      t.push({ label: "Charge + penalty", value: money(r.chargeN + r.penalty), note: `${money(r.chargeN)} charge, ${money(r.penalty)} penalty (five times, capped at ${money(PENALTY_CAP)}).` });
      t.push({ label: "After 28 days", value: money(r.chargeN + r.penalty + (r.surcharge ?? 0)), note: `Plus a ${money(r.surcharge ?? 0)} surcharge if nothing is paid, set up or challenged.` });
    }
    if (r.surchargeOn) t.push({ label: "Act by", value: letterDate(r.surchargeOn), note: `${PCN_DAYS} days from the letter's date.` });
    return t;
  }
  if (r.benefit === "uc" && r.earningsN !== null)
    t.push({ label: "Your earnings line", value: money(r.ucLimit), note: `Net, last assessment period. You entered ${money(r.earningsN)}: ${r.ucPasses ? "under it, so free this month." : "over it, so not this month."}` });
  if (r.plans.length) {
    const item = r.plans.find((p) => p.id === "item");
    if (item) t.push({ label: r.course === "short" ? "Per item, 3 months" : "Per item, a year", value: money(item.cost), note: `${r.itemsN} a month at ${money(RX_ITEM)}.` });
    const cert = r.plans.find((p) => p.id === (r.course === "short" ? "ppc3" : r.hrtN > 0 && r.best?.id === "hrt" ? "hrt" : "ppc12"));
    if (cert) t.push({ label: cert.id === "ppc12" ? "12-month certificate" : cert.id === "ppc3" ? "3-month certificate" : "With the HRT certificate", value: money(cert.cost), note: cert.id === "ppc12" ? `Or ${PPC_12_INSTALMENTS} × ${money(PPC_12 / PPC_12_INSTALMENTS)} by Direct Debit.` : cert.id === "hrt" ? `${money(PPC_HRT)} a year for listed HRT medicines.` : "Covers every item for 3 months." });
  } else if (r.rxFree && !r.needsCert) {
    t.push({ label: "Prescriptions", value: "Free", note: r.rxReasons[0] ? `Because: ${r.rxReasons[0]}.` : "" });
  }
  const band = bandOf(r.dental);
  if (band !== null && r.rows.find((x) => x.id === "dental")?.status === "pay")
    t.push({ label: "This course at the dentist", value: money(band), note: "One charge, however many visits it takes." });
  return t.slice(0, 3);
}

export type Step = { title: string; body: string };

export function stepsOf(r: HealthRead): Step[] {
  const s: Step[] = [];
  switch (r.verdict) {
    case "challenge":
      s.push({ title: "Find the proof for that date", body: "The certificate that was valid on the day, or the Universal Credit statement for the assessment period before it (from your online journal), or the benefit award letter." });
      s.push({ title: "Challenge it", body: "Online through the NHSBSA's \"respond to your letter\" service (the link is on the letter), or by post with the letter below. Quote the reference." });
      s.push({ title: "Keep a copy, and a screenshot", body: "With the date you sent it. If a surcharge appears anyway, it's your evidence." });
      break;
    case "owe":
      s.push({ title: "Pay, or set up a Direct Debit, before the date", body: `That stops the surcharge. Online, by phone (0300 330 9291 for prescriptions) or by post. Spread it if you need to: the Direct Debit counts as setting it up.` });
      s.push({ title: "If there's a real reason, write", body: "A wrong certificate date, a DWP error, an illness at the time. Say what happened and ask for the penalty to be waived. Pay the original charge meanwhile." });
      s.push({ title: "Then stop it happening again", body: "Look at the prepayment certificate figures below. If your earnings swing around the line, a certificate removes the monthly question." });
      break;
    case "unsure":
      s.push({ title: "Find the date of the prescription or treatment", body: "It's on the letter." });
      s.push({ title: "Find the assessment period before it", body: `Your Universal Credit journal has a statement for every month. Look at "take-home pay". ${money(UC_LIMIT)} or less passes; ${money(UC_LIMIT_HIGHER)} with a child element or limited capability for work.` });
      s.push({ title: "Then challenge or pay, before the date", body: "Change your answer above to yes or no and the read changes with it." });
      break;
    case "ucover":
      s.push({ title: "Pay for this month's items", body: "Or buy a prepayment certificate, which covers you whatever you earn." });
      s.push({ title: "Check again next month", body: "When the next statement arrives. If earnings drop back under the line, the box is true again." });
      s.push({ title: "Ask about the Low Income Scheme", body: "On a low income but over the line, an HC2 or HC3 certificate may still help (form HC1)." });
      break;
    case "uccheck":
      s.push({ title: "Open your latest Universal Credit statement", body: "In the online journal. Look at take-home pay for the assessment period (a couple's combined)." });
      s.push({ title: "Enter it above", body: "The read tells you whether to tick the box this month." });
      break;
    case "getcert":
      if (r.needsCert === "matex") {
        s.push({ title: "Ask the midwife, GP or health visitor for form FW8", body: "They sign it and send it. The certificate lasts until 12 months after the due date (or the birth, if you apply afterwards)." });
      } else {
        s.push({ title: "Ask the GP practice to apply for a MedEx", body: "Use the letter below, or ask at reception. The practice sends the application (form FP92A, or online); the certificate comes in the post." });
        s.push({ title: "Diarise the expiry", body: "MedEx certificates last for years, but they end. The NHSBSA usually writes first; if it doesn't, the box becomes untrue on the day it expires." });
      }
      s.push({ title: "Until it arrives, pay and keep the FP57", body: `Ask the pharmacy for an FP57 refund receipt at the time; it can't be given later. Claim within ${REFUND_MONTHS} months.` });
      break;
    case "free":
      s.push({ title: "Tick the matching box every time", body: "Or show the certificate. The pharmacy can ask for proof; if you don't have it with you, it doesn't stop you getting the medicine." });
      break;
    case "ppc":
      s.push({ title: "Buy it from the NHSBSA, or at a pharmacy", body: `Online, by phone, or at many pharmacies. The 12-month one can be paid in ${PPC_12_INSTALMENTS} monthly instalments.` });
      s.push({ title: "Start it from the date of your next prescription", body: "It covers every NHS prescription in England for the period. If you've paid for items in the last month, ask whether it can start earlier, and claim back with the FP57 receipts." });
      s.push({ title: "Diarise the renewal", body: "It doesn't renew unless you set it to. An expired certificate makes the box untrue." });
      break;
    case "dentist":
      if (r.dental === "find") {
        s.push({ title: "Search nhs.uk's \"find a dentist\" and ring", body: "Ask whether they're taking NHS patients, for adults or children. Lists change week by week." });
        s.push({ title: "In pain, swelling or a broken tooth: call 111", body: "For urgent NHS dental care, with or without a regular dentist." });
        s.push({ title: "Still nothing? Write to the ICB", body: "The integrated care board commissions NHS dentistry in your area. Ask it to help you find care, in writing." });
      } else if (r.dental === "repair") {
        s.push({ title: "Go back to the same practice", body: `Within ${REPAIR_MONTHS} months of the original work. Ask for it to be redone free under the NHS, in writing.` });
      } else {
        s.push({ title: "Ask for the treatment plan in writing", body: "Before treatment starts: which band, the charge, and what's NHS and what's private." });
      }
      break;
    case "other":
      s.push({ title: "Ask the practice for its charges before treatment", body: "Dental and sight test charges and exemptions differ from England's. Ask what band or charge applies and whether you're exempt." });
      s.push({ title: "On a low income?", body: "Your nation's NHS has a low income scheme for dental, sight and travel costs too. Search its \"help with health costs\" page." });
      return s;
    default:
      if (r.itemsN > 0) s.push({ title: "Watch the count", body: "If you reach 4 items in three months, or 12 in a year, a prepayment certificate starts to pay." });
      s.push({ title: "If your income is low, try the Low Income Scheme", body: "Form HC1, online or by post. An HC2 makes everything free; an HC3 covers part (not prescriptions)." });
  }
  if (r.verdict !== "dentist") {
    if (r.dental === "find") s.push({ title: "No NHS dentist?", body: "Call 111 for urgent care; ring around for a routine one; write to the ICB if nothing turns up (letter below)." });
    if (r.dental === "repair") s.push({ title: "Something done in the last year has failed?", body: `Ask the same practice to redo it free (within ${REPAIR_MONTHS} months; letter below).` });
  }
  return s;
}

export function checksOf(r: HealthRead): string[] {
  const c: string[] = [];
  if (r.region !== "eng") {
    c.push("If you get prescriptions in England (at a pharmacy there, or from a GP in England), the English charges and rules apply.");
    c.push("Penalty letters happen in the other nations too, for dental treatment and sight tests: tick only what you can prove.");
    return c;
  }
  c.push("The back of the prescription form is a declaration. The pharmacy doesn't check it at the counter; the NHSBSA checks later, against DWP and certificate records, and sends the penalty months afterwards.");
  if (r.benefit === "uc" || r.verdict === "unsure")
    c.push(`Universal Credit passes you only in a month after an assessment period with net earnings of ${money(UC_LIMIT)} or less (${money(UC_LIMIT_HIGHER)} with a child element or limited capability for work), combined for a couple. Not being paid any UC that month (earnings too high) also means no exemption.`);
  if (r.ageN !== null && r.ageN >= 60) c.push("At 60, prescriptions and sight tests become free automatically. The dentist doesn't, and neither do glasses, unless you're on Pension Credit Guarantee Credit or another low-income benefit.");
  if (r.conditions.length) c.push("A medical exemption certificate covers every prescription, not only the medicine for the condition. It doesn't cover the dentist.");
  if (r.maternity === "pregnant" || r.maternity === "baby") c.push("Pregnancy and a baby in the last 12 months make NHS dental treatment free too (show the MatEx, the MATB1 or the birth certificate). Not sight tests.");
  c.push("Always free, whoever you are: contraception, and medicines given to you in hospital or at the GP surgery.");
  c.push(`Paid for something you didn't need to? For prescriptions, the FP57 receipt (ask at the time) and a claim within ${REFUND_MONTHS} months. For dental, sight tests and travel, form HC5 within ${REFUND_MONTHS} months.`);
  if (r.dental && r.dental !== "none" && r.dental !== "find")
    c.push(`At the dentist: one charge per course of treatment; anything else in the same or a lower band within ${FOLLOWON_MONTHS} months of finishing is free; failed fillings, root fillings and crowns redone free within ${REPAIR_MONTHS} months. Urgent treatment is a Band 1 charge (${money(BAND_1)}).`);
  if (r.verdict === "owe" || r.verdict === "challenge" || r.verdict === "unsure")
    c.push(`The National Audit Office found ${NAO_PCNS_MILLIONS} million healthcare penalty notices issued from 2014 to 2018, and about ${NAO_CANCELLED_PCT}% later cancelled because a valid exemption turned out to exist. Checking is worth it.`);
  return c;
}

export type DateLine = { on: string; title: string; body: string };

export function remindersOf(r: HealthRead, today: string): DateLine[] {
  const d: DateLine[] = [];
  const add = (on: string, title: string, body: string) => {
    if (on && on >= today) d.push({ on, title, body });
  };
  if (r.surchargeOn) {
    add(addDaysISO(r.surchargeOn, -7), "A week left on the NHS penalty letter", "Challenge, pay, or set up a Direct Debit before the surcharge.");
    add(r.surchargeOn, "Last day before the surcharge", "Challenge, pay, or set up a Direct Debit today.");
  }
  if (r.refundBy) add(addDaysISO(r.refundBy, -7), "A week left to claim the NHS refund", "FP57 (prescriptions) or HC5 (dental, sight tests, travel).");
  return d.sort((a, b) => (a.on < b.on ? -1 : a.on > b.on ? 1 : 0));
}

export type Message = { id: string; title: string; note: string; text: string };

function sign(nhs = false): string {
  return `Yours sincerely,\n\n[Your name]\nDate of birth: [date]${nhs ? "\nNHS number: [number]" : ""}\n[Your address]\n[Your phone and email]`;
}

function opening(to: string, subject: string): string {
  return [`To: ${to}`, `Date: ${letterDate(todayISO())}`, "", subject, "", "Dear Sir or Madam,", ""].join("\n");
}

export function messagesOf(r: HealthRead): Message[] {
  const m: Message[] = [];
  if (r.region !== "eng") return m;
  const ref = r.reference.trim() || "[reference on the letter]";
  const on = isISODate(r.claimedOn) ? letterDate(r.claimedOn) : "[date of the prescription or treatment]";
  const what = r.letterFor === "dental" ? "NHS dental treatment" : r.letterFor === "eyes" ? "an NHS sight test or glasses voucher" : "an NHS prescription";

  if (r.verdict === "challenge" || r.verdict === "unsure") {
    const proof =
      r.benefit === "uc"
        ? `I was receiving Universal Credit, and my net earnings in the assessment period before that date were within the limit (${money(r.higher === "yes" ? UC_LIMIT_HIGHER : UC_LIMIT)}). I enclose my Universal Credit statement for that assessment period.`
        : r.benefit === "pc" || r.benefit === "legacy"
          ? `I was receiving ${LOW_BENEFIT_WORD[r.benefit]} on that date. I enclose the award letter.`
          : r.benefit === "hc2"
            ? "I held a valid HC2 certificate on that date. I enclose a copy."
            : r.maternity === "pregnant" || r.maternity === "baby"
              ? "I held a valid maternity exemption certificate on that date (or was pregnant / had given birth within the previous 12 months). I enclose a copy of [the certificate / MATB1 / birth certificate]."
              : r.conditions.length
                ? "I held a valid medical exemption certificate on that date. I enclose a copy."
                : "[Say which exemption applied on that date, and enclose the proof.]";
    m.push({
      id: "challenge",
      title: "To the NHSBSA: I was entitled",
      note: r.verdict === "unsure" ? "Only once you've checked the month and you were entitled. Online through the link on the letter is quickest; this is the same thing by post." : "Online through the link on the letter is quickest; this is the same thing by post. Send copies, not originals.",
      text: [
        opening("NHS Business Services Authority, Penalty Charge Notice team", `Challenge to penalty charge notice ${ref}`),
        `I am challenging the penalty charge notice above, about ${what} on ${on}.`,
        "",
        `I was entitled to ${r.letterFor === "dental" ? "free NHS dental treatment" : r.letterFor === "eyes" ? "a free NHS sight test or glasses voucher" : "free NHS prescriptions"} on that date. ${proof}`,
        "",
        "Please cancel the penalty charge and the original charge, and confirm in writing. Please put the notice on hold while you consider this, so that no surcharge is added.",
        "",
        sign(),
      ].join("\n"),
    });
  }

  if (r.verdict === "owe") {
    m.push({
      id: "waive",
      title: "To the NHSBSA: asking for the penalty to be waived",
      note: "Only if there's a real reason. It doesn't stop the clock: pay the original charge or set up a Direct Debit before the date as well.",
      text: [
        opening("NHS Business Services Authority, Penalty Charge Notice team", `Penalty charge notice ${ref}`),
        `I've received the penalty charge notice above, about ${what} on ${on}.`,
        "",
        "I accept that I was not entitled to free treatment on that date, and I have [paid the original charge / set up a Direct Debit]. I'm asking you to waive the penalty, for this reason:",
        "",
        "[What happened, in two or three sentences. For example: my earnings were over the limit for one month only, because of [reason], and I didn't know the exemption depends on each month's earnings. I have now bought a prepayment certificate.]",
        "",
        "Please put the notice on hold while you consider this, so that no surcharge is added, and reply in writing.",
        "",
        sign(),
      ].join("\n"),
    });
  }

  if (r.needsCert === "medex" && r.verdict !== "challenge" && r.verdict !== "owe") {
    const conds = r.conditions.map((c) => CONDITION_LABEL[c].toLowerCase()).join("; ");
    m.push({
      id: "medex",
      title: "To the GP practice: please apply for my medical exemption certificate",
      note: "Hand it in, or send it through the practice's online form.",
      text: [
        opening(r.gp.trim() || "[GP practice]", "Request: medical exemption certificate (MedEx)"),
        `I have ${conds || "[condition]"}, which is on the list of conditions for a medical exemption certificate. I don't have one.`,
        "",
        "Please could the practice apply for me (form FP92A, or online)? I'm happy to come in to sign anything needed.",
        "",
        "Thank you.",
        "",
        sign(true),
      ].join("\n"),
    });
  }

  if (r.dental === "repair") {
    m.push({
      id: "repair",
      title: "To the dental practice: please redo it under the NHS",
      note: `For a filling, root filling, inlay, veneer or crown done under the NHS in the last ${REPAIR_MONTHS} months.`,
      text: [
        opening(r.dentist.trim() || "[dental practice]", "Failed restoration within 12 months: request for free replacement"),
        "On [date], the practice provided [a filling / root filling / crown] on [which tooth] as part of an NHS course of treatment.",
        "",
        `It has [come out / broken / failed] on [date], within ${REPAIR_MONTHS} months. No other dentist has treated that tooth since. Under the NHS dental charges rules, please could you repair or replace it free of charge?`,
        "",
        "Please let me know an appointment.",
        "",
        sign(),
      ].join("\n"),
    });
  }

  if (r.dental === "find") {
    m.push({
      id: "icb",
      title: "To the integrated care board: I can't find an NHS dentist",
      note: "Find your ICB on nhs.uk (search \"integrated care board\" and your postcode). Send it to its patient experience or complaints team.",
      text: [
        opening("[Integrated care board], patient experience team", "Help to access NHS dental care"),
        "I live at [postcode] and I can't find an NHS dentist who will see me.",
        "",
        "I have contacted [number] practices since [date], including [names], and none is taking NHS patients [adults / children]. [I have a problem that needs treatment: briefly what.]",
        "",
        "The ICB commissions NHS dental services for this area. Please could you tell me which practice can see me for NHS treatment, and how soon? Please reply in writing.",
        "",
        sign(true),
      ].join("\n"),
    });
  }

  return m;
}

export function healthRule(r: HealthRead): string {
  switch (r.verdict) {
    case "challenge":
      return "Entitled on the day? Prove it, inside 28 days.";
    case "owe":
      return "Pay or set it up before the surcharge; then make next month's box true.";
    case "unsure":
      return "It's one month that decides it. I find that month first.";
    case "ucover":
    case "uccheck":
      return "On Universal Credit I check last month's pay before I tick.";
    case "getcert":
      return "The box needs a certificate behind it. I get the certificate first.";
    case "free":
      return "I tick only what I can prove, and keep the proof in date.";
    case "ppc":
      return "Two items a month: the certificate pays, whatever I earn.";
    case "dentist":
      return "One charge per course; a failed filling within a year is redone free.";
    default:
      return "I tick only what I can prove, and count my items.";
  }
}

export function healthSummary(r: HealthRead, today = todayISO()): string {
  const L: string[] = [];
  L.push("PRESCRIPTIONS, DENTIST AND EYE TESTS: DO YOU PAY?");
  L.push(`Read on ${letterDate(today)}.`);
  L.push("");
  L.push(healthHeadline(r));
  L.push("");
  L.push(healthBody(r));
  if (r.rows.length) {
    L.push("");
    L.push("WHAT YOU PAY");
    for (const row of r.rows) L.push(`- ${row.label}: ${row.value}. ${row.why}`);
  }
  L.push("");
  L.push("WHAT TO DO");
  for (const s of stepsOf(r)) L.push(`- ${s.title}. ${s.body}`);
  L.push("");
  L.push("WORTH KNOWING");
  for (const c of checksOf(r)) L.push(`- ${c}`);
  for (const m of messagesOf(r)) {
    L.push("");
    L.push(m.title.toUpperCase());
    L.push(m.text);
  }
  L.push("");
  L.push(`Your line: ${healthRule(r)}`);
  L.push("");
  L.push("Not medical, legal or financial advice. From what you entered, with the 2026/27 NHS charges in England. Check the NHSBSA's eligibility checker (nhs.uk/check-if-you-can-get-help-with-health-costs) before you tick.");
  return L.join("\n");
}

const REGIONS: Region[] = ["eng", "scot", "wales", "ni"];
const YNS: YN[] = ["yes", "no"];
const MATS: Maternity[] = ["no", "pregnant", "baby"];
const CONDS = Object.keys(CONDITION_LABEL) as Condition[];
const EYES = Object.keys(EYE_LABEL) as Eye[];
const BENEFITS: Benefit[] = ["none", "uc", "pc", "legacy", "hc2", "hc3"];
const DENTALS: Dental[] = ["none", "band1", "urgent", "band2", "band3", "repair", "find"];
const COURSES: Course[] = ["ongoing", "short"];
const KINDS: LetterKind[] = ["pcn", "check"];
const FORS: LetterFor[] = ["rx", "dental", "eyes"];
const ENTS: Entitled[] = ["yes", "no", "unsure"];

function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}

function manyOf<T extends string>(v: unknown, list: T[]): T[] {
  return Array.isArray(v) ? (v.filter((x) => typeof x === "string" && (list as string[]).includes(x)) as T[]) : [];
}

function str(v: unknown, max = 16): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

export function parseHealthInputs(raw: unknown): HealthInputs {
  if (!raw || typeof raw !== "object") return BLANK_HEALTH;
  const r = raw as Record<string, unknown>;
  const date = (v: unknown) => (isISODate(str(v)) ? str(v) : "");
  return {
    region: oneOf(r.region, REGIONS),
    age: str(r.age, 3),
    fte: oneOf(r.fte, YNS) as YN,
    maternity: oneOf(r.maternity, MATS) as Maternity,
    conditions: manyOf(r.conditions, CONDS),
    eyes: manyOf(r.eyes, EYES),
    cert: oneOf(r.cert, YNS) as YN,
    benefit: oneOf(r.benefit, BENEFITS) as Benefit,
    earnings: str(r.earnings, 8),
    higher: oneOf(r.higher, YNS) as YN,
    items: str(r.items, 2),
    hrt: str(r.hrt, 2),
    course: oneOf(r.course, COURSES) as Course,
    dental: oneOf(r.dental, DENTALS) as Dental,
    letter: oneOf(r.letter, YNS) as YN,
    letterKind: oneOf(r.letterKind, KINDS) as LetterKind,
    letterFor: oneOf(r.letterFor, FORS) as LetterFor,
    letterOn: date(r.letterOn),
    charge: str(r.charge, 8),
    entitled: oneOf(r.entitled, ENTS) as Entitled,
    claimedOn: date(r.claimedOn),
    reference: str(r.reference, 40),
    gp: str(r.gp, 80),
    dentist: str(r.dentist, 80),
  };
}

/**
 * Sam, 34, works part-time and is on Universal Credit with a child element.
 * Two items a month (an asthma preventer and a reliever). Sam always ticks the
 * Universal Credit box. In November, Christmas shifts took take-home pay to
 * £1,010, over the £935 line, and December's prescriptions weren't free. In
 * March a penalty notice arrives: £19.80 plus £99. Read today: pay or set up a
 * Direct Debit before the surcharge, then a 12-month certificate (£114.50,
 * or 10 × £11.45) takes the monthly question away.
 */
export function healthExample(today = todayISO()): HealthInputs {
  return {
    ...BLANK_HEALTH,
    region: "eng",
    age: "34",
    maternity: "no",
    benefit: "uc",
    earnings: "1010",
    higher: "yes",
    items: "2",
    course: "ongoing",
    dental: "none",
    letter: "yes",
    letterKind: "pcn",
    letterFor: "rx",
    letterOn: addDaysISO(today, -9),
    charge: "19.80",
    entitled: "no",
    claimedOn: addDaysISO(today, -100),
  };
}
