/**
 * The read behind "Losing Your Home: What Does the Council Have to Do?"
 * (/homeless).
 *
 * Someone is about to lose their home, or already has, and goes to the
 * council. Very often what happens next is a conversation, not a decision:
 * "come back when you've got a bailiff date", "you're not a priority",
 * "here's a list of letting agents". People take that as the answer and leave.
 * But the law runs on written decisions. Once the council has *reason to
 * believe* you may be homeless or threatened with homelessness, it has to take
 * an application and make inquiries, and every decision it then reaches has to
 * be in writing, with reasons, and can be reviewed. The front desk is not the
 * decision.
 *
 * England (Housing Act 1996 Part 7, as amended by the Homelessness Reduction
 * Act 2017, the Domestic Abuse Act 2021 and the Renters' Rights Act 2025).
 * gov.uk, legislation.gov.uk and Shelter were blocked from the sandbox, so this
 * rests on search summaries that agreed, plus long-settled law:
 *
 *   - s.175: threatened with homelessness if likely to become homeless within
 *     56 days; from 1 May 2026 a private tenant with a valid section 8 notice
 *     whose date is within 56 days is threatened with homelessness, whatever the
 *     ground, and the prevention duty can't then end just because 56 days pass
 *     (Shelter, Local Government Lawyer, Cornerstone). A pre-May section 21
 *     notice can still trigger the same test.
 *   - s.184: inquiries once the council has reason to believe you may be
 *     homeless or threatened. s.188: interim accommodation if it has reason to
 *     believe you *may* be homeless, eligible and in priority need. The Code of
 *     Guidance calls this a low threshold: reason to believe, not satisfied; no
 *     demand for verifiable proof first (Shelter; R (Kelly & Mehari) v
 *     Birmingham CC [2009] EWHC 3240 (Admin) on the word "may").
 *   - s.189A: an assessment and a personalised housing plan, in writing, for
 *     every eligible applicant who is homeless or threatened.
 *   - s.195: the prevention duty (reasonable steps to help you keep your home or
 *     find another). s.189B: the relief duty (reasonable steps to help you find
 *     somewhere for at least six months), normally 56 days. s.193: the main
 *     housing duty after relief, if you're eligible, in priority need and not
 *     intentionally homeless.
 *   - s.189 and the 2002 Order: priority need for pregnancy, dependent
 *     children, 16 and 17 year olds, care leavers under 21, a fire or flood;
 *     since 5 July 2021, homelessness because of domestic abuse (Domestic Abuse
 *     Act 2021 s.78); others if "vulnerable" (old age, illness, disability,
 *     leaving care, the forces or custody), compared with an ordinary person
 *     made homeless (Hotak v Southwark [2015] UKSC 30).
 *   - s.191: intentionality needs a deliberate act or failure, in consequence of
 *     which you lost accommodation it was reasonable to keep. Acts in good faith
 *     in ignorance of a relevant fact aren't deliberate; rent you genuinely
 *     couldn't afford isn't. s.190: even if intentional and in priority need,
 *     accommodation for long enough to find somewhere, plus advice.
 *   - s.198: a local connection referral can't send you where you'd be at risk
 *     of violence or abuse.
 *   - s.202: a review of most decisions (eligibility, what duty is owed, the
 *     steps in the plan, ending a duty, a referral, the suitability of an
 *     offer, whether or not accepted, s.202(1A)), asked for within 21 days of
 *     being told, or longer if the council agrees in writing. Decided within
 *     8 weeks under the 2018 review regulations (longer for a referral). Then
 *     an appeal on a point of law to the county court within 21 days (s.204).
 *     Accommodation pending review is a power (s.188(3)), so ask for it.
 *   - Suitability: B&B for families with children or a pregnant woman only if
 *     nothing else, and no more than six weeks (the 2003 Suitability Order);
 *     placements in the district as far as reasonably practicable (s.208;
 *     Nzolameso v Westminster [2015] UKSC 22). No s.202 review of interim
 *     (s.188) accommodation; that's a complaint or judicial review.
 *   - Statistics: 135,580 households in temporary accommodation at the end of
 *     March 2026, a record, with 177,530 children (MHCLG via Homeless Link and
 *     Crisis); still a record at the end of June 2026.
 *
 * Wales, Scotland and Northern Ireland get a pointer with their main
 * differences, from memory: **verify**.
 *
 * Not legal advice. Pure data and functions, no React.
 */

import { addDaysISO, isISODate, letterDate, todayISO } from "./refund";

export { isISODate, letterDate, todayISO };

export type Region = "" | "eng" | "wales" | "scot" | "ni";
export type Stage = "" | "soon" | "now" | "turned" | "waiting" | "offer" | "decision";
export type Cause = "" | "notice" | "family" | "relationship" | "abuse" | "mortgage" | "social" | "leaving" | "other";
export type Need = "pregnant" | "children" | "young" | "careleaver" | "abuse" | "emergency" | "health" | "older" | "institution";
export type Status = "" | "settled" | "other";
export type Turned = "" | "comeback" | "notpriority" | "intentional" | "list" | "noappt";
export type DecisionKind = "" | "nothomeless" | "notpriority" | "intentional" | "ineligible" | "localconnection" | "ended" | "suitability";
export type OfferKind = "" | "temporary" | "final";
export type Problem = "far" | "small" | "cost" | "bandb" | "health" | "condition";
export type YN = "" | "yes" | "no";

export type HomelessInputs = {
  region: Region;
  stage: Stage;
  cause: Cause;
  /** The date you have to leave: the date on the notice, an eviction date, or when you were told to go. */
  leaveOn: string;
  needs: Need[];
  status: Status;
  /** What the council said when it sent you away. */
  turned: Turned;
  /** When you first asked the council for help (ISO). */
  applied: string;
  /** Has the council given you a written plan? */
  plan: YN;
  /** Are you in accommodation the council arranged? */
  interim: YN;
  decision: DecisionKind;
  /** The date on the decision letter (ISO). */
  decisionOn: string;
  offerKind: OfferKind;
  /** The date of the offer letter (ISO). */
  offerOn: string;
  problems: Problem[];
  council: string;
};

export const BLANK_HOMELESS: HomelessInputs = {
  region: "",
  stage: "",
  cause: "",
  leaveOn: "",
  needs: [],
  status: "",
  turned: "",
  applied: "",
  plan: "",
  interim: "",
  decision: "",
  decisionOn: "",
  offerKind: "",
  offerOn: "",
  problems: [],
  council: "",
};

/** The prevention window, and the usual length of the relief duty. */
export const WINDOW_DAYS = 56;
/** A review has to be asked for within 21 days, counting the day you were told. */
export const REVIEW_DAYS = 21;
/** Usual time the council has to decide a review. */
export const REVIEW_WEEKS = 8;
/** B&B limit for families with children or a pregnant woman. */
export const BANDB_WEEKS = 6;

