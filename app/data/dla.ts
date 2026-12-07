/**
 * The read behind "DLA for a Child: Could They Get It, and What Do You
 * Write?" (/dla).
 *
 * Disability Living Allowance for children is paid to a parent for a child
 * under 16 who needs substantially more care, attention or supervision than a
 * child of the same age without a disability, or has walking or outdoor
 * difficulties beyond what's usual for their age. It isn't means-tested, it
 * needs no diagnosis, and it opens a long list of other help: Carer's
 * Allowance or the Universal Credit carer element for the parent, the UC
 * disabled child addition, the benefit cap exemption, a Blue Badge, the
 * Motability scheme, early-years money.
 *
 * Two things make it the neglected one. First, people wait: for a diagnosis,
 * for the school to agree, for things to get bad enough. It's paid from the
 * date of the call for the form and never before, so every month waited is a
 * month lost. Second, and more important, the test is a comparison, and the
 * form doesn't make that obvious. The decision maker wants the *difference*
 * between this child and a typical child of the same age. Parents describe
 * their child against their own yardstick ("that's just how Rowan is", "no
 * worse than the other kids at the autism group"), which has quietly moved:
 * response shift, plus the wrong reference class. So this tool asks the age
 * first, and every draft answer starts by saying what most children of that
 * age do, then what this child needs on top.
 *
 * The figures and rules (gov.uk, Contact and the DWP's form notes were blocked
 * from the sandbox; these are from search summaries where several agreed, see
 * docs/2026-12-07-session-notes.md):
 *
 *   - 2026/27 rates: care £30.30 lowest, £76.70 middle, £114.60 highest;
 *     mobility £30.30 lower, £80.00 higher (DWP benefit and pension rates
 *     2026/27, Turn2us, Carers UK all agree; the gov.uk page was still on
 *     2025/26 figures).
 *   - About 910,000 children under 16 got DLA in March 2026 (DWP compendium,
 *     September 2026), up about 15% in a year.
 *   - Under 16; care can be paid from 3 months old; higher mobility from 3,
 *     lower mobility from 5. Needs must have lasted 3 months and be expected
 *     to last at least 6 more, unless under the special rules.
 *   - The helpline is 0800 121 4600 (England and Wales). Calling for the form
 *     fixes the claim date as the day of the call, if the form is back within
 *     6 weeks; a downloaded form dates from when it arrives. Northern Ireland:
 *     0800 587 0912. Scotland: Child Disability Payment from Social Security
 *     Scotland, same components and rates.
 *   - UC disabled child addition 2026/27: £164.79 a month lower, £514.71
 *     higher (highest care rate, or registered blind) (Working Families, DWP
 *     table). The two-child limit ended in April 2026.
 *   - Disability Access Fund: £975 a year for a 3- or 4-year-old on DLA taking
 *     funded early education in England (several council pages, April 2026).
 *   - Carer's Allowance £86.45, earnings limit £204; UC carer element £209.34
 *     a month (this site's /carers module). Carer's Allowance can be
 *     backdated to the award date if claimed within three months of it.
 *   - Blue Badge: automatic with the higher mobility rate; Motability lease
 *     for a child of 3 or over on the higher mobility rate.
 *   - From memory, widely stated, not verified on gov.uk: the care tests
 *     ("frequent attention throughout the day in connection with bodily
 *     functions", "continual supervision throughout the day to avoid
 *     substantial danger", night "prolonged or repeated attention" or "another
 *     person to be awake for a prolonged period or at frequent intervals";
 *     lowest rate "attention for a significant portion of the day", about an
 *     hour; for under-16s the needs must be substantially in excess of a child
 *     of the same age's); the higher mobility routes (unable or virtually
 *     unable to walk, severe visual impairment, deaf-blind, no feet, and
 *     severe mental impairment with severe behavioural problems and the
 *     highest care rate); lower mobility (guidance or supervision outdoors on
 *     unfamiliar routes most of the time, beyond what's usual for the age);
 *     advance claims within the three-month qualifying period; vehicle tax
 *     exemption with the higher mobility rate; the benefit cap exemption when
 *     a child gets DLA; 15 funded hours for a 2-year-old on DLA in England;
 *     Child Disability Payment continuing to 18; Social Security Scotland
 *     0800 182 2222; the mandatory reconsideration within one month.
 *     **Verify.**
 *   - The "most children this age" lines are deliberately broad, cautious
 *     descriptions of typical development, written for the parent to correct
 *     against their own child's siblings and classmates. They are prompts, not
 *     the DWP's own guidance.
 *
 * The read is a judgement of which rates the described needs point to, not a
 * decision; the DWP (or Social Security Scotland) decides. Pure data and
 * functions, no React.
 */

import { formatMoney } from "./worth";
import { addDaysISO, isISODate, letterDate, todayISO } from "./refund";
import { RATE as CA_RATE, LIMIT as CA_LIMIT, UC_CARER_MONTHLY } from "./carers";

export { isISODate, letterDate, todayISO, CA_RATE, CA_LIMIT, UC_CARER_MONTHLY };

export const CARE_LOWEST = 30.3;
export const CARE_MIDDLE = 76.7;
export const CARE_HIGHEST = 114.6;
export const MOB_LOWER = 30.3;
export const MOB_HIGHER = 80.0;
export const UC_DC_LOWER = 164.79;
export const UC_DC_HIGHER = 514.71;
export const DAF = 975;
export const HELPLINE = "0800 121 4600";
export const NI_LINE = "0800 587 0912";
export const SCOT_LINE = "0800 182 2222";
/** Days to return a form requested by phone and keep the call date as the claim date. */
export const RETURN_DAYS = 42;

export type YesNo = "" | "yes" | "no";
export type Where = "" | "ew" | "scotland" | "ni";
export type Band = "" | "newborn" | "baby" | "3-4" | "5-7" | "8-11" | "12-15" | "16";
export type Duration = "" | "under3" | "over3" | "terminal";
export type Current = "" | "none" | "refused" | "renewal";
export type DayFreq = "" | "little" | "hour" | "several" | "throughout";
export type Night = "" | "none" | "short" | "repeated" | "prolonged" | "watch";
export type Walking = "" | "fine" | "limited" | "cannot" | "sight" | "deafblind";
export type Outdoors = "" | "fine" | "guidance" | "behaviour";
export type Uc = "" | "yes" | "no" | "unsure";
export type Carer = "" | "yes" | "no";
export type Earns = "" | "under" | "over";

export type NeedId = "personal" | "eating" | "medical" | "communication" | "danger" | "behaviour" | "mood" | "moving";

export type DlaInputs = {
  where: Where;
  /** What you call the child, for the drafts. */
  name: string;
  band: Band;
  /** Date of birth, optional, for the birthday dates (3, 5, 16). */
  dob: string;
  duration: Duration;
  current: Current;
  needs: NeedId[];
  dayFreq: DayFreq;
  night: Night;
  walking: Walking;
  outdoors: Outdoors;
  uc: Uc;
  /** A parent cares for the child 35 hours a week or more. */
  carer: Carer;
  /** That parent's earnings after tax, NI and half of pension contributions, against £204 a week. */
  earns: Earns;
};

export const BLANK_DLA: DlaInputs = {
  where: "",
  name: "",
  band: "",
  dob: "",
  duration: "",
  current: "",
  needs: [],
  dayFreq: "",
  night: "",
  walking: "",
  outdoors: "",
  uc: "",
  carer: "",
  earns: "",
};

type AgeBand = Exclude<Band, "" | "16">;

export type Need = {
  id: NeedId;
  label: string;
  hint: string;
  /** What most children of each age band do, said cautiously. */
  norm: Record<AgeBand, string>;
};

const SAME_ANY = (s: string): Record<AgeBand, string> => ({
  newborn: s,
  baby: s,
  "3-4": s,
  "5-7": s,
  "8-11": s,
  "12-15": s,
});

