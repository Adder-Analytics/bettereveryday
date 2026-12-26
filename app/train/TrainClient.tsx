"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { readCarriedSubject, clearCarriedSubject, withSubject } from "../data/carry";
import CarriedNote from "../components/CarriedNote";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import { moneyInvalid } from "../data/worth";
import {
  BLANK_JOURNEY,
  BLANK_TRAIN,
  DIVISORS,
  MAX_JOURNEYS,
  actDate,
  claimMessage,
  complaintMessage,
  isISODate,
  lateWords,
  ombudsmanMessage,
  onTheDayLines,
  parseTrainInputs,
  pence,
  readTrain,
  todayISO,
  trainBody,
  trainExample,
  trainHeadline,
  trainRule,
  trainSummary,
  type Journey,
  type Late,
  type Scheme,
  type Season,
  type Stage,
  type Ticket,
  type TrainInputs,
  type TrainRead,
  type Travelled,
  type Why,
} from "../data/train";

/**
 * Train late or cancelled (/train)
 *
 * The instrument for Delay Repay. Unlike a flight, the cause doesn't matter:
 * the company pays for weather and trespass the same as for its own faults.
 * Its only real defence is the 28-day clock and how small each claim feels.
 * So the tool keeps a log, prices each delay to the penny, dates every
 * deadline, and adds up what a season of them is worth.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/train.ts` so it can be checked without a browser.
 */

const STORE_KEY = "train:v1";

const inputClass =
  "w-full px-3 py-2 text-base rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors";
const chipBase =
  "text-sm px-3 py-1.5 rounded-lg border transition-colors cursor-pointer text-left";
const chipOn = "border-[var(--accent)] text-[var(--accent)] font-medium";
const chipOff =
  "border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]";
const eyebrow =
  "text-xs font-semibold uppercase tracking-widest text-[var(--muted)]";
const card =
  "mt-5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6";
const link = "text-[var(--accent)] hover:opacity-70 transition-opacity";
const action = "text-sm font-medium text-[var(--accent)] hover:opacity-70 transition-opacity";

