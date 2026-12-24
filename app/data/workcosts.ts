/**
 * The read behind "Tax Back on Work Costs: What Can You Claim, and for Which
 * Years?" (/workcosts).
 *
 * An employee who pays for something the job needs, and isn't paid back, can
 * have it taken off their taxable pay. Nobody does this for you. HMRC's
 * research (2018, on non-reimbursed expenses) found most eligible employees
 * never claim, and the claims that are made are mostly the flat rate for a
 * uniform. The money doesn't expire all at once: a claim can go back four
 * tax years, so every 5 April the oldest year falls out of reach.
 *
 *   - Uniform, protective clothing, tools: a flat rate expense, with no
 *     receipts, if you wash, repair or replace a uniform (not ordinary
 *     clothes) yourself. £60 a year for any job not on HMRC's list; more for
 *     listed jobs (nurses, midwives, healthcare assistants and similar £125;
 *     police officers up to Chief Inspector £140; gov.uk's uniforms page and
 *     HMRC's manual EIM32712, via search summaries, December 2026). Nothing if
 *     the employer washes or replaces it.
 *   - Professional fees and subscriptions on HMRC's approved list (List 3),
 *     needed for the job and not paid by the employer.
 *   - Your own vehicle for business journeys (not commuting): mileage
 *     allowance relief on the gap between what the employer pays and the
 *     approved rate. Cars and vans 45p a mile for the first 10,000 business
 *     miles until 2025/26; 55p from 6 April 2026 (announced 21 May 2026,
 *     backdated, the first change in fifteen years: gov.uk "increasing
 *     mileage rates", ICAEW, ACCA, ATT); 25p after 10,000; motorcycles 24p;
 *     bicycles 20p.
 *   - Working from home: £6 a week (no receipts) for weeks your employer
 *     required you to work from home, not by choice, from 2022/23. Removed
 *     for employees from 6 April 2026 (HMRC guidance, ICAEW, ACCA, March
 *     2026): 2026/27 can't be claimed, earlier years still can.
 *   - Other costs used only for the job and needed to do it ("wholly,
 *     exclusively and necessarily"), with receipts.
 *
 * The claim: online (GOV.UK's job expenses service, the online P87) or form
 * P87 by post, for up to £2,500 of expenses a year; above that, or if you
 * already file a return, through Self Assessment. Since 14 October 2024 HMRC
 * asks for evidence with a P87 claim, except for flat rate expenses.
 * Relief is at your top rate of tax, and only on tax you paid.
 *
 * gov.uk and litrg.org.uk were blocked from this environment; the figures
 * are from search summaries where several sources agreed.
 * Pure data and functions, no React, so the read can be checked by a script.
 */

import { addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";

export { isISODate, letterDate, todayISO };

export type Region = "" | "ruk" | "scot";
export type Band = "" | "none" | "starter" | "basic" | "intermediate" | "higher" | "advanced" | "top";
export type Cost = "uniform" | "fees" | "mileage" | "home" | "other";
export type UniformJob = "" | "general" | "health" | "police" | "listed";
export type Vehicle = "" | "car" | "motorbike" | "bike";
export type YesNo = "" | "yes" | "no";
export type FeeList = "" | "yes" | "no" | "unsure";
export type Claimed = "" | "never" | "some" | "coded";

export type WorkCostsInputs = {
  region: Region;
  band: Band;
  costs: Cost[];
  /** Tax years (by starting year, e.g. 2023 for 2023/24) each cost applied. */
  uniformYears: number[];
  uniformJob: UniformJob;
  /** The listed amount, when the job is on HMRC's list at another figure. */
  uniformListed: string;
  employerWashes: YesNo;
  feesYears: number[];
  feesAmount: string;
  feesOnList: FeeList;
  mileageYears: number[];
  vehicle: Vehicle;
  miles: string;
  /** What the employer pays per mile, in pence. Blank or 0 if nothing. */
  paidPence: string;
  homeYears: number[];
  homeWeeks: string;
  homeRequired: YesNo;
  homePaid: YesNo;
  otherYears: number[];
  otherAmount: string;
  otherWhat: string;
  selfAssessment: YesNo;
  claimed: Claimed;
  yourName: string;
  ni: string;
  employer: string;
  jobTitle: string;
};

export const BLANK_WORKCOSTS: WorkCostsInputs = {
  region: "",
  band: "",
  costs: [],
  uniformYears: [],
  uniformJob: "",
  uniformListed: "",
  employerWashes: "",
  feesYears: [],
  feesAmount: "",
  feesOnList: "",
  mileageYears: [],
  vehicle: "",
  miles: "",
  paidPence: "",
  homeYears: [],
  homeWeeks: "",
  homeRequired: "",
  homePaid: "",
  otherYears: [],
  otherAmount: "",
  otherWhat: "",
  selfAssessment: "",
  claimed: "",
  yourName: "",
  ni: "",
  employer: "",
  jobTitle: "",
};

/** Flat rate for any job not on HMRC's list. */
export const FLAT_GENERAL = 60;
export const FLAT_HEALTH = 125;
export const FLAT_POLICE = 140;
/** Working from home, a week, 2020/21 onwards (only if required from 2022/23). */
export const HOME_WEEKLY = 6;
/** The first tax year in which working-from-home relief can't be claimed. */
export const HOME_LAST_YEAR = 2025;
/** P87 / online claims cover up to this much in expenses a year. */
export const P87_LIMIT = 2500;
/** Car and van rate per mile, first 10,000 business miles, by tax year. */
export function carRate(year: number): number {
  return year >= 2026 ? 55 : 45;
}
export const CAR_RATE_OVER = 25;
export const CAR_TIER = 10000;
export const MOTORBIKE_RATE = 24;
export const BIKE_RATE = 20;
/** The date the 55p rate was announced (backdated to 6 April 2026). */
export const RATE_55_ANNOUNCED = "2026-05-21";
export const HMRC_CHASE_WEEKS = 8;

export function num(s: string): number {
  const n = Number(String(s).replace(/[£,\s]|p$|pence|miles?|weeks?|a year|\/year|pa/gi, ""));
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : 0;
}

export function money(n: number): string {
  const r = Math.round(n * 100) / 100;
  return `£${r.toLocaleString("en-GB", { minimumFractionDigits: r % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
}

/** The tax year (by starting year) a date falls in. */
export function taxYearOf(iso: string): number {
  const y = Number(iso.slice(0, 4));
  return iso.slice(5) >= "04-06" ? y : y - 1;
}

export function yearLabel(y: number): string {
  return `${y}/${String(y + 1).slice(2)}`;
}

/** The last day a claim for tax year y can reach HMRC: four years after it ends. */
export function deadlineOf(y: number): string {
  return `${y + 5}-04-05`;
}

/** The five tax years a claim made today can cover, oldest first. */
export function openYears(today: string): number[] {
  const c = taxYearOf(today);
  return [c - 4, c - 3, c - 2, c - 1, c];
}

/** Your top rate of tax, as a fraction, in tax year y. */
export function rateIn(region: Region, band: Band, y: number): number {
  if (band === "none" || !band) return 0;
  if (region === "scot") {
    if (band === "starter") return 0.19;
    if (band === "basic") return 0.2;
    if (band === "intermediate") return 0.21;
    if (band === "higher") return y <= 2022 ? 0.41 : 0.42;
    if (band === "advanced") return y >= 2024 ? 0.45 : y <= 2022 ? 0.41 : 0.42;
    if (band === "top") return y <= 2022 ? 0.46 : y === 2023 ? 0.47 : 0.48;
    return 0.2;
  }
  if (band === "higher") return 0.4;
  if (band === "top" || band === "advanced") return 0.45;
  return 0.2;
}

export function uniformAmount(inp: WorkCostsInputs): number {
  if (inp.employerWashes === "yes") return 0;
  if (inp.uniformJob === "health") return FLAT_HEALTH;
  if (inp.uniformJob === "police") return FLAT_POLICE;
  if (inp.uniformJob === "listed") return num(inp.uniformListed) || FLAT_GENERAL;
  return FLAT_GENERAL;
}

/** The business-mile gap HMRC lets you claim for one year, in pounds. */
export function mileageGap(inp: WorkCostsInputs, y: number): number {
  const m = Math.round(num(inp.miles));
  if (!m || !inp.vehicle) return 0;
  const paid = num(inp.paidPence) * m;
  let approved: number;
  if (inp.vehicle === "car") approved = carRate(y) * Math.min(m, CAR_TIER) + CAR_RATE_OVER * Math.max(0, m - CAR_TIER);
  else approved = (inp.vehicle === "motorbike" ? MOTORBIKE_RATE : BIKE_RATE) * m;
  return Math.max(0, Math.round(approved - paid)) / 100;
}

export function homeAmount(inp: WorkCostsInputs): number {
  if (inp.homeRequired !== "yes" || inp.homePaid === "yes") return 0;
  const w = Math.min(53, Math.round(num(inp.homeWeeks)));
  return w * HOME_WEEKLY;
}

export type Item = { cost: Cost; label: string; amount: number };
export type YearLine = {
  year: number;
  label: string;
  items: Item[];
  total: number;
  rate: number;
  relief: number;
  deadline: string;
  current: boolean;
  overLimit: boolean;
};

export type Note = { tone: "for" | "against" | "plain"; head: string; body: string };

export type WorkCostsRead = {
  years: YearLine[];
  /** Relief on past years: a refund. */
  refund: number;
  /** Relief on the current year: usually through the tax code. */
  thisYear: number;
  total: number;
  oldest: YearLine | null;
  route: "p87" | "sa";
  needsEvidence: boolean;
  mileageShort2026: boolean;
  notes: Note[];
};

const LABEL: Record<Cost, string> = {
  uniform: "Uniform (flat rate)",
  fees: "Professional fees",
  mileage: "Mileage allowance relief",
  home: "Working from home",
  other: "Other work costs",
};

export function yearsFor(inp: WorkCostsInputs, cost: Cost): number[] {
  if (cost === "uniform") return inp.uniformYears;
  if (cost === "fees") return inp.feesYears;
  if (cost === "mileage") return inp.mileageYears;
  if (cost === "home") return inp.homeYears.filter((y) => y <= HOME_LAST_YEAR);
  return inp.otherYears;
}

function amountFor(inp: WorkCostsInputs, cost: Cost, y: number): number {
  if (cost === "uniform") return uniformAmount(inp);
  if (cost === "fees") return inp.feesOnList === "no" ? 0 : num(inp.feesAmount);
  if (cost === "mileage") return mileageGap(inp, y);
  if (cost === "home") return y <= HOME_LAST_YEAR ? homeAmount(inp) : 0;
  return num(inp.otherAmount);
}

export function workCostsReady(inp: WorkCostsInputs): boolean {
  return !!inp.region && !!inp.band && inp.costs.length > 0;
}

export function readWorkCosts(inp: WorkCostsInputs, today = todayISO()): WorkCostsRead | null {
  if (!workCostsReady(inp)) return null;
  const open = openYears(today);
  const current = taxYearOf(today);
  const years: YearLine[] = open.map((y) => {
    const items: Item[] = [];
    for (const c of inp.costs) {
      if (!yearsFor(inp, c).includes(y)) continue;
      const a = amountFor(inp, c, y);
      if (a > 0) items.push({ cost: c, label: LABEL[c], amount: a });
    }
    const total = Math.round(items.reduce((s, i) => s + i.amount, 0) * 100) / 100;
    const rate = rateIn(inp.region, inp.band, y);
    return {
      year: y,
      label: yearLabel(y),
      items,
      total,
      rate,
      relief: Math.floor(total * rate * 100) / 100,
      deadline: deadlineOf(y),
      current: y === current,
      overLimit: total > P87_LIMIT,
    };
  });
  const withCosts = years.filter((l) => l.relief > 0);
  const round2 = (n: number) => Math.round(n * 100) / 100;
  const refund = round2(withCosts.filter((l) => !l.current).reduce((s, l) => s + l.relief, 0));
  const thisYear = round2(withCosts.filter((l) => l.current).reduce((s, l) => s + l.relief, 0));
  const oldest = withCosts.find((l) => !l.current) ?? null;
  const route = inp.selfAssessment === "yes" || withCosts.some((l) => l.overLimit) ? "sa" : "p87";
  const needsEvidence = inp.costs.some((c) => c === "fees" || c === "mileage" || c === "home" || c === "other");
  const mileageShort2026 =
    inp.costs.includes("mileage") && inp.vehicle === "car" && inp.mileageYears.includes(2026) && num(inp.paidPence) < carRate(2026);

  const notes: Note[] = [];
  if (inp.band === "none")
    notes.push({
      tone: "against",
      head: "Relief only gives back tax you paid.",
      body: "If you earned under the personal allowance (£12,570), there's no tax to give back for that year. If some years you did pay tax, choose the rate you paid then.",
    });
  if (inp.costs.includes("uniform")) {
    if (inp.employerWashes === "yes")
      notes.push({ tone: "against", head: "Nothing to claim for the uniform.", body: "If your employer washes, repairs or replaces it, or pays you to, there's no cost to you for HMRC to relieve." });
    else
      notes.push({
        tone: "for",
        head: `${money(uniformAmount(inp))} a year, no receipts.`,
        body: "A flat rate expense covers washing, repairing or replacing a uniform (clothes that show you do the job, like a logo or a set colour scheme) or protective clothing your job needs. Ordinary clothes, even ones you only wear for work, don't count. HMRC's list (search \"job expenses for uniforms\" on GOV.UK) has higher amounts for many jobs; if yours is on it, use that.",
      });
  }
  if (inp.costs.includes("fees"))
    notes.push(
      inp.feesOnList === "no"
        ? { tone: "against", head: "Only fees on HMRC's approved list count.", body: "A fee or subscription not on the list (List 3, \"approved professional organisations\") can't be claimed, even if the job expects it." }
        : {
            tone: inp.feesOnList === "yes" ? "for" : "plain",
            head: "Professional fees: the year's fee, if the job needs it.",
            body: `The body must be on HMRC's approved list (List 3) and the membership relevant to your job; the employer mustn't have paid it.${inp.feesOnList === "unsure" ? " Search \"approved professional organisations\" on GOV.UK and check the name." : ""} Keep the receipt or statement for each year.`,
          },
    );
  if (inp.costs.includes("mileage")) {
    notes.push({
      tone: "plain",
      head: "Business journeys only.",
      body: "Trips to a temporary workplace, between sites, or to clients count. Your normal commute to a permanent workplace never does. With no fixed workplace (home care, many trades), journeys from home to each job usually count. Keep a log: date, from, to, miles, why.",
    });
    if (mileageShort2026)
      notes.push({
        tone: "for",
        head: "The rate went up to 55p from 6 April 2026.",
        body: `It was 45p for fifteen years. The change was announced on ${letterDate(RATE_55_ANNOUNCED)} and backdated to the start of the tax year. If your employer still pays ${num(inp.paidPence) ? `${num(inp.paidPence)}p` : "less"}, you can claim relief on the gap, or ask them to pay the new rate, backdated. Being paid is worth more than relief on it.`,
      });
  }
  if (inp.costs.includes("home")) {
    if (inp.homeRequired !== "yes")
      notes.push({
        tone: "against",
        head: "Working from home only counts if you had to.",
        body: "From 2022/23 the relief is for weeks your employer required you to work from home (no office for you, or your contract said so). Choosing to work from home, even with the employer's blessing, doesn't count.",
      });
    else if (inp.homePaid === "yes")
      notes.push({ tone: "against", head: "Already paid for it.", body: "If your employer paid you a homeworking allowance, there's nothing more to claim for the weeks it covered." });
    else
      notes.push({
        tone: "for",
        head: "Past years still count; this year doesn't.",
        body: `£${HOME_WEEKLY} a week, no receipts needed for the flat rate, for 2022/23 to 2025/26. The relief ended for employees on 6 April 2026, so 2026/27 can't be claimed. HMRC may ask for evidence your employer required it: a letter or email from them is enough.`,
      });
  }
  if (inp.costs.includes("other"))
    notes.push({
      tone: "plain",
      head: "Other costs need receipts and a strict test.",
      body: "Only what you had to spend to do the job itself and used only for it (\"wholly, exclusively and necessarily\"). Tools and specialist kit often pass; travel to work, childcare, lunches and ordinary clothes don't.",
    });
  if (inp.claimed === "coded")
    notes.push({
      tone: "plain",
      head: "Already in your tax code?",
      body: "If you claimed before, the expense may already be in your tax code for later years (your code goes up by the expense over ten). Check your HMRC account before claiming a year twice.",
    });
  notes.push({
    tone: "plain",
    head: "No need for a refund company.",
    body: "Agents that advertise uniform and mileage refunds often keep 30% to 40% and can sign you up to future years. The claim is free and the same form.",
  });
  return { years, refund, thisYear, total: round2(refund + thisYear), oldest, route, needsEvidence, mileageShort2026, notes };
}

