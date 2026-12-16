"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  BAND_1,
  BAND_2,
  BAND_3,
  BLANK_HEALTH,
  CONDITION_LABEL,
  EYE_LABEL,
  PPC_12,
  PPC_3,
  PPC_HRT,
  RX_ITEM,
  UC_LIMIT,
  UC_LIMIT_HIGHER,
  checksOf,
  healthBody,
  healthExample,
  healthHeadline,
  healthRule,
  healthSummary,
  isISODate,
  letterDate,
  messagesOf,
  money,
  parseHealthInputs,
  readHealth,
  remindersOf,
  stepsOf,
  tilesOf,
  todayISO,
  type Benefit,
  type Condition,
  type Course,
  type DateLine,
  type Dental,
  type Entitled,
  type Eye,
  type HealthInputs,
  type HealthRead,
  type LetterFor,
  type LetterKind,
  type Maternity,
  type Region,
  type Status,
  type YN,
} from "../data/healthcosts";

/**
 * Prescriptions, dentist and eye tests: do you pay, and what if a penalty
 * letter comes? (/healthcosts)
 *
 * Reads who pays what in England (prescriptions, dentist, sight tests,
 * glasses, hospital travel), the Universal Credit earnings line that changes
 * month by month, whether a prepayment certificate pays, and what to do with a
 * penalty charge notice. Writes the letters.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/healthcosts.ts` so it can be checked without a browser.
 */

const STORE_KEY = "healthcosts:v1";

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

function loadInputs(): HealthInputs {
  if (typeof window === "undefined") return BLANK_HEALTH;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseHealthInputs(JSON.parse(raw)) : BLANK_HEALTH;
  } catch {
    return BLANK_HEALTH;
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
        `UID:healthcosts-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/healthcosts`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "NHS charges")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "nhs-charges-dates.ics";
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

const CONDITION_OPTIONS = (Object.keys(CONDITION_LABEL) as Condition[]).map((id) => ({ id, label: CONDITION_LABEL[id] }));
const EYE_OPTIONS = (Object.keys(EYE_LABEL) as Eye[]).map((id) => ({ id, label: EYE_LABEL[id] }));

const YN_OPTIONS: { id: YN; label: string }[] = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

const digits = (v: string, n: number) => v.replace(/[^\d]/g, "").slice(0, n);
const pounds = (v: string) => v.replace(/[^\d.]/g, "").slice(0, 8);