export const NEED_LABEL: Record<Need, string> = {
  pregnant: "someone in the household is pregnant",
  children: "children live with me",
  young: "I'm 16 or 17",
  careleaver: "I'm a care leaver aged 18 to 20",
  abuse: "I'm homeless because of domestic abuse",
  emergency: "I lost my home in a fire, flood or other emergency",
  health: "I have a serious physical or mental health condition or a disability",
  older: "I'm older and would find being homeless very hard",
  institution: "I've left prison, the armed forces or care and am struggling",
};

/** The same, as a category, for "X is priority need in itself". */
const NEED_CAT: Record<Need, string> = {
  pregnant: "a pregnancy in the household",
  children: "children living with you",
  young: "being 16 or 17",
  careleaver: "being a care leaver under 21",
  abuse: "homelessness because of domestic abuse",
  emergency: "losing your home in a fire, flood or other emergency",
  health: "a health condition or disability",
  older: "age",
  institution: "leaving prison, the forces or care",
};

/** The categories that are priority need on their own. */
const AUTOMATIC: Need[] = ["pregnant", "children", "young", "careleaver", "abuse", "emergency"];

const CAUSE_LABEL: Record<Exclude<Cause, "">, string> = {
  notice: "my private landlord has given me notice",
  family: "the family or friends I live with have asked me to leave",
  relationship: "my relationship has broken down and I can't stay",
  abuse: "it isn't safe for me to stay because of abuse",
  mortgage: "my home is being repossessed",
  social: "my council or housing association landlord is evicting me",
  leaving: "I'm leaving hospital, prison, care or the armed forces with nowhere to go",
  other: "I'm losing my home",
};

export type DutyStatus = "owed" | "likely" | "later" | "ask" | "not";

export type Duty = {
  id: "application" | "assessment" | "prevention" | "interim" | "relief" | "main";
  label: string;
  status: DutyStatus;
  what: string;
  law: string;
};

export type Verdict =
  | "pointer"
  | "early"
  | "threatened"
  | "tonight"
  | "tonight-help"
  | "turned"
  | "waiting"
  | "offer-final"
  | "offer-temp"
  | "review";

export type HomelessRead = {
  region: Region;
  stage: Exclude<Stage, "">;
  cause: Cause;
  verdict: Verdict;
  /** Priority need on its own, without a vulnerability test. */
  priority: boolean;
  /** Only a "vulnerable" category was ticked: priority need if the council accepts it. */
  maybePriority: boolean;
  needs: Need[];
  homelessNow: boolean;
  /** Date to leave is within 56 days (or passed). */
  threatened: boolean;
  leaveOn: string;
  daysToLeave: number | null;
  /** 56 days before the leave date. */
  windowFrom: string;
  applied: string;
  reliefEnds: string;
  plan: YN;
  interim: YN;
  decision: DecisionKind;
  decisionOn: string;
  offerKind: OfferKind;
  offerOn: string;
  problems: Problem[];
  /** Last day to ask for a review of the decision or offer. */
  reviewBy: string;
  reviewDaysLeft: number | null;
  turned: Turned;
  eligibilityFlag: boolean;
  council: string;
  duties: Duty[];
};

function daysBetween(fromISO: string, toISO: string): number {
  const a = new Date(`${fromISO}T00:00:00`).getTime();
  const b = new Date(`${toISO}T00:00:00`).getTime();
  if (!Number.isFinite(a) || !Number.isFinite(b)) return 0;
  return Math.round((b - a) / 86_400_000);
}

export function homelessReady(inp: HomelessInputs): boolean {
  if (!inp.region || !inp.stage) return false;
  if (inp.region !== "eng") return true;
  if (inp.stage === "decision") return inp.decision !== "";
  if (inp.stage === "offer") return inp.offerKind !== "";
  return inp.cause !== "" || inp.stage === "turned" || inp.stage === "waiting";
}

export function readHomeless(inp: HomelessInputs, today = todayISO()): HomelessRead | null {
  if (!homelessReady(inp)) return null;
  const stage = inp.stage as Exclude<Stage, "">;
  const needs = inp.needs.filter((n, i, a) => a.indexOf(n) === i);
  const priority = needs.some((n) => AUTOMATIC.includes(n)) || inp.cause === "abuse";
  const maybePriority = !priority && needs.length > 0;
  const leaveOn = isISODate(inp.leaveOn) ? inp.leaveOn : "";
  const daysToLeave = leaveOn ? daysBetween(today, leaveOn) : null;
  const homelessNow =
    stage === "now" || inp.interim === "yes" || (daysToLeave !== null && daysToLeave <= 0) || (stage === "soon" && inp.cause === "abuse");
  const threatened = homelessNow || (daysToLeave !== null && daysToLeave <= WINDOW_DAYS);
  const windowFrom = leaveOn ? addDaysISO(leaveOn, -WINDOW_DAYS) : "";
  const applied = isISODate(inp.applied) ? inp.applied : "";
  const reliefEnds = applied && homelessNow ? addDaysISO(applied, WINDOW_DAYS) : "";
  const decisionOn = isISODate(inp.decisionOn) ? inp.decisionOn : "";
  const offerOn = isISODate(inp.offerOn) ? inp.offerOn : "";
  const reviewFrom = stage === "decision" ? decisionOn : stage === "offer" ? offerOn : "";
  const reviewBy = reviewFrom ? addDaysISO(reviewFrom, REVIEW_DAYS - 1) : "";
  const reviewDaysLeft = reviewBy ? daysBetween(today, reviewBy) : null;
  const eligibilityFlag = inp.status === "other" || inp.decision === "ineligible";

  let verdict: Verdict;
  if (inp.region !== "eng") verdict = "pointer";
  else if (stage === "decision") verdict = "review";
  else if (stage === "offer") verdict = inp.offerKind === "final" ? "offer-final" : "offer-temp";
  else if (stage === "turned") verdict = "turned";
  else if (stage === "waiting") verdict = "waiting";
  else if (homelessNow) verdict = priority || maybePriority ? "tonight" : "tonight-help";
  else if (threatened || daysToLeave === null) verdict = "threatened";
  else verdict = "early";

  const read: HomelessRead = {
    region: inp.region,
    stage,
    cause: inp.cause,
    verdict,
    priority,
    maybePriority,
    needs,
    homelessNow,
    threatened,
    leaveOn,
    daysToLeave,
    windowFrom,
    applied,
    reliefEnds,
    plan: inp.plan,
    interim: inp.interim,
    decision: inp.decision,
    decisionOn,
    offerKind: inp.offerKind,
    offerOn,
    problems: inp.problems.filter((p, i, a) => a.indexOf(p) === i),
    reviewBy,
    reviewDaysLeft,
    turned: inp.turned,
    eligibilityFlag,
    council: inp.council.trim(),
    duties: [],
  };
  read.duties = inp.region === "eng" && ["soon", "now", "turned", "waiting"].includes(stage) ? dutiesOf(read) : [];
  return read;
}