export function workCostsHeadline(inp: WorkCostsInputs, read: WorkCostsRead): string {
  if (read.total <= 0) return "Nothing to claim on these answers";
  const n = read.years.filter((l) => l.relief > 0).length;
  return `About ${money(Math.floor(read.total))} back, over ${n} tax year${n === 1 ? "" : "s"}`;
}

export function workCostsBody(inp: WorkCostsInputs, read: WorkCostsRead, today = todayISO()): string {
  if (read.total <= 0) {
    if (inp.band === "none") return "You only get back tax you paid. Choose the rate you paid in the years you had these costs.";
    return "On what you've entered, there's no cost you bore that HMRC can relieve. Check the notes below: an employer who pays, ordinary clothing, a commute, or working from home by choice don't count.";
  }
  const parts: string[] = [];
  if (read.refund > 0) parts.push(`${money(read.refund)} is for past years and comes as a refund`);
  if (read.thisYear > 0) parts.push(`${money(read.thisYear)} is for this tax year and usually comes through your tax code, a little each payday`);
  let s = `${parts.join("; ")}.`;
  if (read.oldest) {
    const days = Math.round((new Date(`${read.oldest.deadline}T00:00:00`).getTime() - new Date(`${today}T00:00:00`).getTime()) / 86_400_000);
    s += ` A claim can go back four years, so ${read.oldest.label} closes on ${letterDate(read.oldest.deadline)}${days <= 200 ? `, ${days} days away` : ""}; after that its ${money(read.oldest.relief)} is gone.`;
  }
  s +=
    read.route === "sa"
      ? " You'll claim through Self Assessment (a year over £2,500 of expenses, or you already file a return)."
      : read.years.filter((l) => l.relief > 0).length > 1
        ? " One online claim (or a P87 by post) covers every year."
        : " One online claim (or a P87 by post) does it.";
  return s;
}

