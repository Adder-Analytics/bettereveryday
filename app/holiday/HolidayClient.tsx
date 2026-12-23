"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  BLANK_HOLIDAY,
  datesOf,
  holidayBody,
  holidayExample,
  holidayHeadline,
  holidayRule,
  holidaySummary,
  isISODate,
  keepList,
  letterDate,
  messagesOf,
  money,
  parseHolidayInputs,
  readHoliday,
  remindersOf,
  stepsOf,
  sumsOf,
  todayISO,
  type BadKind,
  type Booking,
  type CancelReason,
  type ChangeKind,
  type DateLine,
  type HolidayInputs,
  type HolidayRead,
  type Pay,
  type Problem,
  type Severity,
  type ToldRep,
  type WhyCancel,
  type YesNo,
} from "../data/holiday";

/**
 * Package holiday: changed, cancelled or ruined — what are you owed?
 * (/holiday)
 *
 * Starts from whether it's a package (if not, hands on to /flight), then from
 * what's happened: a surcharge, a change, their cancellation, yours, a
 * holiday that went wrong, a refund that hasn't come, a company gone bust.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/holiday.ts` so it can be checked without a browser.
 */

const STORE_KEY = "holiday:v1";

const inputClass =
  "w-full px-3 py-2 text-base rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors";
const chipBase = "text-sm px-3 py-1.5 rounded-lg border transition-colors cursor-pointer text-left";
const chipOn = "border-[var(--accent)] text-[var(--accent)] font-medium";
const chipOff = "border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]";
const eyebrow = "text-xs font-semibold uppercase tracking-widest text-[var(--muted)]";
const card = "mt-5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6";
const link = "text-[var(--accent)] hover:opacity-70 transition-opacity";
const action = "text-sm font-medium text-[var(--accent)] hover:opacity-70 transition-opacity";

function loadInputs(): HolidayInputs {
  if (typeof window === "undefined") return BLANK_HOLIDAY;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseHolidayInputs(JSON.parse(raw)) : BLANK_HOLIDAY;
  } catch {
    return BLANK_HOLIDAY;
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
        `UID:holiday-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/holiday`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Package holiday")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "package-holiday-dates.ics";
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

function TextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  inputMode,
}: {
  id: string;
  label: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  inputMode?: "decimal";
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
    </div>
  );
}

const optional = <span className="text-[var(--muted)]">(optional)</span>;

function Ask({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 text-sm text-[var(--foreground)] mb-2">{children}</p>;
}

const BOOKING_OPTIONS: { id: Exclude<Booking, "">; label: string }[] = [
  { id: "package", label: "A package: flight and hotel (or more) booked together with one company, or a tour operator's holiday" },
  { id: "separate", label: "I booked the flight and the hotel separately, with different companies" },
  { id: "flightonly", label: "Just a flight" },
  { id: "unsure", label: "Not sure" },
];

const PROBLEM_OPTIONS: { id: Exclude<Problem, "">; label: string }[] = [
  { id: "price", label: "They've added a surcharge" },
  { id: "change", label: "They've changed the holiday: the hotel, the flights, the dates" },
  { id: "cancelled", label: "They've cancelled it" },
  { id: "wecancel", label: "I want to cancel" },
  { id: "bad", label: "It wasn't as booked, or something went wrong while I was there" },
  { id: "refund", label: "I'm owed a refund and it hasn't come, or they're pushing a voucher" },
  { id: "bust", label: "The company has gone bust" },
];

const PAY_OPTIONS: { id: Exclude<Pay, "">; label: string }[] = [
  { id: "credit", label: "Credit card (even just the deposit)" },
  { id: "debit", label: "Debit card" },
  { id: "other", label: "Bank transfer, cash or something else" },
];

const CHANGE_OPTIONS: { id: Exclude<ChangeKind, "">; label: string }[] = [
  { id: "hotel", label: "A different hotel or resort" },
  { id: "flight", label: "Flight times or airport, costing holiday time" },
  { id: "dates", label: "Different dates" },
  { id: "downgrade", label: "A lower standard: room, board, star rating" },
  { id: "minor", label: "Something they call minor" },
];

const REASON_OPTIONS: { id: Exclude<CancelReason, "">; label: string }[] = [
  { id: "numbers", label: "Not enough people booked" },
  { id: "circumstances", label: "Something at the destination: a storm, unrest, an outbreak" },
  { id: "none", label: "Another reason, or none given" },
];

const WHY_OPTIONS: { id: Exclude<WhyCancel, "">; label: string }[] = [
  { id: "fcdo", label: "The FCDO now advises against travel there" },
  { id: "disaster", label: "A disaster or serious trouble at the destination" },
  { id: "ill", label: "I'm ill, or someone in the party is" },
  { id: "personal", label: "Other reasons of my own" },
];

const BAD_OPTIONS: { id: Exclude<BadKind, "">; label: string }[] = [
  { id: "hotel", label: "The hotel or room wasn't as described" },
  { id: "missing", label: "Something booked was missing: a pool, a transfer, a trip, the board" },
  { id: "ill", label: "We were ill from the food or water" },
  { id: "stranded", label: "We couldn't get home" },
  { id: "other", label: "Something else" },
];

const SEVERITY_OPTIONS: { id: Exclude<Severity, "">; label: string }[] = [
  { id: "minor", label: "A nuisance" },
  { id: "spoiled", label: "It spoiled those days" },
  { id: "unusable", label: "Those days were lost" },
];

const TOLD_OPTIONS: { id: Exclude<ToldRep, "">; label: string }[] = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
  { id: "norep", label: "There was no one to tell" },
];

