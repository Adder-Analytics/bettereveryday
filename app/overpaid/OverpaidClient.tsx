"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { readCarriedSubject, clearCarriedSubject, withSubject } from "../data/carry";
import CarriedNote from "../components/CarriedNote";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  BENEFITS,
  BLANK_OVER,
  CA_LIMIT,
  RATES_FROM,
  actDate,
  doorsOf,
  fraudSteps,
  howLong,
  isISODate,
  letterDate,
  money,
  overExample,
  overHeadline,
  overLetters,
  overRule,
  overSummary,
  parseOverInputs,
  readOver,
  remindersOf,
  theirSide,
  todayISO,
  type Calc,
  type Cause,
  type Hardship,
  type Household,
  type OverBenefit,
  type OverInputs,
  type OverRead,
  type OverRegion,
  type OverStage,
  type YesNoUnsure,
} from "../data/overpaid";

/**
 * Told you were overpaid benefit (/overpaid)
 *
 * The letter reads like one fact, a debt. It's three decisions: whether you
 * were overpaid and by how much, whether they can take it back, and how fast.
 * Each has its own rule, its own clock and its own way to challenge it, and
 * only the first two have a deadline. The read separates them, says which
 * ones are open for this benefit, dates the month, and writes the letters.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/overpaid.ts` so it can be checked without a browser.
 */

const STORE_KEY = "overpaid:v1";

const inputClass =
  "w-full px-3 py-2 text-base rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors";
const chipBase = "text-sm px-3 py-1.5 rounded-lg border transition-colors cursor-pointer text-left";
const chipOn = "border-[var(--accent)] text-[var(--accent)] font-medium";
const chipOff = "border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]";
const eyebrow = "text-xs font-semibold uppercase tracking-widest text-[var(--muted)]";
const card = "mt-5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6";
const link = "text-[var(--accent)] hover:opacity-70 transition-opacity";
const action = "text-sm font-medium text-[var(--accent)] hover:opacity-70 transition-opacity";
const q = "mt-5 text-sm text-[var(--foreground)] mb-2";

