"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  BLANK_EXCLUSION,
  DISPUTE_LABEL,
  NEED_LABEL,
  checksOf,
  clockWord,
  exclusionBody,
  exclusionExample,
  exclusionHeadline,
  exclusionRule,
  exclusionSummary,
  isISODate,
  ladderOf,
  letterDate,
  messagesOf,
  parseExclusionInputs,
  readExclusion,
  remindersOf,
  stepsOf,
  tilesOf,
  todayISO,
  type ClockStep,
  type DateLine,
  type Dispute,
  type ExclusionInputs,
  type ExclusionRead,
  type Kind,
  type Need,
  type Region,
  type YN,
} from "../data/exclusion";

/**
 * Excluded from school: which meeting, which clock, and what do you write? (/exclusion)
 *
 * Reads where a family is with a school exclusion in England (sent home
 * without a letter, a part-time timetable, pressure to leave, a suspension, a
 * permanent exclusion, a permanent exclusion upheld by the governors), counts
 * this term's suspension days against the 5 and 15 day thresholds, dates the
 * governors' meeting, day-6 education and the review request in school days,
 * and writes the letter for that stage.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/exclusion.ts` so it can be checked without a browser.
 */

const STORE_KEY = "exclusion:v1";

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

function loadInputs(): ExclusionInputs {
  if (typeof window === "undefined") return BLANK_EXCLUSION;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseExclusionInputs(JSON.parse(raw)) : BLANK_EXCLUSION;
  } catch {
    return BLANK_EXCLUSION;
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
        `UID:exclusion-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/exclusion`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Excluded from school")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "exclusion-dates.ics";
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
  const grid = cols === 3 ? "grid-cols-1 sm:grid-cols-3" : cols === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1";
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

function MultiChips<T extends string>({
  values,
  options,
  onToggle,
  label,
}: {
  values: T[];
  options: { id: T; label: string }[];
  onToggle: (v: T) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="grid grid-cols-1 gap-2">
      {options.map((o) => {
        const on = values.includes(o.id);
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(o.id)}
            className={`${chipBase} ${on ? chipOn : chipOff}`}
          >
            <span aria-hidden="true" className="mr-2">
              {on ? "✓" : "+"}
            </span>
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function TextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
  kind = "text",
}: {
  id: string;
  label: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  hint?: React.ReactNode;
  kind?: "date" | "text" | "number";
}) {
  return (
    <div className="mt-5">
      <label htmlFor={id} className="block text-sm text-[var(--foreground)] mb-2">
        {label}
      </label>
      <input
        id={id}
        type={kind === "date" ? "date" : "text"}
        inputMode={kind === "number" ? "numeric" : undefined}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={inputClass}
      />
      {hint ? <p className={hintCls}>{hint}</p> : null}
    </div>
  );
}

function Question({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 text-sm text-[var(--foreground)] mb-2">{children}</p>;
}

const optional = <span className="text-[var(--muted)]">(optional)</span>;

const opts = <T extends string>(labels: Record<T, string>): { id: T; label: string }[] =>
  (Object.keys(labels) as T[]).map((id) => ({ id, label: labels[id] }));

const NEED_OPTIONS = opts<Need>(NEED_LABEL);
const DISPUTE_OPTIONS = opts<Dispute>(DISPUTE_LABEL);

export default function ExclusionClient() {
  const [inp, setInp] = useState<ExclusionInputs>(BLANK_EXCLUSION);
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

  const set = <K extends keyof ExclusionInputs>(k: K, v: ExclusionInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const toggle = <K extends "needs" | "disputes">(k: K, v: ExclusionInputs[K][number]) =>
    setInp((prev) => {
      const list = prev[k] as string[];
      return { ...prev, [k]: list.includes(v) ? list.filter((x) => x !== v) : [...list, v] };
    });
  const read = useMemo(() => readExclusion(inp, today), [inp, today]);
  const eng = inp.region === "eng";
  const k = inp.kind;
  const formal = k === "suspension" || k === "permanent";
  const counted = k === "suspension" || k === "sent";

  return (
    <div>
      <div className="mb-5">
        <button
          type="button"
          onClick={() => setShowExample((x) => !x)}
          aria-expanded={showExample}
          className="text-sm text-[var(--accent)] hover:opacity-70 transition-opacity"
        >
          {showExample ? "Hide the worked example ↑" : "New here? See a worked example ↓"}
        </button>
        {showExample ? <ExclusionExample today={today} /> : null}
      </div>

      {/* ---- Where you are ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>What happened</p>
        <Question>Where is the school?</Question>
        <Chips<Region>
          label="Where"
          value={inp.region}
          onPick={(v) => set("region", v)}
          options={[
            { id: "eng", label: "England" },
            { id: "wales", label: "Wales" },
            { id: "scot", label: "Scotland" },
            { id: "ni", label: "Northern Ireland" },
          ]}
        />

        <Question>What has the school done?</Question>
        <Chips<Kind>
          label="What happened"
          value={inp.kind}
          onPick={(v) => set("kind", v)}
          cols={1}
          options={[
            { id: "sent", label: "Sent them home, or told me to keep them home, without a letter" },
            { id: "parttime", label: "Put them on a part-time timetable" },
            { id: "pressure", label: "Suggested a move to another school, or home education, \"to avoid an exclusion\"" },
            { id: "suspension", label: "Suspended them for a number of days (a letter)" },
            { id: "permanent", label: "Permanently excluded them" },
            { id: "upheld", label: "Permanently excluded them, and the governors have upheld it" },
          ]}
        />
      </div>

      {eng && (formal || k === "sent") ? (
        <div className={card}>
          <p className={eyebrow}>The days</p>
          {formal ? (
            <TextField
              id="exc-notice"
              label="When you were told"
              value={inp.noticeOn}
              onChange={(v) => set("noticeOn", v)}
              placeholder=""
              kind="date"
              hint="The date of the letter, or the call. The governors' deadline counts in school days from here."
            />
          ) : null}
          {formal ? (
            <TextField
              id="exc-start"
              label={<>The first day they&rsquo;re out {optional}</>}
              value={inp.startOn}
              onChange={(v) => set("startOn", v)}
              placeholder=""
              kind="date"
              hint="If blank, the next school day after you were told."
            />
          ) : null}
          {k !== "permanent" ? (
            <TextField
              id="exc-days"
              label={k === "sent" ? "How many school days have they been sent or kept home this term?" : "How many school days is this suspension?"}
              value={inp.days}
              onChange={(v) => set("days", v.replace(/[^\d]/g, ""))}
              placeholder="e.g. 3"
              kind="number"
              hint={k === "sent" ? "Count part days as days. These aren't recorded, but would count if they were." : undefined}
            />
          ) : null}
          {counted ? (
            <TextField
              id="exc-earlier"
              label={<>School days of suspension earlier this term {optional}</>}
              value={inp.earlierTerm}
              onChange={(v) => set("earlierTerm", v.replace(/[^\d]/g, ""))}
              placeholder="0"
              kind="number"
              hint="Every earlier suspension since the term started. The thresholds count the term together."
            />
          ) : null}
          {k === "suspension" ? (
            <>
              <TextField
                id="exc-year"
                label={<>School days of suspension earlier this school year, including this term {optional}</>}
                value={inp.earlierYear}
                onChange={(v) => set("earlierYear", v.replace(/[^\d]/g, ""))}
                placeholder="0"
                kind="number"
                hint="No more than 45 in a school year."
              />
              <Question>Will they miss a public exam or a national test (like SATs or a GCSE paper)?</Question>
              <Chips<YN>
                label="Exam"
                value={inp.exam}
                onPick={(v) => set("exam", v)}
                options={[
                  { id: "yes", label: "Yes" },
                  { id: "no", label: "No" },
                ]}
              />
            </>
          ) : null}
        </div>
      ) : null}

      {eng && k === "upheld" ? (
        <div className={card}>
          <p className={eyebrow}>The date</p>
          <TextField
            id="exc-decision"
            label="The date you were told the governors' decision"
            value={inp.decisionOn}
            onChange={(v) => set("decisionOn", v)}
            placeholder=""
            kind="date"
            hint="You have 15 school days from here to ask for an independent review."
          />
        </div>
      ) : null}

      {eng && (formal || k === "upheld") ? (
        <div className={card}>
          <p className={eyebrow}>Holidays coming up {optional}</p>
          <p className={hintCls}>
            School days skip weekends and bank holidays. Add the school&rsquo;s Christmas, half-term or Easter dates so
            the count skips them too; without them, every date is a little early.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
            <TextField id="exc-h1f" label="Holiday starts" value={inp.hol1From} onChange={(v) => set("hol1From", v)} placeholder="" kind="date" />
            <TextField id="exc-h1t" label="Holiday ends (last day off)" value={inp.hol1To} onChange={(v) => set("hol1To", v)} placeholder="" kind="date" />
            <TextField id="exc-h2f" label="Another holiday starts" value={inp.hol2From} onChange={(v) => set("hol2From", v)} placeholder="" kind="date" />
            <TextField id="exc-h2t" label="Ends" value={inp.hol2To} onChange={(v) => set("hol2To", v)} placeholder="" kind="date" />
          </div>
        </div>
      ) : null}

      {eng && k ? (
        <div className={card}>
          <p className={eyebrow}>Your child</p>
          <Question>Any of these? {optional}</Question>
          <MultiChips<Need> label="Needs" values={inp.needs} options={NEED_OPTIONS} onToggle={(v) => toggle("needs", v)} />
          {formal || k === "upheld" ? (
            <>
              <Question>Are they looked after, or were they (adopted from care, or a special guardianship)?</Question>
              <Chips<YN>
                label="Looked after"
                value={inp.lookedAfter}
                onPick={(v) => set("lookedAfter", v)}
                options={[
                  { id: "yes", label: "Yes" },
                  { id: "no", label: "No" },
                ]}
              />
            </>
          ) : null}
          <TextField id="exc-child" label={<>Their first name {optional}</>} value={inp.child} onChange={(v) => set("child", v)} placeholder="For the letters" />
          <TextField id="exc-school" label={<>The school {optional}</>} value={inp.school} onChange={(v) => set("school", v)} placeholder="For the letters" />
        </div>
      ) : null}

      {eng && (formal || k === "upheld") ? (
        <div className={card}>
          <p className={eyebrow}>What&rsquo;s wrong with it</p>
          <Question>Tick any that apply {optional}</Question>
          <MultiChips<Dispute> label="What's wrong" values={inp.disputes} options={DISPUTE_OPTIONS} onToggle={(v) => toggle("disputes", v)} />
          <p className={hintCls}>Each becomes a numbered point in the letter, with what the guidance says about it.</p>
        </div>
      ) : null}

      <AnnounceAnswer message={read ? exclusionHeadline(read) : null} />
      {read ? (
        <ReadBlock read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say where the school is and what it has done{k === "suspension" ? ", and how many days" : ""}. The read
            appears: which meeting the law gives you, the dates in school days, and the letter to send.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_EXCLUSION)} />
    </div>
  );
}

const BADGE: Record<ClockStep["status"], string> = {
  now: "border-[var(--accent)] bg-[var(--accent)] text-[var(--background)]",
  due: "border-[var(--accent)] text-[var(--accent)]",
  overdue: "border-[var(--border)] text-[var(--muted)]",
  later: "border-[var(--border)] text-[var(--muted)]",
  info: "",
};

function Clock({ read }: { read: ExclusionRead }) {
  if (!read.clock.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>The clock, in school days</p>
      <ol className="mt-3 divide-y divide-[var(--border)]">
        {read.clock.map((c) => (
          <li key={c.id} className="py-3">
            <div className="flex items-start justify-between gap-3">
              <span className="text-sm font-medium text-[var(--foreground)]">
                {c.label}
                {c.on ? <span className="block text-xs font-normal text-[var(--muted)] tabular-nums">{letterDate(c.on)}</span> : null}
              </span>
              {c.status !== "info" ? (
                <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[0.7rem] uppercase tracking-wider ${BADGE[c.status]}`}>
                  {clockWord(c.status)}
                </span>
              ) : null}
            </div>
            <p className="mt-1.5 text-sm text-[var(--muted)] leading-relaxed">{c.what}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Where this term's total sits against the thresholds. */
function Ladder({ read }: { read: ExclusionRead }) {
  const rungs = ladderOf(read);
  if (!rungs.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>
        This term: {read.termTotal} school day{read.termTotal === 1 ? "" : "s"}
      </p>
      <ol className="mt-3 space-y-2">
        {rungs.map((g) => (
          <li
            key={g.id}
            className={`rounded-lg border px-3 py-2.5 text-sm leading-relaxed ${g.here ? "border-[var(--accent)]" : "border-[var(--border)]"}`}
          >
            <span className={`font-medium ${g.here ? "text-[var(--accent)]" : "text-[var(--foreground)]"}`}>
              {g.label}
              {g.here ? <span className="ml-2 text-xs uppercase tracking-wider">← {g.id === "cap" ? "over it" : "you're here"}</span> : null}
            </span>
            <span className="block text-[var(--muted)]">{g.rule}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Tiles({ read, today }: { read: ExclusionRead; today: string }) {
  const tiles = tilesOf(read, today);
  if (!tiles.length) return null;
  return (
    <div className={`mt-5 grid grid-cols-1 ${tiles.length >= 3 ? "sm:grid-cols-3" : tiles.length === 2 ? "sm:grid-cols-2" : ""} gap-3`}>
      {tiles.map((t) => (
        <div key={t.label} className="rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>{t.label}</p>
          <p className="mt-1 text-xl font-semibold tabular-nums text-[var(--foreground)]">{t.value}</p>
          <p className="text-xs text-[var(--muted)] leading-relaxed">{t.note}</p>
        </div>
      ))}
    </div>
  );
}

function ReadBlock({ read, today }: { read: ExclusionRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = exclusionRule(read);
  const msgs = messagesOf(read);
  const reminders = remindersOf(read, today);
  const steps = stepsOf(read);
  const checks = checksOf(read);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{exclusionHeadline(read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{exclusionBody(read)}</p>

      <Tiles read={read} today={today} />
      <Ladder read={read} />
      <Clock read={read} />

      {steps.length ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>What to do</p>
          <ol className="mt-3 space-y-3">
            {steps.map((st, i) => (
              <li key={st.title} className="text-sm leading-relaxed">
                <span className="font-medium text-[var(--foreground)]">
                  {i + 1}. {st.title}
                </span>
                <span className="block text-[var(--muted)]">{st.body}</span>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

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
      ) : null}

      {msgs.map((m) => (
        <div key={m.id} className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow} id={`exc-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre
            aria-labelledby={`exc-msg-${m.id}`}
            className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]"
          >
            {m.text}
          </pre>
          <button type="button" onClick={async () => setCopied((await copyText(m.text)) ? m.id : "no")} className={`mt-3 ${action}`}>
            {copied === m.id ? "Copied" : "Copy it"}
          </button>
        </div>
      ))}

      {checks.length ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>Worth knowing</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
            {checks.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        From what you entered, with the DfE&rsquo;s statutory guidance for maintained schools, academies and pupil
        referral units in England (2024). Independent schools follow their own contract and policies. Not legal advice.
        Free help: your council area&rsquo;s SENDIASS, Coram Child Law Advice, or IPSEA if your child has SEN.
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
            onClick={async () => setCopied((await copyText(exclusionSummary(read, today))) ? "all" : "no")}
            className={action}
          >
            {copied === "all" ? "Copied the whole read" : "Copy the whole read as text"}
          </button>
        </div>
        {copied === "no" ? <p className="mt-2 text-xs text-[var(--muted)]">Couldn&rsquo;t copy. Select the words above instead.</p> : null}
      </div>
      <Handoffs />
    </div>
  );
}

type Handoff = { href: string; label: string; note: string };

function Handoffs() {
  const list: Handoff[] = [
    {
      href: "/ehcp",
      label: "Needs more support than the school gives?",
      note: "Ask the council for an EHC needs assessment yourself. The test is only that your child may have special educational needs; no diagnosis needed.",
    },
    {
      href: "/dla",
      label: "Far more looking after than other children their age?",
      note: "Disability Living Allowance needs no diagnosis either, and opens Carer's Allowance.",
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
        <Link href="/writing/every-short-one-counts" className={link}>
          Every short one counts
        </Link>
        {" "}and{" "}
        <Link href="/writing/two-mays" className={link}>
          Two mays
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function ExclusionExample({ today }: { today: string }) {
  const inp = exclusionExample(today);
  const read = readExclusion(inp, today);
  if (!read) return null;
  const single = readExclusion({ ...inp, earlierTerm: "0", earlierYear: "0" }, today);
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Jay is 13 and on the waiting list for an ADHD assessment. Since September there have been three short
        suspensions: 3 days, then 4, then 4. Each letter said Jay&rsquo;s parent could write to the governors, and each
        time it seemed pointless: a few days, already served, nothing to appeal. On {letterDate(inp.noticeOn)}{" "}a
        fourth letter came: 5 days, for walking out of a lesson and swearing at a teacher. Nobody asked Jay what
        happened first.
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{exclusionHeadline(read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          Read on its own, this suspension is &ldquo;{single ? exclusionHeadline(single).toLowerCase() : ""}&rdquo;. But
          the law doesn&rsquo;t read it on its own. Added to the 11 days before, it&rsquo;s{" "}{read.termTotal}{" "}this
          term: over 15, so the governing board has to meet and consider reinstating Jay within 15 school days, whether or
          not anyone asks. {inp.hol1From ? "With the Christmas holidays skipped, that\u2019s by " : "That\u2019s by "}{letterDate(read.meetBy)}. None of the
          four suspensions came with a meeting; together, they make one the school must hold.
        </p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          So Jay&rsquo;s parent asks for the statements and incident logs, writes to the governors through the clerk
          (the ADHD referral, and that Jay wasn&rsquo;t heard), and goes to the meeting. And because Jay may have SEN,
          the governors have to consider it, diagnosis or not.
        </p>
      </div>
      <Ladder read={read} />
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}situation.
      </p>
    </div>
  );
}