export default function HealthClient() {
  const [inp, setInp] = useState<HealthInputs>(BLANK_HEALTH);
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

  const set = <K extends keyof HealthInputs>(k: K, v: HealthInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const toggle = <K extends "conditions" | "eyes">(k: K, v: HealthInputs[K][number]) =>
    setInp((prev) => {
      const list = prev[k] as string[];
      return { ...prev, [k]: list.includes(v) ? list.filter((x) => x !== v) : [...list, v] };
    });
  const read = useMemo(() => readHealth(inp), [inp]);
  const eng = inp.region === "eng";
  const ageN = parseInt(inp.age, 10);
  const ageKnown = Number.isFinite(ageN);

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
        {showExample ? <HealthExample today={today} /> : null}
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>You</p>
        <Question>Where do you get your prescriptions?</Question>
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
        {eng ? (
          <>
            <TextField
              id="hc-age"
              label="Your age (or the age of the person you're checking for)"
              value={inp.age}
              onChange={(v) => set("age", digits(v, 3))}
              placeholder="e.g. 42"
              kind="number"
            />
            {ageKnown && ageN >= 16 && ageN < 19 ? (
              <>
                <Question>In full-time education (school, college or sixth form)?</Question>
                <Chips<YN> label="Full-time education" value={inp.fte} onPick={(v) => set("fte", v)} options={YN_OPTIONS} />
              </>
            ) : null}
            {ageKnown && ageN >= 12 && ageN < 60 ? (
              <>
                <Question>Pregnant, or had a baby in the last 12 months?</Question>
                <Chips<Maternity>
                  label="Pregnancy"
                  value={inp.maternity}
                  onPick={(v) => set("maternity", v)}
                  cols={3}
                  options={[
                    { id: "no", label: "No" },
                    { id: "pregnant", label: "Pregnant" },
                    { id: "baby", label: "A baby (or a stillbirth) in the last 12 months" },
                  ]}
                />
              </>
            ) : null}
          </>
        ) : null}
      </div>

      {eng && ageKnown ? (
        <div className={card}>
          <p className={eyebrow}>Health and money</p>
          {ageN >= 16 && ageN < 60 ? (
            <>
              <Question>Do any of these apply? {optional}</Question>
              <MultiChips<Condition> label="Conditions" values={inp.conditions} options={CONDITION_OPTIONS} onToggle={(v) => toggle("conditions", v)} />
            </>
          ) : null}
          {(inp.conditions.length > 0 || inp.maternity === "pregnant" || inp.maternity === "baby") && ageN >= 16 && ageN < 60 ? (
            <>
              <Question>Do you have an in-date {inp.maternity === "pregnant" || inp.maternity === "baby" ? "maternity" : "medical"} exemption certificate (a card from the NHSBSA)?</Question>
              <Chips<YN> label="Certificate" value={inp.cert} onPick={(v) => set("cert", v)} options={YN_OPTIONS} />
            </>
          ) : null}
          {ageN >= 16 && ageN < 60 ? (
            <>
              <Question>For eye tests, do any of these apply? {optional}</Question>
              <MultiChips<Eye> label="Eyes" values={inp.eyes} options={EYE_OPTIONS} onToggle={(v) => toggle("eyes", v)} />
            </>
          ) : null}
          <Question>Benefits or a certificate (you or your partner)?</Question>
          <Chips<Benefit>
            label="Benefit"
            value={inp.benefit}
            onPick={(v) => set("benefit", v)}
            cols={1}
            options={[
              { id: "none", label: "None of these" },
              { id: "uc", label: "Universal Credit" },
              { id: "pc", label: "Pension Credit Guarantee Credit" },
              { id: "legacy", label: "Income-based JSA, income-related ESA or Income Support" },
              { id: "hc2", label: "An HC2 certificate (full help, from the Low Income Scheme)" },
              { id: "hc3", label: "An HC3 certificate (partial help)" },
            ]}
          />
          {inp.benefit === "uc" ? (
            <>
              <TextField
                id="hc-earn"
                label="Take-home pay in your last assessment period, in pounds (both of you, if you claim as a couple)"
                value={inp.earnings}
                onChange={(v) => set("earnings", pounds(v))}
                placeholder="e.g. 620"
                kind="number"
                hint={
                  <>
                    On your latest Universal Credit statement, in the online journal. If you had no earnings, enter 0. The
                    line is {money(UC_LIMIT)}, or {money(UC_LIMIT_HIGHER)} with the next answer.
                  </>
                }
              />
              <Question>Does your award include a child element, or limited capability for work (the health element)?</Question>
              <Chips<YN> label="Higher line" value={inp.higher} onPick={(v) => set("higher", v)} options={YN_OPTIONS} />
            </>
          ) : null}
        </div>
      ) : null}

      {eng && ageKnown && inp.benefit ? (
        <div className={card}>
          <p className={eyebrow}>What you need</p>
          <TextField
            id="hc-items"
            label="Prescription items a month"
            value={inp.items}
            onChange={(v) => set("items", digits(v, 2))}
            placeholder="e.g. 2"
            kind="number"
            hint={<>Each medicine on the form is an item. {money(RX_ITEM)} each in England in 2026/27. Enter 0 if none.</>}
          />
          {parseInt(inp.items, 10) > 0 ? (
            <>
              <Question>Ongoing, or a short course?</Question>
              <Chips<Course>
                label="Course"
                value={inp.course}
                onPick={(v) => set("course", v)}
                options={[
                  { id: "ongoing", label: "Ongoing, for the next year at least" },
                  { id: "short", label: "A few months" },
                ]}
              />
              {ageN >= 30 ? (
                <TextField
                  id="hc-hrt"
                  label={<>How many of those are HRT? {optional}</>}
                  value={inp.hrt}
                  onChange={(v) => set("hrt", digits(v, 2))}
                  placeholder="0"
                  kind="number"
                  hint={<>A {money(PPC_HRT)} certificate covers listed HRT medicines for a year.</>}
                />
              ) : null}
            </>
          ) : null}
          <Question>At the dentist?</Question>
          <Chips<Dental>
            label="Dentist"
            value={inp.dental}
            onPick={(v) => set("dental", v)}
            cols={1}
            options={[
              { id: "none", label: "Nothing planned" },
              { id: "band1", label: `A check-up (Band 1, ${money(BAND_1)})` },
              { id: "urgent", label: `Urgent: pain, swelling, a broken tooth (${money(BAND_1)})` },
              { id: "band2", label: `Fillings, a root canal or an extraction (Band 2, ${money(BAND_2)})` },
              { id: "band3", label: `A crown, dentures or a bridge (Band 3, ${money(BAND_3)})` },
              { id: "repair", label: "Something done in the last year has failed" },
              { id: "find", label: "I can't find an NHS dentist" },
            ]}
          />
          {inp.dental === "repair" || inp.dental === "find" ? (
            <TextField
              id="hc-dentist"
              label={<>{inp.dental === "repair" ? "The dental practice" : "Your area"}, for the letter {optional}</>}
              value={inp.dentist}
              onChange={(v) => set("dentist", v)}
              placeholder={inp.dental === "repair" ? "e.g. High Street Dental" : ""}
            />
          ) : null}
        </div>
      ) : null}

      {eng && ageKnown && inp.benefit ? (
        <div className={card}>
          <p className={eyebrow}>A letter</p>
          <Question>Have you had a letter from the NHS Business Services Authority about a charge?</Question>
          <Chips<YN> label="Letter" value={inp.letter} onPick={(v) => set("letter", v)} options={YN_OPTIONS} />
          {inp.letter === "yes" ? (
            <>
              <Question>What kind?</Question>
              <Chips<LetterKind>
                label="Kind"
                value={inp.letterKind}
                onPick={(v) => set("letterKind", v)}
                cols={1}
                options={[
                  { id: "pcn", label: "A penalty charge notice: the charge plus a penalty" },
                  { id: "check", label: "A letter asking me to prove I was entitled" },
                ]}
              />
              <Question>About what?</Question>
              <Chips<LetterFor>
                label="About"
                value={inp.letterFor}
                onPick={(v) => set("letterFor", v)}
                cols={3}
                options={[
                  { id: "rx", label: "A prescription" },
                  { id: "dental", label: "Dental treatment" },
                  { id: "eyes", label: "A sight test or glasses" },
                ]}
              />
              <TextField id="hc-lon" label="The date on the letter" value={inp.letterOn} onChange={(v) => set("letterOn", v)} placeholder="" kind="date" />
              <TextField
                id="hc-claimed"
                label={<>The date of the prescription or treatment it&rsquo;s about {optional}</>}
                value={inp.claimedOn}
                onChange={(v) => set("claimedOn", v)}
                placeholder=""
                kind="date"
              />
              <TextField
                id="hc-charge"
                label={<>The original charge on the letter, in pounds {optional}</>}
                value={inp.charge}
                onChange={(v) => set("charge", pounds(v))}
                placeholder="e.g. 9.90"
                kind="number"
                hint="Not the penalty: the charge you'd have paid at the counter."
              />
              <Question>On that date, were you entitled to it free?</Question>
              <Chips<Entitled>
                label="Entitled"
                value={inp.entitled}
                onPick={(v) => set("entitled", v)}
                cols={3}
                options={[
                  { id: "yes", label: "Yes, and I can show it" },
                  { id: "no", label: "No, I got it wrong" },
                  { id: "unsure", label: "I'm not sure" },
                ]}
              />
              <TextField id="hc-ref" label={<>The reference on the letter {optional}</>} value={inp.reference} onChange={(v) => set("reference", v)} placeholder="For the letter" />
            </>
          ) : null}
          {read?.needsCert === "medex" ? (
            <TextField id="hc-gp" label={<>Your GP practice, for the letter {optional}</>} value={inp.gp} onChange={(v) => set("gp", v)} placeholder="e.g. Riverside Surgery" />
          ) : null}
        </div>
      ) : null}

      <AnnounceAnswer message={read && (read.region !== "eng" || inp.benefit) ? healthHeadline(read) : null} />
      {read && (read.region !== "eng" || inp.benefit) ? (
        <ReadBlock read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say where you get prescriptions{eng ? ", your age, and any benefit" : ""}. The read appears: what you pay for
            prescriptions, the dentist, eye tests, glasses and hospital travel, whether a prepayment certificate pays, and
            what to do with a penalty letter.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_HEALTH)} />
    </div>
  );
}