export type Sum = { label: string; value: string; note?: string };

export function sumsOf(read: WorkCostsRead): Sum[] {
  return read.years
    .filter((l) => l.relief > 0)
    .map((l) => ({
      label: `${l.label}${l.current ? " (this year)" : ""}`,
      value: money(l.relief),
      note: `${l.items.map((i) => `${i.label.toLowerCase()} ${money(i.amount)}`).join(" + ")} = ${money(l.total)} at ${Math.round(l.rate * 100)}%${l.current ? "" : `; claim by ${letterDate(l.deadline)}`}${l.overLimit ? "; over £2,500, so Self Assessment" : ""}`,
    }));
}

export function stepsOf(inp: WorkCostsInputs, read: WorkCostsRead): string[] {
  if (read.total <= 0) return [];
  const s: string[] = [];
  if (inp.costs.includes("home") && inp.homeRequired === "yes" && inp.homePaid !== "yes")
    s.push("Ask your employer for a line confirming you were required to work from home, and for which dates (the message is below). HMRC may ask for it.");
  if (read.mileageShort2026) s.push("Ask your employer to pay the 55p rate for 2026/27, backdated to 6 April. Whatever they don't pay, you claim relief on.");
  if (read.needsEvidence) s.push("Gather the evidence before you claim: receipts, fee statements, your mileage log, what your employer paid per mile (on payslips or expense claims).");
  if (read.route === "sa")
    s.push(
      inp.selfAssessment === "yes"
        ? "Put the expenses on your Self Assessment return (employment pages, box for expenses). For a past year, amend that return if you still can (12 months from its 31 January deadline); for older years, write to HMRC asking for overpayment relief, with the figures."
        : "Register for Self Assessment (a year has more than £2,500 of expenses) and claim on the employment pages of each return.",
    );
  else s.push("Claim online: search \"claim tax relief for job expenses\" on GOV.UK and sign in. Or post form P87. One claim can cover every open year; enter each year separately.");
  if (read.thisYear > 0) s.push("For this year and future ones, HMRC adjusts your tax code. Check your next payslip's code has gone up.");
  s.push(`If you've heard nothing in ${HMRC_CHASE_WEEKS} weeks, chase (the message is below).`);
  return s;
}

