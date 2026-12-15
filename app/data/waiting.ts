/**
 * The read behind "NHS Waiting List: Can You Be Seen Sooner, and What Do You
 * Write?" (/waiting).
 *
 * About 7.4 million treatment pathways were open on the English waiting list at
 * the end of October 2026, 65.8% of them within 18 weeks; the median wait was
 * 12.1 weeks (NHS England, RTT statistical press notice, 10 December 2026). So
 * roughly 2.5 million pathways had waited longer than the NHS Constitution's
 * 18 weeks.
 *
 * Waits for the same specialty differ by months between hospitals, and the
 * patient in England has two rights that almost nobody uses because neither
 * happens unless you ask:
 *
 *   1. **The right to choose** (NHS Choice Framework; NHS Standing Rules
 *      Regulations 2012, Part 8). Referred for a first outpatient appointment
 *      with a consultant-led service (physical or mental health), you can
 *      choose any provider in England with an NHS contract for that service,
 *      NHS hospitals and some independent ones, at no cost to you. The GP's
 *      referral system (e-RS) shows the options; My Planned Care shows average
 *      waits by hospital. The cheap moment is at the referral: afterwards it
 *      usually means a new referral, which can mean a new clock. Exceptions:
 *      urgent and emergency care, maternity, people in prison or detained, and
 *      serving armed forces. For ADHD and autism assessments, the right is the
 *      same, but several ICBs have capped activity with independent providers
 *      since 2026/27 (indicative activity plans), so providers' lists close.
 *   2. **The right to start consultant-led treatment within 18 weeks of
 *      referral** (NHS Constitution; Standing Rules). If it's breached, the
 *      ICB (or NHS England) must take all reasonable steps to offer a range of
 *      suitable alternative providers *if you ask*. It doesn't apply if you
 *      chose to wait, if waiting is clinically right, or if you didn't attend.
 *      The clock starts when the provider receives the referral (or you book
 *      on e-RS) and stops when first treatment starts.
 *
 * And one silent exit: **waiting-list validation**. Trusts text or write to
 * ask whether you still need to be seen. Some keep non-responders on the list;
 * some discharge them back to the GP after reminders, and a new referral
 * starts again.
 *
 * Also: an operation cancelled on the day for non-clinical reasons should be
 * rebooked within 28 days, or funded at the time and hospital of your choice
 * (NHS Constitution pledge). Complaints: within 12 months, to the provider or
 * the ICB, then the Parliamentary and Health Service Ombudsman.
 *
 * Scotland has a legal 12-week Treatment Time Guarantee for inpatient and day
 * case treatment once it's agreed (Patient Rights (Scotland) Act 2011). Wales
 * and Northern Ireland have targets, not rights; the tool points there.
 *
 * gov.uk, nhs.uk and legislation.gov.uk were blocked from the sandbox. This
 * rests on search summaries that agreed: NHS England's RTT press notice
 * (October 2026), nhs.uk's waiting times and patient choice pages, ICB "right
 * to choose" pages (Norfolk and Suffolk, Central East, Black Country, North
 * Central London), trust "alternative choice"/PIDMAS pages (Doncaster and
 * Bassetlaw, Worcestershire, Royal Devon, UHNM, West Herts, Royal
 * Wolverhampton), trust validation pages (NBT, St George's, LNWH, Croydon,
 * Harrogate) and ADHD Right to Choose guides (which disagree on numbers).
 * **Verify:** the current Choice Framework text; whether PIDMAS still runs and
 * at what threshold (40 weeks in 2023, with an appointment more than 8 weeks
 * away); the current list of capping ICBs.
 *
 * Not medical or legal advice. Pure data and functions, no React.
 */

import { addDaysISO, isISODate, letterDate, todayISO } from "./refund";

export { isISODate, letterDate, todayISO };

export type Region = "" | "eng" | "scot" | "wales" | "ni";
/** Where you are on the pathway. */
export type Stage = "" | "before" | "referred" | "treatment" | "validation" | "cancelled";
/** What the referral is for. */
export type Kind = "" | "physical" | "mental" | "adhd" | "cancer" | "maternity";
/** Situations the right to choose doesn't cover. */
export type Bar = "prison" | "forces" | "detained";
/** Did you ask to wait, or has a clinician said waiting is better? */
export type Delay = "" | "no" | "chose" | "clinical";
export type YN = "" | "yes" | "no";
/** Why the operation was cancelled. */
export type Cancel = "" | "nonclinical" | "clinical" | "unsure";

export type WaitingInputs = {
  region: Region;
  stage: Stage;
  kind: Kind;
  bars: Bar[];
  /** The date the referral was made (the clock really starts when the hospital receives it). */
  referredOn: string;
  /** An appointment or operation date, if one has been given. */
  apptOn: string;
  delay: Delay;
  worse: YN;
  /** Under 18 (matters for ADHD and autism Right to Choose). */
  child: YN;
  /** The date the operation was cancelled. */
  cancelledOn: string;
  cancel: Cancel;
  /** How far you'd travel for a faster appointment, in miles. */
  travel: string;
  /** For the letters. */
  what: string;
  hospital: string;
  provider: string;
  gp: string;
};

