/**
 * The read behind "School Transport: Will the Council Pay, and What Do You
 * Write?" (/transport).
 *
 * A council's answer to a school transport application usually turns on two
 * phrases families never see defined: "statutory walking distance" and
 * "nearest suitable school". Both are fixed in law, and both are measured in
 * ways that surprise people:
 *
 *   - **The walking distance is along a walking route**, the shortest route a
 *     child could walk with reasonable safety, accompanied as necessary. It
 *     can use footpaths and cut-throughs the car can't, so it's often shorter
 *     than the road distance the family drives. 2 miles under age 8, 3 miles
 *     from 8 to 16 (Education Act 1996, s.444(5) and sch. 35B).
 *   - **"Nearest suitable school" is decided before anyone asks about
 *     transport.** For a child with an EHC plan, it's whatever section I of
 *     the plan says. If section I names one school without conditions,
 *     that school is treated as the nearest suitable school, however far it is
 *     (Ombudsman decisions, e.g. Halton 22 005 218; Surrey 21 011 993). If the
 *     council names the family's preferred school "on condition the parents
 *     provide transport", or names two schools, the transport appeal can't
 *     undo it: the place to challenge is the SEND Tribunal, against section I,
 *     within two months of the final plan (PD and AD v Stockton-on-Tees [2019]
 *     UKUT 57 (AAC) upheld that kind of wording).
 *
 * So the transport decision for a disabled child is often made months before
 * the transport form, in a sentence of the EHC plan families sign off on
 * without reading for it. That's the insight this tool is built around.
 *
 * The four routes to free transport for a child of compulsory school age in
 * England (sch. 35B), each to the "qualifying" (nearest suitable) school:
 *
 *   1. Special educational needs, a disability or mobility problem means they
 *      can't reasonably be expected to walk to it, whatever the distance.
 *   2. It's beyond the statutory walking distance (2 miles under 8, 3 from 8).
 *   3. It's within the distance, but there's no route they could walk with
 *      reasonable safety, accompanied as necessary.
 *   4. Extended rights, for families on low income (free school meals, or
 *      the maximum Working Tax Credit): aged 8 to 10, more than 2 miles to the
 *      nearest suitable school; aged 11 to 16, 2 to 6 miles to one of the three
 *      nearest suitable schools, or 2 to 15 miles to the nearest school
 *      preferred on grounds of religion or belief.
 *
 * Transport must be free and suitable: safe, reasonably stress-free, and
 * getting the child there ready to learn. The DfE's guidance, "Travel to
 * school for children of compulsory school age" (2023, replacing the 2014
 * "Home to school travel and transport guidance"), recommends maximum
 * journeys of 45 minutes for primary-age and 75 minutes for secondary-age
 * children as best practice. Mileage allowances or a personal travel budget
 * are only an option if the parent agrees.
 *
 * Appeals follow the guidance's two-stage process: ask for a stage one review
 * within 20 working days of the decision; a senior officer replies within 20
 * working days; escalate to stage two, an independent appeal panel, within 20
 * working days of that, and the panel should decide within 40 working days.
 * After that, the Local Government and Social Care Ombudsman (fault in how it
 * was handled) or judicial review (the law was misread).
 *
 * gov.uk, legislation.gov.uk and lgo.org.uk were blocked from the sandbox.
 * This rests on search summaries of council appeals pages that agreed
 * (Croydon, Lambeth, Sefton, Trafford, Wandsworth, West Sussex, Oxfordshire,
 * Staffordshire), council extended-rights pages (Derbyshire, Devon,
 * Buckinghamshire, Kent, Hertfordshire, Slough, Cheshire West), council
 * post-16 policy statements (Buckinghamshire, Portsmouth, Cheshire East,
 * Surrey, Devon), the Commons Library briefing on school transport (CBP
 * 8413), Ombudsman decision summaries on section I, and long-settled law.
 * **From memory, verify:** what the 2023 guidance says about whether a
 * parent can reasonably be expected to accompany a child (the parent's own
 * disability, other children at another school); the post-16 duties
 * (s.509AA, 31 May policy statement; s.508F for 19 to 25 with an EHC plan);
 * the Wales, Scotland and Northern Ireland distances below.
 *
 * Working days skip weekends and bank holidays in England.
 *
 * Not legal advice. Pure data and functions, no React.
 */

import { addMonthsISO, isISODate, letterDate, todayISO } from "./refund";
import { addSchoolDays } from "./exclusion";

export { isISODate, letterDate, todayISO };

export type Region = "" | "eng" | "wales" | "scot" | "ni";
/** Where you are with the council. */
export type Stage = "" | "asking" | "refused" | "review" | "offered";
/** EHC plan; SEN, disability or mobility needs without a plan; neither. */
export type Plan = "" | "ehcp" | "sen" | "none";
/** What section I of the EHC plan says about the school. */
export type SectionI = "" | "only" | "condition" | "notyet" | "unsure";
/** Without a plan: how this school ranks by distance among schools that could take them. */
export type Rank = "" | "nearest" | "three" | "further" | "unsure";
/** Could they walk the route, with an adult if needed? */
export type Walk = "" | "yes" | "needs" | "unsure";
export type YN = "" | "yes" | "no";
export type YNU = "" | "yes" | "no" | "unsure";
/** What the council said when it refused. */
export type Reason = "near" | "notnearest" | "accompany" | "safe" | "preference" | "none";
/** What's wrong with what the council has offered. */
export type Offer = "drive" | "long" | "alone" | "escort";
/** Why you can't walk them there yourself. */
export type Bar = "disabled" | "others" | "work";

export type TransportInputs = {
  region: Region;
  stage: Stage;
  /** Age on 1 September of this school year. */
  age: string;
  /** The walking route, in miles, as the council measured it (or as you have). */
  miles: string;
  plan: Plan;
  sectionI: SectionI;
  rank: Rank;
  walk: Walk;
  unsafe: YNU;
  lowIncome: YN;
  faith: YN;
  reasons: Reason[];
  offers: Offer[];
  bars: Bar[];
  /** Journey time offered, in minutes each way. */
  journey: string;
  /** The date of the council's refusal letter (or the stage one reply). */
  decisionOn: string;
  /** The date of the final EHC plan (for the SEND Tribunal clock). */
  planOn: string;
  child: string;
  council: string;
  school: string;
};

export const BLANK_TRANSPORT: TransportInputs = {
  region: "",
  stage: "",
  age: "",
  miles: "",
  plan: "",
  sectionI: "",
  rank: "",
  walk: "",
  unsafe: "",
  lowIncome: "",
  faith: "",
  reasons: [],
  offers: [],
  bars: [],
  journey: "",
  decisionOn: "",
  planOn: "",
  child: "",
  council: "",
  school: "",
};