export const NEEDS: Need[] = [
  {
    id: "personal",
    label: "Washing, dressing, the toilet",
    hint: "Nappies or accidents past the usual age, help with every step of dressing, bathing that's a battle or unsafe, periods.",
    norm: {
      newborn: "Every baby needs changing, washing and dressing, so write what's extra: how much longer it takes, pain, positioning, skin care, distress.",
      baby: "Every baby and toddler needs help with changing and dressing, so write what's extra: how much longer it takes, pain, positioning, skin care, distress.",
      "3-4": "Most children of 3 or 4 are out of nappies in the day, and can pull clothes on and off with help only with fastenings.",
      "5-7": "Most children of 5 to 7 use the toilet on their own and dress themselves, with a little help with buttons, laces and hair washing.",
      "8-11": "Most children of 8 to 11 wash, dress and use the toilet on their own, with reminders.",
      "12-15": "Most children of 12 to 15 wash, dress and use the toilet privately and without help.",
    },
  },
  {
    id: "eating",
    label: "Eating and drinking",
    hint: "Tube feeds, choking, very restricted diet, needs feeding or prompting, long mealtimes, reflux.",
    norm: {
      newborn: "Every baby needs feeding, so write what's extra: tube feeds, feeds that take an hour, reflux, choking, weight checks.",
      baby: "Every toddler needs help at meals, so write what's extra: tube feeds, choking, a diet of a few foods, meals that take an hour.",
      "3-4": "Most children of 3 or 4 feed themselves with a spoon and fork and drink from a cup, with some mess.",
      "5-7": "Most children of 5 to 7 feed themselves with a knife and fork, with help cutting tough food.",
      "8-11": "Most children of 8 to 11 eat on their own and can get themselves a drink or a snack.",
      "12-15": "Most children of 12 to 15 eat on their own and can make themselves something simple.",
    },
  },
  {
    id: "medical",
    label: "Medicines, treatment and therapy",
    hint: "Medicines, inhalers, injections, blood sugar checks, physio or speech exercises at home, seizures, tubes, appointments.",
    norm: SAME_ANY("No child of this age without a disability needs medicines several times a day, monitoring, or therapy exercises done at home."),
  },
  {
    id: "communication",
    label: "Communicating and understanding",
    hint: "Few or no words, not understood by others, can't say when they're hurt, needs instructions broken down, signing.",
    norm: {
      newborn: "Babies communicate by crying, so this is about what's extra: a hearing or sight loss that changes how you have to care for them.",
      baby: "By about 2, most toddlers use some words and understand simple instructions.",
      "3-4": "Most children of 3 or 4 talk in short sentences that family and others mostly understand, and follow simple instructions.",
      "5-7": "Most children of 5 to 7 are understood by strangers, follow instructions in class, and can say when they're hurt or worried.",
      "8-11": "Most children of 8 to 11 can explain what they need and understand what adults say to them.",
      "12-15": "Most children of 12 to 15 can hold a conversation with an adult they don't know and ask for help.",
    },
  },
  {
    id: "danger",
    label: "Keeping safe: no sense of danger",
    hint: "Runs off, climbs, puts things in mouth, opens doors, touches the cooker, seizures, can't be left for a minute.",
    norm: {
      newborn: "Every baby needs watching, so write what's beyond that: seizures, breathing, pulling at tubes, alarms.",
      baby: "Every toddler needs watching, so write what's beyond that: seizures, breathing, head-banging, pulling at tubes, climbing with no fear at all.",
      "3-4": "Children of 3 or 4 need an adult nearby, but can play in another room for a few minutes and usually stop when told.",
      "5-7": "Most children of 5 to 7 can play without being watched every minute, and understand \"hot\", \"no\" and \"stop\".",
      "8-11": "Most children of 8 to 11 can be left in a room or the garden on their own and have some road sense.",
      "12-15": "Most children of 12 to 15 can be at home alone for a while and keep themselves safe.",
    },
  },
  {
    id: "behaviour",
    label: "Behaviour: meltdowns, aggression, self-harm",
    hint: "Meltdowns that last an hour, hitting, biting, head-banging, breaking things, needing to be held to keep everyone safe.",
    norm: {
      newborn: "Every baby cries, so write what's beyond that: crying for hours that can't be settled, distress with every touch.",
      baby: "Toddlers have tantrums, so write what's beyond that: how long they last, how often, self-injury, what it takes to calm them.",
      "3-4": "Children of 3 or 4 have tantrums, but most settle within a few minutes and can be distracted.",
      "5-7": "Most children of 5 to 7 calm down within a few minutes after being upset, with a cuddle or a word.",
      "8-11": "Most children of 8 to 11 manage their feelings most of the time and don't hurt themselves or others when upset.",
      "12-15": "Most children of 12 to 15 manage their feelings without an adult stepping in.",
    },
  },
  {
    id: "mood",
    label: "Anxiety, mood, routines",
    hint: "Needs constant reassurance, can't separate from you, school refusal, rigid routines, panic, low mood.",
    norm: {
      newborn: "Write what's beyond ordinary settling: how long, how often, what it takes.",
      baby: "Toddlers want a parent close, so write what's beyond that: how long it takes to settle, how often, what happens.",
      "3-4": "Most children of 3 or 4 can be left at nursery or with a relative after a short settle.",
      "5-7": "Most children of 5 to 7 go into school, cope with small changes of plan, and settle at bedtime without long reassurance.",
      "8-11": "Most children of 8 to 11 go to school, see friends and cope with changes without an adult talking them through it.",
      "12-15": "Most children of 12 to 15 go to school, go out with friends, and handle worries without a parent there.",
    },
  },
  {
    id: "moving",
    label: "Moving about indoors",
    hint: "Lifting, carrying, stairs, transfers, positioning, falls, getting in and out of bed, the bath or the car.",
    norm: {
      newborn: "Every baby is carried, so write what's extra: special positioning, equipment, pain on handling.",
      baby: "Most children walk by about 18 months and manage stairs with a hand by 2.",
      "3-4": "Most children of 3 or 4 walk, run and climb stairs on their own.",
      "5-7": "Most children of 5 to 7 move about the house, get in and out of the bath and car, and manage stairs on their own.",
      "8-11": "Most children of 8 to 11 move about the house and get in and out of bed, the bath and the car on their own.",
      "12-15": "Most children of 12 to 15 move about the house and get in and out of bed, the bath and the car on their own.",
    },
  },
];

const NIGHT_NORM: Record<AgeBand, string> = {
  newborn: "Every baby wakes at night, so write what's beyond that: tube feeds, suction, turning, seizures, alarms, and how long each takes.",
  baby: "Many toddlers wake at night. Write what's beyond that: how many times, how long each time, and what has to be done.",
  "3-4": "Most children of 3 or 4 sleep through, or wake once and settle quickly.",
  "5-7": "Most children of 5 to 7 sleep through the night without needing an adult.",
  "8-11": "Most children of 8 to 11 sleep through the night without needing an adult.",
  "12-15": "Most children of 12 to 15 sleep through the night without needing an adult.",
};

const OUT_NORM: Record<AgeBand, string> = {
  newborn: "",
  baby: "",
  "3-4": "Children of 3 or 4 hold a hand near roads, but walk beside an adult and stop when told.",
  "5-7": "Most children of 5 to 7 walk beside an adult near roads, stop when told, and don't bolt.",
  "8-11": "Most children of 8 to 11 walk with an adult without being held, understand roads, and some walk short familiar routes alone.",
  "12-15": "Most children of 12 to 15 go out alone or with friends, cross roads and find their way.",
};

export function money(n: number): string {
  return formatMoney(Math.round(n), "£");
}

export function pounds2(n: number): string {
  return `£${n.toFixed(2)}`;
}

export type CareRate = "" | "lowest" | "middle" | "highest";
export type MobRate = "" | "lower" | "higher";

export const CARE_AMOUNT: Record<Exclude<CareRate, "">, number> = {
  lowest: CARE_LOWEST,
  middle: CARE_MIDDLE,
  highest: CARE_HIGHEST,
};
export const MOB_AMOUNT: Record<Exclude<MobRate, "">, number> = { lower: MOB_LOWER, higher: MOB_HIGHER };

export type Verdict = "pip" | "wait" | "award" | "borderline" | "unlikely";

export type Unlock = { id: string; label: string; value: number | null; note: string; counted: boolean };

