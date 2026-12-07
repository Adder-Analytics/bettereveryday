"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  BLANK_EHCP,
  ISSUE_LABEL,
  NEED_LABEL,
  SAID_LABEL,
  checksOf,
  clockWord,
  ehcpBody,
  ehcpExample,
  ehcpHeadline,
  ehcpRule,
  ehcpSummary,
  isISODate,
  letterDate,
  messagesOf,
  parseEhcpInputs,
  readEhcp,
  remindersOf,
  stepsOf,
  tilesOf,
  todayISO,
  type Age,
  type ClockStep,
  type DateLine,
  type EhcpInputs,
  type EhcpRead,
  type Issue,
  type MoveWhen,
  type Need,
  type Region,
  type Said,
  type Stage,
  type Transfer,
  type YN,
} from "../data/ehcp";

/**
 * Support at school: getting an EHC plan, and when the council says no (/ehcp)
 *
 * Reads where a family is with an education, health and care plan in England
 * (no plan yet, waiting, refused, a draft, a final plan, support not delivered,
 * an annual review, a school move, the plan being ended), sets the council's
 * statutory deadlines against today, answers common gatekeeping claims with
 * the legal test, and writes the letter for that stage.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/ehcp.ts` so it can be checked without a browser.
 */

const STORE_KEY = "ehcp:v1";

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

