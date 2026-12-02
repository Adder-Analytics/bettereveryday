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
  BLANK_CM,
  CM_EXAMPLE,
  PATTERNS,
  actDate,
  cmActions,
  cmBody,
  cmHeadline,
  cmLetters,
  cmNotes,
  cmPayWays,
  cmReminders,
  cmRule,
  cmSummary,
  isISODate,
  letterDate,
  money,
  parseCmInputs,
  readMaintenance,
  toMonthly,
  todayISO,
  whole,
  type CmBasis,
  type CmInputs,
  type CmPeriod,
  type CmRead,
  type CmRegion,
  type CmRole,
  type CmStage,
  type CmYesNo,
} from "../data/maintenance";

/**
 * Child maintenance: what's the fair figure, and do you need the CMS?
 * (/maintenance)
 *
 * The instrument for separated parents in the UK. Every private arrangement
 * is negotiated in the shadow of the statutory formula, because either parent
 * can ask the Child Maintenance Service to work it out. So the tool computes
 * that figure transparently, step by step, draws the overnight-stay bands
 * (sharp notches) so the nights conversation can stay about the children,
 * prices the three ways to pay, dates the changes as children turn 16 and 20,
 * and writes the message and the agreement.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/maintenance.ts` so it can be checked without a browser.
 */

const STORE_KEY = "maintenance:v1";

const inputClass =
  "w-full px-3 py-2 text-base rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors";
const chipBase = "text-sm px-3 py-1.5 rounded-lg border transition-colors cursor-pointer text-left";
const chipOn = "border-[var(--accent)] text-[var(--accent)] font-medium";
const chipOff = "border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]";
const eyebrow = "text-xs font-semibold uppercase tracking-widest text-[var(--muted)]";
const card = "mt-5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6";
const link = "text-[var(--accent)] hover:opacity-70 transition-opacity";
const action = "text-sm font-medium text-[var(--accent)] hover:opacity-70 transition-opacity";
const MONEY_BAD = "Couldn't read that as an amount. Try something like £36,000.";

