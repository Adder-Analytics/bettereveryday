/**
 * The read behind "Service Charge Bill: Do You Have to Pay It, and What Do
 * You Write?" (/servicecharge).
 *
 * About five million homes in England are leasehold, most of them flats. The
 * service charge arrives once or twice a year, sometimes with a bill for
 * major works in the thousands, and people choose between two bad moves:
 * pay it all and give up, or withhold it all and risk fees, a county court
 * claim, a ruined credit file or, in theory, the lease. The law gives a
 * leaseholder in England and Wales a set of checks, and most of them have
 * yes-or-no answers that turn on dates and paperwork, not on anyone's view of
 * what a roof should cost. The tool runs those first.
 *
 * Landlord and Tenant Act 1985 (England and Wales):
 *   - s18, s19: a service charge is payable only so far as the costs are
 *     reasonably incurred and the work is of a reasonable standard; advance
 *     ("on account") demands no more than is reasonable.
 *   - s20 and the Service Charges (Consultation Requirements) (England)
 *     Regulations 2003 (Wales: 2004): for "qualifying works" where any one
 *     leaseholder's contribution would be more than £250, the landlord must
 *     consult first (a notice of intention with 30 days for observations,
 *     then estimates with another 30 days) or get dispensation from the
 *     tribunal (s20ZA). Without either, each leaseholder's contribution is
 *     capped at £250. Long-term agreements (over 12 months) have a £100 a
 *     year threshold. Daejan Investments v Benson [2013] UKSC 14: the
 *     tribunal's question on dispensation is whether leaseholders were
 *     prejudiced by the failure, and dispensation is often granted on terms
 *     (for example, paying the leaseholders' costs). So the cap is leverage,
 *     not a certain saving; the tool says so.
 *   - s20B: costs incurred more than 18 months before they are demanded are
 *     not payable, unless within those 18 months the leaseholder was told in
 *     writing that they had been incurred and would be charged. This one
 *     deletes the cost. Skelton v DBS Homes [2018] EWCA Civ 1139 on demands
 *     on account.
 *   - s21, s22: the right to a written summary of the costs and then to
 *     inspect the accounts, receipts and invoices. (The 2024 Act will replace
 *     these in England; not yet in force.)
 *   - s21B: every demand must come with the prescribed "summary of rights
 *     and obligations"; until it does, the leaseholder may withhold payment
 *     (the Service Charges (Summary of Rights and Obligations, and
 *     Transitional Provision) (England) Regulations 2007; Wales 2007).
 *   - s27A: the First-tier Tribunal (Property Chamber) in England, the
 *     Leasehold Valuation Tribunal in Wales, decides what's payable, before
 *     or after paying; paying is not by itself agreeing (s27A(5)).
 *   - s20C: an order that the landlord's costs of the tribunal case can't go
 *     on the service charge; Commonhold and Leasehold Reform Act 2002 Sch 11
 *     para 5A does the same for costs charged directly as an administration
 *     charge.
 * Landlord and Tenant Act 1987 s47, s48: a demand must give the landlord's
 *   name and an address (in England and Wales) for notices; until it does,
 *   the service charge is treated as not due. This suspends, it doesn't
 *   delete.
 * Commonhold and Leasehold Reform Act 2002:
 *   - Sch 11: administration charges (late fees, consent fees, legal costs)
 *     must be reasonable and come with their own summary of rights.
 *   - s166: ground rent isn't due without the prescribed notice.
 *   - s167 and the 2004 regulations: no forfeiture for unpaid rent, service
 *     or administration charges unless more than £350 or outstanding for more
 *     than three years. Housing Act 1996 s81: no forfeiture for unpaid
 *     service charges unless the amount has been agreed or admitted, or
 *     decided by the tribunal or a court.
 *
 * Building safety (England): the Building Safety Act 2022's leaseholder
 * protections for qualifying leases (granted before 14 February 2022, in a
 * building at least 11 metres or 5 storeys, and the leaseholder's home or one
 * of no more than three UK homes). Nothing for cladding; other historical
 * safety defects capped (£10,000, £15,000 in London, spread over ten years;
 * nothing for homes worth under £175,000, £325,000 in London). The caps are
 * from a withdrawn 2022 factsheet and the guidance the sandbox could see; the
 * tool states them as "about" and points to the current guidance. Wales has
 * its own Building Safety (Wales) Act 2026.
 *
 * Leasehold and Freehold Reform Act 2024, Part 4 (service charges): the
 * commencement regulations (SI 2026/1128, made 25 October 2026) start the
 * first new duties in England on 1 April 2027 and standard demands, accounts
 * and annual reports from 1 November 2027 (1 November 2028 for social
 * landlords). Sources disagree on which piece starts when, and the detailed
 * regulations aren't all made. None of it changes the checks for a bill that
 * has already arrived. Fees: £114 to apply to the property tribunal in
 * England and £227 for a hearing, per the Leasehold Advisory Service's page;
 * the tool says "about" and to check the form.
 *
 * Not legal advice. Pure data and functions, no React, so the read can be
 * checked by a script.
 */

