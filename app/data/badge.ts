/**
 * The read behind "Blue Badge: Do You Qualify, and What Do You Write?"
 * (/badge).
 *
 * Margaret has COPD. She can walk, in the sense that she walked round the
 * supermarket last week, on a trolley, stopping three times, and sat in the
 * car for ten minutes afterwards before she could drive home. On the form
 * she wrote "can walk about 200 yards". The council refused after a desk
 * check: "you have not demonstrated very considerable difficulty walking."
 *
 * Or Leo is six and autistic, with no sense of danger. Twice this year he's
 * pulled free in a car park and run between moving cars. His mother wrote
 * "autism, ADHD" on the form and attached the diagnosis letter.
 *
 * Both applications describe the wrong thing: a best-day distance, or a
 * diagnosis. The test is what happens on the journey, from the car to the
 * door, reliably, on a typical day. The tool starts there.
 *
 *   - Without further assessment (England): aged 3 or over and getting the
 *     higher rate of the mobility component of DLA; PIP with 8 points or
 *     more in "moving around"; PIP with 10 points in "planning and
 *     following journeys" for descriptor E (can't undertake any journey
 *     because it would cause overwhelming psychological distress) only;
 *     registered severely sight impaired (blind); War Pensioners' Mobility
 *     Supplement; an Armed Forces Compensation Scheme lump sum in tariffs
 *     1 to 8 with a certified permanent and substantial disability. Only
 *     descriptor E counts in that activity: 12 points for descriptor F (can't
 *     follow a familiar journey without another person or an aid) does not
 *     count automatically in England (councils quoting DfT guidance, May
 *     2022). That's the trap the tool flags: a higher score that doesn't
 *     open the door, and a further assessment that usually will.
 *   - Wales: PIP 8 or more in moving around, or 12 points in planning and
 *     following journeys (gov.wales; a 2026 Welsh Government FOI reply).
 *     Free to apply.
 *   - Scotland: PIP or Adult Disability Payment with 8 or more in moving
 *     around, or 12 in planning and following a journey; the enhanced
 *     mobility rate under the special rules for terminal illness; DLA or
 *     Child Disability Payment higher mobility; WPMS; AFCS 1–8 (mygov.scot).
 *     Up to £20.
 *   - Northern Ireland: PIP 8 or more in moving around, with the statement
 *     of entitlement showing the points (nidirect); DLA higher mobility and
 *     the others. I couldn't confirm a planning-and-following route or a
 *     non-visible route there, so the read hedges. £10.
 *   - With further assessment (England, Blue Badge regulations as amended
 *     in 2019): a permanent and substantial disability (likely to last at
 *     least 12 months) that means they can't walk, or have very considerable
 *     difficulty walking, which may include very considerable psychological
 *     distress; or can't undertake any journey without a risk of serious
 *     harm to their own or someone else's health or safety; or can't
 *     undertake any journey without very considerable psychological
 *     distress; or a severe disability in both arms, drive regularly, and
 *     can't operate, or have considerable difficulty operating, all or some
 *     parking meters. A child under 3 qualifies if a condition means they
 *     must always be accompanied by bulky medical equipment that can't be
 *     carried around without great difficulty, or must be kept near a
 *     vehicle for emergency treatment. Terminal illness that affects
 *     mobility: most councils fast-track with an SR1.
 *   - What the assessor weighs for walking: the distance before stopping,
 *     the speed, the pain, breathlessness, balance and falls, the way they
 *     walk, needing an aid or someone's help, and how long it takes to
 *     recover: whether it could be done again on the way back.
 *   - Refusal (England): no statutory appeal. The DfT guidance is
 *     non-statutory, but strongly recommends reasons for a refusal, and the
 *     Local Government and Social Care Ombudsman has repeatedly found fault
 *     where a desk check decided a case that wasn't clear-cut: desk
 *     assessments can filter the clearly eligible and the clearly
 *     ineligible, but "cannot be the sole basis for deciding eligibility for
 *     all applicants" (Islington, 23 001 679); a face-to-face assessment
 *     should have been offered (Sheffield, 18 016 030); a fresh assessment
 *     as the remedy (Ealing, West Sussex, Tower Hamlets). So the letter asks
 *     for the reasons, a reconsideration, and an independent mobility
 *     assessment in person, then complains, then goes to the ombudsman,
 *     usually within 12 months.
 *   - Scale: 3.07 million valid badges in England at 31 March 2025, 5.2% of
 *     the population, up 8% in a year (DfT, published March 2026). Refusal
 *     rates vary: 14.1% in Wigan, 6.9% in Devon (FOI replies, 2025).
 *   - Fee: up to £10 in England (the council sets it), up to £20 in
 *     Scotland, £10 in Northern Ireland, free in Wales. A badge lasts up to
 *     three years, or to the end of a shorter PIP award, and renewal is a new
 *     application, which can be made up to 12 weeks before it expires.
 *     Copycat sites charge to "process" applications: apply only through
 *     gov.uk, mygov.scot or nidirect, or the council.
 *
 * From memory, to verify: the exact regulation wording; the 12-week renewal
 * window; Scotland's yellow-line rule; NI's criteria beyond the automatic
 * routes. Not legal advice. Pure data and functions, no React, so the read
 * can be checked by a script.
 */

import { actDate, addDaysISO, isISODate, letterDate, todayISO } from "./refund";
import { daysBetween } from "./repairs";

export { actDate, isISODate, letterDate, todayISO };

export type Nation = "" | "england" | "wales" | "scotland" | "ni";
export type Who = "" | "self" | "other";
export type Age = "" | "under3" | "child" | "adult";
export type Stage = "" | "new" | "renew" | "waiting" | "refused";