export const BLANK_WAITING: WaitingInputs = {
  region: "",
  stage: "",
  kind: "",
  bars: [],
  referredOn: "",
  apptOn: "",
  delay: "",
  worse: "",
  child: "",
  cancelledOn: "",
  cancel: "",
  travel: "",
  what: "",
  hospital: "",
  provider: "",
  gp: "",
};

/** The NHS Constitution's maximum wait from referral to first treatment. */
export const RTT_WEEKS = 18;
/** The wait at which trusts were asked to offer a move (PIDMAS, from October 2023). Verify it still runs. */
export const MOVE_WEEKS = 40;
export const YEAR_WEEKS = 52;
/** Cancelled on the day for non-clinical reasons: a new date within this many days. */
export const CANCEL_DAYS = 28;
/** NHS complaints: within 12 months of the event, or of finding out. */
export const COMPLAINT_MONTHS = 12;
/** England, end of October 2026 (NHS England RTT press notice, 10 December 2026). */
export const LIST_MILLIONS = 7.4;
export const WITHIN_18_PCT = 65.8;
export const MEDIAN_WEEKS = 12.1;

export const BAR_LABEL: Record<Bar, string> = {
  prison: "I'm in prison, on temporary release, or in an immigration removal centre",
  forces: "I'm serving in the armed forces",
  detained: "I'm detained under the Mental Health Act",
};

export type Verdict =
  | "choose" // before the referral: pick the hospital
  | "urgent" // suspected cancer or urgent: speed is the point
  | "switch" // referred, not yet seen, under 18 weeks: still worth choosing again
  | "notyet" // under 18 weeks, waiting for treatment
  | "ask" // over 18 weeks: ask for an alternative provider
  | "paused" // you chose to wait, or waiting is clinically right
  | "reply" // a validation letter
  | "cancelled" // cancelled on the day for non-clinical reasons
  | "cancelledclinical"
  | "excluded" // prison, forces, detained
  | "maternity"
  | "scot"
  | "other"; // Wales, Northern Ireland

export type WaitingRead = WaitingInputs & {
  verdict: Verdict;
  /** Days and whole weeks since the referral, if dated. */
  days: number | null;
  weeks: number | null;
  w18: string;
  w40: string;
  w52: string;
  /** Cancelled: rebook by. */
  rebookBy: string;
  travelN: number | null;
  apptAfter18: boolean;
};

function daysBetween(a: string, b: string): number {
  const x = new Date(`${a}T00:00:00`).getTime();
  const y = new Date(`${b}T00:00:00`).getTime();
  return Math.round((y - x) / 86_400_000);
}

function num(s: string, max: number): number | null {
  const v = parseFloat(s.replace(/[^\d.]/g, ""));
  return Number.isFinite(v) && v >= 0 ? Math.min(v, max) : null;
}

export function readWaiting(inp: WaitingInputs, today = todayISO()): WaitingRead | null {
  if (!inp.region) return null;
  if (inp.region !== "eng") {
    if (!inp.stage) return null;
  } else if (!inp.stage || (inp.stage !== "validation" && inp.stage !== "cancelled" && !inp.kind)) return null;

  const dated = isISODate(inp.referredOn) && inp.referredOn <= today;
  const days = dated ? daysBetween(inp.referredOn, today) : null;
  const weeks = days === null ? null : Math.floor(days / 7);
  const w18 = dated ? addDaysISO(inp.referredOn, RTT_WEEKS * 7) : "";
  const w40 = dated ? addDaysISO(inp.referredOn, MOVE_WEEKS * 7) : "";
  const w52 = dated ? addDaysISO(inp.referredOn, YEAR_WEEKS * 7) : "";
  const rebookBy = isISODate(inp.cancelledOn) ? addDaysISO(inp.cancelledOn, CANCEL_DAYS) : "";
  const apptAfter18 = !!w18 && isISODate(inp.apptOn) && inp.apptOn > w18;

  let verdict: Verdict;
  if (inp.region === "scot") verdict = "scot";
  else if (inp.region !== "eng") verdict = "other";
  else if (inp.stage === "validation") verdict = "reply";
  else if (inp.stage === "cancelled") verdict = inp.cancel === "clinical" ? "cancelledclinical" : "cancelled";
  else if (inp.kind === "maternity") verdict = "maternity";
  else if (inp.bars.length) verdict = "excluded";
  else if (inp.kind === "cancer") verdict = "urgent";
  else if (inp.stage === "before") verdict = "choose";
  else if (inp.delay === "chose" || inp.delay === "clinical") verdict = "paused";
  else if (weeks !== null && weeks >= RTT_WEEKS) verdict = "ask";
  else if (inp.stage === "referred") verdict = "switch";
  else verdict = "notyet";

  return { ...inp, verdict, days, weeks, w18, w40, w52, rebookBy, travelN: num(inp.travel, 999), apptAfter18 };
}

function what(r: WaitingRead): string {
  return r.what.trim() || (r.kind === "adhd" ? "an ADHD or autism assessment" : r.kind === "mental" ? "mental health care" : "treatment");
}

function hosp(r: WaitingRead): string {
  return r.hospital.trim() || "the hospital";
}

const ADHD = (r: WaitingRead) => r.kind === "adhd";