function loadInputs(): EhcpInputs {
  if (typeof window === "undefined") return BLANK_EHCP;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseEhcpInputs(JSON.parse(raw)) : BLANK_EHCP;
  } catch {
    return BLANK_EHCP;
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
        `UID:ehcp-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/ehcp`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Support at school")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "ehcp-dates.ics";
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
  kind?: "date" | "text";
}) {
  return (
    <div className="mt-5">
      <label htmlFor={id} className="block text-sm text-[var(--foreground)] mb-2">
        {label}
      </label>
      <input
        id={id}
        type={kind === "date" ? "date" : "text"}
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

const SAID_OPTIONS = opts<Said>(SAID_LABEL);
const NEED_OPTIONS = opts<Need>(NEED_LABEL);
const ISSUE_OPTIONS = opts<Issue>(ISSUE_LABEL);

const DATE_HINT = "Gives the deadline.";

export default function EhcpClient() {
  const [inp, setInp] = useState<EhcpInputs>(BLANK_EHCP);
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

  const set = <K extends keyof EhcpInputs>(k: K, v: EhcpInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const toggle = <K extends "said" | "needs" | "issues">(k: K, v: EhcpInputs[K][number]) =>
    setInp((prev) => {
      const list = prev[k] as string[];
      return { ...prev, [k]: list.includes(v) ? list.filter((x) => x !== v) : [...list, v] };
    });
  const read = useMemo(() => readEhcp(inp, today), [inp, today]);
  const eng = inp.region === "eng";
  const s = inp.stage;
  const askedStage = s === "start" || s === "waiting" || s === "refused";
  const needsDecision = s === "refused" || s === "noissue" || s === "final" || s === "cease";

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
        {showExample ? <EhcpExample today={today} /> : null}
      </div>

      {/* ---- Where you are ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>Where you are</p>
        <Question>Where does your child go to school, or live?</Question>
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

        <Question>Where have things got to?</Question>
        <Chips<Stage>
          label="Stage"
          value={inp.stage}
          onPick={(v) => set("stage", v)}
          cols={1}
          options={[
            { id: "start", label: "No plan yet: the school says it's doing what it can" },
            { id: "waiting", label: "I've asked the council for an assessment and I'm waiting" },
            { id: "refused", label: "The council has refused to assess" },
            { id: "noissue", label: "The council assessed, then said no plan" },
            { id: "draft", label: "I have a draft plan" },
            { id: "final", label: "I have a final plan and I disagree with it" },
            { id: "delivery", label: "There's a plan, but the support in it isn't happening" },
            { id: "review", label: "The annual review happened and nothing's come back" },
            { id: "transfer", label: "There's a plan and my child is moving school or to college" },
            { id: "cease", label: "The council wants to end the plan" },
          ]}
        />
      </div>

      {eng && s ? (
        <div className={card}>
          <p className={eyebrow}>Your child</p>
          <Question>How old?</Question>
          <Chips<Age>
            label="Age"
            value={inp.age}
            onPick={(v) => set("age", v)}
            cols={3}
            options={[
              { id: "under5", label: "Under 5" },
              { id: "school", label: "School age" },
              { id: "post16", label: "16 to 25" },
            ]}
          />
          {askedStage || s === "draft" ? (
            <>
              <Question>Where do they struggle? {optional}</Question>
              <MultiChips<Need> label="Needs" values={inp.needs} options={NEED_OPTIONS} onToggle={(v) => toggle("needs", v)} />
            </>
          ) : null}
          <Question>Are they out of school, or on a part-time timetable?</Question>
          <Chips<YN>
            label="Out of school"
            value={inp.outOfSchool}
            onPick={(v) => set("outOfSchool", v)}
            options={[
              { id: "yes", label: "Yes" },
              { id: "no", label: "No" },
            ]}
          />
          <TextField
            id="ehcp-child"
            label={<>Their first name {optional}</>}
            value={inp.child}
            onChange={(v) => set("child", v)}
            placeholder="For the letters"
          />
        </div>
      ) : null}

      {eng && askedStage ? (
        <div className={card}>
          <p className={eyebrow}>What you&rsquo;ve been told</p>
          <Question>Has the school or council said any of these? {optional}</Question>
          <MultiChips<Said> label="What you were told" values={inp.said} options={SAID_OPTIONS} onToggle={(v) => toggle("said", v)} />
          <p className={hintCls}>Each one is answered with what the law actually says.</p>
        </div>
      ) : null}

      {eng && (s === "waiting" || s === "refused" || s === "noissue" || s === "draft") ? (
        <div className={card}>
          <p className={eyebrow}>The dates</p>
          <TextField
            id="ehcp-req"
            label={<>When you asked for the assessment {s === "waiting" ? null : optional}</>}
            value={inp.requestedOn}
            onChange={(v) => set("requestedOn", v)}
            placeholder=""
            kind="date"
            hint="The day the council received it. The 6, 16 and 20 weeks run from here."
          />
          {needsDecision ? (
            <TextField id="ehcp-dec" label="The date on the decision letter" value={inp.decisionOn} onChange={(v) => set("decisionOn", v)} placeholder="" kind="date" hint="The two months to appeal run from it." />
          ) : null}
          {s === "draft" ? (
            <TextField id="ehcp-draft" label="The date of the draft plan" value={inp.draftOn} onChange={(v) => set("draftOn", v)} placeholder="" kind="date" hint={DATE_HINT} />
          ) : null}
        </div>
      ) : null}

      {eng && (s === "final" || s === "cease") ? (
        <div className={card}>
          <p className={eyebrow}>The date</p>
          <TextField
            id="ehcp-dec2"
            label={s === "final" ? "The date on the final plan" : "The date on the letter"}
            value={inp.decisionOn}
            onChange={(v) => set("decisionOn", v)}
            placeholder=""
            kind="date"
            hint="The two months to appeal run from it."
          />
        </div>
      ) : null}

      {eng && (s === "draft" || s === "final") ? (
        <div className={card}>
          <p className={eyebrow}>What&rsquo;s wrong with it</p>
          <Question>Tick any that apply {optional}</Question>
          <MultiChips<Issue> label="Problems" values={inp.issues} options={ISSUE_OPTIONS} onToggle={(v) => toggle("issues", v)} />
        </div>
      ) : null}

      {eng && s === "review" ? (
        <div className={card}>
          <p className={eyebrow}>The review</p>
          <TextField id="ehcp-rev" label="The date of the review meeting" value={inp.reviewOn} onChange={(v) => set("reviewOn", v)} placeholder="" kind="date" hint={DATE_HINT} />
        </div>
      ) : null}

      {eng && s === "transfer" ? (
        <div className={card}>
          <p className={eyebrow}>The move</p>
          <Question>What kind of move?</Question>
          <Chips<Transfer>
            label="Move"
            value={inp.transfer}
            onPick={(v) => set("transfer", v)}
            cols={1}
            options={[
              { id: "school", label: "Into reception, junior, middle or secondary school" },
              { id: "post16", label: "From school to a college or sixth form" },
            ]}
          />
          <Question>When?</Question>
          <Chips<MoveWhen>
            label="When"
            value={inp.moveWhen}
            onPick={(v) => set("moveWhen", v)}
            options={[
              { id: "coming", label: "This coming September" },
              { id: "next", label: "The September after" },
            ]}
          />
        </div>
      ) : null}

      {eng && s ? (
        <div className={card}>
          <p className={eyebrow}>For the letters</p>
          <TextField id="ehcp-school" label={<>{s === "draft" || s === "transfer" ? "The school you want named" : "Their school"} {optional}</>} value={inp.school} onChange={(v) => set("school", v)} placeholder="" />
          <TextField id="ehcp-council" label={<>The council {optional}</>} value={inp.council} onChange={(v) => set("council", v)} placeholder="The council where your child lives" />
        </div>
      ) : null}

      <AnnounceAnswer message={read ? ehcpHeadline(read) : null} />
      {read ? (
        <ReadBlock read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say where you are and where things have got to. The read appears: what the law says at that stage, the
            council&rsquo;s deadlines, and the letter to send.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_EHCP)} />
    </div>
  );
}

const BADGE: Record<ClockStep["status"], string> = {
  done: "border-[var(--border)] text-[var(--muted)]",
  now: "border-[var(--accent)] text-[var(--accent)]",
  due: "border-[var(--accent)] text-[var(--accent)] opacity-80",
  overdue: "border-[var(--accent)] bg-[var(--accent)] text-[var(--background)]",
  later: "border-[var(--border)] text-[var(--muted)]",
  no: "border-[var(--foreground)] text-[var(--foreground)]",
};

/** The statutory clock for this stage. */
function Clock({ read }: { read: EhcpRead }) {
  if (!read.clock.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>The clock</p>
      <ol className="mt-3 divide-y divide-[var(--border)]">
        {read.clock.map((c) => (
          <li key={c.id} className="py-3">
            <div className="flex items-start justify-between gap-3">
              <span className={`text-sm font-medium ${c.status === "later" || c.status === "done" ? "text-[var(--muted)]" : "text-[var(--foreground)]"}`}>
                {c.label}
                {c.on ? <span className="block text-xs font-normal text-[var(--muted)] tabular-nums">{letterDate(c.on)}</span> : null}
              </span>
              <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[0.7rem] uppercase tracking-wider ${BADGE[c.status]}`}>
                {clockWord(c.status)}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[var(--foreground)] leading-relaxed">{c.what}</p>
            <p className="mt-1 text-xs text-[var(--muted)]">{c.law}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Tiles({ read, today }: { read: EhcpRead; today: string }) {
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

function ReadBlock({ read, today }: { read: EhcpRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = ehcpRule(read);
  const msgs = messagesOf(read);
  const reminders = remindersOf(read, today);
  const steps = stepsOf(read);
  const checks = checksOf(read);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{ehcpHeadline(read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{ehcpBody(read)}</p>

      <Tiles read={read} today={today} />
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
          <p className={eyebrow} id={`ehcp-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre
            aria-labelledby={`ehcp-msg-${m.id}`}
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
        From what you entered, with the law in England in 2026 (Children and Families Act 2014 Part 3, the SEND
        Regulations 2014 and the Code of Practice). Not legal advice. Free help: your council area&rsquo;s SENDIASS,
        IPSEA&rsquo;s advice line, or Contact (0808 808 3555).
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
            onClick={async () => setCopied((await copyText(ehcpSummary(read, today))) ? "all" : "no")}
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
      href: "/dla",
      label: "Far more looking after than other children their age?",
      note: "Disability Living Allowance needs no diagnosis either, and opens Carer's Allowance. Draft answers written against a child the same age.",
    },
    {
      href: "/carers",
      label: "Caring for your child and working?",
      note: "Whether you can get Carer's Allowance, and how much you can earn alongside it.",
    },
    {
      href: "/unlocks",
      label: "On Universal Credit?",
      note: "What it opens: the disabled child element, free school meals, help with costs you have to ask for.",
    },
    {
      href: "/childcare",
      label: "Paying for childcare?",
      note: "Funded hours and Tax-Free Childcare, which pays more for a disabled child.",
    },
    {
      href: "/challenge",
      label: "A DWP decision you disagree with?",
      note: "The same idea for benefits: the first no is a draft. Reconsideration, then tribunal.",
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
        <Link href="/writing/two-mays" className={link}>
          Two mays
        </Link>
        {" "}and{" "}
        <Link href="/writing/the-first-no-is-a-draft" className={link}>
          The first no is a draft
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function EhcpExample({ today }: { today: string }) {
  const inp = ehcpExample(today);
  const read = readEhcp(inp, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Sam is 9. At school Sam is quiet and keeps up with reading; at home there are meltdowns most evenings, and since
        October Sam has managed only mornings, on a reduced timetable. The autism assessment waiting list is two years.
        The SENCo said a plan needs a diagnosis, that Sam is &ldquo;making progress&rdquo;, and that the school
        hasn&rsquo;t spent its £6,000 yet. Sam&rsquo;s parent asked the council anyway. The letter dated{" "}
        {letterDate(inp.decisionOn)}{" "}says no: Sam &ldquo;doesn&rsquo;t meet the threshold&rdquo;.
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{ehcpHeadline(read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          None of the three reasons is in the Act. The test is whether Sam <em>may</em>{" "}have special educational needs and{" "}
          <em>may</em>{" "}need a plan, and a child who can only manage mornings plainly may. So Sam&rsquo;s parent emails
          the mediation adviser for a certificate this week, lodges the appeal well before{" "}
          {letterDate(read.appealBy)}, and sends the council a letter setting the law beside its reasons, which often
          brings a U-turn before any hearing.
        </p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          And because Sam is on a part-time timetable, a second letter asks the council to arrange full-time education now
          (section 19), which doesn&rsquo;t wait for the plan.
        </p>
      </div>
      <Clock read={read} />
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}situation.
      </p>
    </div>
  );
}
