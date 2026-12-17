/**
 * The read behind "Insurance Claim Turned Down or Cut" (/insurance).
 *
 * A burglary, a leak, a crash, a cancelled trip, a vet's bill. You claim, and
 * a letter says no, or pays a fraction, or says the policy is void. It reads
 * like a verdict. It's a reason, and almost every reason an insurer gives has
 * its own legal or ombudsman test, most of which the insurer has to meet:
 *
 *   - "You didn't tell us something." The Consumer Insurance (Disclosure and
 *     Representations) Act 2012 (CIDRA, in force 6 April 2013, UK-wide). A
 *     consumer's only duty is to take reasonable care not to misrepresent when
 *     answering the insurer's questions; there's no duty to volunteer. The
 *     insurer has a remedy only if the answer was a "qualifying"
 *     misrepresentation: it would have refused the cover or offered different
 *     terms. Then the remedy depends on the state of mind (Schedule 1):
 *       deliberate or reckless (for the insurer to prove): void, refuse claims,
 *         usually keep the premiums;
 *       careless, would never have insured: void, refuse claims, return premiums;
 *       careless, would have added a term: treat the policy as if it had it;
 *       careless, would have charged more: pay the claim in proportion,
 *         premium charged ÷ premium it would have charged.
 *     The ombudsman's decisions apply this routinely, and reject "careless"
 *     cases recast as deliberate without evidence. Insurers still decline
 *     whole claims and cancel policies for careless answers.
 *   - "Wear and tear / gradual damage." An exclusion. The insurer has to show
 *     it applies; the policyholder has to show an insured event. Ask for the
 *     surveyor's or loss adjuster's report.
 *   - "It wasn't a storm." The ombudsman asks three questions: were there storm
 *     conditions on or around the date; is the damage consistent with what a
 *     storm does; were the storm conditions the main cause. A no to any one
 *     usually ends it; a storm that only exposed old wear often fails the third.
 *   - "You told us too late." Most ombudsman decisions expect the insurer to
 *     show the delay prejudiced it (it lost the chance to inspect, or the
 *     damage grew), not just that it was late.
 *   - "You broke a condition" (alarm not set, door not locked, home empty).
 *     Insurance Act 2015 s11 (consumer and business policies, from 12 August
 *     2016): a term aimed at one kind of loss can't defeat a claim for a
 *     different one, if you show that breaking it couldn't have increased the
 *     risk of the loss that actually happened.
 *   - "Underinsured." The ombudsman treats a too-low value as an answer to a
 *     question, so the same CIDRA questions decide it: was the question clear,
 *     was the answer careless, what would they have charged.
 *   - "Fraud or exaggeration." Insurance Act 2015 s12: a fraudulent claim
 *     loses the whole claim. The insurer has to prove it, with evidence.
 *   - Delay. ICOBS 8.1.1R: handle claims promptly and fairly, and don't
 *     unreasonably reject them. Insurance Act 2015 s13A (contracts from 4 May
 *     2017): pay within a reasonable time. A Which? FOI (2025/26) found the
 *     ombudsman upheld over half of home-insurance complaints about delays,
 *     and about a quarter about declined claims.
 *
 * The route is the same for all of them: complain in writing; the insurer has
 * 8 weeks (DISP 1.6); then the Financial Ombudsman Service, free, within 6
 * months of the final response (a final response that doesn't mention the 6
 * months doesn't start the clock). Award limit £455,000 for complaints
 * referred from 1 April 2026. For complaints referred from 1 January 2026 the
 * ombudsman's default interest on money wrongly withheld is the Bank of
 * England base rate plus 1 point, simple (it was 8%).
 *
 * UK law; not legal advice. Pure data and functions, no React, so the read can
 * be checked by a script.
 */

import { formatMoney, parseMoney } from "./worth";

export type Policy = "" | "home" | "car" | "travel" | "pet" | "gadget" | "life" | "other";
export type Outcome = "" | "declined" | "voided" | "cut" | "delay";
export type Reason =
  | ""
  | "misrep"
  | "wear"
  | "storm"
  | "late"
  | "condition"
  | "underinsured"
  | "excluded"
  | "value"
  | "fraud"
  | "none";
/** How the question was asked when you bought or renewed. */
export type Asked = "" | "clear" | "vague" | "notasked";
/** Your state of mind when you answered. */
export type Slip = "" | "honest" | "knew";
/** Could keeping to the condition have prevented this loss? */
export type Mattered = "" | "no" | "yes" | "unsure";
export type Stage = "" | "none" | "complained" | "final";

export type InsuranceInputs = {
  /** The insurer's name. */
  insurer: string;
  /** What the claim is for, in a few words: "the burglary", "the leak in the bathroom". */
  what: string;
  policy: Policy;
  outcome: Outcome;
  reason: Reason;
  asked: Asked;
  slip: Slip;
  /** The premium you paid, as typed. */
  premium: string;
  /** The premium the insurer says it would have charged, as typed. */
  higher: string;
  mattered: Mattered;
  /** What you claimed, as typed. */
  claim: string;
  /** What they've offered or paid, as typed. */
  offered: string;
  /** ISO date you made the claim. */
  claimedOn: string;
  stage: Stage;
  /** ISO date you complained. */
  complainedOn: string;
  /** ISO date of the final response letter. */
  finalOn: string;
  /** The final response mentioned the six-month limit for the ombudsman. */
  finalMentions6: boolean;
};

export const BLANK_INSURANCE: InsuranceInputs = {
  insurer: "",
  what: "",
  policy: "",
  outcome: "",
  reason: "",
  asked: "",
  slip: "",
  premium: "",
  higher: "",
  mattered: "",
  claim: "",
  offered: "",
  claimedOn: "",
  stage: "",
  complainedOn: "",
  finalOn: "",
  finalMentions6: true,
};

/** How the reason tends to fare, on the test, from what you've said. */
export type Strength = "strong" | "arguable" | "uphill";

/** Where the complaint is in the 8-week / 6-month scheme. */
export type InsKind =
  | "complain" // not complained yet
  | "wait" // complained, inside 8 weeks, no final response
  | "ombudsman" // 8 weeks passed, or final response inside 6 months
  | "late"; // final response over 6 months ago

export type Tile = { label: string; value: string; note: string };

export type Rung = { id: "insurer" | "final" | "ombudsman" | "court"; head: string; body: string; now: boolean };

