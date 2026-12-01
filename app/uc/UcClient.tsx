"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import { moneyInvalid } from "../data/worth";
import {
  BLANK_UC,
  TAPER,
  WA_HOUSING,
  WA_NO_HOUSING,
  checksOf,
  isISODate,
  keepList,
  letterDate,
  maxParts,
  messagesOf,
  money,
  parseUcInputs,
  pounds2,
  readUc,
  remindersOf,
  shortDate,
  tilesOf,
  todayISO,
  ucBody,
  ucExample,
  ucHeadline,
  ucRule,
  ucSummary,
  type DateLine,
  type Earner,
  type Freq,
  type Household,
  type Lcw,
  type Source,
  type UcInputs,
  type UcRead,
  type YesNo,
} from "../data/uc";

/**
 * Universal Credit and your pay (/uc)
 *
 * Lays the next twelve assessment periods against your paydays, estimates each
 * month's award, and shows which months drop, why, what to put aside, whether
 * the pattern costs anything over the year, and what an extra shift is worth
 * after the 55% taper.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/uc.ts` so it can be checked without a browser.
 */

const STORE_KEY = "uc:v1";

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

function loadInputs(): UcInputs {
  if (typeof window === "undefined") return BLANK_UC;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseUcInputs(JSON.parse(raw)) : BLANK_UC;
  } catch {
    return BLANK_UC;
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
        `UID:uc-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/uc`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Universal Credit and pay")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "universal-credit-dates.ics";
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

function TextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
  money: isMoney = true,
  type = "text",
}: {
  id: string;
  label: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  hint?: string;
  money?: boolean;
  type?: "text" | "date";
}) {
  const bad = isMoney && moneyInvalid(value);
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-[var(--foreground)] mb-2">
        {label}
      </label>
      <input
        id={id}
        type={type}
        inputMode={type === "date" ? undefined : isMoney ? "decimal" : "numeric"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={bad}
        className={inputClass}
      />
      {bad ? (
        <p className={hintCls}>Couldn&rsquo;t read that as an amount. Try something like {placeholder}.</p>
      ) : hint ? (
        <p className={hintCls}>{hint}</p>
      ) : null}
    </div>
  );
}