/** What they already get, or have, that can open the door without a further assessment. */
export type Benefit =
  | "pipmove8" // PIP (or ADP) 8+ points in moving around
  | "pipplan10e" // PIP 10 points in planning and following journeys, descriptor E
  | "pipplan12" // PIP (or ADP) 12 points in planning and following journeys
  | "piplow" // PIP mobility, but neither of the above (or fewer points)
  | "pipunknown" // PIP, points not known
  | "dlahigh" // DLA (or CDP) higher rate mobility
  | "terminal" // terminal illness: SR1, or special rules
  | "blind" // registered severely sight impaired
  | "wpms" // War Pensioners' Mobility Supplement
  | "afcs"; // Armed Forces Compensation Scheme, tariffs 1–8

/** What happens on the journey, for the further assessment. */
export type Difficulty =
  | "pain"
  | "breath"
  | "falls"
  | "slow"
  | "aid"
  | "recovery"
  | "danger"
  | "distress"
  | "arms"
  | "equipment"
  | "nearcar";

export type Distance = "" | "none" | "u20" | "u50" | "u100" | "u200" | "more";

export type Evidence = "specialist" | "gp" | "therapist" | "school" | "care" | "prescriptions" | "awardletter";

export type RefusalReason = "" | "desk" | "evidence" | "walks" | "noreason";

export type BadgeInputs = {
  who: Who;
  personName: string;
  relation: string;
  age: Age;
  nation: Nation;
  stage: Stage;
  /** Waiting: the date you applied. */
  appliedOn: string;
  /** Refused: the date on the letter. */
  refusedOn: string;
  /** Renewing: when the badge expires. */
  expiresOn: string;
  benefits: Benefit[];
  difficulties: Difficulty[];
  distance: Distance;
  /** One recent journey, in the user's words. */
  incident: string;
  /** Likely to last at least 12 months. */
  lasting: boolean;
  evidence: Evidence[];
  reason: RefusalReason;
  /** Refused: did they assess in person? */
  sawSomeone: boolean;
  yourName: string;
  address: string;
  council: string;
};

export const BLANK_BADGE: BadgeInputs = {
  who: "",
  personName: "",
  relation: "",
  age: "",
  nation: "",
  stage: "",
  appliedOn: "",
  refusedOn: "",
  expiresOn: "",
  benefits: [],
  difficulties: [],
  distance: "",
  incident: "",
  lasting: true,
  evidence: [],
  reason: "",
  sawSomeone: false,
  yourName: "",
  address: "",
  council: "",
};

/** A practice, not a rule: many councils say six to twelve weeks. */
export const CHASE_DAYS = 56;
/** To be safe on a refusal: many councils ask for a reconsideration within a month. */
export const RECONSIDER_DAYS = 28;
/** Renewal can usually be made this long before expiry. */
export const RENEW_WINDOW_DAYS = 84;
export const REPLY_DAYS = 14;

export const FEE: Record<Exclude<Nation, "">, string> = {
  england: "up to £10 (the council sets it)",
  wales: "free",
  scotland: "up to £20 (the council sets it)",
  ni: "£10",
};

export type BenefitInfo = { id: Benefit; label: string; hint?: string; nations?: Exclude<Nation, "">[] };

export function benefitOptions(n: Nation): BenefitInfo[] {
  const scot = n === "scotland";
  const list: BenefitInfo[] = [
    { id: "pipmove8", label: `${scot ? "PIP or Adult Disability Payment" : "PIP"}: 8 points or more for moving around`, hint: "On the award letter: the mobility part, activity 12." },
    { id: "pipplan10e", label: "PIP: 10 points for planning and following journeys, for \"overwhelming psychological distress\"", hint: "Descriptor E: can't undertake any journey because it would cause overwhelming distress.", nations: ["england"] },
    { id: "pipplan12", label: `${scot ? "PIP or ADP" : "PIP"}: 12 points for planning and following journeys`, hint: n === "england" ? "Descriptor F: can't follow even a familiar journey without another person, an assistance dog or an orientation aid." : "The top score in that activity." },
    { id: "piplow", label: `${scot ? "PIP or ADP" : "PIP"}, but fewer mobility points than those` },
    { id: "pipunknown", label: `${scot ? "PIP or ADP" : "PIP"}, and I don't know the points` },
    { id: "dlahigh", label: scot ? "DLA or Child Disability Payment: the higher mobility rate" : "DLA: the higher rate of the mobility part" },
    { id: "terminal", label: scot ? "A terminal illness (special rules, or an SR1 form)" : "A terminal illness, with an SR1 form from a doctor or nurse" },
    { id: "blind", label: "Registered severely sight impaired (blind)" },
    { id: "wpms", label: "War Pensioners' Mobility Supplement" },
    { id: "afcs", label: "Armed Forces Compensation Scheme, tariff 1 to 8, with a permanent and substantial disability" },
  ];
  return list.filter((b) => !b.nations || (n !== "" && b.nations.includes(n as Exclude<Nation, "">)));
}

export type DiffInfo = { id: Difficulty; label: string; me: string; them: string; group: "walk" | "journey" | "arms" | "baby" };