export type DateLine = { on: string; title: string; body: string };

export function datesOf(read: WorkCostsRead, today: string): DateLine[] {
  const out: DateLine[] = [];
  for (const l of read.years) {
    if (l.current || l.relief <= 0 || l.deadline < today) continue;
    out.push({ on: l.deadline, title: `Last day to claim ${l.label}`, body: `${money(l.relief)} of relief for ${l.label} can't be claimed after this.` });
  }
  return out;
}

export function remindersOf(read: WorkCostsRead, today: string): DateLine[] {
  const out: DateLine[] = [];
  if (read.total <= 0) return out;
  if (read.oldest) {
    const before = addMonthsISO(read.oldest.deadline, -1);
    if (before > today) out.push({ on: before, title: `A month left to claim ${read.oldest.label}`, body: "Send the job expenses claim if you haven't yet." });
    out.push({ on: read.oldest.deadline, title: `Last day to claim ${read.oldest.label}`, body: "Tax relief for that year can't be claimed after today." });
  }
  if (read.total > 0) out.push({ on: addDaysISO(today, HMRC_CHASE_WEEKS * 7), title: "Heard back from HMRC about the expenses claim?", body: "If not, chase it." });
  return out.sort((a, b) => a.on.localeCompare(b.on));
}

export type Message = { id: string; title: string; note: string; text: string };

