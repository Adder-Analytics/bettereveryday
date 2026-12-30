/**
 * The read behind "Money You've Lost Track Of: Is Some of It Yours, and Where
 * Do You Look?" (/unclaimed).
 *
 * Lost money is rarely lost. It's sitting where it was left, under a name, an
 * address or an employer that used to be true. A pension pot keeps the address
 * you had at 24; a bank account keeps the surname you had before you married;
 * a Child Trust Fund was opened by HMRC for a baby and never told the adult.
 * Every free tracing service searches by those old details, so the search has
 * to be run by who you were, not who you are. That's the idea the tool is built
 * on: it collects the old names, addresses and employers once and turns them
 * into a list of searches, each with the details it needs.
 *
 * The figures (from search summaries; gov.uk, ofgem.gov.uk and nsandi.com were
 * not fetched directly; see docs/2026-12-30-session-notes.md):
 *
 *   - Child Trust Funds: every child born 1 September 2002 to 2 January 2011
 *     got one. HMRC (2026): about 827,000 matured accounts unclaimed, average
 *     about £2,310 (April 2026). The year before: 758,000, £2,242, £1.5bn.
 *     Find the provider with HMRC's free "Find a Child Trust Fund" form (16 or
 *     over; Government Gateway or One Login, or print and post). HMRC replies
 *     by letter naming the provider, usually within 3 weeks; if nothing after
 *     6 weeks, write to Charities, Savings and International 1, HMRC, BX9 1AU.
 *     It doesn't give the value; the provider does. HMRC writes only by post.
 *     Take control at 16, withdraw at 18; a matured account stays the
 *     holder's.
 *   - Pensions: PPI's 2026 lost-pensions report (via Professional Pensions,
 *     ClearScore): over 3 million lost pots, average £6,220, £18.7bn (the
 *     2024 report said 3.3m and £31.1bn). The Pension Tracing Service is free
 *     (gov.uk/find-pension-contact-details, 0800 731 0175 per gov.uk; other
 *     sites list 0800 731 0193). It gives contact details, not whether you
 *     have a pension or its value. About 834,000 used it in 2025 (DWP FOI).
 *     Auto-enrolment, phased in from October 2012 to 2018: workers aged 22 to
 *     State Pension age earning over £10,000 a year are enrolled by default.
 *     Pensions dashboards: connection deadline 31 October 2026 passed; public
 *     launch said to be summer 2027 (minister, 19 November 2026).
 *   - Bank, building society and NS&I accounts: My Lost Account
 *     (mylostaccount.org.uk), free, 70+ providers including NS&I. After 15
 *     years of no activity a balance can move to the Reclaim Fund under the
 *     Dormant Assets scheme, but it stays reclaimable, through the original
 *     bank, at any time.
 *   - Premium Bonds: about 2.85 million unclaimed prizes worth £126.8m
 *     (September 2026); over 9 in 10 are £25 or £50. "Unclaimed" after 18
 *     months, but no time limit. On a death, bonds stay in the draws for up
 *     to 12 months from the date of death (several sources), then must be
 *     cashed in.
 *   - Energy: Ofgem (2025): about 1.9 million closed accounts holding about
 *     £240m of credit; over 90% of closed-account credit is returned
 *     automatically; final bill within six weeks, refund within 10 working
 *     days of it; you can claim at any time; untraceable balances go to
 *     charitable funds after two years of trying, but the supplier still has
 *     to refund you. A failed supplier's credit is protected and passed to
 *     the supplier Ofgem appoints. Northern Ireland is regulated separately
 *     (the Utility Regulator; complaints via the Consumer Council).
 *   - From memory, to verify: the Death Notification Service (notifies many
 *     banks and building societies at once, free); Royal Mail's redirection
 *     for someone who has died; registrars' free tracing of unclaimed
 *     dividends; the Unclaimed Assets Register being a paid search.
 *
 * Nothing here is sent anywhere. The NI number is never asked for or stored;
 * the tool only says when a search needs it. Pure data and functions, no
 * React, so the read can be checked by a script.
 */

import { addDaysISO, addMonthsISO, isISODate, letterDate, todayISO } from "./refund";

export { isISODate, letterDate, todayISO };

export type Who = "" | "me" | "died";
export type Nation = "" | "gb" | "ni";
export type Status = "" | "asked" | "found" | "none";
export type Odds = "likely" | "possible" | "check";

/** Things the person once had, which open a search. */
export type Had = "bonds" | "accounts" | "shares" | "policy" | "energy" | "renter";

export type Progress = { status: Status; on: string };

export type UnclaimedInputs = {
  who: Who;
  /** Their name, for the letters (died mode); optional. */
  name: string;
  /** ISO date of birth. */
  born: string;
  /** ISO date of death, in "died" mode. */
  died: string;
  nation: Nation;
  /** Other names used, comma-separated: "Jo Green, Joanne Smith". */
  oldNames: string;
  /** Previous addresses, one per line. */
  addresses: string;
  /** Past employers, one per line: "Tesco, 2014–2017". */
  jobs: string;
  had: Had[];
  /** Per search id: where it's got to. */
  progress: Record<string, Progress>;
};

export const BLANK_UNCLAIMED: UnclaimedInputs = {
  who: "",
  name: "",
  born: "",
  died: "",
  nation: "",
  oldNames: "",
  addresses: "",
  jobs: "",
  had: [],
  progress: {},
};

