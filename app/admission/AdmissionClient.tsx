"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  BLANK_ADMISSION,
  BLANK_DETAIL,
  MISTAKE_LABEL,
  REASON_LABEL,
  STRENGTH_LABEL,
  YEAR_LABEL,
  admissionBody,
  admissionExample,
  admissionHeadline,
  admissionRule,
  admissionSummary,
  checksOf,
  isISODate,
  letterDate,
  messagesOf,
  parseAdmissionInputs,
  readAdmission,
  remindersOf,
  stepsOf,
  tilesOf,
  todayISO,
  type AdmissionInputs,
  type AdmissionRead,
  type DateLine,
  type Mistake,
  type Reason,
  type ReasonDetail,
  type Region,
  type Round,
  type SchoolType,
  type Stage,
  type Strength,
  type Year,
  type YNU,
} from "../data/admission";

/**
 * Refused a school place: can you win the appeal, and what do you write? (/admission)
 *
 * Reads a school admission appeal in England: which test the panel applies
 * (two-stage, or the narrow infant class size grounds), the dates in school
 * days, whether there's a mistake to check first, and each reason tested
 * against the panel's real question: why this school, and not the offered one?
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/admission.ts` so it can be checked without a browser.
 */

const STORE_KEY = "admission:v1";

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

function loadInputs(): AdmissionInputs {
  if (typeof window === "undefined") return BLANK_ADMISSION;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseAdmissionInputs(JSON.parse(raw)) : BLANK_ADMISSION;
  } catch {
    return BLANK_ADMISSION;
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
        `UID:admission-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/admission`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "School place appeal")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "school-appeal-dates.ics";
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

const YEAR_OPTIONS = opts<Exclude<Year, "">>(YEAR_LABEL);
const MISTAKE_OPTIONS = opts<Mistake>(MISTAKE_LABEL);
const REASON_OPTIONS = opts<Reason>(REASON_LABEL);
const YN = (unsure: string): { id: YNU; label: string }[] => [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
  { id: "unsure", label: unsure },
];

const REASON_PROMPT: Record<Reason, string> = {
  medical: "e.g. Asthma that's worse on long bus journeys; the consultant says a short walk to school matters.",
  sen: "e.g. Dyslexia; this school has a literacy base with a specialist teacher.",
  wellbeing: "e.g. Bullied for two years by children going to the offered school (the head's letter says so).",
  sibling: "e.g. Their brother is in Year 9 there and walks them in.",
  travel: "e.g. The offered school is two buses and 55 minutes each way.",
  curriculum: "e.g. Triple science / Latin / the music specialism, which they've studied for four years.",
  faith: "e.g. A Catholic school; we worship at the parish church.",
  practical: "e.g. We both start work at 8.",
  quality: "e.g. It's rated outstanding.",
};

