"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  BAR_LABEL,
  BLANK_WAITING,
  checksOf,
  clockOf,
  clockWord,
  isISODate,
  letterDate,
  messagesOf,
  parseWaitingInputs,
  readWaiting,
  remindersOf,
  stepsOf,
  tilesOf,
  todayISO,
  waitingBody,
  waitingExample,
  waitingHeadline,
  waitingRule,
  waitingSummary,
  type Bar,
  type Cancel,
  type ClockStep,
  type DateLine,
  type Delay,
  type Kind,
  type Region,
  type Stage,
  type WaitingInputs,
  type WaitingRead,
  type YN,
} from "../data/waiting";

/**
 * NHS waiting list: can you be seen sooner, and what do you write? (/waiting)
 *
 * Finds where someone is on the pathway, dates the 18 weeks, says which right
 * fits (choose at the referral, ask to be moved after 18 weeks, reply to the
 * validation letter, the 28-day cancellation pledge) and writes the letter.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/waiting.ts` so it can be checked without a browser.
 */

const STORE_KEY = "waiting:v1";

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

function loadInputs(): WaitingInputs {
  if (typeof window === "undefined") return BLANK_WAITING;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseWaitingInputs(JSON.parse(raw)) : BLANK_WAITING;
  } catch {
    return BLANK_WAITING;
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
        `UID:waiting-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/waiting`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "NHS waiting list")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "nhs-waiting-dates.ics";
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
        inputMode={kind === "number" ? "decimal" : undefined}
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

const BAR_OPTIONS = (Object.keys(BAR_LABEL) as Bar[]).map((id) => ({ id, label: BAR_LABEL[id] }));

const YN_OPTIONS: { id: YN; label: string }[] = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