export type DlaRead = {
  verdict: Verdict;
  where: Exclude<Where, "">;
  band: Exclude<Band, "">;
  name: string;
  care: CareRate;
  mob: MobRate;
  /** The higher mobility rate rests on "virtually unable to walk", which is a judgement. */
  mobMaybe: boolean;
  /** The higher mobility rate through the severe mental impairment route. */
  mobSmi: boolean;
  dayMet: boolean;
  nightMet: boolean;
  /** A day need short of the middle rate but an hour or more: the lowest rate. */
  lowestMet: boolean;
  terminal: boolean;
  /** Needs started less than three months ago. */
  waiting: boolean;
  renewal: boolean;
  refusedBefore: boolean;
  needs: NeedId[];
  night: Night;
  dayFreq: DayFreq;
  walking: Walking;
  outdoors: Outdoors;
  /** Weekly DLA the needs point to. */
  weekly: number;
  unlocks: Unlock[];
  yearValue: number;
  claimDate: string;
  returnBy: string;
  uc: Uc;
  carer: Carer;
  earns: Earns;
  dob: string;
};

export function dlaReady(inp: DlaInputs): boolean {
  if (!inp.band) return false;
  if (inp.band === "16") return true;
  if (!inp.duration) return false;
  if (inp.duration === "terminal") return true;
  if (inp.band === "newborn") return true;
  return !!inp.dayFreq && !!inp.night;
}

const young = (b: Band) => b === "newborn" || b === "baby";
const atLeast5 = (b: Band) => b === "5-7" || b === "8-11" || b === "12-15";
const atLeast3 = (b: Band) => b === "3-4" || atLeast5(b);

export function dayMetOf(needs: NeedId[], freq: DayFreq): boolean {
  return needs.length > 0 && (freq === "several" || freq === "throughout");
}

export function nightMetOf(night: Night): boolean {
  return night === "repeated" || night === "prolonged" || night === "watch";
}

function unlocksOf(inp: DlaInputs, care: CareRate, mob: MobRate, band: Band, where: Exclude<Where, "">): Unlock[] {
  const out: Unlock[] = [];
  if (!care && !mob) return out;
  const onUc = inp.uc === "yes";
  const caQualifies = care === "middle" || care === "highest";
  if (onUc) {
    const higher = care === "highest" || inp.walking === "sight" || inp.walking === "deafblind";
    const m = higher ? UC_DC_HIGHER : UC_DC_LOWER;
    out.push({
      id: "ucdc",
      label: higher ? "Universal Credit disabled child addition, higher" : "Universal Credit disabled child addition",
      value: m * 12,
      note: higher
        ? `${pounds2(m)} a month on top of the child element, for a child on the highest care rate or registered blind. Report the award in your UC journal the day the letter comes; it can usually be backdated to when the DLA started.`
        : `${pounds2(m)} a month on top of the child element, for any rate of DLA. Report the award in your UC journal the day the letter comes; it can usually be backdated to when the DLA started.`,
      counted: true,
    });
  }
  if (caQualifies && inp.carer === "yes") {
    if (onUc)
      out.push({
        id: "carer",
        label: "Universal Credit carer element",
        value: UC_CARER_MONTHLY * 12,
        note: `${pounds2(UC_CARER_MONTHLY)} a month for caring 35 hours a week for a child on the middle or highest care rate, with no earnings limit. Claim Carer's Allowance too if you earn under ${money(CA_LIMIT)} a week: it comes off UC pound for pound, but it builds National Insurance credits, and it keeps going if UC stops.`,
        counted: true,
      });
    else if (inp.earns !== "over")
      out.push({
        id: "ca",
        label: "Carer's Allowance for you",
        value: CA_RATE * 52,
        note: `${pounds2(CA_RATE)} a week for caring 35 hours or more for a child on the middle or highest care rate, if you earn under ${money(CA_LIMIT)} a week after deductions. Claim within three months of the DLA letter and it's backdated to the award date.`,
        counted: inp.earns === "under",
      });
    else
      out.push({
        id: "ca",
        label: "Carer's Allowance: over the earnings limit",
        value: null,
        note: `Over ${money(CA_LIMIT)} a week, Carer's Allowance isn't paid. Pension contributions and half of some childcare costs come off first; the Carer's Allowance tool works out whether you're really over. Carer's Credit still protects your State Pension.`,
        counted: false,
      });
  }
  if (onUc)
    out.push({
      id: "cap",
      label: "No benefit cap",
      value: null,
      note: "A child on DLA takes the household out of the benefit cap. If your UC has been capped, the cap should come off from the award; check the next statement.",
      counted: false,
    });
  if (mob === "higher") {
    out.push({
      id: "badge",
      label: "A Blue Badge, without an assessment",
      value: null,
      note: "The higher mobility rate qualifies automatically. Apply to the council with the award letter.",
      counted: false,
    });
    out.push({
      id: "motability",
      label: "The Motability scheme, and no vehicle tax",
      value: null,
      note: "With the higher mobility rate, the mobility part can lease a car, scooter or powered wheelchair through Motability. A car used for the child can also be exempt from vehicle tax; apply to the DVLA with the award letter.",
      counted: false,
    });
  }
  if (where === "ew" && (band === "baby" || band === "3-4"))
    out.push({
      id: "early",
      label: band === "baby" ? "15 funded childcare hours at 2 (England)" : "Disability Access Fund: £975 to the nursery (England)",
      value: null,
      note:
        band === "baby"
          ? "A 2-year-old on DLA gets 15 hours a week of funded early education in England, whatever you earn. Show the nursery or the council the award letter."
          : `A 3- or 4-year-old on DLA taking funded early education brings ${money(DAF)} a year to the nursery in England, for adjustments and support. Tell the nursery: they claim it, but only if they know.`,
      counted: false,
    });
  return out;
}

export function readDla(inp: DlaInputs, today = todayISO()): DlaRead | null {
  if (!dlaReady(inp)) return null;
  const where = inp.where || "ew";
  const band = inp.band as Exclude<Band, "">;
  const name = inp.name.trim().slice(0, 30);
  const terminal = inp.duration === "terminal";
  const dayMet = dayMetOf(inp.needs, inp.dayFreq);
  const nightMet = nightMetOf(inp.night);
  const lowestMet = inp.needs.length > 0 && inp.dayFreq === "hour";
  let care: CareRate = "";
  let mob: MobRate = "";
  let mobMaybe = false;
  let mobSmi = false;
  let verdict: Verdict;
  if (band === "16") verdict = "pip";
  else if (band === "newborn" && !terminal) verdict = "wait";
  else {
    if (terminal || (dayMet && nightMet)) care = "highest";
    else if (dayMet || nightMet) care = "middle";
    else if (lowestMet) care = "lowest";
    if (atLeast3(band)) {
      if (inp.walking === "cannot" || inp.walking === "sight" || inp.walking === "deafblind") mob = "higher";
      else if (inp.walking === "limited") {
        mob = "higher";
        mobMaybe = true;
      } else if (inp.outdoors === "behaviour" && care === "highest") {
        mob = "higher";
        mobSmi = true;
      }
    }
    if (!mob && atLeast5(band) && (inp.outdoors === "guidance" || inp.outdoors === "behaviour")) mob = "lower";
    if (care || mob) verdict = "award";
    else if (inp.needs.length || inp.night === "short" || inp.dayFreq === "little" || inp.outdoors === "guidance") verdict = "borderline";
    else verdict = "unlikely";
  }
  const weekly = (care ? CARE_AMOUNT[care] : 0) + (mob ? MOB_AMOUNT[mob] : 0);
  const unlocks = verdict === "award" ? unlocksOf(inp, care, mob, band, where) : [];
  const counted = unlocks.reduce((s, u) => s + (u.counted && u.value ? u.value : 0), 0);
  return {
    verdict,
    where,
    band,
    name,
    care,
    mob,
    mobMaybe,
    mobSmi,
    dayMet,
    nightMet,
    lowestMet,
    terminal,
    waiting: inp.duration === "under3",
    renewal: inp.current === "renewal",
    refusedBefore: inp.current === "refused",
    needs: inp.needs,
    night: inp.night,
    dayFreq: inp.dayFreq,
    walking: inp.walking,
    outdoors: inp.outdoors,
    weekly,
    unlocks,
    yearValue: weekly * 52 + counted,
    claimDate: today,
    returnBy: addDaysISO(today, RETURN_DAYS),
    uc: inp.uc,
    carer: inp.carer,
    earns: inp.earns,
    dob: isISODate(inp.dob) ? inp.dob : "",
  };
}

