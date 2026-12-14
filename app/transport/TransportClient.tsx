"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  BAR_LABEL,
  BLANK_TRANSPORT,
  OFFER_LABEL,
  REASON_LABEL,
  checksOf,
  clockOf,
  clockWord,
  isISODate,
  letterDate,
  messagesOf,
  parseTransportInputs,
  readTransport,
  remindersOf,
  stepsOf,
  tilesOf,
  todayISO,
  transportBody,
  transportExample,
  transportHeadline,
  transportRule,
  transportSummary,
  type Bar,
  type ClockStep,
  type DateLine,
  type Offer,
  type Plan,
  type Rank,
  type Reason,
  type Region,
  type RouteStatus,
  type SectionI,
  type Stage,
  type TransportInputs,
  type TransportRead,
  type Walk,
  type YN,
  type YNU,
} from "../data/transport";

/**
 * School transport: will the council pay, and what do you write? (/transport)
 *
 * Checks the four legal routes to free home to school transport in England
 * (needs, distance, an unsafe route, low income), says whether section I of an
 * EHC plan has already decided it, dates the two-stage appeal in working days,
 * and writes the letter for the stage a family is at.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/transport.ts` so it can be checked without a browser.
 */

const STORE_KEY = "transport:v1";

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

function loadInputs(): TransportInputs {
  if (typeof window === "undefined") return BLANK_TRANSPORT;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseTransportInputs(JSON.parse(raw)) : BLANK_TRANSPORT;
  } catch {
    return BLANK_TRANSPORT;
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
        `UID:transport-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/transport`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P2D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "School transport")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "school-transport-dates.ics";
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

const opts = <T extends string>(labels: Record<T, string>): { id: T; label: string }[] =>
  (Object.keys(labels) as T[]).map((id) => ({ id, label: labels[id] }));

const REASON_OPTIONS = opts<Reason>(REASON_LABEL);
const OFFER_OPTIONS = opts<Offer>(OFFER_LABEL);
const BAR_OPTIONS = opts<Bar>(BAR_LABEL);

const YNU_OPTIONS: { id: YNU; label: string }[] = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
  { id: "unsure", label: "Not sure" },
];
const YN_OPTIONS: { id: YN; label: string }[] = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

