"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import { moneyInvalid } from "../data/worth";
import {
  BLANK_SERVICECHARGE,
  REASONS,
  REFORM_FIRST,
  REFORM_FORMS,
  TRIBUNAL_APPLY,
  TRIBUNAL_HEARING,
  datesOf,
  isISODate,
  keepList,
  letterDate,
  messagesOf,
  money,
  parseServiceChargeInputs,
  readServiceCharge,
  remindersOf,
  serviceChargeBody,
  serviceChargeExample,
  serviceChargeHeadline,
  serviceChargeRule,
  serviceChargeSummary,
  staleCutoff,
  stepsOf,
  todayISO,
  type Bill,
  type Check,
  type Consulted,
  type DateLine,
  type Letter,
  type Paid,
  type Reason,
  type ServiceChargeInputs,
  type ServiceChargeRead,
  type Where,
  type Who,
  type YesNo,
} from "../data/servicecharge";

/**
 * Service charge bill: do you have to pay it, and what do you write?
 * (/servicecharge)
 *
 * For leaseholders in England and Wales. Runs the checks with yes-or-no
 * answers first (the landlord's name and address, the summary of rights, the
 * 18-month rule, the £250 consultation cap), splits the bill into what to pay
 * now and what's in question, and writes the letters. Reasonableness, the
 * check without a yes-or-no answer, is left to the evidence and the tribunal.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/servicecharge.ts` so it can be checked without a browser.
 */

const STORE_KEY = "servicecharge:v1";

const inputClass =
  "w-full px-3 py-2 text-base rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors";
const chipBase = "text-sm px-3 py-1.5 rounded-lg border transition-colors cursor-pointer text-left";
const chipOn = "border-[var(--accent)] text-[var(--accent)] font-medium";
const chipOff = "border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]";
const eyebrow = "text-xs font-semibold uppercase tracking-widest text-[var(--muted)]";
const card = "mt-5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6";
const link = "text-[var(--accent)] hover:opacity-70 transition-opacity";
const action = "text-sm font-medium text-[var(--accent)] hover:opacity-70 transition-opacity";

function loadInputs(): ServiceChargeInputs {
  if (typeof window === "undefined") return BLANK_SERVICECHARGE;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseServiceChargeInputs(JSON.parse(raw)) : BLANK_SERVICECHARGE;
  } catch {
    return BLANK_SERVICECHARGE;
  }
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

