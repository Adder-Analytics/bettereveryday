"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  BLANK_HOMELESS,
  NEED_LABEL,
  PROBLEM_LABEL,
  checksOf,
  dutyWord,
  homelessBody,
  homelessExample,
  homelessHeadline,
  homelessRule,
  homelessSummary,
  isISODate,
  letterDate,
  messagesOf,
  parseHomelessInputs,
  readHomeless,
  remindersOf,
  stepsOf,
  tilesOf,
  todayISO,
  type Cause,
  type DateLine,
  type DecisionKind,
  type Duty,
  type HomelessInputs,
  type HomelessRead,
  type Need,
  type OfferKind,
  type Problem,
  type Region,
  type Stage,
  type Status,
  type Turned,
  type YN,
} from "../data/homeless";

/**
 * Losing your home: what does the council have to do? (/homeless)
 *
 * Reads where you are with the council (about to lose your home, homeless now,
 * turned away, applied and waiting, offered somewhere, a decision letter),
 * lists what it owes you at that point under Part 7 of the Housing Act 1996,
 * dates the deadlines and writes the application, the review request or the
 * reply to an offer.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/homeless.ts` so it can be checked without a browser.
 */

const STORE_KEY = "homeless:v1";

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

function loadInputs(): HomelessInputs {
  if (typeof window === "undefined") return BLANK_HOMELESS;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseHomelessInputs(JSON.parse(raw)) : BLANK_HOMELESS;
  } catch {
    return BLANK_HOMELESS;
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
        `UID:homeless-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/homeless`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Losing your home")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "housing-dates.ics";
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

const NEED_OPTIONS: { id: Need; label: string }[] = (Object.keys(NEED_LABEL) as Need[]).map((id) => ({
  id,
  label: NEED_LABEL[id][0].toUpperCase() + NEED_LABEL[id].slice(1),
}));

const PROBLEM_OPTIONS: { id: Problem; label: string }[] = (Object.keys(PROBLEM_LABEL) as Problem[]).map((id) => ({
  id,
  label: PROBLEM_LABEL[id],
}));

export default function HomelessClient() {
  const [inp, setInp] = useState<HomelessInputs>(BLANK_HOMELESS);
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

  const set = <K extends keyof HomelessInputs>(k: K, v: HomelessInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const toggle = <K extends "needs" | "problems">(k: K, v: HomelessInputs[K][number]) =>
    setInp((prev) => {
      const list = prev[k] as string[];
      return { ...prev, [k]: list.includes(v) ? list.filter((x) => x !== v) : [...list, v] };
    });
  const read = useMemo(() => readHomeless(inp, today), [inp, today]);
  const eng = inp.region === "eng";
  const early = inp.stage === "soon" || inp.stage === "now" || inp.stage === "turned" || inp.stage === "waiting";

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
        {showExample ? <HomelessExample today={today} /> : null}
      </div>

      {/* ---- Where you are ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>Where you are</p>
        <Question>Where are you asking for help?</Question>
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
            { id: "soon", label: "I'm going to lose my home: a notice, an eviction date, or I've been told to go" },
            { id: "now", label: "I have nowhere to stay, or it isn't safe to stay where I am" },
            { id: "turned", label: "I asked the council for help and was sent away" },
            { id: "waiting", label: "I've applied and I'm waiting" },
            { id: "offer", label: "The council has offered me somewhere" },
            { id: "decision", label: "I've had a decision letter I disagree with" },
          ]}
        />
      </div>

      {eng && early ? (
        <div className={card}>
          <p className={eyebrow}>What&rsquo;s happening</p>
          <Question>Why are you losing your home?</Question>
          <Chips<Cause>
            label="Why"
            value={inp.cause}
            onPick={(v) => set("cause", v)}
            cols={1}
            options={[
              { id: "notice", label: "My private landlord has given me notice" },
              { id: "family", label: "Family or friends I live with have asked me to leave" },
              { id: "relationship", label: "My relationship has ended and I can't stay" },
              { id: "abuse", label: "It isn't safe to stay because of abuse" },
              { id: "mortgage", label: "My home is being repossessed" },
              { id: "social", label: "My council or housing association is evicting me" },
              { id: "leaving", label: "I'm leaving hospital, prison, care or the forces" },
              { id: "other", label: "Something else" },
            ]}
          />
          {inp.stage !== "now" ? (
            <TextField
              id="hl-leave"
              label={<>The date you have to leave {optional}</>}
              value={inp.leaveOn}
              onChange={(v) => set("leaveOn", v)}
              placeholder=""
              kind="date"
              hint={
                inp.cause === "notice"
                  ? "The date in the notice. It's when the landlord can ask a court, not an eviction, but it starts the council's 56 days."
                  : "An eviction date, or the date you were told to be out by. It starts the council's 56 days."
              }
            />
          ) : null}
          {inp.stage === "turned" ? (
            <>
              <Question>What were you told?</Question>
              <Chips<Turned>
                label="What you were told"
                value={inp.turned}
                onPick={(v) => set("turned", v)}
                cols={1}
                options={[
                  { id: "comeback", label: "Come back when there's a court date or bailiffs" },
                  { id: "notpriority", label: "You're not a priority" },
                  { id: "intentional", label: "You made yourself homeless" },
                  { id: "list", label: "Find a private rental: here's a list of agents" },
                  { id: "noappt", label: "You need an appointment or a form first" },
                ]}
              />
            </>
          ) : null}
          {inp.stage === "turned" || inp.stage === "waiting" ? (
            <TextField
              id="hl-applied"
              label={<>When you {inp.stage === "turned" ? "asked for help" : "applied"} {optional}</>}
              value={inp.applied}
              onChange={(v) => set("applied", v)}
              placeholder=""
              kind="date"
            />
          ) : null}
          {inp.stage === "waiting" ? (
            <>
              <Question>Has the council given you a written plan?</Question>
              <Chips<YN>
                label="Written plan"
                value={inp.plan}
                onPick={(v) => set("plan", v)}
                options={[
                  { id: "yes", label: "Yes, a personal housing plan" },
                  { id: "no", label: "No, or not that I know of" },
                ]}
              />
            </>
          ) : null}
        </div>
      ) : null}

      {eng && (inp.stage === "waiting" || inp.stage === "decision" || inp.stage === "offer") ? (
        <div className={card}>
          <p className={eyebrow}>Where you&rsquo;re staying</p>
          <Question>Are you in accommodation the council arranged?</Question>
          <Chips<YN>
            label="Council accommodation"
            value={inp.interim}
            onPick={(v) => set("interim", v)}
            options={[
              { id: "yes", label: "Yes" },
              { id: "no", label: "No" },
            ]}
          />
        </div>
      ) : null}

      {eng && inp.stage === "decision" ? (
        <div className={card}>
          <p className={eyebrow}>The decision</p>
          <Question>What does the letter say?</Question>
          <Chips<DecisionKind>
            label="Decision"
            value={inp.decision}
            onPick={(v) => set("decision", v)}
            cols={1}
            options={[
              { id: "nothomeless", label: "I'm not homeless, or not threatened with homelessness" },
              { id: "notpriority", label: "I'm not in priority need" },
              { id: "intentional", label: "I made myself homeless intentionally" },
              { id: "ineligible", label: "I'm not eligible (immigration status)" },
              { id: "localconnection", label: "I should go to another council (local connection)" },
              { id: "ended", label: "Its duty to me has ended" },
              { id: "suitability", label: "The place it offered is suitable" },
            ]}
          />
          <TextField
            id="hl-decision"
            label={<>The date you got the letter {optional}</>}
            value={inp.decisionOn}
            onChange={(v) => set("decisionOn", v)}
            placeholder=""
            kind="date"
            hint="The 21 days for a review count from the day you were told, so this gives the deadline."
          />
        </div>
      ) : null}

      {eng && inp.stage === "offer" ? (
        <div className={card}>
          <p className={eyebrow}>The offer</p>
          <Question>What kind of offer is it?</Question>
          <Chips<OfferKind>
            label="Offer"
            value={inp.offerKind}
            onPick={(v) => set("offerKind", v)}
            cols={1}
            options={[
              { id: "temporary", label: "Temporary: a room, hostel, B&B or flat while things are decided" },
              { id: "final", label: "A final offer: the letter says the duty ends if I refuse" },
            ]}
          />
          <TextField
            id="hl-offer"
            label={<>The date of the offer {optional}</>}
            value={inp.offerOn}
            onChange={(v) => set("offerOn", v)}
            placeholder=""
            kind="date"
          />
          <Question>What&rsquo;s wrong with it? {optional}</Question>
          <MultiChips<Problem> label="Problems" values={inp.problems} options={PROBLEM_OPTIONS} onToggle={(v) => toggle("problems", v)} />
        </div>
      ) : null}

      {eng && inp.stage ? (
        <div className={card}>
          <p className={eyebrow}>Your household</p>
          <Question>Do any of these apply? Tick all that do.</Question>
          <MultiChips<Need> label="Household" values={inp.needs} options={NEED_OPTIONS} onToggle={(v) => toggle("needs", v)} />
          <p className={hintCls}>
            These decide whether you&rsquo;re in &ldquo;priority need&rdquo;: whether the council has to give you
            somewhere to stay, not just help you look.
          </p>
          <Question>Your immigration status</Question>
          <Chips<Status>
            label="Immigration status"
            value={inp.status}
            onPick={(v) => set("status", v)}
            cols={1}
            options={[
              { id: "settled", label: "British or Irish, or settled status or indefinite leave" },
              { id: "other", label: "Something else, or I'm not sure" },
            ]}
          />
          <TextField
            id="hl-council"
            label={<>The council&rsquo;s name {optional}</>}
            value={inp.council}
            onChange={(v) => set("council", v)}
            placeholder="For the letter"
          />
        </div>
      ) : null}

      <AnnounceAnswer message={read ? homelessHeadline(read) : null} />
      {read ? (
        <ReadBlock read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say where you are and where things have got to, then what&rsquo;s happening. The read appears: what the
            council owes you now, the dates that matter, and the letter to send.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_HOMELESS)} />
    </div>
  );
}

const BADGE: Record<Duty["status"], string> = {
  owed: "border-[var(--accent)] text-[var(--accent)]",
  likely: "border-[var(--accent)] text-[var(--accent)] opacity-80",
  ask: "border-[var(--border)] text-[var(--foreground)]",
  later: "border-[var(--border)] text-[var(--muted)]",
  not: "border-[var(--border)] text-[var(--muted)]",
};

/** What the council owes, in the order the duties arise. */
function DutyList({ read }: { read: HomelessRead }) {
  if (!read.duties.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>What the council owes you</p>
      <ol className="mt-3 divide-y divide-[var(--border)]">
        {read.duties.map((d) => (
          <li key={d.id} className="py-3">
            <div className="flex items-start justify-between gap-3">
              <span className={`text-sm font-medium ${d.status === "later" || d.status === "not" ? "text-[var(--muted)]" : "text-[var(--foreground)]"}`}>
                {d.label}
              </span>
              <span
                className={`shrink-0 rounded-full border px-2 py-0.5 text-[0.7rem] uppercase tracking-wider ${BADGE[d.status]}`}
              >
                {dutyWord(d.status)}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[var(--foreground)] leading-relaxed">{d.what}</p>
            <p className="mt-1 text-xs text-[var(--muted)]">{d.law}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Tiles({ read, today }: { read: HomelessRead; today: string }) {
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

function ReadBlock({ read, today }: { read: HomelessRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = homelessRule(read);
  const msgs = messagesOf(read);
  const reminders = remindersOf(read, today);
  const steps = stepsOf(read);
  const checks = checksOf(read);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{homelessHeadline(read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{homelessBody(read)}</p>

      <Tiles read={read} today={today} />
      <DutyList read={read} />

      {steps.length ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>What to do</p>
          <ol className="mt-3 space-y-3">
            {steps.map((s, i) => (
              <li key={s.title} className="text-sm leading-relaxed">
                <span className="font-medium text-[var(--foreground)]">
                  {i + 1}. {s.title}
                </span>
                <span className="block text-[var(--muted)]">{s.body}</span>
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
          <p className={eyebrow} id={`hl-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre
            aria-labelledby={`hl-msg-${m.id}`}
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
        From what you entered, with the rules for England in 2026 (Housing Act 1996 Part 7, as amended). Not legal
        advice. Free help: Shelter&rsquo;s helpline on 0808 800 4444, Citizens Advice, or a housing solicitor (legal aid
        often covers homelessness). If you&rsquo;re in danger, call 999.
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
            onClick={async () => setCopied((await copyText(homelessSummary(read, today))) ? "all" : "no")}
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
      href: "/notice",
      label: "A notice from a private landlord?",
      note: "Whether it's valid, the earliest the landlord can go to court, and what happens before bailiffs.",
    },
    {
      href: "/mortgage",
      label: "Behind on the mortgage?",
      note: "What the lender has to consider before court, and the offer to make.",
    },
    {
      href: "/rent",
      label: "Is the rent going up?",
      note: "Whether the increase is valid, and how to challenge it.",
    },
    {
      href: "/uc",
      label: "Claiming Universal Credit?",
      note: "What the housing element covers, and what to check on the statement.",
    },
    {
      href: "/budget",
      label: "Rent arrears and other debts?",
      note: "The debts that can cost you your home go first, and the statement to send.",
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
        <Link href="/writing/the-desk-is-not-the-decision" className={link}>
          The desk is not the decision
        </Link>
        {" "}and{" "}
        <Link href="/writing/the-date-on-the-notice" className={link}>
          The date on the notice
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function HomelessExample({ today }: { today: string }) {
  const inp = homelessExample(today);
  const read = readHomeless(inp, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Dee rents a flat in England with two children, aged 6 and 9. The landlord is selling and has served a section 8
        notice; the date in it is {letterDate(inp.leaveOn)}, about six weeks away. Rents nearby are £300 a month more
        than Dee pays now. Two days ago Dee went to the council and was told, kindly, to come back when there&rsquo;s a
        court date. &ldquo;So I just wait for the bailiffs?&rdquo;
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{homelessHeadline(read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          The date in the notice is within 56 days, so Dee is threatened with homelessness now, and since May 2026 a
          valid section 8 notice counts on its own. The council already owes the prevention duty: an assessment, a
          written plan, and reasonable steps to help Dee stay or find somewhere else, perhaps with a deposit or rent in
          advance. The conversation at the desk wasn&rsquo;t a decision. With two children, Dee is in priority need, so
          if the family does lose the flat, the council has to give them somewhere to stay straight away.
        </p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          So Dee emails the application today, attaches the notice, keeps paying the rent, and asks for a reference
          number. If the council still says no, it has to say so in writing, and that letter starts a 21-day clock for a
          review.
        </p>
      </div>
      <DutyList read={read} />
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}situation.
      </p>
    </div>
  );
}