/** `them` uses {n} for the person's name. */
export const DIFFICULTIES: DiffInfo[] = [
  { id: "pain", label: "Walking hurts: pain that makes them stop or slow down", me: "Walking causes severe pain, which makes me stop or slow right down.", them: "Walking causes {n} severe pain, which makes them stop or slow right down.", group: "walk" },
  { id: "breath", label: "Breathless: has to stop to get their breath", me: "I get breathless and have to stop to get my breath back.", them: "{n} gets breathless and has to stop to get their breath back.", group: "walk" },
  { id: "falls", label: "Unsteady: stumbles, falls, or is afraid of falling", me: "I'm unsteady on my feet and have fallen, or nearly fallen, while walking.", them: "{n} is unsteady and has fallen, or nearly fallen, while walking.", group: "walk" },
  { id: "slow", label: "Very slow: a short distance takes several minutes", me: "I walk very slowly; a short distance takes several minutes.", them: "{n} walks very slowly; a short distance takes several minutes.", group: "walk" },
  { id: "aid", label: "Needs a stick, frame, wheelchair or someone's arm", me: "I need a walking aid or someone's arm to walk at all.", them: "{n} needs a walking aid or someone's arm to walk at all.", group: "walk" },
  { id: "recovery", label: "Needs a long rest afterwards, or couldn't walk back", me: "After a short walk I need a long rest before I can go on, and often couldn't manage the walk back.", them: "After a short walk {n} needs a long rest before going on, and often couldn't manage the walk back.", group: "walk" },
  { id: "danger", label: "No sense of danger: runs off, bolts into roads, can't be let go of", me: "I have no reliable awareness of danger from traffic, and need someone with me on any journey.", them: "{n} has no awareness of danger from traffic and will run off or bolt into the road without warning, so has to be held on to throughout any journey.", group: "journey" },
  { id: "distress", label: "Overwhelming distress on a journey: panic, meltdown, shutting down", me: "A journey causes me overwhelming distress (panic, or shutting down), which can stop the journey altogether.", them: "A journey causes {n} overwhelming distress (panic, meltdown or shutting down), which can stop the journey altogether.", group: "journey" },
  { id: "arms", label: "A severe disability in both arms, and drives: can't work parking meters", me: "A severe disability in both arms means I can't operate, or have great difficulty operating, parking meters, and I drive regularly.", them: "A severe disability in both arms means {n} can't operate, or has great difficulty operating, parking meters, and {n} drives regularly.", group: "arms" },
  { id: "equipment", label: "Bulky medical equipment has to go everywhere with them", me: "", them: "{n} must always be accompanied by bulky medical equipment that can't be carried around without great difficulty: [list it].", group: "baby" },
  { id: "nearcar", label: "Has to be kept near the car, for emergency treatment", me: "", them: "{n} must be kept near a vehicle at all times, so that emergency treatment can be given or they can be taken quickly to hospital.", group: "baby" },
];

export const DISTANCES: { id: Exclude<Distance, "">; label: string; words: string }[] = [
  { id: "none", label: "Can't walk at all, or only a step or two", words: "can't walk, or can manage only a step or two" },
  { id: "u20", label: "Under 20 metres (about five car lengths)", words: "can walk less than 20 metres before having to stop" },
  { id: "u50", label: "20 to 50 metres (up to a swimming pool's length)", words: "can walk no more than about 50 metres before having to stop" },
  { id: "u100", label: "50 to 100 metres", words: "can walk no more than about 100 metres before having to stop" },
  { id: "u200", label: "100 to 200 metres", words: "can walk up to about 200 metres before having to stop" },
  { id: "more", label: "Further than that, most days", words: "can usually walk further than 200 metres" },
];

export const EVIDENCE: { id: Evidence; label: string }[] = [
  { id: "specialist", label: "A letter from a consultant or specialist nurse" },
  { id: "gp", label: "A GP letter or summary" },
  { id: "therapist", label: "A physio, OT or respiratory team report" },
  { id: "school", label: "School, nursery or EHC plan reports" },
  { id: "care", label: "A care plan or social care assessment" },
  { id: "prescriptions", label: "A list of medicines" },
  { id: "awardletter", label: "A benefit award letter showing the points" },
];

// ---- the read ----

export type Route = "auto" | "renewauto" | "strong" | "arguable" | "thin" | "none";

export type BadgeRead = {
  route: Route;
  /** The automatic criterion met, in words. */
  autoBy: string;
  /** A benefit that looks like it should count, but doesn't automatically here. */
  trap: string;
  /** What the further assessment rests on, in words. */
  grounds: string[];
  /** Said to be missing from the description. */
  gaps: string[];
  stage: Stage;
  waited: number | null;
  chaseOn: string;
  reconsiderBy: string;
  renewFrom: string;
  /** The renewal window is already open. */
  renewNow: boolean;
  /** Anything about walking was described (so distance tips apply). */
  walking: boolean;
  replyBy: string;
};

export function badgeReady(inp: BadgeInputs): boolean {
  return Boolean(inp.who && inp.age && inp.nation && inp.stage);
}

function has<T>(list: T[], x: T): boolean {
  return list.includes(x);
}

function autoRoute(inp: BadgeInputs): { by: string; trap: string } {
  const b = inp.benefits;
  const n = inp.nation;
  const under3 = inp.age === "under3";
  if (under3) return { by: "", trap: "" };
  if (has(b, "dlahigh")) return { by: n === "scotland" ? "the higher mobility rate of DLA or Child Disability Payment" : "the higher rate of the mobility part of DLA", trap: "" };
  if (has(b, "pipmove8")) return { by: `${n === "scotland" ? "PIP or Adult Disability Payment" : "PIP"} with 8 points or more for moving around`, trap: "" };
  if (has(b, "pipplan10e") && n === "england") return { by: "PIP with 10 points for planning and following journeys under descriptor E", trap: "" };
  if (has(b, "pipplan12") && (n === "wales" || n === "scotland")) return { by: `${n === "scotland" ? "PIP or ADP" : "PIP"} with 12 points for planning and following journeys`, trap: "" };
  if (has(b, "blind")) return { by: "being registered severely sight impaired", trap: "" };
  if (has(b, "wpms")) return { by: "the War Pensioners' Mobility Supplement", trap: "" };
  if (has(b, "afcs")) return { by: "an Armed Forces Compensation Scheme award in tariffs 1 to 8, with a permanent and substantial disability", trap: "" };
  if (has(b, "terminal") && n === "scotland") return { by: "the special rules for terminal illness (enhanced mobility), or a terminal illness that affects walking", trap: "" };
  let trap = "";
  if (has(b, "pipplan12") && n === "england")
    trap =
      "12 points for planning and following journeys doesn't count automatically in England: only the 10 points for overwhelming distress (descriptor E) does. It's a higher score that doesn't open the door. The further assessment usually will, with the same evidence: a journey that can't be done without someone, because of the risk or the distress.";
  else if (has(b, "pipplan12") && n === "ni")
    trap = "I couldn't confirm that a planning-and-following score counts automatically in Northern Ireland. Send the award letter anyway, and ask the Blue Badge Unit to consider it with the further assessment.";
  else if (has(b, "piplow"))
    trap = `Fewer than 8 points for moving around doesn't count automatically. If ${inp.who === "self" ? "you" : "they"} can't reliably walk more than 50 metres, that's 8 points, and the PIP decision may be wrong as well: see the benefit decision tool.`;
  else if (has(b, "pipunknown"))
    trap = "Find the PIP award letter: the points for each activity are on it. If it's lost, ask the PIP helpline for a copy of the decision. 8 or more for moving around opens the badge without an assessment.";
  return { by: "", trap };
}