export function waitingHeadline(r: WaitingRead): string {
  switch (r.verdict) {
    case "choose":
      return ADHD(r) ? "Ask for a Right to Choose referral, by name" : "Choose the hospital before the referral goes";
    case "urgent":
      return "Urgent referral: speed is the point";
    case "switch":
      return "Not seen yet: you can still pick a shorter queue";
    case "notyet":
      return r.w18 ? `The 18-week right starts on ${letterDate(r.w18)}` : "Add the referral date to find your 18 weeks";
    case "ask":
      return `${r.weeks} weeks: ask for somewhere faster, in writing`;
    case "paused":
      return r.delay === "chose" ? "You chose to wait: the 18-week right steps aside" : "A clinician says wait: ask them to put it in writing";
    case "reply":
      return "Reply to the letter, today";
    case "cancelled":
      return `Cancelled on the day: a new date within ${CANCEL_DAYS} days`;
    case "cancelledclinical":
      return "Cancelled for a clinical reason: ask what changes, and when";
    case "excluded":
      return "The usual right to choose doesn't apply here";
    case "maternity":
      return "Maternity has its own choices";
    case "scot":
      return "Scotland: a 12-week Treatment Time Guarantee";
    case "other":
      return r.region === "wales" ? "Wales: targets, not a right to move" : "Northern Ireland: targets, not a right to move";
  }
}

