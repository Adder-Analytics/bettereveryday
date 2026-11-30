"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  AA_HIGHER,
  AA_LOWER,
  BLANK_CARE,
  FNC_ENGLAND,
  NEEDS,
  RULES,
  SCOT_NURSING,
  SCOT_PERSONAL,
  careBody,
  careExample,
  careHeadline,
  careRule,
  careSummary,
  checksOf,
  isISODate,
  keepList,
  letterDate,
  messagesOf,
  money,
  parseCareInputs,
  pounds2,
  readCare,
  remindersOf,
  spanText,
  stepsOf,
  tilesOf,
  todayISO,
  type Aa,
  type CareInputs,
  type CareRead,
  type DateLine,
  type Home,
  type Kind,
  type Lives,
  type Need,
  type Stage,
  type Stay,
  type Where,
  type YesNo,
} from "../data/carehome";

/**
 * Paying for a care home: who should pay, and how long does the money last?
 * (/carehome)
 *
 * Asks the health question before the money one (NHS Continuing Healthcare,
 * NHS-funded nursing care, Scotland's free personal care), then whether the
 * home counts at all, then how long the counted money lasts and when to tell
 * the council. Writes the letters.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/carehome.ts` so it can be checked without a browser.
 */

const STORE_KEY = "carehome:v1";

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

