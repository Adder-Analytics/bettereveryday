/**
 * The read behind "Hit a Pothole" (/pothole).
 *
 * A dark January evening, a B-road, a bang. Next morning the front tyre is
 * flat and the alloy is cracked: £386 at the tyre place. The council's claim
 * form is easy to find. Three months later the answer comes back: "the
 * council has a reasonable system of inspection and was not aware of the
 * defect, so under section 58 of the Highways Act 1980 we are not liable."
 *
 * That letter is the most common answer there is. Councils pay roughly one
 * claim in five (Confused.com FOI, 2025: 19%; a BBC FOI over five years: 24%),
 * and of the claims nine councils refused in 2024, 74% were refused on the
 * ground that the council didn't know about the hole (RAC FOI). So the claim
 * is mostly decided by one question, and it isn't "was the pothole bad?". It
 * is: what did they know, and when?
 *
 *   - England and Wales. Section 41 of the Highways Act 1980 makes the highway
 *     authority maintain the road. Section 58 gives it a defence if it proves
 *     it took reasonable care to keep that stretch of road safe. The burden
 *     is on the authority, and it's about the stretch of road, not the network
 *     as a whole. In practice the defence is its own records: the inspection
 *     policy, the inspections actually done there, the defect reports it had,
 *     and how fast it acted on them.
 *   - The records are the claimant's evidence too. Three things beat the
 *     defence: an inspection that was overdue by the council's own policy; a
 *     report of the defect that wasn't acted on within the council's own
 *     response time; or a defect that was seen at an inspection, big enough
 *     to need repair, and not marked or not fixed. A hole that appeared after
 *     a timely inspection, and that nobody reported, usually loses.
 *   - So the records are asked for at the start, not after the refusal: under
 *     the Freedom of Information Act 2000 or the Environmental Information
 *     Regulations 2004 (20 working days to answer), sent to the council's
 *     information team alongside the claim.
 *   - Scotland: there's no section 58. A claim is in negligence (the Roads
 *     (Scotland) Act 1984 sets the duty to maintain), so it's for the
 *     claimant to show the authority knew or ought to have known and didn't
 *     act in reasonable time. The same records are how you show it. FOISA or
 *     the Scottish EIR, 20 working days.
 *   - Northern Ireland: all public roads are DfI Roads; claims go to its
 *     Claims Unit, which checks its inspection and repair records. The
 *     average decision on property damage takes about six months.
 *   - Who: the local council (in two-tier England, the county council, not
 *     the district); National Highways for motorways and most major A roads
 *     in England; the Welsh Government's trunk road agents in Wales; Transport
 *     Scotland's operating companies for Scottish trunk roads; TfL for London
 *     red routes. A private road or car park isn't covered by any of this.
 *   - Time: six years for damage to property in England, Wales and Northern
 *     Ireland (Limitation Act 1980 s.2; Limitation (NI) Order 1989); five in
 *     Scotland (prescription). Three years for personal injury everywhere.
 *     The practical clock is shorter: the hole gets filled, and the evidence
 *     with it.
 *   - Court: in England and Wales a claim of £10,000 or less goes to the
 *     small claims track, where the loser doesn't pay the other side's
 *     lawyers. The issue fee is added to the claim and paid back if you win.
 *     Scotland: simple procedure up to £5,000. Northern Ireland: small claims
 *     up to £5,000.
 *
 * The read, checked in order:
 *   1. "private" — a private road or car park: the owner, not the council.
 *   2. "injury"  — someone was hurt: three years, a solicitor, and the evidence.
 *   3. "late"    — past the time limit.
 *   4. "claim"   — not claimed: the claim and the records request, together.
 *   5. "wait"    — claimed, inside the three months most councils take.
 *   6. "chase"   — claimed, three months or more and nothing.
 *   7. "records" — refused, and the records aren't in yet: ask for them.
 *   8. "offer"   — they offered less than it cost.
 *   9. "court"   — the records show a gap: a letter before claim.
 *  10. "sound"   — the records look like a sound defence: weigh it.
 *
 * Not legal advice. Pure data and functions, no React, so the read can be
 * checked by a script.
 */