import { formatMoney, parseMoney } from "./worth";
import { addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";

export { isISODate, letterDate, todayISO };

export type Where = "" | "england" | "wales" | "scotland" | "ni";
export type Who = "" | "leasehold" | "estate" | "renter";
export type Bill = "" | "regular" | "balancing" | "works" | "fees";
export type YesNo = "" | "yes" | "no" | "unsure";
export type Consulted = "" | "full" | "partial" | "none" | "unsure";
export type Paid = "" | "no" | "part" | "all";
export type Letter = "" | "none" | "reminder" | "forfeit" | "court";
export type Reason = "price" | "quality" | "lease" | "insurance" | "management" | "reserve";

export const REASONS: { id: Reason; label: string }[] = [
  { id: "price", label: "It costs far more than it should" },
  { id: "quality", label: "The work was poor, or wasn't done" },
  { id: "lease", label: "I don't think the lease lets them charge it" },
  { id: "insurance", label: "The buildings insurance has shot up" },
  { id: "management", label: "The management fee is high for what they do" },
  { id: "reserve", label: "A big reserve fund demand" },
];

export type ServiceChargeInputs = {
  where: Where;
  who: Who;
  bill: Bill;
  /** The date on the demand. */
  demandOn: string;
  /** The date it says to pay by. */
  dueOn: string;
  /** Your share: the total this demand asks you for. */
  amount: string;
  /** s47/s48 LTA 1987: the landlord's name and an address in England and Wales. */
  nameAddress: YesNo;
  /** s21B LTA 1985: the summary of rights and obligations came with it. */
  summary: YesNo;
  /** Your share of one set of building works (roof, windows, lift, decorating), if any. */
  worksShare: string;
  consulted: Consulted;
  /** The works fix fire-safety defects (cladding, fire doors, compartmentation, a waking watch). */
  safety: YesNo;
  /** Anything in the bill invoiced or paid before the 18-month cut-off? */
  hasOld: YesNo;
  /** Your share of those costs. */
  oldShare: string;
  /** Told in writing, within 18 months, that those costs had been incurred and would be charged. */
  warned: YesNo;
  /** The amount you think is too high (reasonableness). */
  disputed: string;
  reasons: Reason[];
  /** Late fees, legal costs or other administration charges added. */
  fees: string;
  paid: Paid;
  letter: Letter;
};

export const BLANK_SERVICECHARGE: ServiceChargeInputs = {
  where: "",
  who: "",
  bill: "",
  demandOn: "",
  dueOn: "",
  amount: "",
  nameAddress: "",
  summary: "",
  worksShare: "",
  consulted: "",
  safety: "",
  hasOld: "",
  oldShare: "",
  warned: "",
  disputed: "",
  reasons: [],
  fees: "",
  paid: "",
  letter: "",
};

/** Section 20: the consultation threshold, per leaseholder, for one set of works. */
export const WORKS_CAP = 250;
/** Section 20: the threshold for a long-term agreement, per leaseholder per year. */
export const LTA_CAP = 100;
/** Section 20B: months. */
export const STALE_MONTHS = 18;
/** s167 CLRA 2002: no forfeiture for this much or less, unless outstanding over three years. */
export const FORFEIT_MIN = 350;
export const COURT_REPLY_DAYS = 14;
/** Property tribunal fees, England (check the form: they change). */
export const TRIBUNAL_APPLY = 114;
export const TRIBUNAL_HEARING = 227;
/** Leasehold and Freehold Reform Act 2024 Part 4, England (SI 2026/1128). */
export const REFORM_FIRST = "2027-04-01";
export const REFORM_FORMS = "2027-11-01";

export function money(n: number): string {
  return formatMoney(Math.round(n), "£");
}

function amount(raw: string): number | null {
  return parseMoney(raw);
}

/** The date before which costs are out of time for a demand on this date. */
export function staleCutoff(demandOn: string): string | null {
  return isISODate(demandOn) ? addMonthsISO(demandOn, -STALE_MONTHS) : null;
}

export function covered(inp: ServiceChargeInputs): boolean {
  return (inp.where === "england" || inp.where === "wales") && inp.who === "leasehold";
}

export function serviceChargeReady(inp: ServiceChargeInputs): boolean {
  if (!inp.where || !inp.who || !inp.bill) return false;
  if (!covered(inp)) return true;
  return (amount(inp.amount) ?? 0) > 0;
}

export type CheckStatus = "pass" | "fail" | "unknown" | "na";
/** What a failed check does to the money: holds it until fixed, caps it, or removes it for good. */
export type Effect = "suspends" | "caps" | "removes" | "tests";

export type Check = {
  id: "name" | "summary" | "stale" | "consult" | "reasonable" | "fees";
  title: string;
  law: string;
  status: CheckStatus;
  effect: Effect;
  /** The money this check puts in question. */
  atStake: number;
  note: string;
};

export type Verdict =
  | "elsewhere"
  | "renter"
  | "estate"
  | "court"
  | "forfeit"
  | "safety"
  | "not-yet"
  | "stale"
  | "cap"
  | "challenge"
  | "check"
  | "payable";

export type ServiceChargeRead = {
  verdict: Verdict;
  covered: boolean;
  total: number;
  works: number;
  /** Works share above £250 when consultation wasn't done properly. */
  overCap: number;
  stale: number;
  disputed: number;
  fees: number;
  /** Everything in question, not more than the bill. */
  contested: number;
  /** What to pay now (if the demand is valid): the part nobody disputes. */
  payNow: number;
  /** The demand is missing something that makes it not yet payable. */
  invalid: boolean;
  missing: string[];
  cutoff: string | null;
  checks: Check[];
  /** The parts entered add up to more than the bill. */
  overlap: boolean;
  /** The amount is low enough that forfeiture is barred outright (unless three years old). */
  belowForfeit: boolean;
};

function status(v: YesNo): CheckStatus {
  return v === "yes" ? "pass" : v === "no" ? "fail" : v === "unsure" ? "unknown" : "unknown";
}

export function readServiceCharge(inp: ServiceChargeInputs, today = todayISO()): ServiceChargeRead | null {
  void today;
  if (!serviceChargeReady(inp)) return null;
  const isCovered = covered(inp);
  const total = amount(inp.amount) ?? 0;
  const works = Math.min(total, amount(inp.worksShare) ?? 0);
  const consultBad = inp.consulted === "none" || inp.consulted === "partial";
  const overCap = works > WORKS_CAP && consultBad ? works - WORKS_CAP : 0;
  const staleRaw = inp.hasOld === "yes" ? (amount(inp.oldShare) ?? 0) : 0;
  const stale = inp.warned === "yes" ? 0 : Math.min(total, staleRaw);
  const disputed = Math.min(total, amount(inp.disputed) ?? 0);
  const fees = Math.min(total, amount(inp.fees) ?? 0);
  const sum = overCap + stale + disputed + fees;
  const overlap = sum > total + 0.5;
  const contested = Math.min(total, sum);
  const payNow = Math.max(0, total - contested);

  const missing: string[] = [];
  if (inp.nameAddress === "no") missing.push("the landlord's name and an address in England and Wales for notices");
  if (inp.summary === "no") missing.push("the summary of leaseholders' rights and obligations");
  const invalid = isCovered && missing.length > 0;
  const cutoff = staleCutoff(inp.demandOn);

  const checks: Check[] = [];
  if (isCovered) {
    checks.push({
      id: "name",
      title: "The landlord's name and address are on it",
      law: "Landlord and Tenant Act 1987, sections 47 and 48",
      status: status(inp.nameAddress),
      effect: "suspends",
      atStake: inp.nameAddress === "no" ? total : 0,
      note:
        inp.nameAddress === "no"
          ? "Without them the charge is treated as not due. It becomes due once they send the details, so this delays the bill rather than cancelling it."
          : inp.nameAddress === "yes"
            ? "A managing agent's name alone isn't enough: it needs the landlord's own name, and an address in England or Wales where you can send notices."
            : "Look for the landlord's (freeholder's) own name, not only the managing agent's, and an address in England or Wales for notices.",
    });
    checks.push({
      id: "summary",
      title: "The summary of your rights came with it",
      law: "Landlord and Tenant Act 1985, section 21B",
      status: status(inp.summary),
      effect: "suspends",
      atStake: inp.summary === "no" ? total : 0,
      note:
        inp.summary === "no"
          ? "You can withhold payment until it's sent, and lease terms about paying late don't bite meanwhile. Once it arrives, the bill is due."
          : inp.summary === "yes"
            ? "It must be the set wording, sent with this demand; a link, or a summary sent with an earlier bill, doesn't count."
            : "A page or two headed ‘Service Charges — Summary of tenants' rights and obligations’, in a set wording. It must come with every demand, not just once.",
    });
    const oldEntered = staleRaw > 0;
    const noneOld = inp.hasOld === "no";
    checks.push({
      id: "stale",
      title: cutoff ? `Nothing in it was spent before ${letterDate(cutoff)}` : "Nothing in it is more than 18 months old",
      law: "Landlord and Tenant Act 1985, section 20B",
      status: noneOld ? "pass" : !oldEntered ? "unknown" : inp.warned === "yes" ? "pass" : inp.warned === "no" ? "fail" : "unknown",
      effect: "removes",
      atStake: stale,
      note: noneOld
        ? "Good, if the invoices bear it out. Ask for them: the dates on the invoices decide this, not the period the demand says it covers."
        : !oldEntered
        ? `Costs paid or invoiced more than 18 months before the demand${cutoff ? ` (before ${letterDate(cutoff)})` : ""} can't be charged at all, unless you were told in writing within the 18 months that they'd been spent and would be charged. Year-end balancing charges and late major-works bills are where this bites. The invoices will tell you; ask for them.`
        : inp.warned === "yes"
          ? "You were warned in writing within the 18 months, so the old costs can still be charged. Check the warning letter said the costs had been incurred, not just that work was planned."
          : `${money(stale)} was spent more than 18 months before this demand. Unless you were told in writing within those 18 months, it isn't payable, however reasonable the cost. This one doesn't just delay the money; it removes it.`,
    });
    if (works > 0 || inp.bill === "works") {
      const s: CheckStatus =
        works <= WORKS_CAP && works > 0 ? "na" : inp.consulted === "full" ? "pass" : consultBad && works > 0 ? "fail" : "unknown";
      checks.push({
        id: "consult",
        title: "They consulted you before the works",
        law: "Landlord and Tenant Act 1985, section 20",
        status: s,
        effect: "caps",
        atStake: overCap,
        note:
          s === "na"
            ? `Your share is ${money(works)}, not more than £250, so consultation wasn't needed.`
            : s === "pass"
              ? "Good, if both stages happened: a notice of intention with 30 days to comment and nominate a contractor, then the estimates with another 30 days. The landlord must have regard to what you said."
              : s === "fail"
                ? `Your share is ${money(works)}. Without full consultation, the most they can recover from you for these works is £250, unless they apply to the tribunal for dispensation. Dispensation turns on whether the missing steps actually cost you anything, and is often granted on terms, so treat the ${money(overCap)} as a strong card rather than money already saved.`
                : "Did you get a ‘notice of intention’ describing the works, with 30 days to comment, and later a notice with at least two estimates? If not, your share above £250 is capped unless the tribunal grants dispensation.",
      });
    }
    if (disputed > 0 || inp.reasons.length) {
      checks.push({
        id: "reasonable",
        title: "The costs are reasonable, and the work is up to standard",
        law: "Landlord and Tenant Act 1985, section 19",
        status: "unknown",
        effect: "tests",
        atStake: disputed,
        note: `This one has no yes-or-no answer: it's what the tribunal decides, comparing the cost with what the market would charge and the work with what was promised. The landlord doesn't have to choose the cheapest option, only a reasonable one. Evidence wins it: other quotes, photos, the specification, what similar blocks pay.${inp.reasons.includes("lease") ? " Whether the lease lets them charge for it at all is a separate, cleaner question: read the service charge clause and the schedule." : ""}`,
      });
    }
    if (fees > 0 || inp.bill === "fees") {
      checks.push({
        id: "fees",
        title: "Fees and legal costs added are allowed and reasonable",
        law: "Commonhold and Leasehold Reform Act 2002, Schedule 11",
        status: "unknown",
        effect: "tests",
        atStake: fees,
        note: "Late-payment fees, ‘debt recovery’ charges and legal costs are administration charges. Each must be allowed by the lease, reasonable in amount, and come with its own summary of rights. Fees added while the demand wasn't yet payable are hard to justify.",
      });
    }
  }

  const belowForfeit = total <= FORFEIT_MIN;

  let verdict: Verdict;
  if (inp.where === "scotland" || inp.where === "ni") verdict = "elsewhere";
  else if (inp.who === "renter") verdict = "renter";
  else if (inp.who === "estate") verdict = "estate";
  else if (inp.letter === "court") verdict = "court";
  else if (inp.letter === "forfeit") verdict = "forfeit";
  else if (inp.safety === "yes" && inp.where === "england") verdict = "safety";
  else if (invalid) verdict = "not-yet";
  else if (stale > 0) verdict = "stale";
  else if (overCap > 0) verdict = "cap";
  else if (disputed > 0 || fees > 0) verdict = "challenge";
  else if (checks.some((c) => c.status === "unknown" && c.effect !== "tests")) verdict = "check";
  else verdict = "payable";

  return {
    verdict,
    covered: isCovered,
    total,
    works,
    overCap,
    stale,
    disputed,
    fees,
    contested,
    payNow,
    invalid,
    missing,
    cutoff,
    checks,
    overlap,
    belowForfeit,
  };
}

function andList(xs: string[]): string {
  if (xs.length <= 1) return xs.join("");
  return `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
}

export function serviceChargeHeadline(inp: ServiceChargeInputs, read: ServiceChargeRead): string {
  const r = read;
  switch (r.verdict) {
    case "elsewhere":
      return inp.where === "scotland"
        ? "In Scotland it's a property factor, a different law and a free tribunal."
        : "Northern Ireland has its own rules; start with the lease and free advice.";
    case "renter":
      return "Renting? The service charge is your landlord's bill, unless your tenancy says otherwise.";
    case "estate":
      return "A freehold estate charge: fewer rights today, more on the way.";
    case "court":
      return "Reply to the court claim within 14 days, and ask for it to go to the property tribunal.";
    case "forfeit":
      return r.belowForfeit
        ? `They can't forfeit the lease over ${money(r.total)}: the law bars it at £350 or less.`
        : "They can't take the flat over a disputed service charge without a tribunal or court deciding it first.";
    case "safety":
      return "If your lease qualifies, you owe nothing for cladding and a capped amount for other safety work.";
    case "not-yet":
      return `This demand isn't payable yet: it's missing ${andList(r.missing)}.`;
    case "stale":
      return `${money(r.stale)} of this bill may not be payable at all: it was spent more than 18 months before they asked.`;
    case "cap":
      return `Unless a tribunal says otherwise, the most you owe for the works is £250, not ${money(r.works)}.`;
    case "challenge":
      return `Pay the ${money(r.payNow)} you don't dispute, and challenge the ${money(r.contested)} you do.`;
    case "check":
      return "Some of the checks with yes-or-no answers are still open. Find them out before you pay or argue.";
    case "payable":
      return "The paperwork checks pass, so this bill looks payable.";
  }
}