/* ---------------------------------------------------------------- prose -- */

export function benefitName(read: Pick<DlaRead, "where">): string {
  return read.where === "scotland" ? "Child Disability Payment" : "DLA";
}

function longName(read: Pick<DlaRead, "where">): string {
  return read.where === "scotland" ? "Child Disability Payment" : "Disability Living Allowance";
}

function kid(read: Pick<DlaRead, "name">): string {
  return read.name || "your child";
}

function Kid(read: Pick<DlaRead, "name">): string {
  return read.name || "Your child";
}

export const CARE_LABEL: Record<Exclude<CareRate, "">, string> = {
  lowest: "the lowest care rate",
  middle: "the middle care rate",
  highest: "the highest care rate",
};
export const MOB_LABEL: Record<Exclude<MobRate, "">, string> = {
  lower: "the lower mobility rate",
  higher: "the higher mobility rate",
};

function ratesPhrase(read: DlaRead): string {
  const parts: string[] = [];
  if (read.care) parts.push(CARE_LABEL[read.care]);
  if (read.mob) parts.push(MOB_LABEL[read.mob]);
  return parts.join(" and ");
}

function bandAge(band: Band): string {
  switch (band) {
    case "newborn":
    case "baby":
      return "the same age";
    case "3-4":
      return "3 or 4";
    case "5-7":
      return "5 to 7";
    case "8-11":
      return "8 to 11";
    case "12-15":
      return "12 to 15";
    default:
      return "16 or over";
  }
}

export function dlaHeadline(read: DlaRead): string {
  switch (read.verdict) {
    case "pip":
      return read.where === "scotland"
        ? "At 16, Child Disability Payment can carry on to 18; then it's Adult Disability Payment."
        : "Not this one: from 16 it's PIP, claimed by the young person.";
    case "wait":
      return `Care can be paid from 3 months old. Start the claim as that nears.`;
    case "award":
      if (read.terminal) return `Claim today under the special rules: ${pounds2(read.weekly)} a week, fast.`;
      return `${Kid(read)} ${read.mobMaybe ? "may well get" : "looks likely to get"} ${pounds2(read.weekly)} a week: ${ratesPhrase(read)}.`;
    case "borderline":
      return "Close. Written as a comparison with other children the same age, it may well be enough.";
    case "unlikely":
      return "Probably not yet, on what you've described.";
  }
}

export function dlaBody(read: DlaRead): string {
  const parts: string[] = [];
  const k = kid(read);
  const b = benefitName(read);
  switch (read.verdict) {
    case "pip":
      parts.push(
        read.where === "scotland"
          ? "In Scotland, Child Disability Payment can continue until 18, so a child already getting it keeps it for now; Social Security Scotland moves them to Adult Disability Payment later. A first claim at 16 or 17 is usually for Adult Disability Payment."
          : "DLA for children is for under-16s. From 16, it's Personal Independence Payment (PIP), and the young person claims it themselves unless someone is appointed to act for them. A child already on DLA is invited to claim PIP around their 16th birthday, and the DLA carries on until the PIP decision, as long as the PIP form goes back on time. The PIP tool on this site scores it.",
      );
      return parts.join(" ");
    case "wait":
      parts.push(
        `The care part can't be paid until a baby is 3 months old (needs have to have lasted 3 months), and it's compared with what any baby of the same age needs, which is a lot. Tube feeds, suction, oxygen, seizures, therapy at home, hours of settling, and hospital stays are what's beyond that. You can claim during the three months so it's paid from the day they're up. If a doctor or nurse has said the baby may not live longer than 12 months, claim now under the special rules: no waiting period.`,
      );
      return parts.join(" ");
    case "award": {
      if (read.terminal) {
        parts.push(
          read.where === "scotland"
            ? `When a clinician judges that a child has a progressive illness that's likely to cause their death, ${b} is claimed under the special rules for terminal illness: the highest care rate at once, no waiting period, and no questions about care needs. The clinician fills in a BASRiS form; apply without waiting for it.`
            : `When a doctor, nurse or other medical professional says a child may have 12 months or less to live, ${b} is claimed under the special rules: the highest care rate at once, no qualifying period, no questions about care, and a decision within days or weeks. The professional fills in form SR1 and can send it themselves; send the claim without waiting for it.`,
        );
        if (read.mob)
          parts.push(`The mobility part isn't automatic under the special rules, so answer the walking questions too: what you've described points to ${MOB_LABEL[read.mob]}.`);
        else if (!atLeast3(read.band)) parts.push("The mobility part can't be paid before 3.");
        break;
      }
      const age = bandAge(read.band);
      if (read.care === "highest")
        parts.push(
          `You've described help or watching over several times through the day, and at night, far beyond what other children of ${age} need. Day and night together is the highest care rate: ${pounds2(CARE_HIGHEST)} a week.`,
        );
      else if (read.care === "middle")
        parts.push(
          read.dayMet
            ? `You've described help or watching over several times through the day, beyond what other children of ${age} need. That's the middle care rate: ${pounds2(CARE_MIDDLE)} a week. If ${k} also needs you more than once a night, or for long spells, it's the highest.`
            : `You've described help at night that's repeated or long, or someone awake to watch over ${k}, beyond what other children of ${age} need. That's the middle care rate: ${pounds2(CARE_MIDDLE)} a week. If the days need help several times too, it's the highest.`,
        );
      else if (read.care === "lowest")
        parts.push(
          `You've described extra help adding up to about an hour or more a day. That's the lowest care rate: ${pounds2(CARE_LOWEST)} a week. If it comes several times through the day, it's the middle.`,
        );
      if (read.mob === "higher")
        parts.push(
          read.mobSmi
            ? `With the highest care rate, severe behaviour problems out of doors can open the higher mobility rate (${pounds2(MOB_HIGHER)}), under the "severe mental impairment" route. It needs the behaviour to be extreme and the child's development to be severely affected, and it's often missed; ask for it on the form and explain what happens outside.`
            : read.mobMaybe
              ? `Walking only a short way, slowly, in pain, or needing to be carried, can be "virtually unable to walk", which is the higher mobility rate (${pounds2(MOB_HIGHER)}). It turns on distance, speed and pain, so write how far (in metres or a landmark), how long it takes and what happens after.`
              : `What you've described for walking points to the higher mobility rate (${pounds2(MOB_HIGHER)}), and with it a Blue Badge and the Motability scheme.`,
        );
      else if (read.mob === "lower")
        parts.push(`Needing someone with ${k} out of doors, more than other children of ${bandAge(read.band)} do, points to the lower mobility rate (${pounds2(MOB_LOWER)}).`);
      if (!read.mob && !atLeast3(read.band)) parts.push("The mobility part starts at 3 (higher rate) or 5 (lower rate); come back then.");
      else if (!read.mob && read.band === "3-4" && (read.outdoors === "guidance" || read.outdoors === "behaviour"))
        parts.push("The lower mobility rate starts at 5. Ask for it then; the DWP doesn't add it on its own.");
      parts.push(`It isn't means-tested and needs no diagnosis: a child waiting for an assessment can claim now.`);
      break;
    }
    case "borderline":
      parts.push(
        `On what you've ticked, the extra help is under an hour a day and not much at night. But this is where children's claims are lost by understatement. Go through a whole day against a child of ${bandAge(read.band)} without ${k}'s difficulties: every time you step in, check, remind, calm, steady or wait, and how long it takes. If that comes to an hour a day, it's the lowest care rate; several times through the day, the middle.`,
      );
      break;
    case "unlikely":
      parts.push(
        `Nothing you've described needs more help than other children of ${bandAge(read.band)} need. DLA isn't about a condition; it's about the extra care or supervision it makes necessary. Come back if that changes: a new diagnosis, a school placement breaking down, nights getting worse.`,
      );
      break;
  }
  if (read.waiting && read.verdict === "award" && !read.terminal)
    parts.push(
      `The needs have to have lasted 3 months before it's paid, and be expected to last at least 6 more. You can claim before the 3 months are up, so start now.`,
    );
  if (read.renewal && read.verdict === "award")
    parts.push(
      `For a renewal, describe ${k} as they are now, not as on the last form: needs grow with age as the gap from other children widens. Send it back by the date on it, or the payments can stop.`,
    );
  if (read.refusedBefore && (read.verdict === "award" || read.verdict === "borderline"))
    parts.push(
      `A past refusal doesn't stop a new claim. If the refusal letter is less than a month old, ask for a mandatory reconsideration instead. Most refusals come from forms that described the child, not the difference.`,
    );
  if ((read.verdict === "award" || read.verdict === "borderline") && !read.renewal)
    parts.push(
      read.where === "scotland"
        ? "It's paid from the date you apply, so start it today on mygov.scot or by phone."
        : `It's paid from the date of the claim, never before. Call ${read.where === "ni" ? NI_LINE : HELPLINE} for the form today and the claim starts today, as long as it's back by ${letterDate(read.returnBy)}.`,
    );
  return parts.join(" ");
}

