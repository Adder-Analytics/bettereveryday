/**
 * The read behind "Excluded From School: Which Meeting, Which Clock, and What
 * Do You Write?" (/exclusion).
 *
 * A child is sent home. Sometimes with a letter (a suspension, or a permanent
 * exclusion), often without one ("take him home to calm down", "keep her off
 * until Monday", "mornings only for now"), and sometimes with a quiet
 * suggestion that a move, or home education, would avoid a permanent exclusion
 * on the record. Families tend to treat each episode on its own: three days
 * here, two there, nothing to appeal. The law doesn't. It counts the days
 * **per term**, and the count decides who has to meet and when:
 *
 *   - 5 school days or fewer in a term: the governing board must consider any
 *     written representations, but can't reinstate. It can put its view on
 *     the record.
 *   - More than 5, up to 15: if the parent makes representations, the board
 *     must meet to consider reinstatement within 50 school days of the notice.
 *   - More than 15 in a term, a permanent exclusion, or a suspension that
 *     means missing a public exam or national curriculum test: the board must
 *     meet within 15 school days of the notice, whether or not anyone asks.
 *   - No more than 45 school days of suspension in a school year.
 *
 * And the meeting is the place a decision can be undone. After a permanent
 * exclusion is upheld, an independent review panel (IRP) can uphold it,
 * recommend that the board reconsiders, or quash it and direct reconsideration
 * (with a £4,000 readjustment to the school's budget if the board then doesn't
 * reinstate): it can't reinstate. Families prepare for "the appeal" and treat
 * the governors as a formality. It's the other way round.
 *
 * England only, for maintained schools, academies and PRUs: the School
 * Discipline (Pupil Exclusions and Reviews) (England) Regulations 2012 and the
 * DfE's statutory guidance "Suspension and permanent exclusion from maintained
 * schools, academies and pupil referral units in England, including pupil
 * movement" (September 2023, updated August 2024). gov.uk and
 * legislation.gov.uk were blocked from the sandbox; this rests on council and
 * SENDIASS summaries of the August 2024 guidance that agreed (Buckinghamshire,
 * Milton Keynes, Waltham Forest, Leeds, Somerset, East Sussex, Norfolk,
 * Croydon, Lancashire), plus long-settled law:
 *
 *   - Only the head teacher can suspend or permanently exclude, on
 *     disciplinary grounds, and must tell parents without delay: the reason,
 *     the length (or that it's permanent), the right to make representations
 *     to the governing board and how, and the days in the first five on which
 *     the parent must make sure the child isn't in a public place in school
 *     hours without good reason (a fine is possible).
 *   - From the sixth consecutive school day, suitable full-time education:
 *     arranged by the school for a suspension, by the council for a permanent
 *     exclusion.
 *   - Permanent exclusion: a serious breach or persistent breaches of the
 *     behaviour policy, *and* allowing the pupil to stay would seriously harm
 *     the education or welfare of the pupil or others. The civil standard:
 *     more likely than not.
 *   - IRP: request within 15 school days of being told the board's decision.
 *     Parents can ask for an SEN expert whether or not the school recognises
 *     SEN, in writing with the request. Panel of three, independent.
 *   - Informal or unofficial exclusion (sending home without the formal
 *     process) is unlawful even with the parent's agreement. Part-time
 *     timetables need the parent's agreement, should be time-limited with a
 *     plan to return, and aren't a sanction (DfE attendance guidance, now
 *     statutory). A managed move is voluntary. Off-rolling, including pushing
 *     a family towards home education, is unlawful gaming (Ofsted).
 *   - Disability discrimination in an exclusion: a claim to the First-tier
 *     Tribunal (SEND), within six months (Equality Act 2010, sch. 17).
 *   - Looked-after and previously looked-after children: the head should
 *     involve the virtual school head, and the guidance asks heads to avoid
 *     permanently excluding a looked-after child or one with an EHC plan as
 *     far as possible.
 *   - **From memory, verify:** the IRP must meet within 15 school days of the
 *     request; governors' papers to parents in advance (the guidance says at
 *     least five school days); a maintained school answers an educational
 *     record request within 15 school days.
 *   - Statistics: 9,900 permanent exclusions and about 0.95 million
 *     suspensions in 2024/25 (DfE, Suspensions and permanent exclusions in
 *     England); autumn 2025/26 showed 3,300 and 312,000, both down. Pupils with
 *     SEN support were about five times as likely to be permanently excluded
 *     as pupils with no identified SEN in 2023/24 (0.41% against 0.08%), and
 *     pupils on free school meals about five to six times as likely as others.
 *     810 IRPs in 2023/24; about 39% didn't simply uphold the governors
 *     (Judicium summary of DfE exclusion reviews; **verify** against the
 *     release).
 *
 * School days are counted Monday to Friday, skipping bank holidays in England
 * and any holiday dates the family enters. Schools' term dates vary, so every
 * date is "about" unless the holidays are entered.
 *
 * Wales, Scotland and Northern Ireland get a pointer, from memory: **verify**.
 *
 * Not legal advice. Pure data and functions, no React.
 */

import { addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";

export { isISODate, letterDate, todayISO };

export type Region = "" | "eng" | "wales" | "scot" | "ni";
export type Kind = "" | "sent" | "parttime" | "pressure" | "suspension" | "permanent" | "upheld";
export type Need = "support" | "ehcp" | "waiting" | "disability";
export type Dispute = "didnt" | "harsh" | "linked" | "provoked" | "unheard" | "unequal" | "process";
export type YN = "" | "yes" | "no";

export type ExclusionInputs = {
  region: Region;
  kind: Kind;
  /** The date you were told (the letter, or the call if there's no letter). */
  noticeOn: string;
  /** The first day the child is out. */
  startOn: string;
  /** School days in this suspension, or days sent home or kept home. */
  days: string;
  /** School days of suspension (or sent home) earlier this term. */
  earlierTerm: string;
  /** School days of suspension earlier this school year, including this term. */
  earlierYear: string;
  /** Would they miss a public exam or a national curriculum test? */
  exam: YN;
  needs: Need[];
  disputes: Dispute[];
  lookedAfter: YN;
  /** For "upheld": the date of the governors' decision letter. */
  decisionOn: string;
  /** Up to two holiday periods, for counting school days. */
  hol1From: string;
  hol1To: string;
  hol2From: string;
  hol2To: string;
  child: string;
  school: string;
};

export const BLANK_EXCLUSION: ExclusionInputs = {
  region: "",
  kind: "",
  noticeOn: "",
  startOn: "",
  days: "",
  earlierTerm: "",
  earlierYear: "",
  exam: "",
  needs: [],
  disputes: [],
  lookedAfter: "",
  decisionOn: "",
  hol1From: "",
  hol1To: "",
  hol2From: "",
  hol2To: "",
  child: "",
  school: "",
};

/** Thresholds, in school days. */
export const WRITTEN_MAX = 5;
export const MANDATORY_OVER = 15;
export const YEAR_CAP = 45;
/** The board must meet within these school days of the notice. */
export const MEET_MUST = 15;
export const MEET_ASKED = 50;
/** School days to ask for an independent review. */
export const IRP_DAYS = 15;
/** Months to bring a disability discrimination claim. */
export const DISCRIM_MONTHS = 6;

/** Bank holidays in England, 2026 to 2028. */
const BANK_HOLIDAYS = new Set([
  "2026-01-01", "2026-04-03", "2026-04-06", "2026-05-04", "2026-05-25", "2026-08-31", "2026-12-25", "2026-12-28",
  "2027-01-01", "2027-03-26", "2027-03-29", "2027-05-03", "2027-05-31", "2027-08-30", "2027-12-27", "2027-12-28",
  "2028-01-03", "2028-04-14", "2028-04-17", "2028-05-01", "2028-05-29", "2028-08-28", "2028-12-25", "2028-12-26",
]);

export type Holiday = { from: string; to: string };

export function isSchoolDay(iso: string, hols: Holiday[]): boolean {
  const d = new Date(`${iso}T00:00:00`);
  if (!Number.isFinite(d.getTime())) return false;
  const wd = d.getDay();
  if (wd === 0 || wd === 6) return false;
  if (BANK_HOLIDAYS.has(iso)) return false;
  return !hols.some((h) => iso >= h.from && iso <= h.to);
}

/** The nth school day after `iso` (not counting `iso` itself). */
export function addSchoolDays(iso: string, n: number, hols: Holiday[]): string {
  let d = iso;
  let left = n;
  for (let guard = 0; left > 0 && guard < 800; guard++) {
    d = addDaysISO(d, 1);
    if (isSchoolDay(d, hols)) left--;
  }
  return d;
}

/** The nth school day of a run that starts on `iso` (day 1 is `iso`, or the next school day). */
export function nthSchoolDay(iso: string, n: number, hols: Holiday[]): string {
  const first = isSchoolDay(iso, hols) ? iso : addSchoolDays(iso, 1, hols);
  return n <= 1 ? first : addSchoolDays(first, n - 1, hols);
}

/** School days from `from` (exclusive) up to and including `to`; negative if `to` is earlier. */
export function schoolDaysBetween(from: string, to: string, hols: Holiday[]): number {
  if (from === to) return 0;
  const sign = to > from ? 1 : -1;
  const [a, b] = sign > 0 ? [from, to] : [to, from];
  let d = a;
  let n = 0;
  for (let guard = 0; d < b && guard < 1500; guard++) {
    d = addDaysISO(d, 1);
    if (isSchoolDay(d, hols)) n++;
  }
  return sign * n;
}

export const NEED_LABEL: Record<Need, string> = {
  support: "Special educational needs, with SEN support at school",
  ehcp: "An EHC plan",
  waiting: "We think they have SEN, or they're waiting for an assessment or diagnosis",
  disability: "A disability or long-term condition (including autism, ADHD, mental health)",
};

export const DISPUTE_LABEL: Record<Dispute, string> = {
  didnt: "They didn't do it, or not the way the school says",
  harsh: "It's too harsh for what happened",
  linked: "The behaviour comes from their SEN or disability",
  provoked: "Something was going on: bullying, grief, trouble at home, being provoked",
  unheard: "Nobody asked for their side before deciding",
  unequal: "Others in the same incident were treated differently",
  process: "The letter is missing things, or there was no letter",
};

/** For the "worth knowing" list. */
const DISPUTE_CHECK: Record<Dispute, string> = {
  didnt:
    "The head decides on the balance of probabilities: more likely than not. Ask for every statement and any CCTV or footage the decision relied on, and give your child's own account in writing, dated, in their words.",
  harsh:
    "A permanent exclusion needs two things: a serious breach or persistent breaches of the behaviour policy, and that letting the pupil stay would seriously harm others' education or welfare. Ask what else was tried, and whether the behaviour policy itself provides for exclusion for this.",
  linked:
    "Under the Equality Act a school mustn't treat a disabled pupil unfavourably because of something arising from their disability unless it can justify it, and must make reasonable adjustments. Ask what adjustments were in place, and whether the SEN support or the EHC plan was actually being delivered.",
  provoked:
    "The guidance asks the head to consider contributing factors before deciding: bullying, bereavement, mental health, a home situation, or being a victim. If they weren't known to the school, say so now: the governors must weigh them.",
  unheard:
    "The guidance expects the head to let the pupil give their version, where practical, before deciding. If that didn't happen, say so: it goes to whether the decision was fair.",
  unequal:
    "Consistency matters to fairness. If others in the same incident were treated differently, ask why in writing. If you think race, sex or disability played a part, that's discrimination, which the governors must consider and which can be challenged separately.",
  process:
    "The notice must give the reason, the length (or that it's permanent), your right to make representations to the governing board and how, and the days you must keep your child out of public places. A missing letter or a vague reason is something the governors must hear about.",
};

/** For the letter to the governors. */
const DISPUTE_LETTER: Record<Dispute, string> = {
  didnt: "The facts. [Child]'s account is: [...]. The school's account differs on: [...]. The head must be satisfied on the balance of probabilities, and I ask the board to look at the evidence itself, including [statements / CCTV] that I have asked for.",
  harsh: "Proportionality. Even on the school's account, exclusion was not a proportionate response because: [...]. What was tried before: [...]. What would have been a reasonable alternative: [...].",
  linked: "SEN and disability. [Child] has [...]. The behaviour arose from this because: [...]. I ask the board to consider whether reasonable adjustments were made (Equality Act 2010) and whether the support in place was being delivered: [...].",
  provoked: "Contributing factors. At the time [Child] was [being bullied by... / grieving... / dealing with...]. The school [knew / did not know] this. The guidance asks for these factors to be considered before deciding to exclude.",
  unheard: "Fairness. [Child] was not asked for their side before the decision was made [or: was asked only...]. Their account is attached.",
  unequal: "Consistency. Other pupils involved in the same incident [were not excluded / were excluded for fewer days]. I ask the board to consider why.",
  process: "Procedure. The notice [was not given in writing / did not state the reason / did not explain how to make representations / ...]. I ask the board to take this into account.",
};

export type Tier = "none" | "written" | "ask" | "must";

export type ClockStatus = "now" | "due" | "overdue" | "later" | "info";
export type ClockStep = { id: string; label: string; on: string; status: ClockStatus; what: string };

export type ExclusionRead = {
  region: Region;
  kind: Exclude<Kind, "">;
  hols: Holiday[];
  noticeOn: string;
  startOn: string;
  days: number;
  earlierTerm: number;
  earlierYear: number;
  /** This term's total, counting this one. */
  termTotal: number;
  yearTotal: number;
  exam: boolean;
  needs: Need[];
  disputes: Dispute[];
  lookedAfter: boolean;
  sen: boolean;
  tier: Tier;
  /** Why the meeting is what it is, in a phrase. */
  tierWhy: string;
  /** Last day for the board to meet (15 or 50 school days from the notice). */
  meetBy: string;
  /** Day 6: education must start (school for a suspension, council for permanent). */
  day6: string;
  day6Who: "" | "school" | "council";
  /** The days the child must be kept out of public places in school hours. */
  homeDays: string[];
  /** The last day of a suspension (the child returns the next school day). */
  lastDay: string;
  backOn: string;
  decisionOn: string;
  irpBy: string;
  irpDaysLeft: number | null;
  discrimBy: string;
  overCap: boolean;
  child: string;
  school: string;
  clock: ClockStep[];
};

function num(s: string, max = 200): number {
  const n = Math.floor(Number(String(s).replace(/[^\d.]/g, "")));
  return Number.isFinite(n) && n > 0 ? Math.min(n, max) : 0;
}

export function holidaysOf(inp: ExclusionInputs): Holiday[] {
  const out: Holiday[] = [];
  const add = (a: string, b: string) => {
    if (!isISODate(a)) return;
    const to = isISODate(b) && b >= a ? b : a;
    out.push({ from: a, to });
  };
  add(inp.hol1From, inp.hol1To);
  add(inp.hol2From, inp.hol2To);
  return out;
}

export function exclusionReady(inp: ExclusionInputs): boolean {
  if (!inp.region || !inp.kind) return false;
  if (inp.region !== "eng") return true;
  if (inp.kind === "suspension") return num(inp.days) > 0;
  return true;
}

export function tierOf(kind: Kind, termTotal: number, exam: boolean): { tier: Tier; why: string } {
  if (kind === "permanent") return { tier: "must", why: "a permanent exclusion" };
  if (kind !== "suspension") return { tier: "none", why: "" };
  if (termTotal > MANDATORY_OVER) return { tier: "must", why: `more than ${MANDATORY_OVER} school days of suspension this term (${termTotal})` };
  if (exam) return { tier: "must", why: "a suspension that means missing a public exam or national test" };
  if (termTotal > WRITTEN_MAX) return { tier: "ask", why: `more than ${WRITTEN_MAX} school days this term (${termTotal}), up to ${MANDATORY_OVER}` };
  return { tier: "written", why: `${WRITTEN_MAX} school days or fewer this term (${termTotal})` };
}

export function readExclusion(inp: ExclusionInputs, today = todayISO()): ExclusionRead | null {
  if (!exclusionReady(inp)) return null;
  const kind = inp.kind as Exclude<Kind, "">;
  const hols = holidaysOf(inp);
  const uniq = <T,>(a: T[]) => a.filter((x, i) => a.indexOf(x) === i);
  const days = kind === "permanent" || kind === "upheld" ? 0 : num(inp.days, 90);
  const earlierTerm = num(inp.earlierTerm, 90);
  const earlierYear = Math.max(num(inp.earlierYear, 190), earlierTerm);
  const termTotal = earlierTerm + days;
  const yearTotal = earlierYear + days;
  const exam = inp.exam === "yes";
  const { tier, why } = tierOf(kind, termTotal, exam);
  const noticeOn = isISODate(inp.noticeOn) ? inp.noticeOn : "";
  const startOn = isISODate(inp.startOn) ? inp.startOn : noticeOn ? addSchoolDays(noticeOn, 1, hols) : "";
  const meetBy = noticeOn && (tier === "must" || tier === "ask") ? addSchoolDays(noticeOn, tier === "must" ? MEET_MUST : MEET_ASKED, hols) : "";

  let day6 = "";
  let day6Who: ExclusionRead["day6Who"] = "";
  if (startOn && kind === "suspension" && days > WRITTEN_MAX) {
    day6 = nthSchoolDay(startOn, 6, hols);
    day6Who = "school";
  } else if (startOn && kind === "permanent") {
    day6 = nthSchoolDay(startOn, 6, hols);
    day6Who = "council";
  }
  const homeDays: string[] = [];
  if (startOn && (kind === "suspension" || kind === "permanent")) {
    const n = kind === "permanent" ? 5 : Math.min(days, 5);
    for (let i = 1; i <= n; i++) homeDays.push(nthSchoolDay(startOn, i, hols));
  }
  const lastDay = startOn && kind === "suspension" && days ? nthSchoolDay(startOn, days, hols) : "";
  const backOn = lastDay ? addSchoolDays(lastDay, 1, hols) : "";
  const decisionOn = kind === "upheld" && isISODate(inp.decisionOn) ? inp.decisionOn : "";
  const irpBy = decisionOn ? addSchoolDays(decisionOn, IRP_DAYS, hols) : "";
  const needs = uniq(inp.needs);
  const sen = needs.length > 0;
  const discrimFrom = startOn || noticeOn;
  const discrimBy =
    discrimFrom && (needs.includes("disability") || needs.includes("ehcp") || inp.disputes.includes("linked")) && kind !== "parttime" && kind !== "pressure"
      ? addDaysISO(addMonthsISO(discrimFrom, DISCRIM_MONTHS), -1)
      : "";

  const r: ExclusionRead = {
    region: inp.region,
    kind,
    hols,
    noticeOn,
    startOn,
    days,
    earlierTerm,
    earlierYear,
    termTotal,
    yearTotal,
    exam,
    needs,
    disputes: uniq(inp.disputes),
    lookedAfter: inp.lookedAfter === "yes",
    sen,
    tier,
    tierWhy: why,
    meetBy,
    day6,
    day6Who,
    homeDays,
    lastDay,
    backOn,
    decisionOn,
    irpBy,
    irpDaysLeft: irpBy ? schoolDaysBetween(today, irpBy, hols) : null,
    discrimBy,
    overCap: kind === "suspension" && yearTotal > YEAR_CAP,
    child: inp.child.trim(),
    school: inp.school.trim(),
    clock: [],
  };
  r.clock = clockOf(r, today);
  return r;
}

function status(on: string, today: string): ClockStatus {
  if (!on) return "later";
  if (on === today) return "now";
  return on < today ? "overdue" : "due";
}

function clockOf(r: ExclusionRead, today: string): ClockStep[] {
  if (r.region !== "eng") return [];
  const c: ClockStep[] = [];
  const child = r.child || "your child";
  if (r.kind === "suspension" || r.kind === "permanent") {
    if (r.noticeOn)
      c.push({
        id: "notice",
        label: "You were told",
        on: r.noticeOn,
        status: "info",
        what: "The school days below count from here. Ask for the notice in writing if you only had a call.",
      });
    if (r.homeDays.length)
      c.push({
        id: "home",
        label: `Days 1 to ${r.homeDays.length}: keep ${child} out of public places in school hours`,
        on: r.homeDays[0],
        status: r.homeDays[r.homeDays.length - 1] < today ? "info" : status(r.homeDays[0], today),
        what: `The school should send work. On these days (${r.homeDays.map((d) => shortDate(d)).join(", ")}) the parent must make sure ${child} isn't in a public place during school hours without good reason.`,
      });
    if (r.day6)
      c.push({
        id: "day6",
        label: r.day6Who === "school" ? "Day 6: the school must provide full-time education" : "Day 6: the council must provide full-time education",
        on: r.day6,
        status: status(r.day6, today),
        what:
          r.day6Who === "school"
            ? "For a suspension of more than five school days, the school arranges suitable full-time education elsewhere from the sixth day: not a pack of worksheets."
            : "After a permanent exclusion, the council (for an academy, the council where the child lives) must arrange suitable full-time education from the sixth school day.",
      });
    if (r.meetBy)
      c.push({
        id: "meet",
        label: r.tier === "must" ? "The governors must meet by" : "If you ask, the governors must meet by",
        on: r.meetBy,
        status: status(r.meetBy, today),
        what:
          r.tier === "must"
            ? `${r.tierWhy[0].toUpperCase() + r.tierWhy.slice(1)}: the board must consider reinstatement within ${MEET_MUST} school days of the notice, whether or not you ask. You can attend, bring someone, and speak.`
            : `${r.tierWhy[0].toUpperCase() + r.tierWhy.slice(1)}: if you make representations, the board must meet to consider reinstatement within ${MEET_ASKED} school days of the notice. Ask now; it can meet sooner.`,
      });
    if (r.backOn)
      c.push({
        id: "back",
        label: "Back at school",
        on: r.backOn,
        status: r.backOn < today ? "info" : "due",
        what: "Ask for a reintegration meeting on or before the first day back: what happens next time, and what support changes.",
      });
  }
  if (r.kind === "upheld") {
    if (r.decisionOn)
      c.push({ id: "dec", label: "The governors' decision letter", on: r.decisionOn, status: "info", what: "The 15 school days for a review count from when you were told." });
    c.push({
      id: "irp",
      label: "Last day to ask for an independent review",
      on: r.irpBy,
      status: r.irpBy ? status(r.irpBy, today) : "later",
      what: "In writing, to the council (maintained school) or the academy trust, as the governors' letter says. Ask for an SEN expert in the same letter if you want one.",
    });
  }
  if (r.discrimBy)
    c.push({
      id: "discrim",
      label: "Last day for a disability discrimination claim",
      on: r.discrimBy,
      status: status(r.discrimBy, today),
      what: "To the First-tier Tribunal (SEND), within six months of the exclusion. It can order reinstatement in a way an independent review panel can't.",
    });
  return c;
}

function shortDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  if (!Number.isFinite(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}

export function clockWord(s: ClockStatus): string {
  return { now: "today", due: "due", overdue: "passed", later: "add the date", info: "" }[s];
}

const childRef = (r: ExclusionRead) => r.child || "your child";
const schoolRef = (r: ExclusionRead) => r.school || "the school";

export function exclusionHeadline(r: ExclusionRead): string {
  if (r.region === "wales") return "In Wales: ask for the exclusion in writing, and use the discipline committee";
  if (r.region === "scot") return "In Scotland: ask for the decision in writing, and appeal to the council's committee";
  if (r.region === "ni") return "In Northern Ireland: ask for the suspension or expulsion in writing";
  switch (r.kind) {
    case "sent":
      return "Sent home without a letter is an exclusion nobody recorded: ask for it in writing";
    case "parttime":
      return "A part-time timetable needs your agreement, an end date and a plan back";
    case "pressure":
      return "A move or home education is your choice, not the school's: you can say no";
    case "suspension":
      if (r.overCap) return `That's over the 45-day limit for a school year: no suspension can take it past 45`;
      if (r.tier === "must") return r.meetBy ? `The governors must meet by ${letterDate(r.meetBy)}, whether or not you ask` : "The governors must meet within 15 school days, whether or not you ask";
      if (r.tier === "ask") return `It's ${r.termTotal} days this term: you can make the governors meet`;
      return "Five days or fewer this term: write to the governors, so it's on the record";
    case "permanent":
      return r.meetBy ? `The governors are the room that can reinstate: they must meet by ${letterDate(r.meetBy)}` : "The governors are the room that can reinstate: they must meet within 15 school days";
    case "upheld":
      if (r.irpDaysLeft !== null && r.irpDaysLeft < 0) return "The 15 school days have passed: ask for a review now and explain why it's late";
      return r.irpBy ? `Ask for an independent review by ${letterDate(r.irpBy)}` : "Ask for an independent review within 15 school days";
  }
}

export function exclusionBody(r: ExclusionRead): string {
  if (r.region === "wales")
    return "Wales has its own guidance (Exclusion from schools and pupil referral units, Welsh Government). A head can exclude for a fixed period (up to 45 school days in a year) or permanently, and must tell you in writing. The governing body's discipline committee must meet for a permanent exclusion or more than 15 school days in a term, and you can make representations for shorter ones. A permanent exclusion upheld by the committee can be appealed to an independent appeal panel run by the council, which, unlike England's review panels, can reinstate. SNAP Cymru gives free advice. This tool's dates are England's, so they're not shown.";
  if (r.region === "scot")
    return "In Scotland, exclusion is decided by the council (usually delegated to the head teacher) under the Schools General (Scotland) Regulations 1975 and the Included, Engaged and Involved Part 2 guidance. You must be told in writing, with the reasons, and the child should be back as soon as possible. You can appeal to the council's education appeal committee, and then to the sheriff. Enquire and the Govan Law Centre's Education Law Unit give free advice. This tool's dates are England's, so they're not shown.";
  if (r.region === "ni")
    return "In Northern Ireland a school can suspend (up to 45 school days a year) or, after a process involving the Education Authority, expel. Each must come in writing with reasons, and an expulsion can be appealed to an expulsion appeal tribunal. The Children's Law Centre and SENAC give free advice. This tool's dates are England's, so they're not shown.";
  const c = childRef(r);
  const sch = schoolRef(r);
  switch (r.kind) {
    case "sent":
      return `Sending a child home "to calm down", "for the rest of the day" or "until we can meet" without the formal process is an unofficial exclusion, and it's unlawful even if you agreed at the time. Only the head can exclude, and only formally: a written notice with the reason, the length and your right to make representations to the governors. Without the paper, ${c} has none of the protections: no record, no meeting, no work, no education from day 6. ${r.days ? `If these ${r.days} day${r.days === 1 ? "" : "s"} had been recorded, this term's total would be ${r.termTotal}${r.termTotal > MANDATORY_OVER ? `, over 15: a meeting the governors would have to hold` : r.termTotal > WRITTEN_MAX ? ", over 5: enough to make the governors meet" : ""}. ` : ""}Ask ${sch} in writing what it was.`;
    case "parttime":
      return `A reduced timetable can help a child back after illness or a crisis, but only as a short, agreed plan. The DfE's attendance guidance says it needs the parent's agreement, a time limit and a plan to get back to full time, with regular reviews; it mustn't be used to manage behaviour, which would make it an exclusion by another name. You can withdraw agreement in writing at any time. ${c[0].toUpperCase() + c.slice(1)} would then be expected in full time, and if ${sch} won't have them, it has to use the formal process. If the reason is health, the council must arrange suitable full-time education (s.19 Education Act 1996).`;
    case "pressure":
      return `A managed move to another school is meant to be voluntary: agreed by you, with a trial period and a way back. Home education is your decision alone; a school that steers families towards it, or towards leaving, to avoid an exclusion or protect its results is off-rolling, which Ofsted treats as gaming. Nothing changes until you agree in writing: ${c} stays on roll and is expected in school. If ${sch} wants ${c} to leave, the lawful route is a permanent exclusion, with a governors' meeting and a review, and education from day 6. Don't sign anything to deregister.`;
    case "suspension": {
      const total = r.earlierTerm
        ? `This one is ${r.days} day${r.days === 1 ? "" : "s"}, and with the ${r.earlierTerm} earlier this term that's ${r.termTotal}. The thresholds count the term, not the incident.`
        : `This one is ${r.days} day${r.days === 1 ? "" : "s"}. The thresholds count every suspension this term together, not each on its own.`;
      const cap = r.overCap ? ` It also takes ${c} to ${r.yearTotal} days this school year, over the 45-day limit, which the governors must hear about.` : "";
      if (r.tier === "must")
        return `${total} Because it's ${r.tierWhy}, the governing board must meet to consider reinstating ${c} within 15 school days of the notice, whether or not you ask. That meeting is the place the decision can be undone. Send your representations in writing first, ask for every document it will see, and go.${cap}`;
      if (r.tier === "ask")
        return `${total} Over 5 in a term, you can make the governing board meet to consider reinstatement: say in writing that you want it to, and it must meet within 50 school days. Even if the suspension is over by then, it can put its findings on ${c}'s record. ${r.days > WRITTEN_MAX ? "And because this one is over five days, the school must arrange full-time education from day 6." : ""}${cap}`.trim();
      return `${total} At 5 days or fewer in a term the governors must consider anything you send in writing, but they can't reinstate, and they don't have to meet. Write anyway: if their view goes on ${c}'s record, it's there for any later decision, and every day counts towards the next threshold. More than 5 in the term and you can make them meet; more than 15 and they must.`;
    }
    case "permanent":
      return `The governing board must meet within 15 school days of the notice to decide whether to reinstate ${c}. It's the only body that can: if it upholds the exclusion, an independent review panel can only uphold it, ask the board to think again, or quash it and send it back, and it can't put ${c} back in school. So this meeting is the appeal that matters. The head must show, more likely than not, that ${c} did it, that it was a serious breach or persistent breaches of the behaviour policy, and that keeping ${c} would seriously harm others' education or welfare. Meanwhile the council must arrange full-time education from day 6.`;
    case "upheld":
      return `You can ask for an independent review panel within 15 school days of being told the governors' decision. Three people, independent of the school. It can't reinstate ${c}, but it can quash the decision and direct the governors to look again (with £4,000 off the school's budget if they still don't reinstate), or recommend they reconsider. It looks at whether the decision was lawful, reasonable and procedurally fair, so name what went wrong. You can ask for an SEN expert whether or not the school accepts ${c} has SEN. If disability is part of it, a discrimination claim to the SEND Tribunal can order reinstatement.`;
  }
}

export type Tile = { label: string; value: string; note: string };

export function tilesOf(r: ExclusionRead, today: string): Tile[] {
  if (r.region !== "eng") return [];
  const t: Tile[] = [];
  const left = (on: string) => {
    const n = schoolDaysBetween(today, on, r.hols);
    return n < 0 ? "Passed" : n === 0 ? "Today" : `${n} school day${n === 1 ? "" : "s"}`;
  };
  if (r.kind === "suspension" || r.kind === "sent") {
    t.push({ label: "This term", value: `${r.termTotal} day${r.termTotal === 1 ? "" : "s"}`, note: r.kind === "sent" ? "If the days sent home were recorded." : "The thresholds are 5 and 15." });
    if (r.kind === "suspension")
      t.push({
        label: "The governors",
        value: r.tier === "must" ? "Must meet" : r.tier === "ask" ? "Meet if you ask" : "In writing",
        note: r.meetBy ? `By ${letterDate(r.meetBy)}.` : r.tier === "written" ? "They can't reinstate, but can note it." : "Add the date you were told.",
      });
    if (r.kind === "suspension") t.push({ label: "This school year", value: `${r.yearTotal} of 45`, note: "No more than 45 days of suspension in a school year." });
    return t;
  }
  if (r.kind === "permanent") {
    if (r.meetBy) t.push({ label: "Governors meet", value: left(r.meetBy), note: `By ${letterDate(r.meetBy)}.` });
    if (r.day6) t.push({ label: "Education from", value: shortDate(r.day6), note: "Day 6, arranged by the council." });
    t.push({ label: "Who can reinstate", value: "Governors", note: "A review panel can't, only send it back." });
    return t;
  }
  if (r.kind === "upheld") {
    if (r.irpBy) t.push({ label: "To ask for a review", value: left(r.irpBy), note: `By ${letterDate(r.irpBy)}.` });
    t.push({ label: "SEN expert", value: "Free", note: "Ask in the same letter, whatever the school says about SEN." });
    t.push({ label: "Not simply upheld", value: "About 2 in 5", note: "Of review panel decisions in 2023/24." });
  }
  return t;
}

/** The term ladder: where this term's total sits. */
export type Rung = { id: Tier | "cap"; label: string; rule: string; here: boolean };

export function ladderOf(r: ExclusionRead): Rung[] {
  if (r.region !== "eng" || (r.kind !== "suspension" && r.kind !== "sent")) return [];
  const tot = r.termTotal;
  return [
    { id: "written", label: "1 to 5 days in a term", rule: "Governors must consider what you write. They can't reinstate, but can record their view.", here: tot > 0 && tot <= WRITTEN_MAX && !(r.kind === "suspension" && r.exam) },
    { id: "ask", label: "6 to 15 days", rule: "If you ask, governors must meet within 50 school days to consider reinstatement.", here: tot > WRITTEN_MAX && tot <= MANDATORY_OVER && !(r.kind === "suspension" && r.exam) },
    { id: "must", label: "More than 15, or missing an exam", rule: "Governors must meet within 15 school days, whether or not you ask.", here: tot > MANDATORY_OVER || (r.kind === "suspension" && r.exam) },
    { id: "cap", label: "45 in a school year", rule: "The most a pupil can be suspended for in a school year.", here: r.kind === "suspension" && r.overCap },
  ];
}

export type Step = { title: string; body: string };

export function stepsOf(r: ExclusionRead): Step[] {
  if (r.region !== "eng")
    return [
      { title: "Ask for it in writing", body: "Whatever was said on the phone or at the gate: the decision, the reasons and the length, on paper." },
      { title: "Ask how to challenge it", body: "Who reviews it, by when, and whether you can attend and bring someone." },
      { title: "Get free advice early", body: r.region === "wales" ? "SNAP Cymru." : r.region === "scot" ? "Enquire, or the Govan Law Centre's Education Law Unit." : "The Children's Law Centre, or SENAC if your child has SEN." },
    ];
  const s: Step[] = [];
  const c = childRef(r);
  switch (r.kind) {
    case "sent":
      s.push({ title: "Write to the head today", body: "The email below asks whether it was an exclusion. If yes, it must be formal and recorded; if not, the absence is the school's and your child is expected back." });
      s.push({ title: "Keep a log", body: "Each time: the date, who called, what was said, when you collected them, what was missed. Copy calls into an email afterwards." });
      s.push({ title: "Don't agree to it again on the phone", body: "Say: \"If you're excluding, please send me the notice. Otherwise I'll expect them to stay in school.\"" });
      break;
    case "parttime":
      s.push({ title: "Ask for the plan in writing", body: "Hours, the reason, the start and end date, the review dates, and the steps back to full time." });
      s.push({ title: "Decide whether you agree", body: "If it isn't helping, or was never really agreed, withdraw agreement in writing. The letter below does either." });
      break;
    case "pressure":
      s.push({ title: "Don't sign anything yet", body: "Especially a letter saying you'll home educate: that takes your child off roll, and the council's duty to them changes." });
      s.push({ title: "Reply in writing", body: "The letter below says your child stays on roll, asks what support the school will put in place, and asks what's proposed and on what terms." });
      s.push({ title: "If you're considering a managed move", body: "Ask for the trial period, the review date, and what happens if it doesn't work: you should be able to return." });
      break;
    case "suspension":
      s.push({ title: "Check the letter", body: "The reason, the length, the dates, your right to write to the governors and how. Ask for anything missing." });
      s.push({ title: "Ask for the evidence", body: "Every statement, incident log, footage and record the head relied on. The email below asks for all of it." });
      if (r.tier === "must")
        s.push({ title: "Write to the governors, and go to the meeting", body: `Through the clerk. It must happen by ${r.meetBy ? letterDate(r.meetBy) : "15 school days from the notice"}. You can bring a friend or adviser, and ${c} can come or give a written view.` });
      else if (r.tier === "ask")
        s.push({ title: "Ask the governors to meet", body: `In writing, through the clerk: say you want them to consider reinstatement. They must meet within 50 school days${r.meetBy ? ` (by ${letterDate(r.meetBy)})` : ""}.` });
      else s.push({ title: "Write to the governors anyway", body: "A short letter: your child's side, and what you'd like noted on the record. It counts if there's a next time." });
      if (r.days > WRITTEN_MAX) s.push({ title: "Ask where the day-6 education is", body: `From ${r.day6 ? letterDate(r.day6) : "the sixth school day"}, the school must arrange full-time education elsewhere.` });
      else s.push({ title: "Ask for work for each day", body: "The school should set and mark work for the days at home." });
      s.push({ title: "Ask for a reintegration meeting", body: "Before or on the first day back: what led to this, and what support changes so it doesn't happen again." });
      break;
    case "permanent":
      s.push({ title: "Ask for the evidence and the papers", body: "Everything the governors will see, in good time before the meeting. The email below asks." });
      s.push({ title: "Write your representations", body: `The letter below, to the governors through the clerk, before the meeting (by ${r.meetBy ? letterDate(r.meetBy) : "15 school days from the notice"}). Ask for reinstatement.` });
      s.push({ title: "Go, and take someone", body: "A friend, a SENDIASS adviser, or a lawyer. You can speak, ask questions, and ask for a short adjournment if new evidence appears." });
      s.push({ title: "Check day-6 education", body: `The council must arrange full-time education from ${r.day6 ? letterDate(r.day6) : "the sixth school day"}. Ask who's arranging it and where.` });
      break;
    case "upheld":
      s.push({ title: "Send the review request in time", body: `To the council or academy trust named in the governors' letter, by ${r.irpBy ? letterDate(r.irpBy) : "15 school days from the decision"}. Short is fine; grounds can follow.` });
      s.push({ title: "Ask for an SEN expert in the same letter", body: "They advise the panel on whether SEN was properly considered. Free, and available whether or not the school accepted there was SEN." });
      s.push({ title: "Line up what went wrong", body: "Unlawful (the guidance or the law not followed), irrational (no reasonable board would decide it) or unfair (you weren't heard, papers came late, a governor wasn't independent)." });
      if (r.discrimBy) s.push({ title: "Consider a discrimination claim too", body: `To the SEND Tribunal, by ${letterDate(r.discrimBy)}. It's the route that can order reinstatement.` });
      break;
  }
  if (r.lookedAfter && (r.kind === "suspension" || r.kind === "permanent" || r.kind === "upheld"))
    s.push({ title: "Bring in the virtual school head", body: "For a looked-after or previously looked-after child, the head should involve the council's virtual school head, who can attend and advise." });
  if (r.needs.includes("ehcp"))
    s.push({ title: "Ask the council for an early review of the EHC plan", body: "If the plan isn't meeting needs, or isn't being delivered, the council can review it now. The second letter below asks." });
  return s;
}

export function checksOf(r: ExclusionRead): string[] {
  if (r.region !== "eng")
    return [
      "England's rules (the 5 and 15 day thresholds, independent review panels) don't apply where you are, so treat England-based advice online with care.",
      "Everywhere in the UK, a child kept out of school by the school should have it in writing, with a way to challenge it.",
    ];
  const c: string[] = [];
  for (const d of r.disputes) c.push(DISPUTE_CHECK[d]);
  if (r.kind === "suspension" || r.kind === "permanent" || r.kind === "upheld") {
    if (r.sen && !r.needs.includes("ehcp"))
      c.push("If your child has, or may have, SEN, say so in writing now, and ask whether the school considered it. Pupils on SEN support are about five times as likely to be permanently excluded as pupils with no identified SEN.");
    if (r.needs.includes("waiting")) c.push("No diagnosis is needed for the governors or a review panel to consider SEN or disability. What matters is what the school knew, or should have known, about your child's needs.");
  }
  if (r.kind === "suspension" && r.earlierTerm === 0)
    c.push("Count every earlier suspension this term, and any days your child was sent home without a letter. The thresholds count the term together, and a school that sends children home informally is keeping its own count low.");
  if (r.kind === "sent")
    c.push("A school can still send a pupil home for medical reasons, or if a parent agrees to take an unwell child home. That isn't an exclusion. Being sent home because of behaviour is, whatever it's called.");
  if (r.kind === "permanent")
    c.push("The head can withdraw a permanent exclusion before the governors meet. A letter asking them to, with your account and what support would help, sometimes ends it there.");
  if (r.kind === "permanent" || r.kind === "upheld")
    c.push("Don't move schools, start home education, or accept a place elsewhere just to avoid the record, without advice. Once your child is off roll, reinstatement stops being possible.");
  if (r.kind === "upheld")
    c.push("A request in time keeps the right. If you're past the 15 school days, ask anyway and explain why; councils and trusts have some discretion, and a discrimination claim has six months.");
  c.push("Keep a log: dates, who said what, and what was missed. Copy every phone call into an email afterwards (\"to confirm what we discussed...\").");
  return c;
}

export type DateLine = { on: string; title: string; body: string };

export function remindersOf(r: ExclusionRead, today: string): DateLine[] {
  if (r.region !== "eng") return [];
  const d: DateLine[] = [];
  const add = (on: string, title: string, body: string) => {
    if (on && on >= today) d.push({ on, title, body });
  };
  if (r.meetBy) add(r.meetBy, r.tier === "must" ? "Governors must have met by today" : "Governors must have met by today (if you asked)", "If they haven't, write to the chair and the clerk; then complain to the council or, for an academy, the DfE.");
  if (r.meetBy) add(addSchoolDays(r.noticeOn, 5, r.hols), "Send your letter to the governors", "Through the clerk, so it's in the papers.");
  if (r.day6) add(r.day6, "Day 6: full-time education should start", r.day6Who === "school" ? "Arranged by the school. If nothing's in place, write today." : "Arranged by the council. If nothing's in place, write today.");
  if (r.backOn) add(r.backOn, "First day back", "Ask for a reintegration meeting.");
  if (r.irpBy) add(r.irpBy, "Last day to ask for an independent review", "In writing, with the SEN expert request if you want one.");
  if (r.discrimBy) add(r.discrimBy, "Last day for a disability discrimination claim", "First-tier Tribunal (SEND), six months from the exclusion.");
  if (r.kind === "parttime") add(addDaysISO(today, 28), "Review the part-time timetable", "Is it working, and when is full time? If no answer, withdraw agreement in writing.");
  return d.sort((a, b) => (a.on < b.on ? -1 : a.on > b.on ? 1 : 0));
}

export type Message = { id: string; title: string; note: string; text: string };

const BLANK = "[...]";

function sign(): string {
  return "Yours sincerely,\n\n[Your name]\n[Your phone and email]";
}

function head(r: ExclusionRead, to: string, subject: string, dear: string): string {
  const who = r.child || "[child's name]";
  return [
    `To: ${to}`,
    `Date: ${letterDate(todayISO())}`,
    "",
    `Re: ${who}, [year group]${r.school ? `, ${r.school}` : ""}`,
    subject,
    "",
    `Dear ${dear},`,
    "",
    "",
  ].join("\n");
}

export function messagesOf(r: ExclusionRead): Message[] {
  if (r.region !== "eng") return [];
  const m: Message[] = [];
  const who = r.child || "my child";
  const Who = r.child || "My child";
  const fill = (s: string) => s.replace(/\[Child\]/g, r.child || "[child's name]");
  const toHead = r.school ? `The head teacher, ${r.school}` : "The head teacher";
  const toClerk = "The clerk to the governing board (for the chair and the board)";
  const noticeLine = r.noticeOn ? ` on ${letterDate(r.noticeOn)}` : "";

  if (r.kind === "sent") {
    m.push({
      id: "sent",
      title: "To the head: was it an exclusion?",
      note: "Polite and factual. It gives the school a choice it has to make on paper.",
      text:
        head(r, toHead, "Being sent home on [dates]", "[head teacher's name]") +
        [
          `On [date${r.days > 1 ? "s" : ""}] I was asked to collect ${who} from school [and keep them at home until ...] because of [what was said]. I was not given a written notice.`,
          "",
          "Please confirm in writing whether this was an exclusion.",
          "",
          "If it was, the statutory guidance requires it to be a formal suspension, recorded, with a written notice of the reason, the length and my right to make representations to the governing board. Please send that notice and record the days.",
          "",
          `If it was not, please record the absence as authorised by the school, and confirm that ${who} is expected in school for the full day from now on, with whatever support is needed to make that work. I understand that sending a pupil home for behaviour without the formal process is not lawful, even with a parent's agreement, and I won't be agreeing to it again.`,
          "",
          "I would welcome a meeting to talk about what support would help.",
          "",
          sign(),
        ].join("\n"),
    });
  }

  if (r.kind === "parttime") {
    m.push({
      id: "parttime",
      title: "To the head: the part-time timetable",
      note: "Choose one of the two endings. Either way, you've asked for the plan on paper.",
      text:
        head(r, toHead, "Part-time timetable", "[head teacher's name]") +
        [
          `${Who} has been on a part-time timetable since [date], attending [hours] a week.`,
          "",
          "Please send me the written plan: the reason for it, the start and end date, when it will be reviewed, and the steps back to full-time attendance. My understanding of the DfE's attendance guidance is that a part-time timetable needs my agreement, must be time-limited with a plan to return to full time, and must not be used to manage behaviour.",
          "",
          `[EITHER:] I agree to it continuing until [date] on the basis of that plan, with a review on [date].`,
          `[OR:] I withdraw my agreement from [date]. I expect ${who} to attend full time from then, with the support they need. If the school is not willing to have ${who} in for the full day, please tell me in writing on what basis.`,
          "",
          sign(),
        ].join("\n"),
    });
  }

  if (r.kind === "pressure") {
    m.push({
      id: "pressure",
      title: "To the head: staying on roll",
      note: "Keeps the door open to a genuine managed move, and shuts the one marked \"leave quietly\".",
      text:
        head(r, toHead, "Our meeting on [date]", "[head teacher's name]") +
        [
          `At our meeting on [date], it was suggested that ${who} [move to another school / be educated at home / leave the school] [to avoid a permanent exclusion].`,
          "",
          `To be clear, ${who} remains on the school roll, and I have not agreed to deregistration, home education or a move. I expect ${who} to attend as normal.`,
          "",
          `I'm open to talking about support, and about a managed move if one is genuinely in ${who}'s interests. If one is proposed, please send me in writing: the school proposed, the trial period, how it will be reviewed, and what happens if it doesn't work, including ${who}'s right to return.`,
          "",
          `What support will the school put in place now? [If relevant: ${who} has [SEN / a diagnosis / ...] and I'd like that considered.]`,
          "",
          sign(),
        ].join("\n"),
    });
  }

  if (r.kind === "suspension" || r.kind === "permanent" || r.kind === "upheld") {
    m.push({
      id: "evidence",
      title: "To the school: the evidence",
      note: "Send it first. You can't answer what you haven't seen.",
      text:
        head(r, toHead, r.kind === "upheld" ? "Documents for an independent review" : `${r.kind === "permanent" ? "Permanent exclusion" : "Suspension"} notified${noticeLine}`, "[head teacher's name]") +
        [
          `Please send me copies of everything the decision to ${r.kind === "suspension" ? "suspend" : "exclude"} ${who} relied on, including:`,
          "",
          "- all statements from pupils and staff (names of pupils can be redacted)",
          "- incident logs and behaviour records for this school year",
          "- any CCTV or footage, or the chance to view it",
          "- records of the support in place, including SEN support plans, risk assessments and any EHC plan or referrals",
          `- any notes of what ${who} was asked, and said, before the decision`,
          "",
          r.kind === "suspension" && r.tier === "written"
            ? "I'd be grateful for these within 5 school days, so I can write to the governing board."
            : r.kind === "upheld"
              ? "Please send them within 5 school days: I am asking for an independent review and need them for it. I'm also making a request for my child's educational record and personal data."
              : "Please send them in time for me to respond before the governing board meets, and confirm that the board will see everything I'm sent. I'm also making a request for my child's educational record and personal data.",
          "",
          sign(),
        ].join("\n"),
    });
  }

  if (r.kind === "suspension" || r.kind === "permanent") {
    const ask =
      r.kind === "permanent"
        ? `I ask the board to reinstate ${who}${r.meetBy ? ", and to meet by " + letterDate(r.meetBy) + " as the guidance requires" : ""}.`
        : r.tier === "must"
          ? `This suspension brings ${who}'s total this term to ${r.termTotal} school days${r.exam ? " and means missing [the exam / national test]" : ""}, so the board must consider reinstatement within 15 school days of the notice${r.meetBy ? `, by ${letterDate(r.meetBy)}` : ""}. I ask the board to reinstate ${who} [immediately / from ...], and to remove the suspension from the record.`
          : r.tier === "ask"
            ? `This suspension brings ${who}'s total this term to ${r.termTotal} school days. I ask the board to meet to consider reinstatement, as I'm entitled to for more than five school days in a term${r.meetBy ? ` (by ${letterDate(r.meetBy)} at the latest)` : ""}, and to [reinstate ${who} / record that the suspension should not have been given].`
            : `I ask the board to consider these representations and to place its view on ${who}'s school record [that the suspension should not have been given / that it was disproportionate].`;
    const points = r.disputes.length ? r.disputes.map((d, i) => `${i + 1}. ${fill(DISPUTE_LETTER[d])}`) : [`1. ${BLANK}`];
    m.push({
      id: "governors",
      title: r.kind === "permanent" ? "To the governors: reinstate" : r.tier === "written" ? "To the governors: for the record" : "To the governors: meet, and reinstate",
      note: "Through the clerk. Number your points: it's what the board will work through. Facts first, then fairness.",
      text:
        head(r, toClerk, `Representations about the ${r.kind === "permanent" ? "permanent exclusion" : "suspension"} notified${noticeLine}`, "Chair and members of the board") +
        [
          `I am ${r.child ? `${r.child}'s parent` : "the parent of [child's name]"} and make these representations about the decision to ${r.kind === "permanent" ? "permanently exclude" : `suspend`} ${who}${r.kind === "suspension" ? ` for ${r.days} school day${r.days === 1 ? "" : "s"}` : ""}.`,
          "",
          ask,
          "",
          "My reasons:",
          "",
          ...points,
          ...(r.sen && !r.disputes.includes("linked")
            ? ["", `${who === "my child" ? "My child" : r.child} has ${r.needs.includes("ehcp") ? "an EHC plan" : r.needs.includes("waiting") ? "needs that we believe are special educational needs (an assessment is [requested / awaited])" : "special educational needs"}${r.needs.includes("disability") ? " and a disability" : ""}. I ask the board to consider whether these were taken into account, and what support was in place and delivered.`]
            : []),
          "",
          `${r.kind === "permanent" || r.tier === "must" ? "I would like to attend the meeting, with [name, relationship], and for " : r.tier === "ask" ? "I would like to attend the meeting, and for " : "If the board meets, I would like to attend, and for "}${who} to [attend / give a written statement]. Please send me the papers in advance, including anything from the head teacher.`,
          "",
          sign(),
        ].join("\n"),
    });
  }

  if ((r.kind === "suspension" && r.days > WRITTEN_MAX) || r.kind === "permanent") {
    const council = r.kind === "permanent";
    m.push({
      id: "day6",
      title: council ? "To the council: education from day 6" : "To the school: education from day 6",
      note: council ? "To the council's exclusions or inclusion team, where your child lives." : "Work packs aren't full-time education.",
      text:
        head(r, council ? "[Council] exclusions team" : toHead, "Education from the sixth day", council ? "exclusions team" : "[head teacher's name]") +
        [
          `${Who} was ${council ? "permanently excluded" : `suspended for ${r.days} school days`} from ${r.school || "[school]"}${noticeLine}.`,
          "",
          `${council ? "The council" : "The school"} must arrange suitable full-time education from the sixth school day${r.day6 ? `, ${letterDate(r.day6)}` : ""}. Please confirm in writing where it will be, the hours, how ${who} will get there, and who the contact is.`,
          "",
          "Until then, please send work for each day and arrange for it to be marked.",
          "",
          sign(),
        ].join("\n"),
    });
  }

  if (r.kind === "upheld") {
    const grounds = r.disputes.length ? r.disputes.map((d, i) => `${i + 1}. ${fill(DISPUTE_LETTER[d])}`) : [`1. ${BLANK}`];
    m.push({
      id: "irp",
      title: "To the council or trust: an independent review",
      note: "Send it in time even if the grounds are rough: you can add more before the hearing.",
      text:
        head(r, "[Council / academy trust named in the governors' letter], clerk to independent review panels", "Application for an independent review of a permanent exclusion", "Clerk") +
        [
          `I apply for an independent review of the governing board's decision${r.decisionOn ? `, notified on ${letterDate(r.decisionOn)},` : ""} not to reinstate ${who}, who was permanently excluded from ${r.school || "[school]"} on [date].`,
          "",
          "[If you want one:] I request that an SEN expert attends the review. I make this request with my application, as required.",
          "",
          "I consider the decision was [unlawful / unreasonable / procedurally unfair]. In summary:",
          "",
          ...grounds,
          "",
          "I would like to attend, with [name], and to make oral representations. Please send me the hearing date and the papers.",
          "",
          sign(),
        ].join("\n"),
    });
  }

  if (r.needs.includes("ehcp") && r.kind !== "pressure") {
    m.push({
      id: "review",
      title: "To the council: an early review of the EHC plan",
      note: "The duty to deliver the plan is the council's. An exclusion is a sign the plan isn't working.",
      text:
        head(r, "[Council] SEN team", "Request for an early review of the EHC plan", "SEN team") +
        [
          `${Who} has an EHC plan. ${r.kind === "parttime" ? `${Who} is on a part-time timetable` : r.kind === "sent" ? `${Who} has been sent home from school without a formal exclusion` : r.kind === "suspension" ? `${Who} was suspended${noticeLine}` : `${Who} was permanently excluded${noticeLine}`}.`,
          "",
          `I ask the council to hold an early review of the plan. The provision in section F [is not being delivered: ... / no longer meets ${who}'s needs: ...]. Under section 42 of the Children and Families Act 2014 the council must secure that provision.`,
          "",
          `Please also confirm what education ${who} is receiving now, and from whom.`,
          "",
          sign(),
        ].join("\n"),
    });
  }
  return m;
}

export function exclusionRule(r: ExclusionRead): string {
  if (r.region !== "eng") return "If the school keeps my child out, I ask for it in writing, with how to challenge it.";
  switch (r.kind) {
    case "sent":
      return "No letter, no exclusion: if they're sending my child home, they put it on paper.";
    case "parttime":
      return "A part-time timetable is a short plan I've agreed to, with an end date, or it's an exclusion by another name.";
    case "pressure":
      return "My child stays on roll until I agree otherwise, in writing.";
    case "suspension":
      return "The law counts the term, not the incident: I add up every day.";
    case "permanent":
      return "The governors' meeting is the appeal that matters: I go prepared.";
    case "upheld":
      return "Fifteen school days, in writing, with the SEN expert asked for in the same letter.";
  }
}

const KIND_SHORT: Record<Exclude<Kind, "">, string> = {
  sent: "sent home without a letter",
  parttime: "on a part-time timetable",
  pressure: "under pressure to move school or home educate",
  suspension: "suspended",
  permanent: "permanently excluded",
  upheld: "permanently excluded, and the governors upheld it",
};

export function exclusionSummary(r: ExclusionRead, today = todayISO()): string {
  const lines: string[] = [];
  lines.push("EXCLUDED FROM SCHOOL: WHICH MEETING, WHICH CLOCK");
  lines.push(`Read on ${letterDate(today)}. Where you are: ${KIND_SHORT[r.kind]}.`);
  lines.push("");
  lines.push(exclusionHeadline(r));
  lines.push("");
  lines.push(exclusionBody(r));
  const ladder = ladderOf(r);
  if (ladder.length) {
    lines.push("");
    lines.push(`THIS TERM: ${r.termTotal} SCHOOL DAYS`);
    for (const l of ladder) lines.push(`- ${l.here ? "[HERE] " : ""}${l.label}: ${l.rule}`);
  }
  if (r.clock.length) {
    lines.push("");
    lines.push("THE CLOCK");
    for (const c of r.clock) lines.push(`- ${c.label}${c.on ? ` (${letterDate(c.on)})` : ""}. ${c.what}`);
  }
  lines.push("");
  lines.push("WHAT TO DO");
  for (const s of stepsOf(r)) lines.push(`- ${s.title}. ${s.body}`);
  lines.push("");
  lines.push("WORTH KNOWING");
  for (const c of checksOf(r)) lines.push(`- ${c}`);
  const dates = remindersOf(r, today);
  if (dates.length) {
    lines.push("");
    lines.push("DATES");
    for (const d of dates) lines.push(`- ${letterDate(d.on)}: ${d.title}. ${d.body}`);
  }
  for (const m of messagesOf(r)) {
    lines.push("");
    lines.push(m.title.toUpperCase());
    lines.push(m.text);
  }
  lines.push("");
  lines.push(`Your line: ${exclusionRule(r)}`);
  lines.push("");
  lines.push(
    r.region === "eng"
      ? "Not legal advice. From what you entered; the DfE's statutory guidance for England (2024). School days skip weekends, bank holidays and the holidays you entered. Free advice: your local SENDIASS, Coram Child Law Advice, IPSEA if there's SEN."
      : "Not legal advice. A pointer only: the rules in Wales, Scotland and Northern Ireland differ from England's.",
  );
  return lines.join("\n");
}

const REGIONS: Region[] = ["eng", "wales", "scot", "ni"];
const KINDS: Kind[] = ["sent", "parttime", "pressure", "suspension", "permanent", "upheld"];
const NEEDS: Need[] = ["support", "ehcp", "waiting", "disability"];
const DISPUTES: Dispute[] = ["didnt", "harsh", "linked", "provoked", "unheard", "unequal", "process"];
const YNS: YN[] = ["yes", "no"];

function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}