function who(inp: WorkCostsInputs): string {
  const ni = inp.ni.trim() ? `\nNational Insurance number: ${inp.ni.trim()}` : "\nNational Insurance number: [your NI number]";
  return `${inp.yourName.trim() || "[Your name]"}${ni}\nEmployer: ${inp.employer.trim() || "[Employer]"}${inp.jobTitle.trim() ? `\nJob: ${inp.jobTitle.trim()}` : ""}`;
}

function claimLines(read: WorkCostsRead): string {
  return read.years
    .filter((l) => l.relief > 0)
    .map((l) => `${l.label}:\n${l.items.map((i) => `  - ${i.label}: ${money(i.amount)}`).join("\n")}\n  Total: ${money(l.total)}`)
    .join("\n\n");
}

function detailLines(inp: WorkCostsInputs): string {
  const d: string[] = [];
  if (inp.costs.includes("uniform") && inp.employerWashes !== "yes")
    d.push(`Uniform: I wash, repair and replace the uniform my job requires myself; my employer does not. I am claiming the flat rate expense of ${money(uniformAmount(inp))} a year.`);
  if (inp.costs.includes("fees") && inp.feesOnList !== "no") d.push(`Professional fees: ${money(num(inp.feesAmount))} a year, to a body on HMRC's approved list, needed for my job and not paid by my employer.`);
  if (inp.costs.includes("mileage") && inp.vehicle) {
    const v = inp.vehicle === "car" ? "my own car" : inp.vehicle === "motorbike" ? "my own motorcycle" : "my own bicycle";
    d.push(`Mileage: about ${Math.round(num(inp.miles)).toLocaleString("en-GB")} business miles a year in ${v}, not commuting. My employer paid ${num(inp.paidPence) ? `${num(inp.paidPence)}p a mile` : "nothing"}. I am claiming mileage allowance relief on the difference from the approved rate.`);
  }
  if (inp.costs.includes("home") && inp.homeRequired === "yes" && inp.homePaid !== "yes")
    d.push(`Working from home: my employer required me to work from home for about ${Math.round(num(inp.homeWeeks))} weeks a year, and did not pay me an allowance for it. I am claiming £${HOME_WEEKLY} a week.`);
  if (inp.costs.includes("other") && num(inp.otherAmount)) d.push(`Other: ${inp.otherWhat.trim() || "[what you bought]"}, ${money(num(inp.otherAmount))} a year, used only for my work and necessary to do it.`);
  return d.join("\n");
}

