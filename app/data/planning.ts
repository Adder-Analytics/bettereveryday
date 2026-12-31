/**
 * The read behind "A Planning Application Next Door" (/planning).
 *
 * A letter from the council, or a laminated notice on a lamp post: next door
 * wants to build a two-storey side and rear extension. The plans show a new
 * first-floor window in the side wall, eight metres from your bedroom, and a
 * rear wall four metres deep along the fence by your kitchen. You have 21
 * days to comment. Your first draft says it will ruin the view, knock
 * thousands off your house, and the builders will be a nightmare.
 *
 * None of those three counts. The council can only weigh "material planning
 * considerations": privacy, light, overbearing bulk, noise from the use,
 * parking and highway safety, the look of the street, trees, flooding,
 * heritage, wildlife. A view, a house price, a boundary row, a covenant and
 * the disruption of building work are private matters, and an objection
 * built on them is summarised in one line and set aside.
 *
 * The decision is written by a planning officer, as a report with a section
 * that lists each objection and answers it. That report is the real
 * audience. Since 31 October 2026, in England, householder applications must
 * be decided by officers under the national scheme of delegation, and
 * objection-count triggers and ward-councillor call-ins no longer send them
 * to committee. So a petition doesn't move it; a specific, measured point in
 * the officer's terms does. And about 88% of all applications in England are
 * granted (MHCLG, July to September 2026), so the likeliest win is often not
 * a refusal but a condition: obscure glass, a smaller first floor, no
 * balcony, building hours.
 *
 *   - Comment window: 21 days from the neighbour letter or site notice in
 *     England, Wales and Scotland; 14 days in Northern Ireland. Most councils
 *     still consider comments that arrive before the decision; none has to
 *     wait for them.
 *   - Larger home extensions (England's prior approval scheme for single-
 *     storey rear extensions of up to 6m, 8m detached): neighbours get 21
 *     days, and if anyone objects the council assesses only the effect on
 *     the amenity of adjoining premises. Decided within 42 days, or it's
 *     allowed by default.
 *   - After a grant: there is no third-party right of appeal. A judicial
 *     review is the only legal challenge, for a legal error not a planning
 *     judgment, within six weeks in England and Wales (CPR 54.5(5)); about
 *     three months in Scotland and Northern Ireland. A process fault (not
 *     notified, objection not considered) goes to the council's complaints
 *     procedure and then the ombudsman, usually within 12 months; the
 *     ombudsman can't overturn a permission.
 *   - An applicant's appeal: on England's householder appeal service nobody
 *     can make new comments; the council sends the inspector what it had.
 *     On other written-representation appeals, interested parties usually
 *     have five weeks from the start date.
 *   - Built without permission, or not as approved: report to planning
 *     enforcement. Enforcement is discretionary; the usual first step is to
 *     invite a retrospective application, which you can comment on. In
 *     England the time limit is ten years for breaches from 25 April 2024
 *     (four for building works that were substantially complete before
 *     then); Wales keeps four years for building works.
 *
 * Not legal advice. Pure data and functions, no React, so the read can be
 * checked by a script.
 */