function manyOf<T extends string>(v: unknown, list: T[]): T[] {
  return Array.isArray(v) ? (v.filter((x) => typeof x === "string" && (list as string[]).includes(x)) as T[]) : [];
}

function str(v: unknown, max = 16): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

export function parseExclusionInputs(raw: unknown): ExclusionInputs {
  if (!raw || typeof raw !== "object") return BLANK_EXCLUSION;
  const r = raw as Record<string, unknown>;
  const date = (v: unknown) => (isISODate(str(v)) ? str(v) : "");
  return {
    region: oneOf(r.region, REGIONS),
    kind: oneOf(r.kind, KINDS),
    noticeOn: date(r.noticeOn),
    startOn: date(r.startOn),
    days: str(r.days, 4),
    earlierTerm: str(r.earlierTerm, 4),
    earlierYear: str(r.earlierYear, 4),
    exam: oneOf(r.exam, YNS) as YN,
    needs: manyOf(r.needs, NEEDS),
    disputes: manyOf(r.disputes, DISPUTES),
    lookedAfter: oneOf(r.lookedAfter, YNS) as YN,
    decisionOn: date(r.decisionOn),
    hol1From: date(r.hol1From),
    hol1To: date(r.hol1To),
    hol2From: date(r.hol2From),
    hol2To: date(r.hol2To),
    child: str(r.child, 40),
    school: str(r.school, 60),
  };
}