/* ---- Figures ---- */

export const CTF_FROM = "2002-09-01";
export const CTF_TO = "2011-01-02";
export const CTF_AVERAGE = 2310;
export const CTF_UNCLAIMED = 827000;
export const POT_AVERAGE = 6220;
export const LOST_POTS = "over 3 million";
export const PRIZES_UNCLAIMED = "about 2.85 million";
export const PRIZES_VALUE = "£126.8 million";
export const ENERGY_ACCOUNTS = "about 1.9 million";
export const ENERGY_VALUE = "about £240 million";
/** Auto-enrolment began in October 2012; treat 2013 onwards as covered. */
export const AUTO_ENROL_YEAR = 2013;
export const AUTO_ENROL_AGE = 22;
export const DORMANT_YEARS = 15;
/** Bonds stay in the draws for up to this many months after a death. */
export const BOND_DEATH_MONTHS = 12;
export const DASHBOARD_LAUNCH = "summer 2027";
export const PTS_PHONE = "0800 731 0175";

/** How long each kind of search usually takes to answer, in days, before a chase is fair. */
export const WAIT_DAYS: Record<string, number> = {
  ctf: 42,
  pension: 30,
  accounts: 90,
  bonds: 30,
  energy: 28,
  shares: 30,
  policy: 30,
  deposit: 14,
  tax: 30,
  dns: 30,
  post: 365,
};

/* ---- Parsing ---- */

export type Job = { name: string; from: number | null; to: number | null };

const YEAR_RE = /\b(19[5-9]\d|20[0-4]\d)\b/g;

/** "Tesco, 2014–2017" → { name: "Tesco", from: 2014, to: 2017 }. "Boots 2009" → one year. */
export function parseJob(line: string): Job | null {
  const raw = line.trim();
  if (!raw) return null;
  const years = (raw.match(YEAR_RE) ?? []).map(Number);
  const now = /\b(now|present|current|today)\b/i.test(raw);
  const name = raw
    .replace(YEAR_RE, "")
    .replace(/\b(now|present|current|today|from|to|until|since)\b/gi, "")
    .replace(/[–—\-,;:()/]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!name) return null;
  const from = years.length ? Math.min(...years) : null;
  const to = now ? new Date().getFullYear() : years.length ? Math.max(...years) : null;
  return { name: name.slice(0, 60), from, to };
}

export function parseJobs(raw: string): Job[] {
  return raw
    .split(/\r?\n/)
    .map(parseJob)
    .filter((j): j is Job => j !== null)
    .slice(0, 12);
}

export function parseLines(raw: string, max = 10): string[] {
  return raw
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, max);
}

export function parseNames(raw: string): string[] {
  return raw
    .split(/[,;\n]/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 6);
}

/** Whole years between two ISO dates. */
export function ageOn(bornISO: string, onISO: string): number | null {
  if (!isISODate(bornISO) || !isISODate(onISO)) return null;
  const [by, bm, bd] = bornISO.split("-").map(Number);
  const [y, m, d] = onISO.split("-").map(Number);
  let age = y - by;
  if (m < bm || (m === bm && d < bd)) age -= 1;
  return age;
}

export function ctfEligible(bornISO: string): boolean {
  return isISODate(bornISO) && bornISO >= CTF_FROM && bornISO <= CTF_TO;
}

function read_age(inp: UnclaimedInputs, today: string): number | null {
  return ageOn(inp.born, today);
}

/* ---- The read ---- */

export type Search = {
  id: string;
  /** Which family of search, for waits and letters. */
  kind: string;
  label: string;
  odds: Odds;
  /** Why it's likely, or possible: the reasoning, in a sentence or two. */
  why: string;
  /** Where to look: the free, official route. */
  where: string;
  /** What to have to hand. */
  need: string[];
  /** What comes back, and how long it takes. */
  back: string;
  /** A figure to set expectations, if there is one. */
  value?: string;
  /** The trap to avoid, if there is one. */
  trap?: string;
};

export type UnclaimedRead = {
  who: Exclude<Who, "">;
  age: number | null;
  names: string[];
  addresses: string[];
  jobs: Job[];
  searches: Search[];
  likely: number;
  /** Date the bonds leave the draws (died mode, ISO), when known. */
  bondsOut: string | null;
};

export function unclaimedReady(inp: UnclaimedInputs): boolean {
  if (!inp.who) return false;
  if (inp.who === "died") return true;
  return isISODate(inp.born) || inp.jobs.trim() !== "" || inp.had.length > 0 || inp.addresses.trim() !== "";
}

