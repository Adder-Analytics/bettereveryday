/**
 * The read behind "Your Records: Get What They Hold on You, and What If They
 * Don't Reply?" (/records).
 *
 * In almost every dispute a person has with an organisation (an insurer that
 * turned a claim down, an employer that ran a disciplinary, the DWP after a
 * health assessment, a lender, a council, a school), the organisation holds
 * the file the dispute turns on: the call recording, the assessor's report,
 * the notes, the emails about you. It has read that file. You haven't. A
 * subject access request gets you a copy of the personal data in it, free,
 * usually within a month, with no reason needed. Almost nobody asks.
 *
 * UK GDPR (UK-wide) and the Data Protection Act 2018:
 *   - Art 15: the right to a copy of your personal data, and to be told the
 *     purposes, the recipients, how long it's kept, where it came from, and
 *     whether there's automated decision-making. It's the data, not every
 *     document: an email that mentions you is your data; a policy manual
 *     isn't.
 *   - Art 12(3): without undue delay and within one month of receipt,
 *     extendable by two further months where requests are complex or
 *     numerous, if the controller tells you within the first month and says
 *     why. ICO guidance: the month runs from the day of receipt to the
 *     corresponding date of the next month (the last day of the month if
 *     there's no corresponding date); a deadline on a weekend or bank
 *     holiday moves to the next working day.
 *   - Art 12(5): free, unless a request is manifestly unfounded or excessive
 *     (then a reasonable fee or refusal, which the controller has to
 *     justify); a reasonable fee for further copies.
 *   - Art 12A (inserted by the Data (Use and Access) Act 2025; in force,
 *     according to several firms' summaries, from 5 February 2026 under the
 *     Commencement No. 6 Regulations): the month doesn't begin until the
 *     controller has any information it reasonably needs to confirm who you
 *     are (or a fee it's entitled to), and it can pause the clock while it
 *     asks you to clarify a request where it holds a large amount of
 *     information about you. This codifies what the ICO already said. The
 *     same Act confirms that a search need only be reasonable and
 *     proportionate (in effect from 19 June 2025 per the firm summaries).
 *   - DPA 2018 s164A (inserted by the 2025 Act, from 19 June 2026): a right
 *     to complain to the organisation itself, which must have a process,
 *     acknowledge the complaint within 30 days and deal with it without
 *     undue delay. The ICO expects people to complain to the organisation
 *     first, and asks that complaints reach it within three months of the
 *     last meaningful contact with the organisation (its guidance; not a
 *     hard bar).
 *   - DPA 2018 s167: a court can order compliance; s168 and Art 82:
 *     compensation, including for distress. The ICO can't award compensation.
 *   - Exemptions (DPA 2018 Schedule 2 to 4): legal professional privilege,
 *     management forecasting, the organisation's intentions in negotiations
 *     with you, confidential references, crime and tax, other people's data
 *     (redacted, or withheld if they don't consent and it isn't reasonable),
 *     and for health, social work and education data a serious harm test.
 *     Motive doesn't matter: a request made to help with a dispute or claim
 *     is valid (Dawson-Damer v Taylor Wessing [2017] EWCA Civ 74, and ICO
 *     guidance), though it doesn't replace disclosure in court.
 *   - Police and other criminal-justice bodies: DPA 2018 Part 3, a parallel
 *     right with its own restrictions. The tool gives a pointer only.
 *   - Schools in England: separately, a parent can ask a maintained school
 *     for a pupil's educational record under the Education (Pupil
 *     Information) (England) Regulations 2005, within 15 school days.
 *     Academies and independent schools aren't covered; a subject access
 *     request is.
 *   - Deceased people: not covered by UK GDPR. Health records go through the
 *     Access to Health Records Act 1990 (personal representative, or someone
 *     with a claim arising from the death).
 *
 * From memory, to verify: the exact commencement instrument for Art 12A; the
 * 15-school-day period; that the ICO's "three months" counts from the last
 * meaningful contact. ico.org.uk and legislation.gov.uk were not reachable
 * from the sandbox; these points come from search summaries several sources
 * agreed on.
 *
 * Not legal advice. Pure data and functions, no React, so the read can be
 * checked by a script.
 */

import { addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";
import { daysBetween, isWorkingDay } from "./repairs";
import { SITE_URL } from "./ics";

export { isISODate, letterDate, todayISO };

export type Who =
  | ""
  | "employer"
  | "insurer"
  | "bank"
  | "dwp"
  | "hmrc"
  | "council"
  | "nhs"
  | "school"
  | "landlord"
  | "company"
  | "collector"
  | "police";

export type Stage = "" | "notsent" | "waiting" | "id" | "clarify" | "extended" | "partial" | "refused";
export type YesNo = "" | "yes" | "no";
export type Gap = "missing" | "redacted" | "noinfo" | "summary" | "format";
export type Refusal = "" | "fee" | "unfounded" | "exempt" | "reason" | "form";

export const WHO_LABELS: { id: Exclude<Who, "">; label: string; org: string }[] = [
  { id: "employer", label: "An employer, or a former one", org: "your employer" },
  { id: "insurer", label: "An insurer", org: "the insurer" },
  { id: "bank", label: "A bank, lender or finance company", org: "the lender" },
  { id: "dwp", label: "The DWP (PIP, Universal Credit, ESA, the State Pension)", org: "the DWP" },
  { id: "hmrc", label: "HMRC", org: "HMRC" },
  { id: "council", label: "The council (housing, council tax, social care)", org: "the council" },
  { id: "nhs", label: "A GP, hospital or other NHS service", org: "the practice or trust" },
  { id: "school", label: "A school, college or university", org: "the school" },
  { id: "landlord", label: "A landlord, letting agent or housing association", org: "the landlord" },
  { id: "collector", label: "A debt collector", org: "the collector" },
  { id: "company", label: "A shop, app, phone or energy company", org: "the company" },
  { id: "police", label: "The police", org: "the police force" },
];

export type Item = { id: string; label: string; ask: string };

const EMAILS: Item = {
  id: "emails",
  label: "Emails and messages that mention me",
  ask: "emails, chat and instant messages (including Teams, Slack or WhatsApp used for work) that mention me by name, initials or reference number",
};
const CALLS: Item = { id: "calls", label: "Call recordings and call notes", ask: "recordings of my telephone calls with you, and any notes or transcripts of them" };
const NOTES: Item = { id: "notes", label: "Internal notes about me", ask: "internal notes, file notes and comments about me or my case, including notes on your case management system" };
const DECISION: Item = {
  id: "decision",
  label: "What they used to decide",
  ask: "the information you used in reaching your decision about me, and any record of how that decision was reached",
};
const CCTV: Item = { id: "cctv", label: "CCTV or other footage of me", ask: "CCTV or other footage in which I can be identified (details below)" };

/** What to ask for, by who holds it. "Everything" is always offered first. */
export const ITEMS: Record<Exclude<Who, "">, Item[]> = {
  employer: [
    { id: "file", label: "My personnel file", ask: "my personnel or HR file" },
    EMAILS,
    { id: "meetings", label: "Notes of meetings about me", ask: "notes, minutes and recordings of meetings about me, including any disciplinary, grievance, capability or redundancy meetings" },
    { id: "investigation", label: "Investigation report and witness statements", ask: "any investigation report about me, and the statements and interview notes it relied on" },
    { id: "scoring", label: "Redundancy or performance scoring", ask: "my redundancy selection scores, performance ratings and the comments behind them" },
    { id: "absence", label: "Sickness records and occupational health reports", ask: "my sickness and absence records, and any occupational health referrals and reports" },
    CCTV,
  ],
  insurer: [
    CALLS,
    { id: "claimfile", label: "The claim file and notes", ask: "the claim file, including claim handlers' notes and correspondence about my claim" },
    { id: "adjuster", label: "Loss adjuster or investigator reports", ask: "reports, notes and photographs from any loss adjuster, surveyor, engineer or investigator about my claim" },
    { id: "underwriting", label: "What they recorded when I applied", ask: "the answers you recorded when I applied for or renewed the policy, and any underwriting notes" },
    { id: "fraud", label: "Searches and flags on fraud or claims databases", ask: "records of any searches you made about me on claims or fraud databases (such as CUE or the Insurance Fraud Register) and any markers you have recorded" },
    DECISION,
  ],
  bank: [
    { id: "history", label: "Account notes and contact history", ask: "the notes and contact history on my account" },
    CALLS,
    { id: "affordability", label: "The affordability or credit assessment", ask: "the information you used to assess whether the lending was affordable for me, including any credit reference agency data and income or expenditure figures" },
    { id: "credit", label: "What they report to credit reference agencies", ask: "the information you have reported about me to credit reference agencies" },
    { id: "fraudflag", label: "Fraud markers or account-closure reasons", ask: "any fraud prevention markers (such as Cifas) you have recorded about me, and the information behind any decision to close or restrict my account" },
    { id: "agreement", label: "The agreement and its payment history", ask: "the credit agreement and the full payment history, including any commission recorded as paid in connection with my agreement" },
  ],
  dwp: [
    { id: "assessment", label: "The health assessment report", ask: "the full report of my health assessment (for PIP, the PA4; for the work capability assessment, the UC85 or ESA85), including the assessor's notes" },
    { id: "dmnotes", label: "The decision maker's notes", ask: "the decision maker's notes and reasoning for the decision dated (see below)" },
    CALLS,
    { id: "journal", label: "Universal Credit journal and to-do history", ask: "my Universal Credit journal entries, to-dos and claimant commitment history" },
    { id: "calc", label: "Overpayment or sanction calculations", ask: "the calculation of any overpayment or sanction, and the information it was based on" },
  ],
  hmrc: [
    { id: "records", label: "My tax records", ask: "the records you hold about my tax affairs for the period below" },
    CALLS,
    { id: "calc", label: "Calculations behind a bill or tax code", ask: "the calculation behind the tax code, bill or penalty I've received, and the information it was based on" },
    NOTES,
  ],
  council: [
    { id: "housing", label: "My housing or homelessness file", ask: "my housing or homelessness file, including case notes, assessments and decisions" },
    { id: "counciltax", label: "Council tax account notes", ask: "the notes, contact history and recovery actions on my council tax account" },
    { id: "care", label: "Social care assessments and case notes", ask: "social care assessments, care and support plans, and case notes about me" },
    EMAILS,
    CALLS,
    DECISION,
  ],
  nhs: [
    { id: "gp", label: "My GP record", ask: "my complete GP record, including consultation notes, letters, test results and coded entries" },
    { id: "hospital", label: "Hospital notes and letters", ask: "my hospital records, including clinical notes, letters, test results and discharge summaries" },
    { id: "images", label: "Scans and X-rays", ask: "copies of my scans and X-ray images, and their reports" },
    { id: "complaint", label: "The file on my complaint", ask: "the records created in handling my complaint, including statements and internal emails about it" },
  ],
  school: [
    { id: "record", label: "The pupil's educational record", ask: "the pupil's educational record, including reports and assessments" },
    { id: "behaviour", label: "Behaviour and incident logs", ask: "behaviour logs, incident reports and records of sanctions" },
    { id: "send", label: "SEN records and support plans", ask: "special educational needs records, support plans and notes of meetings about support" },
    { id: "exclusion", label: "Records about an exclusion", ask: "records about any suspension or exclusion, including statements and notes of the decision" },
    EMAILS,
  ],
  landlord: [
    { id: "tenancy", label: "My tenancy file", ask: "my tenancy file, including the application, references, inspections and correspondence" },
    { id: "repairs", label: "Repair reports and logs", ask: "the repair reports, job logs, inspection reports and photographs about my home" },
    EMAILS,
    CALLS,
    { id: "deposit", label: "Check-in and check-out evidence", ask: "the inventory, check-in and check-out reports and photographs" },
  ],
  collector: [
    { id: "source", label: "Where they got my details", ask: "where you obtained my personal data, and from whom" },
    { id: "account", label: "The account they say I owe", ask: "the data you hold about the account you say I owe, including the balance history and any agreement" },
    CALLS,
    NOTES,
  ],
  company: [
    { id: "account", label: "My account and order history", ask: "my account details, order and contact history" },
    CALLS,
    { id: "marketing", label: "Marketing profile and who it was shared with", ask: "any marketing or advertising profile about me, and the organisations you have shared my data with" },
    { id: "automated", label: "Automated decisions about me", ask: "details of any automated decision-making about me, including profiling, and meaningful information about the logic involved" },
    { id: "source", label: "Where they got my details", ask: "where you obtained my personal data if you didn't collect it from me" },
    CCTV,
  ],
  police: [
    { id: "reports", label: "Incident reports and crime records", ask: "incident reports and crime records in which I am named" },
    { id: "pnc", label: "What's held on the national computer", ask: "what is held about me on the Police National Computer and local systems" },
    { id: "bodycam", label: "Body-worn camera or custody footage", ask: "body-worn camera, custody suite or other footage in which I can be identified" },
  ],
};

export type RecordsInputs = {
  who: Who;
  stage: Stage;
  /** All your personal data, rather than (or as well as) specific items. */
  everything: YesNo;
  items: string[];
  yourName: string;
  orgName: string;
  /** Account, claim, employee, NI or NHS number. */
  reference: string;
  /** The period you're interested in (optional). */
  fromOn: string;
  toOn: string;
  /** CCTV: when and where. */
  cctvOn: string;
  cctvWhere: string;
  /** The day they received the request. */
  receivedOn: string;
  /** When they asked for ID or clarification. */
  askedOn: string;
  /** When they got your ID or your reply. */
  repliedOn: string;
  /** When they told you they were extending. */
  extendedOn: string;
  /** When their response came, for partial or refused. */
  respondedOn: string;
  gaps: Gap[];
  refusal: Refusal;
  /** When you complained to the organisation, if you have. */
  complainedOn: string;
  /** Another deadline running at the same time: an appeal, a tribunal, a complaint limit. */
  otherOn: string;
  otherWhat: string;
};

export const BLANK_RECORDS: RecordsInputs = {
  who: "",
  stage: "",
  everything: "",
  items: [],
  yourName: "",
  orgName: "",
  reference: "",
  fromOn: "",
  toOn: "",
  cctvOn: "",
  cctvWhere: "",
  receivedOn: "",
  askedOn: "",
  repliedOn: "",
  extendedOn: "",
  respondedOn: "",
  gaps: [],
  refusal: "",
  complainedOn: "",
  otherOn: "",
  otherWhat: "",
};

export const GAPS: { id: Gap; label: string }[] = [
  { id: "missing", label: "Things I know exist aren't there (an email, a call, a report)" },
  { id: "redacted", label: "Large parts are blacked out, with no reason given" },
  { id: "noinfo", label: "No explanation of what it's used for, who gets it, or how long it's kept" },
  { id: "summary", label: "A summary or a letter, not copies of the data" },
  { id: "format", label: "In a form I can't use (unreadable scans, a format I can't open)" },
];

/** CCTV is often overwritten after about a month. */
export const CCTV_DAYS = 30;
/** s164A DPA 2018: acknowledge a complaint within 30 days. */
export const ACK_DAYS = 30;
/** ICO: complain within three months of your last meaningful contact. */
export const ICO_MONTHS = 3;
/** Education (Pupil Information) (England) Regulations 2005. */
export const SCHOOL_DAYS = 15;

export function orgWord(inp: RecordsInputs): string {
  if (inp.orgName.trim()) return inp.orgName.trim();
  return WHO_LABELS.find((w) => w.id === inp.who)?.org ?? "the organisation";
}

/** The name for a letter: what they typed, or a placeholder to fill in. */
export function letterOrg(inp: RecordsInputs): string {
  return inp.orgName.trim() || "[organisation name]";
}

/** The next working day on or after an ISO date. */
export function onWorkingDay(iso: string): string {
  let d = iso;
  for (let i = 0; i < 10 && !isWorkingDay(d); i++) d = addDaysISO(d, 1);
  return d;
}

/** One month from receipt, to the corresponding date, moved off weekends and bank holidays. */
export function monthFrom(iso: string, months = 1): string {
  return onWorkingDay(addMonthsISO(iso, months));
}

export type Verdict =
  | "send"
  | "waiting"
  | "due-today"
  | "late"
  | "id-wait"
  | "id-running"
  | "clarify-wait"
  | "clarify-running"
  | "extended"
  | "extended-late"
  | "partial"
  | "refused";

export type RecordsRead = {
  verdict: Verdict;
  /** When the clock started (receipt, or ID received). */
  startOn: string | null;
  /** The date they have to answer by, with any pause or valid extension. */
  dueOn: string | null;
  /** The plain one-month date, before any extension. */
  baseDueOn: string | null;
  /** Days paused for clarification. */
  paused: number;
  /** Days left (negative if late). */
  daysLeft: number | null;
  /** The other deadline falls before the records are due. */
  otherFirst: boolean;
  /** CCTV footage date and how long ago. */
  cctvAge: number | null;
  /** The last meaningful contact, for the ICO's three months. */
  lastContact: string | null;
  icoBy: string | null;
  ackBy: string | null;
  /** Items to ask for, as phrases. */
  asks: string[];
};

function late(due: string | null, today: string): boolean {
  return !!due && today > due;
}

export function recordsReady(inp: RecordsInputs): boolean {
  return !!inp.who && !!inp.stage;
}

export function readRecords(inp: RecordsInputs, today = todayISO()): RecordsRead | null {
  if (!recordsReady(inp)) return null;
  const rec = isISODate(inp.receivedOn) ? inp.receivedOn : null;
  const asked = isISODate(inp.askedOn) ? inp.askedOn : null;
  const replied = isISODate(inp.repliedOn) ? inp.repliedOn : null;

  let startOn: string | null = inp.stage === "notsent" ? today : rec;
  let paused = 0;
  if (inp.stage === "id") startOn = replied; // the month starts when they have your ID
  const baseDueOn = startOn ? monthFrom(startOn) : null;
  let dueOn = baseDueOn;
  if (inp.stage === "clarify" && baseDueOn && asked) {
    const resumed = replied ?? today;
    paused = Math.max(0, daysBetween(asked, resumed));
    dueOn = onWorkingDay(addDaysISO(addMonthsISO(startOn as string, 1), paused));
  }
  let extendedLate = false;
  if (inp.stage === "extended" && startOn) {
    const told = isISODate(inp.extendedOn) ? inp.extendedOn : null;
    if (told && baseDueOn && told > baseDueOn) extendedLate = true;
    dueOn = extendedLate ? baseDueOn : monthFrom(startOn, 3);
  }

  const daysLeft = dueOn ? daysBetween(today, dueOn) : null;

  let verdict: Verdict;
  switch (inp.stage) {
    case "notsent":
      verdict = "send";
      break;
    case "waiting":
      verdict = !dueOn ? "waiting" : late(dueOn, today) ? "late" : dueOn === today ? "due-today" : "waiting";
      break;
    case "id":
      verdict = !replied ? "id-wait" : late(dueOn, today) ? "late" : "id-running";
      break;
    case "clarify":
      verdict = !replied ? "clarify-wait" : late(dueOn, today) ? "late" : "clarify-running";
      break;
    case "extended":
      verdict = extendedLate ? "extended-late" : late(dueOn, today) ? "late" : "extended";
      break;
    case "partial":
      verdict = "partial";
      break;
    default:
      verdict = "refused";
  }

  const otherOn = isISODate(inp.otherOn) ? inp.otherOn : null;
  const otherFirst = !!otherOn && otherOn >= today && (!dueOn || otherOn <= dueOn) && !["partial", "refused"].includes(verdict);

  const cctvAge = inp.items.includes("cctv") && isISODate(inp.cctvOn) ? daysBetween(inp.cctvOn, today) : null;

  const contacts = [
    verdict === "late" || verdict === "extended-late" ? dueOn : null,
    isISODate(inp.respondedOn) && ["partial", "refused"].includes(verdict) ? inp.respondedOn : null,
    isISODate(inp.complainedOn) ? inp.complainedOn : null,
  ].filter((x): x is string => !!x);
  const lastContact = contacts.length ? contacts.sort().at(-1)! : null;
  const icoBy = lastContact ? addMonthsISO(lastContact, ICO_MONTHS) : null;
  const ackBy = isISODate(inp.complainedOn) ? addDaysISO(inp.complainedOn, ACK_DAYS) : null;

  const list = inp.who ? ITEMS[inp.who] : [];
  const asks = list.filter((i) => inp.items.includes(i.id)).map((i) => i.ask);

  return { verdict, startOn, dueOn, baseDueOn, paused, daysLeft, otherFirst, cctvAge, lastContact, icoBy, ackBy, asks };
}

function d(iso: string | null): string {
  return iso ? letterDate(iso) : "the date";
}

function daysWord(n: number): string {
  return `${n} day${n === 1 ? "" : "s"}`;
}

export function recordsHeadline(inp: RecordsInputs, read: RecordsRead): string {
  const org = orgWord(inp);
  switch (read.verdict) {
    case "send":
      return `Send it today, and ${org} has until ${d(read.dueOn)} to answer.`;
    case "waiting":
      return read.dueOn ? `${capital(org)} has until ${d(read.dueOn)}: ${daysWord(read.daysLeft ?? 0)} left.` : "Add the date they got it, and this becomes a deadline.";
    case "due-today":
      return `Today is the last day for ${org} to answer.`;
    case "late":
      return `${capital(org)} is ${daysWord(Math.abs(read.daysLeft ?? 0))} late. Complain to them first, then the ICO.`;
    case "id-wait":
      return "The month starts when they have your ID. Send it if the ask is reasonable.";
    case "id-running":
      return `They have your ID, so the month runs to ${d(read.dueOn)}.`;
    case "clarify-wait":
      return "The clock is paused until you reply. Answer the question, and keep the request whole.";
    case "clarify-running":
      return `Paused ${daysWord(read.paused)}, so the deadline moves to ${d(read.dueOn)}.`;
    case "extended":
      return `Extended to ${d(read.dueOn)}, if the reason holds.`;
    case "extended-late":
      return `The extension came too late to count. The deadline was ${d(read.dueOn)}.`;
    case "partial":
      return "An answer that leaves things out isn't a full answer. Ask for the rest.";
    case "refused":
      return refusalHeadline(inp.refusal);
  }
}

function refusalHeadline(r: Refusal): string {
  switch (r) {
    case "fee":
      return "A first copy is free. A fee is only allowed in narrow cases.";
    case "unfounded":
      return "“Manifestly unfounded” is a high bar, and it's theirs to show.";
    case "exempt":
      return "An exemption covers the parts it applies to, not the whole file.";
    case "reason":
      return "You don't need to give a reason, and a dispute isn't a reason to refuse.";
    case "form":
      return "You don't have to use their form. A letter or email counts.";
    default:
      return "Say what they said, and this says whether it holds.";
  }
}

function capital(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function recordsBody(inp: RecordsInputs, read: RecordsRead): string {
  const org = orgWord(inp);
  switch (read.verdict) {
    case "send":
      return `A subject access request is free, needs no reason and no special form, and ${org} has one calendar month from the day it gets the request to send you a copy of your personal data${inp.who === "police" ? " (the police answer under a parallel part of the law, with more room to withhold)" : ""}. Email reaches them the day you send it, so the clock starts today. Ask for everything, and name the things that matter most, so a narrow search can't miss them.`;
    case "waiting":
    case "due-today":
      return `The month runs from the day they got your request to the same date the next month, moved to the next working day if it lands on a weekend or bank holiday. They can extend by up to two more months only if the request is complex or you've sent several, and only if they tell you within the first month, with reasons.`;
    case "late":
      return `Missing the deadline is a breach in itself, whatever is in the file. Since 19 June 2026 every organisation has to have a process for data protection complaints and acknowledge one within ${ACK_DAYS} days, and the ICO expects you to use it first. If that doesn't work, complain to the ICO${read.icoBy ? ` by ${letterDate(read.icoBy)}` : ""}, within three months of your last real contact. A court can order them to comply and award compensation.`;
    case "id-wait":
      return `They can ask for proof of identity only if they have a reasonable doubt about who you are, and only for what's proportionate. ${["employer", "bank", "nhs", "council", "landlord", "dwp", "hmrc"].includes(inp.who) ? `${capital(org)} already knows you, so a request from the email or address on your file, with your reference, should usually be enough. ` : ""}Send what's reasonable promptly: the month doesn't start until they have it.`;
    case "id-running":
      return `Since the Data (Use and Access) Act 2025, the month starts when they have what they reasonably needed to confirm who you are. From ${d(read.startOn)}, that makes it ${d(read.dueOn)}.`;
    case "clarify-wait":
      return `Where an organisation holds a lot about you, it can ask you to say what you're after, and the clock stops while it waits. Reply quickly. Narrowing helps (dates, people, topics) but you can keep asking for everything: clarifying isn't the same as giving things up.`;
    case "clarify-running":
      return `The clock stopped on ${d(inp.askedOn)} and restarted on ${d(inp.repliedOn)}, so the ${daysWord(read.paused)} between are added to the original deadline of ${d(read.baseDueOn)}.`;
    case "extended":
      return `An extension of up to two more months is allowed only where the request is complex or you've sent several, and they must say why within the first month. A big file on its own isn't complex. If the reason looks thin, say so, but the new date is ${d(read.dueOn)}.`;
    case "extended-late":
      return `They had to tell you within the first month, with reasons. They told you on ${d(inp.extendedOn)}, after the deadline of ${d(read.dueOn)} had passed, so they're late, not extended.`;
    case "partial":
      return `You're entitled to a copy of the personal data itself, not a summary, plus what it's used for, who it's shared with, how long it's kept and where it came from. Redactions need a reason: other people's details, legal advice, or a named exemption, applied to the parts it covers. Write back with exactly what's missing.`;
    case "refused":
      return refusalBody(inp.refusal, org);
  }
}

function refusalBody(r: Refusal, org: string): string {
  switch (r) {
    case "fee":
      return `The first copy is free. A reasonable fee (for the cost of providing it) is allowed only if the request is manifestly unfounded or excessive, or for further copies. If ${org} has asked for a fee for a first request, the clock doesn't start until you pay a fee it's entitled to, so challenge it in writing rather than paying.`;
    case "unfounded":
      return `“Manifestly unfounded” means something like a request made only to harass or disrupt, with no real wish to see the data. Wanting the file for a dispute or a claim isn't that: motive doesn't matter. ${capital(org)} has to justify the refusal, tell you why, and tell you that you can complain to the ICO or go to court.`;
    case "exempt":
      return `Exemptions are narrow and apply item by item: legal advice, their plans for negotiating with you, confidential references, crime and tax, other people's data, and for health, social care and education records, information likely to cause serious harm. Ask which exemption applies to which part, and for everything else.`;
    case "reason":
      return `The right doesn't depend on why you want the data. The Court of Appeal and the ICO agree that using it in a dispute or a claim is fine. It runs alongside a tribunal or court case, not instead of their disclosure rules.`;
    case "form":
      return `A request can be made in writing, by email, even by phone or on social media, to anyone in the organisation. A form can help them, and you can use it if you like, but they can't refuse or delay a request because it didn't come on the form.`;
    default:
      return "Pick what they said above.";
  }
}

export type DateLine = { on: string; title: string; body: string };

export function datesOf(inp: RecordsInputs, read: RecordsRead, today: string): DateLine[] {
  const out: DateLine[] = [];
  const org = orgWord(inp);
  if (read.startOn && inp.stage !== "notsent") out.push({ on: read.startOn, title: inp.stage === "id" ? "They had your ID" : "They got your request", body: "The month starts here." });
  if (read.dueOn) out.push({ on: read.dueOn, title: `${capital(org)} has to answer by`, body: read.verdict === "extended" ? "With the extension." : "One calendar month, moved off weekends and bank holidays." });
  if (isISODate(inp.otherOn)) out.push({ on: inp.otherOn, title: inp.otherWhat.trim() || "Your other deadline", body: "The request doesn't stop this clock." });
  if (read.ackBy) out.push({ on: read.ackBy, title: "They should have acknowledged your complaint", body: `${ACK_DAYS} days from your complaint.` });
  if (read.icoBy) out.push({ on: read.icoBy, title: "Complain to the ICO by", body: "Three months from your last real contact with them." });
  if (read.cctvAge !== null && isISODate(inp.cctvOn)) {
    const gone = addDaysISO(inp.cctvOn, CCTV_DAYS);
    out.push({ on: gone, title: "CCTV may be overwritten around now", body: "Many systems keep footage for about a month." });
  }
  return out
    .filter((r) => r.on >= addDaysISO(today, -400))
    .sort((a, b) => (a.on < b.on ? -1 : a.on > b.on ? 1 : 0));
}

export function remindersOf(inp: RecordsInputs, read: RecordsRead, today: string): DateLine[] {
  return datesOf(inp, read, today).filter((r) => r.on >= today);
}

export function stepsOf(inp: RecordsInputs, read: RecordsRead, today: string): string[] {
  const s: string[] = [];
  const org = orgWord(inp);
  if (read.otherFirst && isISODate(inp.otherOn)) {
    s.push(
      `Don't wait for the file to meet your other deadline (${inp.otherWhat.trim() || "the one you entered"}, ${letterDate(inp.otherOn)}). Do that on time with what you have, and say you've asked for the records and will add to it when they arrive.`,
    );
  }
  if (read.cctvAge !== null) {
    s.push(
      read.cctvAge > CCTV_DAYS
        ? "The footage is more than a month old, so it may already be gone. Ask anyway, and ask them to confirm whether it still exists."
        : `Send it today and ask them to keep the footage: many systems overwrite after about ${CCTV_DAYS} days. Give the date, time, place and what you were wearing.`,
    );
  }
  switch (read.verdict) {
    case "send":
      s.push(`Email it to ${org}'s data protection officer or privacy address (look for "privacy notice" on their website). If you post it, use a tracked service and keep the receipt.`);
      if (inp.who === "dwp") s.push("The DWP also has a subject access form on GOV.UK. A letter or email works just as well; keep a copy either way.");
      if (inp.who === "nhs") s.push("Your GP record may already be in the NHS App. Ask anyway for anything it doesn't show: letters, older notes, coded entries.");
      if (inp.who === "school") s.push(`If it's a maintained school in England, also ask for the educational record under the Pupil Information Regulations: they have ${SCHOOL_DAYS} school days.`);
      if (inp.who === "police") s.push("Most forces have an online form for this. A letter or email also counts.");
      s.push("Put the deadline in your calendar. If nothing has come by then, the reminder letter is below.");
      break;
    case "waiting":
    case "due-today":
    case "id-running":
    case "clarify-running":
    case "extended":
      s.push(`Wait until ${d(read.dueOn)}. Meanwhile, keep a note of anything else that comes, and of your other deadlines.`);
      s.push("If it doesn't arrive, send the complaint below the next working day.");
      break;
    case "late":
    case "extended-late":
      s.push(`Send the complaint below to ${org}. It should be acknowledged within ${ACK_DAYS} days.`);
      s.push(`If there's still nothing, or the answer is poor, complain to the ICO${read.icoBy ? ` by ${letterDate(read.icoBy)}` : ""}. Include your request, proof it was received, and your complaint.`);
      s.push("For a file you need urgently, or if they keep ignoring you, a court can order them to comply (and award compensation). Get advice first: costs can follow.");
      break;
    case "id-wait":
      s.push("Send ID that's proportionate: often a copy of a bill or a reply from the email address they have. Note the date they get it: the month starts then.");
      break;
    case "clarify-wait":
      s.push("Reply with the clarification below: the dates, people or topics that matter most. Say you still want everything else.");
      break;
    case "partial":
      s.push(`Write to ${org} saying exactly what's missing, using the letter below.`);
      s.push(`If they don't put it right, complain to them, then to the ICO${read.icoBy ? ` by ${letterDate(read.icoBy)}` : ""}.`);
      break;
    case "refused":
      s.push("Reply in writing with the letter below, and ask them to reconsider within 14 days.");
      s.push(`If they don't, complain to them under their complaints process, then to the ICO${read.icoBy ? ` by ${letterDate(read.icoBy)}` : ""}.`);
      break;
  }
  if (read.dueOn && today > addDaysISO(read.dueOn, 60) && ["late", "extended-late"].includes(read.verdict) && !inp.complainedOn) {
    s.push("It's been more than two months since the deadline. Complain now: the ICO may treat a long gap as the end of the matter.");
  }
  return s;
}

export type Message = { id: string; title: string; note: string; text: string };

function refLine(inp: RecordsInputs): string {
  return inp.reference.trim() ? `Reference: ${inp.reference.trim()}\n` : "";
}

function period(inp: RecordsInputs): string {
  const f = isISODate(inp.fromOn) ? letterDate(inp.fromOn) : "";
  const t = isISODate(inp.toOn) ? letterDate(inp.toOn) : "";
  if (f && t) return ` from ${f} to ${t}`;
  if (f) return ` from ${f} to the present`;
  if (t) return ` up to ${t}`;
  return "";
}

export function requestLetter(inp: RecordsInputs, read: RecordsRead): string {
  const police = inp.who === "police";
  const law = police ? "section 45 of the Data Protection Act 2018" : "Article 15 of the UK GDPR";
  const everything = inp.everything !== "no";
  const lines: string[] = [];
  lines.push(`To the Data Protection Officer, ${letterOrg(inp)}`);
  lines.push("");
  lines.push(`Subject access request${inp.reference.trim() ? ` — ${inp.reference.trim()}` : ""}`);
  lines.push("");
  lines.push(`I am making a subject access request under ${law}.`);
  lines.push("");
  if (everything) {
    lines.push(`Please send me a copy of all the personal data you hold about me${period(inp)}.`);
    if (read.asks.length) {
      lines.push("");
      lines.push("So that nothing is missed, this includes:");
      read.asks.forEach((a, i) => lines.push(`${i + 1}. ${a}${i === read.asks.length - 1 ? "." : ";"}`));
    }
  } else {
    lines.push(`Please send me a copy of the following personal data${period(inp)}:`);
    (read.asks.length ? read.asks : ["[describe what you want]"]).forEach((a, i, arr) => lines.push(`${i + 1}. ${a}${i === arr.length - 1 ? "." : ";"}`));
  }
  if (inp.items.includes("cctv") || inp.items.includes("bodycam")) {
    lines.push("");
    lines.push(
      `The footage: ${isISODate(inp.cctvOn) ? letterDate(inp.cctvOn) : "[date and approximate time]"}, ${inp.cctvWhere.trim() || "[place]"}. I was wearing [description]. Please preserve this footage now, so that it isn't overwritten while you deal with my request.`,
    );
  }
  lines.push("");
  lines.push(
    "Please also tell me the purposes for which you use my data, who you have shared it with, how long you will keep it, where you got it if not from me, and whether you make any automated decisions about me.",
  );
  lines.push("");
  lines.push("I would like the copy electronically, by email or secure download, in a format I can open and search.");
  lines.push("");
  lines.push(
    `I understand you have one month from receiving this request to respond${read.verdict === "send" && read.dueOn ? `, which I calculate as ${letterDate(read.dueOn)}` : ""}. If you need anything from me to identify me or to locate the data, please tell me straight away. If you withhold anything, please tell me what and under which exemption.`,
  );
  lines.push("");
  lines.push("Yours faithfully,");
  lines.push(`${inp.yourName.trim() || "[your name]"}\n${refLine(inp)}[your address, or the email they have for you]`);
  return lines.join("\n");
}

export function messagesOf(inp: RecordsInputs, read: RecordsRead): Message[] {
  const out: Message[] = [];
  const org = orgWord(inp);
  const sent = read.startOn ? letterDate(read.startOn) : "[date]";

  if (read.verdict === "send") {
    out.push({
      id: "request",
      title: "The request",
      note: "Email it and keep the sent copy. Asking for everything and naming what matters most stops a narrow search missing it.",
      text: requestLetter(inp, read),
    });
  }

  if (["late", "extended-late", "waiting", "due-today", "id-running", "clarify-running", "extended"].includes(read.verdict)) {
    out.push({
      id: "complaint",
      title: read.verdict === "late" || read.verdict === "extended-late" ? "The complaint, to send now" : "The complaint, if the deadline passes",
      note: "This uses their data protection complaints process, which every organisation has had to have since 19 June 2026. Keep it short and dated.",
      text: [
        `To the Data Protection Officer, ${letterOrg(inp)}`,
        "",
        `Complaint: subject access request not answered${inp.reference.trim() ? ` — ${inp.reference.trim()}` : ""}`,
        "",
        `I made a subject access request, which you received on ${sent}. The deadline to respond was ${d(read.dueOn)}${read.verdict === "extended-late" ? `. Your letter extending the deadline arrived on ${d(inp.extendedOn)}, after the first month had ended, so it did not extend it` : ""}. I have not received the data.`,
        "",
        "I am making a complaint under section 164A of the Data Protection Act 2018. Please acknowledge it, and send the data in full within 14 days of this letter.",
        "",
        "If I don't receive it, I will complain to the Information Commissioner's Office and consider applying to court for an order under section 167 of the Data Protection Act 2018.",
        "",
        `${refLine(inp)}${inp.yourName.trim() || "[your name]"}`,
      ].join("\n"),
    });
  }

  if (read.verdict === "id-wait") {
    out.push({
      id: "id",
      title: "Sending your ID",
      note: "Send what's proportionate, and note the date they receive it: the month starts then.",
      text: [
        `To the Data Protection Officer, ${letterOrg(inp)}`,
        "",
        `Subject access request${inp.reference.trim() ? ` — ${inp.reference.trim()}` : ""}`,
        "",
        `Thank you for your letter of ${d(inp.askedOn)}. I enclose [a copy of a recent bill / my reference / a reply from the email address you hold for me] to confirm my identity.`,
        "",
        "Please confirm the date you receive this, and the date by which you will respond, which is one month from that date.",
        "",
        `${refLine(inp)}${inp.yourName.trim() || "[your name]"}`,
      ].join("\n"),
    });
  }

  if (read.verdict === "clarify-wait") {
    out.push({
      id: "clarify",
      title: "Your clarification",
      note: "Point them at what matters most. You don't have to give up the rest.",
      text: [
        `To the Data Protection Officer, ${letterOrg(inp)}`,
        "",
        `Subject access request${inp.reference.trim() ? ` — ${inp.reference.trim()}` : ""}`,
        "",
        `Thank you for your letter of ${d(inp.askedOn)} asking me to clarify my request.`,
        "",
        `The data I most need is:${read.asks.length ? "" : " [the dates, people, systems or topics]"}`,
        ...read.asks.map((a, i) => `${i + 1}. ${a}${period(inp)};`),
        "",
        "Please prioritise these, but my request is still for all the personal data you hold about me. This letter is to help your search, not to narrow the request.",
        "",
        "The time to respond restarts on the day you receive this letter.",
        "",
        `${refLine(inp)}${inp.yourName.trim() || "[your name]"}`,
      ].join("\n"),
    });
  }

  if (read.verdict === "extended") {
    out.push({
      id: "extension",
      title: "If the extension looks thin",
      note: "Only send this if their reason doesn't fit: a big file on its own isn't complex.",
      text: [
        `To the Data Protection Officer, ${letterOrg(inp)}`,
        "",
        `Subject access request${inp.reference.trim() ? ` — ${inp.reference.trim()}` : ""}`,
        "",
        `You've told me you are extending the time to respond to ${d(read.dueOn)}. An extension is only allowed where a request is complex, or where I have made a number of requests. Please explain which applies and why, and send whatever you have already gathered now.`,
        "",
        `${refLine(inp)}${inp.yourName.trim() || "[your name]"}`,
      ].join("\n"),
    });
  }

  if (read.verdict === "partial") {
    const gapLines: string[] = [];
    if (inp.gaps.includes("missing")) gapLines.push("Data I know exists is missing, including: [describe: an email on a date, a call, a report]. Please search for it and send it, or explain why it isn't included.");
    if (inp.gaps.includes("redacted")) gapLines.push("Large parts are redacted with no reason given. Please tell me which exemption applies to each redaction. Where it is to protect someone else, please redact only their details, not mine.");
    if (inp.gaps.includes("noinfo")) gapLines.push("You haven't told me the purposes of the processing, the recipients, how long the data will be kept, or its source. Please provide this.");
    if (inp.gaps.includes("summary")) gapLines.push("You've sent a summary rather than a copy of the data. I am entitled to a copy of the personal data itself.");
    if (inp.gaps.includes("format")) gapLines.push("Some of what you sent is in a form I can't read or open. Please send it in a commonly used electronic format.");
    if (!gapLines.length) gapLines.push("[Say what is missing or wrong.]");
    out.push({
      id: "gaps",
      title: "Asking for the rest",
      note: "Name each gap. A specific ask is much harder to brush off than “this isn't everything”.",
      text: [
        `To the Data Protection Officer, ${letterOrg(inp)}`,
        "",
        `Subject access request — incomplete response${inp.reference.trim() ? ` — ${inp.reference.trim()}` : ""}`,
        "",
        `Thank you for your response of ${d(inp.respondedOn)} to my request, which you received on ${sent}. It is not complete:`,
        "",
        ...gapLines.map((g, i) => `${i + 1}. ${g}`),
        "",
        "Please send the rest within 14 days. If you don't, please treat this as a complaint under section 164A of the Data Protection Act 2018, and I will take it to the Information Commissioner's Office.",
        "",
        `${refLine(inp)}${inp.yourName.trim() || "[your name]"}`,
      ].join("\n"),
    });
  }

  if (read.verdict === "refused") {
    const body: Record<Refusal, string> = {
      "": "[Say what they said.]",
      fee: "You've asked for a fee. A first copy of my personal data is free under Article 12(5) of the UK GDPR. A fee is only allowed where a request is manifestly unfounded or excessive, or for further copies. Neither applies. Please respond to my request without a fee.",
      unfounded:
        "You say my request is manifestly unfounded. It isn't: I genuinely want to see the data you hold about me, and my reasons for wanting it don't affect my right to it. Please withdraw the refusal and respond, or explain in detail why you say it is manifestly unfounded.",
      exempt:
        "You've withheld data under an exemption. Exemptions apply only to the specific information they cover. Please tell me which exemption applies to which data, and send everything else.",
      reason:
        "You've asked why I want the data, or refused because I am in a dispute with you. The right of access doesn't depend on my reasons, and a dispute or possible claim is not a ground for refusal. Please respond to my request.",
      form: "You've told me to use your form. A subject access request doesn't have to be made on any particular form. My request was valid when you received it, and the month runs from then.",
    };
    out.push({
      id: "refusal",
      title: "Replying to the refusal",
      note: "Quote what they said, then this. Ask for a reply within 14 days.",
      text: [
        `To the Data Protection Officer, ${letterOrg(inp)}`,
        "",
        `Subject access request${inp.reference.trim() ? ` — ${inp.reference.trim()}` : ""}`,
        "",
        `Thank you for your response of ${d(inp.respondedOn)}.`,
        "",
        body[inp.refusal],
        "",
        "Please reply within 14 days. If you don't, please treat this as a complaint under section 164A of the Data Protection Act 2018, and I will take it to the Information Commissioner's Office.",
        "",
        `${refLine(inp)}${inp.yourName.trim() || "[your name]"}`,
      ].join("\n"),
    });
  }

  if (["late", "extended-late", "partial", "refused"].includes(read.verdict) && (inp.complainedOn || read.verdict !== "partial")) {
    out.push({
      id: "ico",
      title: "For the ICO complaint form",
      note: `Use it if your complaint to ${org} gets nowhere. The ICO's online form asks for this; attach your request, the proof it arrived, and your complaint.`,
      text: [
        `Organisation: ${letterOrg(inp)}`,
        `Request received: ${sent}`,
        `Deadline: ${d(read.dueOn)}`,
        `What happened: ${read.verdict === "partial" ? `a response on ${d(inp.respondedOn)} that is incomplete (see my letter)` : read.verdict === "refused" ? `a refusal on ${d(inp.respondedOn)}` : "no response by the deadline"}`,
        `My complaint to them: ${isISODate(inp.complainedOn) ? letterDate(inp.complainedOn) : "[date]"}`,
        "What I want: the full copy of my personal data, and the information that goes with it.",
      ].join("\n"),
    });
  }

  return out;
}

export function keepList(inp: RecordsInputs): string[] {
  const l = ["A copy of the request, with the date and how you sent it", "Proof it arrived: the sent email, the tracking receipt, an automatic reply"];
  l.push("Every reply, with the date it arrived");
  if (inp.items.includes("cctv")) l.push("A note of the footage: date, time, place, what you were wearing");
  l.push("What they sent, as they sent it (don't annotate the originals)");
  return l;
}

export function recordsRule(inp: RecordsInputs, read: RecordsRead): string {
  const org = orgWord(inp);
  if (read.otherFirst) return `Ask ${org} for the file, but don't wait for it: the request doesn't stop any other clock. Meet my own deadline with what I have, and add the rest when it comes.`;
  return `Before arguing with ${org}, ask for the file they've already read. It's free, needs no reason, and the month starts the day they get it.`;
}

export function recordsSummary(inp: RecordsInputs, read: RecordsRead, today = todayISO()): string {
  const lines = [`Your records: ${recordsHeadline(inp, read)}`, "", recordsBody(inp, read), ""];
  const dates = datesOf(inp, read, today);
  if (dates.length) {
    lines.push("Dates:");
    dates.forEach((r) => lines.push(`- ${letterDate(r.on)}: ${r.title}`));
    lines.push("");
  }
  const steps = stepsOf(inp, read, today);
  if (steps.length) {
    lines.push("What to do:");
    steps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
    lines.push("");
  }
  for (const m of messagesOf(inp, read)) {
    lines.push(`— ${m.title} —`, m.text, "");
  }
  lines.push(`A reading of what you entered, not legal advice. ${SITE_URL}/records`);
  return lines.join("\n");
}

const WHOS: Who[] = ["", ...WHO_LABELS.map((w) => w.id)];
const STAGES: Stage[] = ["", "notsent", "waiting", "id", "clarify", "extended", "partial", "refused"];
const YESNO: YesNo[] = ["", "yes", "no"];
const GAP_IDS: Gap[] = GAPS.map((g) => g.id);
const REFUSALS: Refusal[] = ["", "fee", "unfounded", "exempt", "reason", "form"];

function oneOf<T extends string>(v: unknown, list: readonly T[]): T {
  return typeof v === "string" && (list as readonly string[]).includes(v) ? (v as T) : list[0];
}
function str(v: unknown): string {
  return typeof v === "string" ? v.slice(0, 200) : "";
}
function date(v: unknown): string {
  return typeof v === "string" && isISODate(v) ? v : "";
}

export function parseRecordsInputs(raw: unknown): RecordsInputs {
  if (!raw || typeof raw !== "object") return BLANK_RECORDS;
  const v = raw as Record<string, unknown>;
  const who = oneOf(v.who, WHOS);
  const valid = who ? ITEMS[who].map((i) => i.id) : [];
  const items = Array.isArray(v.items) ? v.items.filter((x): x is string => typeof x === "string" && valid.includes(x)) : [];
  const gaps = Array.isArray(v.gaps) ? v.gaps.filter((x): x is Gap => typeof x === "string" && (GAP_IDS as string[]).includes(x)) : [];
  return {
    who,
    stage: oneOf(v.stage, STAGES),
    everything: oneOf(v.everything, YESNO),
    items: Array.from(new Set(items)),
    yourName: str(v.yourName),
    orgName: str(v.orgName),
    reference: str(v.reference),
    fromOn: date(v.fromOn),
    toOn: date(v.toOn),
    cctvOn: date(v.cctvOn),
    cctvWhere: str(v.cctvWhere),
    receivedOn: date(v.receivedOn),
    askedOn: date(v.askedOn),
    repliedOn: date(v.repliedOn),
    extendedOn: date(v.extendedOn),
    respondedOn: date(v.respondedOn),
    gaps: Array.from(new Set(gaps)),
    refusal: oneOf(v.refusal, REFUSALS),
    complainedOn: date(v.complainedOn),
    otherOn: date(v.otherOn),
    otherWhat: str(v.otherWhat),
  };
}

/**
 * The worked example: Jordan was dismissed ten weeks ago after a disciplinary
 * and wants the investigation notes and the emails. The early conciliation
 * deadline (three months less a day from dismissal) falls before the records
 * would be due, which is the point of the example.
 */
export function recordsExample(today = todayISO()): RecordsInputs {
  const dismissed = addDaysISO(today, -70);
  return {
    ...BLANK_RECORDS,
    who: "employer",
    stage: "notsent",
    everything: "yes",
    items: ["emails", "meetings", "investigation"],
    yourName: "Jordan Reid",
    orgName: "Harlow Logistics Ltd",
    reference: "Employee number 40871",
    fromOn: addMonthsISO(dismissed, -4),
    toOn: dismissed,
    otherOn: addDaysISO(addMonthsISO(dismissed, 3), -1),
    otherWhat: "Contact Acas for early conciliation",
  };
}