export function serviceChargeBody(inp: ServiceChargeInputs, read: ServiceChargeRead): string {
  const core = bodyCore(inp, read);
  if (read.covered && inp.paid === "all" && read.contested > 0)
    return `${core} You've already paid, and that's fine: paying doesn't count as agreeing, so you can still dispute it and ask for the disputed part back.`;
  return core;
}

function bodyCore(inp: ServiceChargeInputs, read: ServiceChargeRead): string {
  const r = read;
  const tribunal = inp.where === "wales" ? "the Leasehold Valuation Tribunal" : "the property tribunal";
  switch (r.verdict) {
    case "elsewhere":
      return inp.where === "scotland"
        ? "Flats in Scotland are owned outright, and common repairs are shared under the title deeds and the Tenement Management Scheme, usually run by a property factor. Factors must follow a code of conduct; complain to the factor in writing first, then apply to the First-tier Tribunal for Scotland (Housing and Property Chamber), which is free. The English rules below don't apply."
        : "Leasehold law in Northern Ireland is different from England and Wales: the 18-month rule and the £250 consultation cap don't apply in the same way. Read the lease's service charge clause, ask the managing agent for the accounts and invoices, and get free advice from Housing Rights or Advice NI.";
    case "renter":
      return "If you rent your home, the service charge is normally between your landlord and the freeholder, and it's built into your rent. A tenancy that passes on a separate, variable service charge is unusual; the reasonableness rules still apply to it, and in England most other fees are banned. Ask your landlord in writing what you're being charged and under which clause of the tenancy.";
    case "estate":
      return "On many new-build estates, freehold owners pay a management company for roads, green spaces and play areas. Leasehold law (the 18-month rule, the £250 cap, the property tribunal) doesn't cover these charges today. The Leasehold and Freehold Reform Act 2024 will give estate owners the right to reasonable charges, information and a tribunal, but that part isn't in force yet. For now, the deed (the transfer or a deed of covenant) sets what can be charged: ask the management company for the accounts and the deed clause it relies on, in writing.";
    case "court":
      return `A county court claim for service charges is a debt claim like any other: reply within 14 days of service, or the landlord can get judgment by default. If you dispute the charge, say so in the defence and ask the court to transfer the question to ${tribunal}, which decides service charges and usually doesn't award costs. Pay any part you don't dispute now: it shows good faith and shrinks the claim.`;
    case "forfeit":
      return `Forfeiture means the landlord ending the lease and taking the property back. For a home on a long lease it's tightly fenced: no forfeiture at all for ${money(FORFEIT_MIN)} or less unless it's been owed for over three years, and none for a service charge unless you've agreed or admitted it, or ${tribunal} or a court has decided it's payable. Even then there's a formal notice and a court can grant relief. A letter threatening it over a disputed bill is pressure, not the next step. Reply in writing, pay what you don't dispute, and keep disputing the rest.`;
    case "safety":
      return "Under the Building Safety Act 2022, a qualifying leaseholder in England pays nothing towards fixing unsafe cladding, and a capped amount for other historical safety defects: about £10,000 in all (£15,000 in London), spread at most a tenth a year, and nothing if the flat was worth under about £175,000 (£325,000 in London) in 2022. Your lease qualifies if it was granted before 14 February 2022, the building is at least 11 metres or 5 storeys, and on that date the flat was your home or you owned no more than three UK homes. Before charging anything, the landlord must ask you for a leaseholder deed of certificate and give you its own certificate. Check the current figures on gov.uk's leaseholder protections guidance.";
    case "not-yet": {
      const after = r.stale > 0 || (r.cutoff && inp.bill === "balancing") ? " If some costs are close to 18 months old, a late corrected demand may push them over the line." : "";
      return `Until the demand includes ${andList(r.missing)}, you don't have to pay it, and late fees shouldn't run. It isn't cancelled: once they send a proper demand, it's due. So don't spend the money; put it aside, write to say why you're holding it, and use the time to run the other checks.${after}`;
    }
    case "stale":
      return `Section 20B is the cleanest check in leasehold law. It doesn't ask whether the cost was reasonable, only when it was spent and when you were told. For this demand${isISODate(inp.demandOn) ? `, dated ${letterDate(inp.demandOn)}` : ""}, anything paid or invoiced before ${r.cutoff ? letterDate(r.cutoff) : "18 months earlier"} is out of time unless a written warning reached you within the 18 months. Ask for the invoices to confirm the dates; then write disputing that part, and pay what isn't in question.${r.overCap > 0 ? ` The works share is also above the £250 consultation cap: another ${money(r.overCap)} in question.` : ""}`;
    case "cap":
      return `Major works where any leaseholder pays more than £250 need consultation in two stages: a notice of intention, with 30 days for you to comment and suggest a contractor, then the estimates, with another 30 days. If that didn't happen, your share is capped at £250 until the landlord gets dispensation from ${tribunal}. The tribunal asks whether the shortcuts actually prejudiced you, and often grants dispensation with conditions, so this is a strong position rather than a sure saving. Pay the rest, dispute the ${money(r.overCap)}, and ask for the consultation notices.`;
    case "challenge":
      return `Whether a cost is reasonable has no yes-or-no answer: ${tribunal} decides it, on evidence. But you don't have to choose between paying and arguing. Paying doesn't count as agreeing (section 27A(5) of the 1985 Act), so you can pay what's clearly owed, dispute the rest in writing, and still apply later. Withholding everything invites fees and a court claim; paying everything and staying quiet gives up the challenge. Start by asking for the summary of costs and the invoices: many disputes end there.`;
    case "check":
      return "Most of what makes a service charge payable is paperwork with yes-or-no answers: is the landlord's name and address on the demand, did the summary of your rights come with it, is anything in it more than 18 months old, and were you consulted before works over £250. Those decide more bills than arguments about price do, and they're quick to check. Ask for the invoices and the consultation notices; the tool redoes the sum when you know.";
    case "payable":
      return `The demand has what it needs, nothing is out of time, and there's no unconsulted works bill. If it still looks too high, the right next step is the summary of costs and the invoices, not withholding: ${tribunal} can decide reasonableness after you've paid as well as before.`;
  }
}