export function waitingBody(r: WaitingRead): string {
  const w = what(r);
  switch (r.verdict) {
    case "choose":
      return ADHD(r)
        ? `In England you have a legal right to choose who does a first appointment with a consultant-led mental health team, and that includes ${w}. Local NHS waits for adult ADHD assessments often run to years; some providers with an NHS contract see people in months. Name the provider when the GP refers, and ask before you choose whether the practice will share prescribing afterwards. Some ICBs now cap how many they fund, so check the provider is taking referrals from your area.`
        : `In England, for a first outpatient appointment with a consultant-led service, you can choose any hospital or clinic with an NHS contract for it, including some independent ones, free. The GP's system defaults to the usual local hospital. Waits for the same specialty differ by months, and this is the cheapest moment to choose: afterwards, moving usually means a new referral.`;
    case "urgent":
      return "Suspected cancer and other urgent referrals are meant to be fast: the standard is a diagnosis or all-clear within 28 days. Make sure the GP has marked it urgent, that your contact details are right, and that you can take the first appointment offered. If you hear nothing within two weeks, ring the hospital and the GP.";
    case "switch":
      return `You've been referred for ${w} but haven't had the first appointment. You can ask the GP to refer you to a provider with a shorter wait, under the same right to choose. It's usually a new referral, so ask the GP whether the clock moves with you, and check the new provider's wait first.${r.w18 ? ` If you stay, the 18-week right to ask for an alternative starts on ${letterDate(r.w18)}.` : ""}`;
    case "notyet":
      return `The NHS Constitution gives you the right to start consultant-led treatment within ${RTT_WEEKS} weeks of the referral. ${r.w18 ? `Yours reaches 18 weeks on ${letterDate(r.w18)}. From then you can ask the ICB to offer you somewhere faster.` : "Add the referral date and the tool dates it."}${r.apptAfter18 ? " The date you've been given is already after that." : ""} Meanwhile: reply to any letter asking if you still need to be seen, and tell the GP if things get worse.`;
    case "ask":
      return `You've waited ${r.weeks} weeks for ${w} since the referral. Past ${RTT_WEEKS} weeks, if you ask, the integrated care board must take all reasonable steps to offer you a range of suitable providers who could see you sooner. It doesn't happen unless you ask, in writing.${r.weeks !== null && r.weeks >= MOVE_WEEKS ? ` At ${MOVE_WEEKS} weeks and more, ask the hospital about its "alternative choice" scheme as well.` : ""}`;
    case "paused":
      return r.delay === "chose"
        ? "If you asked to put treatment off, the 18-week right doesn't apply for that wait. When you're ready, say so in writing: the hospital should book you, and the waiting it caused is yours, not theirs."
        : "If a clinician has decided it's better for you to wait (to lose weight before an operation, to let a treatment work, to watch and see), the 18-week right doesn't apply. Ask them to write down why, and when it will be looked at again, so it can't turn into an open-ended wait.";
    case "reply":
      return "Hospitals text or write to ask whether you still need to be seen. Some keep people who don't reply; others discharge them back to the GP after reminders, and then a new referral starts from the back. Reply today, by the route the letter gives, and keep a copy.";
    case "cancelled":
      return `If an operation is cancelled on the day, or after you've arrived, for a non-clinical reason (no bed, no theatre time, no staff), the NHS pledges to offer another date within ${CANCEL_DAYS} days, or to fund treatment at the time and hospital of your choice.${r.rebookBy ? ` That's ${letterDate(r.rebookBy)}.` : ""} It's a pledge rather than a right, so ask for it in writing.`;
    case "cancelledclinical":
      return "A cancellation for a clinical reason (a blood test, a cold, a change in the plan) doesn't come with the 28-day pledge. Ask what has to change, who checks it, and when you'll be rebooked, in writing. If the reason isn't clear, ask whether it was clinical or a lack of beds.";
    case "excluded":
      return "The legal right to choose a provider doesn't apply to people in prison, serving in the armed forces, or detained under the Mental Health Act: healthcare is arranged through the prison, Defence Medical Services or the detaining service. Ask that service how long the wait is, and how to complain if it's too long.";
    case "maternity":
      return "Maternity isn't under the outpatient right to choose. You do have choices about where to give birth (home, a midwife-led unit, or a hospital) and who leads your care. Ask your midwife what's available, and for a transfer if you move.";
    case "scot":
      return "The Patient Rights (Scotland) Act 2011 gives a Treatment Time Guarantee: once you and the clinician agree inpatient or day case treatment, it should start within 12 weeks. There's a 12-week standard for outpatients too, but it's a target. Many people wait longer; if you do, ask the health board for the reason in writing, and complain if needed (then the SPSO). There's no English-style right to choose a provider.";
    case "other":
      return r.region === "wales"
        ? "Wales has waiting time targets (26 weeks to treatment for most people) but no legal right to choose a provider or to be moved after a wait. Ask the health board's patient support team about your wait in writing, tell the GP if things get worse, and complain through Putting Things Right (then the Public Services Ombudsman for Wales)."
        : "Northern Ireland has waiting time targets but no legal right to choose a provider or to be moved after a wait, and waits are the longest in the UK. Ask the trust's waiting list office about your wait in writing, tell the GP if things get worse, and complain to the trust (then NIPSO).";
  }
}

export type Tile = { label: string; value: string; note: string };

export function tilesOf(r: WaitingRead): Tile[] {
  if (r.region !== "eng" || r.verdict === "maternity" || r.verdict === "excluded") return [];
  const t: Tile[] = [];
  if (r.weeks !== null && r.stage !== "before")
    t.push({ label: "You've waited", value: `${r.weeks} week${r.weeks === 1 ? "" : "s"}`, note: "Since the referral date you gave. The hospital's clock starts when it receives it." });
  if (r.w18 && r.stage !== "before" && r.verdict !== "urgent" && r.verdict !== "paused")
    t.push({ label: "18 weeks", value: letterDate(r.w18), note: r.verdict === "ask" ? "Passed: you can ask to be moved." : "From here you can ask to be moved." });
  t.push({ label: "England's median wait", value: `${MEDIAN_WEEKS} weeks`, note: `${WITHIN_18_PCT}% of ${LIST_MILLIONS} million pathways within 18 weeks (October 2026). Waits vary by months between hospitals.` });
  return t;
}

export type ClockStatus = "now" | "due" | "overdue" | "later" | "info";
export type ClockStep = { id: string; label: string; on: string; status: ClockStatus; what: string };

function status(on: string, today: string): ClockStatus {
  if (!on) return "later";
  if (on === today) return "now";
  return on < today ? "overdue" : "due";
}

export function clockWord(s: ClockStatus): string {
  return s === "now" ? "Today" : s === "due" ? "Coming" : s === "overdue" ? "Passed" : "Not yet";
}

export function clockOf(r: WaitingRead, today: string): ClockStep[] {
  if (r.region !== "eng") return [];
  const c: ClockStep[] = [];
  if (r.verdict === "cancelled" && r.rebookBy) {
    c.push({ id: "can", label: "Cancelled", on: r.cancelledOn, status: "info", what: "On the day, or after you arrived, for a non-clinical reason." });
    c.push({ id: "rebook", label: `A new date, within ${CANCEL_DAYS} days`, on: r.rebookBy, status: status(r.rebookBy, today), what: "Or treatment funded at the time and hospital of your choice." });
    return c;
  }
  if (!r.w18 || r.stage === "before" || ["urgent", "maternity", "excluded", "cancelledclinical", "paused"].includes(r.verdict)) return [];
  c.push({ id: "ref", label: "Referred", on: r.referredOn, status: "info", what: "The clock really starts when the hospital receives the referral, or when you book it online. Ask the hospital for its clock-start date." });
  c.push({ id: "w18", label: "18 weeks", on: r.w18, status: status(r.w18, today), what: "The right to start treatment within 18 weeks. From here you can ask the ICB for faster alternatives." });
  if (isISODate(r.apptOn))
    c.push({ id: "appt", label: "Your appointment", on: r.apptOn, status: status(r.apptOn, today), what: r.apptAfter18 ? "After the 18-week date. You can still ask to be moved, and keep this date until you have a better one." : "Within 18 weeks of the referral." });
  c.push({ id: "w40", label: "40 weeks", on: r.w40, status: status(r.w40, today), what: "Hospitals have offered people waiting this long a chance to move (\"alternative choice\", PIDMAS). Ask whether it still runs." });
  c.push({ id: "w52", label: "52 weeks", on: r.w52, status: status(r.w52, today), what: "A year. The NHS reports these waits separately and is meant to have almost none. Say so in a complaint." });
  return c.sort((a, b) => (a.on < b.on ? -1 : a.on > b.on ? 1 : 0));
}

export type Step = { title: string; body: string };

export function stepsOf(r: WaitingRead): Step[] {
  const s: Step[] = [];
  switch (r.verdict) {
    case "choose":
      s.push({ title: "Look up the waits before the appointment", body: "My Planned Care (myplannedcare.nhs.uk) shows average waits by hospital and specialty. The NHS App and e-RS show providers at the referral." });
      if (ADHD(r)) {
        s.push({ title: "Pick a provider that takes referrals from your area", body: "Check its website for your ICB and age group, and whether its list is open. Some ICBs cap how many they fund." });
        s.push({ title: "Ask the GP about shared care first", body: "Medication after an assessment is often prescribed by the GP under a shared care agreement. Ask whether the practice will do that with this provider, before you choose." });
      }
      s.push({ title: "Tell the GP which provider you want, by name", body: "Or ask for the referral to be sent so you can book it yourself (you'll get a booking reference and password)." });
      s.push({ title: "Book it, and keep the reference", body: "The 18-week clock starts when the hospital receives the referral or you book. Note the date." });
      break;
    case "urgent":
      s.push({ title: "Check it's been sent as urgent", body: "Ask the GP practice. Make sure the hospital has your mobile number and address." });
      s.push({ title: "Take the first appointment", body: "If you can't, say so straight away and ask for the next one: don't just not go." });
      s.push({ title: "Chase at two weeks", body: "No contact two weeks after the referral? Ring the hospital's booking team, then the GP." });
      break;
    case "switch":
      s.push({ title: "Check the waits for your specialty", body: "My Planned Care shows average waits by hospital. Note two or three shorter ones within the distance you'd travel." });
      s.push({ title: "Ask the GP to refer you there", body: "Under the right to choose. Ask whether your waiting time carries over, and don't cancel the first referral until the new one is booked." });
      s.push({ title: "Mark the 18-week date", body: "If you stay put, that's when you can ask the ICB to move you." });
      break;
    case "notyet":
      s.push({ title: "Mark the 18-week date", body: "From then you can ask the ICB, in writing, for a faster alternative." });
      s.push({ title: "Reply to any \"do you still need this?\" letter", body: "Some hospitals discharge people who don't." });
      break;
    case "ask":
      s.push({ title: "Write to the ICB, and copy the hospital", body: "Use the letter below. Say how far you'd travel. Ask for a reply in writing." });
      if (r.weeks !== null && r.weeks >= MOVE_WEEKS) s.push({ title: "Ask the hospital about moving", body: "Some trusts have an \"alternative choice\" or PIDMAS route for long waits. Ask the waiting list team." });
      s.push({ title: "Keep your place while you ask", body: "Asking doesn't take you off the list. You only move when there's an offer you accept." });
      s.push({ title: "No reply in a month? Complain", body: `To the ICB's complaints team, within ${COMPLAINT_MONTHS} months. Then the Parliamentary and Health Service Ombudsman.` });
      break;
    case "paused":
      s.push({ title: r.delay === "chose" ? "Say you're ready, in writing" : "Ask for the reason and the review date in writing", body: r.delay === "chose" ? "To the hospital's waiting list team, with your NHS number." : "Who decided, why, and when it will be looked at again." });
      break;
    case "reply":
      s.push({ title: "Reply by the route in the letter", body: "Text, form or phone. Say yes, you still need it, and if things are worse, say that too." });
      s.push({ title: "Keep a copy or a screenshot", body: "With the date. If you're discharged anyway, it's your evidence." });
      s.push({ title: "If you've already been discharged", body: "Ask the hospital to reinstate you at your original place, in writing. If it won't, ask the GP to re-refer, and complain." });
      break;
    case "cancelled":
      s.push({ title: "Ask for the new date in writing", body: `Within ${CANCEL_DAYS} days of the cancellation, or funding elsewhere.` });
      s.push({ title: "Ask why it was cancelled", body: "In writing. A non-clinical reason is what triggers the pledge." });
      break;
    case "cancelledclinical":
      s.push({ title: "Ask what has to change", body: "Test results, weight, a medicine stopped. Who checks, and when." });
      s.push({ title: "Ask for the rebooking date", body: "Or when it will be decided." });
      break;
    case "maternity":
      s.push({ title: "Ask your midwife about your options", body: "Where you could give birth, who leads your care, and how to change either." });
      return s;
    default:
      s.push({ title: "Ask about your wait in writing", body: "Where you are on the list, and the expected date." });
      s.push({ title: "Tell the GP if things get worse", body: "The GP can ask for you to be seen sooner." });
      return s;
  }
  if (r.worse === "yes" && r.verdict !== "choose")
    s.push({ title: "Tell them it's worse", body: "Write to the consultant's secretary and the GP: what's changed, when, and what you can't do now. Clinicians can move someone up the list on clinical grounds; they can't if they don't know." });
  return s;
}