function loadInputs(): CareInputs {
  if (typeof window === "undefined") return BLANK_CARE;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseCareInputs(JSON.parse(raw)) : BLANK_CARE;
  } catch {
    return BLANK_CARE;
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
        `UID:carehome-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/carehome`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Care home fees")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "care-home-dates.ics";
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

function MoneyField({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
  suffix,
}: {
  id: string;
  label: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  hint?: React.ReactNode;
  suffix?: string;
}) {
  return (
    <div className="mt-5">
      <label htmlFor={id} className="block text-sm text-[var(--foreground)] mb-2">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <span className="text-[var(--muted)]">£</span>
        <input
          id={id}
          type="text"
          inputMode="decimal"
          value={value}
          maxLength={12}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={inputClass}
        />
        {suffix ? <span className="shrink-0 text-sm text-[var(--muted)]">{suffix}</span> : null}
      </div>
      {hint ? <p className={hintCls}>{hint}</p> : null}
    </div>
  );
}

const optional = <span className="text-[var(--muted)]">(optional)</span>;

const LIVES_OPTIONS: { id: Lives; label: string }[] = [
  { id: "partner", label: "A husband, wife or partner" },
  { id: "relative", label: "A relative aged 60+, or disabled" },
  { id: "child", label: "A child under 18 they look after" },
  { id: "other", label: "Someone else (a carer, a younger relative)" },
  { id: "nobody", label: "Nobody" },
];

export default function CareHomeClient() {
  const [inp, setInp] = useState<CareInputs>(BLANK_CARE);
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

  const set = <K extends keyof CareInputs>(k: K, v: CareInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const toggleNeed = (n: Need) =>
    setInp((prev) => ({ ...prev, needs: prev.needs.includes(n) ? prev.needs.filter((x) => x !== n) : [...prev.needs, n] }));
  const toggleLives = (l: Lives) =>
    setInp((prev) => {
      if (l === "nobody") return { ...prev, lives: prev.lives.includes("nobody") ? [] : ["nobody"] };
      const rest = prev.lives.filter((x) => x !== "nobody");
      return { ...prev, lives: rest.includes(l) ? rest.filter((x) => x !== l) : [...rest, l] };
    });
  const read = useMemo(() => readCare(inp, today), [inp, today]);
  const you = inp.self;
  const they = you ? "you" : "they";
  const rules = inp.where ? RULES[inp.where] : null;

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
        {showExample ? <CareExample today={today} /> : null}
      </div>

      {/* ---- Who and where ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>Who and where</p>
        <p className="mt-3 text-sm text-[var(--foreground)] mb-2">Who is the care for?</p>
        <Chips<"self" | "other">
          label="Who"
          value={inp.self ? "self" : "other"}
          onPick={(v) => set("self", v === "self")}
          options={[
            { id: "other", label: "A parent, partner or relative" },
            { id: "self", label: "Me" },
          ]}
        />
        {!you ? (
          <div className="mt-5">
            <label htmlFor="ch-name" className="block text-sm text-[var(--foreground)] mb-2">
              What do you call them? {optional}
            </label>
            <input
              id="ch-name"
              type="text"
              value={inp.name}
              maxLength={30}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Mum"
              className={inputClass}
            />
          </div>
        ) : null}

        <Question>Where {you ? "do you" : "do they"} live?</Question>
        <Chips<Where>
          label="Where"
          value={inp.where}
          onPick={(v) => set("where", v)}
          options={[
            { id: "england", label: "England" },
            { id: "wales", label: "Wales" },
            { id: "scotland", label: "Scotland" },
            { id: "ni", label: "Northern Ireland" },
          ]}
        />

        <Question>Where {you ? "are you" : "are they"} now?</Question>
        <Chips<Stage>
          label="Now"
          value={inp.stage}
          onPick={(v) => set("stage", v)}
          cols={1}
          options={[
            { id: "hospital", label: "In hospital, and a care home is being talked about" },
            { id: "home", label: "At home, but managing less and less" },
            { id: "carehome", label: "Already in a care home" },
          ]}
        />

        <Question>What kind of home?</Question>
        <Chips<Kind>
          label="Kind of home"
          value={inp.kind}
          onPick={(v) => set("kind", v)}
          cols={3}
          options={[
            { id: "residential", label: "Residential" },
            { id: "nursing", label: "Nursing" },
            { id: "unsure", label: "Not sure" },
          ]}
        />
        <p className={hintCls}>A nursing home has a registered nurse on duty day and night.</p>

        <Question>Is the move meant to be permanent?</Question>
        <Chips<Stay>
          label="Permanent"
          value={inp.stay}
          onPick={(v) => set("stay", v)}
          cols={3}
          options={[
            { id: "permanent", label: "Yes" },
            { id: "trial", label: "A trial first" },
            { id: "temporary", label: "No, respite" },
          ]}
        />
      </div>

      {/* ---- Health ---- */}
      <div className={card}>
        <p className={eyebrow}>Health needs, before money</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          Tick any that are true most days. This decides whether to ask the NHS to pay, which comes before any means test.
        </p>
        <div role="group" aria-label="Health needs" className="mt-3 grid grid-cols-1 gap-2">
          {NEEDS.map((n) => {
            const on = inp.needs.includes(n.id);
            return (
              <button
                key={n.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggleNeed(n.id)}
                className={`${chipBase} ${on ? chipOn : chipOff}`}
              >
                <span className="block">{n.label}</span>
                <span className="block text-xs font-normal text-[var(--muted)]">{n.hint}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ---- Money ---- */}
      <div className={card}>
        <p className={eyebrow}>The money</p>
        <MoneyField
          id="ch-savings"
          label={`Savings and investments in ${you ? "your" : "their"} name`}
          value={inp.savings}
          onChange={(v) => set("savings", v)}
          placeholder="40000"
          hint="Include half of any joint account. Leave out the home; that comes next. Put 0 if there's none."
        />
        <MoneyField
          id="ch-income"
          label="Weekly income"
          value={inp.income}
          onChange={(v) => set("income", v)}
          placeholder="300"
          suffix="a week"
          hint="State Pension, other pensions, anything else, before Attendance Allowance. Monthly × 12 ÷ 52."
        />
        <Question>Attendance Allowance (or PIP daily living)?</Question>
        <Chips<Aa>
          label="Attendance Allowance"
          value={inp.aa}
          onPick={(v) => set("aa", v)}
          cols={3}
          options={[
            { id: "higher", label: `Higher (${pounds2(AA_HIGHER)})` },
            { id: "lower", label: `Lower (${pounds2(AA_LOWER)})` },
            { id: "none", label: "No, or not sure" },
          ]}
        />
        <MoneyField
          id="ch-fee"
          label={<>The home&rsquo;s weekly fee {optional}</>}
          value={inp.fee}
          onChange={(v) => set("fee", v)}
          placeholder="1200"
          suffix="a week"
          hint="What the home quotes. Without it the read shows the rules but not how long the money lasts."
        />
        <MoneyField
          id="ch-rate"
          label={<>The council&rsquo;s usual rate for that kind of home {optional}</>}
          value={inp.councilRate}
          onChange={(v) => set("councilRate", v)}
          placeholder="950"
          suffix="a week"
          hint="Ask the council or the home. It shows whether a top-up would be needed once the council pays."
        />
      </div>

      {/* ---- Home ---- */}
      <div className={card}>
        <p className={eyebrow}>The home</p>
        <p className="mt-3 text-sm text-[var(--foreground)] mb-2">Do {they} own {you ? "your" : "their"} home, or a share of it?</p>
        <Chips<Home>
          label="Owns a home"
          value={inp.home}
          onPick={(v) => set("home", v)}
          options={[
            { id: "owns", label: "Yes" },
            { id: "none", label: "No: renting, or living with family" },
          ]}
        />
        {inp.home === "owns" ? (
          <>
            <MoneyField
              id="ch-homevalue"
              label={`${you ? "Your" : "Their"} share of its value`}
              value={inp.homeValue}
              onChange={(v) => set("homeValue", v)}
              placeholder="250000"
              hint="Less anything still owed on it."
            />
            <Question>Who will still live there?</Question>
            <div role="group" aria-label="Who lives there" className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {LIVES_OPTIONS.map((o) => {
                const on = inp.lives.includes(o.id);
                return (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleLives(o.id)}
                    className={`${chipBase} ${on ? chipOn : chipOff}`}
                  >
                    {o.label}
                  </button>
                );
              })}
            </div>
            {(inp.where === "england" || inp.where === "wales") && inp.stay === "permanent" && inp.lives.includes("nobody") ? (
              <div className="mt-5">
                <label htmlFor="ch-move" className="block text-sm text-[var(--foreground)] mb-2">
                  The date of the permanent move {optional}
                </label>
                <input
                  id="ch-move"
                  type="date"
                  value={inp.moveDate}
                  onChange={(e) => set("moveDate", e.target.value)}
                  className={inputClass}
                />
                <p className={hintCls}>The home is ignored for the first 12 weeks; this dates when that ends.</p>
              </div>
            ) : null}
          </>
        ) : null}

        <Question>Have {they} given away money or property in the last few years?</Question>
        <Chips<YesNo>
          label="Gifts"
          value={inp.gifts}
          onPick={(v) => set("gifts", v)}
          options={[
            { id: "no", label: "No" },
            { id: "yes", label: "Yes" },
          ]}
        />
        {!you ? (
          <>
            <Question>Is there a registered power of attorney for their money?</Question>
            <Chips<YesNo>
              label="Power of attorney"
              value={inp.lpa}
              onPick={(v) => set("lpa", v)}
              options={[
                { id: "yes", label: "Yes" },
                { id: "no", label: "No, or not sure" },
              ]}
            />
          </>
        ) : null}
      </div>

      <AnnounceAnswer message={read ? careHeadline(read) : null} />
      {read ? (
        <ReadBlock read={read} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say where {they} live, where {they}{" "}are now, the savings and whether there&rsquo;s a home. The read appears:
            whether to ask the NHS first, whether the home counts, how long the money lasts, when to tell the council, and
            the letters.
            {rules ? ` ${rules.label}: the council helps below ${money(rules.upper)}.` : ""}
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_CARE)} />
    </div>
  );
}

function Tiles({ read }: { read: CareRead }) {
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

/** A to-scale bar of where the weekly fee comes from. */
function FeeBar({ read }: { read: CareRead }) {
  if (!read.fee || (read.verdict !== "runway" && read.verdict !== "covered")) return null;
  const parts = [
    { label: "NHS", value: read.nhsPart, cls: "bg-[var(--accent)]" },
    { label: "Income", value: Math.min(read.fee - read.nhsPart, Math.max(0, read.income + read.aaRate - read.rules.pea)), cls: "bg-[var(--foreground)] opacity-60" },
    { label: "Savings", value: Math.max(0, read.burn), cls: "bg-[var(--muted)] opacity-40" },
  ].filter((p) => p.value > 0);
  const total = parts.reduce((a, p) => a + p.value, 0);
  if (!total) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>Where each week&rsquo;s fee comes from</p>
      <div className="mt-3 flex h-3 w-full overflow-hidden rounded-full" aria-hidden="true">
        {parts.map((p) => (
          <div key={p.label} className={p.cls} style={{ width: `${(p.value / total) * 100}%` }} />
        ))}
      </div>
      <ul className="mt-3 space-y-1 text-sm text-[var(--foreground)]">
        {parts.map((p) => (
          <li key={p.label} className="flex justify-between gap-4">
            <span>{p.label === "Income" ? "Income after personal money" : p.label === "NHS" ? read.nhsLabel : "From savings"}</span>
            <span className="tabular-nums">{pounds2(p.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ReadBlock({ read }: { read: CareRead }) {
  const [copied, setCopied] = useState("");
  const rule = careRule(read);
  const msgs = messagesOf(read);
  const reminders = remindersOf(read);
  const steps = stepsOf(read);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{careHeadline(read)}</p>
      <div className="mt-3 space-y-3">
        {careBody(read)
          .split("\n\n")
          .map((para) => (
            <p key={para.slice(0, 48)} className="text-sm text-[var(--foreground)] leading-relaxed">
              {para}
            </p>
          ))}
      </div>
      <Tiles read={read} />
      <FeeBar read={read} />

      {steps.length ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>In this order</p>
          <ol className="mt-3 space-y-3 text-sm text-[var(--foreground)] leading-relaxed list-decimal pl-5">
            {steps.map((s) => (
              <li key={s.title}>
                <span className="font-medium">{s.title}.</span> <span className="text-[var(--muted)]">{s.body}</span>
              </li>
            ))}
          </ol>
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
                  {r.on === read.today ? "Today" : letterDate(r.on)}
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
          <p className={eyebrow} id={`ch-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre
            aria-labelledby={`ch-msg-${m.id}`}
            className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]"
          >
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
          {keepList(read).map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        {read.rules.label} figures for 2026/27: the council helps below {money(read.rules.upper)}
        {read.rules.upper !== read.rules.lower ? `, and ignores savings below ${money(read.rules.lower)}` : ""}; {read.rules.peaName}{" "}
        {pounds2(read.rules.pea)}{" "}a week.
        {read.where === "england" ? ` NHS-funded nursing care ${pounds2(FNC_ENGLAND)} a week.` : ""}
        {read.where === "scotland" ? ` Free personal care ${pounds2(SCOT_PERSONAL)}, nursing care ${pounds2(SCOT_NURSING)} a week.` : ""}{" "}
        Councils apply the rules with some local detail, and this simplifies them (it ignores tariff income during the run-down
        and fee rises). It isn&rsquo;t financial or legal advice. Age UK, Independent Age and Beacon (for NHS Continuing
        Healthcare) give free advice; a regulated care fees adviser can, for a fee.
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
            onClick={async () => setCopied((await copyText(careSummary(read))) ? "all" : "no")}
            className={action}
          >
            {copied === "all" ? "Copied the whole read" : "Copy the whole read as text"}
          </button>
        </div>
        {copied === "no" ? <p className="mt-2 text-xs text-[var(--muted)]">Couldn&rsquo;t copy. Select the words above instead.</p> : null}
      </div>
      <Handoffs read={read} />
    </div>
  );
}

type Handoff = { href: string; label: string; note: string };

function Handoffs({ read }: { read: CareRead }) {
  const list: Handoff[] = [];
  if (read.inp.lpa !== "yes" && !read.inp.self)
    list.push({ href: "/lpa", label: "No power of attorney yet?", note: "Nobody can sign a deferred payment or sell the house without one. See if it can still be made." });
  if (read.aaRate === 0)
    list.push({ href: "/attendance", label: "Not getting Attendance Allowance?", note: "Self-funders keep it. This turns what happens day to day into the form's words." });
  list.push(
    { href: "/pensioncredit", label: "On a low income?", note: "Pension Credit has no upper savings limit and still pays in a care home." },
    { href: "/counciltax", label: "The house empty, or one person left in it?", note: "An empty home left for care is usually exempt; someone living alone gets 25% off." },
    { href: "/challenge", label: "Turned down for NHS funding, or a care decision you think is wrong?", note: "A decision is a first draft. This plans the challenge." },
    { href: "/will", label: "No will, or an old one?", note: "Who would get the house, and what would change it." },
  );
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
        <Link href="/writing/the-house-question" className={link}>
          The house question
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function CareExample({ today }: { today: string }) {
  const read = readCare(careExample(), today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Dad is 84 and lives alone in the house he owns, worth about £240,000. He has £60,000 saved, £330 a week in
        pensions, and higher-rate Attendance Allowance. After a fall he&rsquo;s in hospital, very confused at night, and
        needs two people to move him. The ward says he can&rsquo;t go home and suggests a residential home at £1,250 a
        week. Our first thought was: the house will have to go.
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{careHeadline(read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          Before money: his needs are enough to ask for the NHS Continuing Healthcare checklist, and to ask about
          reablement before anyone agrees a permanent place from the ward. If it&rsquo;s a care home, the house is ignored
          for the first 12 weeks, but his £60,000 is over {money(read.rules.upper)}, so he pays. After that, with the house
          counted, about {pounds2(read.burn)}{" "}a week comes out of his money, and it reaches {money(read.rules.upper)}{" "}
          in about {spanText(read.weeks ?? 0)}. The house needn&rsquo;t be sold: a deferred payment lets the fees build up
          against it. And the home charges {pounds2(read.topUp)}{" "}a week more than the council&rsquo;s rate, so a top-up
          question is coming when the council takes over. We should ask now.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}situation.
      </p>
    </div>
  );
}