/** Working days to ask for a stage one review, for the council to reply, and to escalate. */
export const STAGE_DAYS = 20;
/** Working days the stage two panel should take to decide. */
export const PANEL_DAYS = 40;
/** Months to appeal section I of a final EHC plan. */
export const TRIBUNAL_MONTHS = 2;
/** Best-practice maximum journey, minutes each way. */
export const JOURNEY_PRIMARY = 45;
export const JOURNEY_SECONDARY = 75;

export const REASON_LABEL: Record<Reason, string> = {
  near: "It's within walking distance",
  notnearest: "It isn't the nearest suitable school",
  accompany: "I could walk with them",
  safe: "The walking route is safe",
  preference: "It's a parental preference school",
  none: "No real reason given",
};

export const OFFER_LABEL: Record<Offer, string> = {
  drive: "Mileage, or a travel budget, so I drive them myself",
  long: "A journey that's far too long",
  alone: "A bus pass, but they can't travel alone",
  escort: "Shared transport with no escort, or the wrong vehicle",
};

export const BAR_LABEL: Record<Bar, string> = {
  disabled: "My own disability or health",
  others: "Other children to get to a different school at the same time",
  work: "My work hours",
};

/** One of the four routes to free transport. */
export type RouteStatus = "yes" | "maybe" | "no" | "na";
export type Route = { id: "needs" | "distance" | "unsafe" | "income"; label: string; status: RouteStatus; why: string };

export type Verdict = "likely" | "arguable" | "upstream" | "unlikely" | "under5" | "post16" | "other";

/** Is the school the qualifying ("nearest suitable") school? */
export type Qualifies = "yes" | "no" | "three" | "pending" | "unsure";

export type TransportRead = TransportInputs & {
  ageN: number;
  milesN: number | null;
  limit: number;
  qualifies: Qualifies;
  routes: Route[];
  verdict: Verdict;
  primary: boolean;
  journeyN: number | null;
  /** Clock dates. */
  stage1By: string;
  stage1Reply: string;
  stage2By: string;
  panelBy: string;
  tribunalBy: string;
};

function num(s: string, max: number): number | null {
  const v = parseFloat(s.replace(/[^\d.]/g, ""));
  return Number.isFinite(v) && v >= 0 ? Math.min(v, max) : null;
}

export function transportReady(inp: TransportInputs): boolean {
  if (!inp.region || !inp.stage) return false;
  if (inp.region !== "eng") return true;
  return num(inp.age, 30) !== null && !!inp.plan;
}

function qualifiesOf(inp: TransportInputs): Qualifies {
  if (inp.plan === "ehcp") {
    switch (inp.sectionI) {
      case "only":
        return "yes";
      case "condition":
        return "no";
      case "notyet":
        return "pending";
      default:
        return "unsure";
    }
  }
  switch (inp.rank) {
    case "nearest":
      return "yes";
    case "three":
      return "three";
    case "further":
      return "no";
    default:
      return "unsure";
  }
}

function fmtMiles(m: number): string {
  return `${Number.isInteger(m) ? m : m.toFixed(1)} mile${m === 1 ? "" : "s"}`;
}

function routesOf(inp: TransportInputs, ageN: number, milesN: number | null, limit: number, q: Qualifies): Route[] {
  const okSchool = q === "yes" || q === "pending";
  const maybeSchool = q === "unsure";
  const schoolNote =
    q === "no"
      ? inp.plan === "ehcp"
        ? " But section I makes the parents responsible for transport, so this route is closed unless section I changes."
        : " But it only counts to the nearest suitable school, and you've said this one isn't."
      : q === "three"
        ? " But it only counts to the nearest suitable school, and this is one of the three nearest, not the nearest."
        : maybeSchool
          ? " If this counts as the nearest suitable school."
          : q === "pending"
            ? " If section I names this school, without conditions."
            : "";
  const lift = (s: RouteStatus): RouteStatus => (s === "yes" && !okSchool ? (maybeSchool ? "maybe" : "no") : s);

  const r: Route[] = [];
  // 1. Needs.
  if (inp.plan === "none") r.push({ id: "needs", label: "Their needs mean they can't walk it", status: "na", why: "Only for a child with special educational needs, a disability or a mobility problem." });
  else {
    const s: RouteStatus = inp.walk === "needs" ? "yes" : inp.walk === "unsure" ? "maybe" : "no";
    r.push({
      id: "needs",
      label: "Their needs mean they can't walk it",
      status: lift(s),
      why:
        s === "yes"
          ? `Whatever the distance: a child who can't reasonably be expected to walk to school because of SEN, disability or mobility, even with an adult, is eligible.${schoolNote}`
          : s === "maybe"
            ? `The question is whether they could walk it reliably, every day, with an adult if needed: not on a good day. Say what happens on the way: bolting, road sense, fatigue, pain, meltdowns.${schoolNote}`
            : inp.walk === "yes"
              ? "You've said they could walk it with an adult. If that's only true on good days, say so: this route doesn't depend on distance at all."
              : "Not answered. Could they walk it every day, with an adult if needed? If not because of their needs, this route opens at any distance.",
    });
  }
  // 2. Distance.
  if (milesN === null)
    r.push({ id: "distance", label: `More than ${limit} miles`, status: okSchool || maybeSchool ? "maybe" : "no", why: `Add the walking route. Under 8 the limit is 2 miles; from 8 it's 3. Measured along the shortest route a child could walk with reasonable safety, with an adult if needed, which can be shorter than the road.${schoolNote}` });
  else {
    const over = milesN > limit;
    r.push({
      id: "distance",
      label: `More than ${limit} miles`,
      status: lift(over ? "yes" : "no"),
      why: over
        ? `${fmtMiles(milesN)} is over the ${limit}-mile statutory walking distance for a child of ${ageN}.${schoolNote}`
        : `${fmtMiles(milesN)} is within the ${limit}-mile limit for a child of ${ageN}.${limit === 3 && milesN > 2 && ageN === 8 ? " (At 7 the limit was 2 miles; turning 8 moved it.)" : ""} Check how it was measured: from which point of your home, to which gate, along which paths.`,
    });
  }
  // 3. Unsafe route.
  if (milesN !== null && milesN > limit) r.push({ id: "unsafe", label: "No safe walking route", status: "na", why: "Only matters within the walking distance." });
  else {
    const s: RouteStatus = inp.unsafe === "yes" ? "yes" : inp.unsafe === "unsure" ? "maybe" : "no";
    r.push({
      id: "unsafe",
      label: "No safe walking route",
      status: lift(s),
      why:
        s === "yes"
          ? `Within the distance, but no route a child could walk with reasonable safety, with an adult: no pavement on a fast road, no safe crossing, an unlit path. The council should have assessed the route, not the map.${schoolNote}`
          : s === "maybe"
            ? "Ask the council for its route assessment. A route is judged with an adult walking alongside, so the question is the road, not the child's road sense."
            : inp.unsafe === "no"
              ? "You've said there's a safe route."
              : "Not answered. If any stretch is unsafe even with an adult walking alongside, this route opens.",
    });
  }
  // 4. Low income.
  if (inp.lowIncome !== "yes")
    r.push({ id: "income", label: "Low-income extended rights", status: "na", why: "Only with free school meals, or the maximum Working Tax Credit, from age 8." });
  else if (ageN < 8) r.push({ id: "income", label: "Low-income extended rights", status: "na", why: "Extended rights start at 8; under 8 the walking distance is already 2 miles." });
  else if (ageN <= 10) {
    const s: RouteStatus = milesN === null ? "maybe" : milesN > 2 ? "yes" : "no";
    r.push({
      id: "income",
      label: "Low-income extended rights (8 to 10)",
      status: s === "yes" && q !== "yes" ? (maybeSchool || q === "pending" ? "maybe" : "no") : s,
      why: s === "no" ? "Aged 8 to 10 on free school meals, the limit drops to 2 miles; this route is within it." : "Aged 8 to 10 on free school meals, the limit drops from 3 miles to 2, to the nearest suitable school.",
    });
  } else {
    const inBand = milesN === null ? null : milesN >= 2 && milesN <= 6;
    const faithBand = milesN === null ? null : milesN >= 2 && milesN <= 15;
    let s: RouteStatus = inBand === null ? "maybe" : inBand && (q === "yes" || q === "three") ? "yes" : inBand && (q === "unsure" || q === "pending") ? "maybe" : "no";
    let why = "Aged 11 to 16 on free school meals: free transport to any of the three nearest suitable schools, if it's between 2 and 6 miles away.";
    if (s === "no" && inp.faith === "yes" && faithBand) {
      s = "maybe";
      why += " This one isn't, but there's a second rule: 2 to 15 miles to the nearest school you've chosen on grounds of religion or belief.";
    } else if (s === "no" && milesN !== null) why += milesN < 2 ? " This route is under 2 miles." : milesN > 6 ? " This route is over 6 miles." : " This school isn't one of the three nearest.";
    r.push({ id: "income", label: "Low-income extended rights (11 to 16)", status: s, why });
  }
  return r;
}