function loadInputs(): OverInputs {
  if (typeof window === "undefined") return BLANK_OVER;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseOverInputs(JSON.parse(raw)) : BLANK_OVER;
  } catch {
    return BLANK_OVER;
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

function downloadIcs(inp: OverInputs, list: { on: string; title: string; body: string }[]): void {
  const what = inp.what.trim();
  const p = (n: number) => String(n).padStart(2, "0");
  const events = list
    .filter((r) => isISODate(r.on))
    .map((r) => {
      const day = r.on.replace(/-/g, "");
      const [y, m, d] = r.on.split("-").map(Number);
      const next = new Date(y, m - 1, d + 1);
      const end = `${next.getFullYear()}${p(next.getMonth() + 1)}${p(next.getDate())}`;
      return [
        "BEGIN:VEVENT",
        `UID:overpaid-${todayISO()}-${r.on}-${r.title.length}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(what ? `${r.title} (${what})` : r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/overpaid`)}`,
        "BEGIN:VALARM",
        "TRIGGER:PT9H",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Benefit overpayment")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `benefit-overpayment-${list[list.length - 1].on}.ics`;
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

function DateField({
  id,
  label,
  value,
  onChange,
  hint,
  max,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  hint?: string;
  max?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-[var(--foreground)] mb-2">
        {label}
      </label>
      <input id={id} type="date" value={value} max={max} onChange={(e) => onChange(e.target.value)} className={inputClass} />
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
  hint,
  inputMode,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  hint?: string;
  inputMode?: "decimal" | "text";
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
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
      {hint ? <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">{hint}</p> : null}
    </div>
  );
}

const YNU_OPTS: { id: YesNoUnsure; label: string }[] = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
  { id: "unsure", label: "Not sure" },
];

export default function OverpaidClient() {
  const [inp, setInp] = useState<OverInputs>(BLANK_OVER);
  const [hydrated, setHydrated] = useState(false);
  const [carriedSeed, setCarriedSeed] = useState("");
  const [showExample, setShowExample] = useState(false);
  const [today] = useState(() => todayISO());

  useEffect(() => {
    const loaded = loadInputs();
    const carried = readCarriedSubject();
    const seeded = Boolean(carried) && !loaded.what.trim();
    /* eslint-disable react-hooks/set-state-in-effect -- one-time hydration from
       browser storage and the URL; intentionally synchronous on mount. */
    setInp(seeded ? { ...loaded, what: carried } : loaded);
    setHydrated(true);
    if (seeded) setCarriedSeed(carried);
    /* eslint-enable react-hooks/set-state-in-effect */
    if (carried) clearCarriedSubject();
  }, []);

  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(inp));
    } catch {
      /* storage full or blocked — the tool still works, just won't persist */
    }
  }, [inp, hydrated]);

  const set = <K extends keyof OverInputs>(k: K, v: OverInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const toggleHardship = (h: Hardship) =>
    setInp((prev) => ({
      ...prev,
      hardship: prev.hardship.includes(h) ? prev.hardship.filter((x) => x !== h) : [...prev.hardship, h],
    }));

  const read = useMemo(() => readOver(inp, today), [inp, today]);
  const gb = inp.region === "gb";
  const inScope = gb && inp.benefit !== "" && inp.benefit !== "scot" && inp.benefit !== "taxcredits";
  const uc = inp.benefit === "uc";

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
        {showExample ? <OverExample today={today} /> : null}
      </div>

      {/* ---- The letter ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>The letter</p>
        <label htmlFor="op-what" className="mt-3 block text-sm text-[var(--foreground)] mb-2">
          What&rsquo;s it about, in a few words?
        </label>
        <input
          id="op-what"
          type="text"
          value={inp.what}
          onChange={(e) => set("what", e.target.value)}
          placeholder="e.g. Universal Credit, after my hours went up in the summer"
          className={inputClass}
        />
        <CarriedNote
          show={carriedSeed !== "" && inp.what.trim() === carriedSeed}
          onClear={() => {
            set("what", "");
            setCarriedSeed("");
          }}
        />
        <p className={q}>Where do you live?</p>
        <Chips<OverRegion>
          label="Where you live"
          value={inp.region}
          onPick={(v) => set("region", v)}
          options={[
            { id: "gb", label: "England, Wales or Scotland" },
            { id: "ni", label: "Northern Ireland" },
          ]}
        />
        {gb ? (
          <>
            <p className={q}>Which benefit does it say you were overpaid?</p>
            <Chips<OverBenefit>
              label="Which benefit"
              value={inp.benefit}
              onPick={(v) => set("benefit", v)}
              options={BENEFITS.map((b) => ({ id: b.id, label: b.label }))}
            />
          </>
        ) : null}
        {inScope ? (
          <>
            <p className={q}>Where are you with it?</p>
            <Chips<OverStage>
              label="Where you are"
              value={inp.stage}
              onPick={(v) => set("stage", v)}
              cols={1}
              options={[
                { id: "letter", label: "I've had the letter saying I was overpaid" },
                { id: "asked", label: "I've asked them to look again, and I'm waiting" },
                { id: "upheld", label: "They looked again and still say I owe it" },
              ]}
            />
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField
                id="op-amount"
                label="How much do they say?"
                value={inp.amount}
                onChange={(v) => set("amount", v)}
                placeholder="e.g. £1,850"
                inputMode="decimal"
              />
              <DateField
                id="op-letter"
                label="Date on the overpayment letter"
                value={inp.letterOn}
                onChange={(v) => set("letterOn", v)}
                max={today}
                hint="The date printed on it, not the day it arrived."
              />
              <DateField id="op-from" label="Period it covers: from" value={inp.fromOn} onChange={(v) => set("fromOn", v)} max={today} />
              <DateField id="op-to" label="to" value={inp.toOn} onChange={(v) => set("toOn", v)} max={today} />
            </div>
            {inp.stage === "asked" ? (
              <div className="mt-4">
                <DateField id="op-asked" label="When did you ask?" value={inp.askedOn} onChange={(v) => set("askedOn", v)} max={today} />
              </div>
            ) : null}
            {inp.stage === "upheld" ? (
              <div className="mt-4">
                <DateField
                  id="op-notice"
                  label="Date on the reconsideration notice"
                  value={inp.noticeOn}
                  onChange={(v) => set("noticeOn", v)}
                  max={today}
                  hint="The appeal clock runs from this date."
                />
              </div>
            ) : null}
          </>
        ) : null}
      </div>

      {inScope ? (
        <>
          {/* ---- How it happened ---- */}
          <div className={card}>
            <p className={eyebrow}>How it happened</p>
            <p className="mt-3 text-sm text-[var(--foreground)] mb-2">What caused it?</p>
            <Chips<Cause>
              label="What caused it"
              value={inp.cause}
              onPick={(v) => set("cause", v)}
              cols={1}
              options={[
                { id: "unreported", label: "Something changed and I didn't report it, or reported it late" },
                { id: "reported", label: "I reported the change, but my payments didn't change" },
                { id: "theirs", label: "Their mistake: a wrong figure, a wrong calculation, something they missed" },
                { id: "wrong", label: "I gave them wrong information, by mistake" },
                { id: "unknown", label: "The letter doesn't say, or I'm not sure" },
              ]}
            />
            {inp.cause === "reported" ? (
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <DateField id="op-told" label="When did you tell them?" value={inp.toldOn} onChange={(v) => set("toldOn", v)} max={today} />
                <TextField
                  id="op-how"
                  label="How?"
                  value={inp.toldHow}
                  onChange={(v) => set("toldHow", v)}
                  placeholder="e.g. in my journal, by phone, at the jobcentre"
                  hint="Journal entries, letters and call logs are the proof. Find them now."
                />
              </div>
            ) : null}
            {inp.benefit === "hb" && theirSide(inp.cause) ? (
              <>
                <p className={q}>At the time, could you reasonably have realised you were being paid too much?</p>
                <Chips<YesNoUnsure> label="Could you have realised" value={inp.realise} onPick={(v) => set("realise", v)} options={YNU_OPTS} />
                <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">
                  For Housing Benefit this is the whole question. Think about what the award letters said, and whether
                  anyone would have spotted the error from them.
                </p>
              </>
            ) : null}
            <p className={q}>Have you seen how they worked out the figure, and do you agree with it?</p>
            <Chips<Calc>
              label="Whether you agree with the figure"
              value={inp.calc}
              onPick={(v) => set("calc", v)}
              cols={1}
              options={[
                { id: "unseen", label: "I haven't seen a calculation" },
                { id: "disagree", label: "I've seen it, and I think it's wrong" },
                { id: "agree", label: "I've checked it, and it's right" },
              ]}
            />
            <p className={q}>Does any letter mention fraud, an interview under caution, or a penalty?</p>
            <Chips<YesNoUnsure> label="Whether fraud is mentioned" value={inp.fraud} onPick={(v) => set("fraud", v)} options={YNU_OPTS.filter((o) => o.id !== "unsure")} />
          </div>

          {/* ---- Paying it ---- */}
          <div className={card}>
            <p className={eyebrow}>Paying it back</p>
            <p className="mt-3 text-sm text-[var(--foreground)] mb-2">Are you still getting a benefit they can take it from?</p>
            <Chips<YesNoUnsure>
              label="Still on benefit"
              value={inp.onBenefit}
              onPick={(v) => set("onBenefit", v)}
              options={[
                { id: "yes", label: "Yes" },
                { id: "no", label: "No, I'm off benefit now" },
              ]}
            />
            {uc && inp.onBenefit !== "no" ? (
              <>
                <p className={q}>Your Universal Credit claim is for</p>
                <Chips<Household>
                  label="Who the claim is for"
                  value={inp.household}
                  onPick={(v) => set("household", v)}
                  options={[
                    { id: "single-u25", label: "Just me, under 25" },
                    { id: "single", label: "Just me, 25 or over" },
                    { id: "couple-u25", label: "A couple, both under 25" },
                    { id: "couple", label: "A couple, one or both 25 or over" },
                  ]}
                />
              </>
            ) : null}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {inp.onBenefit !== "no" ? (
                <TextField
                  id="op-taking"
                  label={`What are they taking ${uc ? "a month" : "a week"}?`}
                  value={inp.taking}
                  onChange={(v) => set("taking", v)}
                  placeholder={uc ? "e.g. £63.73" : "e.g. £14.40"}
                  inputMode="decimal"
                  hint="Leave it blank if it hasn't started."
                />
              ) : null}
              <TextField
                id="op-afford"
                label={`What could you manage ${uc || inp.onBenefit === "no" ? "a month" : "a week"}?`}
                value={inp.afford}
                onChange={(v) => set("afford", v)}
                placeholder="e.g. £25"
                inputMode="decimal"
                hint="After rent, council tax, energy and food. Be honest with yourself: a rate you can't keep is worse than a low one."
              />
            </div>
            <p className={q}>Would repaying at their rate mean any of these? Pick any that fit.</p>
            <div role="group" aria-label="Hardship" className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(
                [
                  { id: "food", label: "Not enough for food or heating" },
                  { id: "priority", label: "Falling behind on rent, council tax or energy" },
                  { id: "health", label: "It's making my health worse" },
                  { id: "kids", label: "My children going without" },
                ] as { id: Hardship; label: string }[]
              ).map((o) => {
                const on = inp.hardship.includes(o.id);
                return (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleHardship(o.id)}
                    className={`${chipBase} ${on ? chipOn : chipOff}`}
                  >
                    <span aria-hidden="true">{on ? "✓ " : ""}</span>
                    {o.label}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      ) : null}

      <AnnounceAnswer message={read ? overHeadline(inp, read) : null} />
      {read ? (
        <ReadBlock inp={inp} read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say where you live, which benefit and where you are with it, and the read appears: the three questions in
            the letter, which ones you can still challenge, the dates, and the letters to send.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => {
        setInp(BLANK_OVER);
        setCarriedSeed("");
      }} />
    </div>
  );
}

function ReadBlock({ inp, read, today }: { inp: OverInputs; read: OverRead; today: string }) {
  const [copied, setCopied] = useState<string>("");
  const rule = overRule();
  const letters = overLetters(inp, read, today);
  const reminders = remindersOf(inp, read, today);
  const clockRunning = read.daysLeft !== null && read.daysLeft >= 0;
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{overHeadline(inp, read)}</p>

      {clockRunning && read.kind !== "rate" && read.kind !== "waive" ? (
        <p className="mt-3 text-sm text-[var(--foreground)]">
          <span className="font-medium">
            {read.daysLeft === 0 ? "Today is the last day." : `${read.daysLeft} day${read.daysLeft === 1 ? "" : "s"} left.`}
          </span>{" "}
          {read.kind === "appeal"
            ? `The tribunal can accept a late appeal up to 13 months after the notice, but don't lean on it.`
            : `A late request can go in up to ${letterDate(read.lateBy)} with a good reason, but don't lean on it.`}
        </p>
      ) : null}

      {read.kind === "pointer" ? <PointerBody inp={inp} /> : null}

      {read.kind === "fraud" ? (
        <ol className="mt-4 space-y-3 text-sm text-[var(--foreground)] leading-relaxed list-decimal pl-5">
          {fraudSteps().map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      ) : null}

      {read.kind !== "pointer" && read.kind !== "fraud" ? (
        <>
          <p className="mt-4 text-sm text-[var(--foreground)] leading-relaxed">
            The letter reads like one debt. It&rsquo;s three separate decisions, and each has its own rule and its own way
            to push back. Here&rsquo;s where each one stands.
          </p>
          <ol className="mt-4 space-y-3">
            {doorsOf(inp, read).map((d, i) => (
              <li
                key={d.id}
                className={`rounded-lg border p-4 ${d.open ? "border-[var(--accent)]" : "border-[var(--border)]"}`}
              >
                <p className="text-sm font-semibold text-[var(--foreground)]">
                  {i + 1}. {d.q}
                </p>
                <p className="mt-1.5 text-sm text-[var(--foreground)] leading-relaxed">{d.status}</p>
                <p className="mt-1.5 text-sm text-[var(--muted)] leading-relaxed">{d.route}</p>
              </li>
            ))}
          </ol>
          <RateCompare inp={inp} read={read} />
          {inp.benefit === "carers" ? (
            <p className="mt-4 text-sm text-[var(--foreground)] leading-relaxed pl-3 border-l-2 border-[var(--accent)]">
              <span className="font-medium">Carer&rsquo;s Allowance and earnings.</span>{" "}An independent review (Sayce,
              November 2025) found the DWP&rsquo;s own guidance on averaging earnings that go up and down was unclear.
              About 200,000 cases are being looked at again, and about 25,000 debts reduced or cancelled. If your pay
              varied from week to week, ask in your letter whether your case is in that review. The earnings limit is
              £{CA_LIMIT} a week from April 2026.{" "}
              <Link href="/carers" className={link}>
                Check your earnings against the limit
              </Link>
              .
            </p>
          ) : null}
        </>
      ) : null}

      {reminders.length ? (
        <button type="button" onClick={() => downloadIcs(inp, reminders)} className={`mt-4 ${action}`}>
          Add {reminders.length === 1 ? "the date" : `the ${reminders.length} dates`} to your calendar (.ics)
        </button>
      ) : null}

      {letters.map((l) => (
        <div key={l.id} className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow} id={`overpaid-letter-${l.id}`}>
            {l.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{l.note}</p>
          <pre
            aria-labelledby={`overpaid-letter-${l.id}`}
            className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]"
          >
            {l.text}
          </pre>
          <button type="button" onClick={async () => setCopied((await copyText(l.text)) ? l.id : "no")} className={`mt-3 ${action}`}>
            {copied === l.id ? "Copied" : "Copy the letter"}
          </button>
        </div>
      ))}

      <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
        <p className={eyebrow}>Free help</p>
        <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
          <li>
            Citizens Advice and local welfare rights services check overpayment decisions for free, and know where the
            calculations usually go wrong.
          </li>
          <li>
            StepChange and National Debtline help with a statement of income and spending, and with other debts that
            should come first.
          </li>
          <li>
            Short of money now? Ask about a hardship payment, your council&rsquo;s local welfare scheme, or{" "}
            <Link href="/unlocks" className={link}>
              what your benefit already unlocks
            </Link>
            .
          </li>
        </ul>
        <p className="mt-3 text-xs text-[var(--muted)] leading-relaxed">
          Not legal advice. Deduction rates are from {RATES_FROM} and change each April. Great Britain only; Social
          Security Scotland benefits, tax credits and Northern Ireland get a pointer, not a full read.
        </p>
      </div>

      <div className="mt-5 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>Your line, to keep</p>
        <p className="mt-2 text-base leading-relaxed text-[var(--foreground)]">{rule}</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <button type="button" onClick={async () => setCopied((await copyText(rule)) ? "line" : "no")} className={action}>
            {copied === "line" ? "Copied your line" : "Copy your line"}
          </button>
          <button
            type="button"
            onClick={async () => setCopied((await copyText(overSummary(inp, read, today))) ? "all" : "no")}
            className={action}
          >
            {copied === "all" ? "Copied the whole read" : "Copy the whole read as text"}
          </button>
        </div>
        {copied === "no" ? <p className="mt-2 text-xs text-[var(--muted)]">Couldn&rsquo;t copy. Select the words above instead.</p> : null}
      </div>
      <Handoffs inp={inp} read={read} />
    </div>
  );
}