export type DateLine = { on: string; title: string; body: string };

export function datesOf(inp: ServiceChargeInputs, read: ServiceChargeRead, today: string): DateLine[] {
  const out: DateLine[] = [];
  if (!read.covered) return out;
  if (isISODate(inp.dueOn) && !read.invalid && read.verdict !== "court" && inp.paid !== "all")
    out.push({
      on: inp.dueOn,
      title: read.contested > 0 ? (read.payNow > 0 ? `Pay the ${money(read.payNow)} that isn't in dispute` : "Send the letter disputing the bill") : "The service charge is due",
      body: read.contested > 0 ? "And send the letter disputing the rest, before this date." : "Pay by this date, or write before it if you're challenging anything.",
    });
  if (inp.where === "england") {
    out.push({
      on: REFORM_FIRST,
      title: "The first of the 2024 Act's service charge changes start",
      body: "In England. Check what's in force before your next bill.",
    });
    out.push({
      on: REFORM_FORMS,
      title: "Standard service charge demands and accounts due to start",
      body: "In England, for private landlords (social landlords from November 2028). Details still being finalised.",
    });
  }
  return out.filter((d) => d.on >= today).sort((a, b) => (a.on < b.on ? -1 : a.on > b.on ? 1 : 0));
}

export function remindersOf(inp: ServiceChargeInputs, read: ServiceChargeRead, today: string): DateLine[] {
  const out: DateLine[] = [];
  for (const d of datesOf(inp, read, today)) {
    if (d.on === inp.dueOn) {
      const before = addDaysISO(d.on, -5);
      out.push({ on: before >= today ? before : today, title: `Service charge: ${d.title.charAt(0).toLowerCase()}${d.title.slice(1)}`, body: `Due ${letterDate(d.on)}. ${d.body}` });
    } else out.push({ ...d, title: `Leasehold: ${d.title.charAt(0).toLowerCase()}${d.title.slice(1)}` });
  }
  return out.filter((d) => d.on >= today);
}