export function checksOf(r: WaitingRead): string[] {
  const c: string[] = [];
  if (r.region !== "eng") {
    c.push("If things get worse while you wait, tell the GP. If it's urgent, call 111; in an emergency, 999.");
    return c;
  }
  if (r.verdict === "maternity" || r.verdict === "excluded") {
    c.push("If things get worse while you wait, tell the GP or the service. If it's urgent, call 111; in an emergency, 999.");
    return c;
  }
  if (["choose", "switch", "notyet", "ask"].includes(r.verdict))
    c.push("The right to choose covers a first outpatient appointment with a consultant-led team, physical or mental health, with any provider that has an NHS contract for that service. An independent hospital chosen this way is free: the NHS pays.");
  if (["notyet", "ask", "switch", "paused"].includes(r.verdict)) {
    c.push("The 18 weeks include tests and scans along the way. The clock stops when treatment starts, or when it's decided you don't need any.");
    c.push("The 18-week right doesn't apply if you chose to wait, if a clinician decides waiting is better for you, or if you missed an appointment without saying. Missing a first appointment can restart the clock or get you discharged.");
  }
  if (ADHD(r)) {
    c.push("ADHD and autism: the right to choose is the same, but since April 2026 several ICBs cap how much they fund with each independent provider, so lists open and close. Check your ICB's published position, and the provider's.");
    if (r.child === "yes") c.push("For under-18s, fewer providers take Right to Choose referrals, and some ICBs only fund adults. Ask the provider directly.");
  }
  c.push("Hospitals send \"do you still need this appointment?\" texts and letters. Always reply; some discharge people who don't.");
  c.push(`Complaints about the NHS have to be made within ${COMPLAINT_MONTHS} months (of the event, or of finding out). PALS can often sort a wait faster than a complaint.`);
  c.push("If things get worse while you wait, tell the GP. If it's urgent, call 111; in an emergency, 999.");
  return c;
}