function nameList(names: string[]): string {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

function pensionOdds(job: Job, born: string): { odds: Odds; why: string } {
  const end = job.to ?? job.from;
  if (end === null)
    return {
      odds: "possible",
      why: "Add the years you worked there to sharpen this. Since auto-enrolment (phased in from 2012), almost every employer has had to put staff aged 22 or over earning more than £10,000 a year into a pension.",
    };
  const bornYear = isISODate(born) ? Number(born.slice(0, 4)) : null;
  const oldEnough = bornYear === null || end - bornYear >= AUTO_ENROL_AGE;
  if (end >= AUTO_ENROL_YEAR && oldEnough)
    return {
      odds: "likely",
      why: `You were there after auto-enrolment began. If you were ${AUTO_ENROL_AGE} or over and earned more than £10,000 a year, the employer had to enrol you in a pension unless you opted out, so a pot was very likely opened whether or not you remember choosing one.`,
    };
  if (end >= AUTO_ENROL_YEAR)
    return {
      odds: "possible",
      why: `Auto-enrolment starts at ${AUTO_ENROL_AGE}, so under that age you'd only have a pension there if you asked to join, or the employer enrolled everyone.`,
    };
  return {
    odds: "possible",
    why: "This was before auto-enrolment, when only some employers ran a scheme, and you often had to sign up. Large employers, the public sector, banks and utilities usually did. Old final salary schemes are worth the most to find.",
  };
}

export function readUnclaimed(inp: UnclaimedInputs, today = todayISO()): UnclaimedRead | null {
  if (!unclaimedReady(inp)) return null;
  const who = inp.who as Exclude<Who, "">;
  const died = who === "died";
  const age = ageOn(inp.born, died && isISODate(inp.died) ? inp.died : today);
  const names = parseNames(inp.oldNames);
  const addresses = parseLines(inp.addresses);
  const jobs = parseJobs(inp.jobs);
  const has = (h: Had) => inp.had.includes(h);
  const they = died ? "they" : "you";
  const ni = inp.nation === "ni";
  const allNames = names.length ? ` Run it once for each name ${they} used (${nameList(names)}).` : "";
  const out: Search[] = [];

  /* Death-specific first moves. */
  if (died) {
    out.push({
      id: "dns",
      kind: "dns",
      label: "Every bank and building society at once",
      odds: "likely",
      why: "Most people have an account somewhere their family doesn't know about. One notice to many banks is faster than guessing which ones.",
      where: "The Death Notification Service (deathnotificationservice.co.uk), free, tells many banks and building societies at once. Those that hold an account contact you. Then run My Lost Account below for anything older.",
      need: ["The death certificate", "Their full name, date of birth and last address", "Your details as executor or next of kin"],
      back: "Each bank that holds an account replies separately, usually within a few weeks.",
    });
    out.push({
      id: "post",
      kind: "post",
      label: "Their post, for a year",
      odds: "check",
      why: "Statements, prize letters, pension updates and dividend slips keep arriving after a death. A year of post is a map of everything that still writes to them.",
      where: "Royal Mail's redirection service has an option for someone who has died, set up by the executor. It isn't free, but it often finds what no search does.",
      need: ["The death certificate", "Proof you're the executor or administrator"],
      back: "Mail is redirected for the period you pay for. Note every sender.",
    });
  }

  /* Child Trust Fund. */
  if (!died && ctfEligible(inp.born)) {
    const under16 = age !== null && age < 16;
    const under18 = age !== null && age < 18;
    out.push({
      id: "ctf",
      kind: "ctf",
      label: "A Child Trust Fund",
      odds: "likely",
      why: `${they === "you" ? "You were" : "They were"} born between 1 September 2002 and 2 January 2011, so the government opened a Child Trust Fund for you and paid in at least £250. If a parent never chose a provider, HMRC opened one itself. About ${(CTF_UNCLAIMED / 1000).toFixed(0)},000 matured accounts haven't been claimed.${under18 ? (under16 ? " It matures at 18; until 16, a parent or guardian can find and manage it." : " You can take charge of it now, at 16, and take the money out at 18.") : " It matured at 18, and the money is still yours: a matured account doesn't expire."}`,
      where: under16
        ? "A parent or guardian uses HMRC's free \"Find a Child Trust Fund\" service on gov.uk."
        : "HMRC's free \"Find a Child Trust Fund\" form on gov.uk. Sign in with a Government Gateway ID or GOV.UK One Login, or print the form and post it.",
      need: ["Full name", "Date of birth", "Address (and the address you grew up at, if different)", "National Insurance number, if you have it"],
      back: "HMRC writes back with the name of the provider, usually within 3 weeks. It doesn't say how much is in it; the provider does. Nothing after 6 weeks? Write to Charities, Savings and International 1, HMRC, BX9 1AU.",
      value: `About £${CTF_AVERAGE.toLocaleString("en-GB")} on average (HMRC, April 2026). Many are less; some are much more.`,
      trap: "HMRC only writes about Child Trust Funds by post. A text, email or call saying yours is ready to release is a scam, and firms that charge to find one are charging for a free form.",
    });
  }

  /* Workplace pensions, one per job. */
  for (const [i, j] of jobs.entries()) {
    const { odds, why } = pensionOdds(j, inp.born);
    const years = j.from !== null ? (j.to !== null && j.to !== j.from ? ` (${j.from}–${j.to})` : ` (${j.from})`) : "";
    out.push({
      id: `pension-${i}`,
      kind: "pension",
      label: `A workplace pension from ${j.name}${years}`,
      odds,
      why,
      where: `The Pension Tracing Service (gov.uk/find-pension-contact-details, or ${PTS_PHONE}), free. Search by the employer's name as it was then. If the firm was taken over, search the old name too. It gives the scheme's contact details; then write to the scheme.`,
      need: [
        "The employer's name then, and where it was based",
        "Roughly when you worked there",
        "National Insurance number",
        ...(addresses.length ? [`The address ${they} lived at then`] : []),
        ...(names.length ? [`The name ${they} used then`] : []),
      ],
      back: "The tracing service answers on screen at once. The scheme usually replies to a letter within a month, with the value and what to do next.",
      value: `The average lost pot is about £${POT_AVERAGE.toLocaleString("en-GB")} (Pensions Policy Institute, 2026).`,
      trap: "Leave it where it is until you know what it is. Some old pensions carry guarantees (a guaranteed annuity rate, a final salary promise) that a transfer would lose, and a cold call offering to \"release\" or consolidate it is a red flag.",
    });
  }
  if (!jobs.length && !died && (read_age(inp, today) ?? 99) >= 18) {
    out.push({
      id: "pension-any",
      kind: "pension",
      label: "A workplace pension from an old job",
      odds: "possible",
      why: "Add your past employers above, one a line with the years, and each becomes its own search. Since 2012, almost every job where you earned over £10,000 a year came with a pension by default, and people change job about every five years.",
      where: `The Pension Tracing Service (gov.uk/find-pension-contact-details, or ${PTS_PHONE}), free, searches by employer name.`,
      need: ["Each employer's name then", "Roughly when", "National Insurance number"],
      back: "Contact details at once; the scheme replies to a letter within about a month.",
      value: `The average lost pot is about £${POT_AVERAGE.toLocaleString("en-GB")}.`,
    });
  }
  if (died) {
    out.push({
      id: "pension-death",
      kind: "pension",
      label: "Death benefits from their pensions",
      odds: "check",
      why: `A pension can pay a lump sum or an income after death, often to whoever they named on a form, outside the will. It's only paid if the scheme is told.${jobs.length ? "" : " Add their past employers above and each becomes a tracing search of its own."}`,
      where: `Tell any scheme already paying them a pension, and each one the Pension Tracing Service (gov.uk/find-pension-contact-details, or ${PTS_PHONE}) finds from their employers' names. Ask what's payable and to whom.`,
      need: ["The death certificate", "Their National Insurance number", "The scheme or policy numbers, if you have them"],
      back: "Schemes decide who gets a discretionary lump sum, which can take a few months.",
    });
  }

  /* Bank, building society and NS&I accounts. */
  const accountsOdds: Odds = has("accounts") || names.length > 0 || died ? "likely" : addresses.length ? "possible" : "check";
  out.push({
    id: "accounts",
    kind: "accounts",
    label: "Old bank, building society and NS&I accounts",
    odds: accountsOdds,
    why:
      accountsOdds === "likely"
        ? has("accounts")
          ? `${died ? "They" : "You"} had an account ${they} stopped using. Banks lose touch when the address or name changes, and after ${DORMANT_YEARS} years a balance can be moved to the Reclaim Fund. It's still ${died ? "the estate's" : "yours"}, at any time, through the original bank.`
          : died
            ? "An old savings account, a building society book from years ago, an NS&I bond: the family rarely knows about all of them."
            : "Accounts are filed under the name on them. After a name change, a bank can hold an account it can't match to you."
        : "A child's savings account, a student account, a building society book you were given: worth one free search under each old address.",
    where: `My Lost Account (mylostaccount.org.uk), free, covers more than 70 banks and building societies and NS&I in one form.${allNames}`,
    need: [
      `Every address ${they} lived at, as far back as you can`,
      ...(names.length ? ["Each name used"] : []),
      "Any bank names you remember, or an old passbook or statement",
      ...(died ? ["The death certificate"] : []),
    ],
    back: "Each bank searches and replies to you directly. It can take up to three months, and you only hear from those that find something.",
    trap: "If the bank still has your current address, the account isn't \"lost\" to them and won't show up here: ask that bank directly.",
  });

  /* Premium Bonds. */
  const bondsOut = died && isISODate(inp.died) ? addMonthsISO(inp.died, BOND_DEATH_MONTHS) : null;
  out.push({
    id: "bonds",
    kind: "bonds",
    label: died ? "Premium Bonds, and prizes they never collected" : "Premium Bonds prizes you never collected",
    odds: has("bonds") ? "likely" : "check",
    why: has("bonds")
      ? `Prizes go to the address NS&I has. After a move, they wait. There are ${PRIZES_UNCLAIMED} unclaimed prizes worth ${PRIZES_VALUE}, with no time limit on claiming.${died ? ` Bonds stay in the draws for up to ${BOND_DEATH_MONTHS} months from the date of death, then have to be cashed in.` : ""}`
      : died
        ? `Plenty of people held a few Premium Bonds and never mentioned them. There are ${PRIZES_UNCLAIMED} unclaimed prizes, and NS&I is one of the providers My Lost Account searches.`
        : `A grandparent bought bonds for a lot of children. There are ${PRIZES_UNCLAIMED} unclaimed prizes, most of them £25 or £50. It's a minute to check.`,
    where: died
      ? "Tell NS&I about the death (or through the Tell Us Once or Death Notification routes), and check for prizes with the holder's number. No holder number? My Lost Account covers NS&I."
      : "NS&I's prize checker or app, with the holder's number. No number? Trace the bonds through My Lost Account, which covers NS&I.",
    need: ["The holder's number, if you have it", `${died ? "Their" : "Your"} name and address when the bonds were bought`, ...(names.length ? ["Each name used"] : [])],
    back: "The prize checker answers at once. A trace through My Lost Account takes longer.",
    value: "Over 9 in 10 unclaimed prizes are £25 or £50, but some are thousands.",
  });

  /* Energy credit at old addresses. */
  if (addresses.length || has("energy")) {
    out.push({
      id: "energy",
      kind: "energy",
      label: "Credit left on old energy accounts",
      odds: has("energy") ? "likely" : "possible",
      why: `A direct debit set to even out the year often leaves an account in credit when you move. ${ni ? "In Great Britain, o" : "O"}ver 90% of it is refunded automatically; the rest is ${ENERGY_VALUE} in ${ENERGY_ACCOUNTS} closed accounts, mostly where the supplier had no forwarding address.${ni ? "" : " Ofgem says you can claim it back at any time."}`,
      where: `Ask the old supplier for each address${addresses.length ? ` (${addresses.length === 1 ? "the one" : addresses.length === 2 ? "both" : `all ${addresses.length}`} you listed)` : ""}: by its webchat or the letter below. If it went bust, the credit was protected and passed to the supplier ${ni ? "that took over" : "Ofgem appointed"}: ask them.`,
      need: ["The old address and the dates you lived there", "The supplier's name (an old bill or bank statement shows it)", "The account number, if you have it"],
      back: "A refund is due within 10 working days of the final bill; chase after four weeks, then complain, and after eight weeks go to the Energy Ombudsman.",
      trap: ni ? undefined : "Ofgem doesn't contact anyone about old credit. A message saying it does is a scam.",
    });
  }

  /* Shares and dividends. */
  if (has("shares")) {
    out.push({
      id: "shares",
      kind: "shares",
      label: "Shares, and dividends never cashed",
      odds: "likely",
      why: "Windfall shares from a building society that became a bank (Halifax, Woolwich, Alliance & Leicester, Norwich Union and others in the 1990s), privatisation shares, or an employee share scheme. Dividend cheques sent to an old address go uncashed for years.",
      where: "The company's share registrar, named on an old certificate or dividend slip (most are run by Computershare, Equiniti or MUFG Corporate Markets, formerly Link). Each can search its own registers free.",
      need: ["The company's name then", `${died ? "Their" : "Your"} name and address when the shares were issued`, "A certificate or shareholder number, if you have one"],
      back: "Usually a few weeks. If the company has merged, the registrar of the company that bought it holds the record.",
      trap: "A paid register search exists, and so do people who'll offer to recover shares for a cut. Try the free registrar first.",
    });
  }

  /* Life insurance, endowments, old personal pensions. */
  if (has("policy") || died) {
    out.push({
      id: "policy",
      kind: "policy",
      label: "Life insurance, an endowment or an old personal pension",
      odds: has("policy") ? "likely" : "check",
      why: died
        ? "A life policy pays out only if someone claims, and many are taken out with a mortgage or through work and never mentioned again. Look through bank statements for a small monthly payment to an insurer."
        : "An endowment from an old mortgage, a with-profits policy, a personal pension from the 1980s or 90s: insurers merged so often that the name on the paperwork may not exist now.",
      where: "The insurer named on the paperwork, or whichever firm took over its policies (searching \"[name] policies now managed by\" usually finds it). For a personal pension, the Pension Tracing Service searches by provider name too.",
      need: ["The insurer's name", "The policy number, if you have it", `${died ? "Their" : "Your"} name, date of birth and address when it was taken out`, ...(died ? ["The death certificate"] : [])],
      back: "Insurers usually reply within a month.",
    });
  }

  /* A deposit never returned. */
  if (has("renter")) {
    out.push({
      id: "deposit",
      kind: "deposit",
      label: "A tenancy deposit that never came back",
      odds: "possible",
      why: "Deposits are protected in a government-backed scheme, and when a tenant moves without leaving a forwarding address, some are never paid out.",
      where: "Ask the scheme it was protected with (the landlord had to tell you which, within 30 days of taking it). If it's still with the landlord, see the deposit tool.",
      need: ["The old address and the tenancy dates", "The landlord's or agent's name", "The scheme's reference, if you were given one"],
      back: "Schemes usually answer within a couple of weeks.",
    });
  }

  /* Tax overpaid. */
  {
    out.push({
      id: "tax",
      kind: "tax",
      label: died ? "Tax overpaid in their last year" : "Tax you overpaid",
      odds: "check",
      why: died
        ? "Someone who dies partway through the tax year has often paid tax on a full year's allowance they didn't use. The personal representative can claim it back."
        : "A wrong tax code, a job that ended mid-year, uniform or mileage nobody claimed: HMRC can owe you and not say so. You can claim back four tax years.",
      where: died
        ? "HMRC's bereavement helpline, or the final tax return if one is needed."
        : "Your HMRC personal tax account (or the HMRC app) shows any refund it has worked out. For work costs and codes, use the site's tools.",
      need: ["National Insurance number", "P60s or payslips for the years in question"],
      back: "A refund HMRC has calculated arrives within a few weeks of claiming it.",
      trap: "HMRC never texts or emails about a refund with a link to claim it. Go to the app or gov.uk yourself.",
    });
  }

  const rank: Record<Odds, number> = { likely: 0, possible: 1, check: 2 };
  const fixedFirst = new Set(["dns", "post"]);
  out.sort((a, b) => {
    const fa = fixedFirst.has(a.id) ? -1 : 0;
    const fb = fixedFirst.has(b.id) ? -1 : 0;
    if (fa !== fb) return fa - fb;
    return rank[a.odds] - rank[b.odds];
  });

  return {
    who,
    age,
    names,
    addresses,
    jobs,
    searches: out,
    likely: out.filter((s) => s.odds === "likely").length,
    bondsOut,
  };
}

/* ---- Progress ---- */

export function statusOf(inp: UnclaimedInputs, id: string): Status {
  return inp.progress[id]?.status ?? "";
}

export function counts(read: UnclaimedRead, inp: UnclaimedInputs): { todo: number; asked: number; found: number; none: number } {
  const c = { todo: 0, asked: 0, found: 0, none: 0 };
  for (const s of read.searches) {
    const st = statusOf(inp, s.id);
    if (st === "asked") c.asked += 1;
    else if (st === "found") c.found += 1;
    else if (st === "none") c.none += 1;
    else c.todo += 1;
  }
  return c;
}

/* ---- Words ---- */

const NUMBERS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];

