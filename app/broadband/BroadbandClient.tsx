"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  BLANK_BROADBAND,
  COMP_LATE,
  COMP_MISSED,
  COMP_REPAIR,
  broadbandBody,
  broadbandExample,
  broadbandHeadline,
  broadbandRule,
  broadbandSummary,
  datesOf,
  isISODate,
  keepList,
  letterDate,
  messagesOf,
  money,
  parseBroadbandInputs,
  readBroadband,
  remindersOf,
  stepsOf,
  sumsOf,
  todayISO,
  type BroadbandInputs,
  type BroadbandRead,
  type DateLine,
  type Problem,
  type RiseTerms,
  type Service,
  type Term,
  type YesNo,
} from "../data/broadband";

/**
 * Phone and broadband: can you leave without paying, and what are you owed?
 * (/broadband)
 *
 * Starts from what's happened (a price rise, slow speeds, a fault, a missed
 * engineer, wanting out, an exit fee, a complaint going nowhere), finds the
 * door each one opens, and puts a number on staying and on leaving.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/broadband.ts` so it can be checked without a browser.
 */

const STORE_KEY = "broadband:v1";

const inputClass =
  "w-full px-3 py-2 text-base rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors";
const chipBase = "text-sm px-3 py-1.5 rounded-lg border transition-colors cursor-pointer text-left";
const chipOn = "border-[var(--accent)] text-[var(--accent)] font-medium";
const chipOff = "border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]";
const eyebrow = "text-xs font-semibold uppercase tracking-widest text-[var(--muted)]";
const card = "mt-5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6";
const link = "text-[var(--accent)] hover:opacity-70 transition-opacity";
const action = "text-sm font-medium text-[var(--accent)] hover:opacity-70 transition-opacity";

function loadInputs(): BroadbandInputs {
  if (typeof window === "undefined") return BLANK_BROADBAND;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseBroadbandInputs(JSON.parse(raw)) : BLANK_BROADBAND;
  } catch {
    return BLANK_BROADBAND;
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
        `UID:broadband-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/broadband`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Phone and broadband")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "phone-broadband-dates.ics";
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
  cols?: 1 | 2;
}) {
  const grid = cols === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1";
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

function TextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  inputMode,
}: {
  id: string;
  label: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  inputMode?: "decimal";
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-[var(--foreground)] mb-2">
        {label}
      </label>
      <input
        id={id}
        type="text"
        inputMode={inputMode}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  );
}

const optional = <span className="text-[var(--muted)]">(optional)</span>;