export type DateLine = { on: string; title: string; body: string };

export function remindersOf(r: WaitingRead, today: string): DateLine[] {
  const d: DateLine[] = [];
  const add = (on: string, title: string, body: string) => {
    if (on && on >= today) d.push({ on, title, body });
  };
  for (const c of clockOf(r, today)) {
    if (c.id === "w18") add(c.on, "18 weeks since the referral", "You can now ask the ICB for a faster alternative, in writing.");
    if (c.id === "w40") add(c.on, "40 weeks since the referral", "Ask the hospital about its alternative choice scheme.");
    if (c.id === "w52") add(c.on, "A year since the referral", "Complain in writing if you're still waiting.");
    if (c.id === "rebook") add(c.on, `${CANCEL_DAYS} days since the cancellation`, "No new date? Ask for treatment elsewhere, then complain.");
  }
  return d.sort((a, b) => (a.on < b.on ? -1 : a.on > b.on ? 1 : 0));
}

export type Message = { id: string; title: string; note: string; text: string };

function sign(): string {
  return "Yours sincerely,\n\n[Your name]\nDate of birth: [date]\nNHS number: [number]\n[Your address]\n[Your phone and email]";
}

function opening(to: string, subject: string): string {
  return [`To: ${to}`, `Date: ${letterDate(todayISO())}`, "", subject, "", "Dear Sir or Madam,", "", ""].join("\n");
}

function travelLine(r: WaitingRead): string {
  return r.travelN ? `I'm willing to travel up to ${r.travelN} miles.` : "I'm willing to travel. [Say how far.]";
}