export function readTransport(inp: TransportInputs, today = todayISO()): TransportRead | null {
  if (!transportReady(inp)) return null;
  const ageN = Math.round(num(inp.age, 30) ?? 0);
  const milesN = num(inp.miles, 200);
  const limit = ageN < 8 ? 2 : 3;
  const q = qualifiesOf(inp);
  const routes = inp.region === "eng" && ageN >= 5 && ageN < 16 ? routesOf(inp, ageN, milesN, limit, q) : [];
  let verdict: Verdict;
  if (inp.region !== "eng") verdict = "other";
  else if (ageN < 5) verdict = "under5";
  else if (ageN >= 16) verdict = "post16";
  else if (routes.some((r) => r.status === "yes")) verdict = "likely";
  else if (inp.plan === "ehcp" && q === "no") verdict = "upstream";
  else if (routes.some((r) => r.status === "maybe")) verdict = "arguable";
  else verdict = "unlikely";

  const decisionOn = isISODate(inp.decisionOn) ? inp.decisionOn : "";
  const planOn = isISODate(inp.planOn) ? inp.planOn : "";
  let stage1By = "";
  let stage1Reply = "";
  let stage2By = "";
  let panelBy = "";
  if (inp.region === "eng" && decisionOn) {
    if (inp.stage === "refused" || inp.stage === "offered") {
      stage1By = addSchoolDays(decisionOn, STAGE_DAYS, []);
      const sent = today > decisionOn && today <= stage1By ? today : decisionOn;
      stage1Reply = addSchoolDays(sent, STAGE_DAYS, []);
    }
    if (inp.stage === "review") {
      stage2By = addSchoolDays(decisionOn, STAGE_DAYS, []);
      const sent = today > decisionOn && today <= stage2By ? today : decisionOn;
      panelBy = addSchoolDays(sent, PANEL_DAYS, []);
    }
  }
  const tribunalBy = inp.region === "eng" && inp.plan === "ehcp" && inp.sectionI === "condition" && planOn ? addMonthsISO(planOn, TRIBUNAL_MONTHS) : "";
  return {
    ...inp,
    decisionOn,
    planOn,
    ageN,
    milesN,
    limit,
    qualifies: q,
    routes,
    verdict,
    primary: ageN < 11,
    journeyN: num(inp.journey, 600),
    stage1By,
    stage1Reply,
    stage2By,
    panelBy,
    tribunalBy,
  };
}

function nm(r: TransportRead): string {
  return r.child || "your child";
}

const TURNS_ON: Record<Route["id"], string> = {
  needs: "whether their needs mean they can't reasonably be expected to walk it",
  distance: "the length of the walking route",
  unsafe: "whether the walking route is safe",
  income: "the low-income distances",
};

export function transportHeadline(r: TransportRead): string {
  const c = r.child || "Your child";
  if (r.stage === "offered" && (r.verdict === "likely" || r.verdict === "arguable"))
    return r.offers.length ? "It has to be free, and it has to be suitable" : "Check that what's offered is suitable";
  switch (r.verdict) {
    case "other":
      return r.region === "scot" ? "Scotland: 2 or 3 miles to the catchment school" : r.region === "wales" ? "Wales: 2 or 3 miles, primary or secondary" : "Northern Ireland: 2 or 3 miles, primary or post-primary";
    case "under5":
      return "Under 5: no legal right yet, but ask";
    case "post16":
      return "16 or over: it's the council's policy, not a right";
    case "likely":
      return `${c} looks eligible: ${r.routes.filter((x) => x.status === "yes").length > 1 ? "more than one way in" : "one route is enough"}`;
    case "upstream":
      return "The transport was decided in section I";
    case "arguable":
      return r.qualifies === "pending" ? "Get section I right first" : "Arguable: it turns on facts you can show";
    case "unlikely":
      return "Not on what you've entered, but check how they measured";
  }
}

