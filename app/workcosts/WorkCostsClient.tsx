"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  BLANK_WORKCOSTS,
  HOME_LAST_YEAR,
  datesOf,
  isISODate,
  keepList,
  letterDate,
  messagesOf,
  money,
  openYears,
  parseWorkCostsInputs,
  readWorkCosts,
  remindersOf,
  stepsOf,
  sumsOf,
  todayISO,
  workCostsBody,
  workCostsExample,
  workCostsHeadline,
  workCostsRule,
  workCostsSummary,
  yearLabel,
  type Band,
  type Claimed,
  type Cost,
  type DateLine,
  type FeeList,
  type Region,
  type UniformJob,
  type Vehicle,
  type WorkCostsInputs,
  type WorkCostsRead,
  type YesNo,
} from "../data/workcosts";

/**
 * Tax back on work costs: what can you claim, and for which years?
 * (/workcosts)
 *
 * Starts from what the job costs you (a uniform you wash, fees, your own car,
 * the weeks you had to work from home, kit you bought), works out the relief
 * for each tax year still open, and dates the year about to fall off.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/workcosts.ts` so it can be checked without a browser.
 */

const STORE_KEY = "workcosts:v1";

const inputClass =
  "w-full px-3 py-2 text-base rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors";
const chipBase = "text-sm px-3 py-1.5 rounded-lg border transition-colors cursor-pointer text-left";
const chipOn = "border-[var(--accent)] text-[var(--accent)] font-medium";
const chipOff = "border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]";
const chipDisabled = "border-[var(--border)] text-[var(--muted)] opacity-50 cursor-not-allowed";
const eyebrow = "text-xs font-semibold uppercase tracking-widest text-[var(--muted)]";
const card = "mt-5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6";
const link = "text-[var(--accent)] hover:opacity-70 transition-opacity";
const action = "text-sm font-medium text-[var(--accent)] hover:opacity-70 transition-opacity";

