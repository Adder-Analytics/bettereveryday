/**
 * The read behind "Help at Home: Get the Council to Assess, and What Counts?"
 * (/care).
 *
 * Christmas at Mum's. The fridge holds a pint of milk and some ham two weeks
 * past its date. She hasn't had a bath since the autumn, because she can't
 * get out of it, and she's had two falls she mentions only in passing. She
 * says she's fine. Her daughter already drives over three times a week, does
 * the shopping and the washing, and sleeps badly. Nobody has asked the
 * council for anything, because "they'll only say she has family", or
 * "she'd have to sell the house", or "it's means-tested so what's the point".
 *
 * All three are wrong, and the tool starts there.
 *
 *   - The duty to assess (Care Act 2014, s9, England) is triggered when it
 *     *appears* an adult *may* have needs for care and support. It applies
 *     whatever the council thinks of the level of need or of the person's
 *     money (s9(3)). The assessment is free. So is the advice.
 *   - Eligibility is national in England (the Care and Support (Eligibility
 *     Criteria) Regulations 2015, reg 2): the needs come from a physical or
 *     mental impairment or illness (frailty counts); because of them the
 *     person is unable to achieve two or more of ten listed outcomes; and
 *     as a result there is, or is likely to be, a significant impact on
 *     their wellbeing. "Unable" is a legal term, wider than the everyday
 *     word: it includes managing only with help (prompting and supervision
 *     count), managing alone but with significant pain, distress or anxiety,
 *     managing alone in a way that endangers their or someone else's health
 *     or safety, and managing alone but taking significantly longer than
 *     would normally be expected. "She can get dressed" can mean "it takes
 *     forty minutes and she's exhausted", which is "unable".
 *   - The assessment is carer-blind. The statutory guidance says eligibility
 *     is decided on the person's needs whether or not a carer is meeting
 *     them; what a carer is *willing and able* to keep doing comes in only
 *     when the care plan is drawn up. So the daughter's help doesn't make
 *     the need disappear, and she can say what she won't or can't keep
 *     doing. She has her own right to an assessment (s10), with its own
 *     eligibility test (reg 3), whether or not Mum agrees to hers.
 *   - Money is a separate, later question. For care at home the home isn't
 *     counted. In England the capital limits are £23,250 and £14,250
 *     (unchanged for 2026/27), the person keeps at least the minimum income
 *     guarantee, and disability-related expenses must be allowed for. Above
 *     the upper limit, the council must still assess, and if asked must
 *     arrange care at home (s18(3)), though it can charge a fee for doing
 *     so. Some things are free whatever the money: intermediate care and
 *     reablement for up to six weeks, and equipment and minor adaptations
 *     costing £1,000 or less (charging regulations 2014; statutory guidance
 *     2.14, reworded in October 2026).
 *   - There's no statutory deadline for the assessment. The Local Government
 *     and Social Care Ombudsman has repeatedly said councils must act
 *     without unnecessary delay and tell people when the assessment will
 *     happen; it has found fault where people sat on a list with no date,
 *     and recommended payments (£500 in one 2025 Birmingham case for a
 *     five-month delay). Some councils set their own target, often about
 *     four weeks. Urgent needs can be met before any assessment (s19(3)).
 *     Abuse or neglect, including self-neglect, is a safeguarding enquiry
 *     (s42). Someone with substantial difficulty taking part, and no
 *     appropriate person to support them, must be given an independent
 *     advocate (s67).
 *   - Challenging: there's no appeal tribunal for adult social care. The
 *     route is the written record of the assessment and of the eligibility
 *     decision with reasons (ss12–13), a request to reassess, the council's
 *     complaints procedure (the 2009 complaints regulations: acknowledged
 *     within three working days), then the ombudsman, usually within 12
 *     months.
 *
 * Scale (England): about 2 million requests for support from new clients a
 * year (DHSC activity report, 2024/25), and 613,000 people had an assessment
 * in 2025 without long-term support in the 12 months before (client-level
 * data). Of 360,815 carers supported or assessed in 2023/24, 55% got only
 * information or advice. England's free personal care is a pledge (Budget,
 * 28 October 2026; the Casey Commission reports by summer 2027), not law:
 * charges apply today.
 *
 * Wales (Social Services and Well-being (Wales) Act 2014), Scotland (Social
 * Work (Scotland) Act 1968 s12A; free personal care at any age since 2019;
 * Carers (Scotland) Act 2016) and Northern Ireland (the Health and Social
 * Care Trust) differ; the read says how, more briefly and with more hedges.
 *
 * Not legal advice. Pure data and functions, no React, so the read can be
 * checked by a script.
 */