export function messagesOf(inp: WorkCostsInputs, read: WorkCostsRead, today = todayISO()): Message[] {
  if (read.total <= 0) return [];
  const out: Message[] = [];
  out.push({
    id: "claim",
    title: read.route === "sa" ? "The figures for your return" : "What to put on the claim",
    note:
      read.route === "sa"
        ? "The expenses for each year, ready for the employment pages or an overpayment relief letter."
        : "Enter each year separately, online or on the P87. Flat rates need no receipts; keep the rest ready in case HMRC asks.",
    text: `${who(inp)}\n\nTax relief claim for employment expenses\n\n${claimLines(read)}\n\n${detailLines(inp)}`,
  });
  if (read.route === "p87")
    out.push({
      id: "post",
      title: "If you post the P87: a covering letter",
      note: "Send it with the form and copies (not originals) of the evidence. Keep a copy and a proof of posting.",
      text: `To: HM Revenue and Customs, Pay As You Earn and Self Assessment, BX9 1AS\n\n${who(inp)}\n\nDear Sir or Madam,\n\nClaim for tax relief on employment expenses\n\nI enclose form P87 claiming tax relief on expenses I paid for my employment and that my employer did not reimburse, for ${read.years
        .filter((l) => l.relief > 0)
        .map((l) => l.label)
        .join(", ")}. The amounts and evidence are attached.\n\nPlease refund the tax overpaid for past years, and adjust my tax code for the current year.\n\nYours faithfully,\n${inp.yourName.trim() || "[Your name]"}\n${letterDate(today)}`,
    });
  if (inp.costs.includes("home") && inp.homeRequired === "yes" && inp.homePaid !== "yes")
    out.push({
      id: "home",
      title: "Asking your employer to confirm you had to work from home",
      note: "HMRC can ask for this. An email reply from HR or your manager is enough.",
      text: `Hello,\n\nI'm claiming tax relief from HMRC for the weeks I was required to work from home. Could you confirm in writing that ${inp.employer.trim() || "[employer]"} required me to work from home (rather than it being my choice), between [dates], and that I wasn't paid a homeworking allowance for that time?\n\nThanks,\n${inp.yourName.trim() || "[Your name]"}`,
    });
  if (read.mileageShort2026)
    out.push({
      id: "mileage",
      title: "Asking your employer for the 55p rate, backdated",
      note: "Money from your employer beats relief on it: relief gives back only your rate of tax on the gap.",
      text: `Hello,\n\nHMRC's approved mileage rate for cars and vans rose from 45p to 55p a mile for the first 10,000 business miles, announced on ${letterDate(RATE_55_ANNOUNCED)} and backdated to 6 April 2026. I'm currently paid ${num(inp.paidPence) ? `${num(inp.paidPence)}p` : "nothing"} a mile.\n\nCould you move to the 55p rate, and pay the difference on my business miles since 6 April 2026? Up to the approved rate, it's tax-free for me and needs no reporting by you.\n\nThanks,\n${inp.yourName.trim() || "[Your name]"}`,
    });
  out.push({
    id: "chase",
    title: `If nothing has happened after ${HMRC_CHASE_WEEKS} weeks`,
    note: "Through your HMRC account's messages, or by phone on the income tax helpline with this in front of you.",
    text: `${who(inp)}\n\nI sent a claim for tax relief on employment expenses on [date], for ${read.years
      .filter((l) => l.relief > 0)
      .map((l) => l.label)
      .join(", ")}. I haven't had a decision or a refund. Please tell me where it is and when I can expect it, or what else you need from me.`,
  });
  return out;
}

export function keepList(inp: WorkCostsInputs): string[] {
  const k = ["A copy of the claim and the date you sent it.", "Your payslips or P60 for each year, to show the tax you paid."];
  if (inp.costs.includes("fees")) k.push("The fee receipts or statements for each year.");
  if (inp.costs.includes("mileage")) k.push("A mileage log (date, from, to, miles, purpose) and what your employer paid for each claim.");
  if (inp.costs.includes("home")) k.push("Your employer's confirmation that you were required to work from home, with dates.");
  if (inp.costs.includes("other")) k.push("Receipts for everything you bought for the job.");
  return k;
}

export function workCostsRule(): string {
  return "My line: a work cost my employer doesn't pay back is a tax claim. I claim it once for every year still open, and each March I check which year is about to fall off.";
}

export function workCostsSummary(inp: WorkCostsInputs, read: WorkCostsRead, today = todayISO()): string {
  const lines: string[] = [workCostsHeadline(inp, read), "", workCostsBody(inp, read, today)];
  const sums = sumsOf(read);
  if (sums.length) {
    lines.push("", "By year:");
    for (const s of sums) lines.push(`- ${s.label}: ${s.value} (${s.note})`);
  }
  for (const n of read.notes) lines.push(`- ${n.head} ${n.body}`);
  const steps = stepsOf(inp, read);
  if (steps.length) {
    lines.push("", "What to do:");
    steps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
  }
  const dates = datesOf(read, today);
  if (dates.length) {
    lines.push("", "Dates:");
    for (const r of dates) lines.push(`- ${letterDate(r.on)}: ${r.title}`);
  }
  lines.push("", workCostsRule());
  return lines.join("\n");
}