function loadInputs(): WorkCostsInputs {
  if (typeof window === "undefined") return BLANK_WORKCOSTS;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseWorkCostsInputs(JSON.parse(raw)) : BLANK_WORKCOSTS;
  } catch {
    return BLANK_WORKCOSTS;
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
        `UID:workcosts-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/workcosts`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Tax back on work costs")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "work-costs-tax-dates.ics";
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

/** Pick the tax years a cost applied in. Years after `last` can't be chosen. */
function YearChips({
  label,
  years,
  value,
  onChange,
  last,
}: {
  label: string;
  years: number[];
  value: number[];
  onChange: (v: number[]) => void;
  last?: number;
}) {
  const usable = years.filter((y) => last === undefined || y <= last);
  const all = usable.every((y) => value.includes(y));
  return (
    <div>
      <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {years.map((y) => {
          const off = last !== undefined && y > last;
          const on = value.includes(y);
          return (
            <button
              key={y}
              type="button"
              disabled={off}
              aria-pressed={on}
              onClick={() => onChange(on ? value.filter((v) => v !== y) : [...value, y].sort())}
              className={`${chipBase} ${off ? chipDisabled : on ? chipOn : chipOff} tabular-nums`}
            >
              {yearLabel(y)}
            </button>
          );
        })}
        <button type="button" onClick={() => onChange(all ? [] : usable)} className={`${action} px-1`}>
          {all ? "None" : "All of them"}
        </button>
      </div>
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
}: {
  id: string;
  label: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  inputMode?: "decimal";
  hint?: string;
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
      {hint ? <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">{hint}</p> : null}
    </div>
  );
}

const optional = <span className="text-[var(--muted)]">(optional)</span>;

function Ask({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 text-sm text-[var(--foreground)] mb-2">{children}</p>;
}

const REGION_OPTIONS: { id: Exclude<Region, "">; label: string }[] = [
  { id: "ruk", label: "England, Wales or Northern Ireland" },
  { id: "scot", label: "Scotland" },
];

const BAND_RUK: { id: Exclude<Band, "">; label: string }[] = [
  { id: "basic", label: "Basic rate, 20% (most people earning up to about £50,000)" },
  { id: "higher", label: "Higher rate, 40%" },
  { id: "top", label: "Additional rate, 45% (over £125,140)" },
  { id: "none", label: "I earned too little to pay income tax" },
];

const BAND_SCOT: { id: Exclude<Band, "">; label: string }[] = [
  { id: "starter", label: "Starter, 19%" },
  { id: "basic", label: "Basic, 20%" },
  { id: "intermediate", label: "Intermediate, 21%" },
  { id: "higher", label: "Higher, 42% (41% in 2022/23)" },
  { id: "advanced", label: "Advanced, 45% (from 2024/25)" },
  { id: "top", label: "Top, 48% (46%, then 47%, before 2024/25)" },
  { id: "none", label: "I earned too little to pay income tax" },
];

const COST_OPTIONS: { id: Cost; label: string; hint: string }[] = [
  { id: "uniform", label: "A uniform or protective clothing I wash, repair or replace myself", hint: "Scrubs, a branded top, overalls, safety boots." },
  { id: "mileage", label: "My own car, motorbike or bike for work journeys (not my commute)", hint: "Between sites, to clients, to a training day." },
  { id: "home", label: "Weeks my employer made me work from home (2022/23 to 2025/26)", hint: "Not by choice. Ended in April 2026." },
  { id: "fees", label: "A professional fee or subscription my job needs", hint: "NMC, HCPC, a chartered body." },
  { id: "other", label: "Tools or kit I bought only for the job", hint: "Needs receipts." },
];

const JOB_OPTIONS: { id: Exclude<UniformJob, "">; label: string }[] = [
  { id: "general", label: "Any other job: £60" },
  { id: "health", label: "Nurse, midwife, healthcare assistant or similar: £125" },
  { id: "police", label: "Police officer, up to Chief Inspector: £140" },
  { id: "listed", label: "My job is on HMRC's list at another amount" },
];

const VEHICLE_OPTIONS: { id: Exclude<Vehicle, "">; label: string }[] = [
  { id: "car", label: "Car or van" },
  { id: "motorbike", label: "Motorcycle" },
  { id: "bike", label: "Bicycle" },
];

const YESNO_OPTIONS: { id: Exclude<YesNo, "">; label: string }[] = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

export default function WorkCostsClient() {
  const [inp, setInp] = useState<WorkCostsInputs>(BLANK_WORKCOSTS);
  const [hydrated, setHydrated] = useState(false);
  const [showExample, setShowExample] = useState(false);
  const [today] = useState(() => todayISO());
  const years = useMemo(() => openYears(today), [today]);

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

  const set = <K extends keyof WorkCostsInputs>(k: K, v: WorkCostsInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const toggleCost = (c: Cost) =>
    setInp((prev) => {
      const on = prev.costs.includes(c);
      const next = { ...prev, costs: on ? prev.costs.filter((x) => x !== c) : [...prev.costs, c] };
      const key = `${c}Years` as "uniformYears" | "feesYears" | "mileageYears" | "homeYears" | "otherYears";
      if (!on && !prev[key].length) next[key] = c === "home" ? years.filter((y) => y <= HOME_LAST_YEAR) : years;
      return next;
    });

  const read = useMemo(() => readWorkCosts(inp, today), [inp, today]);
  const has = (c: Cost) => inp.costs.includes(c);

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
        {showExample ? <WorkCostsExample today={today} /> : null}
      </div>

      {/* ---- Your tax ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>Your tax</p>
        <Ask>Where do you pay income tax?</Ask>
        <Chips<Region>
          label="Where you pay tax"
          value={inp.region}
          onPick={(v) => {
            set("region", v);
            if (v === "ruk" && (inp.band === "starter" || inp.band === "intermediate" || inp.band === "advanced")) set("band", "basic");
          }}
          options={REGION_OPTIONS}
        />
        {inp.region ? (
          <>
            <Ask>Your top rate of tax in these years</Ask>
            <Chips<Band> label="Top rate of tax" value={inp.band} onPick={(v) => set("band", v)} options={inp.region === "scot" ? BAND_SCOT : BAND_RUK} cols={1} />
            <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
              The relief is worth this share of each pound of cost. If it changed between years, pick the usual one; the
              read says it assumes the same.
            </p>
          </>
        ) : null}
      </div>

      {/* ---- What the job costs you ---- */}
      {inp.region && inp.band ? (
        <div className={card}>
          <p className={eyebrow}>What the job costs you</p>
          <Ask>Tick everything you pay for and your employer doesn&rsquo;t pay back</Ask>
          <div role="group" aria-label="Work costs" className="grid grid-cols-1 gap-2">
            {COST_OPTIONS.map((o) => (
              <button
                key={o.id}
                type="button"
                aria-pressed={has(o.id)}
                onClick={() => toggleCost(o.id)}
                className={`${chipBase} ${has(o.id) ? chipOn : chipOff}`}
              >
                <span className="block">{o.label}</span>
                <span className="block text-xs text-[var(--muted)] font-normal">{o.hint}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {has("uniform") ? (
        <div className={card}>
          <p className={eyebrow}>The uniform</p>
          <Ask>Your job</Ask>
          <Chips<UniformJob> label="Job for the flat rate" value={inp.uniformJob} onPick={(v) => set("uniformJob", v)} options={JOB_OPTIONS} cols={1} />
          {inp.uniformJob === "listed" ? (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField id="wc-listed" label="The amount on HMRC's list" value={inp.uniformListed} onChange={(v) => set("uniformListed", v)} placeholder="100" inputMode="decimal" hint="Search &quot;job expenses for uniforms&quot; on GOV.UK." />
            </div>
          ) : null}
          <Ask>Does your employer wash, repair or replace it for you, or pay you to?</Ask>
          <Chips<YesNo> label="Employer washes it" value={inp.employerWashes} onPick={(v) => set("employerWashes", v)} options={YESNO_OPTIONS} />
          <Ask>Which tax years? (6 April to 5 April)</Ask>
          <YearChips label="Uniform tax years" years={years} value={inp.uniformYears} onChange={(v) => set("uniformYears", v)} />
        </div>
      ) : null}

      {has("mileage") ? (
        <div className={card}>
          <p className={eyebrow}>Your vehicle</p>
          <Ask>What do you use?</Ask>
          <Chips<Vehicle> label="Vehicle" value={inp.vehicle} onPick={(v) => set("vehicle", v)} options={VEHICLE_OPTIONS} />
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField id="wc-miles" label="Business miles in a typical year" value={inp.miles} onChange={(v) => set("miles", v)} placeholder="6000" inputMode="decimal" hint="Not your commute. A log or your expense claims will have it." />
            <TextField id="wc-paid" label="What your employer pays a mile, in pence" value={inp.paidPence} onChange={(v) => set("paidPence", v)} placeholder="25" inputMode="decimal" hint="0 or blank if nothing." />
          </div>
          <Ask>Which tax years?</Ask>
          <YearChips label="Mileage tax years" years={years} value={inp.mileageYears} onChange={(v) => set("mileageYears", v)} />
        </div>
      ) : null}

      {has("home") ? (
        <div className={card}>
          <p className={eyebrow}>Working from home</p>
          <Ask>Did your employer require it, rather than it being your choice?</Ask>
          <Chips<YesNo>
            label="Required to work from home"
            value={inp.homeRequired}
            onPick={(v) => set("homeRequired", v)}
            options={[
              { id: "yes", label: "Yes: no office for me, or my contract said so" },
              { id: "no", label: "No: I chose to, or could have gone in" },
            ]}
            cols={1}
          />
          {inp.homeRequired === "yes" ? (
            <>
              <Ask>Did they pay you a homeworking allowance for it?</Ask>
              <Chips<YesNo> label="Paid an allowance" value={inp.homePaid} onPick={(v) => set("homePaid", v)} options={YESNO_OPTIONS} />
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextField id="wc-weeks" label="Weeks a year you had to work from home" value={inp.homeWeeks} onChange={(v) => set("homeWeeks", v)} placeholder="46" inputMode="decimal" hint="A week counts if you had to work at home for any of it." />
              </div>
              <Ask>Which tax years?</Ask>
              <YearChips label="Working from home tax years" years={years} value={inp.homeYears} onChange={(v) => set("homeYears", v)} last={HOME_LAST_YEAR} />
            </>
          ) : null}
        </div>
      ) : null}

      {has("fees") ? (
        <div className={card}>
          <p className={eyebrow}>Professional fees</p>
          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField id="wc-fees" label="What you pay a year" value={inp.feesAmount} onChange={(v) => set("feesAmount", v)} placeholder="120" inputMode="decimal" />
          </div>
          <Ask>Is the body on HMRC&rsquo;s approved list?</Ask>
          <Chips<FeeList>
            label="On the approved list"
            value={inp.feesOnList}
            onPick={(v) => set("feesOnList", v)}
            options={[
              { id: "yes", label: "Yes" },
              { id: "no", label: "No" },
              { id: "unsure", label: "Not sure" },
            ]}
          />
          <Ask>Which tax years?</Ask>
          <YearChips label="Fees tax years" years={years} value={inp.feesYears} onChange={(v) => set("feesYears", v)} />
        </div>
      ) : null}

      {has("other") ? (
        <div className={card}>
          <p className={eyebrow}>Tools and kit</p>
          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField id="wc-what" label="What you bought" value={inp.otherWhat} onChange={(v) => set("otherWhat", v)} placeholder="Hand tools and a tool bag" />
            <TextField id="wc-other" label="Spent in a typical year" value={inp.otherAmount} onChange={(v) => set("otherAmount", v)} placeholder="180" inputMode="decimal" />
          </div>
          <Ask>Which tax years?</Ask>
          <YearChips label="Tools tax years" years={years} value={inp.otherYears} onChange={(v) => set("otherYears", v)} />
        </div>
      ) : null}

      {inp.costs.length ? (
        <div className={card}>
          <p className={eyebrow}>The claim</p>
          <Ask>Do you already fill in a Self Assessment tax return?</Ask>
          <Chips<YesNo> label="Self Assessment" value={inp.selfAssessment} onPick={(v) => set("selfAssessment", v)} options={YESNO_OPTIONS} />
          <Ask>Have you claimed for any of this before?</Ask>
          <Chips<Claimed>
            label="Claimed before"
            value={inp.claimed}
            onPick={(v) => set("claimed", v)}
            options={[
              { id: "never", label: "Never" },
              { id: "coded", label: "Yes, and it may be in my tax code" },
            ]}
          />
          <p className={`${eyebrow} mt-6`}>For the letters {optional}</p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField id="wc-name" label="Your name" value={inp.yourName} onChange={(v) => set("yourName", v)} placeholder="Jo Okafor" />
            <TextField id="wc-ni" label="National Insurance number" value={inp.ni} onChange={(v) => set("ni", v)} placeholder="QQ 12 34 56 C" />
            <TextField id="wc-emp" label="Employer" value={inp.employer} onChange={(v) => set("employer", v)} placeholder="Hearthside Home Care" />
            <TextField id="wc-job" label="Job title" value={inp.jobTitle} onChange={(v) => set("jobTitle", v)} placeholder="Care worker" />
          </div>
        </div>
      ) : null}

      <AnnounceAnswer message={read ? workCostsHeadline(inp, read) : null} />
      {read ? (
        <ReadBlock inp={inp} read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say where you pay tax, your rate, and what the job costs you. The read appears: what you can claim for each
            tax year still open, the year about to close, and what to write.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_WORKCOSTS)} />
    </div>
  );
}

function Notes({ read }: { read: WorkCostsRead }) {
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

function Sums({ read }: { read: WorkCostsRead }) {
  const sums = sumsOf(read);
  if (!sums.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>Year by year</p>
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
        <li className="py-2.5 flex items-baseline justify-between gap-4 text-sm">
          <span className="font-medium text-[var(--foreground)]">Total</span>
          <span className="shrink-0 font-semibold text-[var(--foreground)] tabular-nums">{money(read.total)}</span>
        </li>
      </ul>
    </div>
  );
}

function ReadBlock({ inp, read, today }: { inp: WorkCostsInputs; read: WorkCostsRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = workCostsRule();
  const msgs = messagesOf(inp, read, today);
  const reminders = remindersOf(read, today);
  const dates = datesOf(read, today);
  const steps = stepsOf(inp, read);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{workCostsHeadline(inp, read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{workCostsBody(inp, read, today)}</p>

      <Sums read={read} />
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

      {dates.length || reminders.length ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>The dates</p>
          {dates.length ? (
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
          ) : (
            <p className="mt-2 text-sm text-[var(--muted)]">Only this tax year: no deadline is close.</p>
          )}
          {reminders.length ? (
            <button type="button" onClick={() => downloadIcs(reminders)} className={`mt-2 ${action}`}>
              Add {reminders.length === 1 ? "the reminder" : `${reminders.length} reminders`} to your calendar (.ics)
            </button>
          ) : null}
        </div>
      ) : null}

      {msgs.map((m) => (
        <div key={m.id} className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow} id={`wc-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre aria-labelledby={`wc-msg-${m.id}`} className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]">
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
        Not tax advice. For employees anywhere in the UK. The figures assume your top rate covers the whole cost and was
        the same each year. Relief only gives back tax you paid, and HMRC decides the claim. Approved mileage rates: cars
        and vans 45p a mile to 2025/26 and 55p from 6 April 2026 for the first 10,000 business miles, then 25p; motorcycles
        24p; bicycles 20p. Self-employed? Costs go on your return as business expenses; this tool isn&rsquo;t for that.
      </p>

      <div className="mt-5 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>Your line, to keep</p>
        <p className="mt-2 text-base leading-relaxed text-[var(--foreground)]">{rule}</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <button type="button" onClick={async () => setCopied((await copyText(rule)) ? "line" : "no")} className={action}>
            {copied === "line" ? "Copied your line" : "Copy your line"}
          </button>
          <button type="button" onClick={async () => setCopied((await copyText(workCostsSummary(inp, read, today))) ? "all" : "no")} className={action}>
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
    { href: "/taxcode", label: "Is your tax code right?", note: "Once the claim goes through, the code should go up. Check it, and the rest of it." },
    { href: "/taxreturn", label: "Doing a Self Assessment return?", note: "What the January bill really is, and what to do if you can't pay it." },
    { href: "/uc", label: "On Universal Credit?", note: "Your take-home pay feeds the award. Here's how the months move." },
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
        <Link href="/writing/one-year-falls-off-each-april" className={link}>
          One year falls off each April
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function WorkCostsExample({ today }: { today: string }) {
  const ex = workCostsExample(today);
  const read = readWorkCosts(ex, today);
  if (!read) return null;
  const oldest = read.oldest;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Jo is a home care worker in England, on the basic rate. The agency&rsquo;s tunic goes in Jo&rsquo;s washing
        machine every night, and Jo drives about 6,000 miles a year between clients. The agency pays 25p a mile. Jo has
        never claimed anything, and assumed the 25p was all there was.
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{workCostsHeadline(ex, read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          HMRC&rsquo;s approved rate was 45p a mile, and 55p since April 2026. The 20p gap on 6,000 miles is £1,200 a year
          of cost the agency didn&rsquo;t cover, £1,800 now the gap is 30p. Add the £60 uniform flat rate, and at 20% that
          is {money(read.years[0].relief)} back for each past year and {money(read.thisYear)} for this one.{" "}
          {oldest ? <>The oldest year, {oldest.label}, closes on {letterDate(oldest.deadline)}. </> : null}
          One claim covers all five. Jo could also ask the agency to pay the new rate.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}job.
      </p>
    </div>
  );
}