export default function TransportClient() {
  const [inp, setInp] = useState<TransportInputs>(BLANK_TRANSPORT);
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

  const set = <K extends keyof TransportInputs>(k: K, v: TransportInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const toggle = <K extends "reasons" | "offers" | "bars">(k: K, v: TransportInputs[K][number]) =>
    setInp((prev) => {
      const list = prev[k] as string[];
      return { ...prev, [k]: list.includes(v) ? list.filter((x) => x !== v) : [...list, v] };
    });
  const read = useMemo(() => readTransport(inp, today), [inp, today]);
  const eng = inp.region === "eng";
  const ageN = parseInt(inp.age, 10);
  const schoolAge = Number.isFinite(ageN) && ageN >= 5 && ageN < 16;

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
        {showExample ? <TransportExample today={today} /> : null}
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>Where you are</p>
        <Question>Where do you live?</Question>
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
        <Question>Where are you with the council?</Question>
        <Chips<Stage>
          label="Stage"
          value={inp.stage}
          onPick={(v) => set("stage", v)}
          cols={1}
          options={[
            { id: "asking", label: "About to apply, or the school isn't settled yet" },
            { id: "refused", label: "They've said no" },
            { id: "review", label: "I asked for a review, and they said no again" },
            { id: "offered", label: "They've said yes, but what they offer doesn't work" },
          ]}
        />
      </div>

      {eng && inp.stage ? (
        <div className={card}>
          <p className={eyebrow}>Your child and the school</p>
          <TextField
            id="tr-age"
            label="Their age on 1 September this school year"
            value={inp.age}
            onChange={(v) => set("age", v.replace(/[^\d]/g, "").slice(0, 2))}
            placeholder="e.g. 10"
            kind="number"
            hint="Reception is usually 4; Year 6 is 10; Year 11 is 15."
          />
          {schoolAge ? (
            <>
              <TextField
                id="tr-miles"
                label={<>The walking route to the school, in miles {optional}</>}
                value={inp.miles}
                onChange={(v) => set("miles", v.replace(/[^\d.]/g, "").slice(0, 5))}
                placeholder="e.g. 2.6"
                kind="number"
                hint="The council's figure if you have it. It's the shortest route a child could walk safely, with an adult: footpaths count, so it can be shorter than the drive."
              />
              <Question>Special educational needs, a disability, or a mobility problem?</Question>
              <Chips<Plan>
                label="Needs"
                value={inp.plan}
                onPick={(v) => set("plan", v)}
                cols={1}
                options={[
                  { id: "ehcp", label: "Yes, with an EHC plan (or one being drafted)" },
                  { id: "sen", label: "Yes, without an EHC plan" },
                  { id: "none", label: "No" },
                ]}
              />
              {inp.plan === "ehcp" ? (
                <>
                  <Question>What does section I of the plan say about the school?</Question>
                  <Chips<SectionI>
                    label="Section I"
                    value={inp.sectionI}
                    onPick={(v) => set("sectionI", v)}
                    cols={1}
                    options={[
                      { id: "only", label: "It names this school, and nothing else" },
                      { id: "condition", label: "It says \"parental preference\" or \"parents to provide transport\", or names a nearer school too" },
                      { id: "notyet", label: "The plan isn't final yet (a draft, or moving school)" },
                      { id: "unsure", label: "I'm not sure" },
                    ]}
                  />
                  {inp.sectionI === "condition" ? (
                    <TextField
                      id="tr-plan"
                      label={<>The date of the final plan {optional}</>}
                      value={inp.planOn}
                      onChange={(v) => set("planOn", v)}
                      placeholder=""
                      kind="date"
                      hint="Two months from here to appeal section I."
                    />
                  ) : null}
                </>
              ) : inp.plan ? (
                <>
                  <Question>Of the schools with a place that could meet their needs, where is this one by distance?</Question>
                  <Chips<Rank>
                    label="Rank"
                    value={inp.rank}
                    onPick={(v) => set("rank", v)}
                    cols={1}
                    options={[
                      { id: "nearest", label: "The nearest (or the nearer ones were full)" },
                      { id: "three", label: "One of the three nearest" },
                      { id: "further", label: "Further than that: we chose it" },
                      { id: "unsure", label: "I'm not sure" },
                    ]}
                  />
                </>
              ) : null}
              {inp.plan && inp.plan !== "none" ? (
                <>
                  <Question>Could they walk the route every day, with an adult if needed?</Question>
                  <Chips<Walk>
                    label="Walk"
                    value={inp.walk}
                    onPick={(v) => set("walk", v)}
                    cols={1}
                    options={[
                      { id: "yes", label: "Yes" },
                      { id: "needs", label: "No, because of their needs (even with an adult)" },
                      { id: "unsure", label: "Some days, or not reliably" },
                    ]}
                  />
                </>
              ) : null}
              <Question>Is any stretch of the walk unsafe, even with an adult? (No pavement on a fast road, no safe crossing, unlit)</Question>
              <Chips<YNU> label="Unsafe" value={inp.unsafe} onPick={(v) => set("unsafe", v)} cols={3} options={YNU_OPTIONS} />
              {ageN >= 8 ? (
                <>
                  <Question>Do they get free school meals (on the means test), or do you get the maximum Working Tax Credit?</Question>
                  <Chips<YN> label="Low income" value={inp.lowIncome} onPick={(v) => set("lowIncome", v)} options={YN_OPTIONS} />
                  {inp.lowIncome === "yes" && ageN >= 11 ? (
                    <>
                      <Question>Did you choose the school because of your religion or belief?</Question>
                      <Chips<YN> label="Faith" value={inp.faith} onPick={(v) => set("faith", v)} options={YN_OPTIONS} />
                    </>
                  ) : null}
                </>
              ) : null}
            </>
          ) : null}
        </div>
      ) : null}

      {eng && schoolAge && (inp.stage === "refused" || inp.stage === "review") ? (
        <div className={card}>
          <p className={eyebrow}>What they said</p>
          <TextField
            id="tr-dec"
            label={inp.stage === "review" ? "The date of the stage one reply" : "The date of the refusal"}
            value={inp.decisionOn}
            onChange={(v) => set("decisionOn", v)}
            placeholder=""
            kind="date"
            hint="20 working days from here for the next step."
          />
          <Question>The reasons they gave {optional}</Question>
          <MultiChips<Reason> label="Reasons" values={inp.reasons} options={REASON_OPTIONS} onToggle={(v) => toggle("reasons", v)} />
          {inp.reasons.includes("accompany") ? (
            <>
              <Question>Why you can&rsquo;t walk them there every day {optional}</Question>
              <MultiChips<Bar> label="Why not" values={inp.bars} options={BAR_OPTIONS} onToggle={(v) => toggle("bars", v)} />
            </>
          ) : null}
        </div>
      ) : null}

      {eng && schoolAge && inp.stage === "offered" ? (
        <div className={card}>
          <p className={eyebrow}>What they offered</p>
          <TextField
            id="tr-dec2"
            label={<>The date of the offer {optional}</>}
            value={inp.decisionOn}
            onChange={(v) => set("decisionOn", v)}
            placeholder=""
            kind="date"
            hint="If they won't change it, 20 working days from here for a review."
          />
          <Question>What&rsquo;s wrong with it?</Question>
          <MultiChips<Offer> label="Offer" values={inp.offers} options={OFFER_OPTIONS} onToggle={(v) => toggle("offers", v)} />
          {inp.offers.includes("long") ? (
            <TextField
              id="tr-journey"
              label="The journey, in minutes each way"
              value={inp.journey}
              onChange={(v) => set("journey", v.replace(/[^\d]/g, "").slice(0, 3))}
              placeholder="e.g. 80"
              kind="number"
            />
          ) : null}
        </div>
      ) : null}

      {eng && schoolAge && inp.plan ? (
        <div className={card}>
          <p className={eyebrow}>For the letters {optional}</p>
          <TextField id="tr-child" label="Their first name" value={inp.child} onChange={(v) => set("child", v)} placeholder="For the letters" />
          <TextField id="tr-school" label="The school" value={inp.school} onChange={(v) => set("school", v)} placeholder="For the letters" />
          <TextField id="tr-council" label="The council" value={inp.council} onChange={(v) => set("council", v)} placeholder="For the letters" />
        </div>
      ) : null}

      <AnnounceAnswer message={read ? transportHeadline(read) : null} />
      {read ? (
        <ReadBlock read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say where you live and where you are with the council{eng ? ", then your child's age and needs" : ""}. The read
            appears: which of the four legal routes fit, whether section I has already decided it, the appeal clock, and
            the letter to send.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_TRANSPORT)} />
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

const ROUTE_WORD: Record<RouteStatus, string> = { yes: "Yes", maybe: "Maybe", no: "No", na: "Doesn't apply" };

/** The four ways in. */
function Routes({ read }: { read: TransportRead }) {
  if (!read.routes.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>The four ways in (one is enough)</p>
      <ol className="mt-3 space-y-2">
        {read.routes.map((g) => {
          const on = g.status === "yes";
          return (
            <li
              key={g.id}
              className={`rounded-lg border px-3 py-2.5 text-sm leading-relaxed ${on ? "border-[var(--accent)]" : "border-[var(--border)]"} ${g.status === "na" ? "opacity-70" : ""}`}
            >
              <span className="flex items-start justify-between gap-3">
                <span className={`font-medium ${on ? "text-[var(--accent)]" : "text-[var(--foreground)]"}`}>{g.label}</span>
                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 text-[0.7rem] uppercase tracking-wider ${on ? "border-[var(--accent)] text-[var(--accent)]" : "border-[var(--border)] text-[var(--muted)]"}`}
                >
                  {ROUTE_WORD[g.status]}
                </span>
              </span>
              <span className="block text-[var(--muted)]">{g.why}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Clock({ read, today }: { read: TransportRead; today: string }) {
  const clock = clockOf(read, today);
  if (!clock.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>The clock, in working days</p>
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

function Tiles({ read }: { read: TransportRead }) {
  const tiles = tilesOf(read);
  if (!tiles.length) return null;
  return (
    <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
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

function ReadBlock({ read, today }: { read: TransportRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = transportRule(read);
  const msgs = messagesOf(read);
  const reminders = remindersOf(read, today);
  const steps = stepsOf(read);
  const checks = checksOf(read);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{transportHeadline(read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{transportBody(read)}</p>

      <Tiles read={read} />
      <Routes read={read} />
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
          <p className={eyebrow} id={`tr-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre
            aria-labelledby={`tr-msg-${m.id}`}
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
        From what you entered, with the Education Act 1996 (s.508B and schedule 35B) and the DfE&rsquo;s guidance on
        travel to school for children of compulsory school age (England, 2023). Councils&rsquo; own policies can be more
        generous, never less. Not legal advice. Free help: IPSEA, your council area&rsquo;s SENDIASS, or Contact&rsquo;s
        helpline for families with disabled children.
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
            onClick={async () => setCopied((await copyText(transportSummary(read, today))) ? "all" : "no")}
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
      label: "No EHC plan yet, or arguing about the school?",
      note: "The test for an assessment is only that your child may have special educational needs; the council's timetable is fixed.",
    },
    {
      href: "/dla",
      label: "Far more looking after than other children their age?",
      note: "Disability Living Allowance, with a mobility part from age 3, and the Blue Badge it can open.",
    },
    {
      href: "/unlocks",
      label: "On Universal Credit?",
      note: "Free school meals, and what else the award opens, that you have to ask for.",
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
        <Link href="/writing/the-bus-is-booked-in-section-i" className={link}>
          The bus is booked in section I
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
function TransportExample({ today }: { today: string }) {
  const inp = transportExample(today);
  const read = readTransport(inp, today);
  const alt = readTransport({ ...inp, sectionI: "condition" }, today);
  if (!read || !alt) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Kai is 10 and autistic, with an EHC plan. Section I names Riverside, a mainstream school with a resource base,
        2.6 miles away by the walking route. There&rsquo;s a primary school 0.8 miles away. On the way to school Kai
        bolts at noise and has no sense of traffic; on a bad morning it&rsquo;s a meltdown at the first main road. On{" "}
        {letterDate(inp.decisionOn)}{" "}the council refused transport: &ldquo;within the 3-mile walking distance, and not
        Kai&rsquo;s nearest suitable school.&rdquo;
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{transportHeadline(read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          Both reasons miss. Section I names Riverside and nothing else, so in law it <em>is</em>{" "}Kai&rsquo;s nearest
          suitable school: the council chose it when it finalised the plan. And distance doesn&rsquo;t matter for a
          child who can&rsquo;t be expected to walk because of their needs, even with an adult. So Kai&rsquo;s parent
          asks for a stage one review by {letterDate(read.stage1By)}, with a letter from the specialist teacher about the
          walk itself.
        </p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          Now change one sentence. If section I had said &ldquo;Riverside (parental preference; parents responsible for
          transport)&rdquo;, the read becomes &ldquo;{transportHeadline(alt)}&rdquo;. The same child, the
          same walk, the same needs, and the transport appeal can&rsquo;t help: only the SEND Tribunal, against section I,
          within two months of the final plan. The bus was booked, or not, when the plan was signed off.
        </p>
      </div>
      <Routes read={read} />
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}situation.
      </p>
    </div>
  );
}
