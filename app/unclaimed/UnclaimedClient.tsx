"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  BLANK_UNCLAIMED,
  CTF_AVERAGE,
  POT_AVERAGE,
  isISODate,
  letterDate,
  messagesOf,
  oddsLabel,
  parseUnclaimedInputs,
  readUnclaimed,
  remindersOf,
  searchSheet,
  statusOf,
  tilesOf,
  todayISO,
  unclaimedBody,
  unclaimedExample,
  unclaimedHeadline,
  unclaimedRule,
  unclaimedSummary,
  type DateLine,
  type Had,
  type Nation,
  type Search,
  type Status,
  type UnclaimedInputs,
  type UnclaimedRead,
  type Who,
} from "../data/unclaimed";

/**
 * Money you've lost track of (/unclaimed)
 *
 * Collects the old names, addresses and employers once, and turns them into a
 * list of free searches (Child Trust Fund, each workplace pension, old
 * accounts, Premium Bonds, energy credit, shares, policies, a deposit, tax),
 * each with the details it needs, a status you can mark, chase dates and the
 * letters. A mode for an executor looking for what someone left.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/unclaimed.ts` so it can be checked without a browser.
 */

const STORE_KEY = "unclaimed:v1";

const inputClass =
  "w-full px-3 py-2 text-base rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors";
const chipBase = "text-sm px-3 py-1.5 rounded-lg border transition-colors cursor-pointer text-left";
const chipOn = "border-[var(--accent)] text-[var(--accent)] font-medium";
const chipOff = "border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]";
const eyebrow = "text-xs font-semibold uppercase tracking-widest text-[var(--muted)]";
const card = "mt-5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6";
const link = "text-[var(--accent)] hover:opacity-70 transition-opacity";
const action = "text-sm font-medium text-[var(--accent)] hover:opacity-70 transition-opacity";
const hintCls = "mt-1.5 text-xs text-[var(--muted)] leading-relaxed";

function loadInputs(): UnclaimedInputs {
  if (typeof window === "undefined") return BLANK_UNCLAIMED;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseUnclaimedInputs(JSON.parse(raw)) : BLANK_UNCLAIMED;
  } catch {
    return BLANK_UNCLAIMED;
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
        `UID:unclaimed-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/unclaimed`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Money lost track of")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "lost-money-searches.ics";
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
  cols?: 1 | 2 | 4;
}) {
  const grid = cols === 4 ? "grid-cols-2 sm:grid-cols-4" : cols === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1";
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

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
  type = "text",
  rows,
}: {
  id: string;
  label: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  hint?: React.ReactNode;
  type?: "text" | "date";
  rows?: number;
}) {
  return (
    <div className="mt-5">
      <label htmlFor={id} className="block text-sm text-[var(--foreground)] mb-2">
        {label}
      </label>
      {rows ? (
        <textarea
          id={id}
          rows={rows}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`${inputClass} leading-relaxed`}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={inputClass}
        />
      )}
      {hint ? <p className={hintCls}>{hint}</p> : null}
    </div>
  );
}