function loadInputs(): CmInputs {
  if (typeof window === "undefined") return BLANK_CM;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseCmInputs(JSON.parse(raw)) : BLANK_CM;
  } catch {
    return BLANK_CM;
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

function downloadIcs(list: { on: string; title: string; body: string }[]): void {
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
        `UID:maintenance-${todayISO()}-${r.on}-${r.title.length}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/maintenance`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Child maintenance")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `child-maintenance-${list[0].on}.ics`;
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
  cols?: 1 | 2 | 4;
}) {
  const grid = cols === 4 ? "grid-cols-4" : cols === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1";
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

function MoneyField({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
  optional = true,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  hint?: string;
  optional?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-[var(--foreground)] mb-2">
        {label} {optional ? <span className="text-[var(--muted)]">(optional)</span> : null}
      </label>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={moneyInvalid(value)}
        className={inputClass}
      />
      {moneyInvalid(value) ? <p className="mt-1.5 text-xs text-[var(--muted)]">{MONEY_BAD}</p> : null}
      {hint ? <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">{hint}</p> : null}
    </div>
  );
}

const opts = (labels: string[]) => labels.map((l) => ({ id: l.replace("+", ""), label: l }));
const HERE_OPTS = opts(["1", "2", "3", "4"]);
const OTHERS_OPTS = opts(["0", "1", "2", "3+"]);
const ELSEWHERE_OPTS = opts(["0", "1", "2", "3"]);

export default function MaintenanceClient() {
  const [inp, setInp] = useState<CmInputs>(BLANK_CM);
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

  const set = <K extends keyof CmInputs>(k: K, v: CmInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const setBirth = (i: number, v: string) =>
    setInp((prev) => {
      const births = [...prev.births];
      while (births.length <= i) births.push("");
      births[i] = v;
      return { ...prev, births };
    });

  const read = useMemo(() => readMaintenance(inp, today), [inp, today]);
  const started = inp.role !== "" && inp.region !== "";
  const here = Math.max(1, Number.parseInt(inp.here, 10) || 1);
  const payer = inp.role === "pay" ? "your" : "the paying parent's";
  const payerSubj = inp.role === "pay" ? "you" : "the paying parent";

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
        {showExample ? <CmExample today={today} /> : null}
      </div>

      {/* ---- Who and where ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className="text-sm text-[var(--foreground)] mb-2">Which are you?</p>
        <Chips<CmRole>
          label="Which parent you are"
          value={inp.role}
          onPick={(v) => set("role", v)}
          cols={1}
          options={[
            { id: "pay", label: "The children live mostly with the other parent; I'd pay" },
            { id: "receive", label: "The children live mostly with me; I'd receive" },
            { id: "both", label: "We're working it out together" },
          ]}
        />
        <p className="mt-5 text-sm text-[var(--foreground)] mb-2">Where do the children live?</p>
        <Chips<CmRegion>
          label="Where the children live"
          value={inp.region}
          onPick={(v) => set("region", v)}
          options={[
            { id: "gb", label: "England, Scotland or Wales" },
            { id: "ni", label: "Northern Ireland" },
          ]}
        />
        {started ? (
          <>
            <p className="mt-5 text-sm text-[var(--foreground)] mb-2">Where are you now?</p>
            <Chips<CmStage>
              label="Where you are now"
              value={inp.stage}
              onPick={(v) => set("stage", v)}
              options={[
                { id: "none", label: "Nothing agreed yet" },
                { id: "family", label: "We have a private arrangement" },
                { id: "direct", label: "A CMS case, on Direct Pay" },
                { id: "collect", label: "A CMS case, on Collect and Pay" },
              ]}
            />
          </>
        ) : null}
      </div>

      {started ? (
        <div className={card}>
          <p className={eyebrow}>{inp.role === "pay" ? "Your income" : "The paying parent's income"}</p>
          <p className="mt-3 text-sm text-[var(--foreground)] mb-2">
            {inp.role === "pay" ? "Are you" : "Is the paying parent"} working, or on benefits?
          </p>
          <Chips<CmBasis>
            label="Working or on benefits"
            value={inp.basis}
            onPick={(v) => set("basis", v)}
            options={[
              { id: "earn", label: "Working, or another income" },
              { id: "benefits", label: "On Universal Credit with no earnings, JSA, ESA, Pension Credit or the State Pension" },
            ]}
          />
          {inp.basis === "earn" ? (
            <>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <MoneyField
                  id="cm-gross"
                  label="Gross pay, before tax"
                  value={inp.gross}
                  onChange={(v) => set("gross", v)}
                  placeholder="e.g. £36,000"
                  optional={false}
                  hint="The top line of the payslip or P60, or self-employed profit. A guess is fine to start."
                />
                <MoneyField
                  id="cm-pension"
                  label="Pension contributions"
                  value={inp.pension}
                  onChange={(v) => set("pension", v)}
                  placeholder="e.g. £1,800"
                  hint="In the same period. Leave blank if already taken off the gross figure."
                />
              </div>
              <p className="mt-4 text-sm text-[var(--foreground)] mb-2">Those figures are</p>
              <Chips<CmPeriod>
                label="Period"
                value={inp.period}
                onPick={(v) => set("period", v)}
                cols={1}
                options={[
                  { id: "year", label: "A year" },
                  { id: "month", label: "A month" },
                  { id: "week", label: "A week" },
                ]}
              />
            </>
          ) : null}

          <p className={`mt-6 ${eyebrow}`}>The children</p>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-[var(--foreground)] mb-2">Children this is for</p>
              <Chips<string> label="Children this is for" value={inp.here} onPick={(v) => set("here", v)} cols={4} options={HERE_OPTS} />
            </div>
            <div>
              <p className="text-sm text-[var(--foreground)] mb-2">Children living with {payerSubj}</p>
              <Chips<string> label="Children living with the paying parent" value={inp.others} onPick={(v) => set("others", v)} cols={4} options={OTHERS_OPTS} />
            </div>
            <div>
              <p className="text-sm text-[var(--foreground)] mb-2">{inp.role === "pay" ? "Your" : "Their"} children with someone else</p>
              <Chips<string> label="The paying parent's children with another parent" value={inp.elsewhere} onPick={(v) => set("elsewhere", v)} cols={4} options={ELSEWHERE_OPTS} />
            </div>
          </div>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
            The middle one is children who live with {payerSubj}, {inp.role === "pay" ? "yours" : "theirs"}{" "}or a partner&rsquo;s, that someone in that home gets Child Benefit for. The last is {payer} other children living with a different parent, who maintenance is also due for.
          </p>

          <p className="mt-5 text-sm text-[var(--foreground)] mb-2">How many nights a year do the children stay with {payerSubj}?</p>
          <div role="group" aria-label="Common patterns" className="grid grid-cols-1 gap-2">
            {PATTERNS.map((pt) => {
              const on = inp.nights.trim() !== "" && Number(inp.nights) === pt.nights;
              return (
                <button
                  key={pt.nights}
                  type="button"
                  aria-pressed={on}
                  onClick={() => set("nights", String(pt.nights))}
                  className={`${chipBase} ${on ? chipOn : chipOff}`}
                >
                  {pt.label} <span className="text-[var(--muted)] font-normal">· about {pt.nights}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-3 max-w-[12rem]">
            <label htmlFor="cm-nights" className="block text-sm text-[var(--foreground)] mb-2">
              Or the number
            </label>
            <input
              id="cm-nights"
              type="text"
              inputMode="numeric"
              value={inp.nights}
              onChange={(e) => set("nights", e.target.value.replace(/[^\d]/g, "").slice(0, 3))}
              placeholder="e.g. 78"
              className={inputClass}
            />
          </div>
          <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">
            Overnight stays only, over a whole year, holidays included. Add the
            holidays to the weekly pattern: a week at Christmas and two in the
            summer is about 21 more.
          </p>

          <p className={`mt-6 ${eyebrow}`}>The rest (optional)</p>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <MoneyField
              id="cm-now"
              label="Paid now, a month"
              value={inp.now}
              onChange={(v) => set("now", v)}
              placeholder="e.g. £200"
            />
            <div>
              <label htmlFor="cm-what" className="block text-sm text-[var(--foreground)] mb-2">
                What it&rsquo;s about <span className="text-[var(--muted)]">(optional)</span>
              </label>
              <input
                id="cm-what"
                type="text"
                value={inp.what}
                onChange={(e) => set("what", e.target.value)}
                placeholder="e.g. maintenance for Mia and Leo"
                className={inputClass}
              />
              <CarriedNote
                show={carriedSeed !== "" && inp.what.trim() === carriedSeed}
                onClear={() => {
                  set("what", "");
                  setCarriedSeed("");
                }}
              />
            </div>
          </div>
          <p className="mt-4 text-sm text-[var(--foreground)] mb-2">Does the parent the children live with get Universal Credit or another benefit?</p>
          <Chips<CmYesNo>
            label="Whether the receiving parent gets benefits"
            value={inp.receiverBenefits}
            onPick={(v) => set("receiverBenefits", v)}
            options={[
              { id: "yes", label: "Yes" },
              { id: "no", label: "No" },
            ]}
          />
          <p className="mt-4 text-sm text-[var(--foreground)] mb-2">Children&rsquo;s dates of birth, for the dates it changes</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {Array.from({ length: here }, (_, i) => (
              <div key={i}>
                <label htmlFor={`cm-birth-${i}`} className="block text-xs text-[var(--muted)] mb-1">
                  Child {i + 1}
                </label>
                <input
                  id={`cm-birth-${i}`}
                  type="date"
                  value={inp.births[i] ?? ""}
                  onChange={(e) => setBirth(i, e.target.value)}
                  className={inputClass}
                />
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <AnnounceAnswer message={read ? cmHeadline(inp, read) : null} />
      {read ? (
        <ReadBlock inp={inp} read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say which parent you are, where the children live, and the paying
            parent&rsquo;s income (or that they&rsquo;re on benefits). The read
            appears: the figure and how it&rsquo;s worked out, what the nights
            do to it, what each way of paying costs, and the agreement to write
            down.
          </p>
        </div>
      )}
      <ClearCallButton
        storeKey={STORE_KEY}
        onReset={() => {
          setInp(BLANK_CM);
          setCarriedSeed("");
        }}
      />
    </div>
  );
}

/** The working, as a two-column table. */
function Working({ read }: { read: CmRead }) {
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow} id="cm-working">
        How it&rsquo;s worked out
      </p>
      <table aria-labelledby="cm-working" className="mt-3 w-full text-sm">
        <tbody>
          {read.steps.map((s, i) => (
            <tr key={i} className="border-b border-[var(--border)] last:border-0 align-top">
              <td className="py-2 pr-3 text-[var(--foreground)] leading-relaxed">{s.label}</td>
              <td className="py-2 text-right tabular-nums whitespace-nowrap text-[var(--foreground)]">{s.value}</td>
            </tr>
          ))}
          <tr className="align-top">
            <td className="pt-3 pr-3 font-medium text-[var(--foreground)]">Child maintenance</td>
            <td className="pt-3 text-right tabular-nums whitespace-nowrap font-medium text-[var(--foreground)]">
              {money(read.weekly)} a week
              <br />
              <span className="text-[var(--muted)] font-normal">{whole(read.monthly)} a month</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

/** The nights bands drawn to scale: the notches, with this case marked. */
function Ladder({ inp, read }: { inp: CmInputs; read: CmRead }) {
  if (read.rate === "nil") return null;
  const top = Math.max(...read.ladder.map((l) => l.weekly), 0.01);
  const flat = read.ladder.every((l) => Math.abs(l.weekly - read.ladder[0].weekly) < 0.005);
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>What the nights do</p>
      <ul className="mt-3 space-y-2.5">
        {read.ladder.map((l) => {
          const current = read.nightsGiven && l.band.id === read.band.id;
          return (
            <li key={l.band.id}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className={current ? "font-medium text-[var(--accent)]" : "text-[var(--foreground)]"}>
                  {l.band.label}
                  {current ? " · you" : ""}
                </span>
                <span className="tabular-nums text-[var(--foreground)] whitespace-nowrap">
                  {money(l.weekly)} <span className="text-[var(--muted)]">· {whole(toMonthly(l.weekly))}/mo</span>
                </span>
              </div>
              <div className="mt-1 h-2.5 rounded bg-[var(--border)]/40" aria-hidden>
                <div
                  className={`h-2.5 rounded ${current ? "bg-[var(--accent)]" : "bg-[var(--foreground)]/50"}`}
                  style={{ width: `${Math.max(1, Math.round((l.weekly / top) * 100))}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
      {flat ? (
        <p className="mt-3 text-xs text-[var(--muted)] leading-relaxed">
          On the flat rate for low income, nights don&rsquo;t change it.
        </p>
      ) : (
        <p className="mt-3 text-xs text-[var(--muted)] leading-relaxed">
          {read.next && read.nightsGiven
            ? `${read.next.more} more night${read.next.more === 1 ? "" : "s"} a year would make it ${money(read.next.weekly)} a week. `
            : ""}
          {read.prev ? `${read.prev.fewer} fewer would make it ${money(read.prev.weekly)}. ` : ""}
          The bands have sharp edges, so a night either side of a line moves real money. Agree the nights for the children
          first, then look at the money; a pattern set for the money tends to collapse, and the CMS counts the nights that
          actually happen.
          {inp.role === "receive" && read.nightsGiven && read.band.id > 0 ? " If the stays stop, ask for a recalculation." : ""}
        </p>
      )}
    </div>
  );
}

function PayWays({ read }: { read: CmRead }) {
  const ways = cmPayWays(read);
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>Three ways to pay it, a month</p>
      <ul className="mt-3 space-y-3">
        {ways.map((w) => (
          <li key={w.id} className="text-sm">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-medium text-[var(--foreground)]">{w.title}</span>
              <span className="tabular-nums whitespace-nowrap text-[var(--foreground)]">
                {Math.round(w.pays) === Math.round(w.gets) ? whole(w.pays) : `${whole(w.pays)} → ${whole(w.gets)}`}
              </span>
            </div>
            <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">{w.note}</p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-[var(--muted)] leading-relaxed">Where two figures show, the first is paid and the second arrives.</p>
    </div>
  );
}

function Timeline({ read }: { read: CmRead }) {
  if (!read.timeline.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>When it changes</p>
      <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
        {read.timeline.map((t) => (
          <li key={t.child}>
            Child {t.child} turns 16 on {letterDate(t.at16)}. If they leave education then,{" "}
            {t.weeklyAfter > 0
              ? `it becomes about ${money(t.weeklyAfter)} a week (${whole(t.monthlyAfter)} a month) for ${read.here - t.child === 1 ? "the other child" : "the others"}`
              : "maintenance ends"}
            ; if they stay on in school or college, not later than {letterDate(t.at20)}.
          </li>
        ))}
      </ul>
      {read.timeline.some((t) => t.weeklyAfter > 0) ? (
        <p className="mt-3 text-xs text-[var(--muted)] leading-relaxed">
          It drops less than people expect: the formula charges less for each extra child, so the first child leaving takes
          off much less than its share (with two children, about a quarter, not half).
        </p>
      ) : null}
    </div>
  );
}

function Lines({ title, lines }: { title: string; lines: string[] }) {
  if (!lines.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>{title}</p>
      <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
        {lines.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
    </div>
  );
}

function ReadBlock({ inp, read, today }: { inp: CmInputs; read: CmRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = cmRule(inp);
  const letters = cmLetters(inp, read, today);
  const reminders = cmReminders(inp, read, today);
  const actions = cmActions(inp, read);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{cmHeadline(inp, read)}</p>
      <p className="mt-4 text-sm text-[var(--foreground)] leading-relaxed">{cmBody(inp, read)}</p>

      <div className="mt-5 grid grid-cols-3 gap-3">
        {[
          { k: "A week", v: money(read.weekly) },
          { k: "A month", v: whole(read.monthly) },
          { k: "A year", v: whole(read.yearly) },
        ].map((t) => (
          <div key={t.k} className="rounded-lg border border-[var(--border)] p-3">
            <p className="text-xs text-[var(--muted)]">{t.k}</p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-[var(--foreground)]">{t.v}</p>
          </div>
        ))}
      </div>

      <Working read={read} />
      <Ladder inp={inp} read={read} />
      {read.weekly > 0 ? <PayWays read={read} /> : null}
      <Timeline read={read} />

      <div className="mt-5 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>In this order</p>
        <ol className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-decimal pl-5">
          {actions.map((a) => (
            <li key={a.id}>
              <span className="font-medium">{a.title}.</span> <span className="text-[var(--muted)]">{a.detail}</span>
            </li>
          ))}
        </ol>
        {reminders.length ? (
          <div className="mt-3">
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              Dates: {reminders.slice(0, 4).map((r) => `${actDate(r.on)} ${r.on.slice(0, 4)} (${r.title.toLowerCase()})`).join("; ")}
              {reminders.length > 4 ? `; and ${reminders.length - 4} more` : ""}.
            </p>
            <button type="button" onClick={() => downloadIcs(reminders)} className={`mt-2 ${action}`}>
              Add {reminders.length === 1 ? "it" : "the dates"} to your calendar (.ics)
            </button>
          </div>
        ) : null}
      </div>

      <Lines title="Worth knowing" lines={cmNotes(inp, read)} />

      {letters.map((l) => (
        <div key={l.id} className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow} id={`cm-letter-${l.id}`}>
            {l.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{l.note}</p>
          <pre
            aria-labelledby={`cm-letter-${l.id}`}
            className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]"
          >
            {l.text}
          </pre>
          <button
            type="button"
            onClick={async () => setCopied((await copyText(l.text)) ? l.id : "no")}
            className={`mt-3 ${action}`}
          >
            {copied === l.id ? "Copied" : "Copy it"}
          </button>
        </div>
      ))}

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        Not legal advice. The rates are the 2012 scheme&rsquo;s, as published
        in December 2026; the CMS&rsquo;s own calculator and decision are what
        count. Free help: Child Maintenance Options (0800 171 2345, Northern
        Ireland 0800 028 7439) explains the choices; Gingerbread and One Parent
        Families Scotland help single parents; Citizens Advice for disputes.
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
            onClick={async () => setCopied((await copyText(cmSummary(inp, read, today))) ? "all" : "no")}
            className={action}
          >
            {copied === "all" ? "Copied the whole read" : "Copy the whole read as text"}
          </button>
        </div>
        {copied === "no" ? <p className="mt-2 text-xs text-[var(--muted)]">Couldn&rsquo;t copy. Select the words above instead.</p> : null}
      </div>
      <Handoffs inp={inp} />
    </div>
  );
}

type Handoff = { href: string; label: string; note: string };

function Handoffs({ inp }: { inp: CmInputs }) {
  const subject = inp.what.trim() || "child maintenance";
  const list: Handoff[] = [];
  if (inp.role !== "pay")
    list.push({
      href: withSubject("/uc", subject),
      label: "On Universal Credit?",
      note: "Maintenance isn't counted, but your pay is. This shows which months drop and what extra hours are really worth.",
    });
  if (inp.role !== "receive")
    list.push({
      href: withSubject("/budget", subject),
      label: "Can't pay it and everything else?",
      note: "Child maintenance is a priority debt. This puts it in the right order and writes the statement the CMS and creditors ask for.",
    });
  list.push({
    href: withSubject("/childcare", subject),
    label: "Nursery or after-school club to pay for?",
    note: "The funded hours and Tax-Free Childcare depend on a code and reconfirming every three months. It dates both.",
  });
  list.push({
    href: withSubject("/will", subject),
    label: "Changed your will since you separated?",
    note: "Separation doesn't revoke a will or stop a spouse inheriting; only a final divorce order changes it. And a will names a guardian.",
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
        <Link href="/writing/the-figure-you-would-get-anyway" className={link}>
          The figure you&rsquo;d get anyway
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only: same read, fixed case, nothing saved. */
function CmExample({ today }: { today: string }) {
  const ex = CM_EXAMPLE;
  const read = readMaintenance(ex, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
        A worked example — nothing here is saved
      </p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Sam and Alex separated in the summer. The two children live with Alex,
        who&rsquo;s on Universal Credit, and stay with Sam every other weekend
        and one night in the other week. Sam earns £36,000, puts £150 a month
        into a pension, and lives with a partner whose daughter lives with
        them. Sam has paid £200 a month &ldquo;for now&rdquo;; Alex thinks
        it should be more. Every conversation about it turns into a row.
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{cmHeadline(ex, read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          The working showed it wasn&rsquo;t Alex&rsquo;s number or Sam&rsquo;s:
          16% of Sam&rsquo;s income after the pension and the cut for the
          stepdaughter, less a seventh for the nights. Through the CMS on
          Collect and Pay it would cost Sam {whole(read.cpPays)} and reach Alex
          as {whole(read.cpGets)}. They agreed {whole(read.monthly)} by
          standing order, wrote it down, and put a review in for next December.
          Sam had wondered about asking for more nights; they settled the nights
          on what suited the children, and left the money to follow.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}family.
      </p>
    </div>
  );
}