const REGIONS: Region[] = ["", "ruk", "scot"];
const BANDS: Band[] = ["", "none", "starter", "basic", "intermediate", "higher", "advanced", "top"];
const COSTS: Cost[] = ["uniform", "fees", "mileage", "home", "other"];
const JOBS: UniformJob[] = ["", "general", "health", "police", "listed"];
const VEHICLES: Vehicle[] = ["", "car", "motorbike", "bike"];
const YESNO: YesNo[] = ["", "yes", "no"];
const FEELIST: FeeList[] = ["", "yes", "no", "unsure"];
const CLAIMED: Claimed[] = ["", "never", "some", "coded"];

function oneOf<T extends string>(v: unknown, list: readonly T[]): T {
  return typeof v === "string" && (list as readonly string[]).includes(v) ? (v as T) : list[0];
}
function str(v: unknown, max = 200): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}
function yearsList(v: unknown): number[] {
  if (!Array.isArray(v)) return [];
  return [...new Set(v.filter((y): y is number => typeof y === "number" && Number.isInteger(y) && y >= 2015 && y <= 2100))].sort();
}

/** Read stored inputs defensively: anything malformed falls back to blank. */
export function parseWorkCostsInputs(raw: unknown): WorkCostsInputs {
  if (!raw || typeof raw !== "object") return BLANK_WORKCOSTS;
  const v = raw as Record<string, unknown>;
  return {
    region: oneOf(v.region, REGIONS),
    band: oneOf(v.band, BANDS),
    costs: Array.isArray(v.costs) ? COSTS.filter((c) => (v.costs as unknown[]).includes(c)) : [],
    uniformYears: yearsList(v.uniformYears),
    uniformJob: oneOf(v.uniformJob, JOBS),
    uniformListed: str(v.uniformListed, 20),
    employerWashes: oneOf(v.employerWashes, YESNO),
    feesYears: yearsList(v.feesYears),
    feesAmount: str(v.feesAmount, 20),
    feesOnList: oneOf(v.feesOnList, FEELIST),
    mileageYears: yearsList(v.mileageYears),
    vehicle: oneOf(v.vehicle, VEHICLES),
    miles: str(v.miles, 20),
    paidPence: str(v.paidPence, 20),
    homeYears: yearsList(v.homeYears),
    homeWeeks: str(v.homeWeeks, 10),
    homeRequired: oneOf(v.homeRequired, YESNO),
    homePaid: oneOf(v.homePaid, YESNO),
    otherYears: yearsList(v.otherYears),
    otherAmount: str(v.otherAmount, 20),
    otherWhat: str(v.otherWhat),
    selfAssessment: oneOf(v.selfAssessment, YESNO),
    claimed: oneOf(v.claimed, CLAIMED),
    yourName: str(v.yourName),
    ni: str(v.ni, 20),
    employer: str(v.employer),
    jobTitle: str(v.jobTitle),
  };
}

/**
 * The worked example: Jo, a home care worker in England on the basic rate,
 * washes the agency's uniform at home and drives about 6,000 miles a year
 * between clients. The agency pays 25p a mile. Jo has never claimed.
 * Read: every open year, the uniform flat rate plus the gap to the approved
 * rate (20p a mile to 2025/26, 30p from 2026/27, when the rate went to 55p).
 */
export function workCostsExample(today = todayISO()): WorkCostsInputs {
  const open = openYears(today);
  return {
    ...BLANK_WORKCOSTS,
    region: "ruk",
    band: "basic",
    costs: ["uniform", "mileage"],
    uniformYears: open,
    uniformJob: "general",
    employerWashes: "no",
    mileageYears: open,
    vehicle: "car",
    miles: "6000",
    paidPence: "25",
    selfAssessment: "no",
    claimed: "never",
    yourName: "Jo Okafor",
    employer: "Hearthside Home Care",
    jobTitle: "Care worker",
  };
}