export function messagesOf(r: WaitingRead): Message[] {
  const m: Message[] = [];
  const w = what(r);
  const gp = r.gp.trim() || "[GP practice]";
  const prov = r.provider.trim() || "[provider]";
  const refd = r.referredOn ? letterDate(r.referredOn) : "[date]";

  if (r.verdict === "choose" && !ADHD(r))
    m.push({
      id: "gp",
      title: "To the GP: the hospital I'd like",
      note: "Hand it in or send it through the practice's online form before, or straight after, the appointment where the referral is agreed.",
      text:
        opening(gp, `Re: my referral for ${w}`) +
        [
          `Thank you for agreeing to refer me. Under my right to choose (the NHS Choice Framework), I'd like the referral to go to ${prov}, which has an NHS contract for this service and a shorter average wait than my local hospital.`,
          "",
          "If that isn't possible, please send the referral so I can choose and book it myself, and let me have the booking reference.",
          "",
          sign(),
        ].join("\n"),
    });

  if (r.verdict === "choose" && ADHD(r))
    m.push({
      id: "gp-adhd",
      title: "To the GP: a Right to Choose referral",
      note: "Most practices have a form for this. If yours doesn't, this letter is enough to start.",
      text:
        opening(gp, `Re: Right to Choose referral${r.child === "yes" ? " for my child" : ""}: ${w}`) +
        [
          `I'd like ${r.child === "yes" ? "my child to be referred" : "a referral"} for ${w} under the legal right to choose (NHS Choice Framework; NHS Standing Rules Regulations 2012). I've chosen ${prov}, which holds an NHS Standard Contract for this service and is accepting referrals from our area.`,
          "",
          "Please let me know:",
          "1. Whether the practice will consider a shared care agreement for any medication the provider recommends, so I can decide before the referral goes.",
          "2. Anything the provider needs from you with the referral (screening forms, a summary of records).",
          "3. If the ICB has told the practice it won't fund this provider, the reason in writing, and which providers it will fund.",
          "",
          sign(),
        ].join("\n"),
    });

  if (r.verdict === "switch")
    m.push({
      id: "gp-switch",
      title: "To the GP: refer me somewhere faster",
      note: "Before you do, check the new provider's wait. Don't cancel the first referral until the new one is booked.",
      text:
        opening(gp, `Re: my referral for ${w}, made on ${refd}`) +
        [
          `I'm still waiting for my first appointment${r.hospital ? ` at ${r.hospital}` : ""}. Under my right to choose, please refer me instead to ${prov}, which has a much shorter wait for this service. ${travelLine(r)}`,
          "",
          "Please tell me whether the time I've already waited will carry over, and leave the first referral in place until the new appointment is booked.",
          "",
          sign(),
        ].join("\n"),
    });

  if (r.verdict === "ask")
    m.push({
      id: "icb",
      title: "To the ICB: ask for a faster alternative",
      note: "Find your ICB on the NHS website (search \"integrated care board\" and your area): send it to the patient choice or patient experience team, and copy the hospital's waiting list team.",
      text:
        opening("[ICB], patient choice / patient experience team", `Re: request for an alternative provider after more than ${RTT_WEEKS} weeks`) +
        [
          `I was referred for ${w} on ${refd}${r.hospital ? ` to ${r.hospital}` : ""}. I have now waited ${r.weeks} weeks and haven't started treatment. I haven't asked to delay it, and no clinician has told me that waiting is in my clinical interest.`,
          "",
          `The NHS Constitution gives me the right to start consultant-led treatment within ${RTT_WEEKS} weeks of referral. Under the NHS Standing Rules Regulations 2012, where that hasn't happened and the patient asks, the ICB must take all reasonable steps to offer a range of suitable alternative providers who can see the patient sooner. I am asking.`,
          "",
          travelLine(r),
          ...(r.worse === "yes" ? ["", "My condition has got worse while I've waited. [Say what has changed, and when.]"] : []),
          "",
          "Please reply in writing with the alternatives you can offer and their expected waits. Until I accept one, please keep my place on the current list.",
          "",
          sign(),
        ].join("\n"),
    });

  if (r.worse === "yes" && ["switch", "notyet", "ask", "paused"].includes(r.verdict))
    m.push({
      id: "worse",
      title: "To the consultant (and the GP): it's got worse",
      note: "Send it to the consultant's secretary (the number is on hospital letters) and copy the GP. Keep it to facts.",
      text:
        opening(`The secretary to the consultant${r.hospital ? `, ${r.hospital}` : ""}; copy to ${gp}`, `Re: my wait for ${w} (referred ${refd})`) +
        [
          "Since I was referred, my condition has got worse:",
          "",
          "- What has changed: [symptom, and since when]",
          "- What I can't do now that I could before: [work, sleep, walking, looking after someone]",
          "- What I'm taking or doing for it: [medicines, and whether they still work]",
          "",
          "Please could the consultant review my priority on the list in the light of this, and let me know the outcome in writing.",
          "",
          sign(),
        ].join("\n"),
    });

  if (r.verdict === "paused" && r.delay === "chose")
    m.push({
      id: "ready",
      title: "To the hospital: I'm ready now",
      note: "To the waiting list team for the specialty.",
      text: opening(`Waiting list team, ${hosp(r)}`, `Re: ${w}`) + ["I asked earlier to delay my treatment. I'm now ready and available. Please book me in and tell me the expected date in writing.", "", sign()].join("\n"),
    });

  if (r.verdict === "paused" && r.delay === "clinical")
    m.push({
      id: "reason",
      title: "To the consultant: the reason, and the review date",
      note: "So a clinical pause has an end.",
      text:
        opening(`The secretary to the consultant, ${hosp(r)}`, `Re: ${w}`) +
        ["I understand it has been decided that waiting is better for me clinically for now. Please could you tell me in writing why, what needs to change before treatment, and the date when this will be reviewed.", "", sign()].join("\n"),
    });

  if (r.verdict === "reply")
    m.push({
      id: "validation",
      title: "Reply: yes, I still need it",
      note: "Use the route the letter gives first (text, form, phone). This is for email or post, or to confirm a phone call.",
      text:
        opening(`Waiting list team, ${hosp(r)}`, "Re: your letter asking whether I still need my appointment") +
        [
          `Yes, I still need ${r.what.trim() ? r.what.trim() : "my appointment or treatment"}. Please keep me on the waiting list at my current place.`,
          ...(r.worse === "yes" ? ["", "My condition has got worse since I was referred. [Say what has changed.] Please pass this to the consultant to review my priority."] : []),
          "",
          "Please confirm in writing that I remain on the list.",
          "",
          sign(),
        ].join("\n"),
    });

  if (r.verdict === "cancelled")
    m.push({
      id: "cancel",
      title: `To the hospital: a new date within ${CANCEL_DAYS} days`,
      note: "To the patient services or PALS team, and the consultant's secretary.",
      text:
        opening(`PALS, ${hosp(r)}; copy to the consultant's secretary`, `Re: operation cancelled on ${r.cancelledOn ? letterDate(r.cancelledOn) : "[date]"}`) +
        [
          `My operation${r.what.trim() ? ` (${r.what.trim()})` : ""} was cancelled on the day for a non-clinical reason. The NHS Constitution pledges that I should be offered another date within ${CANCEL_DAYS} days${r.rebookBy ? `, by ${letterDate(r.rebookBy)}` : ""}, or have my treatment funded at the time and hospital of my choice.`,
          "",
          "Please confirm the reason for the cancellation and my new date in writing. If you can't offer a date within that time, please tell me how to arrange treatment elsewhere.",
          "",
          sign(),
        ].join("\n"),
    });

  if (["ask", "cancelled"].includes(r.verdict))
    m.push({
      id: "complaint",
      title: "If they don't answer: a complaint",
      note: `Within ${COMPLAINT_MONTHS} months. To the hospital or the ICB (not both). If the reply doesn't resolve it, the Parliamentary and Health Service Ombudsman.`,
      text:
        opening("Complaints team, [hospital or ICB]", "Re: formal complaint about my wait") +
        [
          `I'm making a formal complaint under the NHS complaints procedure. I was referred for ${w} on ${refd}${r.weeks !== null ? ` and have waited ${r.weeks} weeks` : ""}. I wrote on [date] asking for [an alternative provider / a new date] and [have had no reply / was refused without reasons].`,
          "",
          "I would like: [a suitable alternative provider / a date / an explanation of why the NHS Constitution's standard can't be met in my case].",
          "",
          sign(),
        ].join("\n"),
    });

  return m;
}