function Question({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 text-sm text-[var(--foreground)] mb-2">{children}</p>;
}

const optional = <span className="text-[var(--muted)]">(optional)</span>;

const FREQ_OPTIONS: { id: Freq; label: string }[] = [
  { id: "weekly", label: "Weekly" },
  { id: "fortnightly", label: "Fortnightly" },
  { id: "fourweekly", label: "Every four weeks" },
  { id: "monthly", label: "Monthly, on a date" },
  { id: "lastworking", label: "Last working day of the month" },
];

function EarnerFields({
  who,
  value,
  onChange,
  allowNone,
}: {
  who: "you" | "partner";
  value: Earner;
  onChange: (e: Earner) => void;
  allowNone: boolean;
}) {
  const set = <K extends keyof Earner>(k: K, v: Earner[K]) => onChange({ ...value, [k]: v });
  const label = who === "you" ? "you" : "your partner";
  const options = allowNone ? [...FREQ_OPTIONS, { id: "none" as Freq, label: "Not working" }] : FREQ_OPTIONS;
  const working = value.freq && value.freq !== "none";
  return (
    <div>
      <Question>How often {who === "you" ? "are you" : "is your partner"} paid?</Question>
      <Chips<Freq> label={`How often ${label} is paid`} value={value.freq} onPick={(v) => set("freq", v)} options={options} />
      {working ? (
        <div className="mt-4 space-y-4">
          <TextField
            id={`uc-${who}-pay`}
            label="Take-home pay on a normal payday"
            value={value.pay}
            onChange={(v) => set("pay", v)}
            placeholder="£1,050"
            hint="What UC counts: pay after income tax, National Insurance and pension. If your payslip takes off a student loan or anything else, add it back."
          />
          {value.freq !== "lastworking" ? (
            <TextField
              id={`uc-${who}-next`}
              type="date"
              money={false}
              label={value.freq === "monthly" ? "Your next payday (the usual date)" : "Your next payday"}
              value={value.next}
              onChange={(v) => set("next", v)}
              hint={
                value.freq === "monthly"
                  ? "The date you're normally paid, even if it moves for weekends. A payday on a weekend or bank holiday is taken as the working day before."
                  : "Any payday works, past or future: the rest follow from it."
              }
            />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export default function UcClient() {
  const [inp, setInp] = useState<UcInputs>(BLANK_UC);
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

  const set = <K extends keyof UcInputs>(k: K, v: UcInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const read = useMemo(() => readUc(inp, today), [inp, today]);
  const parts = maxParts(inp);
  const builtMax = parts.reduce((s, p) => s + p.value, 0);
  const kids = Number(inp.children) || 0;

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
        {showExample ? <UcExample today={today} /> : null}
      </div>

      {/* ---- The claim ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>Your claim</p>
        <p className="mt-3 text-sm text-[var(--foreground)] mb-2">Who&rsquo;s on the claim?</p>
        <Chips<Household>
          label="Household"
          value={inp.household}
          onPick={(v) => set("household", v)}
          options={[
            { id: "single", label: "Just me" },
            { id: "couple", label: "Me and a partner" },
          ]}
        />

        <Question>Where should the amounts come from?</Question>
        <Chips<Source>
          label="Source of the amounts"
          value={inp.source}
          onPick={(v) => set("source", v)}
          options={[
            { id: "statement", label: "I have a UC statement" },
            { id: "build", label: "Work it out from my situation" },
          ]}
        />
        <p className={hintCls}>
          A statement is more accurate: it already has your rent, any disabled child addition and anything else
          particular to you.
        </p>

        {inp.source === "statement" ? (
          <div className="mt-5 space-y-4">
            <TextField
              id="uc-max"
              label="Your total before anything is taken off, a month"
              value={inp.maxAmount}
              onChange={(v) => set("maxAmount", v)}
              placeholder="£1,378.84"
              hint="On the statement, the standard allowance and all the elements added up, above the lines that take off earnings and other income."
            />
            <div>
              <p className="text-sm text-[var(--foreground)] mb-2">Does it include a housing element?</p>
              <Chips<YesNo>
                label="Housing element"
                value={inp.hasHousing}
                onPick={(v) => set("hasHousing", v)}
                options={[
                  { id: "yes", label: "Yes" },
                  { id: "no", label: "No" },
                ]}
              />
            </div>
            <div>
              <p className="text-sm text-[var(--foreground)] mb-2">
                Is there a work allowance? (You have a child on the claim, or limited capability for work.)
              </p>
              <Chips<YesNo>
                label="Work allowance"
                value={inp.hasWa}
                onPick={(v) => set("hasWa", v)}
                options={[
                  { id: "yes", label: "Yes" },
                  { id: "no", label: "No" },
                ]}
              />
              {inp.hasWa === "yes" && inp.hasHousing ? (
                <p className={hintCls}>
                  It&rsquo;s {money(inp.hasHousing === "yes" ? WA_HOUSING : WA_NO_HOUSING)} a month
                  {inp.hasHousing === "yes" ? " with a housing element" : " without a housing element"}.
                </p>
              ) : null}
            </div>
          </div>
        ) : null}

        {inp.source === "build" && inp.household ? (
          <div className="mt-2">
            <Question>{inp.household === "couple" ? "Is either of you 25 or over?" : "Are you 25 or over?"}</Question>
            <Chips<YesNo>
              label="Age"
              value={inp.over25}
              onPick={(v) => set("over25", v)}
              options={[
                { id: "yes", label: "Yes" },
                { id: "no", label: "No" },
              ]}
            />
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField
                id="uc-children"
                label="Children you're responsible for"
                value={inp.children}
                onChange={(v) => set("children", v.replace(/[^0-9]/g, "").slice(0, 2))}
                placeholder="0"
                money={false}
              />
              <TextField
                id="uc-housing"
                label={<>Housing element, a month {optional}</>}
                value={inp.housing}
                onChange={(v) => set("housing", v)}
                placeholder="£650"
                hint="Your rent, up to the local housing allowance if you rent privately."
              />
            </div>
            {kids > 0 ? (
              <>
                <Question>Was your eldest child born before 6 April 2017?</Question>
                <Chips<YesNo>
                  label="Eldest child born before April 2017"
                  value={inp.firstPre2017}
                  onPick={(v) => set("firstPre2017", v)}
                  options={[
                    { id: "no", label: "No" },
                    { id: "yes", label: "Yes" },
                  ]}
                />
                <div className="mt-4">
                  <TextField
                    id="uc-childcare"
                    label={<>Childcare you pay, a month {optional}</>}
                    value={inp.childcare}
                    onChange={(v) => set("childcare", v)}
                    placeholder="£400"
                    hint="Registered childcare while you work. UC pays back 85%, up to a limit."
                  />
                </div>
              </>
            ) : null}
            <Question>Limited capability for work and work-related activity?</Question>
            <Chips<Lcw>
              label="Limited capability for work"
              value={inp.lcw}
              onPick={(v) => set("lcw", v)}
              cols={3}
              options={[
                { id: "no", label: "No" },
                { id: "new", label: "Yes, from April 2026" },
                { id: "protected", label: "Yes, from before" },
              ]}
            />
            <Question>Do you care for someone 35 hours a week or more (the carer element)?</Question>
            <Chips<YesNo>
              label="Carer element"
              value={inp.carer}
              onPick={(v) => set("carer", v)}
              options={[
                { id: "no", label: "No" },
                { id: "yes", label: "Yes" },
              ]}
            />
            {parts.length ? (
              <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
                <p className={eyebrow}>Your maximum, a month</p>
                <ul className="mt-2 divide-y divide-[var(--border)]">
                  {parts.map((p) => (
                    <li key={p.label} className="py-1.5 flex items-baseline justify-between gap-4 text-sm">
                      <span className="text-[var(--foreground)]">{p.label}</span>
                      <span className="shrink-0 tabular-nums text-[var(--foreground)]">{pounds2(p.value)}</span>
                    </li>
                  ))}
                  <li className="py-1.5 flex items-baseline justify-between gap-4 text-sm font-semibold">
                    <span className="text-[var(--foreground)]">Total</span>
                    <span className="shrink-0 tabular-nums text-[var(--foreground)]">{pounds2(builtMax)}</span>
                  </li>
                </ul>
                <p className={hintCls}>
                  Not included: a disabled child addition, and deductions for other adults living with you. A statement has
                  both.
                </p>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* ---- Pay and dates ---- */}
      {inp.source && inp.household ? (
        <div className={card}>
          <p className={eyebrow}>Pay and dates</p>
          <div className="mt-3">
            <TextField
              id="uc-apday"
              label="Your assessment period starts on which day of the month?"
              value={inp.apDay}
              onChange={(v) => set("apDay", v.replace(/[^0-9]/g, "").slice(0, 2))}
              placeholder="14"
              money={false}
              hint="On your statement, as “Assessment period 14 November to 13 December”: here, 14. It's the day of the month you first claimed."
            />
          </div>
          <EarnerFields who="you" value={inp.you} onChange={(e) => set("you", e)} allowNone={inp.household === "couple"} />
          {inp.household === "couple" ? (
            <EarnerFields who="partner" value={inp.partner} onChange={(e) => set("partner", e)} allowNone />
          ) : null}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField
              id="uc-other"
              label={<>Other income UC counts, a month {optional}</>}
              value={inp.other}
              onChange={(v) => set("other", v)}
              placeholder="£0"
              hint="Carer's Allowance, new-style JSA or ESA, a private pension. Not child benefit or child maintenance."
            />
            <TextField
              id="uc-savings"
              label={<>Savings {optional}</>}
              value={inp.savings}
              onChange={(v) => set("savings", v)}
              placeholder="£0"
              hint="Counted over £6,000; no UC over £16,000."
            />
          </div>
        </div>
      ) : null}

      {/* ---- Extra hours ---- */}
      {inp.source && inp.household ? (
        <div className={card}>
          <p className={eyebrow}>Offered more hours? {optional}</p>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField
              id="uc-hours"
              label="Extra hours a week"
              value={inp.extraHours}
              onChange={(v) => set("extraHours", v.replace(/[^0-9.]/g, "").slice(0, 4))}
              placeholder="4"
              money={false}
            />
            <TextField
              id="uc-rate"
              label="Pay per hour, before tax"
              value={inp.hourly}
              onChange={(v) => set("hourly", v)}
              placeholder="£12.71"
            />
          </div>
          <Question>Do you already earn over £12,570 a year (so extra pay is taxed)?</Question>
          <Chips<YesNo>
            label="Taxpayer"
            value={inp.taxpayer}
            onPick={(v) => set("taxpayer", v)}
            options={[
              { id: "yes", label: "Yes" },
              { id: "no", label: "No" },
            ]}
          />
        </div>
      ) : null}

      <AnnounceAnswer message={read ? ucHeadline(read) : null} />
      {read ? (
        <ReadBlock read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Fill in your claim, the day your assessment period starts, and how you&rsquo;re paid. The read appears: the
            next twelve months of Universal Credit set against your paydays, which ones drop and why, what to put aside,
            and what more hours would be worth.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_UC)} />
    </div>
  );
}

/** Each period as a bar: the pay that landed in it and the UC paid for it. */
function PeriodBars({ read }: { read: UcRead }) {
  const top = Math.max(...read.periods.map((p) => p.earnings + p.award), 1);
  const lowSet = new Set(read.low.map((p) => p.start));
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>The next twelve assessment periods</p>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--muted)]">
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="inline-block w-3 h-3 rounded-sm bg-[var(--muted)] opacity-40" /> Pay in the period
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="inline-block w-3 h-3 rounded-sm bg-[var(--accent)]" /> Universal Credit for it
        </span>
      </div>
      <ul className="mt-3 space-y-2.5">
        {read.periods.map((p) => {
          const low = lowSet.has(p.start);
          return (
            <li key={p.start} className="text-sm">
              <div className="flex items-baseline justify-between gap-3">
                <span className={`min-w-0 ${low ? "font-semibold text-[var(--foreground)]" : "text-[var(--foreground)]"}`}>
                  {shortDate(p.start)} – {shortDate(p.end)}
                  <span className="text-xs text-[var(--muted)] font-normal">
                    {" "}
                    · {p.paydays.length} payday{p.paydays.length === 1 ? "" : "s"}
                    {p.paydays.some((d) => d.moved) ? " (one moved)" : ""}
                  </span>
                </span>
                <span className={`shrink-0 tabular-nums ${low ? "font-semibold text-[var(--accent)]" : "text-[var(--foreground)]"}`}>
                  {money(p.award)}
                  <span className="text-xs text-[var(--muted)] font-normal"> on {shortDate(p.paidOn)}</span>
                </span>
              </div>
              <div
                className="mt-1 flex h-2.5 rounded-sm overflow-hidden bg-[var(--border)]"
                role="img"
                aria-label={`Pay ${money(p.earnings)}, Universal Credit ${money(p.award)}`}
              >
                <div className="bg-[var(--muted)] opacity-40" style={{ width: `${(p.earnings / top) * 100}%` }} />
                <div className="bg-[var(--accent)]" style={{ width: `${(p.award / top) * 100}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs text-[var(--muted)] leading-relaxed">
        Universal Credit is paid about seven days after each period ends, so a drop arrives a week or more after the extra
        pay did. Each £1 of take-home pay over the work allowance ({money(read.wa)}) takes {Math.round(TAPER * 100)}p off.
      </p>
    </div>
  );
}

function Tiles({ read }: { read: UcRead }) {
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

function ExtraBlock({ read }: { read: UcRead }) {
  const e = read.extra;
  if (!e) return null;
  const rows: { label: string; value: string; minus?: boolean }[] = [
    { label: `${e.hours} more hours a week at ${pounds2(e.rate)}, a month`, value: pounds2(e.grossMonth) },
    { label: "Tax and National Insurance (estimated)", value: pounds2(e.taxMonth), minus: true },
    { label: "Universal Credit lost", value: pounds2(e.ucLoss), minus: true },
  ];
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>The extra hours</p>
      <ul className="mt-3 divide-y divide-[var(--border)]">
        {rows.map((r) => (
          <li key={r.label} className="py-2 flex items-baseline justify-between gap-4 text-sm">
            <span className="text-[var(--foreground)]">{r.label}</span>
            <span className="shrink-0 tabular-nums text-[var(--foreground)]">
              {r.minus ? "− " : ""}
              {r.value}
            </span>
          </li>
        ))}
        <li className="py-2 flex items-baseline justify-between gap-4 text-sm font-semibold">
          <span className="text-[var(--foreground)]">You keep, a month</span>
          <span className="shrink-0 tabular-nums text-[var(--accent)]">{pounds2(e.keepMonth)}</span>
        </li>
      </ul>
      <p className="mt-2 text-sm text-[var(--foreground)] leading-relaxed">
        About <span className="font-semibold">{pounds2(e.keepHour)}</span>{" "}an hour for the extra hours, before travel or
        childcare.
        {e.sheltered > 1
          ? ` The first ${money(e.sheltered)} of it falls inside your unused work allowance, so UC doesn't fall on that part.`
          : ""}{" "}
        It still pays more than not doing it, and Universal Credit never takes more than 55p of a pound. If the hours need
        childcare, UC pays back 85% of it: report the cost in your journal in the same period.
      </p>
    </div>
  );
}

function ReadBlock({ read, today }: { read: UcRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = ucRule(read);
  const msgs = messagesOf(read);
  const reminders = remindersOf(read, today);
  const checks = checksOf(read);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{ucHeadline(read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{ucBody(read)}</p>

      <Tiles read={read} />
      {read.verdict !== "capital" ? <PeriodBars read={read} /> : null}

      {read.setAside.length ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>What to put aside</p>
          <ul className="mt-3 divide-y divide-[var(--border)]">
            {read.setAside.map((s) => (
              <li key={s.from} className="py-2.5 flex items-baseline justify-between gap-4 text-sm">
                <span className="min-w-0 text-[var(--foreground)]">
                  From the pay on {letterDate(s.from)}
                  <span className="block text-xs text-[var(--muted)]">for the payment on {letterDate(s.paidOn)}</span>
                </span>
                <span className="shrink-0 font-semibold tabular-nums text-[var(--foreground)]">{money(s.amount)}</span>
              </li>
            ))}
          </ul>
          <p className={hintCls}>
            A separate pot or a savings space at your bank, moved the day the pay lands, before it feels like spare money.
          </p>
        </div>
      ) : null}

      <ExtraBlock read={read} />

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
          <p className={eyebrow} id={`uc-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre
            aria-labelledby={`uc-msg-${m.id}`}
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
        2026/27 rates; for employees, not self-employment (the minimum income floor isn&rsquo;t modelled). It doesn&rsquo;t
        apply the benefit cap, deductions for advances or debts, or sanctions, so your payment can be lower than the award
        shown. Bank holidays are England and Wales&rsquo;. An estimate, not advice; the DWP decides. Citizens Advice&rsquo;s
        Help to Claim and entitledto or Turn2us benefit calculators can check the whole claim.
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
            onClick={async () => setCopied((await copyText(ucSummary(read, today))) ? "all" : "no")}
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
      href: "/challenge",
      label: "A UC decision you think is wrong?",
      note: "Ask for a mandatory reconsideration within a month; a decision is a first draft.",
    },
    {
      href: "/budget",
      label: "The thin month means something won't get paid?",
      note: "Put the priority debts first and offer the rest a share by a rule they recognise.",
    },
    {
      href: "/taxcode",
      label: "Tax on your payslip looks wrong?",
      note: "Emergency codes after a new job take more tax, and UC counts what's left.",
    },
    {
      href: "/carers",
      label: "Caring as well as working?",
      note: "Carer's Allowance comes off UC in full, but the carer element doesn't need it.",
    },
    {
      href: "/childcare",
      label: "Paying for childcare while you work?",
      note: "UC pays back 85%; Tax-Free Childcare can't be used at the same time.",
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
        <Link href="/writing/the-month-with-two-paydays" className={link}>
          The month with two paydays
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function UcExample({ today }: { today: string }) {
  const read = readUc(ucExample(today), today);
  if (!read || !read.extra) return null;
  const p = read.lowest;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        I&rsquo;m a single mum with one child, I rent, and UC covers £650 of it. I work in a care home and I&rsquo;m paid
        every four weeks: £1,050 take-home. My assessment period starts on the 14th. Last year one payment dropped by
        hundreds without warning, and I had to borrow. My manager has offered me four more hours a week at £12.71.
      </p>
      <PeriodBars read={read} />
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{ucHeadline(read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          Thirteen paydays don&rsquo;t fit into twelve months, so the period from {letterDate(p.start)} has two of them,
          and the payment on {letterDate(p.paidOn)} falls to about {money(p.award)}. But over the year I get exactly what I
          would if the same pay came evenly: {money(read.yearActual)}{" "}either way. Nothing is lost; it&rsquo;s early. So the
          day the second payday lands, I move {money(read.usual - p.award)}{" "}into a pot for the thin month. And the four
          hours: about {money(read.extra.grossMonth)} a month more before tax, but after tax, National Insurance and the
          55% taper I keep about {money(read.extra.keepMonth)}, roughly {pounds2(read.extra.keepHour)}{" "}an hour.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}pay.
      </p>
    </div>
  );
}