export type InsuranceRead = {
  kind: InsKind;
  strength: Strength;
  /** Who has to prove the point that decides it. */
  onus: "insurer" | "you" | "both";
  /** The test, as questions. */
  test: string[];
  /** The test's name, for the eyebrow. */
  testName: string;
  /** Proportionate payment under CIDRA, when both premiums are known: 0–1. */
  share: number | null;
  /** The claim × share, when known. */
  proportionate: number | null;
  /** ISO date the 8 weeks end, from the complaint. "" when not complained. */
  eightWeeks: string;
  /** ISO date the 6 months end, from the final response. "" when none. */
  fosBy: string;
  /** Days since the claim was made, when known. */
  daysSinceClaim: number | null;
  tiles: Tile[];
  steps: string[];
  /** Honest weak points, so nothing in the letter is a surprise. */
  checks: string[];
  rungs: Rung[];
};

export const EIGHT_WEEKS_DAYS = 56;
export const FOS_MONTHS = 6;
export const FOS_AWARD_LIMIT = 455_000;
export const FOS_PHONE = "0800 023 4567";

export function todayISO(): string {
  return isoOf(new Date());
}

function isoOf(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function isISODate(s: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(new Date(`${s}T00:00:00`).getTime());
}

export function addDaysISO(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00`);
  if (!Number.isFinite(d.getTime())) return iso;
  d.setDate(d.getDate() + days);
  return isoOf(d);
}

export function addMonthsISO(iso: string, months: number): string {
  const d = new Date(`${iso}T00:00:00`);
  if (!Number.isFinite(d.getTime())) return iso;
  const day = d.getDate();
  d.setDate(1);
  d.setMonth(d.getMonth() + months);
  const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  d.setDate(Math.min(day, last));
  return isoOf(d);
}

function daysBetween(fromISO: string, toISO: string): number {
  const a = new Date(`${fromISO}T00:00:00`).getTime();
  const b = new Date(`${toISO}T00:00:00`).getTime();
  if (!Number.isFinite(a) || !Number.isFinite(b)) return 0;
  return Math.round((b - a) / 86_400_000);
}

/** "25 October 2026": a date for a letter. */
export function letterDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  if (!Number.isFinite(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

/** "Saturday 8 November 2026": a date to act on. */
export function actDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  if (!Number.isFinite(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

function money(raw: string): number | null {
  return parseMoney(raw);
}

function cur(inp: InsuranceInputs): string {
  for (const raw of [inp.claim, inp.offered, inp.premium, inp.higher]) {
    const m = raw.match(/[£$€]/);
    if (m) return m[0];
  }
  return "£";
}

function fmt(inp: InsuranceInputs, n: number): string {
  return formatMoney(n, cur(inp));
}

/** The reasons that make sense for this outcome and policy, in display order. */
export function reasonsFor(policy: Policy, outcome: Outcome): Reason[] {
  if (outcome === "delay") return [];
  if (outcome === "cut") {
    return policy === "home"
      ? ["value", "underinsured", "wear", "misrep", "excluded", "none"]
      : ["value", "underinsured", "misrep", "excluded", "none"];
  }
  const list: Reason[] = ["misrep", "excluded", "wear"];
  if (policy === "home") list.push("storm");
  list.push("late", "condition", "fraud", "none");
  if (outcome === "voided") return ["misrep", "fraud", "none"];
  return list;
}

/** True when the read has what it needs. */
export function insuranceReady(inp: InsuranceInputs): boolean {
  if (!inp.policy || !inp.outcome || !inp.stage) return false;
  if (inp.outcome !== "delay" && !inp.reason) return false;
  if (inp.outcome !== "delay" && !reasonsFor(inp.policy, inp.outcome).includes(inp.reason)) return false;
  return true;
}

/** The reason in play, with "delay" folded in. */
export function effectiveReason(inp: InsuranceInputs): Reason | "delay" {
  return inp.outcome === "delay" ? "delay" : inp.reason;
}

function misrepLike(inp: InsuranceInputs): boolean {
  const r = effectiveReason(inp);
  return r === "misrep" || r === "underinsured";
}

function strengthOf(inp: InsuranceInputs): Strength {
  switch (effectiveReason(inp)) {
    case "misrep":
    case "underinsured":
      if (inp.slip === "knew") return "uphill";
      if (inp.asked === "notasked" || inp.asked === "vague") return "strong";
      // A careless answer to a clear question: the claim usually survives in
      // part. Voiding the whole policy for it is the strong ground.
      return inp.outcome === "voided" || inp.outcome === "declined" ? "strong" : "arguable";
    case "condition":
      return inp.mattered === "no" ? "strong" : inp.mattered === "yes" ? "uphill" : "arguable";
    case "late":
      return "arguable";
    case "delay":
      return "strong";
    case "fraud":
      return "arguable";
    case "storm":
    case "wear":
    case "excluded":
    case "value":
    case "none":
    default:
      return "arguable";
  }
}

function onusOf(inp: InsuranceInputs): "insurer" | "you" | "both" {
  switch (effectiveReason(inp)) {
    case "misrep":
    case "underinsured":
    case "wear":
    case "excluded":
    case "fraud":
    case "late":
    case "delay":
    case "none":
      return "insurer";
    case "condition":
      return "you";
    default:
      return "both";
  }
}

function testOf(inp: InsuranceInputs): { name: string; qs: string[] } {
  switch (effectiveReason(inp)) {
    case "misrep":
      return {
        name: "The test: the Consumer Insurance (Disclosure and Representations) Act 2012",
        qs: [
          "Did they ask a clear, specific question? Your only duty was to answer their questions with reasonable care. You didn't have to volunteer anything they didn't ask.",
          "Would a different answer have changed what they did? They must show they'd have refused the cover or offered different terms (their underwriting criteria at the time are the evidence).",
          "Was the wrong answer deliberate or reckless, or careless? It's for them to prove deliberate or reckless.",
          "If careless: they can't simply refuse. Would never have insured: void, but refund the premiums. Would have added an exclusion: apply it. Would have charged more: pay the claim in proportion.",
        ],
      };
    case "underinsured":
      return {
        name: "The test: the ombudsman treats a too-low value as an answer to a question",
        qs: [
          "Was the question about value clear, and was there guidance on how to work it out (rebuild cost, not market value; the total value of contents)?",
          "Was your figure a reasonable estimate when you gave it, or careless?",
          "What would they have done with the right figure? Usually charge more, so the cut should follow the premium: what you paid ÷ what they'd have charged.",
          "Is the claim itself within the limit anyway? A small claim under a low sum insured may not need cutting at all.",
        ],
      };
    case "wear":
      return {
        name: "The test: an exclusion is theirs to prove",
        qs: [
          "You show an insured event happened (a storm, a leak, an impact) and caused damage.",
          "They show, with evidence, that the exclusion applies: that the damage is mainly gradual deterioration, not the event.",
          "Did someone actually inspect, and what does the report say? A phone call or photos alone is thinner evidence.",
        ],
      };
    case "storm":
      return {
        name: "The test: the ombudsman's three storm questions",
        qs: [
          "Were there storm conditions on or around the date? Check the weather records for your postcode, and your policy's own definition (many put a wind speed or rainfall on it).",
          "Is the damage consistent with what a storm typically does (lifted tiles, a fallen fence), rather than slow leaks or rot?",
          "Were the storm conditions the main cause? A storm that only exposed old wear usually fails here.",
        ],
      };
    case "late":
      return {
        name: "The test: did the delay actually hurt them?",
        qs: [
          "How late was it, against what the policy says (\"as soon as reasonably possible\" is common)?",
          "Most ombudsman decisions expect the insurer to show prejudice: that it lost the chance to inspect, the damage grew, or it couldn't defend a claim against you.",
          "Lateness on its own usually isn't enough. If they can still assess it, they should.",
        ],
      };
    case "condition":
      return {
        name: "The test: the Insurance Act 2015, section 11",
        qs: [
          "Is the term aimed at a particular kind of loss (an alarm at theft, a lock at break-ins, heating at frozen pipes)?",
          "Did this loss happen in a way the term could have prevented? If keeping to it couldn't have made a difference to the loss that actually happened, they can't rely on it.",
          "This one is for you to show: that breaking the term could not have increased the risk of this loss.",
        ],
      };
    case "excluded":
      return {
        name: "The test: what does the wording actually say?",
        qs: [
          "Which exact clause are they relying on? Ask for it, quoted.",
          "Exclusions are read narrowly, and an unclear one is read the way most favourable to you.",
          "Was it brought to your attention when you bought? The ombudsman looks harder at an unusual or onerous exclusion that wasn't.",
          "Does it actually fit what happened, or a nearby kind of event?",
        ],
      };
    case "value":
      return inp.policy === "car"
        ? {
            name: "The test: the market value on the day",
            qs: [
              "A written-off car is valued at what it would have cost to buy one like it, the same make, model, age, mileage and condition, just before the loss.",
              "The ombudsman checks the offer against the motor trade valuation guides. If the offer is below them, it usually expects more.",
              "Adverts help show the market, but are asking prices; the guides carry more weight.",
            ],
          }
        : {
            name: "The test: are you being put back where you were?",
            qs: [
              "Is the offer what it would cost you to repair or replace like for like, or what it would cost the insurer's own contractor? If you turn down their repair, they can often limit cash to their cost. If their repair failed, or they can't do it, they should pay yours.",
              "Is there a deduction for wear and tear or \"betterment\"? Many home policies are new for old: check.",
              "A matching set (a kitchen, a bathroom suite, a carpet through rooms) where the undamaged part can't be matched: the ombudsman often expects a contribution, commonly half, toward replacing the undamaged part.",
              "Has the excess been taken once, not twice?",
            ],
          };
    case "fraud":
      return {
        name: "The test: fraud has to be proved",
        qs: [
          "They have to show, with evidence, that the claim was dishonest: invented, or knowingly exaggerated.",
          "A genuine mistake in a figure isn't fraud. A deliberate exaggeration is, and under the Insurance Act 2015 it loses the whole claim, not just the extra.",
          "Ask exactly what they say is false, and on what evidence.",
        ],
      };
    case "delay":
      return {
        name: "The test: promptly and fairly",
        qs: [
          "The FCA's rules (ICOBS 8.1) require claims to be handled promptly and fairly, with progress updates, and settled promptly once agreed.",
          "Since 2017 the policy also carries a legal term that the insurer pays within a reasonable time (Insurance Act 2015, s13A).",
          "The ombudsman upholds more than half of the home-insurance complaints it sees about delay, and often adds compensation for the distress and inconvenience.",
        ],
      };
    case "none":
    default:
      return {
        name: "First, get the reason",
        qs: [
          "They have to tell you why. Ask for the reason in writing, the clause they rely on, and the evidence.",
          "The FCA's rules say an insurer must not unreasonably reject a claim. A refusal with no reason is hard to defend.",
        ],
      };
  }
}

export function shareOf(inp: InsuranceInputs): number | null {
  if (!misrepLike(inp)) return null;
  const paid = money(inp.premium);
  const higher = money(inp.higher);
  if (paid === null || higher === null || paid <= 0 || higher <= 0 || higher <= paid) return null;
  return paid / higher;
}

export function readInsurance(inp: InsuranceInputs, today = todayISO()): InsuranceRead | null {
  if (!insuranceReady(inp)) return null;
  const complained = isISODate(inp.complainedOn) ? (inp.complainedOn > today ? today : inp.complainedOn) : "";
  const finalOn = isISODate(inp.finalOn) ? (inp.finalOn > today ? today : inp.finalOn) : "";
  const eightWeeks = complained ? addDaysISO(complained, EIGHT_WEEKS_DAYS) : "";
  const fosBy = inp.stage === "final" && finalOn ? addMonthsISO(finalOn, FOS_MONTHS) : "";
  let kind: InsKind;
  if (inp.stage === "none") kind = "complain";
  else if (inp.stage === "complained") kind = eightWeeks && today >= eightWeeks && complained ? "ombudsman" : "wait";
  else if (fosBy && today > fosBy && inp.finalMentions6) kind = "late";
  else kind = "ombudsman";

  const claimedOn = isISODate(inp.claimedOn) ? inp.claimedOn : "";
  const daysSinceClaim = claimedOn ? Math.max(0, daysBetween(claimedOn, today)) : null;
  const share = shareOf(inp);
  const claim = money(inp.claim);
  const proportionate = share !== null && claim !== null ? claim * share : null;
  const t = testOf(inp);

  const read: InsuranceRead = {
    kind,
    strength: strengthOf(inp),
    onus: onusOf(inp),
    test: t.qs,
    testName: t.name,
    share,
    proportionate,
    eightWeeks,
    fosBy,
    daysSinceClaim,
    tiles: [],
    steps: [],
    checks: [],
    rungs: [],
  };
  read.tiles = tilesOf(inp, read, today);
  read.steps = stepsOf(inp, read, today);
  read.checks = checksOf(inp);
  read.rungs = ladder(inp, read, today);
  return read;
}

function pct(share: number): string {
  return `${Math.round(share * 1000) / 10}%`;
}

function tilesOf(inp: InsuranceInputs, read: InsuranceRead, today: string): Tile[] {
  const tiles: Tile[] = [];
  const claim = money(inp.claim);
  const offered = money(inp.offered);
  if (read.share !== null && read.proportionate !== null) {
    tiles.push({
      label: "Proportionate payment",
      value: fmt(inp, read.proportionate),
      note: `${pct(read.share)} of ${fmt(inp, claim ?? 0)}: ${fmt(inp, money(inp.premium) ?? 0)} paid ÷ ${fmt(inp, money(inp.higher) ?? 0)} they'd have charged. Less the excess.`,
    });
  } else if (claim !== null) {
    tiles.push({ label: "You claimed", value: fmt(inp, claim), note: inp.outcome === "voided" ? "And the policy voided." : "The amount in dispute, before the excess." });
  }
  if (claim !== null && offered !== null && offered < claim) {
    tiles.push({
      label: inp.outcome === "cut" ? "The gap" : "Offered",
      value: inp.outcome === "cut" ? fmt(inp, claim - offered) : fmt(inp, offered),
      note: inp.outcome === "cut" ? `${fmt(inp, offered)} offered against ${fmt(inp, claim)} claimed.` : "What they've put on the table so far.",
    });
  }
  if (read.kind === "wait" && read.eightWeeks) {
    tiles.push({ label: "Their 8 weeks end", value: letterDate(read.eightWeeks), note: "No final response by then and you can go to the ombudsman." });
  } else if (read.kind === "ombudsman" && read.fosBy) {
    tiles.push({ label: "Ombudsman by", value: letterDate(read.fosBy), note: "Six months from the final response. Don't leave it to the last week." });
  } else if (read.kind === "ombudsman") {
    tiles.push({ label: "Ombudsman", value: "Now", note: "The 8 weeks have passed with no final response." });
  } else if (read.kind === "complain") {
    tiles.push({ label: "Then they have", value: "8 weeks", note: `From the day they get your complaint: send it today and that's ${letterDate(addDaysISO(today, EIGHT_WEEKS_DAYS))}.` });
  } else if (read.kind === "late" && read.fosBy) {
    tiles.push({ label: "Six months ended", value: letterDate(read.fosBy), note: "Ask anyway: the insurer can consent, and exceptional circumstances count." });
  }
  if (inp.outcome === "delay" && read.daysSinceClaim !== null) {
    const weeks = Math.floor(read.daysSinceClaim / 7);
    tiles.push({ label: "Since you claimed", value: `${weeks} week${weeks === 1 ? "" : "s"}`, note: "Put the timeline in the complaint, with every chase." });
  }
  return tiles.slice(0, 3);
}