export function waitingRule(r: WaitingRead): string {
  switch (r.verdict) {
    case "choose":
      return "I pick the queue at the referral, when it's free to.";
    case "urgent":
      return "Urgent means fast: I take the first slot and chase at two weeks.";
    case "switch":
      return "Not seen yet means not too late to choose.";
    case "notyet":
      return "I mark 18 weeks, and I answer every letter.";
    case "ask":
      return "The right to be moved starts when I ask: in writing, with a distance.";
    case "paused":
      return "A pause gets a reason and a review date, in writing.";
    case "reply":
      return "Silence can take me off the list: I always reply.";
    case "cancelled":
      return `Cancelled on the day: a date within ${CANCEL_DAYS} days, or elsewhere.`;
    case "cancelledclinical":
      return "I ask what has to change, and when.";
    default:
      return "I ask for my wait in writing, and tell the GP when it's worse.";
  }
}

const STAGE_SHORT: Record<Exclude<Stage, "">, string> = {
  before: "about to be referred",
  referred: "referred, waiting for the first appointment",
  treatment: "seen, waiting for treatment",
  validation: "a letter asking if I still need it",
  cancelled: "an operation cancelled",
};

export function waitingSummary(r: WaitingRead, today = todayISO()): string {
  const L: string[] = [];
  L.push("NHS WAITING LIST: CAN YOU BE SEEN SOONER?");
  L.push(`Read on ${letterDate(today)}. Where you are: ${r.stage ? STAGE_SHORT[r.stage] : ""}.`);
  L.push("");
  L.push(waitingHeadline(r));
  L.push("");
  L.push(waitingBody(r));
  const clock = clockOf(r, today);
  if (clock.length) {
    L.push("");
    L.push("THE CLOCK");
    for (const c of clock) L.push(`- ${c.label}${c.on ? ` (${letterDate(c.on)})` : ""}. ${c.what}`);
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
  L.push(`Your line: ${waitingRule(r)}`);
  L.push("");
  L.push("Not medical or legal advice. From what you entered, with the NHS Constitution, the NHS Choice Framework and the NHS Standing Rules Regulations 2012 (England). If it's urgent, call 111; in an emergency, 999.");
  return L.join("\n");
}

const REGIONS: Region[] = ["eng", "scot", "wales", "ni"];
const STAGES: Stage[] = ["before", "referred", "treatment", "validation", "cancelled"];
const KINDS: Kind[] = ["physical", "mental", "adhd", "cancer", "maternity"];
const BARS: Bar[] = ["prison", "forces", "detained"];
const DELAYS: Delay[] = ["no", "chose", "clinical"];
const YNS: YN[] = ["yes", "no"];
const CANCELS: Cancel[] = ["nonclinical", "clinical", "unsure"];

function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}

function manyOf<T extends string>(v: unknown, list: T[]): T[] {
  return Array.isArray(v) ? (v.filter((x) => typeof x === "string" && (list as string[]).includes(x)) as T[]) : [];
}

function str(v: unknown, max = 16): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

export function parseWaitingInputs(raw: unknown): WaitingInputs {
  if (!raw || typeof raw !== "object") return BLANK_WAITING;
  const r = raw as Record<string, unknown>;
  const date = (v: unknown) => (isISODate(str(v)) ? str(v) : "");
  return {
    region: oneOf(r.region, REGIONS),
    stage: oneOf(r.stage, STAGES),
    kind: oneOf(r.kind, KINDS),
    bars: manyOf(r.bars, BARS),
    referredOn: date(r.referredOn),
    apptOn: date(r.apptOn),
    delay: oneOf(r.delay, DELAYS),
    worse: oneOf(r.worse, YNS) as YN,
    child: oneOf(r.child, YNS) as YN,
    cancelledOn: date(r.cancelledOn),
    cancel: oneOf(r.cancel, CANCELS),
    travel: str(r.travel, 4),
    what: str(r.what, 80),
    hospital: str(r.hospital, 80),
    provider: str(r.provider, 80),
    gp: str(r.gp, 80),
  };
}

/**
 * Dev, 58, a worn-out knee. Referred to orthopaedics 23 weeks ago, still no
 * first appointment, and the knee is worse. The local hospital's average wait
 * is far longer than one 25 miles away. Read today: over 18 weeks, ask the ICB
 * for an alternative. The same knee read at the GP's desk would have said
 * "choose the hospital before the referral goes".
 */
export function waitingExample(today = todayISO()): WaitingInputs {
  return {
    ...BLANK_WAITING,
    region: "eng",
    stage: "referred",
    kind: "physical",
    referredOn: addDaysISO(today, -(23 * 7 + 2)),
    delay: "no",
    worse: "yes",
    travel: "30",
    what: "a knee replacement assessment (orthopaedics)",
    hospital: "Northgate General",
  };
}