function downloadIcs(list: DateLine[]): void {
  const p = (n: number) => String(n).padStart(2, "0");
  const events = list
    .filter((r) => isISODate(r.on))
    .map((r, i) => {
      const day = r.on.replace(/-/g, "");
      const [y, m, d] = r.on.split("-").map(Number);
      const next = new Date(y, m - 1, d + 1);
      const end = `${next.getFullYear()}${p(next.getMonth() + 1)}${p(next.getDate())}`;
      return [
        "BEGIN:VEVENT",
        `UID:servicecharge-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/servicecharge`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P2D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Service charge")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "service-charge-dates.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function Chips<T extends string>({
  value,
  options,
  onPick,
  label,
  cols = 2,
}: {
  value: T;
  options: { id: T; label: string }[];
  onPick: (v: T) => void;
  label: string;
  cols?: 1 | 2 | 3;
}) {
  const grid = cols === 3 ? "grid-cols-3" : cols === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1";
  return (
    <div role="group" aria-label={label} className={`grid ${grid} gap-2`}>
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onPick(o.id)}
          className={`${chipBase} ${value === o.id ? chipOn : chipOff}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

const YES_NO: { id: YesNo; label: string }[] = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
  { id: "unsure", label: "Not sure" },
];

function MoneyField({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
}: {
  id: string;
  label: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  hint?: string;
}) {
  const bad = moneyInvalid(value);
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-[var(--foreground)] mb-2">
        {label}
      </label>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={bad}
        className={inputClass}
      />
      {bad ? (
        <p className="mt-1.5 text-xs text-[var(--muted)]">Couldn&rsquo;t read that as an amount. Try something like {placeholder}.</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">{hint}</p>
      ) : null}
    </div>
  );
}

function DateField({ id, label, value, onChange, hint }: { id: string; label: React.ReactNode; value: string; onChange: (v: string) => void; hint?: string }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-[var(--foreground)] mb-2">
        {label}
      </label>
      <input id={id} type="date" value={value} onChange={(e) => onChange(e.target.value)} className={inputClass} />
      {hint ? <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">{hint}</p> : null}
    </div>
  );
}

const optional = <span className="text-[var(--muted)]">(optional)</span>;

function Ask({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 text-sm text-[var(--foreground)] mb-2">{children}</p>;
}

export default function ServiceChargeClient() {
  const [inp, setInp] = useState<ServiceChargeInputs>(BLANK_SERVICECHARGE);
  const [hydrated, setHydrated] = useState(false);
  const [showExample, setShowExample] = useState(false);
  const [today] = useState(() => todayISO());

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- one-time hydration from
       browser storage; intentionally synchronous on mount. */
    setInp(loadInputs());
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(inp));
    } catch {
      /* storage full or blocked — the tool still works, just won't persist */
    }
  }, [inp, hydrated]);

  const set = <K extends keyof ServiceChargeInputs>(k: K, v: ServiceChargeInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const toggleReason = (r: Reason) =>
    setInp((prev) => ({ ...prev, reasons: prev.reasons.includes(r) ? prev.reasons.filter((x) => x !== r) : [...prev.reasons, r] }));

  const read = useMemo(() => readServiceCharge(inp, today), [inp, today]);
  const leasehold = (inp.where === "england" || inp.where === "wales") && inp.who === "leasehold";
  const cutoff = staleCutoff(inp.demandOn);

  return (
    <div>
      <div className="mb-5">
        <button
          type="button"
          onClick={() => setShowExample((s) => !s)}
          aria-expanded={showExample}
          className="text-sm text-[var(--accent)] hover:opacity-70 transition-opacity"
        >
          {showExample ? "Hide the worked example ↑" : "New here? See a worked example ↓"}
        </button>
        {showExample ? <ServiceChargeExample today={today} /> : null}
      </div>

      {/* ---- Where and who ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>Your home</p>
        <Ask>Where is it?</Ask>
        <Chips<Where>
          label="Where"
          value={inp.where}
          onPick={(v) => set("where", v)}
          options={[
            { id: "england", label: "England" },
            { id: "wales", label: "Wales" },
            { id: "scotland", label: "Scotland" },
            { id: "ni", label: "Northern Ireland" },
          ]}
        />
        <Ask>How do you hold it?</Ask>
        <Chips<Who>
          label="How you hold it"
          value={inp.who}
          onPick={(v) => set("who", v)}
          cols={1}
          options={[
            { id: "leasehold", label: "I own it on a lease (most flats, some houses)" },
            { id: "estate", label: "I own a freehold house and pay an estate management charge" },
            { id: "renter", label: "I rent it" },
          ]}
        />
        <Ask>What&rsquo;s arrived?</Ask>
        <Chips<Bill>
          label="What arrived"
          value={inp.bill}
          onPick={(v) => set("bill", v)}
          cols={1}
          options={[
            { id: "regular", label: "The usual yearly or half-yearly bill" },
            { id: "balancing", label: "A year-end ‘balancing’ charge: the costs came in higher" },
            { id: "works", label: "A bill for major works: roof, windows, lift, decorating, cladding" },
            { id: "fees", label: "Fees: late payment, ‘debt recovery’, legal costs" },
          ]}
        />
      </div>

      {/* ---- The demand ---- */}
      {leasehold && inp.bill ? (
        <div className={card}>
          <p className={eyebrow}>The demand</p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <MoneyField
              id="sc-amount"
              label="What it asks you to pay"
              value={inp.amount}
              onChange={(v) => set("amount", v)}
              placeholder="£4,960"
              hint="Your share, the total at the bottom."
            />
            <DateField id="sc-demand" label="The date on the demand" value={inp.demandOn} onChange={(v) => set("demandOn", v)} hint="This sets the 18-month cut-off." />
            <DateField id="sc-due" label={<>The date it says to pay by {optional}</>} value={inp.dueOn} onChange={(v) => set("dueOn", v)} />
          </div>
          <Ask>Does it give the landlord&rsquo;s own name, and an address in England or Wales for notices?</Ask>
          <Chips<YesNo> label="Landlord's name and address" value={inp.nameAddress} onPick={(v) => set("nameAddress", v)} cols={3} options={YES_NO} />
          <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">
            The freeholder&rsquo;s name, not only the managing agent&rsquo;s.
          </p>
          <Ask>Did a page headed &lsquo;Service Charges — Summary of tenants&rsquo; rights and obligations&rsquo; come with it?</Ask>
          <Chips<YesNo> label="Summary of rights" value={inp.summary} onPick={(v) => set("summary", v)} cols={3} options={YES_NO} />
        </div>
      ) : null}

      {/* ---- Works ---- */}
      {leasehold && inp.bill ? (
        <div className={card}>
          <p className={eyebrow}>Major works {inp.bill === "works" ? null : optional}</p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
            One set of building works: a new roof, windows, a lift, external decorating, fire-safety work. Leave blank if
            there&rsquo;s none in this bill.
          </p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <MoneyField id="sc-works" label="Your share of the works in this bill" value={inp.worksShare} onChange={(v) => set("worksShare", v)} placeholder="£3,400" />
          </div>
          {inp.bill === "works" || inp.worksShare.trim() ? (
            <>
              <Ask>Were you consulted before the work was agreed?</Ask>
              <Chips<Consulted>
                label="Consulted"
                value={inp.consulted}
                onPick={(v) => set("consulted", v)}
                cols={1}
                options={[
                  { id: "full", label: "Yes: a notice describing the works, then a notice with estimates, each with 30 days to reply" },
                  { id: "partial", label: "Partly: one letter, or less time, or no estimates" },
                  { id: "none", label: "No: the bill was the first I heard" },
                  { id: "unsure", label: "Not sure" },
                ]}
              />
              {inp.where === "england" ? (
                <>
                  <Ask>Is any of it to fix fire-safety problems (cladding, fire doors, a waking watch)?</Ask>
                  <Chips<YesNo> label="Fire safety" value={inp.safety} onPick={(v) => set("safety", v)} cols={3} options={YES_NO} />
                </>
              ) : null}
            </>
          ) : null}
        </div>
      ) : null}

      {/* ---- Old costs ---- */}
      {leasehold && inp.bill ? (
        <div className={card}>
          <p className={eyebrow}>The 18-month line</p>
          <Ask>
            Is anything in the bill for costs paid or invoiced before{" "}
            <strong>{cutoff ? letterDate(cutoff) : "18 months before the date on the demand"}</strong>?
          </Ask>
          <Chips<YesNo> label="Old costs" value={inp.hasOld} onPick={(v) => set("hasOld", v)} cols={3} options={YES_NO} />
          <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">
            {cutoff ? "That's 18 months before the demand. " : "Add the date on the demand above and this becomes a date. "}
            The invoices settle it; the message below asks for them. Late balancing charges and works billed long after
            they were done are where it bites.
          </p>
          {inp.hasOld === "yes" ? (
            <>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <MoneyField id="sc-old" label="Your share of those older costs" value={inp.oldShare} onChange={(v) => set("oldShare", v)} placeholder="£600" />
              </div>
              <Ask>Within the 18 months, were you told in writing that the costs had been spent and you&rsquo;d be charged?</Ask>
              <Chips<YesNo> label="Warned in writing" value={inp.warned} onPick={(v) => set("warned", v)} cols={3} options={YES_NO} />
            </>
          ) : null}
        </div>
      ) : null}

      {/* ---- Reasonableness ---- */}
      {leasehold && inp.bill ? (
        <div className={card}>
          <p className={eyebrow}>Anything else that looks wrong {optional}</p>
          <div role="group" aria-label="What looks wrong" className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {REASONS.map((r) => (
              <button
                key={r.id}
                type="button"
                aria-pressed={inp.reasons.includes(r.id)}
                onClick={() => toggleReason(r.id)}
                className={`${chipBase} ${inp.reasons.includes(r.id) ? chipOn : chipOff}`}
              >
                {r.label}
              </button>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <MoneyField
              id="sc-disputed"
              label="How much of it you think is too much"
              value={inp.disputed}
              onChange={(v) => set("disputed", v)}
              placeholder="£800"
              hint="Not counting the works or older costs above."
            />
            <MoneyField id="sc-fees" label="Fees or legal costs added" value={inp.fees} onChange={(v) => set("fees", v)} placeholder="£120" />
          </div>
        </div>
      ) : null}

      {/* ---- Where it stands ---- */}
      {leasehold && inp.bill ? (
        <div className={card}>
          <p className={eyebrow}>Where it stands</p>
          <Ask>Have you paid it?</Ask>
          <Chips<Paid>
            label="Paid"
            value={inp.paid}
            onPick={(v) => set("paid", v)}
            cols={3}
            options={[
              { id: "no", label: "Not yet" },
              { id: "part", label: "Some" },
              { id: "all", label: "All of it" },
            ]}
          />
          <Ask>Any letters since?</Ask>
          <Chips<Letter>
            label="Letters"
            value={inp.letter}
            onPick={(v) => set("letter", v)}
            cols={1}
            options={[
              { id: "none", label: "Nothing yet" },
              { id: "reminder", label: "Reminders, or late fees added" },
              { id: "forfeit", label: "A threat to forfeit the lease, or a ‘section 146 notice’" },
              { id: "court", label: "A county court claim form" },
            ]}
          />
        </div>
      ) : null}

      <AnnounceAnswer message={read ? serviceChargeHeadline(inp, read) : null} />
      {read ? (
        <ReadBlock inp={inp} read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say where the home is, how you hold it and what&rsquo;s arrived, then the amount. The read appears: the
            checks with yes-or-no answers, what to pay now and what&rsquo;s in question, and the letters.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_SERVICECHARGE)} />
    </div>
  );
}

const EFFECT: Record<Check["effect"], string> = {
  suspends: "If it fails: not due until fixed",
  removes: "If it fails: not payable at all",
  caps: "If it fails: capped at £250",
  tests: "The tribunal decides, on evidence",
};

function Checks({ read }: { read: ServiceChargeRead }) {
  if (!read.checks.length) return null;
  const mark = (c: Check) =>
    c.status === "pass" ? "✓" : c.status === "fail" ? "✗" : c.status === "na" ? "–" : "?";
  const word = (c: Check) =>
    c.status === "pass" ? "Passes" : c.status === "fail" ? "Fails" : c.status === "na" ? "Not needed" : c.effect === "tests" ? "Open" : "To check";
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>The checks, yes-or-no ones first</p>
      <ul className="mt-3 divide-y divide-[var(--border)]">
        {read.checks.map((c) => (
          <li key={c.id} className="py-3 text-sm">
            <span className="flex items-baseline justify-between gap-4">
              <span className={c.status === "fail" ? "text-[var(--accent)] font-semibold" : "text-[var(--foreground)] font-medium"}>
                <span aria-hidden="true" className="inline-block w-5">
                  {mark(c)}
                </span>
                {c.title}
              </span>
              <span className="shrink-0 text-xs font-medium text-[var(--foreground)] tabular-nums">
                {word(c)}
                {c.atStake > 0 && c.status !== "pass" ? ` · ${money(c.atStake)}` : ""}
              </span>
            </span>
            <span className="block pl-5 mt-0.5 text-xs text-[var(--muted)]">
              {c.law}. {EFFECT[c.effect]}.
            </span>
            <span className="block pl-5 mt-1 text-xs text-[var(--foreground)] leading-relaxed">{c.note}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Split({ read }: { read: ServiceChargeRead }) {
  if (!read.covered || read.total <= 0 || read.contested <= 0) return null;
  const pct = (n: number) => `${Math.max(0, Math.min(100, (n / read.total) * 100))}%`;
  const parts = [
    { label: "Fails the 18-month rule", n: read.stale },
    { label: "Above the £250 cap", n: read.overCap },
    { label: "Disputed as unreasonable", n: read.disputed },
    { label: "Fees and legal costs", n: read.fees },
  ].filter((p) => p.n > 0);
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>The bill, split</p>
      <div
        className="mt-3 flex h-3 overflow-hidden rounded-full bg-[var(--border)]"
        role="img"
        aria-label={`${money(read.payNow)} to pay now, ${money(read.contested)} in question, of ${money(read.total)}.`}
      >
        <div className="bg-[var(--accent)]" style={{ width: pct(read.payNow) }} />
      </div>
      <ul className="mt-3 text-sm space-y-1">
        <li className="flex justify-between gap-4">
          <span className="text-[var(--foreground)] font-medium">{read.invalid ? "Due once the demand is put right" : "Pay now: not in dispute"}</span>
          <span className="tabular-nums font-medium text-[var(--foreground)]">{money(read.payNow)}</span>
        </li>
        {parts.map((p) => (
          <li key={p.label} className="flex justify-between gap-4 text-[var(--muted)]">
            <span>{p.label}</span>
            <span className="tabular-nums">{money(p.n)}</span>
          </li>
        ))}
      </ul>
      {read.overlap ? (
        <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
          The parts you&rsquo;ve entered add up to more than the bill, so some may overlap. Count each pound once: the
          older costs, the works and the rest are separate parts of the same total.
        </p>
      ) : null}
    </div>
  );
}

function ReadBlock({ inp, read, today }: { inp: ServiceChargeInputs; read: ServiceChargeRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = serviceChargeRule(inp, read);
  const msgs = messagesOf(inp, read);
  const reminders = remindersOf(inp, read, today);
  const dates = datesOf(inp, read, today);
  const steps = stepsOf(inp, read);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{serviceChargeHeadline(inp, read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{serviceChargeBody(inp, read)}</p>

      <Checks read={read} />
      <Split read={read} />

      {steps.length ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>What to do</p>
          <ol className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-decimal pl-5">
            {steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
      ) : null}

      {read.covered ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>If you can&rsquo;t agree</p>
          <p className="mt-2 text-sm text-[var(--foreground)] leading-relaxed">
            {inp.where === "wales" ? (
              <>
                The Leasehold Valuation Tribunal (part of the Residential Property Tribunal Wales) decides what&rsquo;s
                payable. Check its current fee on the application form.
              </>
            ) : (
              <>
                The First-tier Tribunal (Property Chamber) decides what&rsquo;s payable, before or after you&rsquo;ve
                paid. About {money(TRIBUNAL_APPLY)} to apply and {money(TRIBUNAL_HEARING)}{" "}if there&rsquo;s a hearing
                (check the form; help with fees if your income is low).
              </>
            )}{" "}
            Each side usually pays its own costs, but many leases let the landlord put its legal costs on the service
            charge, so ask in the application for orders under section 20C and paragraph 5A of Schedule 11. Several
            leaseholders can apply together. Free advice: the Leasehold Advisory Service (LEASE).
          </p>
        </div>
      ) : null}

      {read.covered && inp.where === "england" ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>Coming in 2027</p>
          <p className="mt-2 text-sm text-[var(--foreground)] leading-relaxed">
            The Leasehold and Freehold Reform Act 2024 rewrites much of this in England. Dates were set on 25 October
            2026: the first new duties from {letterDate(REFORM_FIRST)}, and standard forms for demands, accounts and an
            annual report from {letterDate(REFORM_FORMS)}{" "}(a year later for council and housing association
            landlords). Some of the detail is still being written, and none of it changes the checks above for a bill
            that&rsquo;s already arrived.
          </p>
        </div>
      ) : null}

      {dates.length ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>The dates</p>
          <ul className="mt-3 divide-y divide-[var(--border)]">
            {dates.map((r) => (
              <li key={`${r.on}-${r.title}`} className="py-2.5 flex items-baseline justify-between gap-4 text-sm">
                <span className="min-w-0">
                  <span className="text-[var(--foreground)]">{r.title}</span>
                  <span className="block text-xs text-[var(--muted)]">{r.body}</span>
                </span>
                <span className="shrink-0 font-medium text-[var(--foreground)] tabular-nums">{letterDate(r.on)}</span>
              </li>
            ))}
          </ul>
          {reminders.length ? (
            <button type="button" onClick={() => downloadIcs(reminders)} className={`mt-2 ${action}`}>
              Add {reminders.length === 1 ? "the reminder" : `${reminders.length} reminders`} to your calendar (.ics)
            </button>
          ) : null}
        </div>
      ) : null}

      {msgs.map((m) => (
        <div key={m.id} className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow} id={`sc-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre aria-labelledby={`sc-msg-${m.id}`} className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]">
            {m.text}
          </pre>
          <button type="button" onClick={async () => setCopied((await copyText(m.text)) ? m.id : "no")} className={`mt-3 ${action}`}>
            {copied === m.id ? "Copied" : "Copy it"}
          </button>
        </div>
      ))}

      {read.covered ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>What to keep together</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
            {keepList(read).map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        Not legal advice. Ground rent is separate: it isn&rsquo;t due unless the landlord sends the prescribed notice
        asking for it. If you have a mortgage and the landlord contacts your lender, tell the lender the charge is
        disputed. Free advice: the Leasehold Advisory Service (LEASE), Citizens Advice.
      </p>

      <div className="mt-5 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>Your line, to keep</p>
        <p className="mt-2 text-base leading-relaxed text-[var(--foreground)]">{rule}</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <button type="button" onClick={async () => setCopied((await copyText(rule)) ? "line" : "no")} className={action}>
            {copied === "line" ? "Copied your line" : "Copy your line"}
          </button>
          <button type="button" onClick={async () => setCopied((await copyText(serviceChargeSummary(inp, read, today))) ? "all" : "no")} className={action}>
            {copied === "all" ? "Copied the whole plan" : "Copy the whole plan as text"}
          </button>
        </div>
        {copied === "no" ? <p className="mt-2 text-xs text-[var(--muted)]">Couldn&rsquo;t copy. Select the words above instead.</p> : null}
      </div>
      <Handoffs inp={inp} />
    </div>
  );
}

type Handoff = { href: string; label: string; note: string };

function Handoffs({ inp }: { inp: ServiceChargeInputs }) {
  const list: Handoff[] = [];
  if (inp.letter === "court") list.push({ href: "/claim", label: "The court claim form", note: "Pay, admit, defend or do nothing: the 14 days and the forms." });
  if (inp.who === "renter") list.push({ href: "/rent", label: "Renting: the rent's going up?", note: "Whether the notice is valid, and the date to challenge it." });
  if (inp.who === "renter") list.push({ href: "/repairs", label: "Something needs fixing?", note: "The landlord's duty, the dates, and the letters." });
  list.push({ href: "/budget", label: "A big bill on top of everything else?", note: "Which bills come first, and what to offer the rest." });
  list.push({ href: "/insurance", label: "A claim on the buildings insurance turned down?", note: "Whether the reason holds up, and what to write." });
  list.push({ href: "/mortgage", label: "Behind on the mortgage too?", note: "What the lender has to do first, and the dates." });
  return (
    <div className="mt-5 pt-5 border-t border-[var(--border)]">
      <p className={eyebrow}>Where to take it next</p>
      <ul className="mt-3 space-y-2.5 text-sm text-[var(--muted)] leading-relaxed">
        {list.map((h) => (
          <li key={h.href}>
            <Link href={h.href} className="text-[var(--accent)] hover:opacity-70 transition-opacity font-medium">
              {h.label} →
            </Link>{" "}
            {h.note}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        More on why this works:{" "}
        <Link href="/writing/delay-cap-or-delete" className={link}>
          Delay, cap or delete
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function ServiceChargeExample({ today }: { today: string }) {
  const ex = serviceChargeExample(today);
  const read = readServiceCharge(ex, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Sam owns a flat in a block of twelve. The half-yearly demand, dated {letterDate(ex.demandOn)}, asks for £4,960:
        the usual £960, Sam&rsquo;s £3,400 share of a new roof (the demand was the first Sam had heard of it), and £600
        for a lift repair paid for before {read.cutoff ? letterDate(read.cutoff) : "the cut-off"}{" "}that nobody had
        mentioned. Sam&rsquo;s choices seemed to be paying it all or refusing.
      </p>
      <Checks read={read} />
      <Split read={read} />
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{serviceChargeHeadline(ex, read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          The lift repair was more than 18 months old with no warning letter, so it isn&rsquo;t payable at all. The roof
          wasn&rsquo;t consulted on, so Sam&rsquo;s share is capped at £250 unless the landlord gets dispensation. Sam
          asked for the invoices and the consultation notices, paid the {money(read.payNow)} nobody disputed by the due
          date, and sent the letter disputing {money(read.contested)}. The landlord applied for dispensation on the
          roof; the lift repair came off the bill.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}bill.
      </p>
    </div>
  );
}