function Ask({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 text-sm text-[var(--foreground)] mb-2">{children}</p>;
}

const SERVICE_OPTIONS: { id: Exclude<Service, "">; label: string }[] = [
  { id: "broadband", label: "Broadband, landline or a TV bundle" },
  { id: "handset", label: "A mobile contract with a phone" },
  { id: "simonly", label: "A SIM-only mobile plan" },
];

const PROBLEM_OPTIONS: { id: Exclude<Problem, "">; label: string; mobile?: boolean; broadband?: boolean }[] = [
  { id: "price", label: "They've told me the price is going up" },
  { id: "slow", label: "It's slower than they promised", broadband: true },
  { id: "down", label: "It's stopped working, or keeps dropping" },
  { id: "engineer", label: "An engineer didn't turn up", broadband: true },
  { id: "late", label: "My new connection is late", broadband: true },
  { id: "leave", label: "I want to leave, or pay less" },
  { id: "fee", label: "They've charged an exit fee or a final bill I don't agree with" },
  { id: "complaint", label: "I've complained and it's going nowhere" },
];

const TERM_OPTIONS: { id: Exclude<Term, "">; label: string }[] = [
  { id: "12", label: "12 months" },
  { id: "18", label: "18 months" },
  { id: "24", label: "24 months" },
  { id: "out", label: "It's ended: I'm out of contract" },
  { id: "unsure", label: "Not sure" },
];

const RISE_OPTIONS: { id: Exclude<RiseTerms, "">; label: string }[] = [
  { id: "pounds", label: "Yes, as an amount in pounds (\"£3 a month every April\")" },
  { id: "inflation", label: "Yes, as inflation or a percentage (\"CPI plus 3.9%\")" },
  { id: "no", label: "No, the contract didn't say it would go up" },
  { id: "unsure", label: "I don't know" },
];

export default function BroadbandClient() {
  const [inp, setInp] = useState<BroadbandInputs>(BLANK_BROADBAND);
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

  const set = <K extends keyof BroadbandInputs>(k: K, v: BroadbandInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));

  const read = useMemo(() => readBroadband(inp, today), [inp, today]);
  const problems = PROBLEM_OPTIONS.filter((o) => !(o.broadband && inp.service && inp.service !== "broadband"));
  const p = inp.problem;
  const fixedLine = inp.service === "broadband";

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
        {showExample ? <BroadbandExample today={today} /> : null}
      </div>

      {/* ---- What and why ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>What&rsquo;s happened</p>
        <Ask>What kind of contract?</Ask>
        <Chips<Service>
          label="Kind of contract"
          value={inp.service}
          onPick={(v) => {
            set("service", v);
            if (v !== "broadband" && (inp.problem === "slow" || inp.problem === "engineer" || inp.problem === "late")) set("problem", "");
          }}
          options={SERVICE_OPTIONS}
          cols={1}
        />
        {inp.service ? (
          <>
            <Ask>What&rsquo;s the problem?</Ask>
            <Chips<Problem> label="The problem" value={inp.problem} onPick={(v) => set("problem", v)} options={problems} cols={1} />
          </>
        ) : null}
      </div>

      {/* ---- The contract ---- */}
      {inp.service && p ? (
        <div className={card}>
          <p className={eyebrow}>The contract</p>
          <Ask>How long was the minimum term?</Ask>
          <Chips<Term> label="Minimum term" value={inp.term} onPick={(v) => set("term", v)} options={TERM_OPTIONS} />
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {inp.term !== "out" ? (
              <DateField
                id="bb-start"
                label={inp.term === "unsure" || !inp.term ? <>When it started {optional}</> : "When it started"}
                value={inp.startOn}
                onChange={(v) => set("startOn", v)}
                hint="On the welcome email or your first bill. The end date, the exit fee and the 14 days to cancel come from here."
              />
            ) : null}
            <TextField id="bb-monthly" label="What you pay a month now" value={inp.monthly} onChange={(v) => set("monthly", v)} placeholder="34" inputMode="decimal" />
            {p === "leave" || p === "price" || (p === "slow" && fixedLine) ? (
              <TextField
                id="bb-new"
                label={<>{inp.service === "handset" ? "A SIM-only price you've seen" : "A cheaper deal you've seen"}, a month {optional}</>}
                value={inp.newPrice}
                onChange={(v) => set("newPrice", v)}
                placeholder={inp.service === "handset" ? "10" : "24"}
                inputMode="decimal"
              />
            ) : null}
          </div>
        </div>
      ) : null}

      {/* ---- The details for each problem ---- */}
      {inp.service && p ? (
        <div className={card}>
          <p className={eyebrow}>The details</p>
          {p === "price" ? (
            <>
              <Ask>Did your contract say the price would go up, and by how much?</Ask>
              <Chips<RiseTerms> label="Price rise in the contract" value={inp.riseTerms} onPick={(v) => set("riseTerms", v)} options={RISE_OPTIONS} cols={1} />
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <DateField id="bb-notice" label="The date of their letter or email" value={inp.riseNoticeOn} onChange={(v) => set("riseNoticeOn", v)} hint="A free exit has to be used within a month of this." />
                <DateField id="bb-risefrom" label={<>When the rise starts {optional}</>} value={inp.riseFrom} onChange={(v) => set("riseFrom", v)} />
                <TextField id="bb-rise" label="How much more a month" value={inp.riseAmount} onChange={(v) => set("riseAmount", v)} placeholder="4" inputMode="decimal" />
              </div>
            </>
          ) : null}
          {p === "slow" ? (
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField id="bb-guar" label="Minimum guaranteed speed (Mbps)" value={inp.guaranteed} onChange={(v) => set("guaranteed", v)} placeholder="30" inputMode="decimal" />
              <TextField id="bb-meas" label="What you're getting, wired (Mbps)" value={inp.measured} onChange={(v) => set("measured", v)} placeholder="9" inputMode="decimal" />
              <DateField id="bb-rep" label={<>When you reported it {optional}</>} value={inp.reportedOn} onChange={(v) => set("reportedOn", v)} hint="Blank if you haven't yet. Their 30 days start here." />
            </div>
          ) : null}
          {p === "down" ? (
            <>
              <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <DateField id="bb-rep2" label="When you reported the fault" value={inp.reportedOn} onChange={(v) => set("reportedOn", v)} hint={fixedLine ? "Compensation counts from two working days after this." : undefined} />
              </div>
              <Ask>Is it fixed?</Ask>
              <Chips<YesNo>
                label="Fixed"
                value={inp.fixed}
                onPick={(v) => set("fixed", v)}
                options={[
                  { id: "yes", label: "Yes" },
                  { id: "no", label: "Not yet" },
                ]}
              />
              {inp.fixed === "yes" ? (
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <DateField id="bb-fixed" label="The day it was fixed" value={inp.fixedOn} onChange={(v) => set("fixedOn", v)} />
                </div>
              ) : null}
            </>
          ) : null}
          {p === "engineer" ? (
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField id="bb-missed" label="How many appointments were missed" value={inp.missed} onChange={(v) => set("missed", v)} placeholder="1" inputMode="decimal" />
            </div>
          ) : null}
          {p === "late" ? (
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <DateField id="bb-due" label="The day it was meant to start" value={inp.startDue} onChange={(v) => set("startDue", v)} />
              <DateField id="bb-act" label={<>The day it started working {optional}</>} value={inp.startActual} onChange={(v) => set("startActual", v)} hint="Blank if it still isn't." />
            </div>
          ) : null}
          {p === "fee" ? (
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField id="bb-fee" label="What they've charged" value={inp.feeAmount} onChange={(v) => set("feeAmount", v)} placeholder="500" inputMode="decimal" />
              <DateField id="bb-switch" label={<>The day you switched or left {optional}</>} value={inp.switchedOn} onChange={(v) => set("switchedOn", v)} />
            </div>
          ) : null}
          {p === "complaint" || p === "fee" || p === "price" ? (
            <>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <DateField
                  id="bb-compl"
                  label={p === "complaint" ? "When you first complained" : <>When you complained {optional}</>}
                  value={inp.complainedOn}
                  onChange={(v) => set("complainedOn", v)}
                  hint="The weeks to the ombudsman start here."
                />
              </div>
              {p === "complaint" || isISODate(inp.complainedOn) ? (
                <>
                  <Ask>Have they sent a &ldquo;deadlock&rdquo; letter, saying they can&rsquo;t do any more?</Ask>
                  <Chips<YesNo>
                    label="Deadlock letter"
                    value={inp.deadlock}
                    onPick={(v) => set("deadlock", v)}
                    options={[
                      { id: "yes", label: "Yes" },
                      { id: "no", label: "No" },
                    ]}
                  />
                </>
              ) : null}
            </>
          ) : null}
          {p === "leave" ? (
            <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
              Nothing more needed. Add the contract dates above for the exit fee, and a deal you&rsquo;ve seen to compare.
            </p>
          ) : null}
          <p className={`${eyebrow} mt-6`}>For the letters {optional}</p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField id="bb-name" label="Your name" value={inp.yourName} onChange={(v) => set("yourName", v)} placeholder="Priya Shah" />
            <TextField id="bb-prov" label="Your provider" value={inp.provider} onChange={(v) => set("provider", v)} placeholder="Brightline Broadband" />
            <TextField id="bb-acct" label="Account number" value={inp.account} onChange={(v) => set("account", v)} placeholder="On your bill" />
          </div>
        </div>
      ) : null}

      <AnnounceAnswer message={read ? broadbandHeadline(inp, read) : null} />
      {read ? (
        <ReadBlock inp={inp} read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say what kind of contract and what&rsquo;s happened. The read appears: whether there&rsquo;s a free way out, what
            you&rsquo;re owed, the sums, the dates, and the message to send.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_BROADBAND)} />
    </div>
  );
}