function furtherGrounds(inp: BadgeInputs): { route: Route; grounds: string[]; gaps: string[] } {
  const d = inp.difficulties;
  const grounds: string[] = [];
  const gaps: string[] = [];
  const walkFactors = DIFFICULTIES.filter((x) => x.group === "walk" && has(d, x.id)).length;
  const short = inp.distance === "none" || inp.distance === "u20" || inp.distance === "u50";
  const mid = inp.distance === "u100";
  const far = inp.distance === "u200";
  if (inp.age === "under3") {
    if (has(d, "equipment")) grounds.push("bulky medical equipment that has to go everywhere");
    if (has(d, "nearcar")) grounds.push("needs to be kept near a vehicle for emergency treatment");
    if (!grounds.length) gaps.push("Under 3, the test is narrow: bulky medical equipment that can't be carried without great difficulty, or needing to be kept near a vehicle for treatment. Walking isn't expected yet.");
    return { route: grounds.length ? "strong" : "none", grounds, gaps };
  }
  if (inp.benefits.includes("terminal")) grounds.push("a terminal illness that affects walking (most councils fast-track this with the SR1)");
  if (has(d, "danger")) grounds.push("a risk of serious harm on any journey");
  if (has(d, "distress")) grounds.push("very considerable psychological distress on any journey");
  if (has(d, "arms")) grounds.push("a severe disability in both arms, with regular driving");
  if (short) grounds.push("very considerable difficulty walking: a short distance before stopping");
  else if ((mid && walkFactors >= 1) || (far && walkFactors >= 3)) grounds.push("very considerable difficulty walking: what happens on the way, not only the distance");
  const walking = inp.distance !== "" || walkFactors > 0;
  if (walking && !inp.distance) gaps.push("How far before having to stop, on a typical day. Measure it: walk it with a phone step count, or pace it out. Guesses from memory are usually too far.");
  if (walking && walkFactors === 0 && !short) gaps.push("What makes walking hard: pain, breathlessness, falls, speed, needing an aid, or the time to recover. Distance alone rarely decides it.");
  if ((has(d, "danger") || has(d, "distress")) && !inp.incident.trim()) gaps.push("A recent journey that went wrong, with the date and what happened. A diagnosis says what the condition is; the test is about what happens in the car park.");
  if (!has(d, "danger") && !has(d, "distress") && walking && !inp.incident.trim()) gaps.push("One recent journey, from the car to the door: how far, how long, the stops, and how it felt afterwards.");
  if (!inp.lasting) gaps.push("The badge is for a condition likely to last at least 12 months. If it's shorter (after an operation, say), the council will usually say no; ask about local temporary permits instead.");
  const described = walking || has(d, "danger") || has(d, "distress") || has(d, "arms");
  if (!inp.evidence.length && described && !inp.benefits.includes("terminal")) gaps.push("Evidence about the effect, not only the diagnosis: a recent letter from whoever treats it that says what happens when walking or travelling.");
  let route: Route = "none";
  const strongJourney = has(d, "danger") || has(d, "distress") || has(d, "arms") || inp.benefits.includes("terminal");
  if ((short || strongJourney) && inp.lasting) route = "strong";
  else if (grounds.length && inp.lasting) route = "arguable";
  else if (walking || has(d, "danger") || has(d, "distress")) route = "thin";
  return { route, grounds, gaps };
}

export function readBadge(inp: BadgeInputs, today = todayISO()): BadgeRead | null {
  if (!badgeReady(inp)) return null;
  const a = autoRoute(inp);
  const f = furtherGrounds(inp);
  let route: Route = a.by ? (inp.stage === "renew" ? "renewauto" : "auto") : f.route;
  if (!a.by && route === "none" && !inp.difficulties.length && !inp.distance) route = "none";
  const waited = inp.stage === "waiting" && isISODate(inp.appliedOn) ? Math.max(0, daysBetween(inp.appliedOn, today)) : null;
  const chaseOn = inp.stage === "waiting" && isISODate(inp.appliedOn) ? addDaysISO(inp.appliedOn, CHASE_DAYS) : "";
  const reconsiderBy = inp.stage === "refused" && isISODate(inp.refusedOn) ? addDaysISO(inp.refusedOn, RECONSIDER_DAYS) : "";
  const renewFrom = inp.stage === "renew" && isISODate(inp.expiresOn) ? addDaysISO(inp.expiresOn, -RENEW_WINDOW_DAYS) : "";
  return {
    route,
    autoBy: a.by,
    trap: a.trap,
    grounds: a.by ? [] : f.grounds,
    gaps: a.by ? [] : f.gaps,
    stage: inp.stage,
    waited,
    chaseOn,
    reconsiderBy,
    renewFrom,
    renewNow: Boolean(renewFrom) && renewFrom <= today,
    walking: inp.age !== "under3" && (inp.distance !== "" || DIFFICULTIES.some((x) => x.group === "walk" && inp.difficulties.includes(x.id))),
    replyBy: addDaysISO(today, REPLY_DAYS),
  };
}

