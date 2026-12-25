"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  BLANK_FLEXIBLE,
  EIGHT,
  REASON_LABEL,
  datesOf,
  flexibleBody,
  flexibleExample,
  flexibleHeadline,
  flexibleRule,
  flexibleSummary,
  isISODate,
  keepList,
  letterDate,
  messagesOf,
  parseFlexibleInputs,
  readFlexible,
  stepsOf,
  todayISO,
  type Change,
  type DateLine,
  type FlexibleInputs,
  type FlexibleRead,
  type Permanence,
  type Prior,
  type Reason,
  type Region,
  type Stage,
  type Status,
  type Why,
  type YesNo,
} from "../data/flexible";

/**
 * Flexible working: ask so it's hard to refuse, and what if they say no?
 * (/flexible)
 *
 * Starts from where the request is (not sent, waiting, refused, agreed),
 * lists the business reasons an employer is likeliest to reach for and the
 * answer to put in first, dates the decision, checks a refusal against the
 * statutory steps, and writes the request, chaser, appeal or confirmation.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/flexible.ts` so it can be checked without a browser.
 */

const STORE_KEY = "flexible:v1";

const inputClass =
  "w-full px-3 py-2 text-base rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors";
const chipBase = "text-sm px-3 py-1.5 rounded-lg border transition-colors cursor-pointer text-left";
const chipOn = "border-[var(--accent)] text-[var(--accent)] font-medium";
const chipOff = "border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]";
const eyebrow = "text-xs font-semibold uppercase tracking-widest text-[var(--muted)]";
const card = "mt-5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6";
const link = "text-[var(--accent)] hover:opacity-70 transition-opacity";
const action = "text-sm font-medium text-[var(--accent)] hover:opacity-70 transition-opacity";