function num(n: number, capital = true): string {
  const w = n < NUMBERS.length ? NUMBERS[n] : String(n);
  return capital ? w : w.toLowerCase();
}

export function unclaimedHeadline(read: UnclaimedRead): string {
  const n = read.searches.length;
  const ctf = read.searches.some((s) => s.id === "ctf");
  if (read.who === "died")
    return `${num(n)} places to look for what they left, and ${read.likely === 0 ? "none is" : read.likely === 1 ? "one is" : `${num(read.likely, false)} are`} likely to hold something.`;
  if (ctf && read.likely === 1) return "A Child Trust Fund is almost certainly waiting for you.";
  if (read.likely === 0) return `${num(n)} free searches, each worth a few minutes.`;
  return `${num(n)} places to look, and ${read.likely === 1 ? "one is" : `${num(read.likely, false)} are`} likely to hold something.`;
}

export function unclaimedBody(read: UnclaimedRead): string {
  const parts: string[] = [];
  const pensions = read.searches.filter((s) => s.kind === "pension" && s.odds === "likely").length;
  if (read.who === "died") {
    parts.push("Start with the two that cast the widest net: one notice to the banks, and a year of their post. Then work down the list.");
    if (read.bondsOut) parts.push(`If they held Premium Bonds, those stay in the draws until ${letterDate(read.bondsOut)}, twelve months from the death.`);
  } else {
    if (read.searches.some((s) => s.id === "ctf")) parts.push(`A Child Trust Fund was opened for everyone born when you were; about ${(CTF_UNCLAIMED / 1000).toFixed(0)},000 are unclaimed.`);
    if (pensions) parts.push(`${pensions === 1 ? "One job was" : `${num(pensions)} jobs were`} after auto-enrolment began, so ${pensions === 1 ? "a pension was" : "pensions were"} very likely opened for you.`);
  }
  if (read.names.length || read.addresses.length)
    parts.push(
      `Every search below runs on the details that were true at the time, so give each one ${[read.names.length ? (read.names.length === 1 ? "the old name" : "each old name") : "", read.addresses.length ? (read.addresses.length === 1 ? "the old address" : read.addresses.length === 2 ? "both old addresses" : `all ${num(read.addresses.length, false)} old addresses`) : ""].filter(Boolean).join(" and ")}, not just today's.`,
    );
  else parts.push("Every search runs on the details that were true at the time. Add old addresses and any other name used, and the list sharpens.");
  parts.push("Every route here is free.");
  return parts.join(" ");
}