/** What the debt costs in time at their rate, and at yours. */
function RateCompare({ inp, read }: { inp: OverInputs; read: OverRead }) {
  const r = read.rate;
  const theirs = howLong(r, "taking");
  const yours = howLong(r, "afford");
  if (!read.amount || (!theirs && !yours)) return null;
  const unit = r.per === "month" || inp.onBenefit === "no" ? "a month" : "a week";
  return (
    <div className="mt-4 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>{money(read.amount)}, at two speeds</p>
      <dl className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        {theirs ? (
          <div>
            <dt className="text-[var(--muted)]">At {money(r.taking ?? r.cap ?? 0)} {unit}{r.taking ? " (theirs)" : " (the usual rate)"}</dt>
            <dd className="mt-1 text-lg font-semibold text-[var(--foreground)]">{theirs}</dd>
          </div>
        ) : null}
        {yours ? (
          <div>
            <dt className="text-[var(--muted)]">At {money(r.afford ?? 0)} {unit} (what you can manage)</dt>
            <dd className="mt-1 text-lg font-semibold text-[var(--foreground)]">{yours}</dd>
          </div>
        ) : null}
      </dl>
      <p className="mt-3 text-xs text-[var(--muted)] leading-relaxed">
        No interest is added to a benefit overpayment, so a slower rate costs you nothing extra. It only takes longer.
      </p>
    </div>
  );
}