export type Message = { id: string; title: string; note: string; text: string };

export function messagesOf(inp: ServiceChargeInputs, read: ServiceChargeRead): Message[] {
  const out: Message[] = [];
  const r = read;
  if (!r.covered) return out;
  const flat = "[flat number and building]";
  const demandLine = isISODate(inp.demandOn) ? `your demand dated ${letterDate(inp.demandOn)}` : "your demand dated [date]";
  const to = "[Landlord or managing agent]";

  if (r.verdict === "safety") {
    out.push({
      id: "safety",
      title: "To the landlord: the building safety protections",
      note: "Send it before paying anything for safety works. If you think your lease qualifies, fill in the leaseholder deed of certificate the landlord sends (or ask for one) and keep the evidence: your address history and what you owned on 14 February 2022.",
      text: `${to}

${flat}

I've received ${demandLine}, which includes costs for building safety work.

I believe my lease is a qualifying lease under the Building Safety Act 2022. Before I pay anything towards these costs, please:

1. Send me the landlord's certificate and the leaseholder deed of certificate, if you haven't already;
2. Say which costs relate to cladding remediation (which can't be charged to a qualifying leaseholder) and which to other relevant defects, and the cap you've applied to me;
3. Confirm that no part of these costs will be charged to me while this is being confirmed, and that no late fees will be added.

Thank you,
[Your name]`,
    });
  }

  if (r.verdict !== "court") {
    const asks = [
      "a written summary of the relevant costs for the period this demand covers, under section 21 of the Landlord and Tenant Act 1985, and then the chance to inspect (or receive copies of) the invoices, receipts and accounts under section 22;",
    ];
    if (r.works > 0 || inp.bill === "works")
      asks.push("copies of every notice you served under section 20 for the works, with the dates they were sent and the estimates obtained;");
    if (r.cutoff) asks.push(`the date each cost in the demand was incurred (invoiced or paid), and copies of any notice you say you served under section 20B(2) for costs incurred before ${letterDate(r.cutoff)};`);
    if (inp.reasons.includes("insurance")) asks.push("a summary of the buildings insurance, including the premium, the insurer, any commission paid to you or the agent, and the other quotes considered;");
    if (inp.reasons.includes("management")) asks.push("the management agreement, and what the management fee covers;");
    if (inp.reasons.includes("reserve")) asks.push("the latest reserve fund statement and any planned maintenance report it is based on;");
    out.push({
      id: "info",
      title: "To the landlord or agent: the summary, the invoices and the notices",
      note: "It costs nothing to ask. They should send the summary within a month of the request (or six months from the end of the accounting period, if that's later); then you have six months to ask to see the invoices. Asking is not refusing to pay, and many disputes end with the answer.",
      text: `${to}

${flat}

Regarding ${demandLine}.

Please send me:

${asks.map((a, i) => `${i + 1}. ${a.charAt(0).toUpperCase()}${a.slice(1)}`.replace(/;$/, i === asks.length - 1 ? "." : ";")).join("\n")}

Thank you,
[Your name]
[Address]`,
    });
  }

  if (r.verdict === "not-yet") {
    out.push({
      id: "notyet",
      title: "To the landlord or agent: why you're holding the payment",
      note: "Firm and short. Put the money aside: once they correct it, the bill is due. Keep the original demand and envelope as evidence of what came with it.",
      text: `${to}

${flat}

${demandLine.charAt(0).toUpperCase()}${demandLine.slice(1)} doesn't include ${andList(r.missing)}.${inp.nameAddress === "no" ? "\n\nUnder sections 47 and 48 of the Landlord and Tenant Act 1987, the amount is treated as not due until the landlord's name and an address in England and Wales for notices are given." : ""}${inp.summary === "no" ? "\n\nUnder section 21B of the Landlord and Tenant Act 1985 I'm entitled to withhold payment until the summary of rights and obligations is provided, and no provision of the lease about late payment applies meanwhile." : ""}

I'm not refusing to pay what's properly due. Please send a corrected demand, and confirm that no late fees, interest or administration charges will be added for the period before it.

Thank you,
[Your name]`,
    });
  }

  if (r.contested > 0 && r.verdict !== "not-yet") {
    const grounds: string[] = [];
    if (r.stale > 0)
      grounds.push(`${money(r.stale)} relates to costs incurred more than 18 months before the demand${r.cutoff ? ` (before ${letterDate(r.cutoff)})` : ""}. I have no record of a notice under section 20B(2) of the Landlord and Tenant Act 1985, so under section 20B(1) these costs are not payable.`);
    if (r.overCap > 0)
      grounds.push(`My contribution to the works is ${money(r.works)}. The consultation requirements under section 20 of the 1985 Act and the Service Charges (Consultation Requirements) (${inp.where === "wales" ? "Wales) Regulations 2004" : "England) Regulations 2003"} were not complied with${inp.consulted === "partial" ? " in full" : ""}, and I'm not aware of any dispensation, so my contribution is limited to £250 and I dispute the remaining ${money(r.overCap)}.`);
    if (r.disputed > 0) {
      const why = inp.reasons
        .filter((x) => x === "price" || x === "quality" || x === "lease" || x === "insurance" || x === "management" || x === "reserve")
        .map((x) =>
          x === "price"
            ? "the costs are higher than reasonable for the work"
            : x === "quality"
              ? "the work was not done to a reasonable standard [or: wasn't done]"
              : x === "lease"
                ? "I don't believe the lease permits this charge [quote the clause]"
                : x === "insurance"
                  ? "the insurance premium is higher than reasonable [say what comparable quotes show]"
                  : x === "management"
                    ? "the management fee is not reasonable for the services provided"
                    : "the reserve fund demand is not reasonable in amount [or: not provided for by the lease]",
        );
      grounds.push(`I dispute ${money(r.disputed)} [say which items] under section 19 of the 1985 Act: ${why.length ? andList(why) : "[say why]"}.`);
    }
    if (r.fees > 0)
      grounds.push(`The ${money(r.fees)} of fees or legal costs are administration charges under Schedule 11 to the Commonhold and Leasehold Reform Act 2002. Please show the lease clause that allows them, and how they were worked out; I dispute them as unreasonable.`);
    out.push({
      id: "dispute",
      title: "To the landlord or agent: paying the undisputed part, disputing the rest",
      note: `${inp.paid === "all" ? "You've paid: you can still challenge it, and ask for the disputed part back." : r.payNow > 0 ? `Send it before the due date, with the payment of ${money(r.payNow)}.` : "Send it before the due date."} Paying that part doesn't stop you challenging anything later (section 27A(5)). If they won't move, ${inp.where === "wales" ? "the Leasehold Valuation Tribunal" : "the property tribunal"} decides.`,
      text: `${to}

${flat}

Regarding ${demandLine} for ${money(r.total)}.

${inp.paid === "all" ? `I've paid the demand in full. I dispute ${money(r.contested)} of it, for the reasons below, and ask you to refund or credit that amount.` : r.payNow > 0 ? `I'm paying ${money(r.payNow)} today, which is the part I don't dispute. I dispute the remaining ${money(r.contested)}, for these reasons:` : `I dispute the whole of it, for these reasons:`}

${grounds.map((g, i) => `${i + 1}. ${g}`).join("\n\n")}

${inp.paid === "all" ? "My payment was made without admitting that the disputed sums are payable (section 27A(5) of the 1985 Act)." : r.payNow > 0 ? "My payment is made without admitting that any other sum is payable." : "I'm not refusing to pay what's properly due, and will pay any amount that's shown to be payable."}

Please confirm that, while this is in dispute, no late fees, interest or administration charges will be added, and that no steps towards forfeiture or a court claim will be taken. If we can't resolve this, I'll ask the tribunal to decide what's payable under section 27A of the 1985 Act, and I'll ask for orders under section 20C and paragraph 5A of Schedule 11 to the 2002 Act so that your costs of the proceedings aren't charged to me.

Thank you,
[Your name]
[Address]`,
    });
  }

  if (r.verdict === "forfeit" || r.verdict === "court") {
    out.push({
      id: "reply",
      title: r.verdict === "court" ? "To the landlord's solicitors: alongside your defence" : "To the landlord or their solicitors: the reply to the threat",
      note: r.verdict === "court"
        ? "This doesn't replace the reply to the court: send the response pack within 14 days. Ask in the defence for the service charge question to be transferred to the tribunal."
        : "Keep it calm and put everything in writing. If a ‘section 146 notice’ arrives, get advice that week: Leasehold Advisory Service (LEASE), Citizens Advice, or a solicitor. If you have a mortgage, the lender may pay the landlord and add it to your loan; tell the lender it's disputed.",
      text: `[Landlord or solicitors]

${flat}

I've received your letter dated [date] about service charges of ${money(r.total)}.

${r.payNow > 0 && r.contested > 0 ? `I've paid [or: I'm paying] ${money(r.payNow)}, the part I don't dispute. ` : ""}I dispute ${r.contested > 0 ? `the remaining ${money(r.contested)}` : "the amount claimed"}[, for the reasons in my letter of [date]]. I haven't agreed or admitted it, and no tribunal or court has decided it is payable, so under section 81 of the Housing Act 1996 the lease can't be forfeited for it.${r.belowForfeit ? ` The amount is also below the £350 limit in section 167 of the Commonhold and Leasehold Reform Act 2002.` : ""}

${r.verdict === "court" ? "I'll be asking the court to transfer the question of what's payable to the First-tier Tribunal (Property Chamber)." : "If we can't agree, I'm willing for the tribunal to decide what's payable."} Please send the information I've asked for${r.verdict === "court" ? "" : ", and confirm no further action will be taken while the amount is in dispute"}.

[Your name]`,
    });
  }
  return out;
}

export function stepsOf(inp: ServiceChargeInputs, read: ServiceChargeRead): string[] {
  const r = read;
  const s: string[] = [];
  if (!r.covered) {
    if (inp.who === "estate") s.push("Find the deed that sets the estate charge (your transfer, or a deed of covenant you signed when buying) and read the clause on what can be charged.");
    if (inp.who === "estate") s.push("Ask the management company in writing for the accounts and the budget, and what each line is spent on.");
    if (inp.where === "scotland") s.push("Write to the factor first, quoting the code of conduct; then apply to the Housing and Property Chamber if it isn't resolved.");
    if (inp.where === "ni") s.push("Ask for the accounts and invoices, and take them to Housing Rights or Advice NI.");
    if (inp.who === "renter") s.push("Ask the landlord which clause of the tenancy lets them charge this, and what it covers.");
    return s;
  }
  if (r.verdict === "court")
    s.push("Fill in the response pack within 14 days of service. Admit and pay any part you don't dispute; defend the rest, saying why, and ask for a transfer to the property tribunal. Free help: the Leasehold Advisory Service (LEASE), Citizens Advice.");
  s.push("Find the lease and read the service charge clause and its schedule: what can be charged, your share, and when.");
  s.push("Ask for the summary of costs and the invoices (the first message below). It costs nothing and changes nothing about what you owe.");
  if (r.cutoff) s.push(`Check the invoice dates against ${letterDate(r.cutoff)}: anything before it, without a written warning in time, isn't payable.`);
  if (inp.bill === "works" || r.works > 0) s.push("Find the consultation notices, if any came: a notice of intention and then a notice with estimates, each with 30 days to reply.");
  if (r.contested > 0 && !r.invalid)
    s.push(
      inp.paid === "all"
        ? `You've paid. Send the letter disputing ${money(r.contested)} and asking for it back: paying doesn't count as agreeing, and the tribunal can decide it after payment too.`
        : r.payNow > 0
          ? `Pay ${money(r.payNow)} by the due date, with the letter disputing the rest. Don't withhold the lot.`
          : "Send the letter disputing the bill before the due date. Check the figures you've entered: they come to the whole bill.",
    );
  if (r.invalid) s.push("Put the money aside and send the letter explaining why. It'll be due once they correct the demand.");
  if (inp.reasons.includes("price") || inp.reasons.includes("insurance")) s.push("Gather evidence on price: quotes for the same work, the insurer's other quotes, what similar blocks pay. Talk to your neighbours: a joint challenge costs each of you less.");
  if (r.contested > 0 && r.verdict !== "court")
    s.push(`No agreement after a few weeks? ${inp.where === "wales" ? "Apply to the Leasehold Valuation Tribunal" : `Apply to the property tribunal (about ${money(TRIBUNAL_APPLY)} to apply and ${money(TRIBUNAL_HEARING)} for a hearing; help with fees if your income is low)`}, and tick the boxes for orders under section 20C and paragraph 5A so the landlord's legal costs can't come back on your bill.`);
  return s;
}

export function keepList(read: ServiceChargeRead): string[] {
  const out = [
    "The lease (the Land Registry has a copy for a few pounds if you can't find yours).",
    "Every demand, with the pages that came with it, and the envelope or email it came in.",
    "Every notice about works, and any letter saying costs had been spent and would be charged later.",
  ];
  if (read.contested > 0) out.push("Proof of what you paid and when, and a copy of each letter you send.");
  out.push("Photos of the work, or the lack of it, with dates.");
  return out;
}

export function serviceChargeRule(inp: ServiceChargeInputs, read: ServiceChargeRead): string {
  void inp;
  if (!read.covered) return "Before I pay a charge I don't understand, I ask in writing what it's for and which clause allows it.";
  return "Check the yes-or-no rules first (the names, the summary, 18 months, £250), then pay what's clearly owed and argue the rest in writing. Paying isn't agreeing.";
}

export function serviceChargeSummary(inp: ServiceChargeInputs, read: ServiceChargeRead, today = todayISO()): string {
  const lines = [`Service charge: ${serviceChargeHeadline(inp, read)}`, "", serviceChargeBody(inp, read), ""];
  if (read.checks.length) {
    lines.push("The checks:");
    for (const c of read.checks)
      lines.push(`- ${c.title} (${c.law}): ${c.status === "pass" ? "passes" : c.status === "fail" ? "fails" : c.status === "na" ? "not needed" : "to check"}. ${c.note}`);
    lines.push("");
  }
  if (read.covered && read.total > 0) lines.push(`Pay now: ${money(read.payNow)}. In question: ${money(read.contested)}.`, "");
  const d = datesOf(inp, read, today);
  if (d.length) {
    lines.push("Dates:");
    for (const x of d) lines.push(`- ${letterDate(x.on)}: ${x.title}. ${x.body}`);
    lines.push("");
  }
  lines.push(`Rule: ${serviceChargeRule(inp, read)}`, "", "From https://bettereveryday.vercel.app/servicecharge. Not legal advice.");
  return lines.join("\n");
}

const WHERES: Exclude<Where, "">[] = ["england", "wales", "scotland", "ni"];
const WHOS: Exclude<Who, "">[] = ["leasehold", "estate", "renter"];
const BILLS: Exclude<Bill, "">[] = ["regular", "balancing", "works", "fees"];
const YESNO: Exclude<YesNo, "">[] = ["yes", "no", "unsure"];
const CONSULTED: Exclude<Consulted, "">[] = ["full", "partial", "none", "unsure"];
const PAIDS: Exclude<Paid, "">[] = ["no", "part", "all"];
const LETTERS: Exclude<Letter, "">[] = ["none", "reminder", "forfeit", "court"];
const REASON_IDS: Reason[] = REASONS.map((r) => r.id);

function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}

function str(v: unknown, max = 20): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

function date(v: unknown): string {
  return typeof v === "string" && isISODate(v) ? v : "";
}

export function parseServiceChargeInputs(raw: unknown): ServiceChargeInputs {
  if (!raw || typeof raw !== "object") return BLANK_SERVICECHARGE;
  const v = raw as Record<string, unknown>;
  const reasons = Array.isArray(v.reasons) ? (v.reasons.filter((x) => typeof x === "string" && (REASON_IDS as string[]).includes(x)) as Reason[]) : [];
  return {
    where: oneOf(v.where, WHERES),
    who: oneOf(v.who, WHOS),
    bill: oneOf(v.bill, BILLS),
    demandOn: date(v.demandOn),
    dueOn: date(v.dueOn),
    amount: str(v.amount),
    nameAddress: oneOf(v.nameAddress, YESNO),
    summary: oneOf(v.summary, YESNO),
    worksShare: str(v.worksShare),
    consulted: oneOf(v.consulted, CONSULTED),
    safety: oneOf(v.safety, YESNO),
    hasOld: oneOf(v.hasOld, YESNO),
    oldShare: str(v.oldShare),
    warned: oneOf(v.warned, YESNO),
    disputed: str(v.disputed),
    reasons: Array.from(new Set(reasons)),
    fees: str(v.fees),
    paid: oneOf(v.paid, PAIDS),
    letter: oneOf(v.letter, LETTERS),
  };
}

/**
 * The worked example: a flat in a block of twelve. The half-yearly demand
 * adds a roof bill nobody was consulted on and a lift repair from early 2025
 * that was never mentioned.
 */
export function serviceChargeExample(today = todayISO()): ServiceChargeInputs {
  const demandOn = addDaysISO(today, -6);
  return {
    where: "england",
    who: "leasehold",
    bill: "works",
    demandOn,
    dueOn: addDaysISO(today, 24),
    amount: "£4,960",
    nameAddress: "yes",
    summary: "yes",
    worksShare: "£3,400",
    consulted: "none",
    safety: "no",
    hasOld: "yes",
    oldShare: "£600",
    warned: "no",
    disputed: "",
    reasons: [],
    fees: "",
    paid: "no",
    letter: "none",
  };
}