export default function AdmissionClient() {
  const [inp, setInp] = useState<AdmissionInputs>(BLANK_ADMISSION);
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

  const set = <K extends keyof AdmissionInputs>(k: K, v: AdmissionInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const toggle = <K extends "mistakes" | "reasons">(k: K, v: AdmissionInputs[K][number]) =>
    setInp((prev) => {
      const list = prev[k] as string[];
      return { ...prev, [k]: list.includes(v) ? list.filter((x) => x !== v) : [...list, v] };
    });
  const setDetail = (id: Reason, patch: Partial<ReasonDetail>) =>
    setInp((prev) => ({ ...prev, details: { ...prev.details, [id]: { ...BLANK_DETAIL, ...prev.details[id], ...patch } } }));
  const read = useMemo(() => readAdmission(inp, today), [inp, today]);
  const eng = inp.region === "eng";
  const infant = inp.year === "reception" || inp.year === "infant";
  const icsOn = infant && inp.ics !== "no";
  const st = inp.stage;
  const open = st === "refused" || st === "lodged";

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
        {showExample ? <AdmissionExample today={today} /> : null}
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>Where you are</p>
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
        {eng ? (
          <>
            <Question>Which year is the place for?</Question>
            <Chips<Year> label="Year group" value={inp.year} onPick={(v) => set("year", v)} options={YEAR_OPTIONS} cols={1} />
            {infant ? (
              <>
                <Question>Does the refusal say the class would go over 30 (the infant class size limit)?</Question>
                <Chips<YNU> label="Infant class size" value={inp.ics} onPick={(v) => set("ics", v)} options={YN("Not sure")} cols={3} />
                <p className={hintCls}>
                  Most Reception to Year 2 refusals are. If you&rsquo;re not sure, the tool assumes it is, because the rules are
                  narrower.
                </p>
              </>
            ) : null}
            <Question>Is it for a starting year (applied by the national deadline) or a move during the year?</Question>
            <Chips<Round>
              label="Round"
              value={inp.round}
              onPick={(v) => set("round", v)}
              options={[
                { id: "main", label: "Starting school, or moving up (offer day)" },
                { id: "inyear", label: "A move during the school year (in-year)" },
              ]}
            />
            <Question>Where have you got to?</Question>
            <Chips<Stage>
              label="Stage"
              value={inp.stage}
              onPick={(v) => set("stage", v)}
              options={[
                { id: "refused", label: "Refused; not appealed yet" },
                { id: "lodged", label: "Appeal lodged, waiting for the hearing" },
                { id: "lost", label: "The appeal was heard and we lost" },
                { id: "won", label: "We won" },
              ]}
            />
          </>
        ) : null}
      </div>

      {eng && inp.year && st ? (
        <div className={card}>
          <p className={eyebrow}>Your child</p>
          <Question>Do they have an EHC plan (education, health and care plan)?</Question>
          <Chips<YNU> label="EHC plan" value={inp.ehcp} onPick={(v) => set("ehcp", v)} options={YN("Being assessed")} cols={3} />
          {inp.ehcp !== "yes" ? (
            <>
              <Question>Are they looked after, or were they (adopted from care, a special guardianship or child arrangements order)?</Question>
              <Chips<YNU> label="Looked after" value={inp.lookedAfter} onPick={(v) => set("lookedAfter", v)} options={YN("Not sure")} cols={3} />
              <Question>Is it a grammar or selective school?</Question>
              <Chips<YNU> label="Selective" value={inp.selective} onPick={(v) => set("selective", v)} options={YN("Partly")} cols={3} />
            </>
          ) : null}
          <TextField id="adm-child" label={<>Their first name {optional}</>} value={inp.child} onChange={(v) => set("child", v)} placeholder="For the letters" />
          <TextField id="adm-wanted" label={<>The school you want {optional}</>} value={inp.wanted} onChange={(v) => set("wanted", v)} placeholder="e.g. Hillcrest Academy" />
          <TextField id="adm-offered" label={<>The school you were offered {optional}</>} value={inp.offered} onChange={(v) => set("offered", v)} placeholder="Leave blank if none" />
          {st === "lost" || st === "lodged" ? (
            <>
              <Question>What kind of school is the one you want?</Question>
              <Chips<SchoolType>
                label="School type"
                value={inp.schoolType}
                onPick={(v) => set("schoolType", v)}
                cols={3}
                options={[
                  { id: "academy", label: "Academy or free school" },
                  { id: "maintained", label: "Council school (community, voluntary, foundation)" },
                  { id: "unsure", label: "Not sure" },
                ]}
              />
              <p className={hintCls}>It decides who hears a complaint about the hearing. Get Information About Schools on gov.uk says which.</p>
            </>
          ) : null}
        </div>
      ) : null}

      {eng && inp.year && st && inp.ehcp !== "yes" && st !== "won" ? (
        <div className={card}>
          <p className={eyebrow}>The dates</p>
          {open ? (
            <>
              <TextField
                id="adm-refused"
                label="When were you told?"
                value={inp.refusedOn}
                onChange={(v) => set("refusedOn", v)}
                placeholder=""
                kind="date"
                hint="Offer day, or the date of the refusal letter. The deadline must be at least 20 school days after it."
              />
              <TextField
                id="adm-deadline"
                label={<>The appeal deadline in the letter {optional}</>}
                value={inp.deadlineOn}
                onChange={(v) => set("deadlineOn", v)}
                placeholder=""
                kind="date"
              />
            </>
          ) : null}
          {st === "lodged" || (st === "refused" && inp.round === "inyear") ? (
            <TextField
              id="adm-lodged"
              label={<>When you lodged the appeal {optional}</>}
              value={inp.lodgedOn}
              onChange={(v) => set("lodgedOn", v)}
              placeholder=""
              kind="date"
              hint={inp.round === "inyear" ? "In-year appeals are heard within 30 school days of being lodged." : undefined}
            />
          ) : null}
          {st === "lodged" || st === "lost" ? (
            <TextField
              id="adm-hearing"
              label={<>The hearing date {optional}</>}
              value={inp.hearingOn}
              onChange={(v) => set("hearingOn", v)}
              placeholder=""
              kind="date"
            />
          ) : null}
          {st === "lost" ? (
            <TextField
              id="adm-decision"
              label="The date of the decision letter"
              value={inp.decisionOn}
              onChange={(v) => set("decisionOn", v)}
              placeholder=""
              kind="date"
            />
          ) : null}
          {open ? (
            <>
              <p className={`${hintCls} mt-5`}>
                School days skip weekends and bank holidays. Add the Easter or half-term holiday so the count skips it too.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                <TextField id="adm-h1f" label={<>Holiday starts {optional}</>} value={inp.hol1From} onChange={(v) => set("hol1From", v)} placeholder="" kind="date" />
                <TextField id="adm-h1t" label={<>Holiday ends (last day off) {optional}</>} value={inp.hol1To} onChange={(v) => set("hol1To", v)} placeholder="" kind="date" />
              </div>
            </>
          ) : null}
        </div>
      ) : null}

      {eng && inp.year && open && inp.ehcp !== "yes" ? (
        <div className={card}>
          <p className={eyebrow}>Did they get it wrong?</p>
          <Question>Tick anything that might be a mistake {optional}</Question>
          <MultiChips<Mistake> label="Mistakes" values={inp.mistakes} options={MISTAKE_OPTIONS} onToggle={(v) => toggle("mistakes", v)} />
          {inp.mistakes.length ? (
            <div className="mt-5">
              <label htmlFor="adm-mnote" className="block text-sm text-[var(--foreground)] mb-2">
                Their figure and yours {optional}
              </label>
              <textarea
                id="adm-mnote"
                rows={3}
                value={inp.mistakeNote}
                onChange={(e) => set("mistakeNote", e.target.value)}
                placeholder="e.g. They used 1.42 miles. Measured from our front door to the main gate it's 1.31, and the last child offered lived 1.36 miles away."
                className={inputClass}
              />
            </div>
          ) : null}
          <p className={hintCls}>
            A mistake in how the rules were applied can win the appeal before any reasons are weighed. It&rsquo;s the
            strongest ground there is, and in Reception to Year 2 almost the only one.
          </p>
        </div>
      ) : null}

      {eng && inp.year && open && inp.ehcp !== "yes" ? (
        <div className={card}>
          <p className={eyebrow}>Your reasons</p>
          {icsOn ? (
            <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
              In an infant class size appeal the panel can&rsquo;t weigh personal reasons. You can still list them, and
              the read will say how each can (or can&rsquo;t) be used.
            </p>
          ) : null}
          <Question>Why do you want this school? Tick all that apply</Question>
          <MultiChips<Reason> label="Reasons" values={inp.reasons} options={REASON_OPTIONS} onToggle={(v) => toggle("reasons", v)} />
          {inp.reasons.map((id) => {
            const d = inp.details[id] ?? BLANK_DETAIL;
            return (
              <div key={id} className="mt-5 rounded-lg border border-[var(--border)] p-4">
                <p className="text-sm font-medium text-[var(--foreground)]">{REASON_LABEL[id]}</p>
                <label htmlFor={`adm-r-${id}`} className="mt-3 block text-sm text-[var(--foreground)] mb-2">
                  What does your child need, and what does this school have that meets it?
                </label>
                <textarea
                  id={`adm-r-${id}`}
                  rows={3}
                  value={d.what}
                  onChange={(e) => setDetail(id, { what: e.target.value })}
                  placeholder={REASON_PROMPT[id]}
                  className={inputClass}
                />
                {!icsOn && id !== "quality" ? (
                  <>
                    <Question>Could the offered school meet this just as well?</Question>
                    <Chips<YNU> label="Same at the offered school" value={d.same} onPick={(v) => setDetail(id, { same: v })} options={YN("Not sure")} cols={3} />
                    <Question>Do you have it in writing (a report, a letter, a map, the school&rsquo;s own page)?</Question>
                    <Chips<YNU> label="Proof" value={d.proof} onPick={(v) => setDetail(id, { proof: v })} options={YN("Could get it")} cols={3} />
                  </>
                ) : null}
              </div>
            );
          })}
        </div>
      ) : null}

      <AnnounceAnswer message={read ? admissionHeadline(read) : null} />
      {read ? (
        <ReadBlock read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say where the school is, which year the place is for and where you&rsquo;ve got to. The read appears: which
            test the panel applies, the dates, each reason tested, and the letters.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_ADMISSION)} />
    </div>
  );
}