function autoCats(r: HomelessRead): string[] {
  const list = r.needs.filter((n) => AUTOMATIC.includes(n));
  if (r.cause === "abuse" && !list.includes("abuse")) list.push("abuse");
  return list.map((n) => NEED_CAT[n]);
}

function joinAnd(list: string[]): string {
  if (list.length <= 1) return list.join("");
  return `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}`;
}

function dutiesOf(r: HomelessRead): Duty[] {
  const list: Duty[] = [];
  const elig = r.eligibilityFlag ? " If your immigration status is in question, the council checks eligibility first." : "";
  const decided = r.stage === "decision";
  const pr = r.priority ? "likely" : r.maybePriority ? "ask" : "not";

  list.push({
    id: "application",
    label: "Take your application and look into it",
    status: r.threatened || r.stage !== "soon" ? "owed" : "ask",
    what:
      r.threatened || r.stage !== "soon"
        ? "Once the council has reason to believe you may be homeless, or may lose your home within 56 days, it has to accept an application and make inquiries. There's no form you must fill in first and no proof you must bring first. It can't send you away to come back later."
        : `It has to once your date is within 56 days${r.windowFrom ? `, from ${letterDate(r.windowFrom)}` : ""}. Many councils will start sooner if you ask, and asking early gives them time to stop it happening.`,
    law: "Housing Act 1996, s.183 and s.184",
  });
  list.push({
    id: "assessment",
    label: "A written assessment and personal housing plan",
    status: r.threatened || r.stage !== "soon" ? "owed" : "later",
    what:
      r.plan === "yes"
        ? "You have one. Check it says what the council will do, not only what you must do. You can ask for a review of the steps in it if they aren't reasonable."
        : "An assessment of why you're losing your home, what housing you need and what support, then a plan, in writing, of the steps you and the council will each take. Ask for it in writing if you haven't had it." + elig,
    law: "s.189A",
  });
  if (!r.homelessNow) {
    list.push({
      id: "prevention",
      label: "Help to keep your home, or find another before you lose it",
      status: r.threatened ? "owed" : "later",
      what: r.threatened
        ? `Reasonable steps to stop you becoming homeless: talking to the landlord or family, help with arrears, a deposit or rent in advance, finding somewhere else.${r.cause === "notice" ? " With a valid section 8 notice, this duty doesn't end just because 56 days pass while you're still at risk." : ""}`
        : `From ${r.windowFrom ? letterDate(r.windowFrom) : "56 days before your date"}. You don't have to be homeless, or have a court date, to be owed it.`,
      law: "s.195",
    });
  }
  list.push({
    id: "interim",
    label: "Somewhere to stay while it looks into your case",
    status: !r.homelessNow ? "later" : r.interim === "yes" ? "owed" : r.priority ? "owed" : r.maybePriority ? "likely" : "not",
    what: !r.homelessNow
      ? "If you become homeless and the council has reason to believe you may be in priority need, it must give you somewhere to stay straight away, while it decides."
      : r.interim === "yes"
        ? "You're in it. It lasts until the council tells you its decision, so ask what happens then, and ask for it to continue if you ask for a review."
        : r.priority
          ? "Owed now, today. The test is only reason to believe you may be homeless, eligible and in priority need, not proof. Ask for it before you leave the office or end the call."
          : r.maybePriority
            ? "Likely owed. Illness, disability, age or leaving an institution is priority need if it makes you more vulnerable than an ordinary person would be if homeless. The council needs only reason to believe you may be, so say how it affects you."
            : "Probably not owed, unless something makes you more vulnerable than most people would be on the street. Say if it does. The council still has to help you find somewhere (below), and can offer a room anyway.",
    law: "s.188",
  });
  list.push({
    id: "relief",
    label: "Help to find somewhere to live, for at least six months",
    status: r.homelessNow ? "owed" : "later",
    what: r.homelessNow
      ? `Reasonable steps to help you secure somewhere for at least six months, usually for 56 days${r.reliefEnds ? `, so to about ${letterDate(r.reliefEnds)}` : ""}. It runs whether or not you're in priority need.`
      : "If you do lose your home: reasonable steps to help you find somewhere for at least six months, usually for 56 days, whether or not you're in priority need.",
    law: "s.189B",
  });
  list.push({
    id: "main",
    label: "The main housing duty: housing until you have a settled home",
    status: decided && (r.decision === "notpriority" || r.decision === "intentional") ? "not" : pr === "likely" ? "likely" : pr,
    what:
      "If the relief duty ends without a home found, and you're eligible, in priority need and didn't make yourself homeless intentionally, the council must house you (temporary accommodation, then an offer of a settled home)." +
      (decided && (r.decision === "notpriority" || r.decision === "intentional")
        ? " The decision says it isn't owed. That's what a review can change."
        : r.priority
          ? " On what you've said, you're likely in priority need."
          : r.maybePriority
            ? " Whether you're in priority need turns on vulnerability: medical evidence matters."
            : ""),
    law: "s.193",
  });
  return list;
}

const DECISION_LABEL: Record<Exclude<DecisionKind, "">, string> = {
  nothomeless: "you're not homeless (or not threatened with homelessness)",
  notpriority: "you're not in priority need",
  intentional: "you made yourself homeless intentionally",
  ineligible: "you're not eligible because of your immigration status",
  localconnection: "you should go to another council where you have a local connection",
  ended: "its duty to you has ended",
  suitability: "the accommodation offered is suitable",
};

export function homelessHeadline(r: HomelessRead): string {
  switch (r.verdict) {
    case "pointer":
      return r.region === "scot"
        ? "In Scotland the council must give you somewhere to stay if it thinks you may be homeless."
        : r.region === "wales"
          ? "In Wales the council has to help, with rules like England's but not the same."
          : "In Northern Ireland, apply to the Housing Executive.";
    case "early":
      return `From ${letterDate(r.windowFrom)} the council has to help you keep your home or find another. Ask before then.`;
    case "threatened":
      return r.daysToLeave !== null
        ? `You're threatened with homelessness now: ${r.daysToLeave === 1 ? "one day" : `${r.daysToLeave} days`} to go. The council owes you help today.`
        : "If you're likely to lose your home within 56 days, the council owes you help now.";
    case "tonight":
      return r.priority
        ? "Ask for somewhere to stay today. On what you've said, the council has to provide it."
        : "Ask for somewhere to stay today, and say how your health or situation affects you.";
    case "tonight-help":
      return "The council has to help you find somewhere, even if it doesn't house you tonight.";
    case "turned":
      return "Being sent away isn't a decision. Apply in writing: the council has to take it.";
    case "waiting":
      return r.plan !== "yes"
        ? "You're owed a written assessment and a plan. Ask for them."
        : r.homelessNow && r.priority && r.interim !== "yes"
          ? "Ask for somewhere to stay while the council decides."
          : r.reliefEnds
            ? `The 56 days run out about ${letterDate(r.reliefEnds)}. Then the council has to decide what it owes you.`
            : "Keep the council to its plan, in writing.";
    case "offer-final":
      return "Accept it, then ask for a review of whether it's suitable.";
    case "offer-temp":
      return "Take it, then put what's wrong with it in writing.";
    case "review":
      return r.reviewDaysLeft === null
        ? "Ask for a review within 21 days of the letter."
        : r.reviewDaysLeft < 0
          ? "The 21 days have passed. Ask for a review anyway, and ask the council to accept it late."
          : r.reviewDaysLeft === 0
            ? "Today is the last day to ask for a review. Send it now."
            : `Ask for a review by ${letterDate(r.reviewBy)}: ${r.reviewDaysLeft === 1 ? "one day" : `${r.reviewDaysLeft} days`} left.`;
  }
}

