"use client";

import ClearCallButton from "../components/ClearCallButton";
import PrintButton from "../components/PrintButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  ACTIVITIES,
  BLANK_WCA,
  LCWRA_NEW,
  LCWRA_PROTECTED,
  ROUTES,
  checksOf,
  draftsOf,
  formRules,
  isISODate,
  keepList,
  letterDate,
  messagesOf,
  money,
  parseWcaInputs,
  pounds2,
  readWca,
  remindersOf,
  scoreOf,
  tilesOf,
  todayISO,
  wcaBody,
  wcaExample,
  wcaExampleAsDistance,
  wcaHeadline,
  wcaRule,
  wcaSummary,
  type Activity,
  type ActivityId,
  type Answer,
  type DateLine,
  type Days,
  type RouteId,
  type Stage,
  type WcaInputs,
  type WcaRead,
  type Whose,
  type YesNo,
} from "../data/wca";

/**
 * The Universal Credit health form: which test, and what do you write? (/wca)
 *
 * For each activity on the capability for work questionnaire, asks what
 * happens on a bad day, how many days a week are like that, and what happens
 * on the others. Scores both tests the form hides: 15 points for limited
 * capability for work (which pays nothing extra), and any single descriptor
 * for limited capability for work-related activity (the health element).
 * Drafts each answer, dates the three-month wait and the form, and writes the
 * journal messages.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/wca.ts` so it can be checked without a browser.
 */

const STORE_KEY = "wca:v1";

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