function stepsOf(inp: InsuranceInputs, read: InsuranceRead, today: string): string[] {
  const s: string[] = [];
  const r = effectiveReason(inp);
  s.push("Ask for the policy wording and schedule that applied on the day, if you don't have them. The wording decides it, not the call-centre summary.");
  if (r === "misrep" || r === "underinsured") {
    s.push("Ask for the questions exactly as you were asked them (the online journey, the call recording or the form), and for the underwriting criteria that show what they'd have done with the true answer.");
    if (read.share === null) s.push("Ask what premium they'd have charged. If it's only a higher premium, the claim is payable in proportion, and the policy should carry on.");
  }
  if (r === "value" && inp.policy === "car") {
    s.push("Look the car up in two or three valuation guides (several have free online checks), and save adverts for cars of the same make, model, age and mileage. Ask the insurer which guides it used.");
  } else if (r === "value") {
    s.push("Get one or two written quotes for putting it right like for like, and ask the insurer for its own breakdown, line by line.");
  }
  if (r === "wear" || r === "storm") {
    s.push("Ask for the surveyor's, engineer's or loss adjuster's report. If it's thin, a short report from your own roofer or builder on the cause is often the evidence that turns it.");
  }
  if (r === "storm") s.push("Look up the weather on the date for your postcode (the insurer will have; you should too) and put the readings in the complaint.");
  if (r === "late") s.push("Write down why it was reported when it was, and what they can still inspect. Photos from the time help.");
  if (r === "condition") s.push("Write down, in one paragraph, how the loss actually happened, and why keeping to the term wouldn't have stopped it.");
  if (r === "fraud") {
    s.push("Don't withdraw the claim or sign anything under pressure. Ask for the allegation in writing, and get free advice (Citizens Advice, or a solicitor if it's large).");
    s.push("If any figure you gave was wrong by mistake, correct it in writing now, with why. A corrected mistake isn't fraud; a defended exaggeration can be.");
  }
  if (r === "delay") s.push("Write the timeline: claim date, every call and promise, what's still outstanding. Ask for a date for a decision, and compensation for the delay.");
  s.push("You can also ask for your call recordings and claim file with a subject access request: free, answered within a month.");
  switch (read.kind) {
    case "complain":
      s.push(`Send the complaint below in writing, and keep a copy. They then have until about ${actDate(addDaysISO(today, EIGHT_WEEKS_DAYS))} for a final response.`);
      break;
    case "wait":
      s.push(`Wait for the final response, or ${read.eightWeeks ? actDate(read.eightWeeks) : "8 weeks"}, whichever comes first. Then go to the ombudsman.`);
      break;
    case "ombudsman":
      s.push(`Take it to the Financial Ombudsman Service: free, online or ${FOS_PHONE}.${read.fosBy ? ` By ${actDate(read.fosBy)}.` : ""} You don't need a claims company; they'd take a share.`);
      break;
    case "late":
      s.push("The six months have passed. Ask the ombudsman anyway, explaining why it's late; it can still look at a complaint in exceptional circumstances or if the insurer agrees.");
      break;
  }
  return s;
}