function loadInputs(): FlexibleInputs {
  if (typeof window === "undefined") return BLANK_FLEXIBLE;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseFlexibleInputs(JSON.parse(raw)) : BLANK_FLEXIBLE;
  } catch {
    return BLANK_FLEXIBLE;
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
        `UID:flexible-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/flexible`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Flexible working")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "flexible-working-dates.ics";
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

function MultiChips<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T[];
  options: { id: T; label: string }[];
  onChange: (v: T[]) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {options.map((o) => {
        const on = value.includes(o.id);
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(on ? value.filter((v) => v !== o.id) : [...value, o.id])}
            className={`${chipBase} ${on ? chipOn : chipOff}`}
          >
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
  inputMode,
  hint,
  area,
}: {
  id: string;
  label: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  inputMode?: "numeric";
  hint?: string;
  area?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-[var(--foreground)] mb-2">
        {label}
      </label>
      {area ? (
        <textarea id={id} rows={3} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={inputClass} />
      ) : (
        <input id={id} type="text" inputMode={inputMode} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={inputClass} />
      )}
      {hint ? <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">{hint}</p> : null}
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

const REGION_OPTIONS: { id: Exclude<Region, "">; label: string }[] = [
  { id: "gb", label: "England, Wales or Scotland" },
  { id: "ni", label: "Northern Ireland" },
];

const STATUS_OPTIONS: { id: Exclude<Status, "">; label: string }[] = [
  { id: "employee", label: "An employee (on the payroll, with an employment contract)" },
  { id: "agency", label: "An agency worker" },
  { id: "worker", label: "A worker: casual, bank or zero-hours on a worker contract" },
];

const STAGE_OPTIONS: { id: Exclude<Stage, "">; label: string }[] = [
  { id: "planning", label: "I haven't asked yet" },
  { id: "waiting", label: "I've asked and I'm waiting" },
  { id: "refused", label: "They said no" },
  { id: "agreed", label: "They said yes" },
];

const CHANGE_OPTIONS: { id: Change; label: string }[] = [
  { id: "times", label: "Different start and finish times" },
  { id: "hours", label: "Fewer hours" },
  { id: "days", label: "Fewer days a week" },
  { id: "compressed", label: "Same hours in fewer days" },
  { id: "home", label: "Working from home, some or all of the week" },
  { id: "term", label: "Term-time only" },
  { id: "share", label: "A job share" },
  { id: "other", label: "Something else" },
];

const WHY_OPTIONS: { id: Exclude<Why, "">; label: string }[] = [
  { id: "childcare", label: "Childcare" },
  { id: "caring", label: "Caring for an adult" },
  { id: "health", label: "My health or a disability" },
  { id: "study", label: "Study" },
  { id: "other", label: "Something else" },
  { id: "private", label: "I'd rather not say" },
];

const PRIOR_OPTIONS: { id: Exclude<Prior, "">; label: string }[] = [
  { id: "0", label: "None" },
  { id: "1", label: "One" },
  { id: "2", label: "Two" },
];

const PERM_OPTIONS: { id: Exclude<Permanence, "">; label: string }[] = [
  { id: "trial", label: "A trial first, then permanent if it works" },
  { id: "temporary", label: "For a fixed time, then back to my old pattern" },
  { id: "permanent", label: "Permanent from the start" },
];

const YESNO_OPTIONS: { id: Exclude<YesNo, "">; label: string }[] = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

const REASON_OPTIONS: { id: Reason; label: string }[] = [
  ...EIGHT.map((r) => ({ id: r, label: REASON_LABEL[r] })),
  { id: "none", label: REASON_LABEL.none },
  { id: "other", label: "Something else (not one of these)" },
];

export default function FlexibleClient() {
  const [inp, setInp] = useState<FlexibleInputs>(BLANK_FLEXIBLE);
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

  const set = <K extends keyof FlexibleInputs>(k: K, v: FlexibleInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const read = useMemo(() => readFlexible(inp, today), [inp, today]);
  const st = inp.stage;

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
        {showExample ? <FlexibleExample today={today} /> : null}
      </div>

      {/* ---- You ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>You</p>
        <Ask>Where do you work?</Ask>
        <Chips<Region> label="Where you work" value={inp.region} onPick={(v) => set("region", v)} options={REGION_OPTIONS} />
        {inp.region ? (
          <>
            <Ask>Are you</Ask>
            <Chips<Status> label="Employment status" value={inp.status} onPick={(v) => set("status", v)} options={STATUS_OPTIONS} cols={1} />
          </>
        ) : null}
        {inp.region === "ni" && inp.status === "employee" ? (
          <>
            <Ask>Have you worked there for 26 weeks or more?</Ask>
            <Chips<YesNo> label="26 weeks' service" value={inp.service} onPick={(v) => set("service", v)} options={YESNO_OPTIONS} />
          </>
        ) : null}
        {inp.region && inp.status ? (
          <>
            <Ask>Where are you with it?</Ask>
            <Chips<Stage> label="Stage" value={inp.stage} onPick={(v) => set("stage", v)} options={STAGE_OPTIONS} />
          </>
        ) : null}
      </div>

      {/* ---- The change ---- */}
      {st ? (
        <div className={card}>
          <p className={eyebrow}>The change</p>
          <Ask>What {st === "planning" ? "are you asking" : "did you ask"} for? Tick all that fit.</Ask>
          <MultiChips<Change> label="The change" value={inp.changes} onChange={(v) => set("changes", v)} options={CHANGE_OPTIONS} />
          <div className="mt-4">
            <TextField
              id="fx-pattern"
              label={<>The pattern, in your words {optional}</>}
              value={inp.pattern}
              onChange={(v) => set("pattern", v)}
              placeholder="8am to 4pm, Monday to Friday, instead of 9am to 5pm"
              hint="Days, hours, where. Exact is better than vague: a vague request is easier to refuse."
            />
          </div>
          <Ask>Why? {optional}</Ask>
          <Chips<Why> label="Why" value={inp.why} onPick={(v) => set("why", v)} options={WHY_OPTIONS} />
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
            You don&rsquo;t have to tell your employer. It changes what else protects you: a disability, or a childcare
            refusal, opens routes with no cap.
          </p>
        </div>
      ) : null}

      {/* ---- Planning ---- */}
      {st === "planning" ? (
        <div className={card}>
          <p className={eyebrow}>Before you send it</p>
          <Ask>Statutory flexible working requests you&rsquo;ve made in the last 12 months</Ask>
          <Chips<Prior> label="Earlier requests" value={inp.prior} onPick={(v) => set("prior", v)} options={PRIOR_OPTIONS} />
          {inp.prior === "1" || inp.prior === "2" ? (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <DateField id="fx-prior" label={inp.prior === "2" ? "Date of the first of them" : "Date of it"} value={inp.priorDate} onChange={(v) => set("priorDate", v)} />
            </div>
          ) : null}
          {inp.prior === "1" || inp.prior === "2" ? (
            <>
              <Ask>Is one still waiting for a decision?</Ask>
              <Chips<YesNo> label="One still pending" value={inp.pending} onPick={(v) => set("pending", v)} options={YESNO_OPTIONS} />
            </>
          ) : null}
          <Ask>If they say yes, for how long?</Ask>
          <Chips<Permanence> label="Permanent or trial" value={inp.permanence} onPick={(v) => set("permanence", v)} options={PERM_OPTIONS} cols={1} />
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {inp.permanence === "trial" ? (
              <TextField id="fx-trial" label="Trial length, in weeks" value={inp.trialWeeks} onChange={(v) => set("trialWeeks", v)} placeholder="12" inputMode="numeric" />
            ) : null}
            {inp.permanence === "temporary" ? <DateField id="fx-end" label="Until" value={inp.endDate} onChange={(v) => set("endDate", v)} /> : null}
            <DateField id="fx-start" label={<>Start date you&rsquo;d like {optional}</>} value={inp.startDate} onChange={(v) => set("startDate", v)} hint="Leave room: the decision can take two months." />
          </div>
          <div className="mt-4">
            <TextField
              id="fx-cover"
              area
              label={<>How the work would get done {optional}</>}
              value={inp.cover}
              onChange={(v) => set("cover", v)}
              placeholder="I'd take the 8am calls, which nobody covers now. Sam does the 4–5pm queue on the rota already."
              hint="One honest line on cover, how people reach you, and how you'll show the work holds up. It goes into the letter."
            />
          </div>
        </div>
      ) : null}

      {/* ---- Waiting / refused / agreed ---- */}
      {st === "waiting" || st === "refused" || st === "agreed" ? (
        <div className={card}>
          <p className={eyebrow}>{st === "waiting" ? "The request" : st === "refused" ? "The refusal" : "The agreement"}</p>
          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {st !== "agreed" ? (
              <DateField
                id="fx-sent"
                label={st === "waiting" ? "The day it reached them" : <>The day you asked {optional}</>}
                value={inp.sentDate}
                onChange={(v) => set("sentDate", v)}
                hint="An email arrives the day you send it."
              />
            ) : null}
            {st === "refused" ? <DateField id="fx-dec" label="The day they said no" value={inp.decisionDate} onChange={(v) => set("decisionDate", v)} /> : null}
            {st === "agreed" ? <DateField id="fx-astart" label="The day it starts" value={inp.startDate} onChange={(v) => set("startDate", v)} /> : null}
          </div>
          {st === "refused" ? (
            <>
              <Ask>Did they meet you, or talk it through with you, before saying no?</Ask>
              <Chips<YesNo> label="Consulted" value={inp.consulted} onPick={(v) => set("consulted", v)} options={YESNO_OPTIONS} />
              <Ask>The reasons they gave. Tick all that fit.</Ask>
              <MultiChips<Reason> label="Reasons given" value={inp.reasons} onChange={(v) => set("reasons", v)} options={REASON_OPTIONS} />
              <Ask>Is any of it based on something that isn&rsquo;t true?</Ask>
              <Chips<YesNo> label="Facts wrong" value={inp.factsWrong} onPick={(v) => set("factsWrong", v)} options={YESNO_OPTIONS} />
              <Ask>Did they offer an appeal?</Ask>
              <Chips<YesNo> label="Appeal offered" value={inp.appealOffered} onPick={(v) => set("appealOffered", v)} options={YESNO_OPTIONS} />
              <Ask>Have you been treated worse since you asked?</Ask>
              <Chips<YesNo> label="Treated worse" value={inp.detriment} onPick={(v) => set("detriment", v)} options={YESNO_OPTIONS} />
            </>
          ) : null}
          {st === "agreed" ? (
            <>
              <Ask>What did they agree to?</Ask>
              <Chips<Permanence> label="Permanent or trial" value={inp.permanence} onPick={(v) => set("permanence", v)} options={PERM_OPTIONS} cols={1} />
              {inp.permanence === "trial" ? (
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TextField id="fx-atrial" label="Trial length, in weeks" value={inp.trialWeeks} onChange={(v) => set("trialWeeks", v)} placeholder="12" inputMode="numeric" />
                </div>
              ) : null}
              {inp.permanence === "temporary" ? (
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <DateField id="fx-aend" label="Until" value={inp.endDate} onChange={(v) => set("endDate", v)} />
                </div>
              ) : null}
            </>
          ) : null}
        </div>
      ) : null}

      {st ? (
        <div className={card}>
          <p className={eyebrow}>For the letters {optional}</p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField id="fx-name" label="Your name" value={inp.yourName} onChange={(v) => set("yourName", v)} placeholder="Alex Morgan" />
            <TextField id="fx-mgr" label="Your manager's first name" value={inp.manager} onChange={(v) => set("manager", v)} placeholder="Dana" />
            <TextField id="fx-emp" label="Employer" value={inp.employer} onChange={(v) => set("employer", v)} placeholder="Northfield Homes" />
            <TextField id="fx-job" label="Job title" value={inp.jobTitle} onChange={(v) => set("jobTitle", v)} placeholder="Customer service adviser" />
          </div>
        </div>
      ) : null}

      <AnnounceAnswer message={read ? flexibleHeadline(inp, read) : null} />
      {read ? (
        <ReadBlock inp={inp} read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            {st === "planning"
              ? "Tick what you're asking for, and the read appears."
              : st === "waiting"
                ? "Put in the day the request reached them, and the read appears."
                : st === "refused"
                  ? "Put in the day they said no, and the read appears."
                  : "Say where you work, whether you're an employee, and where you are with it. The read appears: the reasons they're likeliest to give and what to say first, the dates, and the letter."}
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_FLEXIBLE)} />
    </div>
  );
}

function Notes({ read }: { read: FlexibleRead }) {
  if (!read.notes.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>What the rules say here</p>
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

function Premortem({ read, stage }: { read: FlexibleRead; stage: Stage }) {
  const likely = read.premortem.filter((p) => p.likely);
  const rest = read.premortem.filter((p) => !p.likely);
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>{stage === "planning" ? "Their no, written first" : "The eight reasons, and the answers"}</p>
      <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
        {stage === "planning"
          ? "Imagine the refusal email has already arrived. It will cite one of these. Put a line of answer to the likely ones in your request, before they're given."
          : "The only reasons the law allows. Answer the one they gave, in the appeal or a second request."}
      </p>
      <ul className="mt-3 divide-y divide-[var(--border)]">
        {(likely.length ? likely : read.premortem).map((p) => (
          <li key={p.reason} className="py-2.5 text-sm">
            <span className="font-medium text-[var(--foreground)]">
              {p.label}
              {p.likely ? <span className="ml-2 text-xs font-normal text-[var(--accent)]">likely</span> : null}
            </span>
            <span className="block text-[var(--muted)] leading-relaxed">{p.answer}</span>
          </li>
        ))}
      </ul>
      {likely.length && rest.length ? (
        <details className="mt-2">
          <summary className={`${action} cursor-pointer`}>The other {rest.length}</summary>
          <ul className="mt-2 divide-y divide-[var(--border)]">
            {rest.map((p) => (
              <li key={p.reason} className="py-2.5 text-sm">
                <span className="font-medium text-[var(--foreground)]">{p.label}</span>
                <span className="block text-[var(--muted)] leading-relaxed">{p.answer}</span>
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </div>
  );
}

function ReadBlock({ inp, read, today }: { inp: FlexibleInputs; read: FlexibleRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = flexibleRule();
  const msgs = messagesOf(inp, read, today);
  const dates = datesOf(inp, read, today);
  const steps = stepsOf(inp, read);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{flexibleHeadline(inp, read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{flexibleBody(inp, read, today)}</p>

      {inp.stage === "planning" || inp.stage === "refused" ? <Premortem read={read} stage={inp.stage} /> : null}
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
          <button type="button" onClick={() => downloadIcs(dates)} className={`mt-2 ${action}`}>
            Add {dates.length === 1 ? "it" : `all ${dates.length}`} to your calendar (.ics)
          </button>
          {inp.stage === "planning" ? (
            <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">Dated as if it arrives today. Send it later and the dates move with it.</p>
          ) : null}
        </div>
      ) : null}

      {msgs.map((m) => (
        <div key={m.id} className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow} id={`fx-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre aria-labelledby={`fx-msg-${m.id}`} className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]">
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
        Not legal advice. Great Britain: Employment Rights Act 1996 Part 8A as changed from 6 April 2024 (day-one right,
        two requests in 12 months, two months to decide, consultation before refusal) and the Acas Code of Practice
        2024. Tribunal awards for the procedure are up to eight weeks&rsquo; pay, a week capped at £751 from April 2026.
        Most tribunal claims have six months from 1 October 2026; the date here is the three-month line, safe either
        way. Northern Ireland figures are from memory: check with the Labour Relations Agency. Your contract or a
        workplace policy may give you more.
      </p>

      <div className="mt-5 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>Your line, to keep</p>
        <p className="mt-2 text-base leading-relaxed text-[var(--foreground)]">{rule}</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <button type="button" onClick={async () => setCopied((await copyText(rule)) ? "line" : "no")} className={action}>
            {copied === "line" ? "Copied your line" : "Copy your line"}
          </button>
          <button type="button" onClick={async () => setCopied((await copyText(flexibleSummary(inp, read, today))) ? "all" : "no")} className={action}>
            {copied === "all" ? "Copied the whole plan" : "Copy the whole plan as text"}
          </button>
        </div>
        {copied === "no" ? <p className="mt-2 text-xs text-[var(--muted)]">Couldn&rsquo;t copy. Select the words above instead.</p> : null}
      </div>
      <Handoffs />
    </div>
  );
}

function Handoffs() {
  const list = [
    { href: "/childcare", label: "Childcare codes", note: "Changing hours can change what you get. The free hours and Tax-Free Childcare, and the dates to reconfirm." },
    { href: "/carers", label: "Carer's Allowance", note: "Fewer hours can bring you under the earnings limit. Can you get it, and can you earn this?" },
    { href: "/dismissed", label: "Treated badly or let go after asking?", note: "Do you have a claim, and by when." },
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
        <Link href="/writing/write-their-no-first" className={link}>
          Write their no first
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function FlexibleExample({ today }: { today: string }) {
  const ex = flexibleExample(today);
  const read = readFlexible(ex, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Alex is a customer service adviser at a housing association in England. Their son&rsquo;s after-school club
        closes at 5:30, so Alex emailed to ask for 8 to 4 instead of 9 to 5. Twelve days later the team leader replied in
        two lines: no, &ldquo;we need full cover until 5pm.&rdquo; Nobody sat down with Alex.
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{flexibleHeadline(ex, read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          Refusing without consulting first has been a breach since April 2024. The reason itself, customer demand, is
          one of the eight, so the appeal answers it: the phones open at 8 and nobody takes those calls now, and the 4 to 5
          queue is already on the rota. It offers a 12-week trial so the worry gets tested, not argued. Alex appeals
          within 14 days, and if it goes nowhere, contacts Acas by {letterDate(read.acasBy)}.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}request.
      </p>
    </div>
  );
}