export type Tile = { label: string; value: string; note: string };

export function tilesOf(read: DlaRead): Tile[] {
  if (read.verdict === "pip" || read.verdict === "unlikely") return [];
  const out: Tile[] = [];
  if (read.verdict === "wait") {
    out.push({ label: "Middle care rate", value: pounds2(CARE_MIDDLE), note: "a week, if needs are well beyond a baby's" });
    out.push({ label: "From", value: "3 months old", note: "or at once under the special rules" });
    return out;
  }
  if (read.verdict === "award") {
    out.push({ label: benefitName(read), value: pounds2(read.weekly), note: `a week, about ${money(read.weekly * 52)} a year` });
    const extra = read.yearValue - read.weekly * 52;
    out.push({
      label: "With what it unlocks",
      value: `about ${money(read.yearValue)}`,
      note: extra > 0 ? "a year, counting only what has a price" : "a year; see what else it opens below",
    });
  } else {
    out.push({ label: "Lowest care rate", value: pounds2(CARE_LOWEST), note: "a week, for about an hour of extra help a day" });
    out.push({ label: "Middle care rate", value: pounds2(CARE_MIDDLE), note: "for help several times a day, or at night" });
  }
  if (read.renewal) out.push({ label: "Return by", value: "the date on the form", note: "late renewals can stop the payments" });
  else if (read.where === "scotland") out.push({ label: "Paid from", value: "the day you apply", note: "not before, so start today" });
  else out.push({ label: "Return the form by", value: letterDate(read.returnBy), note: "to keep today as the claim date, if you call today" });
  return out;
}

/* ------------------------------------------------------- the form drafts -- */

export type Draft = { id: string; title: string; prompt: string; norm: string; text: string };

function normOf(read: DlaRead, id: NeedId): string {
  const n = NEEDS.find((x) => x.id === id)!;
  return read.band === "16" ? "" : n.norm[read.band as AgeBand];
}

function compare(read: DlaRead, id: NeedId): string {
  const norm = normOf(read, id);
  if (!norm) return "";
  if (!young(read.band)) return `${norm} `;
  return `${norm.split(", so ")[0].replace(/\.$/, "")}. `;
}

function freqPhrase(read: DlaRead): string {
  if (read.dayFreq === "throughout") return "throughout the day";
  if (read.dayFreq === "several") return "several times a day";
  if (read.dayFreq === "hour") return "for about [an hour] a day in total";
  return "[how many times a day]";
}