function PointerBody({ inp }: { inp: OverInputs }) {
  if (inp.region === "ni")
    return (
      <p className="mt-4 text-sm text-[var(--foreground)] leading-relaxed">
        Northern Ireland&rsquo;s benefits are run by the Department for Communities, under rules that mirror Great
        Britain&rsquo;s but aren&rsquo;t identical. The same three questions apply: were you overpaid and by how much,
        can they take it back, and how fast. Ask for the calculation within a month, and ring Advice NI for a free check
        before you agree a rate.
      </p>
    );
  if (inp.benefit === "scot")
    return (
      <p className="mt-4 text-sm text-[var(--foreground)] leading-relaxed">
        Social Security Scotland decides its own overpayments, under its own rules and with its own route to challenge
        a decision (a redetermination, then an appeal). Ask it for the calculation and what it says caused the
        overpayment, and get a free check from Citizens Advice Scotland before you agree to repay. The rate is
        negotiable there too.
      </p>
    );
  return (
    <p className="mt-4 text-sm text-[var(--foreground)] leading-relaxed">
      Tax credits ended in April 2025, and old tax credit overpayments are being collected by the DWP. If you think the
      figure is wrong, say so in writing and ask for the calculation. Either way, ring DWP Debt Management on 0800 916
      0647 and agree a rate based on your income and spending. If you&rsquo;re on Universal Credit, deductions count
      towards the 15% cap.
    </p>
  );
}