export function oddsLabel(o: Odds): string {
  return o === "likely" ? "Likely" : o === "possible" ? "Possible" : "Worth a check";
}

export function unclaimedRule(read: UnclaimedRead): string {
  if (read.who === "died") return "Cast the wide nets first (the banks, the post), then search by every address and name they ever used.";
  return "I search by who I was, every old name, address and employer, and I never pay anyone to find what's free to find.";
}

export type Tile = { label: string; value: string; note: string };

export function tilesOf(read: UnclaimedRead, inp: UnclaimedInputs): Tile[] {
  const c = counts(read, inp);
  return [
    { label: "Searches", value: String(read.searches.length), note: `${read.likely} likely to find something` },
    { label: "Asked, waiting", value: String(c.asked), note: c.asked ? "Chase dates below" : "Mark one when you send it" },
    { label: "Found", value: String(c.found), note: c.found ? "Update the address with each" : "Cost to search: £0" },
  ];
}

/** The details each search needs, gathered once, to keep beside you. */
export function searchSheet(read: UnclaimedRead, inp: UnclaimedInputs): string {
  const lines: string[] = [];
  const died = read.who === "died";
  lines.push(died ? `Search sheet${inp.name.trim() ? `: ${inp.name.trim()}` : ""}` : "My search sheet");
  lines.push("");
  if (isISODate(inp.born)) lines.push(`Date of birth: ${letterDate(inp.born)}`);
  if (died && isISODate(inp.died)) lines.push(`Date of death: ${letterDate(inp.died)}`);
  lines.push("National Insurance number: (on a payslip, P60 or the HMRC app; not stored here)");
  if (read.names.length) lines.push(`Other names used: ${read.names.join("; ")}`);
  if (read.addresses.length) {
    lines.push("Previous addresses:");
    for (const a of read.addresses) lines.push(`- ${a}`);
  }
  if (read.jobs.length) {
    lines.push("Employers:");
    for (const j of read.jobs) lines.push(`- ${j.name}${j.from !== null ? `, ${j.from}${j.to !== null && j.to !== j.from ? `–${j.to}` : ""}` : ""}`);
  }
  return lines.join("\n");
}