const DRAFTS: Record<NeedId, (read: DlaRead) => Draft> = {
  personal: (read) => {
    const k = read.name || "[name]";
    return {
      id: "personal",
      title: "Washing, dressing and the toilet",
      prompt: "The form asks separately about the toilet, washing and bathing, and dressing. Use what applies in each.",
      norm: normOf(read, "personal"),
      text: `${compare(read, "personal")}${young(read.band) ? "On top of that: " : `${k} can't. `}[${k} is still in nappies day and night / has [number] accidents a day and needs to be cleaned and changed each time.] I have to [wash ${k}'s hair and body / lift ${k} in and out of the bath / stay in the bathroom the whole time because ${k} [slips / has seizures / floods the room]].

Dressing: I dress ${k} [completely / except for [what]] every morning and evening, because [${k} can't manage fastenings / doesn't know which way round things go / can't tolerate the feel of clothes and it ends in a meltdown]. It takes about [20] minutes each time, compared with [5] for a child this age.

Altogether this is about [time] a day, every day, and [more on bad days, which are [number] a week].`,
    };
  },
  eating: (read) => {
    const k = read.name || "[name]";
    return {
      id: "eating",
      title: "Eating and drinking",
      prompt: "The form asks whether your child needs help or encouragement with eating and drinking, and about special diets.",
      norm: normOf(read, "eating"),
      text: `${compare(read, "eating")}${k} needs [to be fed / food cut up and someone sitting with them the whole meal / tube feeds [number] times a day, each taking [time] / constant prompting to eat at all].

[${k} eats only [number] foods and refuses anything else, so I prepare separate meals. / ${k} chokes on [what] and has to be watched at every meal. / ${k} has reflux and is sick after [how many] feeds.] Each meal takes about [45] minutes, three times a day, plus [snacks / night feeds].

Without help, ${k} [would not eat enough: they have lost / not gained weight since [when] / would choke].`,
    };
  },
  medical: (read) => {
    const k = read.name || "[name]";
    return {
      id: "medical",
      title: "Medicines, treatment and therapy",
      prompt: "The form asks about medicines, medical treatment and therapy done at home, and how long it takes.",
      norm: normOf(read, "medical"),
      text: `${compare(read, "medical")}${k} needs [medicines [number] times a day / inhalers / injections / blood sugar checks [number] times a day and night / physio or speech exercises at home for [time] a day / seizure monitoring]. I have to [give them / hold ${k} still because they fight it / check the dose and the timing], which takes about [time] each time.

${k} also has [number] hospital or therapy appointments a month, and I have to [stay with them / carry out the programme the therapist sets between visits]. When [a seizure / an asthma attack / a hypo] happens, I [what you do], and it takes [time] for ${k} to recover.`,
    };
  },
  communication: (read) => {
    const k = read.name || "[name]";
    return {
      id: "communication",
      title: "Communicating and understanding",
      prompt: "The form asks about speech, understanding, hearing and seeing, and whether your child needs help to communicate.",
      norm: normOf(read, "communication"),
      text: `${compare(read, "communication")}${k} [has [number] words / uses signs or pictures / speaks but can't be understood by people outside the family / can't say when they're in pain or frightened]. I have to [interpret for ${k} at school, the doctor's and with family / break every instruction into single steps and show as well as tell / work out what's wrong from behaviour].

This happens ${freqPhrase(read)}. Without it, ${k} [becomes distressed and has a meltdown / can't follow what's happening / is left out and put at risk, e.g. on [date] they couldn't tell anyone they were hurt].`,
    };
  },
  danger: (read) => {
    const k = read.name || "[name]";
    return {
      id: "danger",
      title: "Keeping safe: supervision",
      prompt: "The form asks whether your child needs someone to keep an eye on them to keep them safe, and what happens.",
      norm: normOf(read, "danger"),
      text: `${compare(read, "danger")}${k} can't be left [for more than a minute / in a room on their own], because ${k} has no sense of danger: [climbs onto windowsills and furniture / puts things in their mouth / turns on taps and the cooker / opens the front door and runs / has seizures without warning].

We [keep the doors locked and the keys hidden / have window locks and a stair gate at age [age] / take turns so someone is always with ${k}]. On [date], ${k} [what happened: got out of the house / climbed the bannister / swallowed something]. I need to watch over ${k} ${read.dayFreq === "throughout" ? "throughout the day" : freqPhrase(read)}, every day, including weekends and holidays.`,
    };
  },
  behaviour: (read) => {
    const k = read.name || "[name]";
    return {
      id: "behaviour",
      title: "Behaviour",
      prompt: "The form asks about behaviour that needs someone to step in: meltdowns, aggression, self-harm, and how often.",
      norm: normOf(read, "behaviour"),
      text: `${compare(read, "behaviour")}${k} has meltdowns [number] times a day [or a week], each lasting [time]. During them ${k} [hits / bites / kicks / throws things / bangs their head / tries to run off], and I have to [hold them safely / move siblings out of the way / stay with them until it passes]. Afterwards ${k} needs [time] to calm down, and is [exhausted / tearful / unable to do anything].

They're set off by [transitions / noise / being told no / changes of plan / for no reason we can see], so I have to [plan every part of the day / warn ${k} of every change / avoid [shops, parties, family visits]]. On [date], ${k} [injured themselves / me / a sibling].`,
    };
  },
  mood: (read) => {
    const k = read.name || "[name]";
    return {
      id: "mood",
      title: "Anxiety, mood and routines",
      prompt: "The form asks about emotional and mental health needs, and the help or reassurance your child needs because of them.",
      norm: normOf(read, "mood"),
      text: `${compare(read, "mood")}${k} [can't be apart from me / needs talking through every step of the day / panics if [what] / hasn't been able to go into school since [when] / needs the same routine exactly or can't function].

Getting ${k} [out of the door / into school / to bed] takes [time] each time, with [constant reassurance / a visual timetable / me staying with them]. This comes up ${freqPhrase(read)}. Without it, ${k} [shuts down / self-harms / doesn't eat / refuses to leave their room].`,
    };
  },
  moving: (read) => {
    const k = read.name || "[name]";
    return {
      id: "moving",
      title: "Moving about indoors",
      prompt: "The form asks about getting around the house, using stairs, and getting in and out of bed, a chair, the bath or the car.",
      norm: normOf(read, "moving"),
      text: `${compare(read, "moving")}${k} needs [lifting / help on the stairs / help getting in and out of bed, the bath and the car / repositioning every [time]] because [${k} can't bear weight / loses balance and falls / has low muscle tone / is in pain].

${k} [weighs [weight] now, so lifting is hard / uses a [wheelchair / walker / standing frame]]. I help ${freqPhrase(read)}, about [time] each time. ${k} fell [number] times last month.`,
    };
  },
};

function nightDraft(read: DlaRead): Draft | null {
  if (read.night === "none" || read.night === "") return null;
  const k = read.name || "[name]";
  const norm = read.band === "16" ? "" : NIGHT_NORM[read.band as AgeBand];
  const lead = young(read.band) ? "" : `${norm} `;
  const body =
    read.night === "watch"
      ? `${lead}${k} needs someone awake to watch over them at night, because [${k} gets up and wanders / tries to leave the house / has seizures in their sleep / stops breathing / pulls out tubes]. I [sleep in their room / stay up until [time] / check every [number] minutes]. On [date], [what happened].`
      : read.night === "repeated"
        ? `${lead}${k} wakes [number] times a night, every night, and needs me each time: [to change them and the bed / to settle them back to sleep / for medicines or feeds / because they're frightened or in pain]. Each time takes about [time]. ${k} is often awake from [time] to [time].`
        : read.night === "prolonged"
          ? `${lead}${k} needs help at night for [20 minutes or more] at a time: [settling takes an hour or more / changing the bed and clothes after accidents / calming a night-time meltdown]. This happens [number] nights a week.`
          : `${lead}${k} wakes [number] times a night and needs me to [settle / change / reassure] them, for about [time]. [Write it down every night for a week: it's often more than it seems.]`;
  return {
    id: "night",
    title: "At night",
    prompt: "The night has its own section. Leaving it blank is the commonest way to miss the highest care rate.",
    norm,
    text: body,
  };
}

function outdoorsDraft(read: DlaRead): Draft | null {
  if (!atLeast3(read.band)) return null;
  const k = read.name || "[name]";
  const norm = OUT_NORM[read.band as AgeBand];
  if (read.walking === "cannot" || read.walking === "limited") {
    return {
      id: "walking",
      title: "Walking (the mobility part)",
      prompt: "The form asks how far your child can walk before they feel severe discomfort, how long it takes, and what happens.",
      norm: "",
      text: `${k} can walk about [distance in metres, or a landmark like 'from the car to the school gate'] before [they stop / they're in pain / they fall / they have to be carried]. It takes about [time], and they [stop [number] times / walk very slowly / lurch or trip].

Afterwards ${k} [is exhausted for [how long] / is in pain in [where] / can't do anything else that day]. We use [a buggy past the usual age / a wheelchair] for anything further, which is [most trips].`,
    };
  }
  if ((read.outdoors === "guidance" || read.outdoors === "behaviour") && norm) {
    return {
      id: "outdoors",
      title: "Out of doors (the mobility part)",
      prompt: "The form asks whether your child needs someone with them out of doors more than other children the same age, and why.",
      norm,
      text: `${norm} ${k} can't. ${k} [runs into the road with no warning / drops to the ground and refuses to move / panics in crowds and noise / can't find their way even on routes they know / has no understanding of traffic]. I have to [hold ${k}'s hand or wrist the whole time / use reins or a buggy / plan routes to avoid [busy roads, crowds]], even on [the walk to school].

${read.outdoors === "behaviour" ? `When ${k} is overwhelmed outside, ${k} [hits / screams / bolts / lies down in the road] and I have to [physically hold them / carry them / stop and wait for [time]]. On [date], ${k} [what happened]. ` : ""}Without someone with them, ${k} would [be in danger from traffic / get lost / be unable to go out at all].`,
    };
  }
  return null;
}

function knowsDraft(read: DlaRead): Draft {
  const k = read.name || "[name]";
  return {
    id: "knows",
    title: "From someone who knows them (a teacher, SENCo or nursery key worker is ideal)",
    prompt: "The form has a page for someone who knows the child. A teacher or SENCo who sees them beside other children of the same age is the best witness to the difference.",
    norm: "",
    text: `I am ${k}'s [class teacher / SENCo / key worker] and have known ${k} for [time].

Compared with other children in the class, who are the same age, ${k} needs [an adult with them for [proportion] of the day / help with [the toilet, eating, changing for PE] / a separate space to calm down [number] times a day / instructions broken down / support at break times to stay safe]. ${read.needs.includes("behaviour") ? `${k} has [number] incidents a week where staff have to step in.` : ""}

[Specific examples, with dates.] Without this support ${k} [could not take part / would be at risk].`,
  };
}

export function draftsOf(read: DlaRead): Draft[] {
  if (read.verdict === "pip" || read.verdict === "unlikely") return [];
  const out: Draft[] = [];
  if (!read.terminal) {
    for (const n of read.needs) out.push(DRAFTS[n](read));
    const nd = nightDraft(read);
    if (nd) out.push(nd);
  }
  const od = outdoorsDraft(read);
  if (od) out.push(od);
  if (!read.terminal && (read.needs.length || out.length) && !young(read.band)) out.push(knowsDraft(read));
  return out;
}

/** What turns a true claim into a refusal, said plainly. */
export function formRules(read: DlaRead): string[] {
  const age = bandAge(read.band);
  return [
    `Every answer is a comparison. The DWP asks what ${kid(read)} needs on top of what a child of ${age} without a disability needs. Say the ordinary first ("most children this age dress themselves"), then the difference. If you have older children, or know a child the same age, picture them.`,
    `Use the right yardstick. Not ${kid(read)} last year, and not the other children at the support group or the special school: they're the wrong comparison. The right one is an ordinary class of children the same age.`,
    `Describe a typical bad day, and say how many days a week are like it. If ${kid(read)} holds it together at school and falls apart at home, say so: both are true.`,
    `Write what ${kid(read)} needs, not only what you manage to give. The help needed at school, from a teaching assistant or a one-to-one, counts.`,
    `Give numbers: how many times, how many minutes, the date of the last time it went wrong. Keep a diary for a week, nights included.`,
    `No diagnosis is needed, and waiting lists don't matter. Neither does your income.`,
    `Never write "fine" or "normal for them". Send what you have (an EHC plan or SEN support plan, therapy reports, consultant letters), and don't wait for more. Photocopy the form before posting it.`,
  ];
}

/* --------------------------------------------------------------- checks -- */

export function checksOf(read: DlaRead): string[] {
  const out: string[] = [];
  const b = benefitName(read);
  if (read.verdict === "pip") {
    out.push("PIP is claimed by phone first; the form comes after. It's scored on activities rather than compared with other people the same age.");
    out.push("A young person who can't manage their own claim can have an appointee, usually a parent, to deal with it for them.");
    out.push("Carer's Allowance for the parent carries on as long as the young person gets the daily living part of PIP, or the middle or highest care rate of DLA.");
    return out;
  }
  out.push(`${b} isn't counted as income for Universal Credit or anything else, isn't taxed, and is paid to the parent to spend on anything.`);
  if (read.verdict === "award" && read.uc === "yes")
    out.push("Report the award in your Universal Credit journal the day the letter comes. The disabled child addition, the carer element and the benefit cap exemption all hang on it, and they don't appear on their own.");
  if (read.verdict === "award" && read.uc !== "yes")
    out.push("If you're on a low income, check Universal Credit: a child on DLA adds a disabled child amount, and caring adds a carer amount. The Universal Credit tools on this site work out what's waiting.");
  if ((read.care === "middle" || read.care === "highest") && read.carer === "yes")
    out.push(`Carer's Allowance or the UC carer element needs 35 hours a week of caring, which counts time at night and everything you do for ${kid(read)}, not time at school.`);
  if (read.care === "lowest" && read.carer === "yes")
    out.push("Carer's Allowance needs the middle or highest care rate. If nights are hard, say so: it can be the difference.");
  if (!atLeast5(read.band) && read.verdict === "award")
    out.push(
      atLeast3(read.band)
        ? "The lower mobility rate can start at 5. It isn't added on its own: ask for it, by reporting a change, near the fifth birthday."
        : "Mobility can start at 3 (the higher rate, for walking difficulties) or 5 (the lower rate, for supervision outdoors). Ask for it then; it isn't added on its own.",
    );
  out.push("Awards are usually for a fixed period. A renewal form comes months before the end; return it on time, describing the child as they are now.");
  out.push("If the decision is no, or a lower rate than you expected, ask for a mandatory reconsideration within one month of the letter. Many decisions change at that stage, and more at a tribunal.");
  out.push("Report a change if things get worse (nights, school breaking down, a new condition): the rate can go up. Things getting better can bring it down, so report that too.");
  if (read.where === "scotland")
    out.push(`In Scotland, Child Disability Payment from Social Security Scotland has replaced DLA for children: the same rates and a similar test, applied for on mygov.scot or by phone (${SCOT_LINE}). There are no face-to-face assessments, and they'll gather supporting information if you ask. It can continue to 18.`);
  if (read.where === "ni")
    out.push(`In Northern Ireland, DLA for children is run by the Department for Communities, with the same rates and rules. Call ${NI_LINE} for the form.`);
  out.push("Contact, the charity for families with disabled children, runs a free helpline (0808 808 3555) and helps with the form; so do Citizens Advice and many local parent carer forums.");
  return out;
}

/* ---------------------------------------------------------------- dates -- */

export type DateLine = { on: string; title: string; body: string };

function birthday(dob: string, years: number): string {
  if (!isISODate(dob)) return "";
  const [y, m, d] = dob.split("-").map(Number);
  const t = new Date(Date.UTC(y + years, m - 1, d));
  return t.toISOString().slice(0, 10);
}

export function remindersOf(read: DlaRead, today: string): DateLine[] {
  const out: DateLine[] = [];
  const k = read.name ? `${read.name}'s ` : "";
  const live = read.verdict === "award" || read.verdict === "borderline";
  if (live && !read.renewal) {
    out.push({
      on: today,
      title: read.where === "scotland" ? `Apply for ${k}Child Disability Payment` : `Call for ${k}DLA form`,
      body:
        read.where === "scotland"
          ? `Apply on mygov.scot or call ${SCOT_LINE}. The claim date is the day you start.`
          : `Call ${read.where === "ni" ? NI_LINE : HELPLINE} and ask for the DLA for children form. The claim starts today, if it's back within six weeks.`,
    });
    if (!read.terminal)
      out.push({
        on: addDaysISO(today, 1),
        title: "Start the week's diary",
        body: "Every time you step in, day and night, and for how long. Then write the form from it, against a child the same age.",
      });
    if (!read.terminal && !young(read.band)) out.push({
      on: addDaysISO(today, 7),
      title: "Ask the school or nursery for a few lines",
      body: "The SENCo, teacher or key worker: what extra help they give compared with the rest of the class.",
    });
    if (read.where !== "scotland")
      out.push({
        on: addDaysISO(today, RETURN_DAYS - 7),
        title: "Post the form this week",
        body: `Photocopy it first. It has to arrive by ${letterDate(read.returnBy)} to keep the claim date. Don't wait for letters that haven't come.`,
      });
    out.push({
      on: addDaysISO(today, RETURN_DAYS + 70),
      title: "Chase the decision if nothing has come",
      body: `Call ${read.where === "scotland" ? SCOT_LINE : read.where === "ni" ? NI_LINE : HELPLINE}. When the award comes, use it the same week${read.uc === "yes" ? ": your UC journal" : ""}${read.carer === "yes" ? ", Carer's Allowance" : ""}${read.mob === "higher" ? ", the Blue Badge" : ""}.`,
    });
  }
  if (read.dob && read.verdict !== "pip") {
    const three = birthday(read.dob, 3);
    const five = birthday(read.dob, 5);
    const sixteen = birthday(read.dob, 16);
    if (three && (read.walking === "cannot" || read.walking === "limited" || read.walking === "sight" || read.walking === "deafblind" || read.outdoors === "behaviour"))
      out.push({
        on: addDaysISO(three, -30),
        title: `${k || "Their "}3rd birthday: the higher mobility rate`,
        body: "The higher mobility rate can be paid from 3. Report a change and ask for it; it isn't added on its own.",
      });
    if (five && (read.outdoors === "guidance" || read.outdoors === "behaviour"))
      out.push({
        on: addDaysISO(five, -30),
        title: `${k || "Their "}5th birthday: the lower mobility rate`,
        body: "The lower mobility rate can be paid from 5, for needing someone with them outdoors. Report a change and ask for it.",
      });
    if (sixteen && read.where !== "scotland")
      out.push({
        on: addDaysISO(sixteen, -60),
        title: `${k || "Their "}16th birthday: PIP is coming`,
        body: "The DWP writes about PIP around 16. Return the PIP form on time and the DLA carries on until the decision. Decide who will act for them if they can't manage it.",
      });
  }
  return out.filter((d) => isISODate(d.on) && d.on >= today).sort((a, b) => (a.on < b.on ? -1 : a.on > b.on ? 1 : 0));
}

/* ------------------------------------------------------------- messages -- */

export type Message = { id: string; title: string; note: string; text: string };

export function messagesOf(read: DlaRead): Message[] {
  const out: Message[] = [];
  const live = read.verdict === "award" || read.verdict === "borderline";
  if (!live) return out;
  const k = read.name || "[child's name]";
  if (!read.renewal && read.where !== "scotland") {
    out.push({
      id: "call",
      title: "Calling for the form",
      note: `The DLA helpline is ${read.where === "ni" ? NI_LINE : HELPLINE}. Ringing for the form, rather than printing it, fixes the claim date as the day of the call.`,
      text: `Hello, I'd like to claim Disability Living Allowance for my child${read.terminal ? " under the special rules. A [doctor / nurse] is completing form SR1" : ""}.

Please send the claim form, and note today's date as the date of claim.

My name: [your name]
My National Insurance number: [number]
Child's name: ${k}
Child's date of birth: [date]
Address: [address]

Please tell me the date the form must be back by.`,
    });
  }
  if (!read.terminal && !young(read.band))
    out.push({
      id: "school",
      title: "To the school or nursery: a few lines for the form",
      note: "Teachers see your child beside 30 others the same age, which is exactly the comparison the DWP makes. A short letter, or the 'someone who knows them' page, is worth more than a diagnosis letter.",
      text: `Dear [teacher / SENCo],

I'm claiming ${longName(read)} for ${k}. The test is how much more help ${k} needs than other children of the same age, and you see that every day.

Could you write a few lines (or fill in the enclosed page of the form) describing the extra support ${k} needs at school compared with the rest of the class? For example: ${read.needs.length ? read.needs.slice(0, 4).map((n) => NEEDS.find((x) => x.id === n)!.label.toLowerCase()).join("; ") : "[what]"}; how often staff step in, and what happens without it.

I need to send the form by ${read.where === "scotland" ? "[date]" : letterDate(read.returnBy)}, so a short note by [date] would be ideal. Thank you.

[Your name]`,
    });
  if (!read.terminal)
    out.push({
      id: "gp",
      title: "To the consultant, therapist or GP",
      note: "Not required, and don't hold the form back for it. A letter that says what your child needs help with, not only the diagnosis, helps. Some surgeries charge.",
      text: `Dear [name],

I'm claiming ${longName(read)} for ${k} (date of birth [date]). Could you write a short letter describing how ${k}'s condition affects the care and supervision they need, compared with other children of the same age? In particular:

${read.needs.length ? read.needs.map((n) => `- ${NEEDS.find((x) => x.id === n)!.label}`).join("\n") : "- [what]"}${read.nightMet ? "\n- Help needed at night" : ""}${read.mob ? "\n- Walking, or safety out of doors" : ""}

The claim turns on the help needed more than the diagnosis. Thank you.

[Your name]`,
    });
  if (read.verdict === "award" && read.uc === "yes")
    out.push({
      id: "uc",
      title: "To your Universal Credit journal, the day it's awarded",
      note: "Nothing is added until you report it. Attach a photo of the award letter.",
      text: `I've been awarded Disability Living Allowance for my child ${k} from [date]: ${ratesPhrase(read)} (letter attached).

Please add the disabled child element${read.care === "highest" ? " at the higher rate" : ""} from the start of the award${(read.care === "middle" || read.care === "highest") && read.carer === "yes" ? ", and the carer element: I care for them for 35 hours a week or more" : ""}. Please also confirm that the benefit cap no longer applies.

Thank you.`,
    });
  return out;
}

export function keepList(read: DlaRead): string[] {
  const out = [
    "A photocopy or photos of every page of the form, and the day you posted it.",
    "The date of the call that started the claim.",
    "The week's diary, the school's letter, and copies of reports you sent.",
    "The award letter: it's the key to everything else, and its end date is when the renewal comes.",
  ];
  if (read.uc === "yes") out.push("A screenshot of the journal message reporting the award.");
  return out;
}

export function dlaRule(read: DlaRead): string {
  if (read.verdict === "pip") return "I return the PIP form on time, and the DLA carries on until the decision.";
  if (read.verdict === "wait") return "I claim as the three months near, and write what's beyond any baby's needs.";
  if (read.verdict === "unlikely") return "I come back when nights, school or safety get harder.";
  if (read.terminal) return "I claim today under the special rules and send it without waiting for the doctor's form.";
  if (read.renewal) return "I describe them as they are now, against a child the same age, and send it back on time.";
  return "I call for the form today, keep a week's diary, and write every answer as the difference from a child the same age.";
}

export function dlaSummary(read: DlaRead, today = todayISO()): string {
  const lines = [`${longName(read)} for a child: ${dlaHeadline(read)}`, "", dlaBody(read), ""];
  if (read.unlocks.length) {
    lines.push("What it opens:");
    for (const u of read.unlocks) lines.push(`- ${u.label}${u.value ? ` (about ${money(u.value)} a year${u.counted ? "" : ", not counted"})` : ""}: ${u.note}`);
    lines.push("");
  }
  const drafts = draftsOf(read);
  if (drafts.length) {
    lines.push("Draft answers for the form (fill in the brackets):", "");
    for (const d of drafts) lines.push(`## ${d.title}`, d.text, "");
  }
  if (read.verdict === "award" || read.verdict === "borderline") {
    lines.push("Writing the form:");
    for (const r of formRules(read)) lines.push(`- ${r}`);
    lines.push("");
  }
  lines.push("Worth knowing:");
  for (const c of checksOf(read)) lines.push(`- ${c}`);
  lines.push("");
  const rem = remindersOf(read, today);
  if (rem.length) {
    lines.push("Dates:");
    for (const d of rem) lines.push(`- ${letterDate(d.on)}: ${d.title}. ${d.body}`);
    lines.push("");
  }
  lines.push(
    `Rule: ${dlaRule(read)}`,
    "",
    `2026/27 rates: care ${pounds2(CARE_LOWEST)} / ${pounds2(CARE_MIDDLE)} / ${pounds2(CARE_HIGHEST)}; mobility ${pounds2(MOB_LOWER)} / ${pounds2(MOB_HIGHER)}. From https://bettereveryday.vercel.app/dla. A judgement from what you entered, not advice; the DWP decides.`,
  );
  return lines.join("\n");
}

/* -------------------------------------------------------------- parsing -- */

const WHERES: Exclude<Where, "">[] = ["ew", "scotland", "ni"];
const BANDS: Exclude<Band, "">[] = ["newborn", "baby", "3-4", "5-7", "8-11", "12-15", "16"];
const DURATIONS: Exclude<Duration, "">[] = ["under3", "over3", "terminal"];
const CURRENTS: Exclude<Current, "">[] = ["none", "refused", "renewal"];
const DAYFREQS: Exclude<DayFreq, "">[] = ["little", "hour", "several", "throughout"];
const NIGHTS: Exclude<Night, "">[] = ["none", "short", "repeated", "prolonged", "watch"];
const WALKINGS: Exclude<Walking, "">[] = ["fine", "limited", "cannot", "sight", "deafblind"];
const OUTDOORS: Exclude<Outdoors, "">[] = ["fine", "guidance", "behaviour"];
const UCS: Exclude<Uc, "">[] = ["yes", "no", "unsure"];
const CARERS: Exclude<Carer, "">[] = ["yes", "no"];
const EARNS: Exclude<Earns, "">[] = ["under", "over"];
const NEED_IDS = NEEDS.map((n) => n.id);

function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}

function str(v: unknown, max = 20): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

export function parseDlaInputs(raw: unknown): DlaInputs {
  if (!raw || typeof raw !== "object") return BLANK_DLA;
  const v = raw as Record<string, unknown>;
  const needs = Array.isArray(v.needs) ? NEED_IDS.filter((id) => (v.needs as unknown[]).includes(id)) : [];
  const dob = str(v.dob, 10);
  return {
    where: oneOf(v.where, WHERES),
    name: str(v.name, 30),
    band: oneOf(v.band, BANDS),
    dob: isISODate(dob) ? dob : "",
    duration: oneOf(v.duration, DURATIONS),
    current: oneOf(v.current, CURRENTS),
    needs,
    dayFreq: oneOf(v.dayFreq, DAYFREQS),
    night: oneOf(v.night, NIGHTS),
    walking: oneOf(v.walking, WALKINGS),
    outdoors: oneOf(v.outdoors, OUTDOORS),
    uc: oneOf(v.uc, UCS),
    carer: oneOf(v.carer, CARERS),
    earns: oneOf(v.earns, EARNS),
  };
}

/**
 * The worked example: Rowan is 7 and on the waiting list for an autism
 * assessment. Rowan still has toilet accidents, needs dressing, eats five
 * foods, has meltdowns most days, bolts near roads and wakes two or three
 * times a night. The family is on Universal Credit; one parent cut their hours
 * to nothing to manage it. Asked how Rowan is, the answer is "fine, that's
 * just Rowan".
 */
export function dlaExample(): DlaInputs {
  return {
    ...BLANK_DLA,
    where: "ew",
    name: "Rowan",
    band: "5-7",
    duration: "over3",
    current: "none",
    needs: ["personal", "eating", "danger", "behaviour"],
    dayFreq: "throughout",
    night: "repeated",
    walking: "fine",
    outdoors: "guidance",
    uc: "yes",
    carer: "yes",
    earns: "under",
  };
}