const STATUS_WORD: Record<Status, string> = { free: "Free", pay: "You pay", partial: "Part", check: "Check", na: "" };
const STATUS_CLS: Record<Status, string> = {
  free: "border-[var(--accent)] bg-[var(--accent)] text-[var(--background)]",
  partial: "border-[var(--accent)] text-[var(--accent)]",
  check: "border-[var(--accent)] text-[var(--accent)]",
  pay: "border-[var(--border)] text-[var(--muted)]",
  na: "",
};

function Rows({ read }: { read: HealthRead }) {
  if (!read.rows.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>What you pay</p>
      <ul className="mt-3 divide-y divide-[var(--border)]">
        {read.rows.map((r) => (
          <li key={r.id} className="py-3">
            <div className="flex items-start justify-between gap-3">
              <span className="text-sm font-medium text-[var(--foreground)]">
                {r.label}
                <span className="block text-xs font-normal text-[var(--muted)] tabular-nums">{r.value}</span>
              </span>
              <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[0.7rem] uppercase tracking-wider ${STATUS_CLS[r.status]}`}>
                {STATUS_WORD[r.status]}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[var(--muted)] leading-relaxed">{r.why}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Tiles({ read }: { read: HealthRead }) {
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

function ReadBlock({ read, today }: { read: HealthRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = healthRule(read);
  const msgs = messagesOf(read);
  const reminders = remindersOf(read, today);
  const steps = stepsOf(read);
  const checks = checksOf(read);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{healthHeadline(read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{healthBody(read)}</p>

      <Tiles read={read} />
      <Rows read={read} />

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
          <p className={eyebrow} id={`hc-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre
            aria-labelledby={`hc-msg-${m.id}`}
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
        From what you entered, with the 2026/27 NHS charges in England: {money(RX_ITEM)} an item, prepayment certificates
        at {money(PPC_3)} (3 months), {money(PPC_12)} (12 months) and {money(PPC_HRT)} (HRT), dental bands at{" "}
        {money(BAND_1)}, {money(BAND_2)} and {money(BAND_3)}. Not medical, legal or financial advice. Before you tick,
        the NHS&rsquo;s own eligibility checker is at nhs.uk/check-if-you-can-get-help-with-health-costs.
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
            onClick={async () => setCopied((await copyText(healthSummary(read, today))) ? "all" : "no")}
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
      href: "/unlocks",
      label: "On Universal Credit?",
      note: "What else it unlocks: social tariffs, Healthy Start, help with school costs, and which ones you have to ask for.",
    },
    {
      href: "/waiting",
      label: "Waiting for hospital treatment?",
      note: "Choose the hospital at the referral, and ask to be moved after 18 weeks.",
    },
    {
      href: "/collector",
      label: "The penalty went to a debt collector?",
      note: "What a collector can and can't do, and the letter to send.",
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
        <Link href="/writing/the-box-on-the-back-of-the-form" className={link}>
          The box on the back of the form
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function HealthExample({ today }: { today: string }) {
  const inp = healthExample(today);
  const read = readHealth(inp);
  const before = readHealth({ ...inp, letter: "", entitled: "", charge: "", letterOn: "", claimedOn: "" });
  if (!read || !before) return null;
  const ppc = before.plans.find((p) => p.id === "ppc12");
  const item = before.plans.find((p) => p.id === "item");
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Sam is 34, works part-time, and gets Universal Credit with a child element, so the line is{" "}
        {money(UC_LIMIT_HIGHER)}. Sam has two inhalers a month and has always ticked the Universal Credit box. One month,
        Christmas shifts took take-home pay to {money(1010)}. Nobody at the pharmacy asked, and the next month&rsquo;s
        tick was false. Now a penalty notice has arrived, dated {letterDate(inp.letterOn)}.
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{healthHeadline(read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          Two items at {money(RX_ITEM)} is {money(read.chargeN ?? 0)}; the penalty is five times that,{" "}
          {money(read.penalty ?? 0)}. After {letterDate(read.surchargeOn)}{" "}it grows by {money(read.surcharge ?? 0)}. Sam
          sets up a Direct Debit for the {money((read.chargeN ?? 0) + (read.penalty ?? 0))}{" "}before then, and writes to
          ask for the penalty to be waived, explaining the one month.
        </p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          Then the part that stops it happening again. Read without the letter, Sam&rsquo;s month says: &ldquo;
          {healthHeadline(before)}&rdquo;. And a 12-month prepayment certificate costs {money(ppc?.cost ?? PPC_12)}{" "}
          against {money(item?.cost ?? 0)}{" "}a year if every month were over the line. It pays for itself if about{" "}
          {Math.ceil(PPC_12 / (2 * RX_ITEM))}{" "}of Sam&rsquo;s months a year are over; fewer than that, and the cheaper
          habit is to open each statement before ticking. Either way, the box stops being a guess.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}situation.
      </p>
    </div>
  );
}