import { actDate, addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";
import { daysBetween } from "./repairs";

export { actDate, isISODate, letterDate, todayISO };

export type Nation = "" | "england" | "wales" | "scotland" | "ni";
/** What the neighbour wants to do. */
export type Kind = "" | "householder" | "prior" | "homes" | "change" | "built";
export type Stage = "" | "pending" | "granted" | "refused" | "appeal";
export type Where = "" | "next" | "behind" | "opposite" | "nearby";
export type AppealType = "" | "householder" | "other";
/** Something wrong with how the council handled it. */
export type Fault = "" | "none" | "notnotified" | "ignored";

export type Concern =
  | "privacy"
  | "light"
  | "overbearing"
  | "noise"
  | "parking"
  | "character"
  | "trees"
  | "flooding"
  | "heritage"
  | "wildlife"
  | "view"
  | "value"
  | "party"
  | "works"
  | "covenant"
  | "person";

export type Fix = "obscure" | "screen" | "smaller" | "hours" | "parking" | "trees" | "pdrights" | "materials";

export type PlanningInputs = {
  yourName: string;
  yourAddress: string;
  siteAddress: string;
  council: string;
  reference: string;
  nation: Nation;
  kind: Kind;
  stage: Stage;
  where: Where;
  /** ISO date on the neighbour letter or site notice. */
  noticeOn: string;
  /** ISO date of the decision notice. */
  decidedOn: string;
  appealType: AppealType;
  appealStartOn: string;
  concerns: Concern[];
  /** The specifics, in the user's words, per concern. */
  notes: Partial<Record<Concern, string>>;
  fixes: Fix[];
  conservation: boolean;
  /** An earlier application on the site was refused or withdrawn. */
  history: boolean;
  /** Invite the case officer to see it from your side. */
  invite: boolean;
  fault: Fault;
  /** For "built": what's happening, in the user's words. */
  builtWhat: string;
};

export const BLANK_PLANNING: PlanningInputs = {
  yourName: "",
  yourAddress: "",
  siteAddress: "",
  council: "",
  reference: "",
  nation: "",
  kind: "",
  stage: "",
  where: "",
  noticeOn: "",
  decidedOn: "",
  appealType: "",
  appealStartOn: "",
  concerns: [],
  notes: {},
  fixes: [],
  conservation: false,
  history: false,
  invite: true,
  fault: "",
  builtWhat: "",
};

/** Days to comment after the neighbour letter or site notice. */
export function commentDays(n: Nation): number {
  return n === "ni" ? 14 : 21;
}
/** Prior approval for a larger home extension: decided within 42 days or allowed by default. */
export const PRIOR_DAYS = 42;
/** Most householder and minor applications have an eight-week target. */
export const TARGET_WEEKS = 8;
/** Interested parties' usual window on a written-representations appeal. */
export const APPEAL_COMMENT_DAYS = 35;

export type ConcernInfo = {
  id: Concern;
  label: string;
  material: boolean;
  /** Counts on a larger-home-extension prior approval (amenity of next door only). */
  prior: boolean;
  /** The question that draws out the specifics. */
  ask: string;
  placeholder: string;
  /** The ground, as an officer would write it, for the letter heading. */
  ground: string;
  /** The planning sentence that follows the specifics in the letter. */
  harm: string;
  /** For non-material concerns: why it's left out, and where it goes instead. */
  instead?: string;
};

export const CONCERNS: ConcernInfo[] = [
  {
    id: "privacy",
    label: "It would look into my windows or garden",
    material: true,
    prior: true,
    ask: "Which new window, balcony or terrace, which of your rooms or which part of the garden, and roughly how far apart?",
    placeholder: "e.g. a new first-floor side window would face my bedroom window about 8m away, and look down onto the patio",
    ground: "Overlooking and loss of privacy",
    harm: "This would cause a material loss of privacy to the occupiers of {you}, harming their living conditions. Most councils' design guidance looks for at least 21m between facing habitable-room windows, and windows in side walls facing a neighbour to be obscure-glazed.",
  },
  {
    id: "light",
    label: "It would block light to my rooms or garden",
    material: true,
    prior: true,
    ask: "Which of your windows or which part of the garden, which way it faces, and how deep and high the new wall is along the boundary?",
    placeholder: "e.g. a 4m-deep two-storey wall right on the boundary, south of my kitchen window, which is the only window in the room",
    ground: "Loss of daylight and sunlight, and overshadowing",
    harm: "This would cause a material loss of daylight and sunlight to {you}. Please test it against the council's own guidance on extensions (often a 45-degree line from the nearest habitable-room window), and against the BRE guidance on site layout for daylight and sunlight.",
  },
  {
    id: "overbearing",
    label: "It would loom over us: a big wall close to the boundary",
    material: true,
    prior: true,
    ask: "What would you see from which room or the garden, and how close and high is it?",
    placeholder: "e.g. from the garden and the kitchen we'd face a 7m-high blank wall 1m from the fence along most of its length",
    ground: "Overbearing impact and sense of enclosure",
    harm: "Because of its height, depth and closeness to the boundary, it would be overbearing and create a sense of enclosure for {you}, harming their living conditions.",
  },
  {
    id: "noise",
    label: "The use would be noisy: a business, an HMO, plant, late hours",
    material: true,
    prior: false,
    ask: "What use, what noise, at what hours, and how close to your rooms?",
    placeholder: "e.g. a car-repair business in the garage with compressors, 2m from our bedroom wall, and the application gives no hours",
    ground: "Noise and disturbance from the use",
    harm: "The proposed use would cause noise and disturbance to {you} that ordinary residential use does not.",
  },
  {
    id: "parking",
    label: "Parking or road safety",
    material: true,
    prior: false,
    ask: "What's the problem on the road, and what does the scheme do to it (spaces lost, new access, visibility)?",
    placeholder: "e.g. the drive is being built over, so two cars move onto a bend with no pavement; the new access has no visibility splay",
    ground: "Parking and highway safety",
    harm: "This would harm highway safety. Please ask the highway authority to comment.",
  },
  {
    id: "character",
    label: "It's out of keeping with the street: too big, wrong design or materials",
    material: true,
    prior: false,
    ask: "What's the pattern of the street, and how does this break it (height, roof, building line, gap between houses, materials)?",
    placeholder: "e.g. every house on this side keeps a 1m gap to the boundary at first floor; this fills the gap and creates a terrace effect",
    ground: "Harm to the character and appearance of the area",
    harm: "By reason of its scale, siting and design, it would harm the character and appearance of the street.",
  },
  {
    id: "trees",
    label: "Trees or hedges would go",
    material: true,
    prior: false,
    ask: "Which trees, how big, and are they protected (a tree preservation order, or in a conservation area)?",
    placeholder: "e.g. the mature oak on the boundary, about 15m high; the foundations would be within its roots",
    ground: "Loss of, or harm to, trees",
    harm: "This would harm trees of value to the area. Please ask the council's tree officer to comment, and require an arboricultural impact assessment if one hasn't been submitted.",
  },
  {
    id: "flooding",
    label: "Flooding or drainage",
    material: true,
    prior: false,
    ask: "What's the history, and what would make it worse (paving over a garden, building on a flood route)?",
    placeholder: "e.g. our garden floods in heavy rain from the land next door; this paves most of their garden with no drainage shown",
    ground: "Flood risk and surface water drainage",
    harm: "This would increase flood risk to neighbouring land. Please require details of surface water drainage.",
  },
  {
    id: "heritage",
    label: "A listed building or conservation area",
    material: true,
    prior: false,
    ask: "Which listed building or conservation area, and what would be harmed?",
    placeholder: "e.g. the site is in the Old Town conservation area; the uPVC windows and the dormer would be visible from the street",
    ground: "Harm to heritage",
    harm: "The council must pay special attention to preserving the heritage asset and its setting. This would cause harm that isn't outweighed by public benefits.",
  },
  {
    id: "wildlife",
    label: "Wildlife: bats, nesting birds, a pond",
    material: true,
    prior: false,
    ask: "What have you seen, where and when?",
    placeholder: "e.g. bats emerge from the roof space every summer evening; I have dated videos",
    ground: "Protected species and biodiversity",
    harm: "Protected species may be present. Please require a survey before the application is decided, not as a condition afterwards.",
  },
  {
    id: "view",
    label: "We'd lose our view",
    material: false,
    prior: false,
    ask: "",
    placeholder: "",
    ground: "",
    harm: "",
    instead:
      "There's no right to a view in planning, so this is set aside. But if what you'd see instead is a tall wall close to your window, that's \"overbearing\", which does count. Tick that and describe the wall.",
  },
  {
    id: "value",
    label: "It would knock money off our house",
    material: false,
    prior: false,
    ask: "",
    placeholder: "",
    ground: "",
    harm: "",
    instead:
      "Property values are a private interest, so councils can't weigh them, and saying so can make the rest of the letter look like it's about money. Leave it out; the harms that would lower the value (privacy, light, bulk) are the ones to write about.",
  },
  {
    id: "party",
    label: "The shared wall, foundations or the boundary line",
    material: false,
    prior: false,
    ask: "",
    placeholder: "",
    ground: "",
    harm: "",
    instead:
      "Planning doesn't decide where the boundary is or protect a shared wall. In England and Wales the Party Wall etc. Act 1996 does: they must serve notice before work on a shared wall or digging foundations near yours (within 3m, or 6m for deep ones). You have 14 days to reply. If you dissent, a surveyor settles it, usually at their cost. A boundary dispute is for the title plans and, failing agreement, a solicitor.",
  },
  {
    id: "works",
    label: "The building work: noise, dust, skips, builders' vans",
    material: false,
    prior: false,
    ask: "",
    placeholder: "",
    ground: "",
    harm: "",
    instead:
      "Disruption while it's built is temporary, so it isn't a reason to refuse. What you can do is ask for a condition limiting building hours (the letter includes it if you tick it below). Noise at unreasonable hours once work starts goes to the council's environmental health team.",
  },
  {
    id: "covenant",
    label: "Our deeds or a covenant say they can't",
    material: false,
    prior: false,
    ask: "",
    placeholder: "",
    ground: "",
    harm: "",
    instead:
      "A restrictive covenant is a private right that planning permission doesn't override and the council doesn't enforce. Check the title at HM Land Registry (£7 a document in England and Wales) and, if it's clear, raise it with them directly or through a solicitor.",
  },
  {
    id: "person",
    label: "Who they are: a developer, a landlord, they'll just rent it out",
    material: false,
    prior: false,
    ask: "",
    placeholder: "",
    ground: "",
    harm: "",
    instead:
      "Permission goes with the land, not the person, so who's applying and why doesn't count. If renting it out would mean a real change of use (an HMO of seven or more people, holiday lets, a business), say what the use would do: noise, parking. That counts.",
  },
];

export const FIXES: { id: Fix; label: string; condition: string }[] = [
  {
    id: "obscure",
    label: "Obscure glass in windows facing us",
    condition:
      "Any window in the elevation facing {you} to be obscure-glazed to at least privacy level 3 and fixed shut below 1.7m above the floor of the room it serves, and kept that way.",
  },
  {
    id: "screen",
    label: "No balcony, or a privacy screen",
    condition: "The flat roof not to be used as a balcony or terrace, or a privacy screen at least 1.8m high to be installed before first use and kept.",
  },
  {
    id: "smaller",
    label: "A smaller first floor, or set further from the boundary",
    condition: "Amended plans reducing the depth or height at first floor, or setting it further from the boundary with {you}, so it passes the council's own 45-degree test.",
  },
  {
    id: "hours",
    label: "Building hours limited",
    condition: "Building work audible at the boundary limited to 8am to 6pm on weekdays and 8am to 1pm on Saturdays, with none on Sundays or bank holidays.",
  },
  {
    id: "parking",
    label: "Parking kept",
    condition: "The parking spaces shown to be laid out before first use and kept available for parking.",
  },
  {
    id: "trees",
    label: "Trees protected during the work",
    condition: "Tree protection fencing to an approved plan before any work starts, with no digging inside the root protection area.",
  },
  {
    id: "pdrights",
    label: "No further extensions without asking",
    condition: "Permitted development rights for further extensions and new windows removed, so any more needs an application the neighbours can see.",
  },
  {
    id: "materials",
    label: "Materials to match",
    condition: "External materials to match the existing house, with samples approved before work starts.",
  },
];

export type PlanningKind =
  | "built"
  | "open"
  | "late"
  | "prior"
  | "prior-late"
  | "nothing"
  | "granted"
  | "refused"
  | "appeal-has"
  | "appeal-other";

export type PlanningRead = {
  kind: PlanningKind;
  /** The last day of the comment window, when the notice date is known. */
  commentBy: string;
  /** Days left in the window, negative once past. */
  daysLeft: number | null;
  /** About when a decision is due. */
  decisionAbout: string;
  /** Concerns that go in the letter. */
  counted: ConcernInfo[];
  /** Concerns left out, with where they go instead. */
  dropped: ConcernInfo[];
  /** For a grant: the judicial review limit. */
  jrBy: string;
  /** For a grant with a process fault: the ombudsman's usual 12 months. */
  ombudsmanBy: string;
  /** For an appeal: the usual last day for comments. */
  appealCommentBy: string;
};

export function concernInfo(c: Concern): ConcernInfo {
  return CONCERNS.find((x) => x.id === c) ?? CONCERNS[0];
}

/** Counts for this kind of application. */
function counts(inp: PlanningInputs, c: ConcernInfo): boolean {
  if (!c.material) return false;
  return inp.kind === "prior" ? c.prior : true;
}

export function planningReady(inp: PlanningInputs): boolean {
  if (!inp.nation || !inp.kind) return false;
  if (inp.kind === "built") return true;
  if (!inp.stage) return false;
  if (inp.stage === "pending") return inp.concerns.length > 0;
  return true;
}

export function readPlanning(inp: PlanningInputs, today = todayISO()): PlanningRead | null {
  if (!planningReady(inp)) return null;
  const prior = inp.kind === "prior" && inp.nation === "england";
  const selected = CONCERNS.filter((c) => inp.concerns.includes(c.id));
  const counted = selected.filter((c) => counts({ ...inp, kind: prior ? "prior" : inp.kind }, c));
  const dropped = selected.filter((c) => !counted.includes(c));
  const days = prior ? 21 : commentDays(inp.nation);
  const commentBy = isISODate(inp.noticeOn) ? addDaysISO(inp.noticeOn, days) : "";
  const daysLeft = commentBy ? daysBetween(today, commentBy) : null;
  const decisionAbout = isISODate(inp.noticeOn) ? addDaysISO(inp.noticeOn, prior ? PRIOR_DAYS : TARGET_WEEKS * 7) : "";
  const jrBy =
    isISODate(inp.decidedOn) && inp.stage === "granted"
      ? inp.nation === "scotland" || inp.nation === "ni"
        ? addMonthsISO(inp.decidedOn, 3)
        : addDaysISO(inp.decidedOn, 42)
      : "";
  const ombudsmanBy = isISODate(inp.decidedOn) && inp.stage === "granted" ? addMonthsISO(inp.decidedOn, 12) : "";
  const appealCommentBy = isISODate(inp.appealStartOn) && inp.appealType === "other" ? addDaysISO(inp.appealStartOn, APPEAL_COMMENT_DAYS) : "";

  let kind: PlanningKind;
  if (inp.kind === "built") kind = "built";
  else if (inp.stage === "granted") kind = "granted";
  else if (inp.stage === "refused") kind = "refused";
  else if (inp.stage === "appeal") kind = inp.appealType === "householder" && inp.nation === "england" ? "appeal-has" : "appeal-other";
  else if (!counted.length) kind = "nothing";
  else if (prior) kind = daysLeft !== null && daysLeft < 0 ? "prior-late" : "prior";
  else kind = daysLeft !== null && daysLeft < 0 ? "late" : "open";

  return { kind, commentBy, daysLeft, decisionAbout, counted, dropped, jrBy, ombudsmanBy, appealCommentBy };
}

function capital(s: string): string {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

function you(inp: PlanningInputs): string {
  return inp.yourAddress.trim() || "[your address]";
}

function fromAddr(inp: PlanningInputs): string {
  return inp.yourAddress.trim() || "[your address]";
}

/** Who decides an appeal, by nation. */
export function appealBody(n: Nation): string {
  switch (n) {
    case "wales":
      return "Planning and Environment Decisions Wales";
    case "scotland":
      return "the Planning and Environmental Appeals Division (DPEA)";
    case "ni":
      return "the Planning Appeals Commission";
    default:
      return "the Planning Inspectorate";
  }
}

function site(inp: PlanningInputs): string {
  return inp.siteAddress.trim() || "[the application site]";
}

function councilName(inp: PlanningInputs): string {
  return inp.council.trim() || "the council";
}

function whereWords(w: Where): string {
  switch (w) {
    case "next":
      return "next door, sharing a boundary with the site";
    case "behind":
      return "directly behind the site, with gardens backing onto each other";
    case "opposite":
      return "opposite the site";
    case "nearby":
      return "close to the site";
    default:
      return "[next door to / behind / opposite] the site";
  }
}

function ombudsman(n: Nation): string {
  switch (n) {
    case "wales":
      return "the Public Services Ombudsman for Wales";
    case "scotland":
      return "the Scottish Public Services Ombudsman";
    case "ni":
      return "the Northern Ireland Public Services Ombudsman";
    default:
      return "the Local Government and Social Care Ombudsman";
  }
}

function fill(s: string, inp: PlanningInputs): string {
  return s.replace(/\{you\}/g, you(inp));
}

function dayWords(n: number): string {
  if (n === 0) return "today";
  if (n === 1) return "tomorrow";
  return `in ${n} days`;
}

/** The answer's headline. */
export function planningHeadline(inp: PlanningInputs, read: PlanningRead): string {
  const by = read.commentBy ? actDate(read.commentBy) : "";
  switch (read.kind) {
    case "built":
      return "Report it to planning enforcement, with dates and photos.";
    case "open":
      return by
        ? `Comment by ${by}. Write for the officer's report, and ask for the fix you'd accept.`
        : "Comment within the 21 days. Write for the officer's report, and ask for the fix you'd accept.";
    case "late":
      return "The comment window has closed, but it isn't decided. Send it today.";
    case "prior":
      return by
        ? `Object by ${by}. On this kind of notice, only the effect on next door counts.`
        : "Object within 21 days. On this kind of notice, only the effect on next door counts.";
    case "prior-late":
      return "The 21 days are up. Send it today anyway, and ask the council to take it into account.";
    case "nothing":
      return "As written, nothing on your list is something the council can weigh.";
    case "granted":
      return "It's granted. Neighbours can't appeal, so check the conditions and watch the build.";
    case "refused":
      return "It was refused. Expect an appeal or a revised scheme, and keep your letter.";
    case "appeal-has":
      return "You can't add anything to this appeal. What you sent before is what the inspector reads.";
    case "appeal-other":
      return read.appealCommentBy ? `Comment to the inspector by ${actDate(read.appealCommentBy)}.` : "Comment to the inspector within the date on the council's letter.";
  }
}

/** One paragraph under the headline. */
export function planningBody(inp: PlanningInputs, read: PlanningRead, today = todayISO()): string {
  const c = councilName(inp);
  const eng = inp.nation === "england";
  const left = read.daysLeft !== null && read.daysLeft >= 0 ? ` That's ${dayWords(read.daysLeft)}.` : "";
  switch (read.kind) {
    case "built": {
      const limit = eng
        ? "In England the council has ten years to act on a breach that began on or after 25 April 2024 (building work substantially finished before then had four)."
        : inp.nation === "wales"
          ? "In Wales building work becomes immune from enforcement four years after it's substantially finished, so report it now, not when it's done."
          : "Time limits apply, so report it now rather than when it's finished.";
      return `Planning enforcement is discretionary: the council has to decide action is \"expedient\", and its usual first step is to ask for a retrospective application. That's good for you, because a retrospective application is advertised like any other, and you get to comment on it. Report exactly what's being built that wasn't approved (or that has no permission at all), with dated photos, and check the approved plans on the council's planning portal first so you can say what differs. ${limit} If it's building work on a shared wall, the Party Wall Act is a separate route in England and Wales.`;
    }
    case "open": {
      const officer = eng && inp.kind === "householder"
        ? " Since 31 October 2026 householder applications in England are decided by officers, and objection counts and councillor call-ins no longer send them to committee, so the number of letters matters even less than it did."
        : "";
      return `The decision is made in a report that lists every objection and answers it, so your letter is source material for that report. What gets weighed is specific harm in planning terms: which window, which room, how far, how high.${officer} Most applications are granted (about 88% in England), so a letter that asks for a change or a condition is more likely to get something than one that only says no. The letter below keeps only the points that count, in that order, and says what would overcome your objection.${left}`;
    }
    case "late": {
      const target = read.decisionAbout
        ? read.decisionAbout < today
          ? `The usual eight-week target passed around ${letterDate(read.decisionAbout)}, so the decision could come any day.`
          : `The target date for a decision is about ${letterDate(read.decisionAbout)}, and it can come sooner.`
        : "Decisions on householder applications usually come within eight weeks of the application being made valid.";
      return `Most councils keep considering comments until the decision is made, and none has to refuse a late one. So send it now, by the online comment form or email, and say that you're writing after the advertised date. ${target} Check the application page first: if it already says decided, see what was decided and come back.`;
    }
    case "prior":
      return `This is a neighbour-consultation notice for a larger single-storey rear extension (England's prior approval scheme), not a full application. If any neighbour objects, ${c} must assess the effect on the amenity of all adjoining premises: light, privacy, and whether it's overbearing. Nothing else counts, not design, not parking. If nobody objects, it goes ahead. The council has ${PRIOR_DAYS} days from the application to decide, or it's allowed by default.${left}`;
    case "prior-late":
      return `The council must consider objections made within 21 days of notifying you; a late one may still be read, but it doesn't have to be. Send it today, and if the ${PRIOR_DAYS} days ${read.decisionAbout && read.decisionAbout >= today ? `(about ${letterDate(read.decisionAbout)})` : ""} haven't run out, ask the case officer by phone or email to take it into account before deciding.`;
    case "nothing":
      return "Planning decides how land is used, not private disputes between neighbours, so the council has to set aside views, property values, boundaries, covenants, who the applicant is and the disruption of building work. That doesn't mean there's nothing you can do. Look at the list below: each point says where it goes instead. And look again at the plans: if there's a window that faces yours, a wall that would take your light, or a wall that would loom, those count, and you can add them above.";
    case "granted": {
      const ombText =
        inp.fault === "notnotified" || inp.fault === "ignored"
          ? ` What you can do about how it was handled: complain through ${possessive(c)} complaints procedure, then to ${ombudsman(inp.nation)}${read.ombudsmanBy ? `, usually within 12 months (so by ${letterDate(read.ombudsmanBy)})` : ""}. The ombudsman can't overturn the permission, but it can find fault, ask for an apology or a remedy, and make the council change how it works.`
          : "";
      const court = inp.nation === "scotland" ? "the Court of Session" : "the High Court";
      const quick = inp.nation === "scotland" || inp.nation === "ni" ? `promptly, and within about three months${read.jrBy ? ` (${letterDate(read.jrBy)} at the latest)` : ""}` : `within six weeks of the decision${read.jrBy ? ` (by ${letterDate(read.jrBy)})` : ""}`;
      return `There's no right of appeal for neighbours. The only legal challenge is a judicial review in ${court}, which needs a legal error, not a different planning judgment, costs real money, and has to be brought ${quick}. If you think there was one, get advice this week.${ombText} The practical work now is the decision notice: read the conditions, note any that must be done before work starts, and if the build differs from the approved plans or a condition is ignored, report it to planning enforcement.`;
    }
    case "refused":
      return `The applicant can appeal (in England, within 12 weeks of a householder refusal, and six months for most others) or submit a changed scheme; in England a revised application within 12 months is free, so it's common. If a new application comes in, you'll be notified again, and the refusal reasons are now part of the planning history, which is a material consideration. Keep a copy of your letter and the decision notice: the next letter should say whether the changes overcome the reasons for refusal.`;
    case "appeal-has":
      return "On England's householder appeal service, no one can make new comments. The council sends the inspector the comments it received on the application, and the inspector reads them. If you didn't comment then, there's nothing to send now. If you want to withdraw what you said, the council's letter gives the date to tell the Planning Inspectorate.";
    case "appeal-other":
      return `On an appeal by written representations, interested parties can usually send comments to ${appealBody(inp.nation)} within five weeks of the start date (the council's letter gives the exact date and the appeal reference). Your earlier comments are passed on anyway, so add only what's new, and answer the appellant's grounds where you can. The letter below is a starting point.`;
  }
}

function possessive(s: string): string {
  return /s$/i.test(s) ? `${s}'` : `${s}'s`;
}

/** Before writing: what to check, in order. */
export function beforeYouWrite(inp: PlanningInputs): string[] {
  const out = [
    `Open the application on ${possessive(councilName(inp))} planning portal (search the site address or the reference) and look at the drawings, not just the description: the elevations show windows, and the plans show depth and distance to the boundary.`,
    "Find the council's design guide for house extensions (often called a supplementary planning document). It usually sets the tests officers use, such as a 45-degree line from your nearest window, or 21m between facing windows. Quote the test and say how this fails it.",
    "Measure: the distance from your window to the new wall or window, and the height and depth along the boundary. Photograph the view from the affected room and the garden.",
    "Check the planning history on the same page. An earlier refusal, and its reasons, is a material consideration.",
  ];
  if (inp.conservation) out.push("In a conservation area, look for the council's appraisal for that area: it says what makes the street special, in words you can quote.");
  out.push("Comments are published, usually with your name and address. Keep it about the building, not the people.");
  return out;
}

/** The objection letter. */
export function objectionLetter(inp: PlanningInputs, read: PlanningRead): string {
  const L: string[] = [];
  const prior = read.kind === "prior" || read.kind === "prior-late";
  const appeal = read.kind === "appeal-other";
  L.push(appeal ? `To: ${capital(appealBody(inp.nation))}` : `To: ${capital(councilName(inp))}, planning department`);
  L.push(appeal ? `Appeal: [appeal reference], against the refusal of ${inp.reference.trim() || "[application reference]"}, ${site(inp)}` : `Application: ${inp.reference.trim() || "[reference]"}, ${site(inp)}`);
  L.push(`From: ${inp.yourName.trim() || "[your name]"}, ${fromAddr(inp)}`);
  L.push("");
  if (read.kind === "late" || read.kind === "prior-late") {
    L.push("I know this is after the date on the notice. I'd be grateful if it could still be taken into account before the decision.");
    L.push("");
  }
  const counted = read.counted.length ? read.counted : [];
  const objectWord = prior ? "I object to the proposed larger home extension" : read.kind === "appeal-other" ? "I'm writing about this appeal and ask that it is dismissed" : "I object to this application";
  L.push(`${objectWord}. I live at ${you(inp)}, ${whereWords(inp.where)}.${prior ? " As an adjoining occupier, I ask the council to assess the effect on the amenity of my home, as the prior approval process requires." : ""}`);
  L.push("");
  counted.forEach((c, i) => {
    L.push(`${i + 1}. ${c.ground}`);
    const note = (inp.notes[c.id] ?? "").trim();
    L.push(note ? capital(note.replace(/\.?$/, ".")) : `[${c.ask}]`);
    L.push(fill(c.harm, inp));
    L.push("");
  });
  if (inp.history && !prior) {
    L.push(`${counted.length + 1}. Planning history`);
    L.push("An earlier application on this site was [refused / withdrawn] ([reference]). I ask the officer to check whether this one overcomes the reasons given then.");
    L.push("");
  }
  const fixes = FIXES.filter((f) => inp.fixes.includes(f.id));
  if (fixes.length) {
    L.push(
      prior
        ? "If the council decides prior approval should be given, I ask that it is given only on these terms:"
        : appeal
          ? "If the appeal is allowed, I ask that it is only with these conditions:"
          : "If the council is minded to approve, I ask that it is only with these changes or conditions:",
    );
    fixes.forEach((f) => L.push(`- ${fill(f.condition, inp)}`));
    L.push("");
  }
  if (inp.invite && !appeal) {
    L.push(`The effect is hard to judge from the application site. I'd welcome the case officer seeing it from ${you(inp)}; please contact me on [phone or email] to arrange a time.`);
    L.push("");
  }
  L.push("I understand these comments will be published.");
  L.push("");
  L.push(inp.yourName.trim() || "[your name]");
  return L.join("\n");
}

/** The report to planning enforcement. */
export function enforcementReport(inp: PlanningInputs): string {
  const L: string[] = [];
  L.push(`To: ${capital(councilName(inp))}, planning enforcement`);
  L.push(`Site: ${site(inp)}${inp.reference.trim() ? ` (approved under ${inp.reference.trim()})` : ""}`);
  L.push(`From: ${inp.yourName.trim() || "[your name]"}, ${fromAddr(inp)}, ${whereWords(inp.where)}`);
  L.push("");
  L.push("I'd like to report a possible breach of planning control.");
  L.push("");
  L.push(`What's happening: ${inp.builtWhat.trim() ? capital(inp.builtWhat.trim().replace(/\.?$/, ".")) : "[what is being built or done, and how it differs from the approved plans, if there are any]"}`);
  L.push("When it started: [date]. Photos attached, dated.");
  L.push("");
  const material = CONCERNS.filter((c) => c.material && inp.concerns.includes(c.id));
  if (material.length) {
    L.push(`The harm to ${you(inp)}: ${material.map((c) => c.ground.toLowerCase()).join("; ")}.`);
    L.push("");
  }
  L.push("Please let me know the case reference, whether a retrospective application will be asked for, and that I'll be notified if one is made.");
  L.push("");
  L.push("I'd prefer my name not to be passed to the owner.");
  L.push("");
  L.push(inp.yourName.trim() || "[your name]");
  return L.join("\n");
}

/** A complaint about how the application was handled. */
export function complaintLetter(inp: PlanningInputs): string {
  const L: string[] = [];
  L.push(`To: ${capital(councilName(inp))}, complaints`);
  L.push(`About: application ${inp.reference.trim() || "[reference]"}, ${site(inp)}${isISODate(inp.decidedOn) ? `, granted on ${letterDate(inp.decidedOn)}` : ""}`);
  L.push("");
  L.push(`I live at ${you(inp)}, ${whereWords(inp.where)}. I'm making a formal complaint about how this application was handled.`);
  L.push("");
  if (inp.fault === "notnotified") {
    L.push("I wasn't notified. No letter came to my address and I didn't see a site notice [say where you'd have seen it]. As an adjoining occupier I would have commented, on [the points you'd have raised].");
  } else {
    L.push("My comments, sent on [date], are not mentioned or answered in the officer's report. In particular, [the point that was missed, e.g. the first-floor side window 8m from my bedroom] isn't assessed anywhere.");
  }
  L.push("");
  L.push("Please explain what happened, whether the decision would have been different, and what you'll do to put it right, for example by securing obscure glazing with the applicant, or by changing how neighbours are notified.");
  L.push("");
  L.push(`If I'm not satisfied with the answer, I'll take it to ${ombudsman(inp.nation)}.`);
  L.push("");
  L.push(inp.yourName.trim() || "[your name]");
  return L.join("\n");
}

export type Msg = { id: string; title: string; note: string; text: string };

export function messagesFor(inp: PlanningInputs, read: PlanningRead): Msg[] {
  const out: Msg[] = [];
  switch (read.kind) {
    case "open":
    case "late":
    case "prior":
    case "prior-late":
    case "appeal-other":
      out.push({
        id: "object",
        title: read.kind === "appeal-other" ? "Your comments on the appeal" : "Your objection",
        note:
          read.kind === "appeal-other"
            ? `Send it to ${appealBody(inp.nation)} the way the council's letter says, quoting the appeal reference. Fill in the square brackets.`
            : "Paste it into the council's online comment form for this application, or email it to the planning department with the reference in the subject. Fill in the square brackets, and keep a copy.",
        text: objectionLetter(inp, read),
      });
      break;
    case "built":
      out.push({ id: "enforce", title: "The enforcement report", note: "Most councils have an online form for reporting a breach; paste this in, attach the photos, and note the case reference.", text: enforcementReport(inp) });
      break;
    case "granted":
      if (inp.fault === "notnotified" || inp.fault === "ignored") {
        out.push({ id: "complain", title: "The complaint", note: "To the council's corporate complaints team. The ombudsman usually expects you to have been through it first.", text: complaintLetter(inp) });
      }
      break;
    default:
      break;
  }
  return out;
}

export function planningRule(): string {
  return "My line for planning next door: read the drawings, measure, write about the harm in their terms, and ask for the condition I'd accept, inside the 21 days.";
}

export function planningSummary(inp: PlanningInputs, read: PlanningRead, today = todayISO()): string {
  const lines: string[] = [];
  if (inp.siteAddress.trim()) lines.push(capital(inp.siteAddress.trim()));
  lines.push(planningHeadline(inp, read));
  lines.push("");
  lines.push(planningBody(inp, read, today));
  if (read.dropped.length) {
    lines.push("");
    lines.push("Left out of the letter, and where it goes instead:");
    read.dropped.forEach((c) => lines.push(`- ${c.label}: ${c.instead ?? "This doesn't count on this kind of notice."}`));
  }
  messagesFor(inp, read).forEach((m) => {
    lines.push("");
    lines.push(`${m.title}:`);
    lines.push(m.text);
  });
  if (read.commentBy && (read.kind === "open" || read.kind === "prior")) {
    lines.push("");
    lines.push(`Comment by: ${letterDate(read.commentBy)}.`);
  }
  if (read.jrBy) {
    lines.push("");
    lines.push(`Judicial review limit: ${letterDate(read.jrBy)}.`);
  }
  lines.push("");
  lines.push(planningRule());
  return lines.join("\n");
}

/** Why a non-material concern is left out, or why a material one doesn't count on a prior approval. */
export function droppedWhy(inp: PlanningInputs, c: ConcernInfo): string {
  if (c.instead) return c.instead;
  if (inp.kind === "prior") return "Counts on a full application, but on a larger-home-extension notice the council can only look at light, privacy and overbearing impact on next door.";
  return "";
}

const NATIONS: Nation[] = ["england", "wales", "scotland", "ni"];
const KINDS: Kind[] = ["householder", "prior", "homes", "change", "built"];
const STAGES: Stage[] = ["pending", "granted", "refused", "appeal"];
const WHERES: Where[] = ["next", "behind", "opposite", "nearby"];
const APPEALS: AppealType[] = ["householder", "other"];
const FAULTS: Fault[] = ["none", "notnotified", "ignored"];
const CONCERN_IDS = CONCERNS.map((c) => c.id);
const FIX_IDS = FIXES.map((f) => f.id);

function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}
function str(v: unknown, max = 200): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}
function date(v: unknown): string {
  return typeof v === "string" && isISODate(v) ? v : "";
}