/**
 * Jay, 13: three short suspensions this term (3, 4 and 4 days), now a fourth
 * of 5. None alone had a meeting; together they're 16, so the governors must
 * meet within 15 school days, whether or not anyone asks.
 */
export function exclusionExample(today = todayISO()): ExclusionInputs {
  const [y, mo] = today.split("-").map(Number);
  // A typical Christmas break, if it's near: the count skips it.
  const xmasYear = mo >= 11 ? y : mo === 1 ? y - 1 : 0;
  const hols: Holiday[] = xmasYear ? [{ from: `${xmasYear}-12-21`, to: `${xmasYear + 1}-01-01` }] : [];
  // Told two school days ago; out from the next school day.
  let notice = today;
  for (let i = 0; i < 2; i++) {
    notice = addDaysISO(notice, -1);
    while (!isSchoolDay(notice, hols)) notice = addDaysISO(notice, -1);
  }
  return {
    region: "eng",
    kind: "suspension",
    noticeOn: notice,
    startOn: addSchoolDays(notice, 1, hols),
    days: "5",
    earlierTerm: "11",
    earlierYear: "11",
    exam: "no",
    needs: ["waiting"],
    disputes: ["linked", "unheard"],
    lookedAfter: "no",
    decisionOn: "",
    hol1From: hols[0]?.from ?? "",
    hol1To: hols[0]?.to ?? "",
    hol2From: "",
    hol2To: "",
    child: "Jay",
    school: "",
  };
}