export function transportBody(r: TransportRead): string {
  const c = nm(r);
  switch (r.verdict) {
    case "other":
      if (r.region === "scot")
        return "In Scotland the council must provide free transport to the school a child is zoned for if they live more than 2 miles away (under 8) or 3 miles (8 and over), by the nearest available walking route; many councils use shorter distances in their own policy, and must consider additional support needs. If you chose a school by placing request, transport is usually your cost. Ask the council for its school transport policy and how to appeal. (From memory; check the council's policy.)";
      if (r.region === "wales")
        return "In Wales, under the Learner Travel (Wales) Measure 2008, the council must provide free transport to the nearest suitable school for primary pupils living 2 miles or more away and secondary pupils 3 miles or more, and must assess the travel needs of learners with additional learning needs. Ask the council for its learner travel policy and how to appeal. (From memory; check the council's policy.)";
      return "In Northern Ireland the Education Authority provides transport for primary pupils living over 2 miles and post-primary pupils over 3 miles from the school, if they couldn't get a place at a suitable school nearer; children with a statement of SEN are assessed on need. Ask the Education Authority how to appeal. (From memory; check the EA's policy.)";
    case "under5":
      return `The council's legal duty starts at compulsory school age: the term after ${c}'s fifth birthday. Before then, it's the council's choice, and many councils do help reception children, especially with SEN. Ask for their policy in writing. Note the date ${c} turns 5: the duty starts the next term, and you can apply then.`;
    case "post16":
      return `There's no automatic right to free transport from 16. The council must publish a post-16 transport policy statement by 31 May each year saying what it provides, and it can ask for a contribution, often reduced or waived on low income. For a young person with an EHC plan the statement must cover how it supports them to get to their course. From 19 to 25 with an EHC plan, if the council decides transport is necessary, it has to be free. Ask for the statement and apply under it; the appeal is the one the statement sets out. The 16 to 19 Bursary can also cover travel.`;
    case "likely": {
      const yes = r.routes.filter((x) => x.status === "yes");
      const ehcpLine = r.plan === "ehcp" && r.qualifies === "yes" ? ` Because section I names only this school, it counts as ${c}'s nearest suitable school, however far it is.` : "";
      return `On what you've entered, ${c} meets the legal test: ${yes
        .map((x) =>
          x.id === "needs"
            ? "their needs mean they can't reasonably be expected to walk it"
            : x.id === "distance"
              ? `the walking route is over ${r.limit} miles`
              : x.id === "unsafe"
                ? "there's no safe walking route"
                : "the low-income extended rights cover this school",
        )
        .join("; and ")}.${ehcpLine} If so, the council has a duty, not a choice: it must arrange suitable transport, free of charge. It can choose how (a bus, a taxi, a travel pass, or a mileage allowance only if you agree), but not whether. ${
        r.stage === "asking"
          ? "Apply in writing, saying which route you rely on."
          : r.stage === "offered"
            ? `So the question now is whether what's offered is suitable: safe, reasonably stress-free, and getting ${c} there ready to learn. Say what's wrong with it, in writing; if the council won't change it, that's a stage one review.`
            : r.stage === "review"
              ? "Stage one got it wrong. Take it to the independent appeal panel, answering what stage one said, point by point."
              : "The refusal has to answer that. Ask for a stage one review, naming the route you rely on."
      }`;
    }
    case "upstream":
      return `Section I names this school on condition that you provide transport, or names a nearer school too. Then this school isn't ${c}'s "nearest suitable school" in law, and a transport appeal can't change that: the panel applies section I, it doesn't rewrite it. The place to challenge it is the SEND Tribunal, against section I itself: that the named nearer school isn't suitable, or that the cost difference isn't what the council says. ${r.tribunalBy ? `That's within two months of the final plan: by ${letterDate(r.tribunalBy)}.` : "That's within two months of the final plan (or one month after a mediation certificate, if later)."} After that, ask for it at the next annual review.`;
    case "arguable":
      if (r.qualifies === "pending")
        return `For a child with an EHC plan, the transport question is settled in section I, before anyone fills in a transport form. If the final plan names only this school, it counts as ${c}'s nearest suitable school, however far away. If it names it "as a parental preference, with parents responsible for transport", or names a nearer school too, the right to transport there is gone, and only the SEND Tribunal can change it. Read the draft for that sentence and answer it now, while it's a draft.`;
      return `Nothing here rules ${c} in or out yet. It turns on ${r.routes
        .filter((x) => x.status === "maybe")
        .map((x) => TURNS_ON[x.id])
        .join(", or ")}. Those are facts you can show: a route walked and photographed, a letter from a professional who knows ${c}, the council's own measurement. Councils decide on what's in front of them.`;
    case "unlikely":
      return `On what you've entered, none of the four legal routes applies: ${r.plan === "none" ? "there's no SEN or disability route" : `${c} could walk it`}, it's within ${r.limit} miles, ${r.unsafe === "no" ? "the route is safe" : "nothing unsafe is marked on the route"}${r.lowIncome === "yes" ? ", and it's outside the low-income distances" : ""}. Two things are still worth doing. Ask how the council measured the route, because the measurement is often where it goes wrong: a footpath that floods, a gate locked before school, a field with no light in winter. And ask about its discretionary policy: councils can help beyond the law, and some do for medical reasons, siblings, or a move mid-year.`;
  }
}

export type Tile = { label: string; value: string; note: string };