export function homelessBody(r: HomelessRead): string {
  const council = r.council || "the council";
  switch (r.verdict) {
    case "pointer":
      return r.region === "scot"
        ? "Scotland has no priority need test: if the council has reason to think you may be homeless, it must take an application and give you temporary accommodation while it decides, and it can't keep most households in unsuitable places like B&Bs for more than seven days. Ask in writing, get every decision in writing, and ask for a review quickly if you disagree. Shelter Scotland's helpline can help."
        : r.region === "wales"
          ? "Wales has its own law (the Housing (Wales) Act 2014): a duty to help prevent homelessness within 56 days, a duty to help you find somewhere for 56 days, and a duty to house people in priority need after that. Ask in writing, get every decision in writing, and ask for a review within 21 days if you disagree. Shelter Cymru can help."
          : "In Northern Ireland the Northern Ireland Housing Executive, not the council, deals with homelessness. It has duties like England's older ones, including temporary accommodation for people it has reason to believe may be in priority need. Ask in writing, get decisions in writing, and ask for a review if you disagree. Housing Rights can help.";
    case "early":
      return `Your date is ${r.daysToLeave} days away. In law you're "threatened with homelessness" once it's within 56 days, and from then ${council} must take reasonable steps to stop it happening. Many councils will start earlier if asked, and the earlier you go, the more there is to try: talking to the landlord, help with arrears, a deposit for somewhere else. Don't leave before the date, and don't stop paying rent you can afford: either could later be called making yourself homeless.`;
    case "threatened": {
      const notice =
        r.cause === "notice"
          ? " A notice is the date your landlord can ask a court, not the day you have to be out. The council shouldn't tell you to wait for bailiffs before it helps, and with a valid section 8 notice its duty doesn't run out at 56 days while you're still at risk."
          : r.cause === "family"
            ? " Councils sometimes ask family to let you stay longer while they help. That's reasonable, but it's not a reason to refuse your application."
            : "";
      return `Within 56 days of losing your home, ${council} owes you the prevention duty: an assessment, a written plan, and reasonable steps to help you stay or find somewhere else. Apply today, in writing, so there's a date on it.${notice}${r.priority ? " If you do become homeless, you're likely in priority need, which means somewhere to stay straight away." : ""}`;
    }
    case "tonight":
      return `The duty to give you somewhere to stay starts when ${council} has reason to believe you may be homeless, eligible and in priority need. That's a low bar: it doesn't need to be sure, and it can't insist on documents first. ${r.priority ? `You've mentioned ${joinAnd(autoCats(r))}: that is priority need in itself.` : "Illness, disability, age or leaving an institution counts if it would make you more vulnerable than an ordinary person if homeless, so say exactly how it affects you, and give the name of anyone treating you."} Ask before you leave the office or end the call. If it's after hours, every council has an emergency number.`;
    case "tonight-help":
      return `If you're not in priority need, ${council} may not have to house you tonight, but it must still take your application, assess you, and take reasonable steps for 56 days to help you find somewhere for at least six months. Apply today. If anything makes you more vulnerable than most people would be if homeless (your health, a disability, your age, having just left care, prison or the forces), say so: that can change what's owed tonight. If you're sleeping outside, StreetLink can send an outreach team.`;
    case "turned": {
      const why: Record<Exclude<Turned, "">, string> = {
        comeback: `"Come back when you have a court date or bailiffs" isn't the law. You're threatened with homelessness when you're likely to lose your home within 56 days${r.cause === "notice" ? ", and for a private tenant with a valid notice the Code of Guidance says the council shouldn't expect you to wait for bailiffs" : ""}.`,
        notpriority: "\"You're not a priority\" is a decision about one duty, and it has to be made after inquiries, in writing, with reasons and a right to a review. Even without priority need you're owed help to stay or to find somewhere.",
        intentional: "\"You made yourself homeless\" is a decision the council can only reach after inquiries, in writing, with reasons and a right to a review. It has strict tests, and even then you're owed advice and, if in priority need, somewhere for long enough to find a place.",
        list: "A list of letting agents can be part of a plan, but it isn't an assessment or a plan. You're owed both, in writing.",
        noappt: "There's no rule that you need an appointment or a form. An application can be made in person, by phone, by email or by letter, and once there's reason to believe you may be homeless or threatened, the council has to take it.",
      };
      return `${r.turned ? why[r.turned] + " " : ""}What you were told at the desk or on the phone wasn't a decision under the Housing Act. Decisions come after an application, in writing, and each one can be reviewed. So turn the conversation into an application: email it, keep a copy, and ask for the decision in writing if they say no.${r.homelessNow && r.priority ? " You're homeless and likely in priority need, so ask for somewhere to stay today in the same email." : ""}`;
    }
    case "waiting": {
      const parts: string[] = [];
      if (r.plan !== "yes")
        parts.push(`${council} has to assess your case and give you a written personal housing plan: what it will do and what you'll do. If you haven't had one, ask for it in writing.`);
      else parts.push("You have a plan. Check it has steps for the council, not only for you, and keep a log of what each side has done.");
      if (r.homelessNow && r.interim !== "yes" && (r.priority || r.maybePriority))
        parts.push("You're homeless and may be in priority need, so you're owed somewhere to stay while it decides. Ask for it now.");
      if (r.reliefEnds)
        parts.push(
          `The relief duty usually lasts 56 days, which takes you to about ${letterDate(r.reliefEnds)}. Then, if nothing's been found, the council has to decide whether it owes you the main housing duty${r.priority ? ", which on what you've said is likely" : ""}. That decision comes in writing, and you can ask for a review.`,
        );
      if (r.interim === "yes") parts.push("When the decision comes, ask for the accommodation to continue if you ask for a review.");
      return parts.join(" ");
    }
    case "offer-final":
      return `If you turn down a final offer the council says is suitable, its duty to you usually ends, and you could have nowhere. You can ask for a review of whether it's suitable whether or not you've accepted it. So the safe order is: accept, move in if you have to, and ask for a review within 21 days, setting out what's wrong${r.problems.length ? ` (${r.problems.map((p) => PROBLEM_SHORT[p]).join(", ")})` : ""}. If the review agrees, the council has to offer you somewhere else.`;
    case "offer-temp":
      return `Turning down temporary accommodation can end the duty, so take it unless it's dangerous. Then put what's wrong in writing${r.problems.length ? ` (${r.problems.map((p) => PROBLEM_SHORT[p]).join(", ")})` : ""} and ask to be moved.${r.problems.includes("bandb") && (r.needs.includes("children") || r.needs.includes("pregnant")) ? ` A B&B or a hostel with shared kitchen or bathroom is only lawful for a family with children or a pregnant woman if nothing else is available, and never for more than ${BANDB_WEEKS} weeks.` : ""} Once the council has accepted the main housing duty, you can ask for a formal review of suitability; before then (accommodation while it decides), it's a complaint, and a solicitor can say whether a judicial review is worth it.`;
    case "review": {
      const d = r.decision as Exclude<DecisionKind, "">;
      const why: Record<Exclude<DecisionKind, "">, string> = {
        nothomeless: "You can be homeless while you still have a roof, if it isn't reasonable for you to stay there: because of abuse or violence, because you can't afford it, because of its condition or overcrowding, or because you're there only on someone's goodwill. Say why it isn't reasonable to stay.",
        notpriority: "Vulnerability means being more vulnerable than an ordinary person would be if homeless (the Supreme Court in Hotak, 2015), not more vulnerable than other homeless people. Medical evidence about how your condition would be affected by being homeless often changes these decisions: ask your GP or support worker for a letter.",
        intentional: "Intentional homelessness needs a deliberate act or failure that caused you to lose accommodation it would have been reasonable to keep. Rent you couldn't afford, things done in good faith without knowing a key fact, and leaving because of abuse don't count. Even if it stands, a household in priority need is owed somewhere for long enough to find a place, and advice.",
        ineligible: "Eligibility depends on immigration status and residence and the rules are hard. Get specialist advice now. If you have children, children's services may have to help even when the council's housing team can't; if you have care needs, adult social care may.",
        localconnection: "A local connection comes from living in an area by choice (often six months of the last year, or three of the last five years), work, close family, or special reasons. A council can't refer you to an area where you'd be at risk of violence or abuse. Say why you should stay where you are.",
        ended: "A duty can only end for reasons the Act sets out, and some need a warning first: before ending a duty for not cooperating, the council has to send a warning and give you a reasonable time. Check the letter says which reason it relied on, and whether it followed the steps.",
        suitability: "Suitability covers whether you can afford it, its size and condition, how far it is from work, school, care and support, and your health. Councils have to place you in their own area as far as reasonably practicable, and explain why if they can't.",
      };
      const late =
        r.reviewDaysLeft !== null && r.reviewDaysLeft < 0
          ? " The council can accept a late request if it agrees in writing, so explain why it's late."
          : "";
      return `The letter says ${DECISION_LABEL[d]}. You can ask for a review by a more senior officer who wasn't involved, within 21 days of being told${r.reviewBy ? ` (so by ${letterDate(r.reviewBy)})` : ""}.${late} A short request keeps the right; your reasons can follow. ${why[d]} Ask for a copy of your housing file, and ask for somewhere to stay while the review is decided: it's at the council's discretion, so ask. A review is normally decided within ${REVIEW_WEEKS} weeks; after that, an appeal on a point of law goes to the county court within 21 days.`;
    }
  }
}

