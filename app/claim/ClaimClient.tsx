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
  BLANK_CLAIM,
  REASONS,
  actDate,
  checksOf,
  claimBody,
  claimExample,
  claimHeadline,
  claimRule,
  claimSummary,
  datesOf,
  doorsOf,
  draftsOf,
  fileRows,
  isISODate,
  letterDate,
  parseClaimInputs,
  readClaim,
  regionNote,
  remindersOf,
  todayISO,
  usesIssueDate,
  type CanPay,
  type ClaimInputs,
  type ClaimKind,
  type ClaimRead,
  type ClaimRegion,
  type ClaimRoute,
  type ClaimStage,
  type DateLine,
  type JudgmentWhy,
  type Owe,
  type Reason,
} from "../data/claim";

/**
 * A court claim form: pay, admit, defend, or do nothing? (/claim)
 *
 * The instrument for the envelope from the County Court Business Centre. The
 * four answers lead to very different places, and the one that decides the
 * credit file for six years is usually the one nobody chose: silence. So the
 * read leads with the clock, lays the four doors side by side with where each
 * ends, and writes the letter or form wording for the door that fits.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/claim.ts` so it can be checked without a browser.
 */

const STORE_KEY = "claim:v1";

const inputClass =
  "w-full px-3 py-2 text-base rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors";
const chipBase = "text-sm px-3 py-1.5 rounded-lg border transition-colors cursor-pointer text-left";
const chipOn = "border-[var(--accent)] text-[var(--accent)] font-medium";
const chipOff = "border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]";
const eyebrow = "text-xs font-semibold uppercase tracking-widest text-[var(--muted)]";
const card = "mt-5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6";
const link = "text-[var(--accent)] hover:opacity-70 transition-opacity";
const action = "text-sm font-medium text-[var(--accent)] hover:opacity-70 transition-opacity";
const MONEY_BAD = "Couldn't read that as an amount. Try something like £1,276.";