/* ---- Dates ---- */

export type DateLine = { on: string; title: string; body: string };

export function remindersOf(read: UnclaimedRead, inp: UnclaimedInputs, today = todayISO()): DateLine[] {
  const out: DateLine[] = [];
  for (const s of read.searches) {
    const p = inp.progress[s.id];
    if (!p || p.status !== "asked" || !isISODate(p.on)) continue;
    const wait = WAIT_DAYS[s.kind] ?? 30;
    const on = addDaysISO(p.on, wait);
    out.push({
      on: on < today ? today : on,
      title: `${on < today ? "Overdue: chase" : "Chase"} ${s.label.charAt(0).toLowerCase()}${s.label.slice(1)}`,
      body: s.kind === "ctf" ? "No letter from HMRC? Write to Charities, Savings and International 1, HMRC, BX9 1AU." : `Asked on ${letterDate(p.on)}. If there's no answer, send it again and keep a copy.`,
    });
  }
  if (read.bondsOut && read.bondsOut >= today) {
    const warn = addDaysISO(read.bondsOut, -30);
    out.push({
      on: warn < today ? today : warn,
      title: "Premium Bonds leave the draws in a month",
      body: `Twelve months from the death, on ${letterDate(read.bondsOut)}. Cash them in or transfer them before then.`,
    });
  }
  return out.sort((a, b) => a.on.localeCompare(b.on));
}