// ---- words ----

function self(inp: BadgeInputs): boolean {
  return inp.who === "self";
}
function name(inp: BadgeInputs): string {
  return self(inp) ? "you" : inp.personName.trim() || "they";
}
function capital(s: string): string {
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}
function subjectIs(inp: BadgeInputs): string {
  if (self(inp)) return "you're";
  const n = inp.personName.trim();
  return n ? `${n} is` : "they're";
}
export function issuer(inp: BadgeInputs): string {
  if (inp.council.trim()) return inp.council.trim();
  return inp.nation === "ni" ? "the Blue Badge Unit" : "the council";
}
export function ombudsman(n: Nation): string {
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
function applyWhere(n: Nation): string {
  switch (n) {
    case "scotland":
      return "mygov.scot (or the council)";
    case "ni":
      return "nidirect";
    default:
      return "gov.uk/apply-blue-badge (or the council)";
  }
}

export function badgeHeadline(inp: BadgeInputs, read: BadgeRead): string {
  const t = name(inp);
  const you = self(inp);
  if (read.stage === "waiting" && read.waited !== null && read.waited >= CHASE_DAYS)
    return `It's been ${weeks(read.waited)} with no decision. Chase it in writing, and complain if nothing comes.`;
  if (read.stage === "refused")
    return read.route === "thin" || read.route === "none"
      ? "Ask for the reasons first. Then decide whether to ask again, with the journey described."
      : "Ask for a reconsideration, with the journey described, and an assessment in person.";
  switch (read.route) {
    case "auto":
      return `${capital(subjectIs(inp))} eligible without further assessment. Apply with the proof.`;
    case "renewauto":
      return `Renew${read.renewFrom ? (read.renewNow ? " now" : ` from ${actDate(read.renewFrom)}`) : " up to 12 weeks before it runs out"}: ${you ? "you" : t} still qualify without an assessment${you ? "" : ", if the award still stands"}.`;
    case "strong":
      return `Apply. On what you've described, ${you ? "you look" : `${t} looks`} likely to meet the further assessment test.`;
    case "arguable":
      return "It's a case worth making. Describe one journey in detail, and expect a mobility assessment.";
    case "thin":
      return "As described, it reads as thin. Add what happens on the way, and the evidence, before you apply.";
    default:
      return inp.age === "under3" ? "Under 3, the test is narrow: equipment, or staying near the car." : "Tick what happens on a journey, and the read will say which route fits.";
  }
}

function weeks(days: number): string {
  const w = Math.floor(days / 7);
  return w >= 2 ? `${w} weeks` : `${days} days`;
}

export function badgeBody(inp: BadgeInputs, read: BadgeRead): string {
  const parts: string[] = [];
  const n = inp.nation;
  if (read.autoBy) {
    parts.push(`${capital(self(inp) ? "you" : name(inp))} ${self(inp) ? "qualify" : "qualifies"} through ${read.autoBy}. There's no walking test: the council checks the proof and issues the badge. Apply through ${applyWhere(n)}; ${n === "wales" ? "it's free in Wales" : `the fee is ${n ? FEE[n as Exclude<Nation, "">] : "up to £10"}`}.`);
    if (read.stage === "renew") parts.push("Renewal is a new application, not automatic, and a badge can't be used after the date on it. If the benefit has been reassessed since, use the newest award letter.");
  } else if (inp.age === "under3") {
    parts.push(
      read.route === "strong"
        ? "For a child under 3 there's no walking test. The badge is for a condition that means bulky medical equipment must always go with them (a ventilator, suction machine, feed pump, oxygen), or that they must stay near a vehicle for emergency treatment. The evidence that decides it is a letter from the consultant or specialist nurse saying so. The badge runs until shortly after the third birthday; then apply again on the ordinary criteria."
        : "For a child under 3, the badge is for a condition that needs bulky medical equipment with them (a ventilator, suction machine, feed pump, oxygen) or that means they must stay near a vehicle for treatment. If neither applies, apply from the third birthday, when walking and the journey count.",
    );
  } else if (read.route === "strong" || read.route === "arguable" || read.route === "thin") {
    parts.push(
      `This is the route "with further assessment". The council decides from the form and the evidence, and may ask for a mobility assessment in person. The test is the journey, from the vehicle to where ${self(inp) ? "you're" : "they're"} going: whether it can be done reliably, safely, at a reasonable pace, and done again on the way back. Describe a typical day and a bad day, not the best day.`,
    );
    if (read.grounds.length) parts.push(`It rests on: ${read.grounds.join("; ")}.`);
    if (inp.benefits.includes("terminal")) parts.push("With an SR1, most councils fast-track the application and decide without a mobility assessment; send it with the form.");
  } else {
    parts.push("None of the automatic routes applies on what you've ticked, so the route is the further assessment: tick what happens on a journey, and how far.");
  }
  if (read.trap) parts.push(read.trap);
  if (n === "ni" && !read.autoBy && inp.age !== "under3") parts.push("Northern Ireland's Blue Badge Unit uses its own criteria beyond the automatic ones; describe the walking the same way, and ask the unit what else it considers.");
  if (read.stage === "waiting") {
    parts.push(
      read.waited !== null && read.waited >= CHASE_DAYS
        ? `There's no legal deadline for a decision, but many councils say six to twelve weeks. After ${weeks(read.waited)}, ask in writing for the decision or a date, and treat the silence as a complaint if nothing comes.`
        : `There's no legal deadline, but many councils say six to twelve weeks.${read.chaseOn ? ` If there's no decision by ${actDate(read.chaseOn)}, chase it in writing.` : ""}`,
    );
  }
  if (read.stage === "refused") {
    const desk = !inp.sawSomeone;
    parts.push(
      `${n === "england" ? "In England there's no statutory appeal: ask the council to reconsider, then complain, then go to the ombudsman." : "Ask for a review or reconsideration, then complain, then go to the ombudsman."} The guidance recommends that a refusal comes with a detailed explanation of the reasons.${desk ? " The ombudsman has said a desk check can filter the clear cases but can't be the only basis for deciding the ones that aren't, and has found fault where an in-person assessment wasn't offered. Ask for one." : ""}${read.reconsiderBy ? ` Many councils set a deadline for asking, often a month: to be safe, send it by ${actDate(read.reconsiderBy)}.` : ""}`,
    );
  }
  return parts.join(" ");
}

/** What to put in the form's free-text box. */
export function journeyStatement(inp: BadgeInputs, read: BadgeRead): string {
  const you = self(inp);
  const n = inp.personName.trim() || "[name]";
  const L: string[] = [];
  const dist = DISTANCES.find((d) => d.id === inp.distance);
  const ticked = DIFFICULTIES.filter((d) => inp.difficulties.includes(d.id) && (inp.age === "under3" ? d.group === "baby" : d.group !== "baby"));
  L.push(you ? "How my condition affects the journey from a vehicle to where I'm going:" : `How ${n}'s condition affects the journey from a vehicle to where they're going:`);
  L.push("");
  if (dist && inp.age !== "under3") {
    L.push(`On a typical day ${you ? "I" : n} ${dist.words}${inp.distance === "none" || inp.distance === "more" ? "" : ", and on a bad day less"}.`);
  }
  ticked.forEach((d) => L.push(you && d.me ? d.me : d.them.replace(/\{n\}/g, n)));
  if (L.length === 2) L.push(`[How ${you ? "my" : "the"} condition affects walking and journeys: how far before stopping, how it feels, what help is needed]`);
  L.push("");
  L.push(
    inp.incident.trim()
      ? `A recent example: ${inp.incident.trim().replace(/\.?$/, ".")}`
      : inp.age === "under3"
        ? "What the equipment is, what it weighs, and what happens if it isn't there: [details]"
        : "A recent example: [one journey, with the date: where, how far, how many stops, how long it took, what happened, and how long it took to recover]",
  );
  if (inp.lasting) {
    L.push("");
    L.push("This is permanent, or expected to last at least 12 months.");
  }
  if (read.grounds.length && !read.autoBy) {
    L.push("");
    L.push(`I believe ${you ? "I meet" : `${n} meets`} the eligibility criteria for a badge subject to further assessment: ${read.grounds.join("; ")}.`);
  }
  return L.join("\n");
}

function head(inp: BadgeInputs, subject: string): string[] {
  return [
    `To: ${capital(issuer(inp))}, Blue Badge team`,
    `About: ${self(inp) ? inp.yourName.trim() || "[your full name]" : inp.personName.trim() ? `${inp.personName.trim()} [full name]` : "[their full name]"}, ${inp.address.trim() || "[address]"}, date of birth [date of birth]`,
    `Application or reference number: [number]`,
    `Subject: ${subject}`,
    "",
  ];
}
function sign(inp: BadgeInputs): string[] {
  const rel = !self(inp) && inp.relation.trim() ? ` (${inp.relation.trim()}'s ${inp.age === "adult" ? "carer" : "parent"})` : "";
  return ["", `${inp.yourName.trim() || "[your name]"}${rel}`, "[phone] · [email]"];
}

export function chaseLetter(inp: BadgeInputs, read: BadgeRead): string {
  const L = head(inp, "Blue Badge application: no decision yet");
  L.push(`I applied for a Blue Badge${isISODate(inp.appliedOn) ? ` on ${letterDate(inp.appliedOn)}` : " on [date]"}${read.waited !== null ? `, ${weeks(read.waited)} ago` : ""}, and haven't had a decision.`);
  L.push("");
  L.push(`Please tell me by ${letterDate(read.replyBy)} either the decision or the date it will be made, and whether you need anything else from me. If you can't, please treat this as a formal complaint about the delay.`);
  L.push("");
  L.push(`If it isn't resolved, I'll take it to ${ombudsman(inp.nation)}.`);
  sign(inp).forEach((l) => L.push(l));
  return L.join("\n");
}

export function reconsiderLetter(inp: BadgeInputs, read: BadgeRead): string {
  const you = self(inp);
  const n = inp.personName.trim() || "[name]";
  const L = head(inp, "Request for reconsideration of a Blue Badge refusal");
  L.push(`${capital(issuer(inp))} refused ${you ? "my" : `${n}'s`} Blue Badge application${isISODate(inp.refusedOn) ? ` by letter dated ${letterDate(inp.refusedOn)}` : ""}. Please reconsider it.`);
  L.push("");
  let k = 1;
  if (inp.reason === "noreason" || inp.reason === "") {
    L.push(`${k++}. Please send the detailed reasons for the refusal, which the Department for Transport's guidance recommends every refused applicant is given, and copies of any assessment notes or scoring used.`);
  }
  if (!inp.sawSomeone) {
    L.push(`${k++}. The decision was made on the papers. I ask for an assessment in person by an independent mobility assessor. ${inp.nation === "england" ? "The Local Government and Social Care Ombudsman has said a desk-based assessment can filter clear cases but can't be the only basis for deciding cases that aren't clear-cut." : "A paper decision can't show what happens on the journey."}`);
  }
  if (inp.reason === "walks" || inp.reason === "desk") {
    L.push(`${k++}. The decision seems to rest on how far ${you ? "I" : n} can walk. The test is whether ${you ? "I have" : `${n} has`} very considerable difficulty walking, and the factors include the pain, breathlessness, speed, balance, the way of walking and the time to recover, not only the distance.`);
  }
  if (inp.reason === "evidence") {
    L.push(`${k++}. You said the evidence wasn't enough. I enclose [list], which describes the effect on walking and journeys, not only the diagnosis. If you need more, please tell me what, so I can get it.`);
  }
  L.push(`${k++}. Here is what happens on a journey, which I don't think the decision took into account:`);
  L.push("");
  journeyStatement(inp, read)
    .split("\n")
    .slice(2)
    .forEach((l) => L.push(l));
  L.push("");
  L.push(`Please confirm by ${letterDate(read.replyBy)} that you've received this and when you'll decide. If the refusal stands, please treat this as a formal complaint under your complaints procedure, and tell me how to take it to ${ombudsman(inp.nation)}.`);
  sign(inp).forEach((l) => L.push(l));
  return L.join("\n");
}

export type Msg = { id: string; title: string; note: string; text: string };

export function messagesFor(inp: BadgeInputs, read: BadgeRead): Msg[] {
  const out: Msg[] = [];
  if (read.stage === "refused") {
    out.push({ id: "reconsider", title: "The reconsideration request", note: "Send it to the Blue Badge team by email, or through the council's complaints form, and keep a copy. Attach any new evidence.", text: reconsiderLetter(inp, read) });
    return out;
  }
  if (read.stage === "waiting" && (read.waited === null || read.waited >= CHASE_DAYS)) {
    out.push({ id: "chase", title: "The chaser", note: "Email the Blue Badge team. If no one replies within two weeks, use the council's complaints form with this text.", text: chaseLetter(inp, read) });
  }
  if (!read.autoBy && (read.route === "strong" || read.route === "arguable" || read.route === "thin") && read.stage !== "waiting") {
    out.push({
      id: "statement",
      title: "For the form: the journey, in the criteria's words",
      note: "Paste it into the box that asks how the condition affects walking or journeys, and fill the brackets. Say what happens, not what it's called.",
      text: journeyStatement(inp, read),
    });
  }
  return out;
}

/** The proof to send, and what to expect. */
export function proofList(inp: BadgeInputs, read: BadgeRead): string[] {
  const out: string[] = [];
  const b = inp.benefits;
  if (read.autoBy) {
    if (b.includes("pipmove8") || b.includes("pipplan10e") || b.includes("pipplan12"))
      out.push("The PIP (or ADP) award letter, from the last 12 months, with the page that shows the points for each mobility activity.");
    if (b.includes("dlahigh")) out.push("The DLA (or CDP) award letter showing the higher mobility rate, from the last 12 months.");
    if (b.includes("blind")) out.push("The certificate of vision impairment (CVI), or the council's sight register confirmation.");
    if (b.includes("wpms")) out.push("The War Pensioners' Mobility Supplement award letter.");
    if (b.includes("afcs")) out.push("The Armed Forces Compensation Scheme award, with the certificate of a permanent and substantial disability.");
    if (b.includes("terminal")) out.push("The special rules award, or the SR1 form.");
  } else if (inp.age === "under3") {
    out.push("A letter from the consultant or specialist nurse naming the equipment and saying it must always go with the child, or that they must stay near a vehicle for treatment.");
  } else {
    out.push("Recent evidence about the effect: what happens when walking or travelling, from whoever treats it. Letters about diagnosis alone don't decide it.");
    if (inp.difficulties.includes("danger") || inp.difficulties.includes("distress"))
      out.push("For a journey that causes harm or distress: a letter from a specialist, the school or an EHC plan that describes an incident, not only the diagnosis; any safety plan or risk assessment.");
    if (inp.benefits.includes("terminal")) out.push("The SR1 form: many councils fast-track it.");
  }
  out.push("Proof of identity and address (a passport, driving licence or birth certificate, and a recent council tax bill or letter), a recent photo (head and shoulders), and the National Insurance number if there is one.");
  if (inp.nation === "wales") out.push("No fee: a badge is free in Wales.");
  else out.push(`The fee: ${inp.nation ? FEE[inp.nation as Exclude<Nation, "">] : "up to £10 in England"}. Usually paid only once the badge is approved.`);
  out.push(`Apply only through ${applyWhere(inp.nation)}. Copycat sites charge an extra fee to "check" or "process" the form, and add nothing.`);
  return out;
}

/** Before the assessment, or before writing. */
export function beforeYouWrite(inp: BadgeInputs, read: BadgeRead): string[] {
  const you = self(inp);
  const out: string[] = [];
  if (read.autoBy) return out;
  if (inp.age === "under3") {
    out.push("List every piece of equipment that has to come, what it weighs, and what happens if it's not there.");
    out.push("Ask the consultant or specialist nurse to say in writing that it must always be with the child, or that they must stay near a vehicle.");
    return out;
  }
  if (read.walking) out.push(`Measure the distance: walk from a parking space to a shop door${you ? "" : " together"} with a phone counting steps (about 1,300 steps is a kilometre for most adults), and count the stops. Memory usually says further.`);
  if (read.walking || inp.difficulties.length) out.push("Describe a typical day and a bad day, and how many days a week are bad. Say what happens on the way back.");
  if (inp.difficulties.includes("danger") || inp.difficulties.includes("distress"))
    out.push("Write down two or three recent incidents with dates: where, what happened, who had to hold on or carry, what it took to get home.");
  if (read.walking) out.push("If there's a mobility assessment, don't push through to prove a point. Stop where you'd stop on an ordinary day, and say how you'll feel later.");
  return out;
}

/** Using it, once it arrives. */
export function usingIt(inp: BadgeInputs): string[] {
  const n = inp.nation;
  const out: string[] = [];
  out.push("The badge belongs to the person, not the car: it can be used in any vehicle they're travelling in, as a driver or passenger, and only then.");
  if (n === "scotland") out.push("In Scotland you can usually park on single or double yellow lines with no time limit, unless there's a loading ban; check local signs.");
  else out.push(`On single or double yellow lines for up to 3 hours${n === "england" ? " in England" : n === "wales" ? " in Wales" : ""}, with the blue parking clock set to the time you arrived, unless there's a loading ban (yellow marks on the kerb) or it's unsafe.`);
  if (n === "england" || n === "") out.push("Central London is different: Westminster, the City, Kensington and Chelsea and part of Camden run their own schemes. The Congestion Charge has a Blue Badge discount, but you have to register for it first.");
  out.push("Council car parks and on-street bays are often free or have no time limit for badge holders, but it's local: check the signs. Private car parks (supermarkets, hospitals run by companies) set their own rules.");
  out.push("Letting someone else use it when the holder isn't with them is an offence, with a fine of up to £1,000 and the badge taken away.");
  out.push(`It lasts up to three years${n === "england" ? ", or to the end of a shorter PIP award" : ""}. Renewal is a new application: put a reminder 12 weeks before the date on it.`);
  return out;
}

export function badgeRule(): string {
  return "My line for a Blue Badge: describe the journey from the car to the door on a typical day, not the diagnosis and not the best day, and ask to be seen if a desk says no.";
}

export function badgeSummary(inp: BadgeInputs, read: BadgeRead): string {
  const L: string[] = [];
  L.push(badgeHeadline(inp, read));
  L.push("");
  L.push(badgeBody(inp, read));
  const gaps = read.gaps;
  if (gaps.length) {
    L.push("");
    L.push("Still missing:");
    gaps.forEach((g) => L.push(`- ${g}`));
  }
  const before = beforeYouWrite(inp, read);
  if (before.length) {
    L.push("");
    L.push("Before you write:");
    before.forEach((g) => L.push(`- ${g}`));
  }
  if (read.stage !== "waiting") {
    L.push("");
    L.push(read.stage === "refused" ? "What to send with it:" : "What to send:");
    proofList(inp, read).forEach((g) => L.push(`- ${g}`));
  }
  messagesFor(inp, read).forEach((m) => {
    L.push("");
    L.push(`${m.title}:`);
    L.push(m.text);
  });
  L.push("");
  L.push("Using it:");
  usingIt(inp).forEach((g) => L.push(`- ${g}`));
  L.push("");
  L.push(badgeRule());
  return L.join("\n");
}

// ---- parsing ----

const NATIONS: Nation[] = ["england", "wales", "scotland", "ni"];
const WHOS: Who[] = ["self", "other"];
const AGES: Age[] = ["under3", "child", "adult"];
const STAGES: Stage[] = ["new", "renew", "waiting", "refused"];
const BENEFITS: Benefit[] = ["pipmove8", "pipplan10e", "pipplan12", "piplow", "pipunknown", "dlahigh", "terminal", "blind", "wpms", "afcs"];
const DIFF_IDS = DIFFICULTIES.map((d) => d.id);
const DIST_IDS = DISTANCES.map((d) => d.id);
const EVIDENCE_IDS = EVIDENCE.map((e) => e.id);
const REASONS: RefusalReason[] = ["desk", "evidence", "walks", "noreason"];

function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}
function str(v: unknown, max = 200): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}
function date(v: unknown): string {
  return typeof v === "string" && isISODate(v) ? v : "";
}
function listOf<T extends string>(v: unknown, list: T[]): T[] {
  return Array.isArray(v) ? Array.from(new Set(v.filter((x) => (list as string[]).includes(x as string)) as T[])) : [];
}