import { actDate, addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";
import { addWorkingDaysISO, daysBetween } from "./repairs";

export { actDate, isISODate, letterDate, todayISO };

export type Nation = "" | "england" | "wales" | "scotland" | "ni";
export type Who = "" | "self" | "other";
export type Stage = "" | "notasked" | "waiting" | "refused" | "toolittle" | "hospital";
export type Consent = "" | "yes" | "unsure" | "refuses";
export type Money = "" | "under" | "between" | "over" | "unknown";
/** The family carer (the user, when it's someone else). */
export type CarerState = "" | "none" | "coping" | "struggling" | "cant";

export type Outcome =
  | "nutrition"
  | "hygiene"
  | "toilet"
  | "clothed"
  | "homesafe"
  | "habitable"
  | "relationships"
  | "community"
  | "work"
  | "child";

/** The four legal meanings of "unable". */
export type How = "help" | "pain" | "risk" | "time";

export type CarerImpact = "health" | "sleep" | "work" | "others" | "home" | "relationships" | "time";

export type CareInputs = {
  nation: Nation;
  who: Who;
  /** Their first name, or how you'd refer to them: "Mum" works. */
  personName: string;
  /** "my mother", "my husband": for the letter. */
  relation: string;
  personAddress: string;
  yourName: string;
  council: string;
  stage: Stage;
  /** ISO date you first asked. */
  askedOn: string;
  consent: Consent;
  outcomes: Outcome[];
  hows: Partial<Record<Outcome, How[]>>;
  notes: Partial<Record<Outcome, string>>;
  /** At risk now: not eating, falls, alone at night, not safe. */
  urgent: boolean;
  /** They'd find taking part in the assessment itself hard. */
  hard: boolean;
  money: Money;
  carer: CarerState;
  carerImpacts: CarerImpact[];
  /** For "toolittle": what the plan leaves out, in the user's words. */
  gap: string;
};

export const BLANK_CARE: CareInputs = {
  nation: "",
  who: "",
  personName: "",
  relation: "",
  personAddress: "",
  yourName: "",
  council: "",
  stage: "",
  askedOn: "",
  consent: "",
  outcomes: [],
  hows: {},
  notes: {},
  urgent: false,
  hard: false,
  money: "",
  carer: "",
  carerImpacts: [],
  gap: "",
};

/** Chase after this many days with no date for the assessment. */
export const CHASE_DAYS = 28;
/** What the letters ask for a reply within. */
export const REPLY_WORKING_DAYS = 10;
/** England's capital limits, 2026/27 (unchanged). */
export const UPPER_LIMIT = 23250;
export const LOWER_LIMIT = 14250;
/** Equipment and minor adaptations at or under this are free (England). */
export const MINOR_ADAPTATION = 1000;
/** Disabled Facilities Grant maximum, by nation (England £30,000, unchanged since 2008). */
export const DFG_MAX: Record<Exclude<Nation, "">, number | null> = { england: 30000, wales: 36000, scotland: null, ni: 25000 };

export type OutcomeInfo = {
  id: Outcome;
  /** Plain words for the chip. */
  label: string;
  /** What it covers, in a line. */
  covers: string;
  /** The outcome as the regulations put it, for the letter. */
  ground: string;
  placeholder: string;
  /** Often missed: nobody thinks of it as "care". */
  overlooked?: boolean;
};

export const OUTCOMES: OutcomeInfo[] = [
  {
    id: "nutrition",
    label: "Eating and drinking",
    covers: "Getting food in, making a meal, eating enough, drinking enough.",
    ground: "Managing and maintaining nutrition",
    placeholder: "e.g. the fridge is nearly empty between my visits; she lives on toast and tea, and can't stand long enough at the cooker to make a meal",
  },
  {
    id: "hygiene",
    label: "Washing, and clean clothes",
    covers: "A bath or shower, hair, teeth, and doing the laundry.",
    ground: "Maintaining personal hygiene",
    placeholder: "e.g. she hasn't had a bath since September because she can't get out of it; she washes at the sink and it takes most of the morning",
  },
  {
    id: "toilet",
    label: "Using the toilet",
    covers: "Getting there in time, day and night, and managing continence.",
    ground: "Managing toilet needs",
    placeholder: "e.g. she gets up three times a night and has nearly fallen on the way; there have been accidents she's embarrassed about",
  },
  {
    id: "clothed",
    label: "Getting dressed",
    covers: "Dressing and undressing, and wearing what suits the weather.",
    ground: "Being appropriately clothed",
    placeholder: "e.g. she can't do buttons or reach her feet, so she stays in her dressing gown on bad days",
  },
  {
    id: "homesafe",
    label: "Moving around the home safely",
    covers: "Stairs, getting in and out of bed or a chair, reaching the kitchen and bathroom, falls.",
    ground: "Being able to make use of the home safely",
    placeholder: "e.g. two falls since October, one where she was on the floor for three hours; she can't manage the stairs, so she sleeps in the chair",
  },
  {
    id: "habitable",
    label: "Keeping the home clean, warm and safe",
    covers: "Cleaning, rubbish, heating on, bills paid, nothing dangerous left on.",
    ground: "Maintaining a habitable home environment",
    placeholder: "e.g. the heating is off to save money, the bins haven't gone out since I was last there, and the kitchen isn't clean",
    overlooked: true,
  },
  {
    id: "relationships",
    label: "Seeing family and friends",
    covers: "Keeping up with people, and not being cut off or lonely.",
    ground: "Developing and maintaining family or other personal relationships",
    placeholder: "e.g. she used to go to church and see her sister weekly; since she stopped driving she sees no one but me",
    overlooked: true,
  },
  {
    id: "community",
    label: "Getting out: shops, GP, bank, buses",
    covers: "Using local services and facilities, including public transport and things to do.",
    ground: "Making use of necessary facilities or services in the local community, including public transport and recreational facilities or services",
    placeholder: "e.g. she can't walk to the bus stop or carry shopping, and has missed two hospital appointments",
    overlooked: true,
  },
  {
    id: "work",
    label: "Work, study or volunteering",
    covers: "Getting to and doing a job, a course, or voluntary work.",
    ground: "Accessing and engaging in work, training, education or volunteering",
    placeholder: "e.g. he had to give up his volunteering at the food bank because he can't get there or stand for long",
  },
  {
    id: "child",
    label: "Looking after a child",
    covers: "Caring for a child they're responsible for.",
    ground: "Carrying out any caring responsibilities the adult has for a child",
    placeholder: "e.g. she can't get her son to school or make his meals on the days her back is bad",
  },
];

export const HOWS: { id: How; label: string; short: string }[] = [
  { id: "help", label: "Only with help or reminding", short: "needs help" },
  { id: "pain", label: "Alone, but with real pain, distress or worry", short: "pain or distress" },
  { id: "risk", label: "Alone, but it isn't safe", short: "not safe" },
  { id: "time", label: "Alone, but it takes far longer than it should", short: "takes far longer" },
];

export const CARER_IMPACTS: { id: CarerImpact; label: string; letter: string }[] = [
  { id: "health", label: "My own health is getting worse", letter: "my physical or mental health is deteriorating, or at risk of it" },
  { id: "sleep", label: "I'm not sleeping", letter: "I'm not sleeping properly, which is affecting my health" },
  { id: "work", label: "It's affecting my job", letter: "I'm struggling to keep up my work" },
  { id: "others", label: "I look after children or someone else too", letter: "I'm less able to look after my children or others I care for" },
  { id: "home", label: "My own home and meals are slipping", letter: "I'm not managing my own home or meals" },
  { id: "relationships", label: "I hardly see anyone else", letter: "I'm losing touch with family and friends" },
  { id: "time", label: "I have no time for myself", letter: "I have no time for any recreation or rest" },
];

export type CareKind =
  | "ask"
  | "ask-few"
  | "carer-only"
  | "refuses"
  | "waiting"
  | "chase"
  | "refused"
  | "toolittle"
  | "hospital";

export type CareRead = {
  kind: CareKind;
  /** Outcomes ticked with at least one way they're "unable". */
  counted: OutcomeInfo[];
  /** Ticked, but no "how" chosen yet. */
  unclear: OutcomeInfo[];
  /** Days since you asked, when known. */
  waited: number | null;
  /** The day to chase, when you've asked. */
  chaseOn: string;
  /** The reply-by date the letters ask for. */
  replyBy: string;
  /** The ombudsman's usual 12 months, from when you asked. */
  ombudsmanBy: string;
  /** A carer's assessment belongs in the letters. */
  carerAsk: boolean;
};

export function outcomeInfo(o: Outcome): OutcomeInfo {
  return OUTCOMES.find((x) => x.id === o) ?? OUTCOMES[0];
}

function carerInPlay(inp: CareInputs): boolean {
  return inp.who === "other" && (inp.carer === "coping" || inp.carer === "struggling" || inp.carer === "cant");
}

function carerNeedsHelp(inp: CareInputs): boolean {
  return inp.who === "other" && (inp.carer === "struggling" || inp.carer === "cant" || inp.carerImpacts.length > 0);
}

export function careReady(inp: CareInputs): boolean {
  if (!inp.nation || !inp.who || !inp.stage) return false;
  if (inp.stage === "notasked") return inp.outcomes.length > 0 || carerNeedsHelp(inp) || (inp.who === "other" && inp.consent === "refuses");
  return true;
}

export function readCare(inp: CareInputs, today = todayISO()): CareRead | null {
  if (!careReady(inp)) return null;
  const ticked = OUTCOMES.filter((o) => inp.outcomes.includes(o.id));
  const counted = ticked.filter((o) => (inp.hows[o.id] ?? []).length > 0);
  const unclear = ticked.filter((o) => !counted.includes(o));
  const asked = isISODate(inp.askedOn) ? inp.askedOn : "";
  const waited = asked ? daysBetween(asked, today) : null;
  const chaseOn = asked ? addDaysISO(asked, CHASE_DAYS) : "";
  const replyBy = addWorkingDaysISO(today, REPLY_WORKING_DAYS);
  const ombudsmanBy = asked && inp.stage !== "notasked" && inp.stage !== "hospital" ? addMonthsISO(asked, 12) : "";
  const carerAsk = carerNeedsHelp(inp);

  let kind: CareKind;
  if (inp.stage === "hospital") kind = "hospital";
  else if (inp.stage === "refused") kind = "refused";
  else if (inp.stage === "toolittle") kind = "toolittle";
  else if (inp.stage === "waiting") kind = waited !== null && waited >= CHASE_DAYS ? "chase" : waited === null ? "chase" : "waiting";
  else if (inp.who === "other" && inp.consent === "refuses") kind = "refuses";
  else if (!ticked.length) kind = "carer-only";
  else kind = counted.length >= 2 ? "ask" : "ask-few";

  return { kind, counted, unclear, waited, chaseOn, replyBy, ombudsmanBy, carerAsk };
}

// ---- words ----

function capital(s: string): string {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

function self(inp: CareInputs): boolean {
  return inp.who === "self";
}

/** The person, as a subject: "I" or "Joan". */
function S(inp: CareInputs): string {
  return self(inp) ? "I" : inp.personName.trim() || "[their name]";
}
/** The person, as an object: "me" or "Joan". */
function O(inp: CareInputs): string {
  return self(inp) ? "me" : inp.personName.trim() || "[their name]";
}
/** Possessive: "my" or "Joan's". */
function P(inp: CareInputs): string {
  if (self(inp)) return "my";
  const n = inp.personName.trim();
  if (!n) return "[their name]'s";
  return /s$/i.test(n) ? `${n}'` : `${n}'s`;
}
/** For the read, addressed to the user: "you" or "Joan". */
function them(inp: CareInputs): string {
  return self(inp) ? "you" : inp.personName.trim() || "they";
}
function theirs(inp: CareInputs): string {
  if (self(inp)) return "your";
  const n = inp.personName.trim();
  if (!n) return "their";
  return /s$/i.test(n) ? `${n}'` : `${n}'s`;
}

function body(inp: CareInputs): string {
  if (inp.council.trim()) return inp.council.trim();
  return inp.nation === "ni" ? "the Trust" : "the council";
}

function service(inp: CareInputs): string {
  return inp.nation === "ni" ? "social services at the Health and Social Care Trust" : "adult social care";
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

/** The law for a needs assessment, by nation. */
function assessLaw(n: Nation): string {
  switch (n) {
    case "wales":
      return "section 19 of the Social Services and Well-being (Wales) Act 2014";
    case "scotland":
      return "section 12A of the Social Work (Scotland) Act 1968";
    case "ni":
      return "the Trust's duty to assess need for community care";
    default:
      return "section 9 of the Care Act 2014";
  }
}

/** The law for a carer's assessment, by nation. */
function carerLaw(n: Nation): string {
  switch (n) {
    case "wales":
      return "a carer's needs assessment under section 24 of the Social Services and Well-being (Wales) Act 2014";
    case "scotland":
      return "an adult carer support plan under the Carers (Scotland) Act 2016";
    case "ni":
      return "a carer's assessment under the Carers and Direct Payments Act (Northern Ireland) 2002";
    default:
      return "a carer's assessment under section 10 of the Care Act 2014";
  }
}

function criteria(n: Nation): string {
  switch (n) {
    case "wales":
      return "the Care and Support (Eligibility) (Wales) Regulations 2015";
    case "scotland":
      return "the council's eligibility criteria";
    case "ni":
      return "the Trust's eligibility criteria";
    default:
      return "the Care and Support (Eligibility Criteria) Regulations 2015";
  }
}

function howSentence(inp: CareInputs, h: How): string {
  switch (h) {
    case "help":
      return `${S(inp)} can't do this without help, including prompting or supervision.`;
    case "pain":
      return `${S(inp)} can only do it alone with significant pain, distress or anxiety.`;
    case "risk":
      return `Doing it alone puts ${P(inp)} health or safety at risk.`;
    case "time":
      return `It takes ${O(inp)} significantly longer than would normally be expected.`;
  }
}

function dayWords(n: number): string {
  if (n === 1) return "1 day";
  if (n < 14) return `${n} days`;
  const w = Math.floor(n / 7);
  return `${w} weeks`;
}

// ---- the read ----

export function careHeadline(inp: CareInputs, read: CareRead): string {
  const t = them(inp);
  switch (read.kind) {
    case "ask":
      return `Ask for an assessment now. On what you've described, ${t === "you" ? "you look" : `${t} looks`} likely to meet the national test.`;
    case "ask-few":
      return "Ask for an assessment anyway. Then look again at the list before anyone visits.";
    case "carer-only":
      return "Ask for a carer's assessment for yourself. It's your own right.";
    case "refuses":
      return `${capital(t)} can say no. You can still get help for yourself.`;
    case "waiting":
      return read.chaseOn ? `You've asked. If there's no date by ${actDate(read.chaseOn)}, chase it in writing.` : "You've asked. If there's no date within four weeks, chase it in writing.";
    case "chase":
      return read.waited !== null ? `It's been ${dayWords(read.waited)}. Ask for a date in writing, and complain if none comes.` : "Ask for a date in writing, and complain if none comes.";
    case "refused":
      return "Ask for the decision and reasons in writing, then challenge it need by need.";
    case "toolittle":
      return `${capital(body(inp))} has to meet every eligible need. Ask for a review, and name the one the plan leaves out.`;
    case "hospital":
      return "Don't let the discharge go ahead without a plan that works at home.";
  }
}

function moneyText(inp: CareInputs): string {
  const t = them(inp);
  switch (inp.nation) {
    case "scotland":
      return `Money: in Scotland personal care (washing, dressing, toileting, help with eating) is free at any age for anyone assessed as needing it. Other help, such as housework, shopping or a day centre, can be charged under the council's own scheme.`;
    case "ni":
      return `Money: Trusts set their own charges for care at home. Personal care at home is usually free; home help with housework is free at 75 and over or on certain benefits, and may be charged otherwise. Ask the Trust for its charging policy in writing.`;
    case "wales":
      return `Money: in Wales the charge for care at home is capped at £100 a week (the cap set in 2020; check whether it has changed for 2026/27), and the home isn't counted.`;
    default: {
      const lead = "Money is a separate, later question, and it doesn't stop the assessment. For care at home, the home isn't counted.";
      switch (inp.money) {
        case "under":
          return `${lead} With savings under £${LOWER_LIMIT.toLocaleString("en-GB")}, savings aren't counted at all; any charge comes from income, and ${t === "you" ? "you keep" : `${t} keeps`} at least the minimum income guarantee plus an allowance for disability-related expenses.`;
        case "between":
          return `${lead} Between £${LOWER_LIMIT.toLocaleString("en-GB")} and £${UPPER_LIMIT.toLocaleString("en-GB")} the council counts £1 a week of "tariff income" for every £250 over £${LOWER_LIMIT.toLocaleString("en-GB")}, and still has to leave at least the minimum income guarantee plus disability-related expenses.`;
        case "over":
          return `${lead} With over £${UPPER_LIMIT.toLocaleString("en-GB")} in savings ${t === "you" ? "you'd" : `${t} would`} pay the full cost for now. But the council must still assess, and if asked it must arrange the care at home (section 18(3)), often at a lower rate than paying privately, though it can charge a fee for arranging it. Tell the council when savings get close to the limit.`;
        default:
          return `${lead} Savings under £${LOWER_LIMIT.toLocaleString("en-GB")} aren't counted; above £${UPPER_LIMIT.toLocaleString("en-GB")} the person pays the full cost, but the council must still assess and, if asked, arrange it.`;
      }
    }
  }
}

export function careBody(inp: CareInputs, read: CareRead): string {
  const t = them(inp);
  const c = body(inp);
  const eng = inp.nation === "england";
  const carerBlind =
    carerInPlay(inp)
      ? ` Your help doesn't count against ${t}: ${eng ? "the statutory guidance says" : "the rules say"} needs are assessed whether or not a carer is meeting them, and what you're willing and able to keep doing only comes in when the plan is drawn up. You can say what you won't or can't keep doing.`
      : "";
  const urgent = inp.urgent
    ? ` Because ${t === "you" ? "you're" : `${t} is`} at risk now, say so at the top and ring as well as writing: ${eng ? "the council can meet urgent needs before any assessment (section 19(3)), and" : "councils can act before an assessment when needs are urgent, and"} abuse, neglect or self-neglect is a safeguarding concern it must look into.`
    : "";
  switch (read.kind) {
    case "ask": {
      const test = eng
        ? `The national test has three parts: the needs come from a physical or mental impairment or illness (frailty counts); because of them ${t === "you" ? "you" : t} can't achieve two or more of ten outcomes in the regulations; and that has a significant effect on wellbeing. You've described ${read.counted.length}. "Can't" is wider than it sounds: managing only with help or reminding, or alone but with pain or distress, unsafely, or far more slowly, all count.`
        : `You've described ${read.counted.length} areas of daily life where ${t === "you" ? "you" : t} can't manage without help, or only with pain, risk or far too long. That's the kind of need ${c} looks at.`;
      return `${test}${carerBlind} Asking costs nothing, and the duty to assess doesn't depend on how much money ${t === "you" ? "you have" : `${t} has`}.${urgent}`;
    }
    case "ask-few": {
      const over = OUTCOMES.filter((o) => o.overlooked && !inp.outcomes.includes(o.id))
        .map((o) => o.label.toLowerCase())
        .join("; ");
      const few = eng
        ? `The assessment itself only needs it to appear that ${t === "you" ? "you" : t} may have care needs, so ask. But to be eligible for ongoing care in England, ${t === "you" ? "you" : t} must be unable to achieve at least two of the ten outcomes.`
        : `The assessment itself only needs it to appear that ${t === "you" ? "you" : t} may have care needs, so ask.`;
      const unclear = read.unclear.length ? ` For ${read.unclear.map((o) => o.label.toLowerCase()).join(" and ")}, say how it's hard: help, pain, risk or time.` : "";
      return `${few}${unclear}${over ? ` The areas people leave out because they don't feel like "care": ${over}.` : ""} Whatever the outcome, some help is free: advice, equipment and minor adaptations, and short-term reablement.${carerBlind}${urgent}`;
    }
    case "carer-only":
      return `A carer's assessment looks at your needs, not theirs: your health, your sleep, your job, your other responsibilities, your time. It's separate from any assessment of the person you look after, and you don't need their agreement for it. If you're eligible, the support can be a break, help at home for them, or a direct payment to you. It's also the place to say what you're no longer willing or able to do.${urgent}`;
    case "refuses": {
      const cap = ` An adult who has capacity to decide can refuse an assessment, and ${c} has to respect that${eng ? " (section 11)" : ""}, unless ${t} lacks capacity to decide and it's in their best interests, or is at risk of abuse or neglect. If ${t}'s memory or understanding is in doubt, say so.`;
      return `Most refusals are about fear: of strangers, of a care home, of the bill. Talk about what ${t} wants, usually staying at home, and put the assessment as the way to keep that.${cap} Meanwhile your own carer's assessment doesn't need ${theirs(inp)} agreement.${urgent}`;
    }
    case "waiting":
      return `There's no legal deadline for an assessment, but ${c} must act without unnecessary delay and tell you when it will happen. The ombudsman has found fault where people were left on a waiting list with no date. Use the time: keep a diary of what happens on bad days, so the assessment sees the real picture.${urgent}`;
    case "chase":
      return `There's no legal deadline, but there has to be no unnecessary delay, and ${c} should tell you when the assessment will be and keep you informed. The ombudsman has found fault, and recommended payments, where councils left people on a list with no date. The letter asks for a date within ${REPLY_WORKING_DAYS} working days and, failing that, becomes a formal complaint.${urgent}`;
    case "refused":
      return `There's no tribunal for adult social care, so the challenge is in writing. First get the written record of the assessment and of the eligibility decision, with reasons: ${c} must give both${eng ? " (sections 12 and 13)" : ""}. Then go through it need by need: is each area of daily life there, and does it use the legal meaning of "can't" (help, pain, risk, time), or only ask whether ${t === "you" ? "you" : t} can do it at all?${carerBlind} Ask for a reassessment; if ${c} won't, complain, and then go to ${ombudsman(inp.nation)}.`;
    case "toolittle":
      return `Once a need is eligible, ${c} must meet it${eng ? " (section 18)" : ""}, though it can choose how, including the cheapest way that actually meets it. "We don't have the hours" isn't a reason to leave a need unmet. Ask for a review of the care and support plan${eng ? " (section 27)" : ""}, say exactly which need isn't met and what happens as a result, and keep a diary. If the problem is that you've been expected to fill the gap, say what you're not willing or able to do.`;
    case "hospital": {
      const free = eng ? " Reablement and intermediate care are free for up to six weeks in England, and equipment should be in place before the discharge date." : "";
      return `Hospitals are under pressure to discharge quickly, and "discharge to assess" means the full assessment often happens after ${t === "you" ? "you're" : `${t} is`} home. That's fine if the support is there from day one. Tell the ward's discharge team, in writing, what ${t === "you" ? "you" : t} can't do alone${self(inp) ? "" : ", what you can and can't provide"}, and ask to be involved in the plan.${free} If needs are complex, ask for NHS Continuing Healthcare to be considered before discharge: if it's a health need, the NHS pays in full.${carerBlind}`;
    }
  }
}

/** What to do before the assessor comes, in order. */
export function beforeTheVisit(inp: CareInputs, read: CareRead): string[] {
  const t = them(inp);
  if (read.kind === "carer-only" || read.kind === "refuses") {
    return [
      "Keep a log for a week of what you do and when: the visits, the shopping, the washing, the calls at night, the time it takes, including travel.",
      "Write down what it's doing to you: your sleep, your health, your job, the people you're letting down, the last time you had a day off.",
      "Decide beforehand what you're not willing or able to keep doing, and say it plainly. The assessment has to take it into account.",
      "Think about what would help: a regular break, someone to sit in, help with nights, a direct payment to buy support yourself.",
      "Ask for a written copy of the assessment and the support plan.",
    ];
  }
  const out = [
    "Keep a diary for a week: what happened, what time, how long it took, what didn't get done, and what help was needed. Include the nights.",
    `Describe a bad day, start to finish, and say how often bad days come. The assessment is one visit; ${t === "you" ? "you'll" : `${t} will`} probably be having a good hour.`,
  ];
  if (carerInPlay(inp)) out.push("Say what happens without you: if you stopped tomorrow, what wouldn't get done? That's the need.");
  if (!self(inp))
    out.push(`Talk to ${t} first, gently: it's fine to say what's hard. People who've adapted to a slow decline often say \u201cI manage\u201d and mean \u201cI've found a way round it\u201d. Ask to be there.`);
  else out.push("Resist the urge to say you manage. Say what it costs you to manage: the time, the pain, the risk.");
  out.push("Name the risks plainly: falls (and how long on the floor), the nights, the cooker, missed medication, the front door, scams.");
  if (inp.outcomes.includes("homesafe") || inp.outcomes.includes("hygiene") || inp.outcomes.includes("toilet"))
    out.push(`Ask for an occupational therapist's assessment for equipment and adaptations: rails, a bath seat, a raised toilet seat.${inp.nation === "england" ? ` Items and minor adaptations costing £${MINOR_ADAPTATION.toLocaleString("en-GB")} or less are free.` : ""}`);
  out.push("Afterwards, ask for a written copy of the assessment and the decision, and check it says what you said. If it doesn't, write back straight away.");
  return out;
}

// ---- letters ----

const FAMILY_WORDS = /^(mum|mom|mam|mummy|mother|dad|daddy|father|nan|nana|nanna|gran|granny|grandma|grandad|grandpa|grandmother|grandfather)$/i;

/** The name for the letter's "About" line: a family word like "Mum" isn't a name an office can file. */
function aboutName(inp: CareInputs): string {
  if (self(inp)) return inp.yourName.trim() || "[your name]";
  const n = inp.personName.trim();
  if (!n) return "[their full name]";
  return FAMILY_WORDS.test(n) ? "[their full name]" : n;
}

function head(inp: CareInputs, subject: string): string[] {
  const L: string[] = [];
  L.push(`To: ${capital(body(inp))}, ${service(inp)}`);
  L.push(`About: ${aboutName(inp)}, ${inp.personAddress.trim() || "[address]"}, date of birth [date of birth]`);
  L.push(`Subject: ${subject}`);
  L.push("");
  return L;
}

function sign(inp: CareInputs): string[] {
  return ["", inp.yourName.trim() || "[your name]", "[phone] · [email]"];
}

function intro(inp: CareInputs): string {
  if (self(inp)) return "I'm writing to ask for help at home.";
  const rel = inp.relation.trim();
  const name = inp.personName.trim() || "[their name]";
  return `I'm writing about ${rel ? `${rel}, ${name}` : name}${inp.consent === "yes" ? ", with their agreement" : ""}.`;
}

function needsList(inp: CareInputs, read: CareRead, L: string[]): void {
  const list = read.counted.length ? read.counted : read.unclear;
  list.forEach((o, i) => {
    L.push(`${i + 1}. ${o.ground}`);
    const note = (inp.notes[o.id] ?? "").trim();
    L.push(note ? capital(note.replace(/\.?$/, ".")) : `[What happens, on a bad day: ${o.covers.toLowerCase()}]`);
    const hs = inp.hows[o.id] ?? [];
    hs.forEach((h) => L.push(howSentence(inp, h)));
    L.push("");
  });
}

function carerBlindPara(inp: CareInputs): string {
  const state =
    inp.carer === "cant"
      ? " I'm no longer able to provide this care."
      : inp.carer === "struggling"
        ? " I can't keep up the current level, and I'm not willing to be relied on for more."
        : "";
  return `I help with some of this now. Please assess ${P(inp)} needs as if I weren't there: whether a carer is meeting a need doesn't change whether it's eligible, and what I'm willing and able to keep doing belongs in the care and support plan.${state}`;
}

function carerPara(inp: CareInputs, also = true): string[] {
  const L: string[] = [];
  L.push(`I'd ${also ? "also " : ""}like ${carerLaw(inp.nation)} for myself, as ${P(inp)} carer.`);
  const im = CARER_IMPACTS.filter((c) => inp.carerImpacts.includes(c.id));
  if (im.length) L.push(`Caring is having an effect on me: ${im.map((c) => c.letter).join("; ")}.`);
  return L;
}

/** The request for an assessment. */
export function requestLetter(inp: CareInputs, read: CareRead): string {
  const eng = inp.nation === "england";
  const L = head(inp, read.kind === "carer-only" || read.kind === "refuses" ? "Request for a carer's assessment" : "Request for a needs assessment");
  if (inp.urgent) {
    L.push(`URGENT: ${S(inp)} ${self(inp) ? "am" : "is"} at risk now. [Say why in one line: e.g. two falls this month, alone at night, not eating.]`);
    L.push("");
  }
  if (read.kind === "carer-only" || read.kind === "refuses") {
    L.push(`I look after ${inp.relation.trim() ? `${inp.relation.trim()}, ` : ""}${inp.personName.trim() || "[their name]"}.`);
    L.push("");
    carerPara(inp, false).forEach((l) => L.push(l));
    if (read.kind === "refuses") {
      L.push("");
      L.push(`${inp.personName.trim() || "[Their name]"} has so far said no to an assessment of their own needs. I understand a carer's assessment doesn't depend on that.`);
    }
    L.push("");
    L.push(`Please tell me by ${letterDate(read.replyBy)} when the assessment will take place and who will contact me.`);
    sign(inp).forEach((l) => L.push(l));
    return L.join("\n");
  }
  L.push(`${intro(inp)} Please carry out a needs assessment under ${assessLaw(inp.nation)}.`);
  L.push("");
  L.push(`These are the things ${S(inp)} can't manage:`);
  L.push("");
  needsList(inp, read, L);
  if (eng && read.counted.length >= 2) {
    L.push(`I believe ${P(inp)} needs meet ${criteria(inp.nation)}: they arise from a physical or mental impairment or illness; because of them ${S(inp)} can't achieve two or more of the specified outcomes; and as a result there is a significant impact on ${P(inp)} wellbeing.`);
    L.push("");
  }
  if (carerInPlay(inp)) {
    L.push(carerBlindPara(inp));
    L.push("");
  }
  if (read.carerAsk) {
    carerPara(inp).forEach((l) => L.push(l));
    L.push("");
  }
  if (inp.hard) {
    L.push(
      self(inp)
        ? `I'd find the assessment itself hard to take part in. If there's no one appropriate to support me, please arrange an independent advocate${eng ? " (section 67)" : ""}.`
        : `${S(inp)} would have substantial difficulty taking part in the assessment. I'd like to be there to support ${O(inp)}; if you decide I'm not the right person, please arrange an independent advocate${eng ? " (section 67)" : ""}.`,
    );
    L.push("");
  }
  if (inp.outcomes.includes("homesafe") || inp.outcomes.includes("hygiene") || inp.outcomes.includes("toilet")) {
    L.push("Please include an occupational therapy assessment for equipment and adaptations.");
    L.push("");
  }
  L.push(`Please tell me by ${letterDate(read.replyBy)} when the assessment will take place and who will do it, and ${self(inp) ? "arrange it at home" : `arrange it at ${P(inp)} home, at a time I can be there`}. Please send a written copy of the assessment and of the eligibility decision.`);
  sign(inp).forEach((l) => L.push(l));
  return L.join("\n");
}

/** The chaser, which becomes a complaint. */
export function chaseLetter(inp: CareInputs, read: CareRead): string {
  const L = head(inp, "Needs assessment: no date yet");
  L.push(`I asked for a needs assessment${isISODate(inp.askedOn) ? ` on ${letterDate(inp.askedOn)}` : " on [date]"}${read.waited !== null ? `, ${dayWords(read.waited)} ago` : ""}. I haven't been given a date.`);
  L.push("");
  if (inp.urgent) {
    L.push(`Things are getting worse: [what's changed, e.g. another fall on 12 December]. ${inp.nation === "england" ? "Please consider meeting the most urgent needs now, under section 19(3), while the assessment is arranged." : "Please consider meeting the most urgent needs now, while the assessment is arranged."}`);
    L.push("");
  }
  L.push(`Please tell me by ${letterDate(read.replyBy)} the date of the assessment and who will carry it out. If you can't give a date, please treat this letter as a formal complaint about the delay, and tell me what interim support will be in place.`);
  L.push("");
  L.push(`If the complaint isn't resolved, I'll take it to ${ombudsman(inp.nation)}.`);
  sign(inp).forEach((l) => L.push(l));
  return L.join("\n");
}

/** The challenge to a "not eligible" or information-only outcome. */
export function challengeLetter(inp: CareInputs, read: CareRead): string {
  const eng = inp.nation === "england";
  const L = head(inp, "Challenge to the outcome of the needs assessment");
  L.push(`${intro(inp)} ${capital(body(inp))} assessed ${O(inp)}${isISODate(inp.askedOn) ? ` after my request of ${letterDate(inp.askedOn)}` : ""} and decided ${S(inp)} ${self(inp) ? "am" : "is"} not eligible for support [or: offered only information and advice].`);
  L.push("");
  L.push(`Please send me, by ${letterDate(read.replyBy)}, the written record of the assessment and of the eligibility decision with the reasons for it${eng ? ", as sections 12 and 13 of the Care Act 2014 require" : ""}.`);
  L.push("");
  if (read.counted.length || read.unclear.length) {
    L.push("I don't think the assessment reflects these needs:");
    L.push("");
    needsList(inp, read, L);
    if (eng) {
      L.push(`Under ${criteria(inp.nation)}, being "unable" to achieve an outcome includes being able to do it only with assistance, or alone but with significant pain, distress or anxiety, or in a way that endangers health or safety, or taking significantly longer than would normally be expected. Please say how each of these was considered.`);
      L.push("");
    }
  }
  if (carerInPlay(inp)) {
    L.push(carerBlindPara(inp));
    L.push("");
  }
  L.push("Please reassess. If you won't, please treat this as a formal complaint.");
  L.push("");
  L.push(`If it isn't resolved, I'll take it to ${ombudsman(inp.nation)}.`);
  sign(inp).forEach((l) => L.push(l));
  return L.join("\n");
}

/** The request for a review when the plan leaves a need unmet. */
export function reviewLetter(inp: CareInputs, read: CareRead): string {
  const eng = inp.nation === "england";
  const L = head(inp, "Request for a review of the care and support plan");
  L.push(`${intro(inp)} ${capital(P(inp))} care and support plan doesn't meet all of ${self(inp) ? "my" : "their"} eligible needs.`);
  L.push("");
  L.push(`What's not met: ${inp.gap.trim() ? capital(inp.gap.trim().replace(/\.?$/, ".")) : "[which need, and what happens as a result: e.g. the plan has no help at night, and she is getting up three times and has fallen twice]"}`);
  L.push("");
  if (read.counted.length) {
    L.push("For reference, the needs as they are now:");
    L.push("");
    needsList(inp, read, L);
  }
  if (carerInPlay(inp)) {
    L.push(carerBlindPara(inp));
    L.push("");
  }
  L.push(`Please review the plan${eng ? " under section 27 of the Care Act 2014" : ""} and tell me by ${letterDate(read.replyBy)} when the review will happen. Once a need is eligible, ${body(inp)} must meet it; a lack of resources isn't a reason to leave it unmet.`);
  L.push("");
  L.push(`If it isn't resolved, please treat this as a formal complaint; after that I'll go to ${ombudsman(inp.nation)}.`);
  sign(inp).forEach((l) => L.push(l));
  return L.join("\n");
}

/** To the ward's discharge team. */
export function dischargeLetter(inp: CareInputs, read: CareRead): string {
  const eng = inp.nation === "england";
  const L: string[] = [];
  L.push("To: The ward manager and discharge team, [ward], [hospital]");
  L.push(`Copy: ${capital(body(inp))}, ${service(inp)}`);
  L.push(`About: ${aboutName(inp)}, date of birth [date of birth], hospital number [if known]`);
  L.push("");
  L.push(self(inp) ? "I'm writing about my discharge home." : `${intro(inp)} I understand discharge is being planned.`);
  L.push("");
  if (read.counted.length || read.unclear.length) {
    L.push(`Before ${self(inp) ? "I came" : `${S(inp)} came`} into hospital, these were already hard:`);
    L.push("");
    needsList(inp, read, L);
  }
  L.push("Before a discharge date is set, please:");
  L.push(`- make sure there is support at home from the first day, and tell me what it is${eng ? " (reablement or intermediate care is free for up to six weeks)" : ""};`);
  L.push("- have any equipment needed delivered and fitted before the day;");
  L.push(`- involve ${self(inp) ? "me" : `${O(inp)} and me`} in the discharge plan, and tell me the date in advance;`);
  L.push("- consider NHS Continuing Healthcare if the needs are complex, and tell me the outcome of the Checklist;");
  L.push(`- not arrange a move to a care home, even a "temporary" one, without discussing it with ${self(inp) ? "me" : `${O(inp)} and me`}.`);
  L.push("");
  if (carerInPlay(inp)) {
    L.push(`What I can do: [e.g. visit daily after work]. What I can't: ${inp.carer === "cant" ? "provide care at the level needed" : "[e.g. help at night, or lifting]"}.`);
    L.push("");
  }
  L.push(`Please ask ${service(inp)} to carry out a needs assessment under ${assessLaw(inp.nation)} once ${self(inp) ? "I'm" : `${S(inp)} is`} home, if not before.`);
  sign(inp).forEach((l) => L.push(l));
  return L.join("\n");
}

export type Msg = { id: string; title: string; note: string; text: string };

export function messagesFor(inp: CareInputs, read: CareRead): Msg[] {
  const out: Msg[] = [];
  const where = `Email it to ${body(inp)}'s ${service(inp)} team (the "contact us" page for adult social care usually has an address or an online form), or post it. Keep a copy, and note the date you sent it. Fill in the square brackets.`;
  switch (read.kind) {
    case "ask":
    case "ask-few":
      out.push({ id: "ask", title: "Your request for an assessment", note: `${where} Many councils ask you to phone first; if so, ring, then send this as the written record of what you asked.`, text: requestLetter(inp, read) });
      break;
    case "carer-only":
    case "refuses":
      out.push({ id: "carer", title: "Your request for a carer's assessment", note: where, text: requestLetter(inp, read) });
      break;
    case "chase":
    case "waiting":
      out.push({ id: "chase", title: read.kind === "waiting" ? `The chaser, for ${read.chaseOn ? letterDate(read.chaseOn) : "four weeks after you asked"}` : "The chaser, which becomes a complaint", note: where, text: chaseLetter(inp, read) });
      break;
    case "refused":
      out.push({ id: "challenge", title: "The challenge", note: where, text: challengeLetter(inp, read) });
      break;
    case "toolittle":
      out.push({ id: "review", title: "The request for a review", note: where, text: reviewLetter(inp, read) });
      break;
    case "hospital":
      out.push({ id: "discharge", title: "To the discharge team", note: "Hand it to the ward manager or email the hospital's discharge team, and send a copy to adult social care. Ask for it to go in the notes.", text: dischargeLetter(inp, read) });
      break;
  }
  return out;
}

/** What's free, or outside the means test, whatever the money. */
export function freeThings(inp: CareInputs): string[] {
  const t = them(inp);
  const out: string[] = ["The assessment, and information and advice."];
  if (inp.nation === "england") {
    out.push(`Equipment and minor adaptations costing £${MINOR_ADAPTATION.toLocaleString("en-GB")} or less (grab rails, a bath seat, a key safe), and reablement or intermediate care for up to six weeks.`);
  } else if (inp.nation === "scotland") {
    out.push("Personal care at home, for anyone assessed as needing it, at any age.");
  } else {
    out.push("Short-term reablement after an illness or a hospital stay, and small items of equipment, are usually free; ask.");
  }
  const dfg = inp.nation ? DFG_MAX[inp.nation as Exclude<Nation, "">] : null;
  out.push(
    inp.nation === "scotland"
      ? "Bigger adaptations (a level-access shower, a stairlift): the council's scheme of assistance, a grant for some disabled adaptations."
      : `Bigger adaptations (a level-access shower, a stairlift, a ramp): a Disabled Facilities Grant from the housing side of the council${dfg ? `, up to £${dfg.toLocaleString("en-GB")}` : ""}, means-tested for adults.`,
  );
  out.push(`Attendance Allowance, if ${t === "you" ? "you're" : `${t} is`} over State Pension age and ${t === "you" ? "need" : "needs"} help with personal care: not means-tested, and a key to other help such as Pension Credit's extra amount.`);
  return out;
}

export function careRule(): string {
  return "My line for care at home: describe the worst day, as if no one were helping, in the words of the test, and get the decision in writing.";
}

export function careSummary(inp: CareInputs, read: CareRead): string {
  const lines: string[] = [];
  lines.push(careHeadline(inp, read));
  lines.push("");
  lines.push(careBody(inp, read));
  lines.push("");
  lines.push(moneyText(inp));
  if (read.kind !== "hospital" && read.kind !== "toolittle") {
    lines.push("");
    lines.push("Before the assessment:");
    beforeTheVisit(inp, read).forEach((l) => lines.push(`- ${l}`));
  }
  messagesFor(inp, read).forEach((m) => {
    lines.push("");
    lines.push(`${m.title}:`);
    lines.push(m.text);
  });
  lines.push("");
  lines.push("Free, or outside the means test:");
  freeThings(inp).forEach((l) => lines.push(`- ${l}`));
  lines.push("");
  lines.push(careRule());
  return lines.join("\n");
}

export { moneyText };

// ---- parsing ----

const NATIONS: Nation[] = ["england", "wales", "scotland", "ni"];
const WHOS: Who[] = ["self", "other"];
const STAGES: Stage[] = ["notasked", "waiting", "refused", "toolittle", "hospital"];
const CONSENTS: Consent[] = ["yes", "unsure", "refuses"];
const MONIES: Money[] = ["under", "between", "over", "unknown"];
const CARERS: CarerState[] = ["none", "coping", "struggling", "cant"];
const OUTCOME_IDS = OUTCOMES.map((o) => o.id);
const HOW_IDS = HOWS.map((h) => h.id);
const IMPACT_IDS = CARER_IMPACTS.map((c) => c.id);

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

export function parseCareInputs(raw: unknown): CareInputs {
  if (!raw || typeof raw !== "object") return BLANK_CARE;
  const v = raw as Record<string, unknown>;
  const hows: Partial<Record<Outcome, How[]>> = {};
  if (v.hows && typeof v.hows === "object") {
    for (const [k, val] of Object.entries(v.hows as Record<string, unknown>)) {
      if (OUTCOME_IDS.includes(k as Outcome)) hows[k as Outcome] = listOf(val, HOW_IDS);
    }
  }
  const notes: Partial<Record<Outcome, string>> = {};
  if (v.notes && typeof v.notes === "object") {
    for (const [k, val] of Object.entries(v.notes as Record<string, unknown>)) {
      if (OUTCOME_IDS.includes(k as Outcome)) notes[k as Outcome] = str(val, 600);
    }
  }
  return {
    nation: oneOf(v.nation, NATIONS),
    who: oneOf(v.who, WHOS),
    personName: str(v.personName, 60),
    relation: str(v.relation, 60),
    personAddress: str(v.personAddress, 160),
    yourName: str(v.yourName, 80),
    council: str(v.council, 80),
    stage: oneOf(v.stage, STAGES),
    askedOn: date(v.askedOn),
    consent: oneOf(v.consent, CONSENTS),
    outcomes: listOf(v.outcomes, OUTCOME_IDS),
    hows,
    notes,
    urgent: v.urgent === true,
    hard: v.hard === true,
    money: oneOf(v.money, MONIES),
    carer: oneOf(v.carer, CARERS),
    carerImpacts: listOf(v.carerImpacts, IMPACT_IDS),
    gap: str(v.gap, 600),
  };
}

/**
 * The worked example: Joan, 84, after Christmas. Her daughter Sarah noticed
 * the empty fridge, the bath Joan can't get out of, the falls. Joan says
 * she's fine. Sarah already does the shopping and the washing three times a
 * week, around a full-time job, and isn't sleeping.
 */
export function careExample(): CareInputs {
  return {
    ...BLANK_CARE,
    nation: "england",
    who: "other",
    personName: "Joan",
    relation: "my mother",
    personAddress: "4 Mill Lane",
    yourName: "Sarah Price",
    council: "the county council",
    stage: "notasked",
    consent: "unsure",
    outcomes: ["nutrition", "hygiene", "homesafe", "habitable", "relationships"],
    hows: {
      nutrition: ["help"],
      hygiene: ["risk", "time"],
      homesafe: ["risk"],
      habitable: ["help"],
      relationships: ["help"],
    },
    notes: {
      nutrition: "between my visits the fridge is nearly empty; she lives on toast and tea and can't stand at the cooker long enough to make a meal",
      hygiene: "she hasn't had a bath since September because she can't get out of it; a strip wash at the sink takes most of the morning",
      homesafe: "two falls since October; after the second she was on the kitchen floor for three hours before a neighbour heard her",
      habitable: "I do her washing and cleaning; without me the bins and laundry would pile up",
      relationships: "since she stopped driving she sees nobody but me and the postman",
    },
    money: "between",
    carer: "struggling",
    carerImpacts: ["sleep", "work"],
  };
}