function Notes({ read }: { read: BroadbandRead }) {
  if (!read.notes.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>What counts here</p>
      <ul className="mt-3 space-y-3 text-sm leading-relaxed">
        {read.notes.map((n) => (
          <li key={n.head} className="text-[var(--foreground)]">
            <span className={`font-medium ${n.tone === "for" ? "text-[var(--accent)]" : ""}`}>
              {n.tone === "for" ? "For you: " : n.tone === "against" ? "Against you: " : ""}
              {n.head}
            </span>{" "}
            <span className="text-[var(--muted)]">{n.body}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Sums({ inp, read }: { inp: BroadbandInputs; read: BroadbandRead }) {
  const sums = sumsOf(inp, read);
  if (!sums.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>The sums</p>
      <ul className="mt-3 divide-y divide-[var(--border)]">
        {sums.map((s) => (
          <li key={s.label} className="py-2.5 flex items-baseline justify-between gap-4 text-sm">
            <span className="min-w-0">
              <span className="text-[var(--foreground)]">{s.label}</span>
              {s.note ? <span className="block text-xs text-[var(--muted)]">{s.note}</span> : null}
            </span>
            <span className="shrink-0 font-medium text-[var(--foreground)] tabular-nums">{s.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ReadBlock({ inp, read, today }: { inp: BroadbandInputs; read: BroadbandRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = broadbandRule(inp);
  const msgs = messagesOf(inp, read, today);
  const reminders = remindersOf(inp, read, today);
  const dates = datesOf(inp, read, today);
  const steps = stepsOf(inp, read, today);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{broadbandHeadline(inp, read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{broadbandBody(inp, read)}</p>

      <Sums inp={inp} read={read} />
      <Notes read={read} />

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
          <p className={eyebrow} id={`bb-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre aria-labelledby={`bb-msg-${m.id}`} className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]">
            {m.text}
          </pre>
          <button type="button" onClick={async () => setCopied((await copyText(m.text)) ? m.id : "no")} className={`mt-3 ${action}`}>
            {copied === m.id ? "Copied" : "Copy it"}
          </button>
        </div>
      ))}

      <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
        <p className={eyebrow}>What to keep together</p>
        <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
          {keepList(inp).map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        Not legal advice. Ofcom&rsquo;s rules cover the whole UK. The speed code and automatic compensation are voluntary
        schemes that most big providers have signed; your provider&rsquo;s website says if it&rsquo;s in them.
        Compensation rates from 1 April 2026: {money(COMP_REPAIR)} a day for a delayed repair, {money(COMP_MISSED)}{" "}
        for a missed appointment, {money(COMP_LATE)}{" "}a day for a late start; they rise each April. On benefits? Most
        providers have a social tariff, often under £20 a month, and you can usually move to it mid-contract without a fee.
      </p>

      <div className="mt-5 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>Your line, to keep</p>
        <p className="mt-2 text-base leading-relaxed text-[var(--foreground)]">{rule}</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <button type="button" onClick={async () => setCopied((await copyText(rule)) ? "line" : "no")} className={action}>
            {copied === "line" ? "Copied your line" : "Copy your line"}
          </button>
          <button type="button" onClick={async () => setCopied((await copyText(broadbandSummary(inp, read, today))) ? "all" : "no")} className={action}>
            {copied === "all" ? "Copied the whole plan" : "Copy the whole plan as text"}
          </button>
        </div>
        {copied === "no" ? <p className="mt-2 text-xs text-[var(--muted)]">Couldn&rsquo;t copy. Select the words above instead.</p> : null}
      </div>
      <Handoffs inp={inp} />
    </div>
  );
}

function Handoffs({ inp }: { inp: BroadbandInputs }) {
  const list = [
    { href: "/unlocks", label: "On Universal Credit?", note: "A social broadband tariff is one of the things the claim opens, and you have to ask." },
    ...(inp.problem === "fee" ? [{ href: "/collector", label: "Already passed to a debt collector?", note: "What they can and can't do, and the letter to send." }] : []),
    { href: "/keep", label: "Paying for things you don't use?", note: "Which subscriptions earn their keep." },
    { href: "/refund", label: "Bought a phone or router that's faulty?", note: "What the Consumer Rights Act gives you, and the letter." },
  ];
  return (
    <div className="mt-5 pt-5 border-t border-[var(--border)]">
      <p className={eyebrow}>Next</p>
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
        <Link href="/writing/the-doors-in-the-contract" className={link}>
          The doors in the contract
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function BroadbandExample({ today }: { today: string }) {
  const ex = broadbandExample(today);
  const read = readBroadband(ex, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Priya&rsquo;s broadband and TV cost £34 a month, with 14 months of a 24-month contract left. The welcome email
        promised at least 30 Mbps. Most evenings it&rsquo;s 9, even on a cable. Priya reported it on{" "}
        {letterDate(ex.reportedOn)}, has seen a deal for £24, and assumed leaving would cost the full £476.
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{broadbandHeadline(ex, read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          Priya&rsquo;s provider has signed Ofcom&rsquo;s speed code. The report started a 30-day clock that runs out on{" "}
          {read.speedFixBy ? letterDate(read.speedFixBy) : "the 30th day"}. If the speed is still under 30 Mbps then, Priya
          can leave without an exit fee, and the TV goes too, because it was sold in the same bundle. Paying the fee to
          leave today would have cost about {money(read.feeLikely)}. Waiting nine days and sending one message costs
          nothing, and the new deal saves £10 a month on top.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}contract.
      </p>
    </div>
  );
}