function checksOf(inp: InsuranceInputs): string[] {
  const c: string[] = [];
  const r = effectiveReason(inp);
  if ((r === "misrep" || r === "underinsured") && inp.slip === "knew") {
    c.push("If you knew the answer was untrue when you gave it, that's deliberate, and the insurer can void the policy and keep the premiums. Say so honestly to an adviser, not in the complaint.");
  }
  if ((r === "misrep" || r === "underinsured") && inp.asked === "clear" && inp.slip !== "knew") {
    c.push("A clear question answered wrongly is usually careless, so expect a proportionate payment rather than the whole claim. That's still far better than nothing.");
  }
  if (r === "storm" || r === "wear") {
    c.push("If the roof, pointing or flat roof was already worn, the ombudsman often agrees with the insurer. Your best evidence is a report on what caused this damage.");
  }
  if (r === "condition" && inp.mattered === "yes") {
    c.push("If keeping to the term could have prevented this loss (the window left open was how they got in), section 11 won't help. Check the wording is clear and was brought to your attention.");
  }
  if (r === "late") c.push("If the delay meant they couldn't inspect, or the damage got much worse, a decline may stand, or a cut for the extra damage.");
  if (r === "fraud") c.push("Never round up, add items, or guess prices high. One exaggerated line can cost the whole claim.");
  if (r === "excluded") c.push("Some things really aren't covered. If the clause is clear, fits what happened and was shown to you, the decline may be fair.");
  if (inp.policy === "life") c.push("Life, critical illness and income protection decisions often turn on medical records. Ask which entry they rely on, and when it was made.");
  return c;
}