export function tilesOf(r: TransportRead): Tile[] {
  if (r.region !== "eng" || r.verdict === "under5" || r.verdict === "post16") return [];
  const t: Tile[] = [];
  t.push({ label: "Walking limit", value: `${r.limit} miles`, note: r.ageN < 8 ? "Under 8." : "From 8 to 16." });
  t.push({
    label: "Their route",
    value: r.milesN === null ? "—" : fmtMiles(r.milesN),
    note: r.milesN === null ? "Add the walking route." : r.milesN > r.limit ? "Over the limit." : "Within the limit.",
  });
  t.push({
    label: r.plan === "ehcp" ? "Section I" : "This school",
    value:
      r.qualifies === "yes"
        ? "Nearest suitable"
        : r.qualifies === "three"
          ? "One of 3 nearest"
          : r.qualifies === "no"
            ? r.plan === "ehcp"
              ? "You pay"
              : "Not nearest"
            : r.qualifies === "pending"
              ? "Not final yet"
              : "Check",
    note:
      r.plan === "ehcp"
        ? r.qualifies === "yes"
          ? "Named alone, so it counts."
          : r.qualifies === "no"
            ? "Only the tribunal can change it."
            : r.qualifies === "pending"
              ? "Read the draft for it now."
              : "Look at the wording."
        : r.qualifies === "three"
          ? "Counts only for low income, 11 to 16."
          : "With a place, that could meet their needs.",
  });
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

export function clockOf(r: TransportRead, today: string): ClockStep[] {
  if (r.region !== "eng") return [];
  const c: ClockStep[] = [];
  if (r.stage === "refused" || r.stage === "offered") {
    if (r.decisionOn) c.push({ id: "dec", label: r.stage === "offered" ? "The council's offer" : "The council's refusal", on: r.decisionOn, status: "info", what: "The working days count from the date you received it. Keep the envelope or the email." });
    c.push({
      id: "s1",
      label: "Last day to ask for a stage one review",
      on: r.stage1By,
      status: r.stage1By ? status(r.stage1By, today) : "later",
      what: "20 working days from the decision, in writing, saying why it's wrong and what you want. A senior officer who wasn't involved looks again.",
    });
    if (r.stage1Reply)
      c.push({ id: "s1r", label: "The council should reply by", on: r.stage1Reply, status: status(r.stage1Reply, today), what: "20 working days from your request, with reasons and how to go to stage two." });
  }
  if (r.stage === "review") {
    if (r.decisionOn) c.push({ id: "dec", label: "The stage one reply", on: r.decisionOn, status: "info", what: "The 20 working days to escalate count from here." });
    c.push({
      id: "s2",
      label: "Last day to escalate to stage two",
      on: r.stage2By,
      status: r.stage2By ? status(r.stage2By, today) : "later",
      what: "An independent appeal panel. You can send written evidence and speak to it, in person or by video.",
    });
    if (r.panelBy)
      c.push({ id: "panel", label: "The panel should decide by", on: r.panelBy, status: status(r.panelBy, today), what: "40 working days from your request. After that: the Ombudsman for how it was handled, or judicial review if the law was misread." });
  }
  if (r.tribunalBy)
    c.push({
      id: "trib",
      label: "Last day to appeal section I to the SEND Tribunal",
      on: r.tribunalBy,
      status: status(r.tribunalBy, today),
      what: "Two months from the final plan, or one month from a mediation certificate if later. Get the mediation certificate first (you only need to have considered mediation for a school-only appeal).",
    });
  return c;
}

export type Step = { title: string; body: string };

export function stepsOf(r: TransportRead): Step[] {
  const c = nm(r);
  if (r.verdict === "other")
    return [
      { title: "Ask for the policy", body: "The council's (or the EA's) school transport policy, and its appeal process, in writing." },
      { title: "Apply in writing", body: `Distance by the walking route, ${c}'s needs, and anything unsafe on the way.` },
      { title: "Appeal in time", body: "Ask how long you have, the day you get a refusal." },
    ];
  if (r.verdict === "under5") return [{ title: "Ask for the council's policy for reception children", body: "In writing; many help, especially with SEN." }, { title: "Note the term after their 5th birthday", body: "The legal duty starts then. Apply for that term." }];
  if (r.verdict === "post16")
    return [
      { title: "Find the post-16 transport policy statement", body: "On the council's website, published by 31 May for the next school year." },
      { title: "Apply under it, early", body: "Many close applications in the summer. Ask about a reduced contribution on low income." },
      { title: "Ask the school or college about the 16 to 19 Bursary", body: "It can cover travel costs for students on low income or with an EHC plan and benefits." },
    ];
  const s: Step[] = [];
  if (r.plan === "ehcp" && (r.qualifies === "pending" || r.qualifies === "unsure"))
    s.push({ title: "Read section I for the transport sentence", body: "\"Parental preference\", \"parents responsible for transport\", or a second, nearer school named. If it's there in a draft, write back within 15 days asking for this school alone. If it's in a final plan, that's a SEND Tribunal appeal." });
  if (r.verdict === "upstream")
    s.push({ title: "Decide on a section I appeal", body: `Is the nearer school really able to meet ${c}'s needs? Has the council costed the transport fairly against the difference? IPSEA's advice line can help you judge it.` });
  if (r.stage === "asking")
    s.push({ title: "Apply in writing, naming the route you rely on", body: "Use the council's form, and attach a letter: the legal route, the facts and the evidence. A form alone gets a form answer." });
  if (r.stage === "refused" || r.stage === "offered")
    s.push({ title: "Ask for a stage one review within 20 working days", body: "Numbered points, each answering what the council said. Ask for its route measurement and any route safety assessment in the same letter." });
  if (r.stage === "review") s.push({ title: "Escalate to stage two within 20 working days", body: "Send everything again, plus anything new. Ask to speak to the panel." });
  if (r.routes.some((x) => x.id === "needs" && x.status !== "na" && x.status !== "no"))
    s.push({ title: "Get one letter about the walk itself", body: `From someone who knows ${c}: a paediatrician, OT, specialist teacher or the school's SENCO. About the journey on foot, not the diagnosis: road safety, running off, fatigue, pain, what happens after.` });
  if (r.routes.some((x) => x.id === "distance" && x.status !== "na") || r.routes.some((x) => x.id === "unsafe" && x.status !== "na" && x.status !== "no"))
    s.push({ title: "Walk the route the council measured", body: "At school time, in winter if you can. Photograph what makes it unsafe: no pavement, no crossing, no lights, a locked gate, water. Time it." });
  if (r.stage === "offered" && r.offers.length) s.push({ title: "Say what's unsuitable, and what would work", body: "Unsuitable isn't a preference: it's a journey a child can't manage safely or arrive ready to learn after." });
  s.push({ title: "If it fails at stage two", body: "The Local Government and Social Care Ombudsman looks at fault in how it was decided (free). Judicial review is for a misreading of the law, and needs a solicitor quickly." });
  return s;
}

export function checksOf(r: TransportRead): string[] {
  if (r.verdict === "other" || r.verdict === "under5" || r.verdict === "post16") return ["Free advice: IPSEA or your local SENDIASS for a child with SEN; Contact's helpline for families with disabled children."];
  const c: string[] = [];
  c.push("The walking distance is measured along the shortest route a child could walk with reasonable safety, with an adult if needed. That can use footpaths the car can't, so it's often shorter than the drive. Ask for the council's map.");
  if (r.plan === "ehcp")
    c.push("Section I decides the \"nearest suitable school\". Named alone, without conditions, it counts, however far. Named \"as a parental preference, parents to provide transport\", or beside a nearer school, it doesn't, and only the SEND Tribunal can change that.");
  if (r.plan !== "none") c.push("SEN or disability doesn't need a diagnosis or an EHC plan for the needs route: the question is whether they can reasonably be expected to walk it.");
  if (r.reasons.includes("accompany") || r.bars.length)
    c.push("A route is judged with an adult walking alongside if needed. Whether you can be expected to do that every day is a separate question the council should ask about your circumstances: your own health, other children going the other way. Work hours alone often aren't enough, but say so if it's all of them.");
  c.push(`Transport has to be free and suitable: safe, reasonably stress-free, and getting ${nm(r)} there ready to learn. The DfE's guidance treats ${JOURNEY_PRIMARY} minutes each way for primary and ${JOURNEY_SECONDARY} for secondary as the best-practice maximum.`);
  c.push("Mileage or a personal travel budget, with you driving, is only an option if you agree. You can say no and ask for transport.");
  if (r.ageN === 7 || r.ageN === 8) c.push("The walking limit goes from 2 miles to 3 at age 8. A council can reassess then; if the route is between 2 and 3 miles, expect the question.");
  if (r.ageN === 10 || r.ageN === 11) c.push("Moving to secondary: transport doesn't carry over. Apply again for the new school, and if there's an EHC plan, read the amended section I before 15 February.");
  if (r.lowIncome === "yes")
    c.push("Low income here has meant free school meals on the means test (on Universal Credit, earnings under £7,400 a year after tax), or the maximum Working Tax Credit. Free school meals widened to every Universal Credit family in September 2026, and some councils say the wider group doesn't get extended rights. Ask yours which test it uses.");
  c.push("Moving home, or a new school mid-year? Apply again straight away. Eligibility is for a child, a home and a school together.");
  return c;
}

export type DateLine = { on: string; title: string; body: string };

export function remindersOf(r: TransportRead, today: string): DateLine[] {
  const d: DateLine[] = [];
  const add = (on: string, title: string, body: string) => {
    if (on && on >= today) d.push({ on, title, body });
  };
  if (r.stage1By) add(r.stage1By, "Last day to ask for a stage one transport review", "In writing, with the numbered points.");
  if (r.stage1Reply) add(r.stage1Reply, "Council should have replied to the stage one review", "If not, chase in writing and ask for stage two details.");
  if (r.stage2By) add(r.stage2By, "Last day to escalate to the transport appeal panel", "Stage two, in writing, with any new evidence.");
  if (r.panelBy) add(r.panelBy, "Appeal panel should have decided", "If not, complain; then the Ombudsman.");
  if (r.tribunalBy) add(r.tribunalBy, "Last day to appeal section I to the SEND Tribunal", "Mediation certificate first.");
  return d.sort((a, b) => (a.on < b.on ? -1 : a.on > b.on ? 1 : 0));
}

export type Message = { id: string; title: string; note: string; text: string };

function sign(): string {
  return "Yours sincerely,\n\n[Your name]\n[Your address]\n[Your phone and email]";
}

function head(r: TransportRead, to: string, subject: string): string {
  return [`To: ${to}`, `Date: ${letterDate(todayISO())}`, "", `Re: ${r.child || "[child's name]"}, date of birth [date]${r.school ? `, ${r.school}` : ", [school]"}`, subject, "", "Dear Sir or Madam,", "", ""].join("\n");
}

function groundsOf(r: TransportRead): string[] {
  const c = r.child || "my child";
  const C = r.child || "My child";
  const g: string[] = [];
  const route = (id: Route["id"]) => r.routes.find((x) => x.id === id);
  if (r.plan === "ehcp" && r.qualifies === "yes")
    g.push(`${r.school || "The school"} is ${c}'s nearest suitable school. Section I of ${c}'s EHC plan names it, and only it, without any condition about transport. The council has decided it is the school ${c} should attend; it is therefore the qualifying school for transport, whatever its distance from other schools.`);
  if (r.qualifies === "yes" && r.plan !== "ehcp") g.push(`${r.school || "The school"} is the nearest school with a place that could meet ${c}'s needs.`);
  const n = route("needs");
  if (n && (n.status === "yes" || n.status === "maybe"))
    g.push(`Because of ${c}'s [special educational needs / disability / mobility problem], ${c} cannot reasonably be expected to walk to school, even accompanied, whatever the distance (Education Act 1996, schedule 35B). On the way, [what happens: e.g. ${c} runs into the road without warning; can't walk more than [distance] without pain; is too exhausted on arrival to learn]. The enclosed letter from [professional] describes this.`);
  const d = route("distance");
  if (d && (d.status === "yes" || d.status === "maybe"))
    g.push(`The shortest walking route from our home to the school is ${r.milesN !== null ? fmtMiles(r.milesN) : "[distance] miles"}, over the statutory walking distance of ${r.limit} miles for a child of ${r.ageN}. Please send me the route you measured, the start and end points, and the tool you used.`);
  const u = route("unsafe");
  if (u && (u.status === "yes" || u.status === "maybe"))
    g.push(`There is no route ${c} could walk with reasonable safety, even accompanied: [no pavement for [distance] on [road], a [speed] limit, no safe crossing at [place], unlit in winter]. Photographs attached. Please send me any route safety assessment the council has carried out.`);
  const i = route("income");
  if (i && (i.status === "yes" || i.status === "maybe"))
    g.push(`${C} is eligible for free school meals. Under the low-income extended rights, ${r.ageN <= 10 ? "a child aged 8 to 10 is eligible if the nearest suitable school is more than 2 miles away" : r.faith === "yes" && i.status === "maybe" ? "a child aged 11 to 16 is eligible for a school between 2 and 15 miles away that is the nearest school preferred on grounds of religion or belief" : "a child aged 11 to 16 is eligible for any of the three nearest suitable schools between 2 and 6 miles away"}, and this school is.`);
  if (r.reasons.includes("accompany") || r.bars.length) {
    const why = r.bars.map((b) => (b === "disabled" ? "my own [disability / health condition: describe briefly]" : b === "others" ? "I take [brother/sister] to [other school] at the same time, in the other direction" : "my working hours, [times], which I cannot change")).join("; ");
    g.push(`The council says I could walk with ${c}. I cannot reasonably be expected to do so every day because of ${why || "[reasons]"}. The guidance asks the council to consider a parent's circumstances, not to assume an adult is always available.`);
  }
  if (r.reasons.includes("none")) g.push("The decision gives no reasons I can respond to. Please tell me which eligibility category was considered, and why each was refused.");
  if (!g.length) g.push("[Say which part of the decision is wrong, and why, with evidence.]");
  return g.map((x, k) => `${k + 1}. ${x}`);
}

export function messagesOf(r: TransportRead): Message[] {
  if (r.region !== "eng" || r.verdict === "under5" || r.verdict === "post16") return [];
  const m: Message[] = [];
  const c = r.child || "my child";
  const to = r.council ? `School travel team, ${r.council}` : "School travel team, [council]";

  if (r.plan === "ehcp" && (r.qualifies === "pending" || r.qualifies === "unsure"))
    m.push({
      id: "sectioni",
      title: "To the SEN team: section I and transport",
      note: "Send with your response to the draft plan (15 days), or at the annual review. It asks for the wording that keeps the transport question open.",
      text:
        head(r, r.council ? `SEN team, ${r.council}` : "SEN team, [council]", "Draft EHC plan: section I") +
        [
          `I ask that section I of ${c}'s plan names ${r.school || "[school]"}, and only that school, without any statement that the placement depends on parents providing transport.`,
          "",
          `If the council's view is that a different, nearer school could meet ${c}'s needs, please tell me now, in writing, which school, why the council thinks it is suitable, and the comparative costs it relied on, including transport. I would want to respond before the plan is finalised.`,
          "",
          "If the final plan names a school on condition that I provide transport, please treat this letter as notice that I disagree, so the decision letter includes my right of appeal to the First-tier Tribunal (SEND).",
          "",
          sign(),
        ].join("\n"),
    });

  if (r.stage === "asking" && (r.verdict === "likely" || r.verdict === "arguable"))
    m.push({
      id: "apply",
      title: "With the application: why they're eligible",
      note: "Attach to the council's form. Naming the legal route makes it harder to refuse on a box-ticking reason.",
      text: head(r, to, "Application for home to school transport") + ["I am applying for free home to school transport for " + c + ". " + `${r.child || "They"} ${r.ageN ? `is ${r.ageN}` : ""} and attends ${r.school || "[school]"}.`, "", "I rely on the following:", "", ...groundsOf(r), "", "Please confirm the arrangements, or, if you refuse, give your reasons for each point and tell me how to ask for a review.", "", sign()].join("\n"),
    });

  if (r.verdict === "upstream")
    m.push({
      id: "upstream",
      title: "To the SEN team: the reasons behind section I",
      note: "What you need to decide on a SEND Tribunal appeal, and what you'd put in it. Send now; the two months run regardless.",
      text:
        head(r, r.council ? `SEN team, ${r.council}` : "SEN team, [council]", "EHC plan: section I and transport") +
        [
          `Section I of ${c}'s EHC plan names ${r.school || "[school]"} on condition that I provide transport [or: names [nearer school] as well]. Please send me, within 10 working days:`,
          "",
          `1. Which school the council considers suitable for ${c} and nearer, and why it considers that school able to meet the needs in section F.`,
          "2. The comparative costs the council relied on, including transport to each school, and how they were calculated.",
          "3. Whether that school was consulted, and its reply.",
          "",
          `I am considering an appeal to the First-tier Tribunal (SEND) against section I. Please confirm the date of the final plan and send the mediation adviser's details.`,
          "",
          sign(),
        ].join("\n"),
    });

  if (r.verdict !== "upstream" && (r.stage === "refused" || (r.stage === "offered" && !r.offers.length)))
    m.push({
      id: "stage1",
      title: "Stage one review request",
      note: `Within 20 working days of the decision${r.stage1By ? `: by ${letterDate(r.stage1By)}` : ""}. Numbered, so the reply has to answer each.`,
      text:
        head(r, to, `Request for a stage one review of the decision dated ${r.decisionOn ? letterDate(r.decisionOn) : "[date]"}`) +
        [
          `I ask for a stage one review of the council's decision to refuse home to school transport for ${c}. The decision is wrong for these reasons:`,
          "",
          ...groundsOf(r),
          "",
          "Please also send me, within 10 working days so I can add to this request: the route the council measured and how, any route safety assessment, and every document the decision relied on.",
          "",
          "I would like a written decision with reasons, and the details of stage two if the decision stands. While this is reviewed, I ask the council to consider providing transport so that " + c + " doesn't miss school.",
          "",
          sign(),
        ].join("\n"),
    });

  if (r.stage === "offered" && r.offers.length) {
    const pts: string[] = [];
    if (r.offers.includes("drive")) pts.push("I do not agree to drive " + c + " myself for a mileage allowance or personal travel budget. That can only be arranged with a parent's agreement. Please arrange transport.");
    if (r.offers.includes("long"))
      pts.push(`The journey offered is ${r.journeyN ? `${r.journeyN} minutes` : "[minutes]"} each way. The DfE's guidance treats ${r.primary ? JOURNEY_PRIMARY : JOURNEY_SECONDARY} minutes as the best-practice maximum for a ${r.primary ? "primary" : "secondary"}-age child, and ${c} [arrives distressed / exhausted / unable to learn: describe]. Transport must be reasonably stress-free so a child arrives ready to learn.`);
    if (r.offers.includes("alone")) pts.push(`${c} cannot travel alone on public transport because [reason]. A pass alone is not suitable transport for ${c}.`);
    if (r.offers.includes("escort")) pts.push(`${c} needs [an escort / a seat away from other children / a vehicle with [equipment]] because [reason]. Without it the journey isn't safe.`);
    m.push({
      id: "offer",
      title: "To the council: what's offered isn't suitable",
      note: "Ask them to change it first. If they won't, this is your stage one review: send within 20 working days of the offer.",
      text:
        head(r, to, "Home to school transport: the arrangements offered") +
        [`Thank you for agreeing that ${c} is eligible. The arrangements offered are not suitable:`, "", ...pts.map((p, k) => `${k + 1}. ${p}`), "", "Please confirm suitable arrangements within 10 working days. If the council won't change them, please treat this as a request for a stage one review.", "", sign()].join("\n"),
    });
  }

  if (r.stage === "review")
    m.push({
      id: "stage2",
      title: "Stage two: to the independent appeal panel",
      note: `Within 20 working days of the stage one reply${r.stage2By ? `: by ${letterDate(r.stage2By)}` : ""}. Answer what stage one said, point by point, and ask to speak.`,
      text:
        head(r, to, "Request for a stage two appeal: home to school transport") +
        [`I ask for the council's stage one decision dated ${r.decisionOn ? letterDate(r.decisionOn) : "[date]"} to go to an independent appeal panel. My grounds are:`, "", ...groundsOf(r), `${groundsOf(r).length + 1}. The stage one decision [did not answer point [n] / relied on [x], which is wrong because ...].`, "", "I would like to attend and speak to the panel (in person or by video), and to see the council's written case before the hearing.", "", sign()].join("\n"),
    });

  if ((r.stage === "refused" || r.stage === "review") && (r.reasons.includes("near") || r.reasons.includes("safe")))
    m.push({
      id: "route",
      title: "Asking for the measurement",
      note: "Short, and worth sending today. The council's own map is often where the error is.",
      text:
        head(r, to, "Request for the route measurement") +
        [`Please send me the walking route the council measured from our home to ${r.school || "[school]"}: a map, the start and end points (which door or boundary, which school gate), the tool used, and the distance. If the council assessed the route's safety, please send that assessment, with the date and time of day it was walked.`, "", sign()].join("\n"),
    });

  return m;
}

export function transportRule(r: TransportRead): string {
  switch (r.verdict) {
    case "other":
      return "I ask for the transport policy and the appeal deadline in writing, the day I get a no.";
    case "under5":
      return "The duty starts the term after they turn 5: I ask before, and apply then.";
    case "post16":
      return "From 16 it's the council's policy statement: I read it, and apply under it.";
    case "upstream":
      return "Transport is decided when the school is named: section I first, then the bus.";
    case "likely":
      return r.stage === "offered" ? "Free and suitable: both, not one." : "It's a duty, not a favour: I name the route I rely on.";
    case "arguable":
      return r.qualifies === "pending" ? "I read section I for the transport sentence before I agree it." : "Councils decide on what's in front of them: I put the walk on paper.";
    case "unlikely":
      return "I ask how they measured it before I accept the distance.";
  }
}

const STAGE_SHORT: Record<Exclude<Stage, "">, string> = {
  asking: "about to apply",
  refused: "refused",
  review: "refused again at stage one",
  offered: "offered something unsuitable",
};

export function transportSummary(r: TransportRead, today = todayISO()): string {
  const L: string[] = [];
  L.push("SCHOOL TRANSPORT: WILL THE COUNCIL PAY?");
  L.push(`Read on ${letterDate(today)}. Where you are: ${r.stage ? STAGE_SHORT[r.stage] : ""}.`);
  L.push("");
  L.push(transportHeadline(r));
  L.push("");
  L.push(transportBody(r));
  if (r.routes.length) {
    L.push("");
    L.push("THE FOUR WAYS IN");
    for (const x of r.routes) L.push(`- [${x.status === "yes" ? "YES" : x.status === "maybe" ? "MAYBE" : x.status === "no" ? "NO" : "N/A"}] ${x.label}. ${x.why}`);
  }
  const clock = clockOf(r, today);
  if (clock.length) {
    L.push("");
    L.push("THE CLOCK (WORKING DAYS)");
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
  L.push(`Your line: ${transportRule(r)}`);
  L.push("");
  L.push("Not legal advice. From what you entered, with the Education Act 1996 (s.508B, sch. 35B) and the DfE's travel to school guidance (2023) for England. Working days skip weekends and bank holidays. Free advice: IPSEA, your local SENDIASS, Contact.");
  return L.join("\n");
}

const REGIONS: Region[] = ["eng", "wales", "scot", "ni"];
const STAGES: Stage[] = ["asking", "refused", "review", "offered"];
const PLANS: Plan[] = ["ehcp", "sen", "none"];
const SECTIONS: SectionI[] = ["only", "condition", "notyet", "unsure"];
const RANKS: Rank[] = ["nearest", "three", "further", "unsure"];
const WALKS: Walk[] = ["yes", "needs", "unsure"];
const YNS: YN[] = ["yes", "no"];
const YNUS: YNU[] = ["yes", "no", "unsure"];
const REASONS: Reason[] = ["near", "notnearest", "accompany", "safe", "preference", "none"];
const OFFERS: Offer[] = ["drive", "long", "alone", "escort"];
const BARS: Bar[] = ["disabled", "others", "work"];

function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}

function manyOf<T extends string>(v: unknown, list: T[]): T[] {
  return Array.isArray(v) ? (v.filter((x) => typeof x === "string" && (list as string[]).includes(x)) as T[]) : [];
}

function str(v: unknown, max = 16): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

export function parseTransportInputs(raw: unknown): TransportInputs {
  if (!raw || typeof raw !== "object") return BLANK_TRANSPORT;
  const r = raw as Record<string, unknown>;
  const date = (v: unknown) => (isISODate(str(v)) ? str(v) : "");
  return {
    region: oneOf(r.region, REGIONS),
    stage: oneOf(r.stage, STAGES),
    age: str(r.age, 3),
    miles: str(r.miles, 6),
    plan: oneOf(r.plan, PLANS),
    sectionI: oneOf(r.sectionI, SECTIONS),
    rank: oneOf(r.rank, RANKS),
    walk: oneOf(r.walk, WALKS),
    unsafe: oneOf(r.unsafe, YNUS) as YNU,
    lowIncome: oneOf(r.lowIncome, YNS) as YN,
    faith: oneOf(r.faith, YNS) as YN,
    reasons: manyOf(r.reasons, REASONS),
    offers: manyOf(r.offers, OFFERS),
    bars: manyOf(r.bars, BARS),
    journey: str(r.journey, 4),
    decisionOn: date(r.decisionOn),
    planOn: date(r.planOn),
    child: str(r.child, 40),
    council: str(r.council, 60),
    school: str(r.school, 60),
  };
}

/**
 * Kai, 10, autistic, with an EHC plan naming only Riverside (a mainstream
 * school with a resource base), 2.6 miles by the walking route. The council
 * refused: "within walking distance, and not the nearest suitable school".
 * Section I names Riverside alone, so it *is* the nearest suitable school;
 * and Kai can't be expected to walk it because of their needs. Eligible.
 * Had section I said "parental preference; parents to provide transport",
 * the transport appeal couldn't have helped.
 */
export function transportExample(today = todayISO()): TransportInputs {
  // Refused six working days ago.
  let dec = today;
  for (let i = 0; i < 6; i++) {
    const prev = new Date(`${dec}T00:00:00`);
    prev.setDate(prev.getDate() - 1);
    while (prev.getDay() === 0 || prev.getDay() === 6) prev.setDate(prev.getDate() - 1);
    const p = (n: number) => String(n).padStart(2, "0");
    dec = `${prev.getFullYear()}-${p(prev.getMonth() + 1)}-${p(prev.getDate())}`;
  }
  return {
    region: "eng",
    stage: "refused",
    age: "10",
    miles: "2.6",
    plan: "ehcp",
    sectionI: "only",
    rank: "",
    walk: "needs",
    unsafe: "no",
    lowIncome: "no",
    faith: "",
    reasons: ["near", "notnearest"],
    offers: [],
    bars: [],
    journey: "",
    decisionOn: dec,
    planOn: "",
    child: "Kai",
    council: "",
    school: "Riverside",
  };
}