/* ---- Letters ---- */

export type Message = { id: string; title: string; note: string; text: string };

export function messagesOf(read: UnclaimedRead, inp: UnclaimedInputs, today = todayISO()): Message[] {
  const out: Message[] = [];
  const died = read.who === "died";
  const theName = inp.name.trim();
  const want = (id: string) => read.searches.some((s) => s.id === id) && statusOf(inp, id) !== "found" && statusOf(inp, id) !== "none";
  const namesLine = read.names.length ? `\nOther names used: ${read.names.join(", ")}` : "";
  const addrLines = read.addresses.length ? `\nPrevious addresses:\n${read.addresses.map((a) => `- ${a}`).join("\n")}` : "";
  const dob = isISODate(inp.born) ? letterDate(inp.born) : "";

  const firstPension = read.searches.find((s) => /^pension-\d+$/.test(s.id) && statusOf(inp, s.id) !== "found" && statusOf(inp, s.id) !== "none");
  if (firstPension) {
    const job = read.jobs[Number(firstPension.id.split("-")[1])] as Job | undefined;
    const emp = job?.name ?? "[employer]";
    const when = job?.from != null ? (job.to != null && job.to !== job.from ? `from ${job.from} to ${job.to}` : `in ${job.from}`) : "from [year] to [year]";
    out.push({
      id: "pension",
      title: "To a pension scheme the tracing service named",
      note: `Fill in the scheme's name from the Pension Tracing Service. One letter per scheme; ${read.jobs.length > 1 ? "change the employer and dates for each." : "keep a copy with the date."}`,
      text: died
        ? `Dear Sir or Madam,

${theName || "[Name]"}, date of birth ${dob || "[date]"}, died on ${isISODate(inp.died) ? letterDate(inp.died) : "[date]"}. I am the executor of their estate. I believe they were a member of your scheme while employed by ${emp} ${when}.

Please tell me:
1. whether you hold any pension rights for them, and their value;
2. whether any lump sum or pension is payable on their death, and to whom; and
3. what you need from me to deal with it.

Their National Insurance number: [NI number]${namesLine}${addrLines}

I enclose a copy of the death certificate. Please reply to me at the address below.

Yours faithfully,

[Your name, address and phone]
${letterDate(today)}`
        : `Dear Sir or Madam,

I believe I was a member of your scheme while employed by ${emp} ${when}. Please tell me whether you hold any pension for me and, if so:
1. its current value and the date it can be taken;
2. any guarantees or special terms attached to it; and
3. the charges being taken from it.

Please also update my address to the one below.

Full name: [name]
Date of birth: ${dob || "[date]"}
National Insurance number: [NI number]${namesLine}${addrLines}

Yours faithfully,

[Your name, address and phone]
${letterDate(today)}`,
    });
  }

  if (want("energy"))
    out.push({
      id: "energy",
      title: "To an old energy supplier",
      note: "By webchat, email or post. One for each address where you think there was credit.",
      text: `Dear Sir or Madam,

${died ? `${theName || "[Name]"}, who died on ${isISODate(inp.died) ? letterDate(inp.died) : "[date]"}, had` : "I had"} an account with you at [old address] until about [month and year]. Please check whether the closed account was left in credit and, if it was, refund the balance to the account below${died ? " for the estate" : ""}.

Account number, if known: [account number]
Name on the account: ${died ? theName || "[name]" : "[name]"}${namesLine}

Ofgem's guidance is that credit on a closed account can be claimed at any time. If you've passed the balance on, please tell me to whom.

Refund to: [bank name, sort code, account number]

Yours faithfully,

[Your name, address and phone]
${letterDate(today)}`,
    });

  if (want("accounts") && (inp.had.includes("accounts") || died))
    out.push({
      id: "bank",
      title: "To a bank you remember, directly",
      note: "For a bank you know the name of, alongside My Lost Account. Banks that still have a current address for you won't show up there.",
      text: `Dear Sir or Madam,

${died ? `I am the executor of ${theName || "[name]"}, date of birth ${dob || "[date]"}, who died on ${isISODate(inp.died) ? letterDate(inp.died) : "[date]"}. Please tell me whether they held any account with you, its balance at the date of death, and what you need to close it.` : "I believe I held an account with you that I haven't used for some years. Please search for any account in my name, tell me its balance, and update my address."}

Full name: ${died ? theName || "[name]" : "[name]"}
Date of birth: ${dob || "[date]"}${namesLine}${addrLines}
Branch or account number, if known: [details]

${died ? "I enclose a copy of the death certificate." : "I can provide identification."}

Yours faithfully,

[Your name, address and phone]
${letterDate(today)}`,
    });

  if (want("ctf") && read.age !== null && read.age >= 18)
    out.push({
      id: "ctf",
      title: "To the Child Trust Fund provider, once HMRC names it",
      note: "HMRC's letter names the provider. Most have an online form; this works by email or post.",
      text: `Dear Sir or Madam,

HMRC has told me you hold my matured Child Trust Fund. Please tell me its current value, and send me what I need to ${"withdraw it or transfer it to an ISA"}.

Full name: [name]
Date of birth: ${dob || "[date]"}
Address: [address]
National Insurance number: [NI number]
HMRC's reference or the account number, if given: [reference]

Yours faithfully,

[Your name]
${letterDate(today)}`,
    });

  return out;
}