function loadInputs(): ClaimInputs {
  if (typeof window === "undefined") return BLANK_CLAIM;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseClaimInputs(JSON.parse(raw)) : BLANK_CLAIM;
  } catch {
    return BLANK_CLAIM;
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

function downloadIcs(list: DateLine[], about: string): void {
  const p = (n: number) => String(n).padStart(2, "0");
  const events = list
    .filter((r) => isISODate(r.on))
    .map((r, i) => {
      const day = r.on.replace(/-/g, "");
      const [y, m, d] = r.on.split("-").map(Number);
      const next = new Date(y, m - 1, d + 1);
      const end = `${next.getFullYear()}${p(next.getMonth() + 1)}${p(next.getDate())}`;
      const title = about ? `${r.title} (${about})` : r.title;
      return [
        "BEGIN:VEVENT",
        `UID:claim-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/claim`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P3D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Court claim")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "court-claim-dates.ics";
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

function Question({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 text-sm text-[var(--foreground)] mb-2">{children}</p>;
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
    <div className="mt-4 sm:max-w-[18rem]">
      <label htmlFor={id} className="block text-sm text-[var(--foreground)] mb-2">
        {label}
      </label>
      <input id={id} type="date" value={value} max={max} onChange={(e) => onChange(e.target.value)} className={inputClass} />
      {hint ? <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">{hint}</p> : null}
    </div>
  );
}

function MoneyField({
  id,
  label,
  value,
  onChange,
  placeholder,
}: {
  id: string;
  label: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-[var(--foreground)] mb-2">
        {label}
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
    </div>
  );
}

export default function ClaimClient() {
  const [inp, setInp] = useState<ClaimInputs>(BLANK_CLAIM);
  const [hydrated, setHydrated] = useState(false);
  const [carriedSeed, setCarriedSeed] = useState("");
  const [showExample, setShowExample] = useState(false);
  const [today] = useState(() => todayISO());

  useEffect(() => {
    const loaded = loadInputs();
    const carried = readCarriedSubject();
    const seeded = Boolean(carried) && !loaded.about.trim();
    /* eslint-disable react-hooks/set-state-in-effect -- one-time hydration from
       browser storage and the URL; intentionally synchronous on mount. */
    setInp(seeded ? { ...loaded, about: carried } : loaded);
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

  const set = <K extends keyof ClaimInputs>(k: K, v: ClaimInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const toggleReason = (r: Reason) =>
    setInp((prev) => ({
      ...prev,
      reasons: prev.reasons.includes(r) ? prev.reasons.filter((x) => x !== r) : [...prev.reasons, r],
    }));

  const read = useMemo(() => readClaim(inp, today), [inp, today]);
  const money = inp.kind === "money";
  const routeKnown = inp.region !== "ew" || inp.route !== "";
  const live = inp.stage === "new" || inp.stage === "acknowledged";
  const disputes = inp.owe === "some" || inp.owe === "none" || inp.owe === "unsure";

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
        {showExample ? <ClaimExample today={today} /> : null}
      </div>

      {/* ---- The claim ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <label htmlFor="claim-about" className={`block ${eyebrow} mb-2`}>
          What&rsquo;s the claim about?
        </label>
        <input
          id="claim-about"
          type="text"
          value={inp.about}
          onChange={(e) => set("about", e.target.value)}
          placeholder="e.g. the old catalogue account"
          className={inputClass}
        />
        <CarriedNote
          show={carriedSeed !== "" && inp.about.trim() === carriedSeed}
          onClear={() => {
            set("about", "");
            setCarriedSeed("");
          }}
        />
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="claim-claimant" className="block text-sm text-[var(--foreground)] mb-2">
              Who&rsquo;s suing <span className="text-[var(--muted)]">(optional)</span>
            </label>
            <input
              id="claim-claimant"
              type="text"
              value={inp.claimant}
              onChange={(e) => set("claimant", e.target.value)}
              placeholder="The claimant's name on the form"
              className={inputClass}
            />
          </div>
          <MoneyField
            id="claim-total"
            label={
              <>
                Total on the form <span className="text-[var(--muted)]">(optional)</span>
              </>
            }
            value={inp.total}
            onChange={(v) => set("total", v)}
            placeholder="e.g. £1,276"
          />
        </div>
        <Question>Where do you live?</Question>
        <Chips<ClaimRegion>
          label="Where you live"
          value={inp.region}
          onPick={(v) => set("region", v)}
          options={[
            { id: "ew", label: "England or Wales" },
            { id: "scot", label: "Scotland" },
            { id: "ni", label: "Northern Ireland" },
          ]}
        />
        <Question>What is the court asked for?</Question>
        <Chips<ClaimKind>
          label="What the claim asks for"
          value={inp.kind}
          onPick={(v) => set("kind", v)}
          cols={1}
          options={[
            { id: "money", label: "Money: a debt, a bill, a parking charge, damages" },
            { id: "possession", label: "My home back: a landlord or mortgage lender wants possession" },
          ]}
        />
      </div>

      {/* ---- Where you are ---- */}
      {inp.region && money ? (
        <div className={card}>
          <p className={eyebrow}>Where you are, and the date</p>
          {inp.region === "ew" ? (
            <>
              <Question>How did it arrive?</Question>
              <Chips<ClaimRoute>
                label="How the claim arrived"
                value={inp.route}
                onPick={(v) => set("route", v)}
                cols={1}
                options={[
                  { id: "paper", label: "A claim form in the post (N1, or Money Claim Online), with a response pack" },
                  { id: "online", label: "A letter or email from the online money claims service, with a date to respond by" },
                ]}
              />
            </>
          ) : null}
          {routeKnown ? (
            <>
              <Question>What&rsquo;s happened so far?</Question>
              <Chips<ClaimStage>
                label="Where the claim is"
                value={inp.stage}
                onPick={(v) => set("stage", v)}
                cols={1}
                options={[
                  { id: "new", label: "The claim has arrived; I haven't sent anything" },
                  { id: "acknowledged", label: inp.region === "ew" ? "I've filed an acknowledgment of service" : "I've asked for or been given more time" },
                  { id: "defended", label: "I've filed a defence" },
                  { id: "judgment", label: "A judgment has arrived (a CCJ, or a decree)" },
                ]}
              />
            </>
          ) : null}
          {live && usesIssueDate(inp) ? (
            <DateField
              id="claim-issued"
              label="Issue date on the claim form"
              value={inp.issued}
              max={today}
              onChange={(v) => set("issued", v)}
              hint="Printed near the top right, by the claim number. Your days run from two business days after it."
            />
          ) : null}
          {live && routeKnown && !usesIssueDate(inp) ? (
            <DateField
              id="claim-respond-by"
              label={inp.stage === "acknowledged" ? "The new date you have to respond by" : "The date the papers say to respond by"}
              value={inp.respondBy}
              onChange={(v) => set("respondBy", v)}
              hint={inp.region === "ew" ? "In the letter or email, or in your online account." : "Printed on the claim form."}
            />
          ) : null}
          {inp.stage === "judgment" ? (
            <>
              <DateField
                id="claim-judgment-on"
                label="Date of the judgment"
                value={inp.judgmentOn}
                max={today}
                onChange={(v) => set("judgmentOn", v)}
                hint="On the judgment itself, not the date it reached you."
              />
              <Question>Which is closest?</Question>
              <Chips<JudgmentWhy>
                label="About the judgment"
                value={inp.judgmentWhy}
                onPick={(v) => set("judgmentWhy", v)}
                cols={1}
                options={[
                  { id: "never", label: "I never saw the claim form (sent to an old address, or never arrived)" },
                  { id: "dispute", label: "I saw it but didn't answer, and I don't owe it" },
                  { id: "owe", label: "I owe it" },
                ]}
              />
              {inp.judgmentWhy === "owe" ? (
                <>
                  <Question>Could you pay all of it?</Question>
                  <Chips<CanPay>
                    label="Whether you can pay it all"
                    value={inp.canPay}
                    onPick={(v) => set("canPay", v)}
                    cols={1}
                    options={[
                      { id: "now", label: "Yes, now" },
                      { id: "month", label: "Yes, within a few weeks (savings, family, wages)" },
                      { id: "instalments", label: "Only a monthly amount" },
                      { id: "nothing", label: "Nothing at the moment" },
                    ]}
                  />
                </>
              ) : null}
            </>
          ) : null}

          {live ? (
            <>
              <Question>Do you owe what they&rsquo;re claiming?</Question>
              <Chips<Owe>
                label="Whether you owe it"
                value={inp.owe}
                onPick={(v) => set("owe", v)}
                options={[
                  { id: "all", label: "Yes, all of it" },
                  { id: "some", label: "Some of it, not all" },
                  { id: "none", label: "No" },
                  { id: "unsure", label: "I'm not sure" },
                ]}
              />
              {inp.owe === "all" ? (
                <>
                  <Question>Could you pay all of it?</Question>
                  <Chips<CanPay>
                    label="Whether you can pay it all"
                    value={inp.canPay}
                    onPick={(v) => set("canPay", v)}
                    cols={1}
                    options={[
                      { id: "now", label: "Yes, before the deadline" },
                      { id: "month", label: "Yes, but only in a few weeks (savings, family, wages)" },
                      { id: "instalments", label: "Only a monthly amount" },
                      { id: "nothing", label: "Nothing at the moment" },
                    ]}
                  />
                </>
              ) : null}
              {inp.owe === "all" && inp.canPay === "instalments" ? (
                <div className="mt-4 sm:max-w-[18rem]">
                  <MoneyField
                    id="claim-monthly"
                    label="What you could keep up each month"
                    value={inp.monthly}
                    onChange={(v) => set("monthly", v)}
                    placeholder="e.g. £60"
                  />
                  <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">
                    After rent, council tax, energy, food and other priority bills.{" "}
                    <Link href="/budget" className={link}>
                      Work it out
                    </Link>
                    .
                  </p>
                </div>
              ) : null}
              {inp.owe === "some" ? (
                <div className="mt-4 sm:max-w-[18rem]">
                  <MoneyField
                    id="claim-owed"
                    label="The part you accept you owe"
                    value={inp.owed}
                    onChange={(v) => set("owed", v)}
                    placeholder="e.g. £400"
                  />
                </div>
              ) : null}
              {disputes ? (
                <>
                  <Question>Why? Tick all that fit.</Question>
                  <div role="group" aria-label="Reasons you dispute it" className="grid grid-cols-1 gap-2">
                    {REASONS.map((r) => {
                      const on = inp.reasons.includes(r.id);
                      return (
                        <button
                          key={r.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggleReason(r.id)}
                          className={`${chipBase} ${on ? chipOn : chipOff}`}
                        >
                          <span className="block">
                            {on ? "✓ " : ""}
                            {r.label}
                          </span>
                          <span className="block text-xs text-[var(--muted)] font-normal">{r.hint}</span>
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : null}
            </>
          ) : null}
        </div>
      ) : null}

      {/* ---- The read ---- */}
      <AnnounceAnswer message={read ? claimHeadline(read) : null} />
      {read ? (
        <ReadBlock read={read} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say where you live, what the claim asks for, where it&rsquo;s got to and the date on it. The read appears:
            the deadline, the four answers side by side with where each one ends up (including your credit file), and
            the letter or form wording for the one that fits.
          </p>
        </div>
      )}
      <ClearCallButton
        storeKey={STORE_KEY}
        onReset={() => {
          setInp(BLANK_CLAIM);
          setCarriedSeed("");
        }}
      />
    </div>
  );
}

/** The live deadline, with days left. */
function Deadline({ read }: { read: ClaimRead }) {
  const d = read.inp.stage === "acknowledged" && read.defenceBy ? read.defenceBy : read.replyBy;
  if (!d) return null;
  const left = read.daysLeft ?? 0;
  const status = read.late
    ? `Passed ${Math.abs(left)} day${Math.abs(left) === 1 ? "" : "s"} ago. Until they ask for judgment, a response still counts: send it today.`
    : left === 0
      ? "Today."
      : `${left} day${left === 1 ? "" : "s"} from today.`;
  const reminders = remindersOf(read);
  return (
    <div className="mt-5 rounded-lg border border-[var(--accent)] p-4">
      <p className={eyebrow}>{read.inp.stage === "acknowledged" ? "Your defence is due" : "Your answer is due"}</p>
      <p className="mt-1 text-lg font-semibold text-[var(--foreground)]">{actDate(d)}</p>
      <p className="mt-1 text-sm text-[var(--muted)]">{status}</p>
      {read.inp.stage === "new" && read.defenceBy && !read.late && read.door !== "pay" ? (
        <p className="mt-1 text-sm text-[var(--muted)]">
          Acknowledge by then, and the defence is due {actDate(read.defenceBy)}.
        </p>
      ) : null}
      {reminders.length ? (
        <button type="button" onClick={() => downloadIcs(reminders, read.inp.about.trim())} className={`mt-2 ${action}`}>
          Add {reminders.length === 1 ? "the date" : `${reminders.length} dates`} to your calendar (.ics)
        </button>
      ) : null}
    </div>
  );
}

function Doors({ read }: { read: ClaimRead }) {
  const rows = doorsOf(read);
  if (!rows.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>The four answers, and where each one ends</p>
      <ul className="mt-3 space-y-3">
        {rows.map((r) => (
          <li
            key={r.id}
            className={`rounded-lg border p-3 ${r.pick ? "border-[var(--accent)]" : r.id === "nothing" ? "border-dashed border-[var(--border)]" : "border-[var(--border)]"}`}
          >
            <p className="text-sm font-medium text-[var(--foreground)]">
              {r.title}
              {r.pick ? <span className="ml-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">The fit here</span> : null}
            </p>
            <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">{r.form}</p>
            <p className="mt-1.5 text-sm text-[var(--foreground)] leading-relaxed">{r.leads}</p>
            <p className="mt-1 text-sm text-[var(--foreground)] leading-relaxed">
              <span className="text-[var(--muted)]">Credit file: </span>
              {r.file}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FileTable({ read }: { read: ClaimRead }) {
  const rows = fileRows(read);
  if (!rows.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>Your credit file, by outcome</p>
      <ul className="mt-3 divide-y divide-[var(--border)]">
        {rows.map((r) => (
          <li key={r.outcome} className="py-2.5 text-sm">
            <span className={`block ${r.mine ? "font-medium text-[var(--accent)]" : "text-[var(--foreground)]"}`}>
              {r.outcome}
              {r.mine ? " ← your route" : ""}
            </span>
            <span className="block text-[var(--muted)]">{r.file}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
        The Register of Judgments keeps a county court judgment for six years. Lenders see it on your credit file. The
        one-month rule is the line almost nobody is told about.
      </p>
    </div>
  );
}

function Drafts({ read }: { read: ClaimRead }) {
  const [copied, setCopied] = useState("");
  const drafts = draftsOf(read);
  if (!drafts.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>What to send, and what to write</p>
      <div className="mt-3 space-y-4">
        {drafts.map((d, i) => (
          <details key={d.id} open={i === 0} className="rounded-lg border border-[var(--border)] p-3">
            <summary className="cursor-pointer text-sm font-medium text-[var(--foreground)]">{d.title}</summary>
            <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{d.note}</p>
            <pre
              aria-label={d.title}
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

function ReadBlock({ read }: { read: ClaimRead }) {
  const [copied, setCopied] = useState<"" | "line" | "all" | "no">("");
  const rule = claimRule(read);
  const dates = datesOf(read);
  const checks = checksOf(read);
  const rn = regionNote(read);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{claimHeadline(read)}</p>
      <p className="mt-4 text-sm text-[var(--foreground)] leading-relaxed">{claimBody(read)}</p>

      <Deadline read={read} />
      <Doors read={read} />
      <FileTable read={read} />

      {dates.length ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>The dates</p>
          <ul className="mt-3 divide-y divide-[var(--border)]">
            {dates.map((r) => (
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
        </div>
      ) : null}

      <Drafts read={read} />

      {rn ? <p className="mt-5 text-sm text-[var(--foreground)] leading-relaxed">{rn}</p> : null}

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
        Not legal advice. Free help with court forms: National Debtline (0808 808 4000), StepChange, Citizens Advice,
        and Advice NI in Northern Ireland; for a claim about your home, Shelter. Court fees vary; ask the court about
        help with fees if you&rsquo;re on a low income. Be wary of firms that charge to &ldquo;remove&rdquo; a CCJ: the
        routes here are the same ones they use.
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
            onClick={async () => setCopied((await copyText(claimSummary(read))) ? "all" : "no")}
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

function Handoffs({ read }: { read: ClaimRead }) {
  const about = read.inp.about;
  const rs = read.inp.reasons;
  const list: Handoff[] = [];
  if (read.door === "possession") {
    list.push(
      { href: withSubject("/notice", about), label: "A landlord wants the home back?", note: "Check the notice behind the claim: a bad notice is a defence." },
      { href: withSubject("/mortgage", about), label: "Behind on the mortgage?", note: "What the lender has to try before possession, and what to offer." },
    );
  } else {
    if (rs.includes("parking")) list.push({ href: withSubject("/parking", about), label: "A private parking charge?", note: "The common defences, and the appeal you may still have." });
    if (rs.includes("barred") || rs.includes("notmine"))
      list.push({ href: withSubject("/collector", about), label: "An old debt bought by a collector?", note: "Check the six years against your last payment, before you admit anything." });
    if (rs.includes("faulty")) list.push({ href: withSubject("/refund", about), label: "Charged for something faulty?", note: "What the Consumer Rights Act gives you, and the letter to send." });
    list.push({ href: withSubject("/budget", about), label: "Other debts as well?", note: "Put the priority ones first, work out a fair offer, and write the income and spending statement." });
    list.push({ href: withSubject("/bailiff", about), label: "Bailiffs after a judgment?", note: "What they can and can't do, and how to stop the fees climbing." });
    list.push({ href: withSubject("/scam", about), label: "Not sure the papers are real?", note: "Check before you ring a number or pay into an account it gives." });
  }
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
        <Link href="/writing/the-drawer-plan" className={link}>
          The Drawer Plan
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
function ClaimExample({ today }: { today: string }) {
  const ex = claimExample(today);
  const read = readClaim(ex, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
        A worked example — nothing here is saved
      </p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        A claim form came from a company that had bought my old catalogue account: £1,050, plus interest, an £80 court
        fee and £80 of costs, £1,276 in all. It&rsquo;s mine. I couldn&rsquo;t pay it that week, but my sister offered
        to lend me the money at the end of the month, so my plan was to wait until then and pay it.
      </p>
      <Deadline read={read} />
      <FileTable read={read} />
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{claimHeadline(read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          Waiting was the one plan that could have cost me six years: silence lets the company ask for judgment the day
          after the deadline, on its terms, and a judgment is only wiped if it&rsquo;s paid within a month of its date. So I wrote the same day
          asking them to put the claim on hold until the end of the month, and filed the admission form offering to pay
          in full by then. They agreed. I paid, they withdrew the claim, and nothing went on my file.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}claim.
      </p>
    </div>
  );
}