const YN: { id: Exclude<YesNo, "">; label: string }[] = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

export default function HolidayClient() {
  const [inp, setInp] = useState<HolidayInputs>(BLANK_HOLIDAY);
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

  const set = <K extends keyof HolidayInputs>(k: K, v: HolidayInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));

  const read = useMemo(() => readHoliday(inp, today), [inp, today]);
  const p = inp.problem;
  const pkg = inp.booking === "package" || inp.booking === "unsure";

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
        {showExample ? <HolidayExample today={today} /> : null}
      </div>

      {/* ---- What and why ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>What you booked</p>
        <Ask>How did you book it?</Ask>
        <Chips<Booking> label="How you booked" value={inp.booking} onPick={(v) => set("booking", v)} options={BOOKING_OPTIONS} cols={1} />
        {pkg ? (
          <>
            <Ask>What&rsquo;s happened?</Ask>
            <Chips<Problem> label="What's happened" value={inp.problem} onPick={(v) => set("problem", v)} options={PROBLEM_OPTIONS} cols={1} />
          </>
        ) : null}
      </div>

      {/* ---- The holiday ---- */}
      {pkg && p ? (
        <div className={card}>
          <p className={eyebrow}>The holiday</p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DateField id="hol-dep" label="Departure" value={inp.departOn} onChange={(v) => set("departOn", v)} />
            <DateField id="hol-ret" label="Back home" value={inp.returnOn} onChange={(v) => set("returnOn", v)} />
            <TextField id="hol-total" label="Total price of the package" value={inp.total} onChange={(v) => set("total", v)} placeholder="2640" inputMode="decimal" />
          </div>
          <Ask>Does it include a flight?</Ask>
          <Chips<YesNo> label="Includes a flight" value={inp.hasFlight} onPick={(v) => set("hasFlight", v)} options={YN} />
          <Ask>How did you pay?</Ask>
          <Chips<Pay> label="How you paid" value={inp.pay} onPick={(v) => set("pay", v)} options={PAY_OPTIONS} cols={1} />
        </div>
      ) : null}

      {/* ---- The details ---- */}
      {pkg && p ? (
        <div className={card}>
          <p className={eyebrow}>The details</p>
          {p === "price" ? (
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField id="hol-sur" label="The surcharge" value={inp.surcharge} onChange={(v) => set("surcharge", v)} placeholder="215" inputMode="decimal" />
              <DateField id="hol-suron" label="The date they told you" value={inp.surchargeOn} onChange={(v) => set("surchargeOn", v)} hint="None is allowed within 20 days of departure." />
            </div>
          ) : null}
          {p === "change" ? (
            <>
              <Ask>What&rsquo;s changed?</Ask>
              <Chips<ChangeKind> label="What's changed" value={inp.changeKind} onPick={(v) => set("changeKind", v)} options={CHANGE_OPTIONS} cols={1} />
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <DateField id="hol-chon" label={<>When they told you {optional}</>} value={inp.changeOn} onChange={(v) => set("changeOn", v)} />
                <DateField id="hol-reply" label={<>Their reply-by date {optional}</>} value={inp.replyBy} onChange={(v) => set("replyBy", v)} hint="If the email gives a deadline to object." />
              </div>
            </>
          ) : null}
          {p === "cancelled" ? (
            <>
              <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <DateField id="hol-can" label="When they cancelled" value={inp.cancelledOn} onChange={(v) => set("cancelledOn", v)} hint="The 14 days to refund start here." />
              </div>
              <Ask>What reason did they give?</Ask>
              <Chips<CancelReason> label="Reason" value={inp.cancelReason} onPick={(v) => set("cancelReason", v)} options={REASON_OPTIONS} cols={1} />
              <Ask>Have they offered a voucher or credit note?</Ask>
              <Chips<YesNo> label="Voucher offered" value={inp.voucher} onPick={(v) => set("voucher", v)} options={YN} />
            </>
          ) : null}
          {p === "wecancel" ? (
            <>
              <Ask>Why do you want to cancel?</Ask>
              <Chips<WhyCancel> label="Why cancel" value={inp.whyCancel} onPick={(v) => set("whyCancel", v)} options={WHY_OPTIONS} cols={1} />
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {inp.whyCancel === "ill" || inp.whyCancel === "personal" ? (
                  <TextField id="hol-fee" label={<>The fee they quote {optional}</>} value={inp.feeQuoted} onChange={(v) => set("feeQuoted", v)} placeholder="1200" inputMode="decimal" />
                ) : null}
                <DateField id="hol-wecan" label={<>The day you cancelled {optional}</>} value={inp.cancelledOn} onChange={(v) => set("cancelledOn", v)} hint="Blank if you haven't yet." />
              </div>
            </>
          ) : null}
          {p === "bad" ? (
            <>
              <Ask>What went wrong?</Ask>
              <Chips<BadKind> label="What went wrong" value={inp.badKind} onPick={(v) => set("badKind", v)} options={BAD_OPTIONS} cols={1} />
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextField id="hol-nights" label="How many nights it affected" value={inp.nightsAffected} onChange={(v) => set("nightsAffected", v)} placeholder="4" inputMode="decimal" />
                <TextField id="hol-extra" label={<>What it cost you {optional}</>} value={inp.extraCosts} onChange={(v) => set("extraCosts", v)} placeholder="Taxis, meals, another room" inputMode="decimal" />
              </div>
              <Ask>How bad was it?</Ask>
              <Chips<Severity> label="How bad" value={inp.severity} onPick={(v) => set("severity", v)} options={SEVERITY_OPTIONS} />
              <Ask>Did you tell the rep or the company at the time?</Ask>
              <Chips<ToldRep> label="Told the rep" value={inp.toldRep} onPick={(v) => set("toldRep", v)} options={TOLD_OPTIONS} />
              {inp.toldRep === "yes" ? (
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <DateField id="hol-told" label={<>When {optional}</>} value={inp.complainedOn} onChange={(v) => set("complainedOn", v)} />
                </div>
              ) : null}
            </>
          ) : null}
          {p === "refund" ? (
            <>
              <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <DateField id="hol-ref" label="When the holiday was cancelled" value={inp.cancelledOn} onChange={(v) => set("cancelledOn", v)} hint="By them or by you. The 14 days start here." />
              </div>
              <Ask>Are they offering a voucher or credit note instead?</Ask>
              <Chips<YesNo> label="Voucher offered" value={inp.voucher} onPick={(v) => set("voucher", v)} options={YN} />
            </>
          ) : null}
          {p === "bust" ? (
            <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
              Nothing more needed. Whether it had a flight and how you paid (above) decide who pays you back.
            </p>
          ) : null}
          <p className={`${eyebrow} mt-6`}>For the letters {optional}</p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField id="hol-name" label="Your name" value={inp.yourName} onChange={(v) => set("yourName", v)} placeholder="Dee Morgan" />
            <TextField id="hol-co" label="The company you booked with" value={inp.company} onChange={(v) => set("company", v)} placeholder="Sunward Holidays" />
            <TextField id="hol-ref2" label="Booking reference" value={inp.bookingRef} onChange={(v) => set("bookingRef", v)} placeholder="On the confirmation" />
          </div>
        </div>
      ) : null}

      <AnnounceAnswer message={read ? holidayHeadline(inp, read) : null} />
      {read ? (
        <ReadBlock inp={inp} read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say how you booked and what&rsquo;s happened. The read appears: what you&rsquo;re owed, the sums, the dates,
            and the letter to send.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_HOLIDAY)} />
    </div>
  );
}