export default function WaitingClient() {
  const [inp, setInp] = useState<WaitingInputs>(BLANK_WAITING);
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

  const set = <K extends keyof WaitingInputs>(k: K, v: WaitingInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const toggleBar = (v: Bar) =>
    setInp((prev) => ({ ...prev, bars: prev.bars.includes(v) ? prev.bars.filter((x) => x !== v) : [...prev.bars, v] }));
  const read = useMemo(() => readWaiting(inp, today), [inp, today]);
  const eng = inp.region === "eng";
  const onPath = eng && (inp.stage === "before" || inp.stage === "referred" || inp.stage === "treatment");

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
        {showExample ? <WaitingExample today={today} /> : null}
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>Where you are</p>
        <Question>Where do you get NHS care?</Question>
        <Chips<Region>
          label="Where"
          value={inp.region}
          onPick={(v) => set("region", v)}
          options={[
            { id: "eng", label: "England" },
            { id: "scot", label: "Scotland" },
            { id: "wales", label: "Wales" },
            { id: "ni", label: "Northern Ireland" },
          ]}
        />
        <Question>Where are you on the wait?</Question>
        <Chips<Stage>
          label="Stage"
          value={inp.stage}
          onPick={(v) => set("stage", v)}
          cols={1}
          options={[
            { id: "before", label: "The GP is about to refer me (or just said they would)" },
            { id: "referred", label: "Referred, waiting for the first appointment" },
            { id: "treatment", label: "Seen by the specialist, waiting for tests, an operation or treatment" },
            { id: "validation", label: "A text or letter asks if I still need to be on the list" },
            { id: "cancelled", label: "My operation was cancelled at the last minute" },
          ]}
        />
      </div>

      {onPath ? (
        <div className={card}>
          <p className={eyebrow}>The referral</p>
          <Question>What is it for?</Question>
          <Chips<Kind>
            label="Kind"
            value={inp.kind}
            onPick={(v) => set("kind", v)}
            cols={1}
            options={[
              { id: "physical", label: "A physical condition (a knee, a hernia, cataracts, skin, gynaecology…)" },
              { id: "mental", label: "Mental health, with a consultant-led team" },
              { id: "adhd", label: "An ADHD or autism assessment" },
              { id: "cancer", label: "Suspected cancer, or the GP said it's urgent" },
              { id: "maternity", label: "Maternity" },
            ]}
          />
          {inp.kind === "adhd" ? (
            <>
              <Question>Is it for someone under 18?</Question>
              <Chips<YN> label="Under 18" value={inp.child} onPick={(v) => set("child", v)} options={YN_OPTIONS} />
            </>
          ) : null}
          {inp.kind && inp.kind !== "cancer" && inp.kind !== "maternity" ? (
            <>
              <Question>Do any of these apply? {optional}</Question>
              <MultiChips<Bar> label="Exceptions" values={inp.bars} options={BAR_OPTIONS} onToggle={toggleBar} />
            </>
          ) : null}
          {inp.stage !== "before" && inp.kind && inp.kind !== "maternity" ? (
            <>
              <TextField
                id="wt-ref"
                label="The date you were referred"
                value={inp.referredOn}
                onChange={(v) => set("referredOn", v)}
                placeholder=""
                kind="date"
                hint="On the GP's letter, or the hospital's first letter. Roughly is fine; the hospital can tell you its exact clock-start date."
              />
              <TextField
                id="wt-appt"
                label={<>An appointment or operation date, if you have one {optional}</>}
                value={inp.apptOn}
                onChange={(v) => set("apptOn", v)}
                placeholder=""
                kind="date"
              />
              {inp.kind !== "cancer" ? (
                <>
                  <Question>Has anyone put the wait on hold?</Question>
                  <Chips<Delay>
                    label="On hold"
                    value={inp.delay}
                    onPick={(v) => set("delay", v)}
                    cols={1}
                    options={[
                      { id: "no", label: "No" },
                      { id: "chose", label: "I asked to put it off (holiday, work, caring)" },
                      { id: "clinical", label: "A clinician said it's better to wait for now" },
                    ]}
                  />
                </>
              ) : null}
            </>
          ) : null}
        </div>
      ) : null}

      {eng && (inp.stage === "cancelled" || inp.stage === "validation") ? (
        <div className={card}>
          <p className={eyebrow}>{inp.stage === "cancelled" ? "The cancellation" : "The letter"}</p>
          {inp.stage === "cancelled" ? (
            <>
              <TextField id="wt-can" label="The date it was cancelled" value={inp.cancelledOn} onChange={(v) => set("cancelledOn", v)} placeholder="" kind="date" />
              <Question>Why did they say it was cancelled?</Question>
              <Chips<Cancel>
                label="Why"
                value={inp.cancel}
                onPick={(v) => set("cancel", v)}
                cols={1}
                options={[
                  { id: "nonclinical", label: "No bed, no theatre time, no staff, an emergency took the slot" },
                  { id: "clinical", label: "Something about me: a test result, a cold, my blood pressure" },
                  { id: "unsure", label: "They didn't say" },
                ]}
              />
            </>
          ) : null}
        </div>
      ) : null}

      {eng && inp.stage && inp.stage !== "before" && (inp.kind || inp.stage === "validation" || inp.stage === "cancelled") && inp.kind !== "maternity" ? (
        <div className={card}>
          <p className={eyebrow}>While you&rsquo;ve waited</p>
          <Question>Has it got worse since you were referred?</Question>
          <Chips<YN> label="Worse" value={inp.worse} onPick={(v) => set("worse", v)} options={YN_OPTIONS} />
          {inp.stage === "referred" || inp.stage === "treatment" ? (
            <TextField
              id="wt-travel"
              label={<>How far would you travel to be seen sooner, in miles? {optional}</>}
              value={inp.travel}
              onChange={(v) => set("travel", v.replace(/[^\d]/g, "").slice(0, 3))}
              placeholder="e.g. 30"
              kind="number"
            />
          ) : null}
        </div>
      ) : null}

      {eng && read && !["maternity", "excluded", "urgent"].includes(read.verdict) ? (
        <div className={card}>
          <p className={eyebrow}>For the letters {optional}</p>
          <TextField id="wt-what" label="What you're waiting for" value={inp.what} onChange={(v) => set("what", v)} placeholder="e.g. a hip replacement (orthopaedics)" />
          {inp.stage !== "before" ? (
            <TextField id="wt-hosp" label="The hospital you're waiting at" value={inp.hospital} onChange={(v) => set("hospital", v)} placeholder="For the letters" />
          ) : null}
          {inp.stage === "before" || inp.stage === "referred" ? (
            <TextField
              id="wt-prov"
              label="The provider you'd like instead"
              value={inp.provider}
              onChange={(v) => set("provider", v)}
              placeholder="For the letters"
              hint={
                <>
                  Compare average waits by hospital on My Planned Care (myplannedcare.nhs.uk). Any provider with an NHS
                  contract for the service counts, NHS or independent.
                </>
              }
            />
          ) : null}
          {inp.stage === "before" || inp.stage === "referred" || inp.worse === "yes" ? (
            <TextField id="wt-gp" label="Your GP practice" value={inp.gp} onChange={(v) => set("gp", v)} placeholder="For the letters" />
          ) : null}
        </div>
      ) : null}

      <AnnounceAnswer message={read ? waitingHeadline(read) : null} />
      {read ? (
        <ReadBlock read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say where you get NHS care and where you are on the wait{eng ? ", then what it's for" : ""}. The read appears:
            your 18-week date, which right fits, and the letter to send.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_WAITING)} />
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

function Clock({ read, today }: { read: WaitingRead; today: string }) {
  const clock = clockOf(read, today);
  if (!clock.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>The clock</p>
      <ol className="mt-3 divide-y divide-[var(--border)]">
        {clock.map((c) => (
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

function Tiles({ read }: { read: WaitingRead }) {
  const tiles = tilesOf(read);
  if (!tiles.length) return null;
  return (
    <div className={`mt-5 grid grid-cols-1 ${tiles.length === 3 ? "sm:grid-cols-3" : tiles.length === 2 ? "sm:grid-cols-2" : ""} gap-3`}>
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

function ReadBlock({ read, today }: { read: WaitingRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = waitingRule(read);
  const msgs = messagesOf(read);
  const reminders = remindersOf(read, today);
  const steps = stepsOf(read);
  const checks = checksOf(read);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{waitingHeadline(read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{waitingBody(read)}</p>

      <Tiles read={read} />
      <Clock read={read} today={today} />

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
          <p className={eyebrow} id={`wt-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre
            aria-labelledby={`wt-msg-${m.id}`}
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
        From what you entered, with the NHS Constitution, the NHS Choice Framework and the NHS Standing Rules
        Regulations 2012 (England); waiting figures from NHS England&rsquo;s referral to treatment statistics for October
        2026. Not medical or legal advice. Free help: the hospital&rsquo;s PALS team, or your local Healthwatch.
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
            onClick={async () => setCopied((await copyText(waitingSummary(read, today))) ? "all" : "no")}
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
      href: "/sick",
      label: "Off work while you wait?",
      note: "Statutory Sick Pay, fit notes, and what your employer can and can't do.",
    },
    {
      href: "/pip",
      label: "Daily life harder while you wait?",
      note: "PIP isn't means-tested and doesn't need a diagnosis or an operation date: it's about what you can do on most days.",
    },
    {
      href: "/healthcosts",
      label: "Paying for the prescriptions while you wait?",
      note: "Who pays nothing, when a prepayment certificate pays, and what to do with a penalty letter.",
    },
    {
      href: "/wca",
      label: "On Universal Credit and too ill to work?",
      note: "The health form, and the one answer that decides the money.",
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
        <Link href="/writing/the-queue-you-didnt-pick" className={link}>
          The queue you didn&rsquo;t pick
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function WaitingExample({ today }: { today: string }) {
  const inp = waitingExample(today);
  const read = readWaiting(inp, today);
  const before = readWaiting({ ...inp, stage: "before", referredOn: "" }, today);
  if (!read || !before) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Dev is 58, with a knee that has been getting worse for two years. On {letterDate(inp.referredOn)}{" "}the GP
        referred Dev to orthopaedics at Northgate General, the local hospital, without asking where. That was{" "}
        {read.weeks}{" "}weeks ago. There&rsquo;s no appointment yet, and Dev now needs a stick on the stairs. Another
        NHS hospital 25 miles away has an average wait for the same specialty months shorter.
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{waitingHeadline(read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          The 18 weeks ran out on {letterDate(read.w18)}. Dev writes to the integrated care board, copied to the
          hospital: referred on this date, no treatment, no request to delay, willing to travel 30 miles, please offer
          alternatives. A second letter tells the consultant&rsquo;s secretary the knee is worse, so the consultant can
          look at Dev&rsquo;s priority. Dev keeps the place at Northgate until something better is offered.
        </p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          Now go back to the GP&rsquo;s desk. The same knee, read on the day of the referral: &ldquo;
          {waitingHeadline(before)}&rdquo;. One sentence then (&ldquo;could you send it to the hospital with the
          shorter wait?&rdquo;) would have done what two letters and a complaint are trying to do now.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}situation.
      </p>
    </div>
  );
}