const PROBLEM_SHORT: Record<Problem, string> = {
  far: "too far from work, school, care or support",
  small: "too small for the household",
  cost: "more than you can afford",
  bandb: "a B&B or hostel with shared facilities",
  health: "not right for someone's health or disability",
  condition: "in bad condition",
};

export const PROBLEM_LABEL: Record<Problem, string> = {
  far: "Too far from work, school, care or support",
  small: "Too small for us",
  cost: "More than I can afford",
  bandb: "A B&B or hostel with a shared kitchen or bathroom",
  health: "Not right for someone's health or disability",
  condition: "Damp, unsafe or in bad condition",
};

export type Tile = { label: string; value: string; note: string };

export function tilesOf(r: HomelessRead, today: string): Tile[] {
  if (r.region !== "eng") return [];
  const t: Tile[] = [];
  if (r.stage === "decision" || r.stage === "offer") {
    t.push({
      label: "Ask for a review by",
      value: r.reviewBy ? (r.reviewBy === today ? "Today" : letterDate(r.reviewBy)) : "21 days",
      note: r.reviewBy ? "21 days, counting the day you were told." : "Add the date on the letter to see the day.",
    });
    t.push({ label: "A review takes", value: `${REVIEW_WEEKS} weeks`, note: "Usually, unless you agree to longer. Longer for a referral." });
    t.push({
      label: "Then",
      value: "County court",
      note: "An appeal on a point of law, within 21 days of the review decision.",
    });
    return t;
  }
  if (r.leaveOn) {
    t.push({
      label: r.daysToLeave !== null && r.daysToLeave <= 0 ? "Your date" : "Days to your date",
      value: r.daysToLeave !== null && r.daysToLeave <= 0 ? "Passed" : String(r.daysToLeave),
      note: letterDate(r.leaveOn),
    });
    t.push({
      label: "The council must help from",
      value: r.windowFrom <= today ? "Now" : letterDate(r.windowFrom),
      note: "56 days before you lose your home.",
    });
  }
  t.push({
    label: "Priority need",
    value: r.priority ? "Likely" : r.maybePriority ? "Possible" : "Not shown",
    note: r.priority
      ? "Somewhere to stay if you become homeless."
      : r.maybePriority
        ? "Turns on how vulnerable you'd be. Evidence helps."
        : "You're still owed help to stay or find somewhere.",
  });
  return t;
}

export type Step = { title: string; body: string };

