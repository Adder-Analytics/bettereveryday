/**
 * The read behind "Refused a School Place: Can You Win the Appeal, and What
 * Do You Write?" (/admission).
 *
 * Offer day comes (1 March for secondary, mid-April for primary in England)
 * and the email names a school you didn't put first, or didn't put at all.
 * Most parents who appeal write the letter they'd write to a friend: why we
 * love the school, how close it is, that it's outstanding, that the child's
 * friends are going. The panel is asking a narrower question, and most of
 * that letter doesn't answer it.
 *
 * The panel's questions, England, School Admission Appeals Code 2022 (in force
 * 1 October 2022) as summarised by council guides that agreed (Surrey,
 * Barnsley, East Sussex, Lancashire, Stockport, Bristol, Leicestershire,
 * Slough, Richmond, Buckinghamshire), gov.uk's "Appealing a school's decision"
 * via search summaries, and LGSCO decisions (Enfield 21 013 626):
 *
 *   - **Ordinary (two-stage) appeals.** Stage 1: were the admission
 *     arrangements lawful and applied correctly and impartially, and would the
 *     child have been offered a place if they had been? And would admitting
 *     another child prejudice the efficient education of others or the
 *     efficient use of resources? The school has to show the prejudice. Stage
 *     2: if it does, the panel weighs the child's case for *this* school
 *     against that prejudice. That's where the reasons go.
 *   - **Infant class size appeals** (Reception, Year 1, Year 2, where the
 *     class already has 30 pupils with one teacher): the panel can uphold only
 *     if admitting wouldn't breach the limit; or the arrangements were
 *     unlawful or wrongly applied and the child would have got a place; or the
 *     decision was one no reasonable admission authority would make
 *     (irrational: a very high bar). It can't weigh personal reasons such as
 *     childcare, siblings at different schools, travel or work.
 *   - Deadline for lodging: at least **20 school days** from the date the
 *     parent is told the application was unsuccessful. The letter gives the
 *     actual deadline; it can't be shorter.
 *   - Hearing: main-round appeals lodged on time heard within **40 school
 *     days** of the deadline; in-year appeals within **30 school days** of
 *     being lodged. At least **10 school days'** notice of the hearing unless
 *     the parent agrees to less.
 *   - Decision letter: within **5 school days** of the hearing where possible,
 *     with reasons.
 *   - A parent can appeal for each school that refused, but only once per
 *     school per school year unless the admission authority accepts a fresh
 *     application because of a significant and material change in
 *     circumstances.
 *   - Waiting lists for the normal year of entry are kept at least until
 *     31 December of that school year, ranked by the oversubscription
 *     criteria only, never by how long you've waited.
 *   - A panel's decision binds the admission authority. Complaints about
 *     maladministration by the panel (not the outcome): academies and free
 *     schools to the DfE's School Complaints Compliance Unit; maintained
 *     schools (community, voluntary and foundation) to the Local Government
 *     and Social Care Ombudsman. Neither can overturn a decision; the usual
 *     remedy is a fresh hearing. DfE upheld 45 of 284 maladministration
 *     complaints in April to November 2025, 19 with a fresh appeal.
 *   - Statistics (DfE, "Admission appeals in England", reporting year 2025,
 *     for 2024/25): 29,640 secondary appeals heard, 19.9% decided for the
 *     parent; 8,999 primary appeals heard, 17.7% for the parent. Infant class
 *     size appeals are far less often successful (councils say "very low";
 *     no national figure found).
 *   - A child with an EHC plan that names a school is admitted to it; that's
 *     a plan and tribunal question, not an admission appeal. Looked-after and
 *     previously looked-after children come first in every school's criteria.
 *   - **From memory, verify:** that accepting the offered place doesn't
 *     affect an appeal or the waiting list (every council guide says so in
 *     practice); that the parent may see the admission authority's case at
 *     least a week before (councils vary: 5 school days, 7 working days); the
 *     LGSCO's 12-month guide for complaints; the selective-school rule that a
 *     panel can only uphold on ability where it's satisfied the child would
 *     have met the standard.
 *
 * School days are Monday to Friday, skipping bank holidays in England and any
 * holidays the family enters (the Easter holidays matter for a 1 March offer).
 *
 * Wales (its own appeals code), Scotland (placing requests and the education
 * appeal committee) and Northern Ireland (the Education Authority's appeal
 * tribunals) get a pointer, from memory: **verify**.
 *
 * Not legal advice. Pure data and functions, no React.
 */

import { addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";
import { addSchoolDays, isSchoolDay, schoolDaysBetween, type Holiday } from "./exclusion";

export { isISODate, letterDate, todayISO };

export type Region = "" | "eng" | "wales" | "scot" | "ni";
export type Round = "" | "main" | "inyear";
export type Year = "" | "reception" | "infant" | "junior" | "y7" | "other";
export type YNU = "" | "yes" | "no" | "unsure";
export type Stage = "" | "refused" | "lodged" | "lost" | "won";
export type SchoolType = "" | "academy" | "maintained" | "unsure";
export type Mistake = "distance" | "sibling" | "catchment" | "faith" | "priority" | "late" | "address" | "criteria";
export type Reason = "medical" | "sen" | "wellbeing" | "sibling" | "travel" | "curriculum" | "faith" | "practical" | "quality";

export type ReasonDetail = {
  /** What this school has that the child needs, in your words. */
  what: string;
  /** Could the offered school meet it just as well? */
  same: YNU;
  /** A letter or report from a professional, or other proof. */
  proof: YNU;
};

export type AdmissionInputs = {
  region: Region;
  round: Round;
  year: Year;
  /** Does the refusal say it's about the infant class size limit of 30? */
  ics: YNU;
  /** A grammar or partially selective school. */
  selective: YNU;
  ehcp: YNU;
  lookedAfter: YNU;
  stage: Stage;
  schoolType: SchoolType;
  /** The date you were told (offer day, or the in-year refusal letter). */
  refusedOn: string;
  /** The deadline the letter gives, if any. */
  deadlineOn: string;
  lodgedOn: string;
  hearingOn: string;
  /** For "lost": the date of the decision letter. */
  decisionOn: string;
  mistakes: Mistake[];
  /** Free text on the mistake: their figure and yours. */
  mistakeNote: string;
  reasons: Reason[];
  details: Partial<Record<Reason, ReasonDetail>>;
  hol1From: string;
  hol1To: string;
  child: string;
  wanted: string;
  offered: string;
};

export const BLANK_DETAIL: ReasonDetail = { what: "", same: "", proof: "" };

export const BLANK_ADMISSION: AdmissionInputs = {
  region: "",
  round: "",
  year: "",
  ics: "",
  selective: "",
  ehcp: "",
  lookedAfter: "",
  stage: "",
  schoolType: "",
  refusedOn: "",
  deadlineOn: "",
  lodgedOn: "",
  hearingOn: "",
  decisionOn: "",
  mistakes: [],
  mistakeNote: "",
  reasons: [],
  details: {},
  hol1From: "",
  hol1To: "",
  child: "",
  wanted: "",
  offered: "",
};

/** School days. */
export const LODGE_MIN = 20;
export const HEAR_MAIN = 40;
export const HEAR_INYEAR = 30;
export const NOTICE_DAYS = 10;
export const DECISION_DAYS = 5;

/** DfE, reporting year 2025 (2024/25): share of heard appeals decided for the parent. */
export const SUCCESS = { secondary: 19.9, primary: 17.7, secondaryHeard: 29640, primaryHeard: 8999 };

export const YEAR_LABEL: Record<Exclude<Year, "">, string> = {
  reception: "Reception",
  infant: "Year 1 or Year 2",
  junior: "Year 3 to Year 6 (including junior school)",
  y7: "Year 7 (or Year 9 at an upper school)",
  other: "Another year (Year 8 and up)",
};

export const MISTAKE_LABEL: Record<Mistake, string> = {
  distance: "The distance they used looks wrong, or was measured from the wrong place",
  sibling: "A brother or sister at the school wasn't counted",
  catchment: "We're in the catchment or a feeder school, and it wasn't counted",
  faith: "Faith or other priority evidence was sent but not counted",
  priority: "A medical or social need priority was ignored (with evidence sent at the time)",
  late: "The application was treated as late, or lost, when it wasn't",
  address: "They questioned or used the wrong address",
  criteria: "The rules themselves look unclear or unfair (no tie-break, odd priorities)",
};

/** Short form, for letters. */
const MISTAKE_SHORT: Record<Mistake, string> = {
  distance: "the home to school distance",
  sibling: "the sibling priority",
  catchment: "the catchment or feeder school priority",
  faith: "the faith or other priority evidence",
  priority: "the medical or social need priority",
  late: "the treatment of the application as late",
  address: "the address used",
  criteria: "the admission arrangements themselves",
};

const MISTAKE_ASK: Record<Mistake, string> = {
  distance:
    "Ask how it was measured (straight line or walking route, from which point at the home and which gate at the school) and the distance of the last child offered. If yours is shorter, or would be measured properly, say so with a map printout.",
  sibling:
    "Siblings usually rank high. Check the definition in the arrangements (same address? step-siblings? the older child still there in September?) and what you put on the form.",
  catchment:
    "Check the catchment map in the published arrangements against your address, and whether the feeder school is named for the year you applied.",
  faith:
    "Check what evidence the arrangements asked for, the deadline for it, and what you sent and when. A supplementary form sent to the school, not the council, is a common gap.",
  priority:
    "A medical or social criterion usually needs professional evidence that this school, not just any school, is needed, sent with the application. If you sent it, ask why it wasn't accepted.",
  late:
    "Ask for the date and time the application was logged, and keep any confirmation email. An on-time application treated as late is a clear mistake.",
  address:
    "Check which address they used and why. If they doubted it, ask what checks they made and what they relied on.",
  criteria:
    "Unlawful arrangements are rare and usually a matter for the Schools Adjudicator, but a panel can uphold if they weren't lawful and your child would have got a place. Note exactly what's unclear.",
};

export const REASON_LABEL: Record<Reason, string> = {
  medical: "A medical or physical need (theirs, or a parent's or carer's)",
  sen: "Special educational needs, without an EHC plan naming the school",
  wellbeing: "Their wellbeing: bullying, anxiety, friendships, a hard time at home",
  sibling: "A brother or sister already there (when it wasn't counted as priority)",
  travel: "The journey to the offered school: distance, safety, no transport",
  curriculum: "A subject, specialism or club the school has and the offered one doesn't",
  faith: "The school's religious character",
  practical: "Childcare, work, the school run",
  quality: "It's the better school: results, Ofsted, reputation",
};

/** The year group, as a letter says it. */
const YEAR_LETTER: Record<Exclude<Year, "">, string> = {
  reception: "Reception",
  infant: "Year [1 or 2]",
  junior: "Year [3 to 6]",
  y7: "Year 7",
  other: "Year [group]",
};

/** For letters: "medical needs", "their special educational needs", ... */
const REASON_HEAD: Record<Reason, string> = {
  medical: "Medical needs",
  sen: "Special educational needs",
  wellbeing: "Wellbeing",
  sibling: "A sibling at the school",
  travel: "The journey to the offered school",
  curriculum: "What the school teaches",
  faith: "The school's religious character",
  practical: "Practical arrangements",
  quality: "The school's standards",
};

/** Base weight with a panel in a two-stage appeal, 0 to 3, before the substitution test and proof. */
const REASON_BASE: Record<Reason, number> = {
  medical: 3,
  sen: 3,
  wellbeing: 2,
  sibling: 2,
  travel: 2,
  curriculum: 2,
  faith: 2,
  practical: 1,
  quality: 0,
};

/** Proof matters most where the panel can't see the need for itself. */
const PROOF_NEEDED: Reason[] = ["medical", "sen", "wellbeing"];

const REASON_PROOF: Record<Reason, string> = {
  medical:
    "A letter from the consultant, GP or specialist nurse that says why this school (its site, its distance, its staff, its facilities) meets the need and the offered school doesn't. A general letter that the child has a condition carries little weight.",
  sen:
    "Reports from the SENCo, an educational psychologist, speech and language or occupational therapist, naming what the child needs. Then the school's own SEN information report or website showing it has that provision (a unit, a specialist, a programme).",
  wellbeing:
    "Something written: a letter from the current school, a GP or CAMHS letter, or a record of the bullying and who is at the offered school. Friendships alone weigh little; a documented reason the child can't start at the offered school weighs more.",
  sibling:
    "The sibling's name, year and that they'll still be there. Panels weigh the practical and emotional link, more so for younger children.",
  travel:
    "The journey both ways, door to door, by the route the child would actually take: times, changes, road crossings, the cost of the bus. Panels know their area, so be exact.",
  curriculum:
    "The school's own published curriculum or website page showing the subject or specialism, and evidence the child is committed to it now (grades, a teacher's letter, a club record). Check the offered school really doesn't offer it.",
  faith:
    "A letter from your place of worship, and what the school's religious character offers that matters for your child. If faith was part of the criteria, check it under 'mistakes' first.",
  practical:
    "Working hours, who does the school run, the times that don't work. Panels give this some weight in a two-stage appeal, little on its own.",
  quality:
    "Nothing helps much. The panel's view is that every school is expected to educate your child well. Reframe it: what does this school do that your child, specifically, needs?",
};

export type Strength = "strong" | "fair" | "weak" | "none" | "barred";

export const STRENGTH_LABEL: Record<Strength, string> = {
  strong: "Strong",
  fair: "Fair",
  weak: "Weak",
  none: "Carries no weight",
  barred: "Can't be weighed here",
};

export type ReasonRead = {
  id: Reason;
  head: string;
  strength: Strength;
  /** Why it scores what it does. */
  why: string;
  proof: string;
  what: string;
};

export type DateLine = { on: string; title: string; body: string };

export type Kind = "pointer" | "ehcp" | "won" | "lost" | "ics" | "two";

export type AdmissionRead = {
  kind: Kind;
  region: Region;
  round: Round;
  year: Year;
  /** Infant class size rules apply. */
  ics: boolean;
  selective: boolean;
  stage: Stage;
  schoolType: SchoolType;
  lookedAfter: boolean;
  mistakes: Mistake[];
  mistakeNote: string;
  reasons: ReasonRead[];
  /** Minimum deadline the Code allows: 20 school days from being told. */
  minDeadline: string;
  /** The deadline to work to: the letter's, or the minimum. */
  deadline: string;
  /** The letter's deadline is earlier than the Code allows. */
  shortDeadline: boolean;
  /** School days from today to the deadline (negative if passed). */
  daysLeft: number | null;
  hearBy: string;
  hearingOn: string;
  decisionBy: string;
  /** Last day for the papers to reach the panel, a week before. */
  evidenceBy: string;
  decisionOn: string;
  /** A safe date for a maladministration complaint. */
  complainBy: string;
  /** Normal round waiting list held at least to this date. */
  listUntil: string;
  child: string;
  wanted: string;
  offered: string;
  primary: boolean;
  hols: Holiday[];
};

function holidaysOf(inp: AdmissionInputs): Holiday[] {
  return isISODate(inp.hol1From) && isISODate(inp.hol1To) && inp.hol1To >= inp.hol1From
    ? [{ from: inp.hol1From, to: inp.hol1To }]
    : [];
}

export function icsApplies(inp: AdmissionInputs): boolean {
  if (inp.year !== "reception" && inp.year !== "infant") return false;
  return inp.ics !== "no";
}

function strengthOf(r: Reason, d: ReasonDetail, ics: boolean): { strength: Strength; why: string } {
  if (ics) {
    return {
      strength: "barred",
      why:
        r === "medical" || r === "sen"
          ? "In an infant class size appeal the panel can't weigh it as a reason. It only counts if the admission authority knew about it and refusing was irrational, or if it should have given priority under the school's own criteria (check under mistakes)."
          : "In an infant class size appeal the panel can't weigh personal reasons like this at all.",
    };
  }
  if (r === "quality") {
    return {
      strength: "none",
      why: "Every school is expected to educate your child well, so \"it's better\" isn't a need. Say what this school does that your child needs, or leave it out.",
    };
  }
  if (d.same === "yes") {
    return {
      strength: "none",
      why: "You've said the offered school could meet it just as well. Then it doesn't help this appeal: the panel is weighing why this school, not school.",
    };
  }
  let s = REASON_BASE[r];
  const notes: string[] = [];
  if (d.same === "no") {
    s += 1;
    notes.push("only this school meets it");
  } else {
    notes.push("say plainly whether the offered school could meet it");
  }
  if (d.proof === "yes") {
    s += 1;
    notes.push("you have it in writing");
  } else if (PROOF_NEEDED.includes(r)) {
    s -= 1;
    notes.push("without a professional's letter it's your word");
  }
  if (!d.what.trim()) notes.push("say what, specifically");
  const strength: Strength = s >= 4 ? "strong" : s >= 3 ? "fair" : s >= 1 ? "weak" : "none";
  const why = notes.length ? `${notes[0][0].toUpperCase()}${notes[0].slice(1)}${notes.length > 1 ? `; ${notes.slice(1).join("; ")}` : ""}.` : "";
  return { strength, why };
}

export function readAdmission(inp: AdmissionInputs, today = todayISO()): AdmissionRead | null {
  if (!inp.region) return null;
  const hols = holidaysOf(inp);
  const ics = icsApplies(inp);
  const primary = inp.year === "reception" || inp.year === "infant" || inp.year === "junior";
  const base: AdmissionRead = {
    kind: "pointer",
    region: inp.region,
    round: inp.round,
    year: inp.year,
    ics,
    selective: inp.selective === "yes",
    stage: inp.stage,
    schoolType: inp.schoolType,
    lookedAfter: inp.lookedAfter === "yes",
    mistakes: inp.mistakes,
    mistakeNote: inp.mistakeNote.trim(),
    reasons: [],
    minDeadline: "",
    deadline: "",
    shortDeadline: false,
    daysLeft: null,
    hearBy: "",
    hearingOn: isISODate(inp.hearingOn) ? inp.hearingOn : "",
    decisionBy: "",
    evidenceBy: "",
    decisionOn: isISODate(inp.decisionOn) ? inp.decisionOn : "",
    complainBy: "",
    listUntil: "",
    child: inp.child.trim(),
    wanted: inp.wanted.trim(),
    offered: inp.offered.trim(),
    primary,
    hols,
  };
  if (inp.region !== "eng") return base;
  if (!inp.year || !inp.stage) return null;
  if (inp.ehcp === "yes") return { ...base, kind: "ehcp" };

  const reasons: ReasonRead[] = inp.reasons.map((id) => {
    const d = inp.details[id] ?? BLANK_DETAIL;
    const { strength, why } = strengthOf(id, d, ics);
    return { id, head: REASON_HEAD[id], strength, why, proof: REASON_PROOF[id], what: d.what.trim() };
  });
  const order: Strength[] = ["strong", "fair", "weak", "none", "barred"];
  reasons.sort((a, b) => order.indexOf(a.strength) - order.indexOf(b.strength));

  const out: AdmissionRead = { ...base, reasons, kind: inp.stage === "won" ? "won" : inp.stage === "lost" ? "lost" : ics ? "ics" : "two" };

  if (isISODate(inp.refusedOn)) {
    out.minDeadline = addSchoolDays(inp.refusedOn, LODGE_MIN, hols);
    const given = isISODate(inp.deadlineOn) ? inp.deadlineOn : "";
    out.shortDeadline = !!given && given < out.minDeadline;
    out.deadline = given && !out.shortDeadline ? given : out.minDeadline;
    out.daysLeft = schoolDaysBetween(today, out.deadline, hols);
  }
  if (inp.round === "main" && out.deadline) out.hearBy = addSchoolDays(out.deadline, HEAR_MAIN, hols);
  if (inp.round === "inyear" && isISODate(inp.lodgedOn)) out.hearBy = addSchoolDays(inp.lodgedOn, HEAR_INYEAR, hols);
  if (out.hearingOn) {
    out.decisionBy = addSchoolDays(out.hearingOn, DECISION_DAYS, hols);
    out.evidenceBy = onSchoolDayBack(addDaysISO(out.hearingOn, -7), hols);
  }
  if (out.decisionOn) out.complainBy = addMonthsISO(out.decisionOn, 6);
  if (inp.round === "main") {
    const ref = isISODate(inp.refusedOn) ? inp.refusedOn : today;
    const y = Number(ref.slice(0, 4)) + (Number(ref.slice(5, 7)) >= 9 ? 1 : 0);
    out.listUntil = `${y}-12-31`;
  }
  return out;
}

function onSchoolDayBack(iso: string, hols: Holiday[]): string {
  let d = iso;
  for (let i = 0; i < 60 && !isSchoolDay(d, hols); i++) d = addDaysISO(d, -1);
  return d;
}

/* ------------------------------------------------------------------ */
/* Words                                                               */
/* ------------------------------------------------------------------ */

function strongCount(r: AdmissionRead): number {
  return r.reasons.filter((x) => x.strength === "strong" || x.strength === "fair").length;
}

export function admissionHeadline(r: AdmissionRead): string {
  switch (r.kind) {
    case "pointer":
      return r.region === "scot"
        ? "In Scotland it's a placing request, and the appeal goes to a committee"
        : r.region === "wales"
          ? "Wales has its own appeals code, close to England's"
          : "In Northern Ireland, appeals go to the Education Authority's tribunal";
    case "ehcp":
      return "With an EHC plan, don't appeal: the plan names the school";
    case "won":
      return "You won: the place is your child's";
    case "lost":
      return "Lost: you can't appeal again this year, but you're not out";
    case "ics":
      return r.mistakes.length
        ? "Start with the mistake: it's the only kind of ground that wins this"
        : "Infant class size: reasons can't win it, only their errors can";
    case "two":
      if (r.mistakes.length) return "Start with the mistake: it can win before reasons are weighed";
      if (!r.reasons.length) return "Two questions: is the school full, and why this school for your child";
      return strongCount(r)
        ? `${strongCount(r)} of your ${r.reasons.length === 1 ? "reason" : `${r.reasons.length} reasons`} ${strongCount(r) === 1 ? "answers" : "answer"} the panel's question`
        : "None of your reasons yet answers the panel's question";
  }
}

export function admissionBody(r: AdmissionRead): string {
  const school = r.wanted || "the school";
  switch (r.kind) {
    case "pointer":
      return r.region === "scot"
        ? "In Scotland you make a placing request to the council for the school you want. If it's refused, you can appeal to the council's education appeal committee, and then to the sheriff. The time limits are short (usually 28 days from the refusal): check the council's letter. This tool's dates and letters are for England."
        : r.region === "wales"
          ? "Wales has its own School Admission Appeals Code, with a similar two-stage test and a similar infant class size rule. The timescales differ in places. The reasons and the substitution test below still apply; check the dates against the Welsh code and your council's letter. This tool's dates are for England."
          : "In Northern Ireland you appeal to an independent appeal tribunal set up by the Education Authority, and the grounds focus on whether the school's published criteria were applied correctly. Check the deadline in the letter; it's usually short. This tool's dates and letters are for England.";
    case "ehcp":
      return `A child with an EHC plan isn't placed through the normal admissions process. If the plan names ${school}, the school has to admit them. If you want it named and the council won't, that's a request to the council and then an appeal to the SEND Tribunal, not an admission appeal. Ask the council to name ${school} in the plan, in writing, now.`;
    case "won":
      return `The panel's decision binds the admission authority: ${school} has to offer the place. Accept it in writing straight away, and tell the other school you're releasing the place there so it goes to the next child on its list.`;
    case "lost":
      return `You can only appeal once for ${school} this school year, unless they accept a new application because something significant has changed (a house move, a new diagnosis, a sibling now there). But a loss isn't the end: you stay on the waiting list${r.listUntil ? ` at least until ${letterDate(r.listUntil)}` : ""}, ranked by the criteria, and places come up. If the hearing itself was unfair, you can complain about how it was run. The usual remedy is a fresh hearing with a new panel.`;
    case "ics":
      return `Reception, Year 1 and Year 2 are limited by law to 30 pupils per teacher, so the panel's job is narrow. It can uphold the appeal only if: admitting your child wouldn't take the class over 30; or the admission rules weren't lawful or weren't followed, and your child would have got a place if they had been; or the decision was one no reasonable admission authority would make, which is a very high bar. It can't weigh childcare, travel or work at all.${r.mistakes.length ? " You've ticked a possible mistake. That's the right place to put your effort: ask for their working now." : " So the work is checking their arithmetic: the distance, the criterion they put you in, the last child offered."}`;
    case "two": {
      const rate = r.primary ? SUCCESS.primary : SUCCESS.secondary;
      const lead = `About ${Math.round(rate)}% of ${r.primary ? "primary" : "secondary"} appeals heard in England go the parent's way (${rate}% in 2024/25). The panel asks two things. First, whether the rules were followed and whether one more child would cause the school real harm. The school has to prove that. Then, if it does, it weighs your child's need for ${school} against that harm.`;
      if (r.mistakes.length)
        return `${lead} You've ticked a possible mistake. If they applied the rules wrongly and your child would have got a place, the panel can uphold the appeal at the first stage. Ask for their working now.`;
      if (!r.reasons.length)
        return `${lead} Pick your reasons below. For each one, the question to answer is: why ${school}, and not the one you were offered?`;
      return `${lead} Each reason is tested the same way: could the offered school meet this just as well? If it could, it doesn't help, however true it is. Lead with the reasons only ${school} meets, and put proof with each one.`;
    }
  }
}

export type Tile = { label: string; value: string; note: string };

export function tilesOf(r: AdmissionRead, today: string): Tile[] {
  if (r.region !== "eng" || r.kind === "ehcp") return [];
  const t: Tile[] = [];
  if (r.deadline && (r.stage === "refused" || r.stage === "")) {
    const left = r.daysLeft ?? 0;
    t.push({
      label: "Appeal by",
      value: r.deadline === today ? "Today" : shortDate(r.deadline),
      note:
        left < 0
          ? "Passed. Appeal anyway: a late appeal must still be heard, just possibly later."
          : `${left} school day${left === 1 ? "" : "s"} left.${r.deadline === r.minDeadline ? " That's 20 school days from being told, the earliest the deadline can be; your letter's may be later." : ""}`,
    });
  }
  if (r.hearingOn && (r.stage === "lodged" || r.stage === "refused")) {
    t.push({ label: "Hearing", value: shortDate(r.hearingOn), note: `Decision letter by about ${shortDate(r.decisionBy)}.` });
  } else if (r.hearBy && r.stage !== "lost" && r.stage !== "won") {
    t.push({ label: "Heard by", value: shortDate(r.hearBy), note: r.round === "main" ? "40 school days after the deadline, for appeals made on time." : "30 school days after you lodge it." });
  }
  if (r.kind === "two" || r.kind === "ics") {
    t.push({
      label: "Heard appeals won",
      value: r.ics ? "Far fewer" : `${Math.round(r.primary ? SUCCESS.primary : SUCCESS.secondary)}%`,
      note: r.ics
        ? "Infant class size appeals rarely succeed without an error in how the rules were applied."
        : `${r.primary ? "Primary" : "Secondary"}, England, 2024/25. A strong case does better than the average.`,
    });
  }
  if (r.kind === "lost" && r.listUntil) {
    t.push({ label: "Waiting list until at least", value: shortDate(r.listUntil), note: "Ranked by the criteria, not by how long you've waited." });
  }
  if (r.kind === "lost" && r.complainBy) {
    t.push({ label: "Complain by", value: shortDate(r.complainBy), note: "A safe date. Only about how the hearing was run, not the outcome." });
  }
  return t;
}

function shortDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  if (!Number.isFinite(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}

export type Step = { title: string; body: string };

export function stepsOf(r: AdmissionRead): Step[] {
  const s: Step[] = [];
  const school = r.wanted || "the school you want";
  const offered = r.offered || "the offered school";
  if (r.region !== "eng") return s;
  if (r.kind === "ehcp") {
    s.push({ title: "Write to the council's SEN team", body: `Ask for ${school} to be named in section I of the plan. They must consult the school, and can refuse only on narrow grounds (unsuitable, or incompatible with others' efficient education or resources).` });
    s.push({ title: "If they refuse, appeal to the SEND Tribunal", body: "Get a mediation certificate first. Two months from the decision, or one month from the certificate, whichever is later." });
    return s;
  }
  if (r.kind === "won") {
    s.push({ title: `Accept ${school} in writing`, body: "Today, by email to the admissions team, and keep the reply." });
    s.push({ title: `Release ${offered}`, body: "Tell the council or school, so the place goes to someone on its list." });
    return s;
  }
  if (r.kind === "lost") {
    s.push({ title: "Stay on the waiting list", body: `Confirm it in writing and ask your position. Lists are ranked by the criteria, so a child who moves near can go above you, and you can go up as others drop off. Ask again in July, the first week of September and October half-term: that's when places come free.` });
    s.push({ title: "Read the decision letter for its reasons", body: "It should say which stage you lost at and why. If it says the panel didn't consider something you sent, or applied the wrong test, that's a complaint." });
    s.push({ title: "Complain only about how it was run", body: r.schoolType === "academy" ? "An academy or free school: the DfE's School Complaints Compliance Unit, online. They can't overturn the decision; they can ask the academy for a fresh hearing." : r.schoolType === "maintained" ? "A council (community, voluntary or foundation) school: the Local Government and Social Care Ombudsman. It can't overturn the decision; it can recommend a fresh hearing." : "Academy or free school: the DfE's School Complaints Compliance Unit. Council (maintained) school: the Local Government and Social Care Ombudsman. Neither overturns decisions; both can lead to a fresh hearing." });
    s.push({ title: "If something big changes, apply again", body: "A house move, a new diagnosis, a sibling starting. If they accept a new application and refuse it, that's a fresh right of appeal." });
    return s;
  }
  if (r.stage === "refused" || r.stage === "") {
    s.push({ title: `Accept ${offered}`, body: "So your child has a school in September. Accepting a place doesn't harm the appeal or your place on the waiting list. Refusing it doesn't help the appeal, and can leave you with nothing." });
    s.push({ title: `Get on the waiting list for ${school}`, body: "Usually automatic in the main round, but confirm it. Ask your position and the furthest distance offered." });
  }
  if (r.mistakes.length) {
    s.push({ title: "Ask for their working", body: "The 'ask for the numbers' message below. You need their figures before you can show they're wrong, and the sooner you ask, the better." });
  } else {
    s.push({ title: "Ask for the numbers anyway", body: "How many children were offered under each criterion, and the last distance offered. Mistakes are found this way more often than people think." });
  }
  if (r.stage === "refused" || r.stage === "") {
    s.push({
      title: `Lodge the appeal${r.deadline ? ` by ${letterDate(r.deadline)}` : ""}`,
      body: "On the form in the letter. Put the grounds in now, in outline; you can send fuller evidence later, before the papers go out. Ask for an interpreter or adjustments on the form if you need them.",
    });
  }
  if (r.kind === "two") {
    s.push({ title: "Test every reason", body: `For each one: could ${offered} meet this just as well? If yes, drop it or reframe it. Then put a document with each reason that's left.` });
    s.push({ title: "Prepare questions for stage one", body: "You can question the school's case at the hearing. The questions are in 'worth knowing' below." });
  }
  s.push({ title: "Go to the hearing", body: "In person or online, usually 15 to 30 minutes. You can bring someone. Speak to the panel, briefly, about your child; the written statement does the detail." });
  return s;
}

const STAGE1_QUESTIONS = [
  "How many pupils are in the year group now, and what is the published admission number?",
  "Has the school admitted over that number before, including on appeal last year? How did it manage?",
  "What exactly would one more child cost: which classroom, which lessons, which resources? Is the harm specific to this year group?",
  "Are any of the offered places likely to be declined (pupils going to independent or selective schools)?",
  "How many appeals are being heard for this school, and is the panel considering them together?",
];

export function checksOf(r: AdmissionRead): string[] {
  const c: string[] = [];
  if (r.region !== "eng") return c;
  if (r.kind === "ehcp") {
    c.push("If your child doesn't yet have a plan but might need one, an admission appeal is still the route for now, and you can ask for an EHC needs assessment alongside it.");
    return c;
  }
  if (r.shortDeadline) c.push(`The deadline in the letter is earlier than the Code allows: at least 20 school days from being told, so not before ${letterDate(r.minDeadline)}. Lodge by the letter's date if you can anyway, and say so in writing if you can't.`);
  for (const m of r.mistakes) c.push(`${MISTAKE_LABEL[m]}. ${MISTAKE_ASK[m]}`);
  if (r.lookedAfter) c.push("A looked-after or previously looked-after child (adopted, special guardianship or child arrangements order from care) comes first in every school's criteria. If that wasn't counted, it's a mistake, and a strong one.");
  if (r.selective) c.push("For a grammar or selective school, the panel can also consider whether your child should have been found to meet the selective standard: recent school reports, test results and a letter from the head about attainment. A borderline score on its own rarely does it.");
  if (r.kind === "two") {
    c.push("Questions for the school's case at stage one:");
    for (const q of STAGE1_QUESTIONS) c.push(`– ${q}`);
    c.push("If several children are appealing for the same school, the panel may hear them together for stage one and then compare cases at stage two. A strong individual case matters more then, not less.");
  }
  if (r.kind === "ics") {
    c.push("The 'unreasonable' ground means irrational: a decision no reasonable admission authority, properly aware of its duties, would make. It's for a decision that ignored something obvious it knew at the time, not for a decision that's hard on your family.");
    c.push("Some panels uphold because a 31st child would be allowed anyway (twins, a looked-after child, a child with an EHC plan, or one moving into the area later in the year). Ask whether any 'excepted pupils' are already in the class.");
  }
  c.push("You can appeal for each school that refused, separately. Use a separate read for each school.");
  c.push("Bring the statement to two pages, with documents behind it. Panels read every word, but a short clear case is the one they remember.");
  return c;
}

export function remindersOf(r: AdmissionRead, today: string): DateLine[] {
  const d: DateLine[] = [];
  if (r.region !== "eng" || r.kind === "ehcp") return d;
  const school = r.wanted || "the school";
  if ((r.stage === "refused" || r.stage === "") && r.deadline && r.deadline >= today) {
    let remind = r.deadline;
    for (let i = 0; i < 5; i++) remind = onSchoolDayBack(addDaysISO(remind, -1), r.hols);
    if (remind > today) d.push({ on: remind, title: `Finish the appeal for ${school}`, body: "Five school days before the deadline. Lodge the outline grounds now if you haven't." });
    d.push({ on: r.deadline, title: `Last day to appeal: ${school}`, body: "Lodge it by today. Late appeals are still heard, but may be heard later." });
  }
  if (r.hearBy && !r.hearingOn && r.stage !== "lost" && r.stage !== "won" && r.hearBy >= today) {
    d.push({ on: r.hearBy, title: `Appeal should be heard by now: ${school}`, body: "If you haven't had a date, ask the clerk." });
  }
  if (r.hearingOn && r.stage !== "lost" && r.stage !== "won") {
    if (r.evidenceBy >= today) d.push({ on: r.evidenceBy, title: `Evidence to the clerk: ${school}`, body: "About a week before the hearing. Check the clerk's own date." });
    if (r.hearingOn >= today) d.push({ on: r.hearingOn, title: `Appeal hearing: ${school}`, body: "Bring the statement, the documents, and your questions for the school's case." });
    if (r.decisionBy >= today) d.push({ on: r.decisionBy, title: `Decision letter due: ${school}`, body: "5 school days after the hearing, where possible." });
  }
  if (r.kind === "lost") {
    if (r.complainBy && r.complainBy >= today) d.push({ on: r.complainBy, title: `Last safe day to complain about the hearing: ${school}`, body: "About maladministration only. Sooner is better." });
    if (r.listUntil && r.listUntil >= today) d.push({ on: r.listUntil, title: `Waiting list may close: ${school}`, body: "Lists for the normal year of entry are kept at least until 31 December. Ask whether it carries on." });
  }
  return d.filter((x) => isISODate(x.on)).sort((a, b) => (a.on < b.on ? -1 : 1));
}

export type Message = { id: string; title: string; note: string; text: string };

function sign(): string {
  return "Yours faithfully,\n\n[Your name]\n[Your address]\n[Your phone and email]";
}

function head(r: AdmissionRead, to: string, subject: string): string {
  return [
    `To: ${to}`,
    `Date: ${letterDate(todayISO())}`,
    "",
    `Re: ${r.child || "[child's name]"}, date of birth [date], application for ${r.year ? YEAR_LETTER[r.year as Exclude<Year, "">] : "[year group]"} at ${r.wanted || "[school]"}`,
    subject,
    "",
    "Dear Sir or Madam,",
    "",
    "",
  ].join("\n");
}

export function messagesOf(r: AdmissionRead): Message[] {
  const m: Message[] = [];
  if (r.region !== "eng" || r.kind === "won") return m;
  const who = r.child || "my child";
  const Who = r.child || "My child";
  const school = r.wanted || "[school]";
  const offered = r.offered || "[offered school]";

  if (r.kind === "ehcp") {
    m.push({
      id: "ehcp",
      title: "To the council's SEN team: name the school in the plan",
      note: "The plan names the school, not the admissions process.",
      text:
        head(r, "The SEN team, [council]", "Request to name a school in the EHC plan") +
        [
          `${Who} has an EHC plan. I am asking the council to name ${school} in section I, under section 39 of the Children and Families Act 2014.`,
          "",
          `${school} is suitable for ${who}'s age, ability, aptitude and special educational needs because [reasons]. Please consult the school and tell me the outcome in writing, with reasons if you refuse, so that I can consider mediation and an appeal to the SEND Tribunal.`,
          "",
          sign(),
        ].join("\n"),
    });
    return m;
  }

  if (r.kind !== "lost") {
    m.push({
      id: "numbers",
      title: "Ask for the numbers",
      note: "To the admissions team. Send it now: you need it before the statement, and the school's case papers come late.",
      text:
        head(r, `Admissions, [council or ${r.wanted || "the school"}]`, "Request for information about the allocation") +
        [
          `${Who} was refused a place at ${school}. So that I can prepare the appeal, please send me:`,
          "",
          "1. The oversubscription criterion you placed my application in, and the reason.",
          "2. The home to school distance you used for us, how it was measured (straight line or route, and from and to which points), and the distance of the last child offered a place.",
          "3. How many places were offered under each criterion, and the published admission number.",
          "4. Our current position on the waiting list.",
          ...(r.mistakes.length ? [`5. Everything you relied on about ${r.mistakes.map((x) => MISTAKE_SHORT[x]).join(", ")}.`] : []),
          "",
          "Please also confirm that accepting the place offered elsewhere does not affect the appeal or the waiting list.",
          "",
          sign(),
        ].join("\n"),
    });

    const lines: string[] = [];
    lines.push(`I am appealing against the decision to refuse ${who} a place at ${school}. ${Who} has been offered ${offered}, which I have accepted so that ${who} has a school; this does not change my wish for a place at ${school}.`);
    lines.push("");
    let n = 1;
    if (r.mistakes.length || r.lookedAfter) {
      lines.push(r.ics ? "GROUND: THE ADMISSION ARRANGEMENTS WERE NOT CORRECTLY APPLIED" : "STAGE ONE: THE ADMISSION ARRANGEMENTS WERE NOT CORRECTLY APPLIED");
      lines.push("");
      for (const x of r.mistakes) {
        lines.push(`${n}. ${MISTAKE_SHORT[x][0].toUpperCase()}${MISTAKE_SHORT[x].slice(1)}. [What they decided, what it should have been, and the document that shows it.]`);
        n++;
      }
      if (r.lookedAfter) {
        lines.push(`${n}. ${Who} is [looked after / previously looked after]. That is the highest priority in the arrangements and was [not applied].`);
        n++;
      }
      if (r.mistakeNote) lines.push("", r.mistakeNote);
      lines.push("", `Had the arrangements been applied correctly, ${who} would have been offered a place. I ask the panel to uphold the appeal on this ground.`, "");
    }
    if (r.ics) {
      lines.push("GROUND: THE DECISION WAS UNREASONABLE");
      lines.push("");
      lines.push(`${n}. [Only if it applies: what the admission authority knew when it decided, and why no reasonable authority aware of it would have refused. Otherwise delete this ground.]`);
      n++;
      lines.push("");
      lines.push(`${n}. I also ask the panel to check whether admitting ${who} would take the class over 30 pupils per teacher, given any excepted pupils.`);
      lines.push("");
    } else {
      lines.push("STAGE ONE: PREJUDICE");
      lines.push("");
      lines.push(`${n}. I ask the panel to test whether one more pupil would really prejudice education at ${school}: the size of the year group against the published admission number, whether the school has admitted over that number before, and what the specific harm would be.`);
      n++;
      lines.push("");
      const good = r.reasons.filter((x) => x.strength === "strong" || x.strength === "fair");
      const usable = good.length ? good : r.reasons.filter((x) => x.strength === "weak");
      let app = 0;
      if (usable.length) {
        lines.push(`STAGE TWO: WHY ${who.toUpperCase()} NEEDS A PLACE AT ${school.toUpperCase()}`);
        lines.push("");
        for (const x of usable) {
          lines.push(`${n}. ${x.head}. ${x.what || "[What your child needs, and what this school has that meets it.]"} ${offered} [cannot meet this because ...]. [Evidence: document, attached as Appendix ${String.fromCharCode(65 + app++)}.]`);
          lines.push("");
          n++;
        }
        lines.push(`Taken together, the harm to ${who} of not attending ${school} outweighs any prejudice to the school of admitting one more pupil.`);
        lines.push("");
      }
    }
    lines.push("I will attend the hearing. Please send me the admission authority's case as soon as it is available.");
    lines.push("");
    lines.push(sign());
    m.push({
      id: "statement",
      title: r.ics ? "The appeal: the grounds" : "The appeal statement",
      note: r.ics
        ? "Infant class size: the grounds the law allows, and nothing else. Fill in the facts; delete any ground you can't support."
        : "Numbered, one reason per paragraph, each saying why this school and not the offered one, each with a document. Only your strong and fair reasons go in: weaker ones dilute them, so they are left out on purpose.",
      text: head(r, "The clerk to the independent appeal panel", "Admission appeal") + lines.join("\n"),
    });
  }

  if (r.kind === "lost") {
    m.push({
      id: "list",
      title: "Stay on the waiting list",
      note: "To the admissions team. A short line that puts it on record.",
      text:
        head(r, `Admissions, [council or ${r.wanted || "the school"}]`, "Waiting list") +
        [
          `Please keep ${who} on the waiting list for ${school} for as long as it is held, and confirm our current position and the criterion we are ranked under. Please tell me if the list is to close, and how to stay on it after that.`,
          "",
          sign(),
        ].join("\n"),
    });
    const to = r.schoolType === "academy" ? "The School Complaints Compliance Unit, Department for Education" : r.schoolType === "maintained" ? "The Local Government and Social Care Ombudsman" : "[DfE School Complaints Compliance Unit (academies) / Local Government and Social Care Ombudsman (council schools)]";
    m.push({
      id: "complaint",
      title: "Complain about how the hearing was run",
      note: "Only if something went wrong in the process. Disagreeing with the result isn't enough; a fair process that went against you can't be reopened.",
      text: [
        `To: ${to}`,
        `Date: ${letterDate(todayISO())}`,
        "",
        `Complaint about an admission appeal panel: ${school}${r.hearingOn ? `, hearing on ${letterDate(r.hearingOn)}` : ""}${r.decisionOn ? `, decision dated ${letterDate(r.decisionOn)}` : ""}.`,
        "",
        "What went wrong (keep any that apply, with the facts):",
        "",
        "1. The panel did not consider [evidence I sent / a point I made], which is not mentioned in the decision letter.",
        "2. The panel applied the wrong test [for example, weighing prejudice in an infant class size appeal, or not weighing my case at stage two].",
        "3. I was not given a fair chance to question the admission authority's case.",
        "4. The decision letter does not give reasons I can understand.",
        "5. A panel member was not independent [connection to the school].",
        "6. I had less than 10 school days' notice of the hearing and did not agree to it.",
        "",
        "What I'm asking for: a fresh hearing before a differently constituted panel.",
        "",
        sign(),
      ].join("\n"),
    });
  }
  return m;
}

export function admissionRule(r: AdmissionRead): string {
  const school = r.wanted || "this school";
  if (r.region !== "eng") return "I check the deadline on the letter first, then answer the question the panel asks, not the one I'd ask.";
  switch (r.kind) {
    case "ehcp":
      return `The plan names the school: I ask the council to name ${school}, in writing.`;
    case "won":
      return "Accept in writing today; release the other place.";
    case "lost":
      return "Stay on the list, ask my position each term, and reapply if something big changes.";
    case "ics":
      return "In Reception to Year 2, reasons don't win; mistakes do. I check every number they used.";
    case "two":
      return `Not why we want ${school}: why my child needs it, and what the offered school can't do. Every reason gets a document.`;
    case "pointer":
      return "I check the deadline on the letter first.";
  }
}

export function admissionSummary(r: AdmissionRead, today = todayISO()): string {
  const lines: string[] = [];
  lines.push("REFUSED A SCHOOL PLACE: THE APPEAL");
  lines.push(`Read on ${letterDate(today)}.`);
  lines.push("");
  lines.push(admissionHeadline(r));
  lines.push("");
  lines.push(admissionBody(r));
  const tiles = tilesOf(r, today);
  if (tiles.length) {
    lines.push("");
    for (const t of tiles) lines.push(`${t.label}: ${t.value}. ${t.note}`);
  }
  if (r.reasons.length) {
    lines.push("");
    lines.push("YOUR REASONS, TESTED");
    for (const x of r.reasons) lines.push(`- ${x.head}: ${STRENGTH_LABEL[x.strength]}. ${x.why}`);
  }
  const steps = stepsOf(r);
  if (steps.length) {
    lines.push("");
    lines.push("WHAT TO DO");
    for (const s of steps) lines.push(`- ${s.title}. ${s.body}`);
  }
  const checks = checksOf(r);
  if (checks.length) {
    lines.push("");
    lines.push("WORTH KNOWING");
    for (const c of checks) lines.push(c.startsWith("–") ? `  ${c}` : `- ${c}`);
  }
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
  lines.push(`Your line: ${admissionRule(r)}`);
  lines.push("");
  lines.push("Not legal advice. From what you entered, with the School Admission Appeals Code 2022 (England). School days skip weekends, bank holidays and the holiday you entered. Free advice: Coram Child Law Advice; ACE Education's guides.");
  return lines.join("\n");
}

/* ------------------------------------------------------------------ */
/* Storage                                                             */
/* ------------------------------------------------------------------ */

const REGIONS: Region[] = ["eng", "wales", "scot", "ni"];
const ROUNDS: Round[] = ["main", "inyear"];
const YEARS: Year[] = ["reception", "infant", "junior", "y7", "other"];
const YNUS: YNU[] = ["yes", "no", "unsure"];
const STAGES: Stage[] = ["refused", "lodged", "lost", "won"];
const TYPES: SchoolType[] = ["academy", "maintained", "unsure"];
export const MISTAKES = Object.keys(MISTAKE_LABEL) as Mistake[];
export const REASONS = Object.keys(REASON_LABEL) as Reason[];

function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}

function manyOf<T extends string>(v: unknown, list: T[]): T[] {
  return Array.isArray(v) ? (v.filter((x, i, a) => typeof x === "string" && (list as string[]).includes(x) && a.indexOf(x) === i) as T[]) : [];
}

function str(v: unknown, max = 16): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

export function parseAdmissionInputs(raw: unknown): AdmissionInputs {
  if (!raw || typeof raw !== "object") return BLANK_ADMISSION;
  const r = raw as Record<string, unknown>;
  const date = (v: unknown) => (isISODate(str(v)) ? str(v) : "");
  const details: Partial<Record<Reason, ReasonDetail>> = {};
  if (r.details && typeof r.details === "object") {
    const d = r.details as Record<string, unknown>;
    for (const id of REASONS) {
      const x = d[id];
      if (x && typeof x === "object") {
        const o = x as Record<string, unknown>;
        details[id] = { what: str(o.what, 1200), same: oneOf(o.same, YNUS) as YNU, proof: oneOf(o.proof, YNUS) as YNU };
      }
    }
  }
  return {
    region: oneOf(r.region, REGIONS) as Region,
    round: oneOf(r.round, ROUNDS) as Round,
    year: oneOf(r.year, YEARS) as Year,
    ics: oneOf(r.ics, YNUS) as YNU,
    selective: oneOf(r.selective, YNUS) as YNU,
    ehcp: oneOf(r.ehcp, YNUS) as YNU,
    lookedAfter: oneOf(r.lookedAfter, YNUS) as YNU,
    stage: oneOf(r.stage, STAGES) as Stage,
    schoolType: oneOf(r.schoolType, TYPES) as SchoolType,
    refusedOn: date(r.refusedOn),
    deadlineOn: date(r.deadlineOn),
    lodgedOn: date(r.lodgedOn),
    hearingOn: date(r.hearingOn),
    decisionOn: date(r.decisionOn),
    mistakes: manyOf(r.mistakes, MISTAKES),
    mistakeNote: str(r.mistakeNote, 1200),
    reasons: manyOf(r.reasons, REASONS),
    details,
    hol1From: date(r.hol1From),
    hol1To: date(r.hol1To),
    child: str(r.child, 40),
    wanted: str(r.wanted, 80),
    offered: str(r.offered, 80),
  };
}

/**
 * Jordan, 10, refused Year 7 at Hillcrest Academy on offer day, offered Northgate: two
 * buses and 55 minutes each way. Jordan's parent had four reasons. Two pass
 * the substitution test (dyslexia support only Hillcrest has, with reports;
 * the journey), two don't (friends, "it's outstanding").
 */
export function admissionExample(today = todayISO()): AdmissionInputs {
  // Secondary offer day: 1 March, or the next weekday. From September, next year's.
  const [y, mo] = today.split("-").map(Number);
  let refused = `${mo >= 9 ? y + 1 : y}-03-01`;
  while (!isSchoolDay(refused, [])) refused = addDaysISO(refused, 1);
  return {
    ...BLANK_ADMISSION,
    region: "eng",
    round: "main",
    year: "y7",
    ics: "no",
    selective: "no",
    ehcp: "no",
    lookedAfter: "no",
    stage: "refused",
    schoolType: "academy",
    refusedOn: refused,
    reasons: ["sen", "travel", "wellbeing", "quality"],
    details: {
      sen: {
        what: "Jordan has dyslexia (educational psychologist's report, 2025) and is two years behind in reading. Hillcrest has a specialist literacy base with a trained teacher, small-group sessions four times a week and a reading programme Jordan's primary school says has worked for Jordan this year.",
        same: "no",
        proof: "yes",
      },
      travel: {
        what: "Hillcrest is a 25-minute walk on lit roads with one crossing. Northgate is 4.6 miles away: two buses and about 55 minutes each way, leaving before 7.40.",
        same: "no",
        proof: "unsure",
      },
      wellbeing: { what: "Jordan's friends are going to Hillcrest.", same: "unsure", proof: "no" },
      quality: { what: "Hillcrest is rated outstanding.", same: "", proof: "" },
    },
    child: "Jordan",
    wanted: "Hillcrest Academy",
    offered: "Northgate School",
  };
}

export { addSchoolDays, schoolDaysBetween };