/** The ladder, with the rung you're on marked. */
function ladder(inp: InsuranceInputs, read: InsuranceRead, today: string): Rung[] {
  return [
    {
      id: "insurer",
      head: "Complain to the insurer, in writing.",
      body: "Say it's a complaint. Give the reason they gave, the test it has to meet, and what you want. Email or their complaints form, so it's dated.",
      now: read.kind === "complain",
    },
    {
      id: "final",
      head: "Wait up to 8 weeks for a final response.",
      body: read.eightWeeks
        ? `Yours end ${actDate(read.eightWeeks)}. Silence after that counts as a no.`
        : `From the day they get it: send it today and that's ${actDate(addDaysISO(today, EIGHT_WEEKS_DAYS))}.`,
      now: read.kind === "wait",
    },
    {
      id: "ombudsman",
      head: "Take it to the Financial Ombudsman Service.",
      body: `Free, and it decides what's fair and reasonable, not just what the small print says. Within 6 months of the final response. It can award up to £${FOS_AWARD_LIMIT.toLocaleString("en-GB")}, plus interest from when you should have been paid, and compensation for distress. If you accept its decision, the insurer is bound by it.`,
      now: read.kind === "ombudsman" || read.kind === "late",
    },
    {
      id: "court",
      head: "Court is the last resort.",
      body: inp.outcome === "delay"
        ? "Rarely needed for delay. If you reject an ombudsman decision you keep the right to go to court, but most people don't need to."
        : "If you reject an ombudsman decision you can still sue. For a smaller claim that's the small claims track; for a large one, get advice first.",
      now: false,
    },
  ];
}

/** The answer's headline: the words printed largest, and spoken. */
export function insuranceHeadline(inp: InsuranceInputs, read: InsuranceRead): string {
  const r = effectiveReason(inp);
  switch (r) {
    case "misrep":
      if (inp.slip === "knew") return "If you knew the answer was wrong, this one is hard. Get advice first.";
      if (inp.asked === "notasked") return "They can't hold you to a question they never asked.";
      if (read.proportionate !== null) return `Careless isn't lying. They owe about ${fmt(inp, read.proportionate)}, not nothing.`;
      return inp.outcome === "cut"
        ? "Check the cut is in proportion to the premium, not a guess."
        : "Careless isn't lying. Unless they'd never have insured you, they can't refuse it all.";
    case "underinsured":
      if (read.proportionate !== null) return `A low value means a cut in proportion: about ${fmt(inp, read.proportionate)}.`;
      return "A low value means a proportionate cut, worked out from the premium, not a refusal.";
    case "wear":
      return "Wear and tear is theirs to prove. Ask for the report.";
    case "storm":
      return "Run the ombudsman's three storm questions before you accept it.";
    case "late":
      return "Late isn't enough on its own. Ask what difference it made.";
    case "condition":
      if (inp.mattered === "no") return "A rule that couldn't have stopped this loss can't defeat the claim.";
      if (inp.mattered === "yes") return "If keeping to the term would have stopped it, this one is hard.";
      return "Ask whether the broken condition could have made any difference to this loss.";
    case "excluded":
      return "Ask for the exact clause. Exclusions are read narrowly.";
    case "value":
      return inp.policy === "car"
        ? "Check the offer against the trade valuation guides."
        : "Ask what it will cost you to put it right, not what it would cost them.";
    case "fraud":
      return "Get the allegation in writing, and don't withdraw the claim under pressure.";
    case "delay":
      return "Delay is a complaint in itself. Ask for a date, and compensation.";
    case "none":
    default:
      return "Ask for the reason in writing, with the clause they rely on.";
  }
}