function loadInputs(): WcaInputs {
  if (typeof window === "undefined") return BLANK_WCA;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseWcaInputs(JSON.parse(raw)) : BLANK_WCA;
  } catch {
    return BLANK_WCA;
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
        `UID:wca-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/wca`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Universal Credit health form")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "uc-health-form-dates.ics";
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

function Question({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 text-sm text-[var(--foreground)] mb-2">{children}</p>;
}

function DateField({
  id,
  label,
  value,
  onChange,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  hint?: string;
}) {
  return (
    <div className="mt-5">
      <label htmlFor={id} className="block text-sm text-[var(--foreground)] mb-2">
        {label}
      </label>
      <input id={id} type="date" value={value} onChange={(e) => onChange(e.target.value)} className={inputClass} />
      {hint ? <p className={hintCls}>{hint}</p> : null}
    </div>
  );
}

const optional = <span className="text-[var(--muted)]">(optional)</span>;

export default function WcaClient() {
  const [inp, setInp] = useState<WcaInputs>(BLANK_WCA);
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

  const set = <K extends keyof WcaInputs>(k: K, v: WcaInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const setAnswer = (id: ActivityId, patch: Partial<Answer>) =>
    setInp((prev) => {
      const cur: Answer = prev.answers[id] ?? { opt: "", days: "" };
      return { ...prev, answers: { ...prev.answers, [id]: { ...cur, ...patch } } };
    });
  const toggleRoute = (id: RouteId) =>
    setInp((prev) => ({
      ...prev,
      routes: prev.routes.includes(id) ? prev.routes.filter((r) => r !== id) : [...prev.routes, id],
    }));
  const read = useMemo(() => readWca(inp, today), [inp, today]);
  const other = inp.whose === "other";
  const they = other ? "they" : "you";
  const terminal = inp.routes.includes("terminal");
  const scoring = !!inp.stage && !terminal;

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
        {showExample ? <WcaExample today={today} /> : null}
      </div>

      {/* ---- Who and where things are ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>Who it&rsquo;s for, and where things are</p>
        <p className="mt-3 text-sm text-[var(--foreground)] mb-2">Is this for you, or someone you help?</p>
        <Chips<Whose>
          label="Whose"
          value={inp.whose}
          onPick={(v) => set("whose", v)}
          options={[
            { id: "mine", label: "Me" },
            { id: "other", label: "Someone I help" },
          ]}
        />
        {other ? (
          <div className="mt-5">
            <label htmlFor="wca-name" className="block text-sm text-[var(--foreground)] mb-2">
              Their first name {optional}
            </label>
            <input
              id="wca-name"
              type="text"
              value={inp.name}
              maxLength={30}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Sam"
              className={inputClass}
            />
            <p className={hintCls}>
              Only used in the read and the messages. The drafts stay in the first person, because the form is written as
              the person claiming.
            </p>
          </div>
        ) : null}

        <Question>Where are things with Universal Credit?</Question>
        <Chips<Stage>
          label="Stage"
          value={inp.stage}
          onPick={(v) => set("stage", v)}
          cols={1}
          options={[
            { id: "none", label: `On Universal Credit (or claiming), but ${other ? "they haven't" : "I haven't"} told them about the health condition yet` },
            { id: "waiting", label: "Fit note sent; waiting for the form" },
            { id: "form", label: "The form (WCA50, or the older UC50) has come" },
            { id: "review", label: "Already assessed; a review form has come" },
            { id: "decided", label: "A decision has come, and it looks wrong" },
          ]}
        />
        {inp.stage && inp.stage !== "none" ? (
          <DateField
            id="wca-fitnote"
            label="When did the first fit note go in? (optional)"
            value={inp.fitNote}
            onChange={(v) => set("fitNote", v)}
            hint="The health element isn't paid until three months after this date, so it's worth finding: it's in the journal."
          />
        ) : null}
        {inp.stage === "form" ? (
          <DateField
            id="wca-due"
            label="When is the form due back? (optional)"
            value={inp.formDue}
            onChange={(v) => set("formDue", v)}
            hint="Four weeks from the date it was sent; the letter with it says."
          />
        ) : null}
        {inp.stage === "decided" ? (
          <DateField
            id="wca-decided"
            label="The date on the decision (optional)"
            value={inp.decided}
            onChange={(v) => set("decided", v)}
            hint="A mandatory reconsideration is due within one month of it."
          />
        ) : null}

        {inp.stage ? (
          <>
            <Question>Do any of these apply? They&rsquo;re routes that don&rsquo;t need points.</Question>
            <div role="group" aria-label="Routes" className="grid grid-cols-1 gap-2">
              {ROUTES.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  aria-pressed={inp.routes.includes(r.id)}
                  onClick={() => toggleRoute(r.id)}
                  className={`${chipBase} ${inp.routes.includes(r.id) ? chipOn : chipOff}`}
                >
                  {r.label}
                </button>
              ))}
            </div>
            <p className={hintCls}>Tick any that fit; leave them all if none do.</p>

            <Question>
              Before 6 April 2026, {other ? "were they" : "were you"} already getting the health element (LCWRA), or waiting on an
              assessment that had started?
            </Question>
            <Chips<YesNo>
              label="Before April 2026"
              value={inp.pre2026}
              onPick={(v) => set("pre2026", v)}
              cols={3}
              options={[
                { id: "no", label: "No, it's newer" },
                { id: "yes", label: "Yes" },
                { id: "unsure", label: "Not sure" },
              ]}
            />
            <p className={hintCls}>
              It decides the rate: {pounds2(LCWRA_PROTECTED)}{" "}a month if so, {pounds2(LCWRA_NEW)}{" "}for most newer claims.
            </p>
            {inp.pre2026 !== "yes" ? (
              <>
                <Question>Is the condition lifelong, with no realistic prospect of getting better?</Question>
                <Chips<YesNo>
                  label="Lifelong"
                  value={inp.lifelong}
                  onPick={(v) => set("lifelong", v)}
                  cols={3}
                  options={[
                    { id: "no", label: "No, or it may improve" },
                    { id: "yes", label: "Yes" },
                    { id: "unsure", label: "Not sure" },
                  ]}
                />
                <p className={hintCls}>
                  With a health element descriptor that applies all the time, that&rsquo;s the severe conditions criteria, and
                  the higher rate.
                </p>
              </>
            ) : null}
          </>
        ) : null}
      </div>

      {scoring ? (
        <>
          <div className={card}>
            <p className={eyebrow}>How to answer</p>
            <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
              For each activity, pick what happens on a <strong>bad day</strong>, then say how many days a week are like
              that. If {they} can do something, but not safely, not well enough, not again soon after, or not in a
              reasonable time, count it as <em>can&rsquo;t</em>. Answers marked{" "}
              <span className="text-[var(--accent)] font-medium">health element</span>{" "}meet the second test on their own,
              whatever the points.
            </p>
          </div>
          <ActivityCard title="Physical" part="physical" inp={inp} setAnswer={setAnswer} />
          <ActivityCard title="Mental, cognitive and intellectual" part="mental" inp={inp} setAnswer={setAnswer} />
          <ActivityCard title="Eating and drinking (no points, but each counts alone)" part="eating" inp={inp} setAnswer={setAnswer} />
          <div className={card}>
            <p className={eyebrow}>The risk route</p>
            <Question>
              If {other ? "they were" : "you were"} found fit for work, or had to go to appointments and look for work,
              would that put {other ? "their" : "your"}{" "}health, or anyone else&rsquo;s, at serious risk?
            </Question>
            <Chips<YesNo>
              label="Risk"
              value={inp.risk}
              onPick={(v) => set("risk", v)}
              cols={3}
              options={[
                { id: "no", label: "No" },
                { id: "yes", label: "Yes, seriously" },
                { id: "unsure", label: "Not sure" },
              ]}
            />
            <p className={hintCls}>
              For example, a relapse, a crisis, a hospital admission, or thoughts of suicide the last time there was that
              pressure. It&rsquo;s a route of its own, and it needs saying on the form.
            </p>
          </div>
        </>
      ) : null}

      <AnnounceAnswer message={read ? wcaHeadline(read) : null} />
      {read ? (
        <ReadBlock read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say where things are, then answer at least one activity. The read appears: the points for the first test (15
            is the line), whether any answer meets the second test on its own (the health element, {pounds2(LCWRA_NEW)}{" "}
            or {pounds2(LCWRA_PROTECTED)}{" "}a month), what changes if the bad days are most days, draft answers, and the
            dates.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_WCA)} />
    </div>
  );
}

function ActivityCard({
  title,
  part,
  inp,
  setAnswer,
}: {
  title: string;
  part: Activity["part"];
  inp: WcaInputs;
  setAnswer: (id: ActivityId, patch: Partial<Answer>) => void;
}) {
  const list = ACTIVITIES.filter((a) => a.part === part);
  const total = list.reduce((t, a) => t + (scoreOf(a, inp.answers[a.id])?.points ?? 0), 0);
  return (
    <div className={card}>
      <div className="flex items-baseline justify-between gap-4">
        <p className={eyebrow}>{title}</p>
        {part !== "eating" ? (
          <p className="shrink-0 text-xs text-[var(--muted)] tabular-nums">
            {total} point{total === 1 ? "" : "s"} counted
          </p>
        ) : null}
      </div>
      <div className="mt-2 divide-y divide-[var(--border)]">
        {list.map((a) => (
          <ActivityRow key={a.id} a={a} ans={inp.answers[a.id]} setAnswer={setAnswer} />
        ))}
      </div>
    </div>
  );
}

function optLabel(o: { label: string; points: number; lcwra: boolean }): string {
  const tags = [o.points ? String(o.points) : "", o.lcwra ? "health element" : ""].filter(Boolean).join(" · ");
  return tags ? `${o.label} · ${tags}` : o.label;
}

function ActivityRow({
  a,
  ans,
  setAnswer,
}: {
  a: Activity;
  ans: Answer | undefined;
  setAnswer: (id: ActivityId, patch: Partial<Answer>) => void;
}) {
  const s = scoreOf(a, ans);
  const opt = s?.opt;
  const showDays = !!opt && (opt.points > 0 || opt.lcwra);
  const showUsual = showDays && !!ans?.days && ans.days !== "most";
  const lower = opt ? a.options.slice(0, a.options.indexOf(opt)) : [];
  return (
    <div className="py-5">
      <p className="text-sm font-medium text-[var(--foreground)]">
        {a.label}
        {s && (s.points > 0 || s.potential > 0 || s.lcwraPotential) ? (
          <span className="ml-2 text-xs font-normal text-[var(--accent)] tabular-nums">
            {s.points > 0 || s.potential > 0 ? `${s.points} pt${s.points === 1 ? "" : "s"}` : ""}
            {s.potential > s.points ? ` (${s.potential} if most days)` : ""}
            {s.lcwra ? `${s.points || s.potential ? " · " : ""}health element` : s.lcwraPotential ? `${s.points || s.potential ? " · " : ""}health element if most days` : ""}
          </span>
        ) : null}
      </p>
      <p className={hintCls}>{a.hint}</p>
      <p className="mt-3 text-xs text-[var(--muted)] mb-2">On a bad day:</p>
      <Chips<string>
        label={`${a.label}: on a bad day`}
        value={ans?.opt ?? ""}
        onPick={(v) => setAnswer(a.id, { opt: v, usual: undefined })}
        cols={1}
        options={a.options.map((o) => ({ id: o.id, label: optLabel(o) }))}
      />
      {showDays ? (
        <>
          <p className="mt-4 text-xs text-[var(--muted)] mb-2">How many days a week is it like that?</p>
          <Chips<Days>
            label={`${a.label}: how many days`}
            value={ans?.days ?? ""}
            onPick={(v) => setAnswer(a.id, { days: v })}
            cols={3}
            options={[
              { id: "most", label: "4 or more days" },
              { id: "some", label: "2 or 3 days" },
              { id: "few", label: "1 day or fewer" },
            ]}
          />
        </>
      ) : null}
      {showUsual ? (
        <>
          <p className="mt-4 text-xs text-[var(--muted)] mb-2">And on the other days?</p>
          <Chips<string>
            label={`${a.label}: on other days`}
            value={ans?.usual ?? ""}
            onPick={(v) => setAnswer(a.id, { usual: v })}
            cols={1}
            options={lower.map((o) => ({ id: o.id, label: optLabel(o) }))}
          />
        </>
      ) : null}
    </div>
  );
}

function Tiles({ read }: { read: WcaRead }) {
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

function Points({ read }: { read: WcaRead }) {
  const rows = read.scored.filter((s) => s.potential > 0 || s.lcwraPotential);
  if (!rows.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>Where it comes from</p>
      <ul className="mt-3 divide-y divide-[var(--border)]">
        {rows.map((s) => (
          <li key={s.id} className="py-2.5 flex items-baseline justify-between gap-4 text-sm">
            <span className="min-w-0">
              <span className="text-[var(--foreground)]">{s.label}</span>
              <span className="block text-xs text-[var(--muted)]">
                {s.days === "most" ? s.opt.label : `Bad days: ${s.opt.label.toLowerCase()}${s.usual ? `; other days: ${s.usual.label.toLowerCase()}` : ""}`}
              </span>
              {s.lcwra || s.lcwraPotential ? (
                <span className="block text-xs text-[var(--accent)]">
                  {s.lcwra ? "Meets the health element test on its own" : "Would meet the health element test on its own, if most days"}
                </span>
              ) : null}
            </span>
            <span className="shrink-0 font-medium text-[var(--foreground)] tabular-nums">
              {s.points}
              {s.potential > s.points ? <span className="text-[var(--muted)] font-normal"> / {s.potential}</span> : null}
            </span>
          </li>
        ))}
      </ul>
      {rows.some((s) => s.potential > s.points) ? (
        <p className="mt-2 text-xs text-[var(--muted)]">
          The second number is what counts if a two-week count shows the bad days are most days.
        </p>
      ) : null}
    </div>
  );
}

/** A two-week tick sheet for the activities in play, to print. */
function DayCount({ read, today }: { read: WcaRead; today: string }) {
  const rows = read.scored.filter((s) => s.potential > 0 || s.lcwraPotential);
  if (!rows.length || read.verdict === "terminal") return null;
  const days = Array.from({ length: 14 }, (_, i) => {
    const [y, m, d] = today.split("-").map(Number);
    const dt = new Date(y, m - 1, d + i);
    return `${dt.getDate()}/${dt.getMonth() + 1}`;
  });
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>The two-week day count</p>
      <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
        Each evening, tick every activity that was like the bad-day answer. At the end, count the ticks: 8 or more out of
        14 is most of the time, and that&rsquo;s the number to put in the draft. Print it, or copy the rows into a
        notebook.
      </p>
      <div className="mt-3 overflow-x-auto">
        <table className="text-xs border-collapse tabular-nums">
          <thead>
            <tr>
              <th scope="col" className="text-left font-medium text-[var(--muted)] pr-3 py-1">
                Activity
              </th>
              {days.map((d) => (
                <th key={d} scope="col" className="font-normal text-[var(--muted)] px-1 py-1 min-w-[2rem]">
                  {d}
                </th>
              ))}
              <th scope="col" className="font-medium text-[var(--muted)] pl-2 py-1">
                /14
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s.id} className="border-t border-[var(--border)]">
                <th scope="row" className="text-left font-normal text-[var(--foreground)] pr-3 py-2 whitespace-nowrap">
                  {s.label}
                </th>
                {days.map((d) => (
                  <td key={d} className="px-1 py-2 text-center">
                    <span aria-hidden className="inline-block w-4 h-4 border border-[var(--border)] rounded-sm" />
                  </td>
                ))}
                <td className="pl-2 py-2">
                  <span aria-hidden className="inline-block w-6 border-b border-[var(--border)]">
                    &nbsp;
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3">
        <PrintButton label="Print the page with the day count" />
      </div>
    </div>
  );
}

function Drafts({ read }: { read: WcaRead }) {
  const [copied, setCopied] = useState("");
  const drafts = draftsOf(read);
  if (!drafts.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>Draft answers for the form</p>
      <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
        Written as the person claiming, because the form is. Replace every [bracket] with what really happens, and delete
        what doesn&rsquo;t apply. Never write anything that isn&rsquo;t true; the point is to say all of what is.
      </p>
      <div className="mt-3 space-y-4">
        {drafts.map((d) => (
          <details key={d.id} className="rounded-lg border border-[var(--border)] p-3 group">
            <summary className="cursor-pointer text-sm font-medium text-[var(--foreground)]">{d.title}</summary>
            <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{d.prompt}</p>
            <pre
              aria-label={`Draft: ${d.title}`}
              className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]"
            >
              {d.text}
            </pre>
            <button type="button" onClick={async () => setCopied((await copyText(d.text)) ? d.id : "no")} className={`mt-2 ${action}`}>
              {copied === d.id ? "Copied" : "Copy it"}
            </button>
          </details>
        ))}
      </div>
      {copied === "no" ? <p className="mt-2 text-xs text-[var(--muted)]">Couldn&rsquo;t copy. Select the words instead.</p> : null}
    </div>
  );
}

function ReadBlock({ read, today }: { read: WcaRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = wcaRule(read);
  const msgs = messagesOf(read);
  const reminders = remindersOf(read, today);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{wcaHeadline(read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{wcaBody(read)}</p>

      <Tiles read={read} />
      <Points read={read} />
      <DayCount read={read} today={today} />
      <Drafts read={read} />

      {read.verdict !== "terminal" ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>Writing the form: what puts a true claim in the wrong group</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
            {formRules(read).map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
        <p className={eyebrow}>Worth knowing</p>
        <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
          {checksOf(read).map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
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
      ) : null}

      {msgs.map((m) => (
        <div key={m.id} className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow} id={`wca-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre
            aria-labelledby={`wca-msg-${m.id}`}
            className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]"
          >
            {m.text}
          </pre>
          <button type="button" onClick={async () => setCopied((await copyText(m.text)) ? m.id : "no")} className={`mt-3 ${action}`}>
            {copied === m.id ? "Copied" : "Copy it"}
          </button>
        </div>
      ))}

      {read.verdict !== "unlikely" ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>What to keep together</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
            {keepList().map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        2026/27 rates. A scoring of what you entered, not a decision: the DWP decides, often from the form alone, and the
        descriptors carry case law a checklist can&rsquo;t. Citizens Advice, Mind, Scope and local welfare rights services
        help with the form for free.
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
            onClick={async () => setCopied((await copyText(wcaSummary(read, today))) ? "all" : "no")}
            className={action}
          >
            {copied === "all" ? "Copied the whole read" : "Copy the whole read and drafts as text"}
          </button>
        </div>
        {copied === "no" ? <p className="mt-2 text-xs text-[var(--muted)]">Couldn&rsquo;t copy. Select the words above instead.</p> : null}
      </div>
      <Handoffs read={read} />
    </div>
  );
}

type Handoff = { href: string; label: string; note: string };

function Handoffs({ read }: { read: WcaRead }) {
  const list: Handoff[] = [
    {
      href: "/challenge",
      label: read.stage === "decided" ? "Challenge the decision" : "Found fit for work, or put in the wrong group?",
      note: "Ask for a mandatory reconsideration within a month, and for the assessment report.",
    },
    {
      href: "/pip",
      label: "PIP as well?",
      note: "A different test, not means-tested, scored on daily living and getting around. The same day count helps.",
    },
    {
      href: "/uc",
      label: "Working some hours?",
      note: "How earnings, the work allowance and the health element land in each assessment period.",
    },
    {
      href: "/unlocks",
      label: "What else the claim opens",
      note: "Limited capability for work lowers the free prescriptions line and opens Cold Weather Payments.",
    },
    {
      href: "/sick",
      label: "Still employed and off sick?",
      note: "Statutory Sick Pay, fit notes, and what your employer owes while you're off.",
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
        More on why the form goes wrong:{" "}
        <Link href="/writing/one-sentence-not-fifteen-points" className={link}>
          One sentence, not fifteen points
        </Link>
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function WcaExample({ today }: { today: string }) {
  const read = readWca(wcaExample(), today);
  const asDistance = readWca(wcaExampleAsDistance(), today);
  if (!read || !asDistance) return null;
  const move = draftsOf(read).find((d) => d.id === "move");
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Dana is 52, has COPD, and sent a first fit note to Universal Credit on 2 November 2026. The bus stop is 100
        metres away, and Dana gets there with one stop on the way, so the honest box for &ldquo;how far before you have
        to stop?&rdquo; looks like the 100-metre one. Dana can&rsquo;t sit at a desk for more than an hour either.
      </p>
      <div className="mt-4 rounded-lg border border-[var(--border)] p-4">
        <p className={eyebrow}>Answered as a distance</p>
        <p className="mt-1 text-lg font-semibold tracking-tight text-[var(--foreground)]">{wcaHeadline(asDistance)}</p>
        <p className="mt-2 text-sm text-[var(--foreground)] leading-relaxed">
          Stopping before 100 metres is 9 points; an hour at a desk is 6. That&rsquo;s {asDistance.points}: the first test.
          No job searching, but not a penny more a month.
        </p>
      </div>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>Answered with what happens after</p>
        <p className="mt-1 text-lg font-semibold tracking-tight text-[var(--foreground)]">{wcaHeadline(read)}</p>
        <p className="mt-2 text-sm text-[var(--foreground)] leading-relaxed">
          On the way to the stop, Dana leans on a wall after about 60 metres and waits ten minutes before the next stretch. The
          top mobilising descriptor isn&rsquo;t only &ldquo;can&rsquo;t walk 50 metres&rdquo;; it&rsquo;s also &ldquo;can&rsquo;t
          do it again within a reasonable time&rdquo;. That sentence alone is the health element:{" "}
          <span className="font-semibold">{money(read.monthly * 12)}</span>{" "}a year, from the assessment period after{" "}
          {letterDate(read.relevantEnds)}. Same Dana, same lungs, same form.
        </p>
        {move ? (
          <>
            <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">The draft for moving around, before the brackets are filled in:</p>
            <pre className="mt-2 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]">{move.text}</pre>
          </>
        ) : null}
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}situation.
      </p>
    </div>
  );
}