export function parsePlanningInputs(raw: unknown): PlanningInputs {
  if (!raw || typeof raw !== "object") return BLANK_PLANNING;
  const v = raw as Record<string, unknown>;
  const concerns = Array.isArray(v.concerns) ? (v.concerns.filter((c) => CONCERN_IDS.includes(c as Concern)) as Concern[]) : [];
  const fixes = Array.isArray(v.fixes) ? (v.fixes.filter((f) => FIX_IDS.includes(f as Fix)) as Fix[]) : [];
  const notes: Partial<Record<Concern, string>> = {};
  if (v.notes && typeof v.notes === "object") {
    for (const [k, val] of Object.entries(v.notes as Record<string, unknown>)) {
      if (CONCERN_IDS.includes(k as Concern)) notes[k as Concern] = str(val, 600);
    }
  }
  return {
    yourName: str(v.yourName, 80),
    yourAddress: str(v.yourAddress, 160),
    siteAddress: str(v.siteAddress, 160),
    council: str(v.council, 80),
    reference: str(v.reference, 40),
    nation: oneOf(v.nation, NATIONS),
    kind: oneOf(v.kind, KINDS),
    stage: oneOf(v.stage, STAGES),
    where: oneOf(v.where, WHERES),
    noticeOn: date(v.noticeOn),
    decidedOn: date(v.decidedOn),
    appealType: oneOf(v.appealType, APPEALS),
    appealStartOn: date(v.appealStartOn),
    concerns: Array.from(new Set(concerns)),
    notes,
    fixes: Array.from(new Set(fixes)),
    conservation: v.conservation === true,
    history: v.history === true,
    invite: v.invite !== false,
    fault: oneOf(v.fault, FAULTS),
    builtWhat: str(v.builtWhat, 600),
  };
}

/**
 * The worked example: Priya, whose neighbours want a two-storey side and rear
 * extension. Her first draft was about the view, the house price and the
 * builders. The letter that goes is about a side window 8m from her bedroom
 * and a 4m-deep wall south of her kitchen, and asks for obscure glass and a
 * shorter first floor.
 */
export function planningExample(today = todayISO()): PlanningInputs {
  return {
    ...BLANK_PLANNING,
    yourName: "Priya Shah",
    yourAddress: "12 Elm Road",
    siteAddress: "14 Elm Road",
    council: "the borough council",
    reference: "26/01482/HOUS",
    nation: "england",
    kind: "householder",
    stage: "pending",
    where: "next",
    noticeOn: addDaysISO(today, -9),
    concerns: ["privacy", "light", "view", "value", "works"],
    notes: {
      privacy: "a new first-floor window in the side wall (bedroom 3 on drawing PL-04) would face my main bedroom window about 8m away",
      light: "the two-storey rear wall is 4m deep, right on the boundary and south of my kitchen window, which is the only window in the room; it fails a 45-degree line drawn from the middle of that window",
    },
    fixes: ["obscure", "smaller", "hours"],
    invite: true,
  };
}