export function stepsOf(r: HomelessRead): Step[] {
  if (r.region !== "eng") {
    return [
      { title: "Ask in writing", body: "Email the housing team (in Northern Ireland, the Housing Executive) saying you're homeless or about to be, and keep a copy." },
      { title: "Get decisions in writing", body: "If you're told you're not owed help, ask for that in writing, with reasons." },
      { title: "Ask for a review quickly", body: "Every nation has a review of homelessness decisions, with short time limits. Get advice the day a decision arrives." },
    ];
  }
  const steps: Step[] = [];
  if (["soon", "now", "turned"].includes(r.stage) || (r.stage === "waiting" && r.plan !== "yes")) {
    steps.push({
      title: r.stage === "waiting" ? "Ask for the assessment and plan in writing" : "Apply in writing today",
      body: "Email the council's housing options or homelessness team (the message below), or phone and then confirm by email. Ask for a reference number and the name of the officer.",
    });
  }
  if (r.homelessNow && (r.priority || r.maybePriority) && r.interim !== "yes" && r.stage !== "decision" && r.stage !== "offer") {
    steps.push({
      title: "Ask for somewhere to stay tonight",
      body: "Ask before you leave the office or end the call. If they say no, ask for that in writing, with the reason, and ring Shelter's helpline (0808 800 4444) the same day.",
    });
  }
  if ((r.stage === "soon" || r.stage === "turned" || r.stage === "waiting") && (!r.homelessNow || r.cause === "abuse")) {
    steps.push({
      title: r.cause === "abuse" ? "Your safety comes first" : "Stay put until you have to go",
      body:
        r.cause === "notice"
          ? "The notice date is when the landlord can go to court, not an eviction. Keep paying rent if you can. Leaving early, or building arrears you could have paid, can later be called making yourself homeless."
          : r.cause === "abuse"
            ? "Don't stay anywhere you're not safe. Leaving because of abuse is never making yourself homeless, and you can apply to any council."
            : "Don't leave before the date unless you're not safe, and keep paying what you can. Ask the council, in writing, whether it expects you to stay.",
    });
  }
  steps.push({
    title: "Keep a log",
    body: "Each call and visit: the date, who you spoke to, what they said. Keep every letter and email. If there's a review or a complaint later, this is the evidence.",
  });
  if (r.stage === "decision" || r.stage === "offer") {
    steps.push({
      title: r.stage === "offer" && r.offerKind === "final" ? "Accept, then ask for the review" : "Send the review request now",
      body: "A short request in time keeps the right. Then get advice (Shelter, Citizens Advice, a housing solicitor: legal aid often covers homelessness reviews) and send your reasons.",
    });
    steps.push({
      title: "Ask for your file",
      body: "Ask for a copy of your housing file. You're entitled to the personal data the council holds, and it shows what the decision was based on.",
    });
  }
  steps.push({
    title: "Join the housing register too",
    body: "Applying as homeless and joining the council's waiting list for social housing are separate. Ask to do both.",
  });
  return steps;
}

export function checksOf(r: HomelessRead): string[] {
  const c: string[] = [];
  if (r.region !== "eng") {
    c.push("Advice: Shelter Scotland, Shelter Cymru, or Housing Rights in Northern Ireland, and Citizens Advice everywhere.");
    if (r.cause === "abuse" || r.needs.includes("abuse")) c.push("If you're in danger, call 999. The national domestic abuse helplines are free and open all hours.");
    return c;
  }
  c.push("You can apply to any council in England, not only the one where you live now. Where you have a local connection matters later, and never if you'd be at risk of violence there.");
  if (r.cause === "abuse" || r.needs.includes("abuse"))
    c.push("Homelessness because of domestic abuse is priority need in itself (since July 2021). You don't need to have called the police or have proof first. If you're in danger now, call 999.");
  if (r.cause === "notice")
    c.push("Check the notice itself: if it isn't valid, the landlord has to start again, which can give you longer. The notice tool reads it.");
  if (r.cause === "leaving")
    c.push("Hospitals, prisons, probation, jobcentres and social services have a duty to refer you to the council, with your consent, if they think you may be homeless within 56 days. Ask them to.");
  if (r.cause === "mortgage")
    c.push("At a possession hearing there's free legal advice at court whatever your income. A suspended order may still be possible: the mortgage tool works out the offer.");
  if (r.needs.includes("young") || r.needs.includes("careleaver"))
    c.push("At 16 or 17, children's services should usually assess you and may have to look after you, which brings more support than housing alone. Care leavers have a personal adviser: tell them now.");
  if (r.needs.includes("children") || r.needs.includes("pregnant"))
    c.push(`For a family with children or a pregnant woman, B&B or a hostel with shared facilities is only allowed if there's nothing else, and for no more than ${BANDB_WEEKS} weeks.`);
  if (r.eligibilityFlag)
    c.push("If you're not British or Irish and don't have settled status or indefinite leave, eligibility rules decide what the council can do. You can still apply. Get specialist advice; with children, children's services may still have to help.");
  c.push("Refusing an offer, even of temporary accommodation, can end the council's duty. Accepting and then asking for a review is usually safer.");
  c.push("Universal Credit or Housing Benefit can cover the rent in temporary accommodation. Tell the DWP or the council when you move.");
  c.push("Free advice: Shelter's helpline (0808 800 4444), Citizens Advice, or a housing solicitor. Legal aid often covers homelessness, whatever the council has said.");
  return c;
}

export type DateLine = { on: string; title: string; body: string };

export function remindersOf(r: HomelessRead, today: string): DateLine[] {
  if (r.region !== "eng") return [];
  const d: DateLine[] = [];
  if (r.windowFrom && r.windowFrom > today && !r.homelessNow)
    d.push({ on: r.windowFrom, title: "The council must help from today", body: "56 days before you lose your home. If you haven't applied, apply today, in writing." });
  if (r.leaveOn && r.leaveOn >= today)
    d.push({
      on: r.leaveOn,
      title: r.cause === "notice" ? "The date on the notice" : "The date you've been told to leave",
      body: r.cause === "notice" ? "The landlord can ask a court from today. It isn't an eviction, and you don't have to leave." : "Make sure the council knows, in writing, before today.",
    });
  if (r.reliefEnds && r.reliefEnds >= today)
    d.push({ on: r.reliefEnds, title: "About 56 days of the relief duty", body: "The council should decide whether it owes you the main housing duty. Ask for the decision in writing." });
  if (r.reviewBy && r.reviewBy >= today)
    d.push({ on: r.reviewBy, title: "Last day to ask for a review", body: "Send at least a short request before today ends. Reasons can follow." });
  if ((r.stage === "turned" || r.stage === "soon" || r.stage === "now") && !r.homelessNow)
    d.push({ on: addDaysISO(today, 5), title: "Chase the council", body: "If there's no reference number, assessment or reply to your application, chase in writing and ask for a decision under s.184." });
  return d.sort((a, b) => (a.on < b.on ? -1 : a.on > b.on ? 1 : 0));
}

export type Message = { id: string; title: string; note: string; text: string };

function needsLines(r: HomelessRead): string {
  const list = r.needs.map((n) => `- ${NEED_LABEL[n][0].toUpperCase()}${NEED_LABEL[n].slice(1)}.`);
  if (r.cause === "abuse" && !r.needs.includes("abuse")) list.unshift(`- ${NEED_LABEL.abuse[0].toUpperCase()}${NEED_LABEL.abuse.slice(1)}.`);
  return list.join("\n");
}