/** One paragraph under the headline. */
export function insuranceBody(inp: InsuranceInputs, read: InsuranceRead): string {
  const r = effectiveReason(inp);
  const who =
    read.onus === "insurer"
      ? "The point that decides this is for the insurer to prove, not for you to disprove."
      : read.onus === "you"
        ? "This one is for you to show, and it's often easy when the loss had nothing to do with the term."
        : "Both of you have something to show here: you, the loss; them, why it isn't covered in full.";
  let core = "";
  switch (r) {
    case "misrep":
      core =
        inp.slip === "knew"
          ? "Under the 2012 Act, a deliberate or reckless wrong answer lets the insurer void the policy and keep the premiums. But it's for them to prove that, and plenty of \"deliberate\" findings turn out to be careless on a closer look."
          : inp.asked === "notasked"
            ? "Since 2013 a consumer's only duty is to answer the insurer's questions with reasonable care. There's no duty to volunteer what wasn't asked. If the question wasn't there, there's no misrepresentation to rely on."
            : "Since 2013 an honest mistake is treated as careless, not as lying, and the remedy is fixed by law: if they'd have charged more, they pay the claim in proportion; if they'd have added an exclusion, they apply it; only if they'd never have insured you can they void the policy, and then they refund the premiums."
      ;
      break;
    case "underinsured":
      core = "The ombudsman deals with a too-low value the way it deals with any wrong answer: was the question clear, was the answer careless, and what would they have charged. That gives a proportionate payment, not a refusal, and not usually the policy's harsher \"average\" sum.";
      break;
    case "wear":
      core = "Wear and tear is an exclusion. If you've shown an event caused damage, it's for them to show, with evidence, that the main cause was gradual. Some declines are fair; many rest on a phone call and a photo.";
      break;
    case "storm":
      core = "The ombudsman uses three questions, and a no to any one usually ends it: storm conditions on the date, damage of the kind storms cause, and the storm as the main cause. Most disputes are about the third.";
      break;
    case "late":
      core = "Policies say to tell them promptly, but most ombudsman decisions don't let an insurer decline just because a claim was late. It has to show the delay prejudiced it.";
      break;
    case "condition":
      core = "Since 2016 a term aimed at one kind of loss (an alarm, a lock, keeping the heating on) can't be used to refuse a claim for a loss it couldn't have prevented. The classic case: an alarm not set, and a flood.";
      break;
    case "excluded":
      core = "An exclusion has to be clear, has to fit what happened, and if it's unusual it should have been pointed out when you bought. Where it's ambiguous, it's read in your favour.";
      break;
    case "value":
      core =
        inp.policy === "car"
          ? "For a write-off you're owed the market value just before the loss. The ombudsman compares offers with the trade guides and usually expects an insurer to pay in line with them."
          : "Insurance is meant to put you back where you were. An offer built on the insurer's contractor rates, a deduction you weren't told about, or a patch that won't match is the usual gap.";
      break;
    case "fraud":
      core = "Fraud is a serious allegation and the insurer has to prove it. A wrong figure given in good faith isn't fraud. A knowingly exaggerated one is, and can cost the whole claim.";
      break;
    case "delay":
      core = "Insurers must handle claims promptly and fairly and keep you told. When they don't, the ombudsman sides with the customer more often than not, and adds compensation for the trouble.";
      break;
    default:
      core = "An insurer has to give a reason, and must not unreasonably reject a claim. Until you have the reason in writing, nothing can be weighed.";
  }
  return `${core} ${r === "delay" || r === "none" ? "" : who}`.trim();
}

function capital(s: string): string {
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}

function outcomeLine(inp: InsuranceInputs): string {
  const what = inp.what.trim();
  const on = isISODate(inp.claimedOn) ? `, made on ${letterDate(inp.claimedOn)},` : "";
  const claimed = `my claim${what ? ` for ${what}` : ""}${on}`;
  const offered = money(inp.offered);
  const end = (s: string) => s.replace(/,$/, "");
  switch (inp.outcome) {
    case "declined":
      return `You have declined ${end(claimed)}.`;
    case "voided":
      return `You have declined ${end(claimed)}, and treated my policy as void.`;
    case "cut":
      return `You have offered ${offered !== null ? fmt(inp, offered) : "less than the loss"} on ${end(claimed)}${money(inp.claim) !== null ? `, against a loss of ${fmt(inp, money(inp.claim) ?? 0)}` : ""}.`;
    case "delay":
    default:
      return `${capital(claimed)} has still not been decided.`;
  }
}

function reasonLine(inp: InsuranceInputs): string {
  switch (effectiveReason(inp)) {
    case "misrep":
      return "The reason you gave is that I didn't tell you something when I took out or renewed the policy.";
    case "underinsured":
      return "The reason you gave is that I was underinsured.";
    case "wear":
      return "The reason you gave is that the damage was caused by wear and tear or gradual deterioration.";
    case "storm":
      return "The reason you gave is that the damage wasn't caused by a storm.";
    case "late":
      return "The reason you gave is that I told you about the claim too late.";
    case "condition":
      return "The reason you gave is that I didn't keep to a condition of the policy: [say which].";
    case "excluded":
      return "The reason you gave is that the loss is excluded: [quote what they said].";
    case "value":
      return "I don't accept that the amount offered puts me back in the position I was in before the loss.";
    case "fraud":
      return "You have suggested that the claim is dishonest or exaggerated.";
    case "delay":
      return "";
    default:
      return "You haven't given me a clear reason.";
  }
}