function loadInputs(): TrainInputs {
  if (typeof window === "undefined") return BLANK_TRAIN;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseTrainInputs(JSON.parse(raw)) : BLANK_TRAIN;
  } catch {
    return BLANK_TRAIN;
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

function dayAfter(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const next = new Date(y, m - 1, d + 1);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${next.getFullYear()}${p(next.getMonth() + 1)}${p(next.getDate())}`;
}

type CalItem = { on: string; summary: string; body: string };

/** The dates that matter, as all-day events. */
function calendarItems(inp: TrainInputs, read: TrainRead): CalItem[] {
  const route = inp.route.trim() || "the train";
  const items: CalItem[] = [];
  if (read.kind === "claim") {
    read.rows
      .filter((r) => r.amount > 0 && !r.expired)
      .forEach((r) =>
        items.push({
          on: r.deadline,
          summary: `Last day to claim Delay Repay: ${route}, ${r.date}`,
          body: `${pence(r.amount)} for being ${lateWords(r.late)}. The claim has to reach the company within 28 days.`,
        }),
      );
  }
  if (read.chaseOn && read.kind === "wait") {
    items.push({ on: read.chaseOn, summary: `Chase Delay Repay: ${route}`, body: "A month since the claim. If it hasn't been paid, send the complaint." });
  }
  if (read.ombudsmanFrom && read.kind === "complain") {
    items.push({ on: read.ombudsmanFrom, summary: `Rail Ombudsman opens: ${route}`, body: "40 working days since the complaint. If it isn't sorted, take it to the Rail Ombudsman. Free." });
  }
  if (read.ombudsmanBy && read.kind === "ombudsman") {
    items.push({ on: read.ombudsmanBy, summary: `Last day for the Rail Ombudsman: ${route}`, body: "12 months from the final response." });
  }
  return items.filter((i) => isISODate(i.on));
}

function downloadIcs(inp: TrainInputs, read: TrainRead): void {
  const items = calendarItems(inp, read);
  if (!items.length) return;
  const events = items.map((it, n) => [
    "BEGIN:VEVENT",
    `UID:train-${todayISO()}-${it.on}-${n}@bettereveryday`,
    `DTSTAMP:${icsStamp()}`,
    `DTSTART;VALUE=DATE:${it.on.replace(/-/g, "")}`,
    `DTEND;VALUE=DATE:${dayAfter(it.on)}`,
    `SUMMARY:${icsEscape(it.summary)}`,
    `DESCRIPTION:${icsEscape(`${it.body}\n${SITE_URL}/train`)}`,
    "END:VEVENT",
  ]);
  const blob = new Blob([wrapCalendar(events, "Train delays")], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "train-delay-dates.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/** A row of mutually exclusive answers. */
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

const LATE_OPTIONS: { id: Late; label: string }[] = [
  { id: "lt15", label: "Under 15 minutes" },
  { id: "15to29", label: "15 to 29 minutes" },
  { id: "30to59", label: "30 to 59 minutes" },
  { id: "60to119", label: "1 to 2 hours" },
  { id: "120plus", label: "2 hours or more" },
];

/** How many journey rows this ticket gets by default. */
function rowsFor(ticket: Ticket): number {
  return ticket === "return" ? 2 : 1;
}

export default function TrainClient() {
  const [inp, setInp] = useState<TrainInputs>(BLANK_TRAIN);
  const [hydrated, setHydrated] = useState(false);
  const [carriedSeed, setCarriedSeed] = useState("");
  const [showExample, setShowExample] = useState(false);
  const [today] = useState(() => todayISO());

  useEffect(() => {
    const loaded = loadInputs();
    const carried = readCarriedSubject();
    const seeded = Boolean(carried) && !loaded.route.trim();
    /* eslint-disable react-hooks/set-state-in-effect -- one-time hydration from
       browser storage and the URL; intentionally synchronous on mount. */
    setInp(seeded ? { ...loaded, route: carried } : loaded);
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

  const set = <K extends keyof TrainInputs>(k: K, v: TrainInputs[K]) =>
    setInp((prev) => ({ ...prev, [k]: v }));

  const pickTicket = (t: Ticket) =>
    setInp((prev) => {
      const want = rowsFor(t);
      let journeys = prev.journeys.slice();
      if (t !== "season") journeys = journeys.slice(0, want);
      while (journeys.length < want) journeys.push({ ...BLANK_JOURNEY });
      return { ...prev, ticket: t, journeys };
    });

  const setJourney = (i: number, patch: Partial<Journey>) =>
    setInp((prev) => ({
      ...prev,
      journeys: prev.journeys.map((j, n) => (n === i ? { ...j, ...patch } : j)),
    }));

  const addJourney = () =>
    setInp((prev) =>
      prev.journeys.length >= MAX_JOURNEYS ? prev : { ...prev, journeys: [...prev.journeys, { ...BLANK_JOURNEY }] },
    );

  const removeJourney = (i: number) =>
    setInp((prev) => ({ ...prev, journeys: prev.journeys.filter((_, n) => n !== i) }));

  const read = useMemo(() => readTrain(inp, today), [inp, today]);
  const claimed = inp.stage === "waiting" || inp.stage === "refused" || inp.stage === "underpaid" || inp.stage === "ignored";
  const disputed = inp.stage === "refused" || inp.stage === "underpaid" || inp.stage === "ignored";
  const priceBad = moneyInvalid(inp.price);

  return (
    <div>
      {/* ---- New here? A read-only worked example ---- */}
      <div className="mb-5">
        <button
          type="button"
          onClick={() => setShowExample((s) => !s)}
          aria-expanded={showExample}
          className="text-sm text-[var(--accent)] hover:opacity-70 transition-opacity"
        >
          {showExample ? "Hide the worked example ↑" : "New here? See a worked example ↓"}
        </button>
        {showExample ? <TrainExample today={today} /> : null}
      </div>

      {/* ---- The ticket ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <label htmlFor="train-route" className={`block ${eyebrow} mb-2`}>
          Which journey?
        </label>
        <input
          id="train-route"
          type="text"
          value={inp.route}
          onChange={(e) => set("route", e.target.value)}
          placeholder="e.g. Reading to London Paddington"
          className={inputClass}
        />
        <CarriedNote
          show={carriedSeed !== "" && inp.route.trim() === carriedSeed}
          onClear={() => {
            set("route", "");
            setCarriedSeed("");
          }}
        />
        <label htmlFor="train-company" className="block mt-4 text-sm text-[var(--foreground)] mb-2">
          Which train company? <span className="text-[var(--muted)]">(optional)</span>
        </label>
        <input
          id="train-company"
          type="text"
          value={inp.company}
          onChange={(e) => set("company", e.target.value)}
          placeholder="The one whose train was late"
          className={inputClass}
        />
        <p className="mt-5 text-sm text-[var(--foreground)] mb-2">What kind of ticket?</p>
        <Chips<Ticket>
          label="Ticket type"
          value={inp.ticket}
          onPick={pickTicket}
          options={[
            { id: "single", label: "A single (Advance, Off-Peak or Anytime)" },
            { id: "return", label: "A return" },
            { id: "season", label: "A season ticket" },
          ]}
        />
        {inp.ticket === "season" ? (
          <>
            <p className="mt-4 text-sm text-[var(--foreground)] mb-2">Which season?</p>
            <Chips<Season>
              label="Season length"
              value={inp.season}
              onPick={(v) => set("season", v)}
              options={[
                { id: "week", label: "Weekly" },
                { id: "month", label: "Monthly" },
                { id: "year", label: "Annual" },
                { id: "flexi", label: "Flexi Season (8 days in 28)" },
              ]}
            />
          </>
        ) : null}
        {inp.ticket ? (
          <>
            <label htmlFor="train-price" className="block mt-5 text-sm text-[var(--foreground)] mb-2">
              {inp.ticket === "season" ? "What did the season cost?" : inp.ticket === "return" ? "What did the return cost, both ways?" : "What did the ticket cost?"}
            </label>
            <input
              id="train-price"
              type="text"
              inputMode="decimal"
              value={inp.price}
              onChange={(e) => set("price", e.target.value)}
              placeholder={inp.ticket === "season" ? "e.g. £5,104" : "e.g. £42.50"}
              aria-invalid={priceBad}
              className={`${inputClass} sm:max-w-[14rem]`}
            />
            {priceBad ? (
              <p className="mt-1.5 text-xs text-[var(--muted)]">
                Couldn&rsquo;t read that as an amount. Try something like £42.50.
              </p>
            ) : inp.ticket === "season" && inp.season ? (
              <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">
                Most companies count a {inp.season === "flexi" ? "Flexi Season" : inp.season === "year" ? "annual season" : `${inp.season}ly season`} as{" "}
                {DIVISORS[inp.season]} single journeys, so each delay is priced
                from the cost divided by {DIVISORS[inp.season]}.
              </p>
            ) : null}
          </>
        ) : null}
        <p className="mt-5 text-sm text-[var(--foreground)] mb-2">Did you travel?</p>
        <Chips<Travelled>
          label="Did you travel"
          value={inp.travelled}
          onPick={(v) => set("travelled", v)}
          cols={1}
          options={[
            { id: "yes", label: "Yes, and got there late" },
            { id: "no", label: "No: it was cancelled or delayed, so I didn't go" },
          ]}
        />
      </div>

      {/* ---- The delays ---- */}
      {inp.ticket && inp.travelled === "yes" ? (
        <div className={card}>
          <p className={eyebrow}>{inp.ticket === "season" ? "Your delays" : "The delay"}</p>
          <p className="mt-3 text-sm text-[var(--foreground)] mb-2">Does the company pay from 15 minutes or 30?</p>
          <Chips<Scheme>
            label="Delay Repay scheme"
            value={inp.scheme}
            onPick={(v) => set("scheme", v)}
            options={[
              { id: "dr15", label: "From 15 minutes (Delay Repay 15)" },
              { id: "dr30", label: "From 30 minutes (Delay Repay 30)" },
              { id: "unsure", label: "Not sure" },
            ]}
          />
          <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">
            Most companies now pay from 15 minutes. It&rsquo;s on their Delay
            Repay page.
          </p>
          <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
            How late you got to the station on your ticket, not where you
            changed. Realtime Trains shows the actual arrival time of any
            service.
          </p>
          <ul className="mt-3 space-y-4">
            {inp.journeys.map((j, i) => {
              const legLabel =
                inp.ticket === "return" ? (i === 0 ? "Outward" : "Return") : inp.ticket === "season" ? `Delay ${i + 1}` : "Your journey";
              const row = read?.rows.find((r) => r.index === i);
              return (
                <li key={i} className="rounded-lg border border-[var(--border)] p-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-sm font-medium text-[var(--foreground)]">{legLabel}</p>
                    {inp.ticket === "season" ? (
                      <button type="button" onClick={() => removeJourney(i)} className="text-xs text-[var(--muted)] hover:text-[var(--foreground)]">
                        Remove
                      </button>
                    ) : null}
                  </div>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor={`train-date-${i}`} className="block text-xs text-[var(--muted)] mb-1">
                        Date
                      </label>
                      <input
                        id={`train-date-${i}`}
                        type="date"
                        value={j.date}
                        max={today}
                        onChange={(e) => setJourney(i, { date: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`train-late-${i}`} className="block text-xs text-[var(--muted)] mb-1">
                        How late
                      </label>
                      <select
                        id={`train-late-${i}`}
                        value={j.late}
                        onChange={(e) => setJourney(i, { late: e.target.value as Late })}
                        className={inputClass}
                      >
                        <option value="">Choose</option>
                        {LATE_OPTIONS.map((o) => (
                          <option key={o.id} value={o.id}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <label htmlFor={`train-note-${i}`} className="block mt-3 text-xs text-[var(--muted)] mb-1">
                    Which train <span>(optional)</span>
                  </label>
                  <input
                    id={`train-note-${i}`}
                    type="text"
                    value={j.note}
                    onChange={(e) => setJourney(i, { note: e.target.value })}
                    placeholder="e.g. 07:32 to Paddington"
                    className={inputClass}
                  />
                  {row ? (
                    <p className="mt-2 text-sm text-[var(--foreground)]" aria-live="polite">
                      {row.amount > 0 ? (
                        <>
                          Worth <span className="font-medium">{pence(row.amount)}</span>
                          {row.high > row.amount ? <> (or {pence(row.high)} at some companies)</> : null}.{" "}
                          {row.expired ? (
                            <span className="text-[var(--muted)]">Past 28 days.</span>
                          ) : (
                            <span className="text-[var(--muted)]">
                              Claim by {actDate(row.deadline)}
                              {row.daysLeft <= 7 ? <strong className="font-medium text-[var(--accent)]">{row.daysLeft <= 0 ? " (today)" : ` (${row.daysLeft} day${row.daysLeft === 1 ? "" : "s"} left)`}</strong> : null}.
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="text-[var(--muted)]">Below the threshold: nothing for this one.</span>
                      )}
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ul>
          {inp.ticket === "season" && inp.journeys.length < MAX_JOURNEYS ? (
            <button type="button" onClick={addJourney} className={`mt-4 ${action}`}>
              {inp.journeys.length ? "+ Add another delay" : "+ Add a delay"}
            </button>
          ) : null}
          {inp.ticket === "season" ? (
            <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
              Keep the log here as delays happen. It stays in this browser,
              and each one shows the day its claim runs out.
            </p>
          ) : null}

          <label htmlFor="train-spent" className="block mt-6 text-sm text-[var(--foreground)] mb-2">
            Did the delay cost you anything else?{" "}
            <span className="text-[var(--muted)]">(optional)</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-[10rem_1fr] gap-3">
            <input
              id="train-spent"
              type="text"
              inputMode="decimal"
              value={inp.spent}
              onChange={(e) => set("spent", e.target.value)}
              placeholder="e.g. £35"
              aria-invalid={moneyInvalid(inp.spent)}
              className={inputClass}
            />
            <input
              aria-label="What it was for"
              type="text"
              value={inp.spentWhat}
              onChange={(e) => set("spentWhat", e.target.value)}
              placeholder="e.g. a taxi home after the last train was cancelled"
              className={inputClass}
            />
          </div>
          <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">
            Taxis, a hotel, a missed flight. Not part of Delay Repay, but you
            can ask, and the Ombudsman can consider it.
          </p>
        </div>
      ) : null}

      {/* ---- Where it's got to ---- */}
      {inp.ticket && inp.travelled === "yes" ? (
        <div className={card}>
          <p className={eyebrow}>Where it&rsquo;s got to</p>
          <p className="mt-3 text-sm text-[var(--foreground)] mb-2">Have you claimed?</p>
          <Chips<Stage>
            label="Where it's got to"
            value={inp.stage}
            onPick={(v) => set("stage", v)}
            options={[
              { id: "none", label: "Not yet" },
              { id: "waiting", label: "Yes, and I'm waiting" },
              { id: "refused", label: "Yes, and they refused" },
              { id: "underpaid", label: "Yes, and they paid less than this" },
              { id: "ignored", label: "Yes, and nothing for over a month" },
            ]}
          />
          {claimed ? (
            <>
              <label htmlFor="train-claimed" className="block mt-4 text-sm text-[var(--foreground)] mb-2">
                When did you claim? <span className="text-[var(--muted)]">(optional)</span>
              </label>
              <input
                id="train-claimed"
                type="date"
                value={inp.claimedOn}
                max={today}
                onChange={(e) => set("claimedOn", e.target.value)}
                className={`${inputClass} sm:max-w-[14rem]`}
              />
            </>
          ) : null}
          {inp.stage === "underpaid" ? (
            <>
              <label htmlFor="train-paid" className="block mt-4 text-sm text-[var(--foreground)] mb-2">
                What did they pay?
              </label>
              <input
                id="train-paid"
                type="text"
                inputMode="decimal"
                value={inp.paid}
                onChange={(e) => set("paid", e.target.value)}
                placeholder="e.g. £5"
                aria-invalid={moneyInvalid(inp.paid)}
                className={`${inputClass} sm:max-w-[14rem]`}
              />
            </>
          ) : null}
          {inp.stage === "refused" || inp.stage === "underpaid" ? (
            <>
              <p className="mt-4 text-sm text-[var(--foreground)] mb-2">What reason did they give?</p>
              <Chips<Why>
                label="Their reason"
                value={inp.why}
                onPick={(v) => set("why", v)}
                options={[
                  { id: "cause", label: "It wasn't their fault (weather, trespass, Network Rail)" },
                  { id: "minutes", label: "The train wasn't that late" },
                  { id: "proof", label: "They couldn't verify the ticket or journey" },
                  { id: "late", label: "I claimed too late" },
                  { id: "other", label: "Something else, or no reason" },
                ]}
              />
            </>
          ) : null}
          {disputed ? (
            <>
              <label htmlFor="train-complained" className="block mt-4 text-sm text-[var(--foreground)] mb-2">
                If you&rsquo;ve already appealed or complained, when?{" "}
                <span className="text-[var(--muted)]">(optional)</span>
              </label>
              <input
                id="train-complained"
                type="date"
                value={inp.complainedOn}
                max={today}
                onChange={(e) => set("complainedOn", e.target.value)}
                className={`${inputClass} sm:max-w-[14rem]`}
              />
              <label className="mt-4 flex items-start gap-2 text-sm text-[var(--foreground)]">
                <input
                  type="checkbox"
                  checked={inp.deadlock}
                  onChange={(e) => set("deadlock", e.target.checked)}
                  className="mt-1"
                />
                <span>They&rsquo;ve sent a final response (a &ldquo;deadlock&rdquo; letter)</span>
              </label>
              {inp.deadlock ? (
                <>
                  <label htmlFor="train-final" className="block mt-3 text-sm text-[var(--foreground)] mb-2">
                    When? <span className="text-[var(--muted)]">(optional)</span>
                  </label>
                  <input
                    id="train-final"
                    type="date"
                    value={inp.finalOn}
                    max={today}
                    onChange={(e) => set("finalOn", e.target.value)}
                    className={`${inputClass} sm:max-w-[14rem]`}
                  />
                </>
              ) : null}
            </>
          ) : null}
        </div>
      ) : null}

      {/* ---- The read ---- */}
      <AnnounceAnswer message={read ? trainHeadline(inp, read, today) : null} />
      {read ? (
        <ReadBlock inp={inp} read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say what ticket you had, what it cost, and how late each train
            was, and the read appears: what each delay is worth to the penny,
            the day each claim runs out, and what to send if they say no.
          </p>
        </div>
      )}
      <ClearCallButton
        storeKey={STORE_KEY}
        onReset={() => {
          setInp(BLANK_TRAIN);
          setCarriedSeed("");
        }}
      />
    </div>
  );
}

function MessageBox({
  title,
  note,
  text,
  copied,
  onCopy,
  id,
}: {
  title: string;
  note?: string;
  text: string;
  copied: boolean;
  onCopy: () => void;
  id: string;
}) {
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow} id={id}>{title}</p>
      {note ? <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{note}</p> : null}
      <pre
        aria-labelledby={id}
        className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]"
      >
        {text}
      </pre>
      <button type="button" onClick={onCopy} className={`mt-3 ${action}`}>
        {copied ? "Copied" : "Copy the message"}
      </button>
    </div>
  );
}

function ReadBlock({ inp, read, today }: { inp: TrainInputs; read: TrainRead; today: string }) {
  const [copied, setCopied] = useState<"" | "claim" | "comp" | "om" | "line" | "all" | "no">("");
  const rule = trainRule();
  const om = ombudsmanMessage(inp, read);
  const comp = complaintMessage(inp, read, today);
  const showClaim = read.kind === "claim" || read.kind === "refund" || read.kind === "late";
  const claim = showClaim ? claimMessage(inp, read) : null;
  const cal = calendarItems(inp, read);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">
        {trainHeadline(inp, read, today)}
      </p>
      <p className="mt-4 text-sm text-[var(--foreground)] leading-relaxed">{trainBody(inp, read)}</p>

      {read.kind === "claim" && (read.lost > 0 || read.yearly) ? (
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {read.lost > 0 ? (
            <div className="rounded-lg border border-[var(--border)] p-4">
              <p className={eyebrow}>Already gone</p>
              <p className="mt-1 text-xl font-semibold text-[var(--foreground)]">{pence(read.lost)}</p>
              <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">
                Delays past 28 days. You can still ask, but they can refuse.
              </p>
            </div>
          ) : null}
          {read.yearly ? (
            <div className="rounded-lg border border-[var(--border)] p-4">
              <p className={eyebrow}>A year like the last four weeks</p>
              <p className="mt-1 text-xl font-semibold text-[var(--foreground)]">about £{read.yearly.toLocaleString("en-GB")}</p>
              <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">
                Each claim feels like pennies. Added up, it&rsquo;s{" "}
                {read.price > 0 ? `${Math.round((read.yearly / read.price) * 100)}% of the ticket` : "real money"}.
              </p>
            </div>
          ) : null}
        </div>
      ) : null}

      {om ? (
        <MessageBox
          id="train-om-msg"
          title="For the Rail Ombudsman"
          note="Paste it into the Rail Ombudsman's online form. Attach the ticket, your claim and every reply."
          text={om}
          copied={copied === "om"}
          onCopy={async () => setCopied((await copyText(om)) ? "om" : "no")}
        />
      ) : null}

      {comp ? (
        <MessageBox
          id="train-comp-msg"
          title={read.kind === "ombudsman" ? "The complaint you sent, or should have" : "Your appeal or complaint"}
          note="Use the appeal option on the claim form if there is one; otherwise the company's complaints form, so it's dated. Fill in the square brackets."
          text={comp}
          copied={copied === "comp"}
          onCopy={async () => setCopied((await copyText(comp)) ? "comp" : "no")}
        />
      ) : null}

      {claim ? (
        <MessageBox
          id="train-claim-msg"
          title={read.kind === "refund" ? "Your refund request" : read.kind === "late" ? "Your late claim" : "What to put in the claim"}
          note={
            read.kind === "refund"
              ? "Send it to whoever sold you the ticket: the train company or the app."
              : "Most claim forms take one journey at a time: use a line per claim, and paste the text into the notes box if there is one. Have a photo of the ticket ready."
          }
          text={claim}
          copied={copied === "claim"}
          onCopy={async () => setCopied((await copyText(claim)) ? "claim" : "no")}
        />
      ) : null}

      {read.chaseOn && read.kind === "wait" ? (
        <p className="mt-4 text-sm text-[var(--foreground)]">
          Chase if unpaid: <span className="font-medium">{actDate(read.chaseOn)}</span>
        </p>
      ) : null}
      {read.ombudsmanFrom && read.kind === "complain" ? (
        <p className="mt-4 text-sm text-[var(--foreground)]">
          Rail Ombudsman opens: <span className="font-medium">{actDate(read.ombudsmanFrom)}</span>
        </p>
      ) : null}
      {cal.length ? (
        <button type="button" onClick={() => downloadIcs(inp, read)} className={`mt-3 ${action}`}>
          {cal.length > 1 ? `Add the ${cal.length} dates to your calendar (.ics)` : "Add the date to your calendar (.ics)"}
        </button>
      ) : null}

      <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
        <p className={eyebrow}>On the day, whatever the scheme says</p>
        <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
          {onTheDayLines().map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        Delay Repay on National Rail in Great Britain; not legal advice. Each
        company publishes its own scheme, and a few differ: some pay double
        for two-hour delays on a season, some open-access operators start at
        an hour, and season divisors can vary. The government has promised
        automatic compensation and a single claims service under Great
        British Railways, with no date yet. Until then, the 28 days are
        yours to watch. London Underground, Overground and Elizabeth line
        delays are claimed from TfL.
      </p>

      <div className="mt-5 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>Your line, to keep</p>
        <p className="mt-2 text-base leading-relaxed text-[var(--foreground)]">{rule}</p>
        <p className="mt-3 text-xs text-[var(--muted)] leading-relaxed">
          Bookmark the company&rsquo;s claim form on your phone, and keep a
          photo of your season ticket in the same album. That&rsquo;s most of
          the effort a claim takes.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <button
            type="button"
            onClick={async () => setCopied((await copyText(rule)) ? "line" : "no")}
            className={action}
          >
            {copied === "line" ? "Copied your line" : "Copy your line"}
          </button>
          <button
            type="button"
            onClick={async () => setCopied((await copyText(trainSummary(inp, read, today))) ? "all" : "no")}
            className={action}
          >
            {copied === "all" ? "Copied the whole plan" : "Copy the whole plan as text"}
          </button>
        </div>
        {copied === "no" ? (
          <p className="mt-2 text-xs text-[var(--muted)]">
            Couldn&rsquo;t copy. Select the words above instead.
          </p>
        ) : null}
      </div>
      <Handoffs inp={inp} />
    </div>
  );
}

type Handoff = { href: string; label: string; note: string };

function Handoffs({ inp }: { inp: TrainInputs }) {
  const s = inp.route;
  const list: Handoff[] = [
    {
      href: withSubject("/flight", "the flight I missed"),
      label: "If you were heading for a flight",
      note: "A flight is a different scheme, with fixed amounts by distance and an excuse clause the airline has to prove.",
    },
    {
      href: withSubject("/workcosts", "travel between work sites"),
      label: "If you travel for work",
      note: "Ordinary commuting isn't tax-deductible, but travel to a temporary workplace or between sites can be. Check what you're owed.",
    },
    {
      href: withSubject("/rule", s),
      label: "Make it a standing rule",
      note: "Fifteen minutes late, claim it before you leave the platform. Decide it once.",
    },
  ];
  return (
    <div className="mt-5 pt-5 border-t border-[var(--border)]">
      <p className={eyebrow}>Where to take it next</p>
      <ul className="mt-3 space-y-2.5 text-sm text-[var(--muted)] leading-relaxed">
        {list.map((h) => (
          <li key={h.href}>
            <Link
              href={h.href}
              className="text-[var(--accent)] hover:opacity-70 transition-opacity font-medium"
            >
              {h.label} →
            </Link>{" "}
            {h.note}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        More on why this works:{" "}
        <Link href="/writing/the-clock-is-their-only-excuse" className={link}>
          The clock is their only excuse
        </Link>
        .
      </p>
    </div>
  );
}

/**
 * The worked example, read-only. Runs the same read the live tool does on a
 * fixed case, so a newcomer sees a finished pass without anything landing in
 * their own fields or storage.
 */
function TrainExample({ today }: { today: string }) {
  const ex = trainExample(today);
  const read = readTrain(ex, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
        A worked example — nothing here is saved
      </p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Sam commutes Reading to Paddington on a £5,104 annual season. Five
        delays in five weeks: 20 minutes here, 40 there, an hour and ten one
        evening. Each one felt like it was worth a few pounds at most, and
        the form wanted a photo of the ticket, so Sam never claimed.
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">
          {trainHeadline(ex, read, today)}
        </p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          The season counts as 464 journeys, so each is worth{" "}
          {pence(read.perJourney)}: {pence(read.perJourney / 4)} for a
          20-minute delay, {pence(read.perJourney / 2)} for 40, the whole{" "}
          {pence(read.perJourney)} for an hour. The oldest delay, worth{" "}
          {pence(read.lost)}, is already past 28 days. The other four come to{" "}
          {pence(read.open)}, and if the last four weeks are typical, a year
          of them is about £{(read.yearly ?? 0).toLocaleString("en-GB")}. Sam bookmarked the form
          and claims from the platform now.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}journeys.
      </p>
    </div>
  );
}
