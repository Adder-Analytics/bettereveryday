/**
 * The read behind "Support at School: Getting an EHC Plan, and When the
 * Council Says No" (/ehcp).
 *
 * A child is struggling at school, or out of it. The school says it's doing
 * what it can, or that an education, health and care (EHC) plan needs a
 * diagnosis, or that the child is "making progress", or that it has to spend
 * £6,000 first. The council says the child doesn't meet its threshold, or
 * goes quiet for months, or sends a draft plan full of "access to" and
 * "opportunities for". Most families take each of these as the answer. The
 * law says something else, and it's the same thing at every stage: the test is
 * low, the timetable is fixed, and a decision can be appealed to a tribunal
 * that finds for families in almost every case it decides.
 *
 * England only (Children and Families Act 2014 Part 3; the SEND Regulations
 * 2014; the SEND Code of Practice 0–25, 2015). The 2026 Schools White Paper
 * proposes narrowing EHC plans, but at December 2026 the consultation response
 * and bill hadn't been published and nothing had legal effect; reports say no
 * change to existing plans before 2030 (Schools Week, Special Needs Jungle,
 * law-firm briefings). ipsea.org.uk, gov.uk and legislation.gov.uk were blocked
 * from the sandbox, so this rests on council timelines and search summaries
 * that agreed, plus long-settled law:
 *
 *   - s.36(1): a parent, or a young person over compulsory school age, can ask
 *     the council for an EHC needs assessment directly. The school doesn't have
 *     to agree or make the request.
 *   - s.36(8): the council must assess if the child or young person *has or
 *     may have* special educational needs, and *it may be necessary* for
 *     provision to be made through a plan. Two "mays": no diagnosis, no
 *     minimum spend, no set period of SEN support and no local threshold
 *     written into the Act.
 *   - Reg 4–5: decide whether to assess within 6 weeks of the request. Reg 10:
 *     decide whether to issue a plan within 16 weeks. Reg 13: a draft, then at
 *     least 15 days to comment, ask for a meeting and name a school; the final
 *     plan within 20 weeks of the request, with a few exceptions (for example
 *     the school closed for four weeks or more). Council timelines (Surrey,
 *     Bromley, Norfolk, Warwickshire, Essex via the Ombudsman) agree.
 *   - s.39: the council must name the school the parent asks for in the plan
 *     unless it's unsuitable, or would be incompatible with others' efficient
 *     education or the efficient use of resources.
 *   - Code 9.69: provision must be detailed and specific, normally quantified
 *     (type, hours, frequency, who).
 *   - s.42: once in section F, the council must secure the provision. It's an
 *     absolute duty, not subject to the budget.
 *   - s.44 and reg 18–22: a review at least every 12 months; the council
 *     decides within 4 weeks of the meeting whether to keep, change or end the
 *     plan, and a final amended plan follows within 8 weeks of the proposed
 *     amendments: in practice 12 weeks from the meeting (a 2022 High Court
 *     ruling, [2022] EWHC 493 (Admin), per Browne Jacobson).
 *   - Reg 18: at a phase transfer (into reception, junior, secondary school),
 *     the amended plan naming the new school by 15 February in the year of the
 *     move; for a move from secondary to post-16, by 31 March.
 *   - Appeals to the First-tier Tribunal (SEND): against a refusal to assess, a
 *     refusal to issue, the contents of a plan (sections B, F and I), a decision
 *     not to amend after a review, and a decision to cease. Within 2 months of
 *     the decision letter, or 1 month after a mediation certificate if later.
 *     Before appealing (except about the school or type of school alone), you
 *     must contact a mediation adviser; if you don't want mediation the
 *     certificate is due within 3 working days, and mediation, if you do, within
 *     30 days. The council keeps a plan in place while an appeal against ending
 *     it is decided. **From memory, verify** the regulation numbers.
 *   - s.19 Education Act 1996: the council must arrange suitable full-time
 *     education for a child of compulsory school age who, because of illness,
 *     exclusion or otherwise, wouldn't otherwise get it.
 *   - Statistics: 718,800 children and young people with an EHC plan in January
 *     2026, up 12.5% from 638,700; 46.1% of new plans issued within 20 weeks in
 *     2025 (DfE, Education, health and care plans 2026). About 25,000 SEND
 *     appeals registered in 2024/25, up 18% (MoJ). In 2023/24, 11,007 of the
 *     11,157 appeals decided went the family's way (98.7%, parliamentary
 *     answer HL4797), and Schools Week reported in November 2026 that councils
 *     won 1.7% of appeals that reached a hearing.
 *
 * Wales (ALN Act 2018, IDPs), Scotland (ASL Act 2004, CSPs) and Northern Ireland
 * (statements) get a pointer, from memory: **verify**.
 *
 * Not legal advice. Pure data and functions, no React.
 */

import { addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";

export { isISODate, letterDate, todayISO };

export type Region = "" | "eng" | "wales" | "scot" | "ni";
export type Stage = "" | "start" | "waiting" | "refused" | "noissue" | "draft" | "final" | "delivery" | "review" | "transfer" | "cease";
export type Said = "diagnosis" | "progress" | "support" | "school" | "masking" | "age" | "panel";
export type Need = "communication" | "learning" | "semh" | "sensory";
export type Age = "" | "under5" | "school" | "post16";
export type Transfer = "" | "school" | "post16";
export type MoveWhen = "" | "coming" | "next";
export type Issue = "vague" | "school" | "missing" | "health";
export type YN = "" | "yes" | "no";

export type EhcpInputs = {
  region: Region;
  stage: Stage;
  age: Age;
  /** What the school or council said. */
  said: Said[];
  needs: Need[];
  /** Out of school, or on a reduced timetable. */
  outOfSchool: YN;
  /** When the assessment was asked for (ISO). */
  requestedOn: string;
  /** The date of the decision letter (ISO). */
  decisionOn: string;
  /** The date of the draft plan (ISO). */
  draftOn: string;
  /** The date of the annual review meeting (ISO). */
  reviewOn: string;
  transfer: Transfer;
  moveWhen: MoveWhen;
  issues: Issue[];
  child: string;
  school: string;
  council: string;
};

export const BLANK_EHCP: EhcpInputs = {
  region: "",
  stage: "",
  age: "",
  said: [],
  needs: [],
  outOfSchool: "",
  requestedOn: "",
  decisionOn: "",
  draftOn: "",
  reviewOn: "",
  transfer: "",
  moveWhen: "",
  issues: [],
  child: "",
  school: "",
  council: "",
};

/** Weeks the council has: to decide whether to assess, whether to issue, and to finish. */
export const ASSESS_WEEKS = 6;
export const ISSUE_WEEKS = 16;
export const FINAL_WEEKS = 20;
/** Days to comment on a draft. */
export const DRAFT_DAYS = 15;
/** Months to appeal from the decision letter. */
export const APPEAL_MONTHS = 2;
/** After an annual review meeting. */
export const REVIEW_DECIDE_WEEKS = 4;
export const REVIEW_FINAL_WEEKS = 12;

export const SAID_LABEL: Record<Said, string> = {
  diagnosis: "You need a diagnosis first",
  progress: "They're making progress, or doing fine academically",
  support: "The school has to try SEN support for longer, or spend £6,000 first",
  school: "The school has to make the request, or doesn't support it",
  masking: "They're fine in school (the problems are at home)",
  age: "They're too young, or too old (over 16)",
  panel: "They don't meet the council's criteria, or the panel said no",
};

/** Each claim beside what the law says. */
export const MYTH: Record<Said, string> = {
  diagnosis:
    "The test is whether your child has or may have special educational needs (s.36(8)). Needs, not labels: a diagnosis can help as evidence, but the Act doesn't require one, and a long wait for one is no reason to wait for an assessment.",
  progress:
    "Progress isn't the test. Needs can be in communication, behaviour, anxiety or sensory processing as well as learning, and a child keeping up only with a lot of help, or falling further behind their peers, may still need a plan.",
  support:
    "The Act sets no minimum spend, no £6,000 figure and no set number of terms of SEN support before an assessment. The council looks at what's been tried, but it can't refuse because a box hasn't been ticked.",
  school:
    "You can ask the council yourself (s.36(1)). The school doesn't have to agree, and the council must still decide within 6 weeks. It will ask the school for its view, which isn't a veto.",
  masking:
    "Needs that show at home count. Many children, often autistic children, hold it together at school and fall apart at the door; describe what you see, with dates, and what it costs them to get through the day.",
  age:
    "Plans run from birth to 25. Under-fives can be assessed (needs often show at nursery), and a young person in education or training can have a plan until 25. Over compulsory school age, they can ask for themselves.",
  panel:
    "A council can't add its own threshold to the Act's. A refusal to assess, whoever decided it, has to come in writing with a right of appeal, and families win almost every appeal the tribunal decides.",
};

/** The same answers, for a letter to the council. */
const MYTH_LETTER: Record<Said, string> = {
  diagnosis: "A diagnosis. The Act doesn't require one: the test is needs, not labels, and a diagnostic waiting list is no reason to delay.",
  progress: "Progress. That isn't the test. The progress made has depended on [...], and the gap with peers is [...]. Needs in communication, emotional wellbeing and behaviour count as much as attainment.",
  support: "Spending or time on SEN support. Neither the Act nor the Regulations set a minimum spend, a £6,000 figure or a period of SEN support before an assessment.",
  school: "The school's view. I am entitled to request an assessment myself under section 36(1), and the school's view is one piece of evidence, not a precondition.",
  masking: "Presentation at school. The difficulties at home are part of the evidence of need: [...]. The cost of holding it together at school is [...].",
  age: "Age. EHC plans cover children and young people from birth to 25.",
  panel: "Local criteria or a panel threshold. A council can't apply a threshold higher than the one in section 36(8).",
};

export const NEED_LABEL: Record<Need, string> = {
  communication: "Talking, understanding or getting on with others (including autism and speech and language)",
  learning: "Learning: reading, writing, maths, memory, keeping up",
  semh: "Anxiety, low mood, behaviour, or not coping with school",
  sensory: "Hearing, sight, physical needs or sensory processing",
};

const NEED_LETTER: Record<Need, string> = {
  communication: "communication and interaction",
  learning: "cognition and learning",
  semh: "social, emotional and mental health",
  sensory: "sensory and/or physical needs",
};

export const ISSUE_LABEL: Record<Issue, string> = {
  vague: "It's vague: \"access to\", \"opportunities for\", \"regular\", no hours or who",
  school: "It names the wrong school, or no school",
  missing: "Needs or support are missing (therapy, a reduced timetable, transport)",
  health: "Health or care needs aren't in it",
};

export type ClockStatus = "done" | "now" | "due" | "overdue" | "later" | "no";

export type ClockStep = {
  id: string;
  label: string;
  on: string;
  status: ClockStatus;
  what: string;
  law: string;
};

export type EhcpRead = {
  region: Region;
  stage: Exclude<Stage, "">;
  age: Age;
  said: Said[];
  needs: Need[];
  outOfSchool: boolean;
  requestedOn: string;
  decisionOn: string;
  draftOn: string;
  reviewOn: string;
  /** The 6-week, 16-week and 20-week dates, from the request (or from today if not sent yet). */
  assessBy: string;
  issueBy: string;
  finalBy: string;
  /** Last day to comment on a draft. */
  draftBy: string;
  /** Last day to appeal (2 months from the letter). */
  appealBy: string;
  appealDaysLeft: number | null;
  reviewDecideBy: string;
  reviewFinalBy: string;
  transfer: Transfer;
  moveWhen: MoveWhen;
  /** The phase-transfer deadline: 15 February, or 31 March for post-16. */
  transferBy: string;
  transferStarts: string;
  issues: Issue[];
  child: string;
  school: string;
  council: string;
  overdue: boolean;
  clock: ClockStep[];
};

function daysBetween(fromISO: string, toISO: string): number {
  const a = new Date(`${fromISO}T00:00:00`).getTime();
  const b = new Date(`${toISO}T00:00:00`).getTime();
  if (!Number.isFinite(a) || !Number.isFinite(b)) return 0;
  return Math.round((b - a) / 86_400_000);
}

export function ehcpReady(inp: EhcpInputs): boolean {
  if (!inp.region || !inp.stage) return false;
  if (inp.region !== "eng") return true;
  if (inp.stage === "transfer") return inp.transfer !== "" && inp.moveWhen !== "";
  return true;
}

/** The phase-transfer deadline for a move this coming September, or the one after. */
export function transferDates(today: string, transfer: Transfer, when: MoveWhen): { by: string; starts: string } {
  if (!transfer || !when) return { by: "", starts: "" };
  const [y, m] = today.split("-").map(Number);
  // "This coming September": if we're already in September or later, it's next year's.
  let year = m >= 9 ? y + 1 : y;
  if (when === "next") year += 1;
  const by = transfer === "post16" ? `${year}-03-31` : `${year}-02-15`;
  return { by, starts: `${year}-09-01` };
}

function timed(on: string, today: string): ClockStatus {
  if (!on) return "later";
  return on < today ? "overdue" : "due";
}

export function readEhcp(inp: EhcpInputs, today = todayISO()): EhcpRead | null {
  if (!ehcpReady(inp)) return null;
  const stage = inp.stage as Exclude<Stage, "">;
  const uniq = <T,>(a: T[]) => a.filter((x, i) => a.indexOf(x) === i);
  const base = isISODate(inp.requestedOn) ? inp.requestedOn : stage === "start" ? today : "";
  const assessBy = base ? addDaysISO(base, ASSESS_WEEKS * 7) : "";
  const issueBy = base ? addDaysISO(base, ISSUE_WEEKS * 7) : "";
  const finalBy = base ? addDaysISO(base, FINAL_WEEKS * 7) : "";
  const draftBy = isISODate(inp.draftOn) ? addDaysISO(inp.draftOn, DRAFT_DAYS) : "";
  const appealStage = stage === "refused" || stage === "noissue" || stage === "final" || stage === "cease";
  const appealBy = appealStage && isISODate(inp.decisionOn) ? addMonthsISO(inp.decisionOn, APPEAL_MONTHS) : "";
  const reviewDecideBy = stage === "review" && isISODate(inp.reviewOn) ? addDaysISO(inp.reviewOn, REVIEW_DECIDE_WEEKS * 7) : "";
  const reviewFinalBy = stage === "review" && isISODate(inp.reviewOn) ? addDaysISO(inp.reviewOn, REVIEW_FINAL_WEEKS * 7) : "";
  const t = stage === "transfer" ? transferDates(today, inp.transfer, inp.moveWhen) : { by: "", starts: "" };

  const r: EhcpRead = {
    region: inp.region,
    stage,
    age: inp.age,
    said: uniq(inp.said),
    needs: uniq(inp.needs),
    outOfSchool: inp.outOfSchool === "yes",
    requestedOn: isISODate(inp.requestedOn) ? inp.requestedOn : "",
    decisionOn: isISODate(inp.decisionOn) ? inp.decisionOn : "",
    draftOn: isISODate(inp.draftOn) ? inp.draftOn : "",
    reviewOn: isISODate(inp.reviewOn) ? inp.reviewOn : "",
    assessBy,
    issueBy,
    finalBy,
    draftBy,
    appealBy,
    appealDaysLeft: appealBy ? daysBetween(today, appealBy) : null,
    reviewDecideBy,
    reviewFinalBy,
    transfer: inp.transfer,
    moveWhen: inp.moveWhen,
    transferBy: t.by,
    transferStarts: t.starts,
    issues: uniq(inp.issues),
    child: inp.child.trim(),
    school: inp.school.trim(),
    council: inp.council.trim(),
    overdue: false,
    clock: [],
  };
  r.clock = clockOf(r, today);
  r.overdue = r.clock.some((c) => c.status === "overdue");
  return r;
}

function clockOf(r: EhcpRead, today: string): ClockStep[] {
  if (r.region !== "eng") return [];
  const s = r.stage;
  const steps: ClockStep[] = [];
  const assessment = s === "start" || s === "waiting" || s === "refused" || s === "noissue" || s === "draft";
  if (assessment) {
    steps.push({
      id: "request",
      label: s === "start" ? "You ask the council for an assessment" : "You asked for an assessment",
      on: s === "start" ? today : r.requestedOn,
      status: s === "start" ? "now" : "done",
      what: "In writing, to the council's SEN team. You don't need the school's agreement, a diagnosis or a form.",
      law: "Children and Families Act 2014 s.36(1)",
    });
    steps.push({
      id: "assess",
      label: "The council decides whether to assess",
      on: s === "refused" && r.decisionOn ? r.decisionOn : r.assessBy,
      status: s === "refused" ? "no" : s === "start" ? "later" : s === "waiting" ? timed(r.assessBy, today) : "done",
      what:
        s === "refused"
          ? "It said no. That decision can be appealed, and the test it had to apply is low: may have SEN, may need a plan."
          : "Within 6 weeks of your request, and it must tell you either way, in writing.",
      law: "s.36(8); SEND Regulations 2014 reg 4–5",
    });
    if (s !== "refused") {
      steps.push({
        id: "issue",
        label: "The council decides whether to issue a plan",
        on: s === "noissue" && r.decisionOn ? r.decisionOn : r.issueBy,
        status: s === "noissue" ? "no" : s === "draft" ? "done" : "later",
        what:
          s === "noissue"
            ? "It assessed and said no plan. That can be appealed too."
            : "Within 16 weeks of your request, after advice from the school, an educational psychologist, health and social care, and you.",
        law: "SEND Regulations 2014 reg 10",
      });
    }
    if (s !== "refused" && s !== "noissue") {
      steps.push({
        id: "draft",
        label: "A draft plan: 15 days to comment and name a school",
        on: r.draftBy,
        status: s === "draft" ? timed(r.draftBy, today) : "later",
        what: "Ask for hours, who and how often in section F; name the school you want; ask for a meeting if you'd like one.",
        law: "reg 13; s.38–39; Code of Practice 9.69",
      });
      steps.push({
        id: "final",
        label: "The final plan",
        on: r.finalBy,
        status: s === "draft" && r.finalBy && r.finalBy < today ? "overdue" : "later",
        what: "Within 20 weeks of your request. Sections B, F and I can then be appealed.",
        law: "reg 13(2)",
      });
    }
    // Waiting: mark the 16 and 20 weeks overdue once passed.
    if (s === "waiting") {
      for (const st of steps) if ((st.id === "issue" || st.id === "final") && st.on && st.on < today) st.status = "overdue";
    }
  }
  if (s === "final" || s === "cease") {
    steps.push({
      id: "letter",
      label: s === "final" ? "The final plan" : s === "cease" ? "The letter saying the plan will end" : "The decision letter",
      on: r.decisionOn,
      status: "done",
      what: "Keep it. The appeal deadline runs from its date.",
      law: "SEND Regulations 2014 reg 43",
    });
  }
  if (s === "refused" || s === "noissue" || s === "final" || s === "cease") {
    steps.push({
      id: "mediation",
      label: "Contact a mediation adviser",
      on: today,
      status: "now",
      what:
        s === "final"
          ? "Needed before appealing sections B or F. Not needed if you're only appealing the school named in section I. Say whether you want mediation; if not, the certificate is due within 3 working days."
          : "The letter names one. Say whether you want mediation; if not, the certificate is due within 3 working days. Mediation, if you want it, within 30 days.",
      law: "Children and Families Act 2014 s.55",
    });
    steps.push({
      id: "appeal",
      label: "Appeal to the SEND Tribunal",
      on: r.appealBy,
      status: timed(r.appealBy, today),
      what: r.appealBy && r.appealBy < today
        ? "Two months from the letter have passed. If a mediation certificate came within the last month you're still in time; otherwise the tribunal can accept a late appeal if you explain why. Lodge it now."
        : "Two months from the date of the letter, or one month from the mediation certificate, whichever is later. It's free, by form SEND35, and a short appeal in time keeps the right.",
      law: "s.51; reg 43",
    });
  }
  if (s === "review") {
    steps.push({
      id: "meeting",
      label: "The annual review meeting",
      on: r.reviewOn,
      status: "done",
      what: "The school sends the report to the council within 2 weeks.",
      law: "Children and Families Act 2014 s.44; reg 18–20",
    });
    steps.push({
      id: "decide",
      label: "The council decides: keep, change or end the plan",
      on: r.reviewDecideBy,
      status: timed(r.reviewDecideBy, today),
      what: "Within 4 weeks of the meeting, in writing. A decision not to change it can be appealed.",
      law: "reg 20",
    });
    steps.push({
      id: "amended",
      label: "The final amended plan",
      on: r.reviewFinalBy,
      status: timed(r.reviewFinalBy, today),
      what: "Proposed changes first, 15 days for you to comment, then the final plan within 8 weeks of the proposed changes: 12 weeks from the meeting at most.",
      law: "reg 22; [2022] EWHC 493 (Admin)",
    });
  }
  if (s === "transfer") {
    steps.push({
      id: "treview",
      label: "A review that looks at the move",
      on: "",
      status: "now",
      what: "Ideally in the year before the move; at the latest early in the autumn term of the year of the move. Name the schools you're considering.",
      law: "reg 18; SEND Code of Practice, chapter 9",
    });
    steps.push({
      id: "named",
      label: r.transfer === "post16" ? "The amended plan naming the college or sixth form" : "The amended plan naming the new school",
      on: r.transferBy,
      status: timed(r.transferBy, today),
      what:
        r.transfer === "post16"
          ? "By 31 March before a September move from school to post-16."
          : "By 15 February before a September move: into reception, junior, middle or secondary school.",
      law: "SEND Regulations 2014 reg 18",
    });
    steps.push({
      id: "starts",
      label: "The move",
      on: r.transferStarts,
      status: "later",
      what: "If the named school is wrong, an appeal takes months; the earlier the plan is final, the more time there is.",
      law: "reg 18",
    });
  }
  return steps;
}

/** Calm, plain status words. */
export function clockWord(s: ClockStatus): string {
  return { done: "done", now: "now", due: "due", overdue: "overdue", later: "later", no: "said no" }[s];
}

const STAGE_SHORT: Record<Exclude<Stage, "">, string> = {
  start: "the school says it's doing what it can, and there's no plan",
  waiting: "you've asked for an assessment and you're waiting",
  refused: "the council refused to assess",
  noissue: "the council assessed and refused a plan",
  draft: "you have a draft plan",
  final: "you have a final plan you disagree with",
  delivery: "the support in the plan isn't happening",
  review: "the annual review happened and the plan hasn't been updated",
  transfer: "your child is moving school",
  cease: "the council wants to end the plan",
};

const childRef = (r: EhcpRead) => r.child || "your child";
const councilRef = (r: EhcpRead) => r.council || "the council";

export function ehcpHeadline(r: EhcpRead): string {
  if (r.region === "wales") return "In Wales it's an IDP, under the ALN Act: ask the school or council in writing";
  if (r.region === "scot") return "In Scotland it's additional support for learning: ask in writing, and know the tribunal";
  if (r.region === "ni") return "In Northern Ireland it's still a statement: ask the Education Authority in writing";
  switch (r.stage) {
    case "start":
      return "Ask the council yourself, in writing: the test is that your child may need a plan";
    case "waiting":
      return r.overdue ? "The council is past its deadline: chase it in writing" : "The council has a fixed timetable: here are your dates";
    case "refused":
      return r.appealDaysLeft !== null && r.appealDaysLeft < 0 ? "The two months have passed: appeal now and explain, or ask again" : "A refusal to assess can be appealed, and the test it had to meet is low";
    case "noissue":
      return r.appealDaysLeft !== null && r.appealDaysLeft < 0 ? "The two months have passed: appeal now and explain, or ask again" : "A refusal to issue a plan can be appealed: start the clock now";
    case "draft":
      return "You have 15 days: make section F specific and name the school";
    case "final":
      return "Sections B, F and I can be appealed: two months from the plan";
    case "delivery":
      return "What's in section F is owed, whatever the budget: write to the council";
    case "review":
      return r.overdue ? "The council is late with the review: chase it in writing" : "After the review the council has 4 weeks to decide, and 12 to finish";
    case "transfer":
      return r.overdue
        ? "The deadline for naming the new school has passed: push now"
        : `The new school has to be in the plan by ${letterDate(r.transferBy)}`;
    case "cease":
      return "Appeal, and the plan stays in place while the tribunal decides";
  }
}

export function ehcpBody(r: EhcpRead): string {
  if (r.region === "wales")
    return "Wales replaced statements and EHC plans with individual development plans (IDPs) under the Additional Learning Needs and Education Tribunal (Wales) Act 2018. Most are made by the school; the council makes them for children with more complex needs, or if you ask it to reconsider. Ask the school's ALNCo in writing whether your child has additional learning needs: a decision has to come in writing, and it can be challenged and then taken to the Education Tribunal for Wales. SNAP Cymru gives free advice. This tool's dates are England's, so they're not shown.";
  if (r.region === "scot")
    return "Scotland uses the Education (Additional Support for Learning) (Scotland) Act 2004. Every child who needs extra support to learn is entitled to it; a co-ordinated support plan (CSP) is for children with complex needs who need support from more than one agency. You can ask the council in writing to assess whether your child needs a CSP. Refusals can go to the Additional Support Needs Tribunal; other disagreements go to mediation or independent adjudication. Enquire, the national advice service, can help. This tool's dates are England's, so they're not shown.";
  if (r.region === "ni")
    return "Northern Ireland still uses statements of special educational needs, made by the Education Authority, with a reformed framework under the SEND Act (NI) 2016 being brought in. You can ask the EA in writing for a statutory assessment, and refusals can be appealed to the Special Educational Needs and Disability Tribunal (SENDIST). SENAC and the Children's Law Centre give free advice. This tool's dates are England's, so they're not shown.";
  const c = childRef(r);
  const co = councilRef(r);
  switch (r.stage) {
    case "start":
      return `You don't need the school to ask, a diagnosis, or a set amount spent first. The Children and Families Act says ${co} must carry out an EHC needs assessment if ${c} has or may have special educational needs and may need provision through a plan. A letter from you starts a fixed timetable: a decision on assessing within 6 weeks, on a plan within 16, and the final plan within 20. If the answer is no, it has to come in writing, and it can be appealed.`;
    case "waiting":
      return r.requestedOn
        ? r.overdue
          ? `You asked on ${letterDate(r.requestedOn)}. ${co[0].toUpperCase() + co.slice(1)} has missed at least one of its legal deadlines (6 weeks to decide on assessing, 16 to decide on a plan, 20 for the final plan). Fewer than half of plans arrive on time, but late isn't lawful: a short letter naming the deadline, then a complaint to the Local Government and Social Care Ombudsman, usually moves things.`
          : `You asked on ${letterDate(r.requestedOn)}. ${co[0].toUpperCase() + co.slice(1)} must decide whether to assess by ${letterDate(r.assessBy)}, whether to issue a plan by ${letterDate(r.issueBy)}, and send the final plan by ${letterDate(r.finalBy)}. Each "no" comes in writing and can be appealed. Use the wait to collect evidence: what you see at home, school reports, anything from health.`
        : "The council's timetable runs from the day it received your request: 6 weeks to decide whether to assess, 16 to decide on a plan, 20 for the final plan. Add the date you asked to see yours.";
    case "refused":
      return `The council had to assess if ${c} may have special educational needs and may need a plan: two "mays", a low bar. Refusals often rest on things the Act doesn't ask for: a diagnosis, a set spend, more time on SEN support, or a local threshold. You can ask it to think again, but that doesn't stop the clock: you have two months from the letter to appeal to the SEND Tribunal, which decided almost every appeal in families' favour in the latest figures. First, contact the mediation adviser named in the letter for a certificate.`;
    case "noissue":
      return `After an assessment, councils issue a plan in more than nine cases in ten. When one doesn't, the question for the tribunal is whether ${c}'s needs can reasonably be met from what the school normally provides, or whether the provision has to be secured through a plan. The assessment reports are your evidence: look for recommendations the school can't deliver without extra help. Two months from the letter to appeal, after contacting the mediation adviser.`;
    case "draft":
      return `This is the cheapest moment to fix the plan. Whatever ends up in section F, the council must secure; whatever is vague ("access to", "opportunities for", "regular support"), it can't be held to. Ask for each piece of support to say what, how much, how often and who delivers it. Name the school you want in section I: the council has to name it unless it's unsuitable or the cost or effect on others rules it out. You can ask for a meeting. The final plan is due within 20 weeks of your request.`;
    case "final":
      return `You can appeal section B (needs), section F (provision) and section I (the school), or the plan as a whole. Two months from the date on the plan, after contacting a mediation adviser, unless you're only appealing the school. The tribunal can also make recommendations on health and social care. Families win almost every appeal the tribunal decides, and many councils concede before a hearing.`;
    case "delivery":
      return `Once support is in section F of the plan, ${co} must secure it (s.42). It's an absolute duty: lack of money, staff or a therapist isn't a defence, and it can't be passed to the school. Write to the council's SEN team, list what's missing since when, ask for it to start within a set time and for the missed support to be made up, and say what you'll do next: a complaint, then the Ombudsman, or a solicitor's letter.`;
    case "review":
      return r.reviewOn
        ? `The review meeting was on ${letterDate(r.reviewOn)}. ${co[0].toUpperCase() + co.slice(1)} had to tell you within 4 weeks (by ${letterDate(r.reviewDecideBy)}) whether it will keep, change or end the plan, and if it's changing it, the final amended plan is due within 12 weeks of the meeting (by ${letterDate(r.reviewFinalBy)}). If it decides to keep the plan unchanged when it shouldn't, that decision can be appealed.`
        : "After a review meeting the council has 4 weeks to decide whether to keep, change or end the plan, and if it's changing it, the final amended plan is due within 12 weeks of the meeting. Add the meeting date to see yours.";
    case "transfer":
      return r.transfer === "post16"
        ? `For a move from school to a college or sixth form, the amended plan naming the new placement has to be final by 31 March before the September start: ${letterDate(r.transferBy)} for you. Ask for the review now, name your preference in writing, and visit. If the plan names somewhere unsuitable, an appeal takes months, so every week matters.`
        : `For a move into reception, junior, middle or secondary school, the amended plan naming the new school has to be final by ${letterDate(r.transferBy)}. Children with plans don't go through normal admissions; the council names the school, and must name the one you ask for unless it's unsuitable or the cost or effect on others rules it out. Name your preference in writing now.`;
    case "cease":
      return `A council can end a plan only if it's no longer necessary for the provision to be secured through one, or the young person has left education or training. "Making progress" isn't enough if the progress depends on the plan. Appeal within two months of the letter (after contacting the mediation adviser), and the council has to keep the plan in place while the appeal is decided.`;
  }
}

export type Tile = { label: string; value: string; note: string };

export function tilesOf(r: EhcpRead, today: string): Tile[] {
  if (r.region !== "eng") return [];
  const days = (on: string) => {
    const n = daysBetween(today, on);
    return n < 0 ? `${-n} days late` : n === 0 ? "Today" : `${n} days`;
  };
  const t: Tile[] = [];
  if (r.appealBy) {
    t.push({ label: "To appeal", value: days(r.appealBy), note: `Last day ${letterDate(r.appealBy)}, two months from the letter.` });
    t.push({ label: "Certificate", value: "3 working days", note: "From telling the mediation adviser you don't want mediation." });
    t.push({ label: "Families win", value: "98%", note: "Of appeals the tribunal decided in 2023/24, at least in part." });
    return t;
  }
  if (r.stage === "start" || r.stage === "waiting") {
    if (r.assessBy) t.push({ label: "Decision on assessing", value: days(r.assessBy), note: `By ${letterDate(r.assessBy)}: 6 weeks.` });
    if (r.issueBy) t.push({ label: "Decision on a plan", value: days(r.issueBy), note: `By ${letterDate(r.issueBy)}: 16 weeks.` });
    if (r.finalBy) t.push({ label: "Final plan", value: days(r.finalBy), note: `By ${letterDate(r.finalBy)}: 20 weeks.` });
    return t;
  }
  if (r.stage === "draft" && r.draftBy) {
    t.push({ label: "To comment", value: days(r.draftBy), note: `By ${letterDate(r.draftBy)}: 15 days from the draft.` });
    if (r.finalBy) t.push({ label: "Final plan", value: days(r.finalBy), note: `By ${letterDate(r.finalBy)}: 20 weeks from the request.` });
    return t;
  }
  if (r.stage === "review" && r.reviewDecideBy) {
    t.push({ label: "Decision", value: days(r.reviewDecideBy), note: `By ${letterDate(r.reviewDecideBy)}: 4 weeks from the meeting.` });
    t.push({ label: "Amended plan", value: days(r.reviewFinalBy), note: `By ${letterDate(r.reviewFinalBy)}: 12 weeks from the meeting.` });
    return t;
  }
  if (r.stage === "transfer" && r.transferBy) {
    t.push({ label: "School named", value: days(r.transferBy), note: `By ${letterDate(r.transferBy)}.` });
    t.push({ label: "The move", value: days(r.transferStarts), note: "Early September." });
  }
  return t;
}

export type Step = { title: string; body: string };

export function stepsOf(r: EhcpRead): Step[] {
  if (r.region !== "eng") {
    return [
      { title: "Ask in writing", body: `An email to ${r.region === "ni" ? "the Education Authority" : "the school's additional learning needs lead or the council"}, asking for an assessment or a decision. Keep a copy.` },
      { title: "Get every decision on paper", body: "With reasons, so it can be challenged. Note the date it arrives." },
      { title: "Get free advice early", body: r.region === "wales" ? "SNAP Cymru." : r.region === "scot" ? "Enquire, and Let's Talk ASN for tribunal help." : "SENAC or the Children's Law Centre." },
    ];
  }
  const s: Step[] = [];
  const co = councilRef(r);
  switch (r.stage) {
    case "start":
      s.push({ title: "Send the request today", body: `The letter below, by email to ${co}'s SEN team. Ask for an acknowledgement with the date received: the 6 weeks run from it.` });
      s.push({ title: "Attach what you have", body: "School reports, any letters from health, a page of what you see at home with examples. Not having a diagnosis doesn't stop you." });
      s.push({ title: "Tell the school", body: "Copy the SENCo in. Ask them to send the council what support has been tried and how it went; it helps, but it isn't a veto." });
      s.push({ title: "Find your SENDIASS", body: "Every council area has a free, impartial SEND information and advice service. IPSEA gives free legal advice." });
      break;
    case "waiting":
      if (r.overdue) {
        s.push({ title: "Send the chase letter", body: "It names the deadline that's passed and asks for the decision within 10 working days." });
        s.push({ title: "Then complain", body: "Through the council's complaints process; if that doesn't fix it, the Local Government and Social Care Ombudsman, which regularly finds councils at fault for delay and orders a remedy." });
      } else {
        s.push({ title: "Put the dates in your calendar", body: "Below. Chase the day after any date that passes in silence." });
        s.push({ title: "Give the council your view", body: "You're entitled to give your own advice and information. Write it down: a typical day, what goes wrong, what has helped, what you want for your child." });
      }
      s.push({ title: "Ask who's being consulted", body: "An educational psychologist must give advice, and so must health and social care. Ask for copies of all the advice when it's in." });
      break;
    case "refused":
    case "noissue":
      s.push({ title: "Contact the mediation adviser this week", body: "The name is in the letter. Say you intend to appeal and whether you want mediation. If not, ask for the certificate." });
      if (r.appealDaysLeft !== null && r.appealDaysLeft < 0)
        s.push({ title: "Lodge the appeal now, with a reason it's late", body: "Form SEND35, free. Say in a few lines why it's late (illness, waiting on the council, not being told). Or make a fresh request instead, if things have changed." });
      else
        s.push({ title: "Lodge the appeal in time", body: `Form SEND35, free, online or by post, by ${r.appealBy ? letterDate(r.appealBy) : "two months from the letter"}. A short appeal in time keeps the right; evidence comes later.` });
      s.push({ title: "Ask the council to think again, alongside", body: "The letter below sets the law beside its reasons. Many councils concede once an appeal is lodged; don't wait for an answer before appealing." });
      s.push({ title: "Get free legal advice", body: "IPSEA's advice line, your local SENDIASS, or a solicitor (legal aid can cover advice on SEND appeals, depending on means)." });
      break;
    case "draft":
      s.push({ title: "Go through section F line by line", body: "For each piece of support: what is it, how many hours, how often, who delivers it (and how qualified). Strike out \"access to\", \"opportunities for\", \"regular\" and \"as needed\"." });
      s.push({ title: "Check section B against the reports", body: "Every need in the professional advice should be in B, and every need in B should have provision in F." });
      s.push({ title: "Name the school", body: "In writing, within the 15 days. Contact the school too. If you want a specialist or independent school, say why." });
      s.push({ title: "Send your comments before the deadline", body: `By ${r.draftBy ? letterDate(r.draftBy) : "15 days from the draft"}. Ask for a meeting if it would help.` });
      break;
    case "final":
      s.push({ title: "Decide what you're appealing", body: "B (needs), F (support), I (school), or all three. If it's only I, you don't need a mediation certificate." });
      s.push({ title: "Contact the mediation adviser", body: "If you're appealing B or F. Ask for the certificate if you don't want mediation." });
      s.push({ title: "Lodge the appeal", body: `Form SEND35, by ${r.appealBy ? letterDate(r.appealBy) : "two months from the date on the plan"}. You can ask the tribunal to consider health and care recommendations too.` });
      s.push({ title: "Keep the plan working meanwhile", body: "The plan as it stands is still owed, so make sure what's in F is happening." });
      break;
    case "delivery":
      s.push({ title: "List what's missing", body: "From section F: each piece of support, what the plan says, what's actually happened, since when." });
      s.push({ title: "Write to the council, not just the school", body: "The duty is the council's. The letter below gives it a date to put things right." });
      s.push({ title: "Complain if nothing changes", body: "The council's complaints process, then the Local Government and Social Care Ombudsman, which can recommend payment for lost provision. A solicitor can send a pre-action letter for judicial review." });
      break;
    case "review":
      s.push({ title: "Ask for the decision in writing", body: "Keep, change or end. If it's late, the letter below chases it." });
      s.push({ title: "If it says no changes, consider appealing", body: "A decision not to amend after a review can go to the tribunal, within two months." });
      s.push({ title: "Check the proposed changes as you would a draft", body: "Fifteen days to comment, and section F must still be specific." });
      break;
    case "transfer":
      s.push({ title: "Visit and choose", body: "Look at the schools you'd consider, including specialist ones. Ask how they'd meet section F." });
      s.push({ title: "Name your preference in writing now", body: "The letter below asks for the review and names the school, so nothing waits for the deadline." });
      s.push({ title: "Diarise the deadline", body: `${r.transferBy ? letterDate(r.transferBy) : "15 February"}. If the plan isn't final by then, complain straight away; if it names the wrong school, appeal section I.` });
      break;
    case "cease":
      s.push({ title: "Contact the mediation adviser", body: "Ask for the certificate, or mediation if you think it would help." });
      s.push({ title: "Appeal in time", body: `By ${r.appealBy ? letterDate(r.appealBy) : "two months from the letter"}. The plan stays in place until the appeal is decided.` });
      s.push({ title: "Collect evidence the support is still needed", body: "What happens when it's withdrawn, recent reports, how much of the progress depends on the plan." });
      break;
  }
  if (r.outOfSchool) {
    const hasPlan = r.stage === "delivery" || r.stage === "review" || r.stage === "transfer" || r.stage === "cease" || r.stage === "final";
    s.push({
      title: hasPlan ? "Ask for full-time education now" : "Ask for education now, not after the plan",
      body: `If your child isn't in school or is on a part-time timetable, the council must arrange suitable full-time education (s.19 Education Act 1996). ${hasPlan ? "That's on top of the plan, and a part-time timetable should be short and agreed, never the default." : "That duty doesn't wait for an EHC plan."} A second letter below asks for it.`,
    });
  }
  return s;
}

export function checksOf(r: EhcpRead): string[] {
  if (r.region !== "eng")
    return [
      "England's system (EHC plans, the 20-week timetable, the SEND Tribunal) doesn't apply where you are, so treat England-based advice online with care.",
      "Whatever the system, decisions about support come in writing and can be challenged: ask for reasons every time.",
    ];
  const c: string[] = [];
  if (r.stage === "start" || r.stage === "refused" || r.stage === "waiting") {
    for (const s of r.said) c.push(`"${SAID_LABEL[s]}": ${MYTH[s]}`);
  }
  if (r.appealDaysLeft !== null && r.appealDaysLeft < 0)
    c.push("Out of time? The tribunal can accept a late appeal if it's fair to, so lodge it with a short explanation of why. Or make a fresh request, especially if things have changed: it gets a new decision, with a new right of appeal.");
  c.push("The 2026 Schools White Paper proposes narrowing who gets an EHC plan, but none of it is law yet. The Children and Families Act 2014 and the 2014 Regulations apply in full, and the government has said existing plans won't change before 2030.");
  if (r.stage === "refused" || r.stage === "noissue" || r.stage === "final" || r.stage === "cease")
    c.push("Asking the council to reconsider doesn't pause the appeal deadline. Lodge the appeal anyway; you can withdraw it if the council changes its mind.");
  if (r.stage === "draft" || r.stage === "final") {
    if (r.issues.includes("vague")) c.push("\"Access to a speech and language therapist\" means nothing enforceable. \"One hour a week of direct speech and language therapy from a qualified therapist, plus a 20-minute daily programme delivered by a trained teaching assistant\" does.");
    if (r.issues.includes("school")) c.push("Section I can be appealed without a mediation certificate. If you want a mainstream school, the council has to name one unless that's incompatible with others' efficient education and there's nothing reasonable it can do about it (s.33).");
    if (r.issues.includes("missing")) c.push("Speech and language therapy that educates or trains is usually educational provision and belongs in section F, where it's enforceable, not in the health section.");
    if (r.issues.includes("health")) c.push("The tribunal can make recommendations on the health and social care sections when you appeal B, F or I. They aren't binding, but the body has to respond in writing.");
  }
  if (r.age === "under5") c.push("Under-fives can have an EHC plan, and reviews should be considered every 3 to 6 months at that age, because needs change fast.");
  if (r.age === "post16") c.push("Once a young person is over compulsory school age (the end of the school year they turn 16), the rights are theirs: they can ask, agree and appeal themselves, with a parent's help if they want it. Plans can run to 25 while they're in education or training.");
  c.push("Keep a log: dates, who you spoke to, what was said. Copy every phone call into an email afterwards (\"to confirm what we discussed...\").");
  return c;
}

export type DateLine = { on: string; title: string; body: string };

export function remindersOf(r: EhcpRead, today: string): DateLine[] {
  if (r.region !== "eng") return [];
  const d: DateLine[] = [];
  const add = (on: string, title: string, body: string) => {
    if (on && on >= today) d.push({ on, title, body });
  };
  if (r.stage === "start" || r.stage === "waiting") {
    add(r.assessBy, "Council's decision on assessing due", "6 weeks from the request. If nothing's arrived, send the chase letter tomorrow.");
    add(r.issueBy, "Council's decision on a plan due", "16 weeks from the request. Ask for copies of all the advice.");
    add(r.finalBy, "Final plan due", "20 weeks from the request.");
  }
  if (r.stage === "draft") add(r.draftBy, "Last day to comment on the draft plan", "Send your comments and name the school before today ends.");
  if (r.appealBy) {
    add(addDaysISO(today, 7), "Mediation certificate", "If you haven't heard from the mediation adviser, chase: the certificate is due within 3 working days of asking.");
    add(r.appealBy, "Last day to appeal to the SEND Tribunal", "Two months from the letter, or one month from the mediation certificate if that's later.");
  }
  if (r.stage === "review") {
    add(r.reviewDecideBy, "Council's decision after the review due", "4 weeks from the meeting: keep, change or end.");
    add(r.reviewFinalBy, "Final amended plan due", "12 weeks from the meeting.");
  }
  if (r.stage === "transfer") add(r.transferBy, "New school must be named in the plan", "If the final amended plan hasn't arrived, complain today.");
  if (r.stage === "delivery") add(addDaysISO(today, 14), "Council's reply on the missing support", "If nothing has changed, make a formal complaint.");
  return d.sort((a, b) => (a.on < b.on ? -1 : a.on > b.on ? 1 : 0));
}

export type Message = { id: string; title: string; note: string; text: string };

const BLANK = "[...]";

function sign(): string {
  return "Yours faithfully,\n\n[Your name]\n[Your address]\n[Your phone and email]";
}

function head(r: EhcpRead, subject: string): string {
  const who = r.child || "[child's name]";
  return [
    `To: ${r.council ? `${r.council} SEN team` : "[Council] SEN team"}`,
    `Date: ${letterDate(todayISO())}`,
    "",
    `Re: ${who}, date of birth [date of birth]${r.school && r.stage !== "draft" && r.stage !== "transfer" ? `, ${r.school}` : ""}`,
    subject,
    "",
    "Dear SEN team,",
    "",
    "",
  ].join("\n");
}

export function messagesOf(r: EhcpRead): Message[] {
  if (r.region !== "eng") return [];
  const who = r.child || "my child";
  const Who = r.child || "My child";
  const m: Message[] = [];
  const needsLine = r.needs.length
    ? `${Who} has needs in ${r.needs.map((n) => NEED_LETTER[n]).join(", ").replace(/, ([^,]*)$/, " and $1")}. In particular: ${BLANK}`
    : `${Who}'s difficulties include: ${BLANK}`;

  if (r.stage === "start") {
    m.push({
      id: "request",
      title: "The request for an assessment",
      note: "Fill in the brackets with plain examples. Short is fine: the law asks whether needs may exist, so you don't have to prove them.",
      text:
        head(r, "Request for an EHC needs assessment under section 36 of the Children and Families Act 2014") +
        [
          `I am writing as ${who === "my child" ? "the parent of my child" : `${who}'s parent`} to request an education, health and care needs assessment under section 36(1) of the Children and Families Act 2014.`,
          "",
          needsLine,
          "",
          `Support tried so far: ${BLANK}. Despite this: ${BLANK}.`,
          "",
          `I believe ${who} has or may have special educational needs, and that it may be necessary for special educational provision to be made in accordance with an EHC plan, which is the test in section 36(8). No diagnosis, minimum level of spending or set period of SEN support is required by the Act.`,
          "",
          "Please confirm the date you received this request. I understand you must tell me whether you will carry out an assessment within 6 weeks of that date (regulations 4 and 5 of the SEND Regulations 2014), and that a decision not to assess must be in writing with reasons and my right of appeal.",
          "",
          "I attach: [school reports / letters from health / my notes]. I would like to contribute my own views and information to the assessment.",
          "",
          sign(),
        ].join("\n"),
    });
  }

  if (r.stage === "waiting") {
    const late =
      r.finalBy && r.finalBy < todayISO()
          ? `the final plan was due by ${letterDate(r.finalBy)}, 20 weeks after my request (regulation 13(2))`
          : r.issueBy && r.issueBy < todayISO()
            ? `your decision on whether to issue a plan was due by ${letterDate(r.issueBy)}, 16 weeks after my request (regulation 10)`
            : r.assessBy && r.assessBy < todayISO()
              ? `your decision on whether to assess was due by ${letterDate(r.assessBy)}, 6 weeks after my request (regulations 4 and 5)`
              : "";
    m.push({
      id: "chase",
      title: late ? "The chase letter" : "If a deadline passes: the chase letter",
      note: late ? "Send it now. If there's no proper reply in 10 working days, make a formal complaint." : "Ready for the day after a deadline passes in silence.",
      text:
        head(r, "EHC needs assessment: statutory timescale") +
        [
          `I requested an EHC needs assessment for ${who} on ${r.requestedOn ? letterDate(r.requestedOn) : BLANK}.`,
          "",
          late
            ? `Under the SEND Regulations 2014, ${late}. I have not received it.`
            : `Under the SEND Regulations 2014, [your decision on whether to assess was due within 6 weeks / your decision on whether to issue a plan was due within 16 weeks / the final plan was due within 20 weeks] of my request. I have not received it.`,
          "",
          `Please send it within 10 working days, with a named contact and an explanation of the delay. If I don't hear by then, I will make a formal complaint and, if necessary, refer the matter to the Local Government and Social Care Ombudsman.`,
          "",
          `Please also send me copies of all the advice and information gathered so far.`,
          "",
          sign(),
        ].join("\n"),
    });
  }

  if (r.stage === "refused" || r.stage === "noissue" || r.stage === "final" || r.stage === "cease") {
    const what =
      r.stage === "refused" ? "a decision not to carry out an EHC needs assessment" : r.stage === "noissue" ? "a decision not to issue an EHC plan" : r.stage === "final" ? "the final EHC plan" : "a decision to cease the EHC plan";
    m.push({
      id: "mediation",
      title: "To the mediation adviser",
      note:
        r.stage === "final"
          ? "Only needed if you're appealing sections B or F. For section I alone, go straight to the tribunal."
          : "The adviser's details are in the letter. Most families who just want to appeal ask for the certificate.",
      text: [
        "Dear mediation adviser,",
        "",
        `I have received ${what} for ${who} from ${r.council || "[council]"}, dated ${r.decisionOn ? letterDate(r.decisionOn) : BLANK}. I intend to appeal to the First-tier Tribunal (SEND).`,
        "",
        "[I do not wish to take part in mediation. Please issue a mediation certificate within 3 working days.]",
        "[OR: I would like mediation. Please arrange it within 30 days, and include the following in it: ...]",
        "",
        "Thank you,",
        "[Your name and phone]",
      ].join("\n"),
    });
  }

  if (r.stage === "refused" || r.stage === "noissue") {
    const reasons = r.said.length ? r.said.map((s) => `- ${MYTH_LETTER[s]}`).join("\n") : `- ${BLANK}`;
    m.push({
      id: "reconsider",
      title: "To the council: think again",
      note: "Send it alongside the appeal, not instead of it. The appeal clock doesn't stop.",
      text:
        head(r, r.stage === "refused" ? "Refusal to carry out an EHC needs assessment" : "Refusal to issue an EHC plan") +
        [
          `I have received your decision dated ${r.decisionOn ? letterDate(r.decisionOn) : BLANK} ${r.stage === "refused" ? "not to assess" : "not to issue an EHC plan for"} ${who}. I disagree, and I am appealing to the SEND Tribunal.`,
          "",
          r.stage === "refused"
            ? "The test in section 36(8) of the Children and Families Act 2014 is whether the child has or may have special educational needs, and whether it may be necessary for special educational provision to be made in accordance with an EHC plan. It is a low threshold, and it is the only one: a local criterion can't raise it."
            : `The assessment shows needs that require provision beyond what ${r.school || "the school"} can make from its own resources, in particular: ${BLANK}. That provision has to be secured through an EHC plan (section 37).`,
          "",
          "In response to the reasons you gave:",
          reasons,
          "",
          `Please reconsider and let me know within 14 days. If you change your decision, I will withdraw the appeal. Please also send me copies of all the information and advice you considered, and the minutes of the panel that made the decision.`,
          "",
          sign(),
        ].join("\n"),
    });
  }

  if (r.stage === "draft") {
    m.push({
      id: "draft",
      title: "Your response to the draft plan",
      note: "Send it before the 15 days are up. Copy each vague line from section F into the brackets and say what it should say.",
      text:
        head(r, "Response to the draft EHC plan") +
        [
          `Thank you for the draft EHC plan for ${who}, dated ${r.draftOn ? letterDate(r.draftOn) : BLANK}. These are my representations under regulation 13 of the SEND Regulations 2014.`,
          "",
          "School (section I): I ask you to name " + (r.school || BLANK) + " under section 38(2)(b)(i) and section 39 of the Children and Families Act 2014.",
          "",
          "Needs (section B): the following needs identified in the professional advice are missing or understated: " + BLANK,
          "",
          "Provision (section F): provision must be detailed and specific, and normally quantified (SEND Code of Practice 9.69). Please amend:",
          `- "${BLANK}" to say what will be provided, how many hours, how often, and by whom.`,
          `- "${BLANK}" ...`,
          "",
          r.issues.includes("missing") ? `Also missing from section F: ${BLANK} (recommended in ${BLANK}).\n` : "",
          "I would [also] like a meeting to discuss the draft before it is finalised.",
          "",
          r.finalBy ? `I note the final plan is due by ${letterDate(r.finalBy)}, 20 weeks from my request.` : "I note the final plan is due within 20 weeks of my request.",
          "",
          sign(),
        ]
          .filter((l, i, a) => !(l === "" && a[i - 1] === ""))
          .join("\n"),
    });
  }

  if (r.stage === "delivery") {
    m.push({
      id: "delivery",
      title: "To the council: the support isn't happening",
      note: "Address it to the council, copy the school. List each missing item from section F.",
      text:
        head(r, "Provision in section F of the EHC plan not being made") +
        [
          `${Who}'s EHC plan specifies the following in section F, which is not being provided:`,
          `- ${BLANK} (the plan says: ${BLANK}; what has happened: ${BLANK}; since: ${BLANK})`,
          "",
          "Under section 42 of the Children and Families Act 2014 the council must secure the special educational provision in the plan. The duty is the council's, it can't be delegated to the school, and it isn't subject to available resources.",
          "",
          `Please confirm within 14 days how and from when the provision will be made, and how the support missed since ${BLANK} will be made up. If it is not resolved, I will make a formal complaint and refer the matter to the Local Government and Social Care Ombudsman, and I will take advice about judicial review.`,
          "",
          sign(),
        ].join("\n"),
    });
  }

  if (r.stage === "review") {
    m.push({
      id: "review",
      title: "To the council: the review decision",
      note: "Send it once a date has passed. It names the timescale.",
      text:
        head(r, "Annual review: decision and amended plan") +
        [
          `${Who}'s annual review meeting was held on ${r.reviewOn ? letterDate(r.reviewOn) : BLANK}.`,
          "",
          `Under regulation 20 of the SEND Regulations 2014 you had to tell me within 4 weeks of the meeting${r.reviewDecideBy ? ` (by ${letterDate(r.reviewDecideBy)})` : ""} whether you will maintain, amend or cease the plan. If you are amending it, the final amended plan is due within 8 weeks of the proposed amendments, and no later than 12 weeks after the meeting${r.reviewFinalBy ? ` (${letterDate(r.reviewFinalBy)})` : ""}.`,
          "",
          `[I have not received your decision.] [I received proposed amendments on ${BLANK} and have not received the final plan.]`,
          "",
          "Please send it within 10 working days. If I don't hear by then, I will make a formal complaint and refer the matter to the Local Government and Social Care Ombudsman.",
          "",
          sign(),
        ].join("\n"),
    });
  }

  if (r.stage === "transfer") {
    m.push({
      id: "transfer",
      title: "To the council: the move, and the school you want",
      note: "Send it now. A preference in writing early is the strongest position.",
      text:
        head(r, r.transfer === "post16" ? "Phase transfer to post-16: preference for the EHC plan" : "Phase transfer: preference for the EHC plan") +
        [
          `${Who} moves ${r.transfer === "post16" ? "to post-16 education" : "school"} in September ${r.transferStarts.slice(0, 4)}.`,
          "",
          `Under regulation 18 of the SEND Regulations 2014, the EHC plan must be reviewed and amended, naming the new ${r.transfer === "post16" ? "placement" : "school"}, by ${letterDate(r.transferBy)}.`,
          "",
          `I ask you to name ${BLANK} under section 38(2)(b)(i) and section 39 of the Children and Families Act 2014. [Reasons: ${BLANK}]`,
          "",
          "Please confirm when the review will take place, and that the amended plan will be issued by the deadline.",
          "",
          sign(),
        ].join("\n"),
    });
  }

  if (r.stage === "cease") {
    m.push({
      id: "cease",
      title: "To the council: keep the plan in place",
      note: "Send it once the appeal is lodged.",
      text:
        head(r, "Decision to cease the EHC plan: appeal") +
        [
          `I have received your decision dated ${r.decisionOn ? letterDate(r.decisionOn) : BLANK} to cease ${who}'s EHC plan. I am appealing to the First-tier Tribunal (SEND).`,
          "",
          `${Who} still needs the provision in section F, and the progress you refer to depends on it: ${BLANK}.`,
          "",
          "Please confirm that the plan will be maintained, and the provision in section F continue, until the appeal is concluded.",
          "",
          sign(),
        ].join("\n"),
    });
  }

  if (r.outOfSchool) {
    m.push({
      id: "s19",
      title: "To the council: education while out of school",
      note: "This duty is separate from the plan, and doesn't wait for it.",
      text:
        head(r, "Section 19 Education Act 1996: suitable full-time education") +
        [
          `${Who} is [not attending school / on a reduced timetable of ${BLANK} hours a week] because of ${BLANK}, since ${BLANK}.`,
          "",
          "Under section 19 of the Education Act 1996, the council must arrange suitable education, full-time unless that isn't in the child's interests for health reasons, for a child of compulsory school age who would not otherwise receive it because of illness, exclusion or otherwise.",
          "",
          "Please confirm within 10 working days what education you will arrange and from when.",
          "",
          sign(),
        ].join("\n"),
    });
  }
  return m;
}

export function ehcpRule(r: EhcpRead): string {
  if (r.region !== "eng") return "I ask in writing, I get every decision in writing, and I take advice before I accept a no.";
  switch (r.stage) {
    case "start":
    case "refused":
      return "The test is may, not must: may have special educational needs, may need a plan.";
    case "waiting":
    case "review":
      return "The timetable is the law's, not the council's: I chase the day after a date passes.";
    case "draft":
      return "If it doesn't say how much, how often and who, it can't be enforced.";
    case "final":
    case "noissue":
    case "cease":
      return "A no from the council starts a two-month clock, and the tribunal finds for families almost every time.";
    case "delivery":
      return "What's in section F is owed, whatever the budget.";
    case "transfer":
      return `The new school is named by ${r.transfer === "post16" ? "31 March" : "15 February"}, and I name my choice first.`;
  }
}

export function ehcpSummary(r: EhcpRead, today = todayISO()): string {
  const lines: string[] = [];
  lines.push("SUPPORT AT SCHOOL: GETTING AN EHC PLAN");
  lines.push(`Read on ${letterDate(today)}. Where you are: ${STAGE_SHORT[r.stage]}.`);
  lines.push("");
  lines.push(ehcpHeadline(r));
  lines.push("");
  lines.push(ehcpBody(r));
  if (r.clock.length) {
    lines.push("");
    lines.push("THE CLOCK");
    for (const c of r.clock) lines.push(`- ${c.label}${c.on ? `, ${letterDate(c.on)}` : ""} (${clockWord(c.status)}; ${c.law}). ${c.what}`);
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
  lines.push(`Your line: ${ehcpRule(r)}`);
  lines.push("");
  lines.push(
    r.region === "eng"
      ? "Not legal advice. From what you entered; the law in England in 2026. Free advice: your local SENDIASS, IPSEA, Contact."
      : "Not legal advice. A pointer only: the systems in Wales, Scotland and Northern Ireland differ from England's.",
  );
  return lines.join("\n");
}

const REGIONS: Region[] = ["eng", "wales", "scot", "ni"];
const STAGES: Stage[] = ["start", "waiting", "refused", "noissue", "draft", "final", "delivery", "review", "transfer", "cease"];
const SAIDS: Said[] = ["diagnosis", "progress", "support", "school", "masking", "age", "panel"];
const NEEDS: Need[] = ["communication", "learning", "semh", "sensory"];
const AGES: Age[] = ["under5", "school", "post16"];
const TRANSFERS: Transfer[] = ["school", "post16"];
const WHENS: MoveWhen[] = ["coming", "next"];
const ISSUES: Issue[] = ["vague", "school", "missing", "health"];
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

export function parseEhcpInputs(raw: unknown): EhcpInputs {
  if (!raw || typeof raw !== "object") return BLANK_EHCP;
  const r = raw as Record<string, unknown>;
  const date = (v: unknown) => (isISODate(str(v)) ? str(v) : "");
  return {
    region: oneOf(r.region, REGIONS),
    stage: oneOf(r.stage, STAGES),
    age: oneOf(r.age, AGES),
    said: manyOf(r.said, SAIDS),
    needs: manyOf(r.needs, NEEDS),
    outOfSchool: oneOf(r.outOfSchool, YNS) as YN,
    requestedOn: date(r.requestedOn),
    decisionOn: date(r.decisionOn),
    draftOn: date(r.draftOn),
    reviewOn: date(r.reviewOn),
    transfer: oneOf(r.transfer, TRANSFERS),
    moveWhen: oneOf(r.moveWhen, WHENS),
    issues: manyOf(r.issues, ISSUES),
    child: str(r.child, 40),
    school: str(r.school, 60),
    council: str(r.council, 60),
  };
}

/** Sam, 9: the school says Sam's "making progress" and it needs a diagnosis first. */
export function ehcpExample(today = todayISO()): EhcpInputs {
  return {
    region: "eng",
    stage: "refused",
    age: "school",
    said: ["diagnosis", "progress", "support"],
    needs: ["communication", "semh"],
    outOfSchool: "yes",
    requestedOn: addDaysISO(today, -50),
    decisionOn: addDaysISO(today, -6),
    draftOn: "",
    reviewOn: "",
    transfer: "",
    moveWhen: "",
    issues: [],
    child: "Sam",
    school: "",
    council: "",
  };
}