function argueLines(inp: InsuranceInputs, read: InsuranceRead): string[] {
  const L: string[] = [];
  const claim = money(inp.claim);
  switch (effectiveReason(inp)) {
    case "misrep":
      if (inp.asked === "notasked") {
        L.push("I was not asked a question about this. Under the Consumer Insurance (Disclosure and Representations) Act 2012, my duty was to take reasonable care not to make a misrepresentation in answering your questions; there was no duty to volunteer information. Please show me the question you say I answered wrongly, exactly as it was put to me.");
      } else if (inp.asked === "vague") {
        L.push("The question I was asked was not clear or specific about this. Under the Consumer Insurance (Disclosure and Representations) Act 2012, whether I took reasonable care depends on how clear and specific your questions were. Please show me the question exactly as it was put to me.");
      } else if (inp.slip === "knew") {
        L.push("Please set out exactly what you say I misrepresented, and your evidence that it was deliberate or reckless rather than careless. Under the Consumer Insurance (Disclosure and Representations) Act 2012 that is for you to prove, and if it was careless you cannot refuse the claim unless you would not have offered the policy on any terms.");
      } else {
        L.push("Any wrong answer was an honest mistake, not deliberate or reckless, and it is for you to prove otherwise. Under the Consumer Insurance (Disclosure and Representations) Act 2012, Schedule 1, a careless misrepresentation does not allow you to refuse the claim unless you would not have offered the policy on any terms, and then you must refund my premiums.");
      }
      L.push("Please send me the underwriting criteria in force when the policy started, showing what you would have done had you known.");
      if (read.share !== null && read.proportionate !== null && claim !== null) {
        L.push(`You say you would have charged ${fmt(inp, money(inp.higher) ?? 0)} rather than the ${fmt(inp, money(inp.premium) ?? 0)} I paid. If so, the Act requires you to pay ${pct(read.share)} of the claim: ${fmt(inp, read.proportionate)} of ${fmt(inp, claim)}, less the excess, and the policy continues.`);
      } else {
        L.push("If you would only have charged a higher premium, the Act requires you to pay the claim in proportion (the premium I paid divided by the premium you would have charged), and the policy continues. If you would have added a term, the policy must be treated as if it had that term.");
      }
      break;
    case "underinsured":
      L.push("The Financial Ombudsman Service treats underinsurance as a question of misrepresentation: whether the question about value was clear, whether my answer was careless, and what you would have done with a different figure. My figure was a reasonable estimate on the information I was given [explain how you arrived at it].");
      if (read.share !== null && read.proportionate !== null && claim !== null) {
        L.push(`At most, you should pay in proportion to the premium: ${pct(read.share)} of ${fmt(inp, claim)}, which is ${fmt(inp, read.proportionate)}, less the excess.`);
      } else {
        L.push("Please tell me what premium you would have charged for the higher figure, so any reduction can be worked out in proportion to it.");
      }
      break;
    case "wear":
      L.push("The damage was caused by [the event, on the date]. Wear and tear is an exclusion, and it is for you to show that it applies, not for me to disprove it. Please send me the report your decision relies on, including who inspected, when, and what they found.");
      L.push("[If you have one: I enclose a report from [name], which says the cause was [what they found].]");
      break;
    case "storm":
      L.push("The Financial Ombudsman Service asks three questions about storm claims: were there storm conditions on or around the date, is the damage consistent with storm damage, and were the storm conditions the main cause. On [date], the weather records for my area show [wind speeds / rainfall]. The damage, [describe it], is what a storm causes. Please explain which of these you say isn't met, and send me the evidence, including any report.");
      break;
    case "late":
      L.push("I reported the claim on [date], [explain why then]. Lateness alone does not entitle you to decline; the Financial Ombudsman Service generally expects an insurer to show that it was prejudiced by the delay. Please tell me specifically what prejudice you say you suffered.");
      break;
    case "condition":
      L.push("Under section 11 of the Insurance Act 2015, you cannot rely on a term that tends to reduce the risk of a particular kind of loss to refuse a claim, if non-compliance could not have increased the risk of the loss that actually happened. The loss happened because [describe exactly how]. Keeping to the condition would have made no difference to that.");
      break;
    case "excluded":
      L.push("Please quote the exact wording you rely on. Exclusions must be clear, and any ambiguity is read in my favour. The loss happened because [describe it], which in my view the wording doesn't cover. [If it applies: This term was not brought to my attention when I bought the policy.]");
      break;
    case "value":
      if (inp.policy === "car") {
        L.push("Your valuation is below the market value of my car just before the loss. The motor trade guides for its make, model, age, mileage and condition give [figures], and comparable cars are advertised at [prices]. Please explain how you reached your figure and increase it to the market value.");
      } else {
        L.push("The policy should put me back where I was before the loss. Your offer [is based on your contractor's rates / deducts [amount] for [reason] / doesn't cover [the undamaged matching items]]. The quotes I have to put it right are [amounts]. [If your repair was refused for a reason: I declined your contractor because [reason].]");
      }
      break;
    case "fraud":
      L.push("I deny that the claim is dishonest or exaggerated. Please set out in writing exactly what you say is false and the evidence you rely on. [If you made a genuine mistake in a figure: I've since noticed that [the figure] was wrong because [reason]; the correct figure is [amount].]");
      break;
    case "delay":
      L.push(`Insurers must handle claims promptly and fairly (FCA rule ICOBS 8.1.1) and pay within a reasonable time (Insurance Act 2015, section 13A). ${read.daysSinceClaim !== null ? `It is now ${Math.floor(read.daysSinceClaim / 7)} weeks since I claimed. ` : ""}The timeline is: [claim date; each call, promise and chase; what's still outstanding].`);
      break;
    default:
      L.push("Please give me the reason for your decision in writing, the policy wording you rely on, and the evidence. Under the FCA's rules (ICOBS 8.1.1) you must not unreasonably reject a claim.");
  }
  return L;
}

function askLine(inp: InsuranceInputs, read: InsuranceRead): string {
  const claim = money(inp.claim);
  switch (effectiveReason(inp)) {
    case "misrep":
    case "underinsured":
      if (inp.outcome === "voided") return `Please reinstate my policy and pay the claim${read.proportionate !== null ? `, at least ${fmt(inp, read.proportionate)}` : ""}, with interest from the date it should have been paid.`;
      return `Please reconsider and pay the claim${read.proportionate !== null ? ` (at least ${fmt(inp, read.proportionate)})` : claim !== null ? ` of ${fmt(inp, claim)}` : ""}, with interest from the date it should have been paid.`;
    case "delay":
      return "Please give me a decision, or a date for one, within 14 days, and compensation for the delay and the distress and inconvenience it has caused.";
    case "value":
      return `Please increase the settlement${claim !== null ? ` to ${fmt(inp, claim)}` : ""}, with interest on any underpayment.`;
    default:
      return `Please reconsider and pay the claim${claim !== null ? ` of ${fmt(inp, claim)}` : ""}, with interest from the date it should have been paid.`;
  }
}

/** The complaint to the insurer. */
export function complaintLetter(inp: InsuranceInputs, read: InsuranceRead, today = todayISO()): string {
  const insurer = inp.insurer.trim();
  const L: string[] = [];
  L.push(insurer ? `To the complaints team, ${insurer}` : "To the complaints team");
  L.push("");
  L.push(`${letterDate(today)}`);
  L.push("Policy number: [number]. Claim reference: [reference].");
  L.push("");
  L.push("This is a formal complaint.");
  L.push("");
  L.push(outcomeLine(inp));
  const reason = reasonLine(inp);
  if (reason) L.push(reason);
  L.push("");
  for (const a of argueLines(inp, read)) {
    L.push(a);
    L.push("");
  }
  L.push(askLine(inp, read));
  L.push("");
  L.push("Please also send me the policy wording and schedule that applied at the time, and copies of any reports, notes and call recordings your decision relies on.");
  L.push("");
  L.push(
    read.kind === "wait" || read.kind === "ombudsman" || read.kind === "late"
      ? "If this is not resolved, I will refer it to the Financial Ombudsman Service."
      : "If you don't resolve this within eight weeks, or I'm not satisfied with your final response, I will refer it to the Financial Ombudsman Service.",
  );
  L.push("");
  L.push("Yours faithfully,");
  L.push("[your name, address, phone]");
  return L.join("\n");
}