const STRENGTH_CLS: Record<Strength, string> = {
  strong: "border-[var(--accent)] bg-[var(--accent)] text-[var(--background)]",
  fair: "border-[var(--accent)] text-[var(--accent)]",
  weak: "border-[var(--border)] text-[var(--muted)]",
  none: "border-[var(--border)] text-[var(--muted)] line-through",
  barred: "border-[var(--border)] text-[var(--muted)]",
};

function Reasons({ read }: { read: AdmissionRead }) {
  if (!read.reasons.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>{read.ics ? "Your reasons, and this kind of appeal" : "Your reasons, tested: why this school, not the offered one?"}</p>
      <ol className="mt-3 divide-y divide-[var(--border)]">
        {read.reasons.map((x) => (
          <li key={x.id} className="py-3">
            <div className="flex items-start justify-between gap-3">
              <span className="text-sm font-medium text-[var(--foreground)]">{x.head}</span>
              <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[0.7rem] uppercase tracking-wider ${STRENGTH_CLS[x.strength]}`}>
                {STRENGTH_LABEL[x.strength]}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[var(--muted)] leading-relaxed">{x.why}</p>
            {x.strength !== "barred" && x.strength !== "none" ? (
              <details className="mt-1.5">
                <summary className="text-xs text-[var(--accent)] cursor-pointer">What makes it stronger</summary>
                <p className="mt-1.5 text-sm text-[var(--muted)] leading-relaxed">{x.proof}</p>
              </details>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Tiles({ read, today }: { read: AdmissionRead; today: string }) {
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

function ReadBlock({ read, today }: { read: AdmissionRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = admissionRule(read);
  const msgs = messagesOf(read);
  const reminders = remindersOf(read, today);
  const steps = stepsOf(read);
  const checks = checksOf(read);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{admissionHeadline(read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{admissionBody(read)}</p>

      <Tiles read={read} today={today} />
      <Reasons read={read} />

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
          <p className={eyebrow} id={`adm-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre
            aria-labelledby={`adm-msg-${m.id}`}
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
            {checks.map((c) =>
              c.startsWith("–") ? (
                <li key={c} className="list-none -ml-1 text-[var(--muted)]">
                  {c}
                </li>
              ) : (
                <li key={c}>{c}</li>
              ),
            )}
          </ul>
        </div>
      ) : null}

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        From what you entered, with the School Admission Appeals Code 2022 for England, which covers council schools,
        academies and free schools. Independent schools set their own terms. Not legal advice. Free help: Coram Child Law
        Advice, and your council&rsquo;s admissions team will explain how it measured and ranked.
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
            onClick={async () => setCopied((await copyText(admissionSummary(read, today))) ? "all" : "no")}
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

function Handoffs() {
  const list = [
    {
      href: "/transport",
      label: "The offered school is a long way off?",
      note: "Free school transport is a legal duty past the walking distance (2 miles under 8, 3 miles from 8), or on an unsafe route.",
    },
    {
      href: "/ehcp",
      label: "Needs more support than a school gives without a plan?",
      note: "Ask the council for an EHC needs assessment yourself. With a plan, the plan names the school.",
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
        <Link href="/writing/why-this-school-not-school" className={link}>
          Why this school, not school
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function AdmissionExample({ today }: { today: string }) {
  const inp = admissionExample(today);
  const read = readAdmission(inp, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Jordan is 10, has dyslexia, and was refused a Year 7 place at Hillcrest Academy, a 25-minute walk from home.
        The offer, on national offer day ({letterDate(inp.refusedOn)}), was Northgate: two buses and 55 minutes each way. Jordan&rsquo;s
        parent had four reasons ready: the dyslexia support, the journey, that Jordan&rsquo;s friends are going to
        Hillcrest, and that Hillcrest is rated outstanding.
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{admissionHeadline(read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          The panel&rsquo;s question isn&rsquo;t &ldquo;is Hillcrest good?&rdquo; but &ldquo;why does Jordan need
          Hillcrest rather than Northgate?&rdquo; Put each reason through that. The literacy base exists at Hillcrest and
          not at Northgate, and there&rsquo;s an educational psychologist&rsquo;s report: strong. The journey is a real
          difference: fair, stronger with a printed route and times. Friends could be made at Northgate too, and nothing
          is in writing: weak. &ldquo;Outstanding&rdquo; carries no weight, because every school is expected to teach
          Jordan well.
        </p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          So the statement leads with the literacy base and the journey, with documents behind each, and leaves the other
          two out. Two reasons, both answering the question, beat four that mostly don&rsquo;t. The deadline in the letter
          can&rsquo;t be earlier than {letterDate(read.deadline)}.
        </p>
      </div>
      <Reasons read={read} />
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}situation.
      </p>
    </div>
  );
}