import { formatMoney, parseMoney } from "./worth";
import { actDate, addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";
import { addWorkingDaysISO, daysBetween } from "./repairs";

export { actDate, isISODate, todayISO };

export type Nation = "" | "england" | "wales" | "scotland" | "ni";
export type Road = "" | "local" | "major" | "private" | "unsure";
export type Hit = "" | "car" | "motorbike" | "bike" | "foot";
export type Depth = "" | "lt40" | "40to50" | "gt50" | "unknown";
/** Did anyone know about it before you hit it? */
export type Known = "" | "reported" | "old" | "new" | "unknown";
export type Stage = "" | "none" | "waiting" | "refused" | "offer";
/** The reason they gave for refusing. */
export type Why = "" | "s58" | "minor" | "notours" | "proof" | "other";
export type Records = "" | "none" | "asked" | "back";
/** How often their own policy says that road is inspected. */
export type Policy = "" | "1m" | "3m" | "4m" | "6m" | "12m" | "unknown";
/** What the last inspection before the incident recorded about it. */
export type Seen = "" | "no" | "noted" | "marked" | "unknown";
/** Their own response time for a defect like this. */
export type FixWithin = "" | "1d" | "5d" | "28d" | "unknown";

export type Evidence = {
  photoHole: boolean;
  scale: boolean;
  photoDamage: boolean;
  spot: boolean;
  bill: boolean;
  mechanic: boolean;
  witness: boolean;
};

export type PotholeInputs = {
  /** Where: "Mill Lane, outside no. 14, heading north". */
  place: string;
  /** The council or authority, as typed. */
  council: string;
  nation: Nation;
  road: Road;
  hit: Hit;
  hurt: boolean;
  /** ISO date it happened. */
  on: string;
  /** Repair cost, as typed. */
  cost: string;
  depth: Depth;
  evidence: Evidence;
  known: Known;
  /** ISO date of the earliest report you know of, before the incident. */
  reportedOn: string;
  stage: Stage;
  claimedOn: string;
  why: Why;
  /** What they offered, as typed. */
  offer: string;
  records: Records;
  recordsOn: string;
  policy: Policy;
  /** ISO date of the last inspection before the incident. */
  lastInspected: string;
  seen: Seen;
  fixWithin: FixWithin;
};

export const BLANK_EVIDENCE: Evidence = {
  photoHole: false,
  scale: false,
  photoDamage: false,
  spot: false,
  bill: false,
  mechanic: false,
  witness: false,
};

export const BLANK_POTHOLE: PotholeInputs = {
  place: "",
  council: "",
  nation: "",
  road: "",
  hit: "",
  hurt: false,
  on: "",
  cost: "",
  depth: "",
  evidence: BLANK_EVIDENCE,
  known: "",
  reportedOn: "",
  stage: "",
  claimedOn: "",
  why: "",
  offer: "",
  records: "",
  recordsOn: "",
  policy: "",
  lastInspected: "",
  seen: "",
  fixWithin: "",
};

/** Most councils say they decide a claim within about three months. */
export const DECIDE_DAYS = 90;
/** An FOI or EIR request is answered within 20 working days. */
export const FOI_WD = 20;
/** Days to answer a letter before claim. */
export const LBC_DAYS = 30;
/** Small claims limit, England and Wales. */
export const SMALL_EW = 10000;
/** Simple procedure (Scotland) and small claims (NI) limit. */
export const SMALL_SC_NI = 5000;
/** The depth many councils use as the point a carriageway pothole needs repair. */
export const USUAL_DEPTH_MM = 40;

export const POLICY_MONTHS: Record<Exclude<Policy, "" | "unknown">, number> = {
  "1m": 1,
  "3m": 3,
  "4m": 4,
  "6m": 6,
  "12m": 12,
};

export const FIX_DAYS: Record<Exclude<FixWithin, "" | "unknown">, number> = {
  "1d": 1,
  "5d": 5,
  "28d": 28,
};

/** Small claims issue fees, England and Wales, as at 2026 (Civil Proceedings Fees Order 2008, Sch. 1). */
const ISSUE_BANDS: { upTo: number; fee: number }[] = [
  { upTo: 300, fee: 35 },
  { upTo: 500, fee: 50 },
  { upTo: 1000, fee: 70 },
  { upTo: 1500, fee: 80 },
  { upTo: 3000, fee: 115 },
  { upTo: 5000, fee: 205 },
];

/** Small claims hearing fees, England and Wales, as at 2026. */
const HEARING_BANDS: { upTo: number; fee: number }[] = [
  { upTo: 300, fee: 27 },
  { upTo: 500, fee: 59 },
  { upTo: 1000, fee: 85 },
  { upTo: 1500, fee: 123 },
  { upTo: 3000, fee: 181 },
];

/** The issue fee for a claim of this size in England and Wales. */
export function issueFee(amount: number): number {
  for (const b of ISSUE_BANDS) if (amount <= b.upTo) return b.fee;
  return Math.round(amount * 0.05);
}

/** The hearing fee, if it goes to a hearing. */
export function hearingFee(amount: number): number {
  for (const b of HEARING_BANDS) if (amount <= b.upTo) return b.fee;
  return 346;
}

export type GapStrength = "strong" | "some";
export type Gap = { strength: GapStrength; head: string; body: string; /** The same point, addressed to them, for the letter. */ letter: string };

export type PotholeKind = "private" | "injury" | "late" | "claim" | "wait" | "chase" | "records" | "offer" | "court" | "sound";

export type PotholeRead = {
  kind: PotholeKind;
  cost: number | null;
  offer: number | null;
  /** The time limit, as an ISO date. */
  limitBy: string;
  limitYears: number;
  /** Three months after the claim. */
  chaseOn: string;
  /** Twenty working days after the records request. */
  recordsDue: string;
  recordsLate: boolean;
  /** For "court": the reply date to put in the letter before claim. */
  replyBy: string;
  gaps: Gap[];
  /** What the records left out that the read needed. */
  missing: string[];
  /** Evidence still to get, in order. */
  toGet: string[];
  fee: number | null;
  hearing: number | null;
  /** Inspection due date by their policy, when computable. */
  dueBy: string;
  /** When a prior report's response time ran out, when computable. */
  fixBy: string;
};

export function costOf(inp: PotholeInputs): number | null {
  const n = parseMoney(inp.cost);
  return n !== null && n > 0 ? n : null;
}

function offerOf(inp: PotholeInputs): number | null {
  const n = parseMoney(inp.offer);
  return n !== null && n >= 0 ? n : null;
}

/** True when the read has what it needs. */
export function potholeReady(inp: PotholeInputs): boolean {
  if (!inp.nation || !inp.road || !inp.hit) return false;
  if (inp.road === "private") return true;
  if (!isISODate(inp.on)) return false;
  if (inp.hurt) return true;
  return Boolean(inp.stage);
}

export function limitYearsOf(inp: PotholeInputs): number {
  if (inp.hurt) return 3;
  return inp.nation === "scotland" ? 5 : 6;
}

/** The evidence still to get, most important first. */
export function evidenceToGet(inp: PotholeInputs): string[] {
  const e = inp.evidence;
  const out: string[] = [];
  if (!e.photoHole) out.push("Photos of the pothole itself, from close up and from far enough back to show where it is in the road.");
  if (!e.scale) out.push("A photo with a ruler or tape measure in it showing the depth, and one across it showing the width. A coin or a shoe helps if there's no ruler, but a measurement is what councils check against.");
  if (!e.spot) out.push("Exactly where: the road, the nearest house number or lamp post, which lane and which direction, and a pin on a map.");
  if (!e.photoDamage && inp.hit !== "foot") out.push("Photos of the damage: the tyre, the wheel, anything bent or cracked.");
  if (!e.bill && inp.hit !== "foot") out.push("A written quote or the invoice for the repair, itemised.");
  if (!e.mechanic && inp.hit !== "foot") out.push("A line from whoever fixed it saying the damage is consistent with hitting a pothole. Ask for it on the invoice.");
  if (!e.witness) out.push("The name and contact details of anyone who saw it, or dashcam footage, if there is any.");
  return out;
}

/** Look at what the records say against the council's own rules. */
export function findGaps(inp: PotholeInputs): { gaps: Gap[]; missing: string[]; dueBy: string; fixBy: string } {
  const gaps: Gap[] = [];
  const missing: string[] = [];
  let dueBy = "";
  let fixBy = "";
  const on = inp.on;

  // 1. Was an inspection overdue by their own policy?
  if (inp.policy && inp.policy !== "unknown" && isISODate(inp.lastInspected) && inp.lastInspected <= on) {
    dueBy = addMonthsISO(inp.lastInspected, POLICY_MONTHS[inp.policy]);
    if (dueBy < on) {
      const late = daysBetween(dueBy, on);
      gaps.push({
        strength: late > 14 ? "strong" : "some",
        head: "The inspection was overdue",
        body: `Their own policy is to inspect this road ${policyWords(inp.policy)}. The last inspection before ${letterDate(on)} was on ${letterDate(inp.lastInspected)}, so the next was due by ${letterDate(dueBy)}: ${weeksWords(late)} before you hit it. A defence built on a reasonable system of inspection is weak where the system wasn't followed.`,
        letter: `Your policy is to inspect this road ${policyWords(inp.policy)}. Your last inspection before ${letterDate(on)} was on ${letterDate(inp.lastInspected)}, so the next was due by ${letterDate(dueBy)}, ${weeksWords(late)} before the incident. It wasn't done.`,
      });
    }
  } else {
    if (!inp.policy || inp.policy === "unknown") missing.push("how often their policy says this road is inspected, and its category in their road hierarchy");
    if (!isISODate(inp.lastInspected)) missing.push("the date of the last inspection of this stretch before the incident, and what it recorded");
  }

  // 2. Was it reported, and not dealt with in their own time?
  if (isISODate(inp.reportedOn) && inp.reportedOn <= on) {
    if (inp.fixWithin && inp.fixWithin !== "unknown") {
      fixBy = addDaysISO(inp.reportedOn, FIX_DAYS[inp.fixWithin]);
      if (fixBy < on) {
        gaps.push({
          strength: "strong",
          head: "It was reported, and not fixed in their own time",
          body: `It was reported on ${letterDate(inp.reportedOn)}. Their own response time for a defect like this is ${fixWords(inp.fixWithin)}, which ran out on ${letterDate(fixBy)}, before ${letterDate(on)}. They can't say they didn't know.`,
          letter: `The defect was reported to you on ${letterDate(inp.reportedOn)}. Your own response time for a defect like this is ${fixWords(inp.fixWithin)}, which ran out on ${letterDate(fixBy)}. It was still unrepaired on ${letterDate(on)}.`,
        });
      } else {
        gaps.push({
          strength: "some",
          head: "It was reported, but only shortly before",
          body: `It was reported on ${letterDate(inp.reportedOn)}, and their response time of ${fixWords(inp.fixWithin)} hadn't run out by ${letterDate(on)}. They knew, but they'll say they were still within their own timescale. Ask how they categorised the report: if it was put in a slower category than its depth called for, that's the point.`,
          letter: `The defect was reported to you on ${letterDate(inp.reportedOn)}, before the incident. Please explain how that report was categorised, given the defect's depth, and why it wasn't made safe.`,
        });
      }
    } else {
      gaps.push({
        strength: "some",
        head: "It was reported before",
        body: `It was reported on ${letterDate(inp.reportedOn)}, ${weeksWords(daysBetween(inp.reportedOn, on))} before you hit it. Ask what their response time is for a defect of that size, and what they did with the report.`,
        letter: `The defect was reported to you on ${letterDate(inp.reportedOn)}, ${weeksWords(daysBetween(inp.reportedOn, on))} before the incident, and was still unrepaired.`,
      });
      missing.push("their response time for a defect of this size, and what they did with the earlier report");
    }
  } else if (inp.known === "reported") {
    missing.push("the earlier report: its date, and what they did with it (FixMyStreet or the council's own map often shows it)");
  }

  // 3. Seen at the last inspection, and not acted on?
  if (inp.seen === "marked") {
    gaps.push({
      strength: "strong",
      head: "It was found at an inspection, and not repaired",
      body: `Their own inspection recorded it as needing repair${isISODate(inp.lastInspected) ? ` on ${letterDate(inp.lastInspected)}` : ""}, and it was still there on ${letterDate(on)}. ${inp.fixWithin && inp.fixWithin !== "unknown" ? `Their response time is ${fixWords(inp.fixWithin)}. ` : ""}They knew, and the question is only why it wasn't fixed.`,
      letter: `Your own inspection${isISODate(inp.lastInspected) ? ` on ${letterDate(inp.lastInspected)}` : ""} recorded this defect as needing repair, and it was still unrepaired on ${letterDate(on)}.`,
    });
  } else if (inp.seen === "noted") {
    const deep = inp.depth === "gt50" || inp.depth === "40to50";
    gaps.push({
      strength: deep ? "strong" : "some",
      head: "It was seen at an inspection, and not marked for repair",
      body: deep
        ? `The inspection recorded the defect but didn't class it as needing repair. Your measurement puts it at ${depthWords(inp.depth)}, at or past the ${USUAL_DEPTH_MM}mm many councils use. Unless it grew a lot in between, an inspection that saw it and passed it wasn't done with reasonable care.`
        : "The inspection recorded the defect but didn't class it as needing repair. Whether that was reasonable turns on how deep it was then and now. A measured photo of the depth is the evidence that matters here.",
      letter: deep
        ? `Your inspection recorded this defect and didn't mark it for repair. It was ${depthWords(inp.depth)} when it caused the damage, at or past the depth at which defects are usually repaired.`
        : "Your inspection recorded this defect and didn't mark it for repair. Please explain how it was assessed.",
    });
  } else if (!inp.seen || inp.seen === "unknown") {
    missing.push("whether the last inspection recorded this defect, and how it was categorised");
  }

  return { gaps, missing, dueBy, fixBy };
}

export function readPothole(inp: PotholeInputs, today = todayISO()): PotholeRead | null {
  if (!potholeReady(inp)) return null;
  const cost = costOf(inp);
  const read: PotholeRead = {
    kind: "claim",
    cost,
    offer: offerOf(inp),
    limitBy: "",
    limitYears: limitYearsOf(inp),
    chaseOn: "",
    recordsDue: "",
    recordsLate: false,
    replyBy: addDaysISO(today, LBC_DAYS),
    gaps: [],
    missing: [],
    toGet: evidenceToGet(inp),
    fee: null,
    hearing: null,
    dueBy: "",
    fixBy: "",
  };
  if (inp.road === "private") {
    read.kind = "private";
    return read;
  }
  const on = inp.on > today ? today : inp.on;
  read.limitBy = addMonthsISO(on, read.limitYears * 12);
  if (cost !== null && (inp.nation === "england" || inp.nation === "wales") && cost <= SMALL_EW) {
    read.fee = issueFee(cost);
    read.hearing = hearingFee(cost);
  }
  const claimed = isISODate(inp.claimedOn) ? (inp.claimedOn > today ? today : inp.claimedOn) : "";
  if (claimed) read.chaseOn = addDaysISO(claimed, inp.nation === "ni" ? 182 : DECIDE_DAYS);
  if (isISODate(inp.recordsOn)) {
    read.recordsDue = addWorkingDaysISO(inp.recordsOn, FOI_WD);
    read.recordsLate = inp.records === "asked" && read.recordsDue < today;
  }

  if (inp.hurt) {
    read.kind = read.limitBy < today ? "late" : "injury";
    return read;
  }
  if (read.limitBy < today) {
    read.kind = "late";
    return read;
  }
  if (inp.stage === "none") {
    read.kind = "claim";
    return read;
  }
  if (inp.stage === "waiting") {
    read.kind = read.chaseOn && read.chaseOn <= today ? "chase" : "wait";
    return read;
  }
  if (inp.records === "back") {
    const g = findGaps(inp);
    read.gaps = g.gaps;
    read.missing = g.missing;
    read.dueBy = g.dueBy;
    read.fixBy = g.fixBy;
  }
  if (inp.stage === "offer") {
    read.kind = "offer";
    return read;
  }
  // Refused.
  if (inp.records !== "back") {
    read.kind = "records";
    return read;
  }
  read.kind = read.gaps.length > 0 || read.missing.length >= 2 ? "court" : "sound";
  return read;
}

function money(n: number): string {
  return formatMoney(n, "£");
}

function possessive(s: string): string {
  return /s$/i.test(s) ? `${s}'` : `${s}'s`;
}

function capital(s: string): string {
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}

export function policyWords(p: Policy): string {
  switch (p) {
    case "1m":
      return "every month";
    case "3m":
      return "every three months";
    case "4m":
      return "three times a year";
    case "6m":
      return "twice a year";
    case "12m":
      return "once a year";
    default:
      return "on a set cycle";
  }
}

export function fixWords(f: FixWithin): string {
  switch (f) {
    case "1d":
      return "24 hours";
    case "5d":
      return "five days";
    case "28d":
      return "28 days";
    default:
      return "their set time";
  }
}

export function depthWords(d: Depth): string {
  switch (d) {
    case "lt40":
      return "under 40mm deep";
    case "40to50":
      return "40 to 50mm deep";
    case "gt50":
      return "over 50mm deep";
    default:
      return "";
  }
}

function weeksWords(days: number): string {
  if (days < 14) return `${days} day${days === 1 ? "" : "s"}`;
  if (days < 70) return `${Math.round(days / 7)} weeks`;
  return `about ${Math.round(days / 30.4)} months`;
}

function hitWords(h: Hit): string {
  switch (h) {
    case "car":
      return "my car";
    case "motorbike":
      return "my motorbike";
    case "bike":
      return "my bicycle";
    default:
      return "";
  }
}

/** Who to claim from, in a sentence. */
export function whoWords(inp: PotholeInputs): string {
  if (inp.nation === "ni") return "DfI Roads, through its Claims Unit (nidirect has the online form). It looks after every public road in Northern Ireland.";
  if (inp.road === "major") {
    switch (inp.nation) {
      case "england":
        return "National Highways, if it's a motorway or a major A road it runs (its map shows which). A London red route is TfL. Everything else is the council.";
      case "wales":
        return "The Welsh Government's trunk road agent for motorways and trunk A roads (North and Mid Wales, or South Wales). Other roads are the council.";
      case "scotland":
        return "Transport Scotland's operating company for that stretch of trunk road or motorway (Transport Scotland's site says which). Other roads are the council.";
      default:
        return "The authority that runs that road.";
    }
  }
  if (inp.nation === "england") return "The council that's the highway authority: in a two-tier area that's the county council, not the district or borough. London boroughs and unitary councils are their own. Most have an online claim form.";
  return "The local council, which is the highway authority for most roads. Most have an online claim form.";
}

function authority(inp: PotholeInputs): string {
  const c = inp.council.trim();
  if (c) return c;
  if (inp.nation === "ni") return "DfI Roads";
  if (inp.road === "major" && inp.nation === "england") return "National Highways";
  if (inp.road === "major" && inp.nation === "wales") return "the trunk road agent";
  if (inp.road === "major" && inp.nation === "scotland") return "the trunk road operator";
  return "the council";
}

function lawLine(inp: PotholeInputs): string {
  if (inp.nation === "scotland") return "As the roads authority, you're under a duty to manage and maintain this road (Roads (Scotland) Act 1984, section 1).";
  if (inp.nation === "ni") return "As the roads authority, you're under a duty to maintain this road (Roads (Northern Ireland) Order 1993, article 8).";
  return "As the highway authority, you're under a duty to maintain this road (Highways Act 1980, section 41).";
}

function eventLine(inp: PotholeInputs): string {
  const where = inp.place.trim() || "[road, nearest house number or lamp post, which lane and direction]";
  const what = inp.hit === "foot" ? "I tripped on a defect in the" : `${hitWords(inp.hit)} hit a pothole in the`;
  const surface = inp.hit === "foot" ? "footway" : "carriageway";
  return `On ${isISODate(inp.on) ? letterDate(inp.on) : "[date]"} at about [time], ${what} ${surface} at ${where}.`;
}

function depthLine(inp: PotholeInputs): string {
  const d = depthWords(inp.depth);
  if (d) return `The defect is about [width] wide and ${d}; my photos show it with a measure.`;
  return "The defect is about [width] wide and [depth] deep; my photos show it with a measure.";
}

function knownLine(inp: PotholeInputs): string {
  if (isISODate(inp.reportedOn)) return `The defect was reported before the incident, on ${letterDate(inp.reportedOn)}.`;
  if (inp.known === "reported") return "The defect had been reported before the incident [say where: FixMyStreet, the council's own reporting map, or by you].";
  if (inp.known === "old") return "The defect had clearly been there for some time: the edges were worn and the hole had spread [say what you saw, or who'll say it was there before].";
  return "";
}

function recordsAsk(inp: PotholeInputs): string[] {
  const from = isISODate(inp.on) ? letterDate(addMonthsISO(inp.on, -12)) : "[12 months before]";
  const to = isISODate(inp.on) ? letterDate(inp.on) : "[the date]";
  const area = inp.place.trim() || "[the location]";
  return [
    `the category of ${area} in your road hierarchy, and the inspection frequency your policy sets for it;`,
    `the record of every safety inspection of that stretch from ${from} to ${to}, with what each recorded;`,
    "every report or complaint about a defect at or near that location in the same period, with its date, how it was categorised and what was done;",
    "any repair orders or works there in that period, and when they were completed;",
    "your intervention levels and response times for carriageway and footway defects, as in force at the time.",
  ];
}

/** The claim: for the council's form, or by email. */
export function claimMessage(inp: PotholeInputs, read: PotholeRead): string {
  const lines: string[] = [];
  lines.push(`Claim for ${inp.hit === "foot" ? "injury" : "damage"} caused by a road defect`);
  lines.push("");
  lines.push(eventLine(inp));
  lines.push(depthLine(inp));
  const kl = knownLine(inp);
  if (kl) lines.push(kl);
  lines.push("");
  if (inp.hit !== "foot") {
    lines.push(
      read.cost !== null
        ? `The damage costs ${money(read.cost)} to repair (${inp.evidence.bill ? "invoice" : "quote"} attached). [List it: tyre, wheel, tracking, and so on.]`
        : "The repair costs £[amount] (invoice or quote attached). [List it: tyre, wheel, tracking, and so on.]",
    );
    lines.push("");
  }
  lines.push(`${lawLine(inp)} I'm claiming ${read.cost !== null ? money(read.cost) : "the cost of repair"}${inp.hit === "car" || inp.hit === "motorbike" ? ", vehicle registration [reg]" : ""}.`);
  lines.push("");
  lines.push("Attached: photos of the defect with a measure, photos of the damage, and the repair invoice or quote.");
  lines.push("");
  lines.push("Please keep all inspection, defect-report and repair records for this location: I've asked for them separately, and if this isn't settled they'll be needed.");
  lines.push("");
  lines.push("Thank you,");
  lines.push("[your name, address, phone and email]");
  return lines.join("\n");
}

/** The FOI or EIR request for the records, sent to the information team. */
export function recordsMessage(inp: PotholeInputs): string {
  const lines: string[] = [];
  const law =
    inp.nation === "scotland"
      ? "the Environmental Information (Scotland) Regulations 2004, or the Freedom of Information (Scotland) Act 2002"
      : "the Environmental Information Regulations 2004, or the Freedom of Information Act 2000";
  lines.push(`Request for information: road defect at ${inp.place.trim() || "[location]"}`);
  lines.push("");
  lines.push(`Under ${law}, please send me:`);
  lines.push("");
  recordsAsk(inp).forEach((l) => lines.push(`- ${l}`));
  lines.push("");
  lines.push(`This relates to an incident there on ${isISODate(inp.on) ? letterDate(inp.on) : "[date]"}. Copies by email are fine. If any part would take too long, please tell me which, so I can narrow it, and send the rest.`);
  lines.push("");
  lines.push("Thank you,");
  lines.push("[your name and email]");
  return lines.join("\n");
}

/** The letter before claim, when the records show a gap or weren't produced. */
export function lbcMessage(inp: PotholeInputs, read: PotholeRead, today = todayISO()): string {
  const who = authority(inp);
  const lines: string[] = [];
  lines.push(`Letter before claim${inp.claimedOn ? `: your reference [ref], my claim of ${letterDate(inp.claimedOn)}` : ""}`);
  lines.push("");
  lines.push(eventLine(inp));
  lines.push(`${capital(who)} refused my claim${inp.why === "s58" ? ", relying on section 58 of the Highways Act 1980" : inp.why === "minor" ? ", saying the defect wasn't dangerous" : ""}.`);
  lines.push("");
  if (inp.nation === "scotland" || inp.nation === "ni") {
    lines.push("Your own records show that you knew, or ought to have known, about this defect and didn't act in reasonable time:");
  } else {
    lines.push("Section 58 is a defence only if you prove you took reasonable care to secure that this part of the highway wasn't dangerous to traffic. Your own records don't show that:");
  }
  lines.push("");
  read.gaps.forEach((g) => lines.push(`- ${g.letter}`));
  if (read.missing.length) {
    lines.push(`- You haven't provided ${read.missing.join("; or ")}. Without them you can't show reasonable care for this stretch of road.`);
  }
  lines.push("");
  const total = read.cost !== null ? money(read.cost) : "£[amount]";
  lines.push(`I'm asking you to pay ${total} by ${letterDate(read.replyBy)}. If you don't, I intend to issue a claim in the ${inp.nation === "scotland" ? "sheriff court under simple procedure" : "county court"} for that sum plus interest and the court fee, without further notice.`);
  lines.push("");
  lines.push(`Sent ${letterDate(today)}.`);
  lines.push("[your name and address]");
  return lines.join("\n");
}

/** The reply to an offer: accept, or ask for the rest. */
export function offerMessage(inp: PotholeInputs, read: PotholeRead): string {
  const lines: string[] = [];
  const off = read.offer !== null ? money(read.offer) : "£[offer]";
  const total = read.cost !== null ? money(read.cost) : "£[amount]";
  lines.push(`Your offer of ${off} on my claim [ref]`);
  lines.push("");
  lines.push(`Thank you for your offer of ${off}. The repair cost ${total}, as the invoice I sent shows.`);
  if (read.gaps.length) {
    lines.push("");
    lines.push("Your own records show:");
    read.gaps.forEach((g) => lines.push(`- ${g.letter}`));
  }
  lines.push("");
  lines.push(`Please tell me how you've reached ${off}. If it's a deduction for wear (\"betterment\") on a tyre, please say how much tread you've assumed. I'd accept ${total} in full settlement, paid by ${letterDate(read.replyBy)}.`);
  lines.push("");
  lines.push("Thank you,");
  lines.push("[your name]");
  return lines.join("\n");
}

/** The chase, when three months have gone. */
export function chaseMessage(inp: PotholeInputs): string {
  const lines: string[] = [];
  lines.push(`My claim of ${isISODate(inp.claimedOn) ? letterDate(inp.claimedOn) : "[date]"}: road defect at ${inp.place.trim() || "[location]"}`);
  lines.push("");
  lines.push("I made this claim over three months ago and haven't had a decision. Please tell me within 14 days whether you accept it, and if you don't, the reason, with the inspection and defect records you're relying on.");
  lines.push("");
  lines.push("Thank you,");
  lines.push("[your name and claim reference]");
  return lines.join("\n");
}

/** The answer's headline: the words printed largest, and spoken. */
export function potholeHeadline(inp: PotholeInputs, read: PotholeRead): string {
  const who = authority(inp);
  const sum = read.cost !== null ? money(read.cost) : "the repair";
  switch (read.kind) {
    case "private":
      return "A private road isn't the council's. Claim from whoever owns it.";
    case "injury":
      return `Three years to claim for an injury. Get the evidence now, and free advice.`;
    case "late":
      return `Past the ${read.limitYears}-year limit. A court claim would almost certainly fail.`;
    case "claim":
      return `Claim ${sum} from ${who}, and ask for their records the same day.`;
    case "wait":
      return read.chaseOn ? `Most claims take up to three months. Chase on ${actDate(read.chaseOn)}.` : "Most claims take up to three months. Then chase.";
    case "chase":
      return "Three months and no decision. Chase it, and ask for the records.";
    case "records":
      return inp.why === "s58" ? "They say they didn't know. Ask what their records show." : "Before you argue, ask for their inspection records.";
    case "offer": {
      if (read.offer !== null && read.cost !== null && read.offer >= read.cost) return `They've offered the whole ${money(read.cost)}. Take it.`;
      if (read.gaps.some((g) => g.strength === "strong")) return "Their records show a gap. Ask for the rest.";
      return read.offer !== null ? `${money(read.offer)} is more than most claims get. Weigh it.` : "Weigh the offer against the odds.";
    }
    case "court": {
      const strong = read.gaps.filter((g) => g.strength === "strong").length;
      if (strong >= 2) return "Their own records show two gaps. Send a letter before claim.";
      if (strong === 1) return "Their own records show a gap. Send a letter before claim.";
      if (read.gaps.length) return "There's an arguable gap in their defence. Put it to them.";
      return "They haven't shown reasonable care. Put them to proof.";
    }
    case "sound":
      return "Their records look like a sound defence. Weigh it before you sue.";
  }
}

/** One paragraph under the headline: why this, in plain words. */
export function potholeBody(inp: PotholeInputs, read: PotholeRead): string {
  const who = authority(inp);
  const sc = inp.nation === "scotland";
  const ni = inp.nation === "ni";
  switch (read.kind) {
    case "private":
      return "Highway authorities only answer for public, adopted roads. A private road, an unadopted estate road, a supermarket or hospital car park, or a retail park belongs to someone else, and a claim is against them in ordinary negligence, often through their insurer. Ask the site's management who's responsible. If you're not sure whether a road is adopted, the council keeps a list of adopted highways and will tell you.";
    case "injury":
      return `For an injury the time limit is three years from the day it happened, so by ${letterDate(read.limitBy)}. Injury claims against a highway authority are fought hard and usually need a solicitor: most take them on a no-win, no-fee basis, and many give a free first view. What you can do now that no solicitor can do later: photograph the defect with a measure in the shot before it's filled, write down exactly where, get the names of anyone who saw it, and see a GP or go to A&E so the injury is recorded. Report the defect to ${who} too, so it gets fixed before it hurts someone else.`;
    case "late":
      return `Claims for damage have to be issued within ${read.limitYears} years${inp.hurt ? " (three for an injury)" : ""}, and this happened on ${letterDate(inp.on)}. ${capital(who)} can still pay if it chooses, so a polite claim costs nothing but a stamp, but don't spend a court fee on it.`;
    case "claim": {
      const ev = read.toGet.length ? " Get the evidence first if the hole is still there: once it's filled, a measured photo is the only proof of how deep it was." : "";
      const s = sc
        ? "In Scotland it's for you to show the council knew, or ought to have known, about the defect and didn't act in reasonable time."
        : ni
          ? "DfI Roads checks its own inspection and repair records before deciding, and decisions take about six months."
          : "Most refusals say the council had a reasonable system of inspection and didn't know about the hole (section 58 of the Highways Act). That's their defence to prove, and their own records are where it stands or falls.";
      return `Send the claim to ${who}, and the same day send a separate request for its inspection and defect records to its information team, which has 20 working days to answer. ${s} Asking now means the records arrive about when the decision does, instead of three months later.${ev} Report the defect too, if nobody has, and check FixMyStreet or the council's map for earlier reports of the same hole: a dated report from before your incident is the strongest thing you can have.`;
    }
    case "wait":
      return `Most councils say they decide within about three months${ni ? " (DfI Roads averages six)" : ""}; insurers handle many of them. Meanwhile, if you haven't, ask for the records now, so you're not starting from nothing if the answer is no.`;
    case "chase":
      return `It's been long enough to chase. The message below asks for a decision within 14 days, and for the records they're relying on if it's a no. If there's still nothing, a complaint through ${possessive(who)} complaints procedure is the next step${sc ? "" : ni ? "" : ", and the Local Government and Social Care Ombudsman can look at delay, though it won't decide whether they're liable"}. The time limit to go to court is ${letterDate(read.limitBy)}, so there's no rush beyond your own patience.`;
    case "records": {
      const late = read.recordsLate
        ? ` Your request was due an answer by ${letterDate(read.recordsDue)}. Ask for an internal review, and if that doesn't produce them, complain to the ${sc ? "Scottish Information Commissioner" : "Information Commissioner's Office"}.`
        : read.recordsDue
          ? ` They're due by ${letterDate(read.recordsDue)}.`
          : "";
      const why =
        inp.why === "minor"
          ? " If they said the hole was too shallow to be dangerous, ask for their intervention levels too: many councils use 40mm for a carriageway, but some use 50mm, and a measured photo answers it."
          : inp.why === "notours"
            ? " If they said the road isn't theirs, ask them to say whose it is: National Highways, a trunk road agent, or a private owner."
            : "";
      return `A refusal is the first answer, not the last. ${sc ? "In Scotland it's for you to show they knew or should have known." : "Under section 58 it's for them to prove they took reasonable care of that stretch of road, not for you to prove they didn't."} Either way, the proof is in their records: how often the road should be inspected, when it actually was, and what reports they had. Ask for them, then come back and enter what they show.${late}${why}`;
    }
    case "offer": {
      const share = read.offer !== null && read.cost !== null && read.cost > 0 ? Math.round((read.offer / read.cost) * 100) : null;
      const strong = read.gaps.some((g) => g.strength === "strong");
      return `${share !== null ? `That's ${share}% of the repair. ` : ""}Councils pay out on roughly one claim in five, so any offer is above the odds. Offers below the bill are usually a deduction for wear on a tyre (\"betterment\"), or a split because the evidence is thin. ${strong ? "Your records show a real gap in their defence, so it's reasonable to ask for the whole sum and say why." : "Ask how they reached the figure. If it's betterment on an old tyre, that's often fair; if there's no reason given, ask for the rest."}`;
    }
    case "court": {
      const fee = read.fee !== null ? ` The issue fee for ${money(read.cost ?? 0)} is ${money(read.fee)}, added to the claim and paid back if you win, and a hearing fee of ${money(read.hearing ?? 0)} if it gets that far. On a low income, ask for help with fees.` : "";
      const track = sc
        ? " In Scotland a claim up to £5,000 is simple procedure in the sheriff court."
        : ni
          ? " In Northern Ireland a claim up to £5,000 goes to the small claims court."
          : read.cost !== null && read.cost <= SMALL_EW
            ? " A claim of £10,000 or less goes to the small claims track, where you don't pay their lawyers if you lose, and there's free mediation first."
            : "";
      return `The letter below sets out what their own records show and gives them 30 days to pay. Some councils settle at this point, because a gap in their own records is hard to defend in front of a judge.${track}${fee} Keep everything: the claim, the refusal, the records, the photos and the invoice.`;
    }
    case "sound":
      return `On what you've entered, ${who} inspected on time, had no earlier report, and didn't see it at the last inspection. That's the shape of a defence that usually succeeds${sc || ni ? "" : " under section 58"}: a hole that opened between two proper inspections, and that nobody reported. A court claim${read.fee !== null ? ` would cost ${money(read.fee)} to issue` : " would cost a fee"}, with a real chance of losing. ${read.cost !== null ? `If the damage is well over your car insurance excess, a claim on your own policy may be the better route, though it can affect your premium. ` : ""}Reporting it now still helps the next person.`;
  }
}

/** What to do at the roadside, whatever happens with the claim. */
export function onTheDayLines(inp: PotholeInputs): string[] {
  const out = [
    "Only if it's safe: stop somewhere sensible, never in the carriageway, and photograph the hole with a measure across it and down into it. A shoe or coin is better than nothing.",
    "Note exactly where: road, nearest house number or lamp post, lane, direction. Drop a pin.",
    "Report the defect to the authority the same day. It's quick, it gets it fixed, and it's dated.",
    "Keep the damaged tyre or part until the claim is settled, and ask the garage to note on the invoice that the damage is consistent with a pothole.",
  ];
  if (inp.hit === "bike") out.splice(1, 0, "On a bike, photograph your bike and the line you were riding, and any lights you had on.");
  return out;
}

/** The standing rule: the reusable part. */
export function potholeRule(): string {
  return "My line for potholes: measure it before they fill it, report it the same day, and ask for the records with the claim, not after the refusal.";
}

/** The plain-text record. */
export function potholeSummary(inp: PotholeInputs, read: PotholeRead, today = todayISO()): string {
  const lines: string[] = [];
  if (inp.place.trim()) lines.push(capital(inp.place.trim()));
  lines.push(potholeHeadline(inp, read));
  lines.push("");
  lines.push(potholeBody(inp, read));
  if (read.gaps.length) {
    lines.push("");
    lines.push("What their records show:");
    read.gaps.forEach((g) => lines.push(`- ${g.head}: ${g.body}`));
  }
  const msgs = messagesFor(inp, read, today);
  msgs.forEach((m) => {
    lines.push("");
    lines.push(`${m.title}:`);
    lines.push(m.text);
  });
  if (read.limitBy && read.kind !== "private") {
    lines.push("");
    lines.push(`Time limit: ${letterDate(read.limitBy)}.`);
  }
  lines.push("");
  lines.push(potholeRule());
  return lines.join("\n");
}

export type Msg = { id: string; title: string; note: string; text: string };

/** The letters this read calls for, in the order to send them. */
export function messagesFor(inp: PotholeInputs, read: PotholeRead, today = todayISO()): Msg[] {
  const out: Msg[] = [];
  const who = authority(inp);
  switch (read.kind) {
    case "claim":
      out.push({ id: "claim", title: "The claim", note: `Use ${who}'s online claim form if it has one, and paste this into the description; otherwise email it. Fill in the square brackets.`, text: claimMessage(inp, read) });
      out.push({ id: "records", title: "The records request, sent the same day", note: "To the council's freedom of information address (search its name and \"FOI request\"), not the claims team. Keep the date.", text: recordsMessage(inp) });
      break;
    case "injury":
      out.push({ id: "records", title: "The records request", note: "Ask for these now, or give them to your solicitor. Either way, the sooner the better.", text: recordsMessage(inp) });
      break;
    case "wait":
      if (inp.records !== "asked" && inp.records !== "back") out.push({ id: "records", title: "The records request", note: "To the information team, not the claims team.", text: recordsMessage(inp) });
      break;
    case "chase":
      out.push({ id: "chase", title: "The chase", note: "Reply to their last email, or the claims address, so it's on the file.", text: chaseMessage(inp) });
      if (inp.records !== "asked" && inp.records !== "back") out.push({ id: "records", title: "The records request", note: "To the information team, not the claims team.", text: recordsMessage(inp) });
      break;
    case "records":
      if (inp.records !== "asked") out.push({ id: "records", title: "The records request", note: "To the council's freedom of information address, not the claims team. They have 20 working days.", text: recordsMessage(inp) });
      break;
    case "offer":
      out.push({ id: "offer", title: "Your reply to the offer", note: "Or accept it: there's no shame in taking money that most claims never see.", text: offerMessage(inp, read) });
      break;
    case "court":
      out.push({ id: "lbc", title: "The letter before claim", note: "To the claims team or the council's legal department, by email and post. Keep proof of sending.", text: lbcMessage(inp, read, today) });
      break;
    default:
      break;
  }
  return out;
}

const NATIONS: Nation[] = ["england", "wales", "scotland", "ni"];
const ROADS: Road[] = ["local", "major", "private", "unsure"];
const HITS: Hit[] = ["car", "motorbike", "bike", "foot"];
const DEPTHS: Depth[] = ["lt40", "40to50", "gt50", "unknown"];
const KNOWNS: Known[] = ["reported", "old", "new", "unknown"];
const STAGES: Stage[] = ["none", "waiting", "refused", "offer"];
const WHYS: Why[] = ["s58", "minor", "notours", "proof", "other"];
const RECORDS: Records[] = ["none", "asked", "back"];
const POLICIES: Policy[] = ["1m", "3m", "4m", "6m", "12m", "unknown"];
const SEENS: Seen[] = ["no", "noted", "marked", "unknown"];
const FIXES: FixWithin[] = ["1d", "5d", "28d", "unknown"];

function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}