/** The summary to paste into the ombudsman's complaint form. */
export function ombudsmanText(inp: InsuranceInputs, read: InsuranceRead): string | null {
  if (read.kind !== "ombudsman" && read.kind !== "late") return null;
  const insurer = inp.insurer.trim() || "my insurer";
  const L: string[] = [];
  L.push(`What happened: I have a ${policyWord(inp.policy)} policy with ${insurer}. ${outcomeLine(inp).replace(/^You have/, "They have").replace(/my policy/, "the policy")}`);
  const reason = reasonLine(inp)
    .replace(/^The reason you gave/, "The reason they gave")
    .replace(/^You have suggested/, "They have suggested")
    .replace(/^You haven't given me/, "They haven't given me")
    .replace(/tell you /, "tell them ");
  if (reason) L.push(reason);
  L.push("");
  L.push(`Why I think it's unfair: ${read.test[0]}${read.test[1] ? ` ${read.test[1]}` : ""} [Add the facts: what happened, and your evidence.]`);
  L.push("");
  L.push(
    inp.stage === "final"
      ? `I complained${isISODate(inp.complainedOn) ? ` on ${letterDate(inp.complainedOn)}` : ""} and their final response${isISODate(inp.finalOn) ? ` of ${letterDate(inp.finalOn)}` : ""} didn't put it right.`
      : `I complained${isISODate(inp.complainedOn) ? ` on ${letterDate(inp.complainedOn)}` : ""} and more than eight weeks have passed without a final response.`,
  );
  if (read.kind === "late") L.push("I'm referring this after six months because [explain the exceptional circumstances].");
  L.push("");
  L.push(`What I want: ${askLine(inp, read).replace(/^Please /, "").replace(/^reconsider and /, "")}`);
  return L.join("\n");
}

function policyWord(p: Policy): string {
  switch (p) {
    case "home":
      return "home";
    case "car":
      return "car";
    case "travel":
      return "travel";
    case "pet":
      return "pet";
    case "gadget":
      return "phone or gadget";
    case "life":
      return "life or protection";
    default:
      return "insurance";
  }
}

/** Your line, to keep. */
export function insuranceRule(): string {
  return "An insurer's no is a reason, and every reason has a test. Ask which, ask for the evidence, complain in writing; the ombudsman is free, and you have six months.";
}

/** The whole plan as plain text, to copy. */
export function insuranceSummary(inp: InsuranceInputs, read: InsuranceRead): string {
  const L: string[] = [];
  L.push(`Insurance claim: ${insuranceHeadline(inp, read)}`);
  L.push("");
  L.push(insuranceBody(inp, read));
  L.push("");
  L.push(read.testName);
  for (const q of read.test) L.push(`- ${q}`);
  L.push("");
  for (const t of read.tiles) L.push(`${t.label}: ${t.value} (${t.note})`);
  L.push("");
  L.push("Steps:");
  read.steps.forEach((s, i) => L.push(`${i + 1}. ${s}`));
  if (read.checks.length) {
    L.push("");
    L.push("Weak points to be honest about:");
    for (const c of read.checks) L.push(`- ${c}`);
  }
  L.push("");
  L.push(insuranceRule());
  return L.join("\n");
}

const POLICIES: Policy[] = ["home", "car", "travel", "pet", "gadget", "life", "other"];
const OUTCOMES: Outcome[] = ["declined", "voided", "cut", "delay"];
const REASONS: Reason[] = ["misrep", "wear", "storm", "late", "condition", "underinsured", "excluded", "value", "fraud", "none"];
const ASKEDS: Asked[] = ["clear", "vague", "notasked"];
const SLIPS: Slip[] = ["honest", "knew"];
const MATTEREDS: Mattered[] = ["no", "yes", "unsure"];
const STAGES: Stage[] = ["none", "complained", "final"];

function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}

function str(v: unknown, max = 200): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

function date(v: unknown): string {
  return typeof v === "string" && isISODate(v) ? v : "";
}

/** Read stored inputs defensively: anything malformed falls back to blank. */
export function parseInsuranceInputs(raw: unknown): InsuranceInputs {
  if (!raw || typeof raw !== "object") return BLANK_INSURANCE;
  const v = raw as Record<string, unknown>;
  return {
    insurer: str(v.insurer, 80),
    what: str(v.what, 120),
    policy: oneOf(v.policy, POLICIES),
    outcome: oneOf(v.outcome, OUTCOMES),
    reason: oneOf(v.reason, REASONS),
    asked: oneOf(v.asked, ASKEDS),
    slip: oneOf(v.slip, SLIPS),
    premium: str(v.premium, 40),
    higher: str(v.higher, 40),
    mattered: oneOf(v.mattered, MATTEREDS),
    claim: str(v.claim, 40),
    offered: str(v.offered, 40),
    claimedOn: date(v.claimedOn),
    stage: oneOf(v.stage, STAGES),
    complainedOn: date(v.complainedOn),
    finalOn: date(v.finalOn),
    finalMentions6: v.finalMentions6 !== false,
  };
}

/**
 * The worked example: Jo's contents claim after a burglary, £4,200. The
 * insurer found a £350 phone claim from three years earlier that Jo had
 * forgotten when answering "any claims in the last five years?", refused the
 * claim and voided the policy. Its own figures say it would have charged £312
 * instead of £240. The final response came three weeks ago.
 */
export const INSURANCE_EXAMPLE: InsuranceInputs = {
  insurer: "",
  what: "the burglary",
  policy: "home",
  outcome: "voided",
  reason: "misrep",
  asked: "clear",
  slip: "honest",
  premium: "£240",
  higher: "£312",
  mattered: "",
  claim: "£4,200",
  offered: "",
  claimedOn: "",
  stage: "final",
  complainedOn: "",
  finalOn: "",
  finalMentions6: true,
};

/** The example's dates, relative to today, so it reads the same whenever it's opened. */
export function insuranceExample(today = todayISO()): InsuranceInputs {
  return {
    ...INSURANCE_EXAMPLE,
    claimedOn: addDaysISO(today, -84),
    complainedOn: addDaysISO(today, -63),
    finalOn: addDaysISO(today, -21),
  };
}