function Notes({ read }: { read: HolidayRead }) {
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

function Sums({ inp, read }: { inp: HolidayInputs; read: HolidayRead }) {
  const sums = sumsOf(inp, read);
  if (!sums.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>The sums</p>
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
      </ul>
    </div>
  );
}

function ReadBlock({ inp, read, today }: { inp: HolidayInputs; read: HolidayRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = holidayRule(inp);
  const msgs = messagesOf(inp, read, today);
  const reminders = remindersOf(inp, read, today);
  const dates = datesOf(inp, read, today);
  const steps = stepsOf(inp, read);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{holidayHeadline(inp, read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{holidayBody(inp, read)}</p>

      <Sums inp={inp} read={read} />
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
                  {r.body ? <span className="block text-xs text-[var(--muted)]">{r.body}</span> : null}
                </span>
                <span className="shrink-0 font-medium text-[var(--foreground)] tabular-nums">{letterDate(r.on)}</span>
              </li>
            ))}
          </ul>
          {reminders.length ? (
            <button type="button" onClick={() => downloadIcs(reminders)} className={`mt-2 ${action}`}>
              Add {reminders.length === 1 ? "the reminder" : `${reminders.length} reminders`} to your calendar (.ics)
            </button>
          ) : null}
        </div>
      ) : null}

      {msgs.map((m) => (
        <div key={m.id} className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow} id={`hol-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre aria-labelledby={`hol-msg-${m.id}`} className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]">
            {m.text}
          </pre>
          <button type="button" onClick={async () => setCopied((await copyText(m.text)) ? m.id : "no")} className={`mt-3 ${action}`}>
            {copied === m.id ? "Copied" : "Copy it"}
          </button>
        </div>
      ))}

      {read.isPackage !== false ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>What to keep together</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
            {keepList(inp).map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        Not legal advice. The Package Travel and Linked Travel Arrangements Regulations 2018 cover the whole UK. The
        price-reduction range is a starting point for a fair figure, not a rule: the law says &ldquo;appropriate&rdquo;.
        {read.total ? <> 8% of your package is {money(Math.round(read.total * 0.08 * 100) / 100)}.</> : null}{" "}Courts
        and the trade bodies&rsquo; dispute schemes decide the rest; for illness or injury, a specialist solicitor.
      </p>

      <div className="mt-5 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>Your line, to keep</p>
        <p className="mt-2 text-base leading-relaxed text-[var(--foreground)]">{rule}</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <button type="button" onClick={async () => setCopied((await copyText(rule)) ? "line" : "no")} className={action}>
            {copied === "line" ? "Copied your line" : "Copy your line"}
          </button>
          <button type="button" onClick={async () => setCopied((await copyText(holidaySummary(inp, read, today))) ? "all" : "no")} className={action}>
            {copied === "all" ? "Copied the whole plan" : "Copy the whole plan as text"}
          </button>
        </div>
        {copied === "no" ? <p className="mt-2 text-xs text-[var(--muted)]">Couldn&rsquo;t copy. Select the words above instead.</p> : null}
      </div>
      <Handoffs inp={inp} />
    </div>
  );
}

function Handoffs({ inp }: { inp: HolidayInputs }) {
  const list = [
    { href: "/flight", label: "A flight cancelled or delayed?", note: "The airline may owe fixed compensation on top, even on a package." },
    ...(inp.problem === "wecancel" || inp.problem === "bad" ? [{ href: "/insurance", label: "Travel insurance turned you down?", note: "Whether that was fair, and the letter." }] : []),
    ...(inp.problem === "refund" || inp.problem === "bust" || inp.problem === "cancelled" ? [{ href: "/refund", label: "Paid by card for something else that went wrong?", note: "Section 75, chargeback and the Consumer Rights Act." }] : []),
    { href: "/scam", label: "A holiday deal that looks too good?", note: "Check it before you pay by bank transfer." },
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
        <Link href="/writing/the-name-on-the-booking" className={link}>
          The name on the booking
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function HolidayExample({ today }: { today: string }) {
  const ex = holidayExample(today);
  const read = readHoliday(ex, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Dee booked seven nights in Lanzarote for the family, flights and a beachfront hotel together, £2,640, leaving on{" "}
        {letterDate(ex.departOn)}. Today&rsquo;s email says the hotel is &ldquo;no longer available&rdquo; and they&rsquo;ve
        been moved to another &ldquo;of a similar standard&rdquo;, three kilometres inland. If Dee doesn&rsquo;t object by{" "}
        {letterDate(ex.replyBy)}, the change is accepted. Dee assumes it&rsquo;s that or lose the money.
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{holidayHeadline(ex, read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          A different hotel, somewhere else, is a change to a main part of the holiday, whatever the email calls it. So
          it&rsquo;s Dee&rsquo;s choice, not the company&rsquo;s: go anyway (and ask for money back if the new hotel is
          worth less), take another holiday they offer, or cancel with no fee and get the full {money(read.total)}{" "}back
          within 14 days. The only thing that would make it the company&rsquo;s choice is silence: Dee needs to answer, in
          writing, before {letterDate(ex.replyBy)}.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}holiday.
      </p>
    </div>
  );
}