export function unclaimedSummary(read: UnclaimedRead, inp: UnclaimedInputs, today = todayISO()): string {
  const lines: string[] = [];
  lines.push(`Money lost track of (worked out ${letterDate(today)})`);
  lines.push("");
  lines.push(unclaimedHeadline(read));
  lines.push(unclaimedBody(read));
  lines.push("");
  for (const s of read.searches) {
    const st = statusOf(inp, s.id);
    const tag = st === "found" ? " [found]" : st === "none" ? " [nothing there]" : st === "asked" ? " [asked]" : "";
    lines.push(`- ${s.label} (${oddsLabel(s.odds).toLowerCase()})${tag}: ${s.where}`);
  }
  const dates = remindersOf(read, inp, today);
  if (dates.length) {
    lines.push("");
    lines.push("DATES");
    for (const d of dates) lines.push(`- ${letterDate(d.on)}: ${d.title}`);
  }
  lines.push("");
  lines.push(searchSheet(read, inp));
  lines.push("");
  lines.push(`Line to keep: ${unclaimedRule(read)}`);
  lines.push("");
  lines.push("Every route listed is free. Not financial advice.");
  return lines.join("\n");
}

/* ---- Storage ---- */

const WHOS: Exclude<Who, "">[] = ["me", "died"];
const NATIONS: Exclude<Nation, "">[] = ["gb", "ni"];
const STATUSES: Exclude<Status, "">[] = ["asked", "found", "none"];
export const HADS: Had[] = ["bonds", "accounts", "shares", "policy", "energy", "renter"];

function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}

function str(v: unknown, max = 60): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

function isoOrBlank(v: unknown): string {
  const s = str(v, 10);
  return isISODate(s) ? s : "";
}

export function parseUnclaimedInputs(raw: unknown): UnclaimedInputs {
  if (!raw || typeof raw !== "object") return BLANK_UNCLAIMED;
  const r = raw as Record<string, unknown>;
  const progress: Record<string, Progress> = {};
  if (r.progress && typeof r.progress === "object") {
    for (const [k, v] of Object.entries(r.progress as Record<string, unknown>).slice(0, 40)) {
      if (k.length > 20 || !v || typeof v !== "object") continue;
      const pv = v as Record<string, unknown>;
      const status = oneOf(pv.status, STATUSES);
      if (status) progress[k] = { status, on: isoOrBlank(pv.on) };
    }
  }
  return {
    who: oneOf(r.who, WHOS),
    name: str(r.name),
    born: isoOrBlank(r.born),
    died: isoOrBlank(r.died),
    nation: oneOf(r.nation, NATIONS),
    oldNames: str(r.oldNames, 200),
    addresses: str(r.addresses, 1200),
    jobs: str(r.jobs, 800),
    had: Array.isArray(r.had) ? (r.had.filter((x) => typeof x === "string" && (HADS as string[]).includes(x)) as Had[]) : [],
    progress,
  };
}

/**
 * The worked example: Sam, born February 2003, works in a warehouse after
 * two years at a supermarket and a Saturday job in a café. Moved out of the
 * family home in Leeds at 19, then a shared flat. Was given Premium Bonds by a
 * grandparent. Has never heard of a Child Trust Fund.
 */
export function unclaimedExample(): UnclaimedInputs {
  return {
    who: "me",
    name: "",
    born: "2003-02-11",
    died: "",
    nation: "gb",
    oldNames: "",
    addresses: "14 Elm Grove, Leeds LS6\nFlat 3, 22 Cardigan Road, Leeds LS6",
    jobs: "Corner Café, 2019–2020\nFreshway Supermarket, 2021–2023\nNorthgate Logistics, 2024–now",
    had: ["bonds", "energy"],
    progress: {},
  };
}