type Handoff = { href: string; label: string; note: string };

function Handoffs({ inp, read }: { inp: OverInputs; read: OverRead }) {
  const s = inp.what;
  const list: Handoff[] = [];
  if (read.kind === "appeal" || read.kind === "waiting") {
    list.push({
      href: withSubject("/challenge", s),
      label: "Taking a benefit decision to the tribunal",
      note: "How the reconsideration and appeal work, what to send, and the dates.",
    });
  }
  if (read.hardship || inp.onBenefit === "no") {
    list.push({
      href: withSubject("/budget", s),
      label: "More debts than money?",
      note: "Which come first (rent, council tax, energy), and what to offer each.",
    });
  }
  if (inp.benefit === "uc") {
    list.push({
      href: "/uc",
      label: "Check your Universal Credit payment",
      note: "Earnings in the wrong assessment period are the commonest cause of a UC overpayment. See how your pay should have counted.",
    });
  }
  list.push({
    href: withSubject("/rule", s),
    label: "Make reporting a habit",
    note: "A change reported the day it happens, in writing, is the best defence against the next one.",
  });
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
        <Link href="/writing/three-questions-in-one-letter" className={link}>
          Three questions in one letter
        </Link>
        .
      </p>
    </div>
  );
}

function OverExample({ today }: { today: string }) {
  const ex = overExample(today);
  const read = readOver(ex, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
        A worked example — nothing here is saved
      </p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Pat is 72 and gets Pension Credit. A small pension from an old job started in{" "}
        {new Date(`${ex.fromOn}T00:00:00`).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}, and Pat rang
        the Pension Service that week to report it. The payments didn&rsquo;t change. Then a letter dated{" "}
        {letterDate(ex.letterOn)}{" "}said Pat had been overpaid £2,140 through &ldquo;failure to disclose&rdquo;, to be
        taken at £14.40 a week.
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{overHeadline(ex, read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          Pension Credit isn&rsquo;t Universal Credit. It can only be taken back if Pat failed to report the change and
          that caused the overpayment, and it&rsquo;s for the DWP to show that. Pat told them. So the reconsideration
          goes in by {read.mrBy ? actDate(read.mrBy) : "the end of the month"}, saying when and how, and asking for the
          calculation and the record of the call. Meanwhile, at £14.40 a week the debt would run for{" "}
          {howLong(read.rate, "taking")}, so Pat also rings DWP Debt Management to say the decision is being challenged and asks for recovery to be paused until it&rsquo;s answered.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}letter.
      </p>
    </div>
  );
}