export function messagesOf(r: HomelessRead): Message[] {
  const msgs: Message[] = [];
  const to =
    r.region === "ni"
      ? "To: the Northern Ireland Housing Executive, housing solutions team"
      : r.council
        ? `To: ${r.council}, housing options / homelessness team`
        : "To: the council's housing options / homelessness team";
  const eng = r.region === "eng";
  const cause = r.cause ? CAUSE_LABEL[r.cause as Exclude<Cause, "">] : r.homelessNow ? "I have nowhere to live" : "I'm losing my home";
  const needs = needsLines(r);

  if (["soon", "now", "turned"].includes(r.stage) || (r.stage === "waiting" && r.plan !== "yes")) {
    const lines: string[] = [to, ""];
    lines.push(
      `Subject: ${r.stage === "waiting" ? "Homelessness application: assessment and personal housing plan" : r.homelessNow ? "Homelessness application: homeless now" : r.threatened ? "Homelessness application: threatened with homelessness" : "Homelessness: asking for help early"}`,
    );
    lines.push("");
    lines.push("Dear Sir or Madam,");
    lines.push("");
    if (r.stage === "waiting") {
      lines.push(
        `I applied to you for help with homelessness${r.applied ? ` on ${letterDate(r.applied)}` : ""}.${eng ? " I haven't yet received a written assessment or personal housing plan under section 189A of the Housing Act 1996." : " I haven't yet had a written assessment or plan."} Please send them to me, with the name of the officer dealing with my case.`,
      );
    } else {
      if (r.stage === "turned") {
        const said: Record<Exclude<Turned, "">, string> = {
          comeback: "to come back when I have a court date or a bailiff's date",
          notpriority: "that I'm not a priority",
          intentional: "that I've made myself homeless",
          list: "to find a private rental, and was given a list of letting agents",
          noappt: "that I needed an appointment or a form before I could apply",
        };
        lines.push(
          `${r.applied ? `On ${letterDate(r.applied)}` : "Recently"} I asked you for help because I'm ${r.homelessNow ? "homeless" : "about to lose my home"}, and I was told ${r.turned ? said[r.turned] : "that you couldn't help yet"}. No application was taken and I haven't had a decision in writing.${eng ? " I don't believe that was a decision under Part 7 of the Housing Act 1996." : ""} Please treat this email as my application.`,
        );
        lines.push("");
      }
      const when = !r.leaveOn
        ? ""
        : r.homelessNow
          ? ` I had to leave on ${letterDate(r.leaveOn)}.`
          : r.cause === "notice"
            ? ` The date in the notice is ${letterDate(r.leaveOn)} (a copy is attached).`
            : ` The date I have to leave is ${letterDate(r.leaveOn)}.`;
      lines.push(
        `I am applying for help as ${r.homelessNow ? "a homeless person" : r.threatened ? "someone threatened with homelessness" : "someone who is going to lose their home"}${eng ? " under Part 7 of the Housing Act 1996" : ""}. ${cause[0].toUpperCase()}${cause.slice(1)}.${when}`,
      );
      if (eng && !r.threatened && r.windowFrom)
        lines.push(
          `\nI understand the prevention duty applies from ${letterDate(r.windowFrom)}, 56 days before that date. I'm asking now so that there's time to prevent it, and I'd be grateful if you would open my case and start the assessment early.`,
        );
      if (needs) {
        lines.push("");
        lines.push("About my household:");
        lines.push(needs);
      }
      lines.push("");
      lines.push("Please:");
      if (eng) {
        lines.push("- accept my application and make inquiries (section 184);");
        if (r.homelessNow && (r.priority || r.maybePriority))
          lines.push(
            "- provide interim accommodation today (section 188). The test is only whether you have reason to believe I may be homeless, eligible and in priority need;",
          );
        lines.push("- assess my case and give me a written personal housing plan (section 189A);");
        lines.push(
          r.homelessNow
            ? "- take reasonable steps to help me secure accommodation (section 189B);"
            : "- take reasonable steps to help me keep my home or find another (section 195);",
        );
        lines.push("- give me any decision in writing, with reasons and my right to a review.");
      } else {
        lines.push("- accept my application and look into it;");
        if (r.homelessNow) lines.push("- tell me today where I can stay while you decide;");
        lines.push("- give me any decision in writing, with reasons and my right to a review.");
      }
      lines.push("");
      lines.push("Please reply with a reference number and the name of the officer dealing with my case.");
    }
    if (r.stage === "turned" && eng)
      lines.push(
        "\nIf I don't hear from you by the end of the next working day, I will make a formal complaint and seek legal advice.",
      );
    lines.push("");
    lines.push("Yours faithfully,");
    lines.push("[Your name]");
    lines.push("[Your phone number, and where you're staying]");
    msgs.push({
      id: "apply",
      title: r.stage === "turned" ? "Your application, after being turned away" : r.stage === "waiting" ? "Asking for the assessment and plan" : "Your application to the council",
      note: "Email it (most councils list a housing options or homelessness address), or read it out on the phone and then send it. Attach the notice or letter if there is one. Keep a copy.",
      text: lines.join("\n"),
    });
  }

  if (eng && r.stage === "decision" && r.decision) {
    const d = r.decision as Exclude<DecisionKind, "">;
    const reasons: Record<Exclude<DecisionKind, "">, string> = {
      nothomeless: "[Why it isn't reasonable for me to stay: abuse or violence, cost, condition, overcrowding, or that I'm only there on someone's goodwill.]",
      notpriority: "[How my health, disability or situation would affect me if I were homeless, compared with an ordinary person; who is treating me; evidence to follow.]",
      intentional: "[Why what happened wasn't deliberate: I couldn't afford the rent / I didn't know a key fact / I left because of abuse / the accommodation wasn't reasonable to keep.]",
      ineligible: "[My immigration status and documents. I am getting specialist advice.]",
      localconnection: "[Why I should stay in this area: where I've lived, work, family, schools, care, or the risk to me in the other area.]",
      ended: "[Why the duty shouldn't have ended: the reason given, and any warning I didn't get or offer that wasn't suitable.]",
      suitability: "[What's wrong with the accommodation: cost, size, condition, distance from work, school, care or support, health.]",
    };
    msgs.push({
      id: "review",
      title: "Asking for a review",
      note: `Send it${r.reviewBy ? ` by ${letterDate(r.reviewBy)}` : " within 21 days of the letter"}, by email, and keep the reply. A short request in time is enough; the reasons can follow once you've seen your file and had advice.`,
      text: `${to}

Subject: Request for a review under section 202, Housing Act 1996

Dear Sir or Madam,

I request a review of your decision${r.decisionOn ? ` dated ${letterDate(r.decisionOn)}` : ""} that ${DECISION_LABEL[d]}, under section 202 of the Housing Act 1996.

${reasons[d]}

I will send further reasons once I've seen my file and had advice. Please:
- send me a copy of my housing file, including the notes of my interviews and any medical or other evidence you relied on (UK GDPR, Article 15);
- ${r.interim === "yes" ? "continue" : "provide"} accommodation while the review is decided (section 188(3));
- tell me who is carrying out the review, and when to expect the decision.

If the reviewer is minded to confirm the decision despite an irregularity, I ask to be told and to have the chance to make representations, orally or in writing.

Yours faithfully,
[Your name]
[Your reference number]`,
    });
  }

  if (eng && r.stage === "offer") {
    const probs = r.problems.length ? r.problems.map((p) => `- ${PROBLEM_LABEL[p]}: [details]`).join("\n") : "- [What's wrong with it, and why it matters to your household]";
    msgs.push({
      id: "offer",
      title: r.offerKind === "final" ? "Accepting, and asking for a review of suitability" : "Taking it, and saying what's wrong",
      note:
        r.offerKind === "final"
          ? `Send it${r.reviewBy ? ` by ${letterDate(r.reviewBy)}` : " within 21 days of the offer"}. Accepting first keeps a roof over you while the review is decided.`
          : "Send it as soon as you've seen the place, with photos if it's in bad condition.",
      text: `${to}

Subject: ${r.offerKind === "final" ? "Accepting the offer, and requesting a review of suitability" : "Temporary accommodation: what's wrong, and a request to move"}

Dear Sir or Madam,

I accept the offer of [address]${r.offerOn ? `, made on ${letterDate(r.offerOn)}` : ""}${r.offerKind === "final" ? ", but I don't believe it is suitable for my household, and I request a review of its suitability under section 202 of the Housing Act 1996. I accept it so as not to be left without accommodation, without giving up my right to a review" : ". I'm accepting it so as not to be left without anywhere, but it isn't suitable for my household, and I ask you to move me to suitable accommodation as soon as possible"}.

What's wrong:
${probs}
${r.problems.includes("bandb") && (r.needs.includes("children") || r.needs.includes("pregnant")) ? `\nThis is B&B-type accommodation for a household with ${r.needs.includes("children") ? "children" : "a pregnant woman"}, which the Homelessness (Suitability of Accommodation) (England) Order 2003 allows only when nothing else is available and for no more than ${BANDB_WEEKS} weeks.\n` : ""}${r.problems.includes("far") ? "\nPlease explain why accommodation in your own district wasn't reasonably practicable (section 208).\n" : ""}
Please confirm you've received this and tell me what happens next.

Yours faithfully,
[Your name]
[Your reference number]`,
    });
  }

  return msgs;
}