export function parseBadgeInputs(raw: unknown): BadgeInputs {
  if (!raw || typeof raw !== "object") return BLANK_BADGE;
  const v = raw as Record<string, unknown>;
  return {
    who: oneOf(v.who, WHOS),
    personName: str(v.personName, 60),
    relation: str(v.relation, 60),
    age: oneOf(v.age, AGES),
    nation: oneOf(v.nation, NATIONS),
    stage: oneOf(v.stage, STAGES),
    appliedOn: date(v.appliedOn),
    refusedOn: date(v.refusedOn),
    expiresOn: date(v.expiresOn),
    benefits: listOf(v.benefits, BENEFITS),
    difficulties: listOf(v.difficulties, DIFF_IDS),
    distance: oneOf(v.distance, DIST_IDS),
    incident: str(v.incident, 800),
    lasting: v.lasting !== false,
    evidence: listOf(v.evidence, EVIDENCE_IDS),
    reason: oneOf(v.reason, REASONS),
    sawSomeone: v.sawSomeone === true,
    yourName: str(v.yourName, 80),
    address: str(v.address, 160),
    council: str(v.council, 80),
  };
}

/**
 * The worked example: Margaret, 71, with COPD. She wrote "can walk about 200
 * yards" and was refused on the papers. The supermarket last week: on a
 * trolley, three stops, ten minutes in the car before she could drive home.
 */
export function badgeExample(): BadgeInputs {
  return {
    ...BLANK_BADGE,
    who: "self",
    age: "adult",
    nation: "england",
    stage: "refused",
    refusedOn: "",
    benefits: [],
    difficulties: ["breath", "slow", "recovery"],
    distance: "u50",
    incident:
      "on 18 December I parked in a disabled bay about 40 metres from the supermarket door; I stopped twice on the way to get my breath, used a trolley to lean on inside, and afterwards sat in the car for ten minutes before I could drive home",
    lasting: true,
    evidence: ["specialist", "prescriptions"],
    reason: "walks",
    sawSomeone: false,
    yourName: "Margaret Hale",
    address: "12 Orchard Close",
    council: "the county council",
  };
}