function Question({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 text-sm text-[var(--foreground)] mb-2">{children}</p>;
}

const optional = <span className="text-[var(--muted)]">(optional)</span>;

const HAD_OPTIONS: { id: Had; me: string; died: string }[] = [
  { id: "accounts", me: "A bank or savings account I stopped using", died: "Bank or savings accounts nobody has found yet" },
  { id: "bonds", me: "Premium Bonds, even ones bought for me as a child", died: "Premium Bonds" },
  { id: "energy", me: "Paid energy by direct debit and moved home", died: "Paid energy by direct debit and moved home" },
  { id: "shares", me: "Shares (windfall, privatisation, work scheme)", died: "Shares (windfall, privatisation, work scheme)" },
  { id: "policy", me: "Life insurance, an endowment or a personal pension", died: "Life insurance, an endowment or a personal pension" },
  { id: "renter", me: "Rented, and a deposit never came back", died: "Rented, and a deposit never came back" },
];

export default function UnclaimedClient() {
  const [inp, setInp] = useState<UnclaimedInputs>(BLANK_UNCLAIMED);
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

  const set = <K extends keyof UnclaimedInputs>(k: K, v: UnclaimedInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const toggleHad = (h: Had) =>
    setInp((prev) => ({ ...prev, had: prev.had.includes(h) ? prev.had.filter((x) => x !== h) : [...prev.had, h] }));
  const setStatus = (id: string, status: Status) =>
    setInp((prev) => {
      const progress = { ...prev.progress };
      if (!status || progress[id]?.status === status) delete progress[id];
      else progress[id] = { status, on: progress[id]?.on && status === progress[id].status ? progress[id].on : today };
      return { ...prev, progress };
    });
  const setAskedOn = (id: string, on: string) =>
    setInp((prev) => ({ ...prev, progress: { ...prev.progress, [id]: { status: "asked", on } } }));

  const read = useMemo(() => readUnclaimed(inp, today), [inp, today]);
  const died = inp.who === "died";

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
        {showExample ? <UnclaimedExample today={today} /> : null}
      </div>

      {/* ---- Whose money ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>Whose money</p>
        <Question>Who are you looking for?</Question>
        <Chips<Who>
          label="Who"
          value={inp.who}
          onPick={(v) => set("who", v)}
          options={[
            { id: "me", label: "Me" },
            { id: "died", label: "Someone who has died (I'm sorting their estate)" },
          ]}
        />
        {died ? (
          <Field
            id="uc-name"
            label={<>Their name {optional}</>}
            value={inp.name}
            onChange={(v) => set("name", v)}
            placeholder="Pat Jones"
            hint="For the letters. Stays in this browser."
          />
        ) : null}
        <Field
          id="uc-born"
          label={died ? <>Their date of birth {optional}</> : "Your date of birth"}
          value={inp.born}
          onChange={(v) => set("born", v)}
          type="date"
          hint={
            died
              ? "Most searches ask for it."
              : "Born between 1 September 2002 and 2 January 2011? There's a Child Trust Fund in your name. It also tells the tool which jobs came with a pension by default."
          }
        />
        {died ? (
          <Field
            id="uc-died"
            label={<>The date they died {optional}</>}
            value={inp.died}
            onChange={(v) => set("died", v)}
            type="date"
            hint="Premium Bonds stay in the draws for twelve months from this date."
          />
        ) : null}
        <Question>Where {died ? "did they live" : "do you live"}?</Question>
        <Chips<Nation>
          label="Where"
          value={inp.nation}
          onPick={(v) => set("nation", v)}
          options={[
            { id: "gb", label: "England, Scotland or Wales" },
            { id: "ni", label: "Northern Ireland" },
          ]}
        />
      </div>

      <div className={card}>
        <p className={eyebrow}>The trail</p>
        <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
          Old accounts and pensions are filed under the details that were true at the time. These are what the searches
          will ask for.
        </p>
        <Field
          id="uc-names"
          label={<>Any other name {died ? "they" : "you"} used {optional}</>}
          value={inp.oldNames}
          onChange={(v) => set("oldNames", v)}
          placeholder="A maiden name, a married name, a spelling"
          hint="Separate them with commas."
        />
        <Field
          id="uc-addr"
          label={<>Previous addresses, one a line {optional}</>}
          value={inp.addresses}
          onChange={(v) => set("addresses", v)}
          rows={3}
          placeholder={"14 Elm Grove, Leeds LS6\nFlat 3, 22 Cardigan Road, Leeds"}
          hint="As far back as you can, including a family home and student lets. The street and postcode are what matter."
        />
        <Field
          id="uc-jobs"
          label={<>Past employers, one a line, with the years {optional}</>}
          value={inp.jobs}
          onChange={(v) => set("jobs", v)}
          rows={3}
          placeholder={"Freshway Supermarket, 2021–2023\nNorthgate Logistics, 2024–now"}
          hint="The name as it was then. Each one becomes its own pension search."
        />
      </div>

      <div className={card}>
        <p className={eyebrow}>{died ? "Things they had" : "Things you once had"}</p>
        <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">Tick any that apply, or might. Each adds a search.</p>
        <div role="group" aria-label="Things once had" className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {HAD_OPTIONS.map((o) => {
            const on = inp.had.includes(o.id);
            return (
              <button
                key={o.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggleHad(o.id)}
                className={`${chipBase} ${on ? chipOn : chipOff}`}
              >
                {on ? "✓ " : ""}
                {died ? o.died : o.me}
              </button>
            );
          })}
        </div>
      </div>

      <AnnounceAnswer message={read ? unclaimedHeadline(read) : null} />
      {read ? (
        <ReadBlock read={read} inp={inp} today={today} onStatus={setStatus} onAskedOn={setAskedOn} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say who you&rsquo;re looking for, then your date of birth or a past employer. The read appears: where to look,
            what each search needs, and the letters. The average matured Child Trust Fund holds about £
            {CTF_AVERAGE.toLocaleString("en-GB")}; the average lost pension pot, about £{POT_AVERAGE.toLocaleString("en-GB")}.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_UNCLAIMED)} />
    </div>
  );
}

const STATUS_OPTIONS: { id: Exclude<Status, "">; label: string }[] = [
  { id: "asked", label: "Asked" },
  { id: "found", label: "Found something" },
  { id: "none", label: "Nothing there" },
];

function SearchRow({
  s,
  status,
  on,
  onStatus,
  onAskedOn,
  readOnly,
}: {
  s: Search;
  status: Status;
  on: string;
  onStatus?: (id: string, st: Status) => void;
  onAskedOn?: (id: string, on: string) => void;
  readOnly?: boolean;
}) {
  const done = status === "found" || status === "none";
  return (
    <li className="py-4">
      <div className="flex items-baseline justify-between gap-4">
        <span className={`text-sm font-medium ${done ? "text-[var(--muted)]" : "text-[var(--foreground)]"}`}>{s.label}</span>
        <span
          className={`shrink-0 text-[0.7rem] uppercase tracking-wider ${s.odds === "likely" ? "text-[var(--accent)] font-semibold" : "text-[var(--muted)]"}`}
        >
          {oddsLabel(s.odds)}
        </span>
      </div>
      <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">{s.why}</p>
      <p className="mt-2 text-sm text-[var(--foreground)] leading-relaxed">{s.where}</p>
      <p className="mt-2 text-xs font-medium text-[var(--foreground)]">Have to hand:</p>
      <ul className="mt-0.5 list-disc pl-5 text-xs text-[var(--muted)] leading-relaxed">
        {s.need.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
      <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">
        <span className="font-medium text-[var(--foreground)]">What comes back:</span> {s.back}
      </p>
      {s.value ? <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">{s.value}</p> : null}
      {s.trap ? (
        <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">
          <span className="font-medium text-[var(--foreground)]">Watch for:</span> {s.trap}
        </p>
      ) : null}
      {!readOnly && onStatus ? (
        <div className="mt-3">
          <div role="group" aria-label={`Progress: ${s.label}`} className="flex flex-wrap gap-2">
            {STATUS_OPTIONS.map((o) => (
              <button
                key={o.id}
                type="button"
                aria-pressed={status === o.id}
                onClick={() => onStatus(s.id, o.id)}
                className={`${chipBase} ${status === o.id ? chipOn : chipOff}`}
              >
                {status === o.id ? "✓ " : ""}
                {o.label}
              </button>
            ))}
          </div>
          {status === "asked" && onAskedOn ? (
            <div className="mt-2 flex items-center gap-2">
              <label htmlFor={`uc-on-${s.id}`} className="text-xs text-[var(--muted)]">
                Asked on
              </label>
              <input
                id={`uc-on-${s.id}`}
                type="date"
                value={on}
                onChange={(e) => onAskedOn(s.id, e.target.value)}
                className="px-2 py-1 text-sm rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]"
              />
            </div>
          ) : null}
        </div>
      ) : null}
    </li>
  );
}

function SearchList({
  read,
  inp,
  onStatus,
  onAskedOn,
  readOnly,
}: {
  read: UnclaimedRead;
  inp: UnclaimedInputs;
  onStatus?: (id: string, st: Status) => void;
  onAskedOn?: (id: string, on: string) => void;
  readOnly?: boolean;
}) {
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>Where to look</p>
      <ul className="mt-1 divide-y divide-[var(--border)]">
        {read.searches.map((s) => (
          <SearchRow
            key={s.id}
            s={s}
            status={statusOf(inp, s.id)}
            on={inp.progress[s.id]?.on ?? ""}
            onStatus={onStatus}
            onAskedOn={onAskedOn}
            readOnly={readOnly}
          />
        ))}
      </ul>
    </div>
  );
}

function ReadBlock({
  read,
  inp,
  today,
  onStatus,
  onAskedOn,
}: {
  read: UnclaimedRead;
  inp: UnclaimedInputs;
  today: string;
  onStatus: (id: string, st: Status) => void;
  onAskedOn: (id: string, on: string) => void;
}) {
  const [copied, setCopied] = useState("");
  const rule = unclaimedRule(read);
  const msgs = messagesOf(read, inp, today);
  const reminders = remindersOf(read, inp, today);
  const sheet = searchSheet(read, inp);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{unclaimedHeadline(read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{unclaimedBody(read)}</p>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {tilesOf(read, inp).map((t) => (
          <div key={t.label} className="rounded-lg border border-[var(--border)] p-4">
            <p className={eyebrow}>{t.label}</p>
            <p className="mt-1 text-xl font-semibold tabular-nums text-[var(--foreground)]">{t.value}</p>
            <p className="text-xs text-[var(--muted)] leading-relaxed">{t.note}</p>
          </div>
        ))}
      </div>

      <SearchList read={read} inp={inp} onStatus={onStatus} onAskedOn={onAskedOn} />

      <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
        <p className={eyebrow} id="uc-sheet">
          The search sheet
        </p>
        <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
          Everything the searches ask for, in one place, to keep beside you while you fill in the forms. The National
          Insurance number isn&rsquo;t asked for or stored here; it&rsquo;s on a payslip, a P60 or the HMRC app.
        </p>
        <pre
          aria-labelledby="uc-sheet"
          className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]"
        >
          {sheet}
        </pre>
        <button type="button" onClick={async () => setCopied((await copyText(sheet)) ? "sheet" : "no")} className={`mt-3 ${action}`}>
          {copied === "sheet" ? "Copied" : "Copy the sheet"}
        </button>
      </div>

      {reminders.length ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>The dates</p>
          <ul className="mt-3 divide-y divide-[var(--border)]">
            {reminders.map((r) => (
              <li key={`${r.on}-${r.title}`} className="py-2.5 flex items-baseline justify-between gap-4 text-sm">
                <span className="min-w-0">
                  <span className="text-[var(--foreground)]">{r.title}</span>
                  <span className="block text-xs text-[var(--muted)]">{r.body}</span>
                </span>
                <span className="shrink-0 font-medium text-[var(--foreground)] tabular-nums">
                  {r.on === today ? "Today" : letterDate(r.on)}
                </span>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => downloadIcs(reminders)} className={`mt-2 ${action}`}>
            Add {reminders.length === 1 ? "the reminder" : `${reminders.length} reminders`} to your calendar (.ics)
          </button>
        </div>
      ) : (
        <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
          Mark a search &ldquo;Asked&rdquo; when you send it, and the tool dates the chase.
        </p>
      )}

      {msgs.map((m) => (
        <div key={m.id} className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow} id={`uc-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre
            aria-labelledby={`uc-msg-${m.id}`}
            className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]"
          >
            {m.text}
          </pre>
          <button type="button" onClick={async () => setCopied((await copyText(m.text)) ? m.id : "no")} className={`mt-3 ${action}`}>
            {copied === m.id ? "Copied" : "Copy it"}
          </button>
        </div>
      ))}

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        Every route listed is free. Figures are the latest published (HMRC, the Pensions Policy Institute, NS&amp;I,
        Ofgem) and are averages, not a forecast for you. Not financial advice: before moving an old pension, find out what
        it guarantees; MoneyHelper&rsquo;s pensions guidance is free and impartial.
      </p>

      <div className="mt-5 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>Your line, to keep</p>
        <p className="mt-2 text-base leading-relaxed text-[var(--foreground)]">{rule}</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <button type="button" onClick={async () => setCopied((await copyText(rule)) ? "line" : "no")} className={action}>
            {copied === "line" ? "Copied your line" : "Copy your line"}
          </button>
          <button
            type="button"
            onClick={async () => setCopied((await copyText(unclaimedSummary(read, inp, today))) ? "all" : "no")}
            className={action}
          >
            {copied === "all" ? "Copied the whole read" : "Copy the whole read as text"}
          </button>
        </div>
        {copied === "no" ? <p className="mt-2 text-xs text-[var(--muted)]">Couldn&rsquo;t copy. Select the words above instead.</p> : null}
      </div>
      <Handoffs died={read.who === "died"} />
    </div>
  );
}

type Handoff = { href: string; label: string; note: string };

function Handoffs({ died }: { died: boolean }) {
  const list: Handoff[] = died
    ? [
        {
          href: "/bereavement",
          label: "Everything else after the death?",
          note: "What's due, and when, sorted by what waiting would cost.",
        },
        {
          href: "/will",
          label: "No will?",
          note: "Who the default rules give the estate to.",
        },
        {
          href: "/scam",
          label: "A message about money they were owed?",
          note: "Check it before you pay, click or reply. Executors are a favourite target.",
        },
      ]
    : [
        {
          href: "/pension",
          label: "Found a pension, and thinking of taking it?",
          note: "How much tax, and what taking it starts.",
        },
        {
          href: "/statepension",
          label: "Gaps in your State Pension record?",
          note: "Whether filling one pays, and by when.",
        },
        {
          href: "/taxcode",
          label: "Not sure your tax code is right?",
          note: "Check it against the year so far.",
        },
        {
          href: "/workcosts",
          label: "Wash a uniform, or drive your own car for work?",
          note: "Tax back for up to four years.",
        },
        {
          href: "/deposit",
          label: "A deposit the landlord kept?",
          note: "What they have to prove, and the letter.",
        },
        {
          href: "/scam",
          label: "A message saying money is waiting for you?",
          note: "Check it before you click. The real ones come by post.",
        },
      ];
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
        <Link href="/writing/search-by-who-you-were" className={link}>
          Search by who you were
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function UnclaimedExample({ today }: { today: string }) {
  const inp = unclaimedExample();
  const read = readUnclaimed(inp, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Sam was born in February 2003 and grew up in Leeds. A Saturday job in a café at 16, two years at a supermarket,
        and since 2024 a warehouse job. Moved out of the family home at 19 into a shared flat, and has moved again since.
        A grandparent bought Premium Bonds once. &ldquo;I&rsquo;ve never had any savings,&rdquo; Sam says. &ldquo;What
        would there be to find?&rdquo;
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{unclaimedHeadline(read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          Sam was born inside the Child Trust Fund window, so an account was opened in 2003 with at least £250 from the
          government, and nobody has claimed it. The average is about £{CTF_AVERAGE.toLocaleString("en-GB")}. The
          warehouse job started after Sam turned 21 and ran past 22, so a workplace pension was almost certainly opened by
          default. The supermarket and café jobs were before 22, so a pension there is only possible.
        </p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          The Premium Bonds were bought to the family home, so any prize letters went there. And the energy at the first
          flat was paid by direct debit, which often leaves credit behind. All of it is free to search. Sam uses both old
          addresses for each search, because each was filed under the address that was true at the time.
        </p>
      </div>
      <SearchList read={read} inp={inp} readOnly />
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}details.
      </p>
    </div>
  );
}