function str(v: unknown, max = 200): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

function date(v: unknown): string {
  return typeof v === "string" && isISODate(v) ? v : "";
}

function parseEvidence(raw: unknown): Evidence {
  if (!raw || typeof raw !== "object") return BLANK_EVIDENCE;
  const v = raw as Record<string, unknown>;
  const out = { ...BLANK_EVIDENCE };
  (Object.keys(BLANK_EVIDENCE) as (keyof Evidence)[]).forEach((k) => {
    out[k] = v[k] === true;
  });
  return out;
}

/** Read stored inputs defensively: anything malformed falls back to blank. */
export function parsePotholeInputs(raw: unknown): PotholeInputs {
  if (!raw || typeof raw !== "object") return BLANK_POTHOLE;
  const v = raw as Record<string, unknown>;
  return {
    place: str(v.place, 160),
    council: str(v.council, 80),
    nation: oneOf(v.nation, NATIONS),
    road: oneOf(v.road, ROADS),
    hit: oneOf(v.hit, HITS),
    hurt: v.hurt === true,
    on: date(v.on),
    cost: str(v.cost, 20),
    depth: oneOf(v.depth, DEPTHS),
    evidence: parseEvidence(v.evidence),
    known: oneOf(v.known, KNOWNS),
    reportedOn: date(v.reportedOn),
    stage: oneOf(v.stage, STAGES),
    claimedOn: date(v.claimedOn),
    why: oneOf(v.why, WHYS),
    offer: str(v.offer, 20),
    records: oneOf(v.records, RECORDS),
    recordsOn: date(v.recordsOn),
    policy: oneOf(v.policy, POLICIES),
    lastInspected: date(v.lastInspected),
    seen: oneOf(v.seen, SEENS),
    fixWithin: oneOf(v.fixWithin, FIXES),
  };
}

/**
 * The worked example: Alex's front tyre and alloy, £386, on a B-road in
 * January. Refused under section 58; the records show an overdue inspection
 * and an earlier report that ran past the council's own 28 days.
 */
export function potholeExample(today = todayISO()): PotholeInputs {
  const on = addDaysISO(today, -110);
  return {
    ...BLANK_POTHOLE,
    place: "Mill Lane, by the lamp post outside no. 14, heading north",
    council: "the county council",
    nation: "england",
    road: "local",
    hit: "car",
    on,
    cost: "£386",
    depth: "gt50",
    evidence: { photoHole: true, scale: true, photoDamage: true, spot: true, bill: true, mechanic: true, witness: false },
    known: "reported",
    reportedOn: addDaysISO(on, -44),
    stage: "refused",
    claimedOn: addDaysISO(on, 3),
    why: "s58",
    records: "back",
    recordsOn: addDaysISO(on, 3),
    policy: "3m",
    lastInspected: addDaysISO(on, -131),
    seen: "no",
    fixWithin: "28d",
  };
}