export function homelessRule(r: HomelessRead): string {
  if (r.verdict === "offer-final" || r.verdict === "offer-temp") return "I take the roof, then I challenge it in writing.";
  if (r.verdict === "review") return "A no in writing has a 21-day clock. I ask for the review before it runs out.";
  return "I ask in writing, I get the answer in writing, and I don't take a conversation as a decision.";
}

const STAGE_SHORT: Record<Exclude<Stage, "">, string> = {
  soon: "about to lose my home",
  now: "homeless now",
  turned: "turned away by the council",
  waiting: "applied and waiting",
  offer: "offered accommodation",
  decision: "a decision letter",
};

const STATUS_WORD: Record<DutyStatus, string> = {
  owed: "owed now",
  likely: "likely owed",
  later: "later",
  ask: "ask",
  not: "not shown",
};

export function dutyWord(s: DutyStatus): string {
  return STATUS_WORD[s];
}

export function homelessSummary(r: HomelessRead, today = todayISO()): string {
  const lines: string[] = [];
  lines.push("LOSING YOUR HOME: WHAT DOES THE COUNCIL HAVE TO DO?");
  lines.push(`Read on ${letterDate(today)}. Where you are: ${STAGE_SHORT[r.stage]}.`);
  lines.push("");
  lines.push(homelessHeadline(r));
  lines.push("");
  lines.push(homelessBody(r));
  if (r.duties.length) {
    lines.push("");
    lines.push("WHAT THE COUNCIL OWES YOU");
    for (const d of r.duties) lines.push(`- ${d.label} (${STATUS_WORD[d.status]}; ${d.law}). ${d.what}`);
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
  lines.push(`Your line: ${homelessRule(r)}`);
  lines.push("");
  lines.push(
    r.region === "eng"
      ? "Not legal advice. From what you entered; rules for England in 2026. Free advice: Shelter (0808 800 4444), Citizens Advice."
      : "Not legal advice. A pointer only: the rules in Wales, Scotland and Northern Ireland differ from England's. Free advice: Shelter Cymru, Shelter Scotland, Housing Rights, Citizens Advice.",
  );
  return lines.join("\n");
}

const REGIONS: Region[] = ["eng", "wales", "scot", "ni"];
const STAGES: Stage[] = ["soon", "now", "turned", "waiting", "offer", "decision"];
const CAUSES: Cause[] = ["notice", "family", "relationship", "abuse", "mortgage", "social", "leaving", "other"];
const NEEDS: Need[] = ["pregnant", "children", "young", "careleaver", "abuse", "emergency", "health", "older", "institution"];
const STATUSES: Status[] = ["settled", "other"];
const TURNEDS: Turned[] = ["comeback", "notpriority", "intentional", "list", "noappt"];
const DECISIONS: DecisionKind[] = ["nothomeless", "notpriority", "intentional", "ineligible", "localconnection", "ended", "suitability"];
const OFFERS: OfferKind[] = ["temporary", "final"];
const PROBLEMS: Problem[] = ["far", "small", "cost", "bandb", "health", "condition"];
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

export function parseHomelessInputs(raw: unknown): HomelessInputs {
  if (!raw || typeof raw !== "object") return BLANK_HOMELESS;
  const r = raw as Record<string, unknown>;
  const date = (v: unknown) => (isISODate(str(v)) ? str(v) : "");
  return {
    region: oneOf(r.region, REGIONS),
    stage: oneOf(r.stage, STAGES),
    cause: oneOf(r.cause, CAUSES),
    leaveOn: date(r.leaveOn),
    needs: manyOf(r.needs, NEEDS),
    status: oneOf(r.status, STATUSES),
    turned: oneOf(r.turned, TURNEDS),
    applied: date(r.applied),
    plan: oneOf(r.plan, YNS) as YN,
    interim: oneOf(r.interim, YNS) as YN,
    decision: oneOf(r.decision, DECISIONS),
    decisionOn: date(r.decisionOn),
    offerKind: oneOf(r.offerKind, OFFERS),
    offerOn: date(r.offerOn),
    problems: manyOf(r.problems, PROBLEMS),
    council: str(r.council, 60),
  };
}

/**
 * The worked example: Dee, 34, renting privately in England with two children
 * (6 and 9). The landlord is selling and served a section 8 notice on ground
 * 1A; the date in it is about six weeks away. Dee went to the council two days
 * ago and was told to come back when there's a court date.
 */
export function homelessExample(today = todayISO()): HomelessInputs {
  return {
    region: "eng",
    stage: "turned",
    cause: "notice",
    leaveOn: addDaysISO(today, 40),
    needs: ["children"],
    status: "settled",
    turned: "comeback",
    applied: addDaysISO(today, -2),
    plan: "",
    interim: "",
    decision: "",
    decisionOn: "",
    offerKind: "",
    offerOn: "",
    problems: [],
    council: "",
  };
}
