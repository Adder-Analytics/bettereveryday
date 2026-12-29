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
  BLANK_POTHOLE,
  actDate,
  isISODate,
  messagesFor,
  onTheDayLines,
  parsePotholeInputs,
  potholeBody,
  potholeExample,
  potholeHeadline,
  potholeRule,
  potholeSummary,
  readPothole,
  todayISO,
  whoWords,
  type Depth,
  type Evidence,
  type FixWithin,
  type Hit,
  type Known,
  type Nation,
  type Policy,
  type PotholeInputs,
  type PotholeRead,
  type Records,
  type Road,
  type Seen,
  type Stage,
  type Why,
} from "../data/pothole";

/**
 * Hit a pothole (/pothole)
 *
 * Most pothole claims are refused, and most refusals say the same thing: the
 * council had a reasonable system of inspection and didn't know about the
 * hole. That defence lives in the council's own records, so the tool asks for
 * them with the claim, then reads what comes back against the council's own
 * policy: an overdue inspection, a report not acted on in time, a defect seen
 * and passed.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/pothole.ts` so it can be checked without a browser.
 */

const STORE_KEY = "pothole:v1";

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
const hint = "mt-1.5 text-xs text-[var(--muted)] leading-relaxed";

function loadInputs(): PotholeInputs {
  if (typeof window === "undefined") return BLANK_POTHOLE;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parsePotholeInputs(JSON.parse(raw)) : BLANK_POTHOLE;
  } catch {
    return BLANK_POTHOLE;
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
function calendarItems(inp: PotholeInputs, read: PotholeRead): CalItem[] {
  const where = inp.place.trim() || "the pothole";
  const items: CalItem[] = [];
  if (read.recordsDue && inp.records === "asked") {
    items.push({ on: read.recordsDue, summary: `Pothole records due: ${where}`, body: "20 working days since the request. If nothing has come, ask for an internal review." });
  }
  if (read.chaseOn && read.kind === "wait") {
    items.push({ on: read.chaseOn, summary: `Chase the pothole claim: ${where}`, body: "About three months since the claim. If there's no decision, send the chase." });
  }
  if (read.kind === "court" || read.kind === "offer") {
    items.push({ on: read.replyBy, summary: `Reply due on the pothole claim: ${where}`, body: "The date given in your letter. If it isn't paid, decide whether to issue the claim." });
  }
  if (read.limitBy && read.kind !== "late" && read.kind !== "private") {
    items.push({ on: read.limitBy, summary: `Time limit for the pothole claim: ${where}`, body: "The last day to issue a court claim." });
  }
  return items.filter((i) => isISODate(i.on));
}

function downloadIcs(inp: PotholeInputs, read: PotholeRead): void {
  const items = calendarItems(inp, read);
  if (!items.length) return;
  const events = items.map((it, n) => [
    "BEGIN:VEVENT",
    `UID:pothole-${todayISO()}-${it.on}-${n}@bettereveryday`,
    `DTSTAMP:${icsStamp()}`,
    `DTSTART;VALUE=DATE:${it.on.replace(/-/g, "")}`,
    `DTEND;VALUE=DATE:${dayAfter(it.on)}`,
    `SUMMARY:${icsEscape(it.summary)}`,
    `DESCRIPTION:${icsEscape(`${it.body}\n${SITE_URL}/pothole`)}`,
    "END:VEVENT",
  ]);
  const blob = new Blob([wrapCalendar(events, "Pothole claim")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "pothole-claim-dates.ics";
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

function DateField({
  id,
  label,
  value,
  onChange,
  max,
  optional = true,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  max: string;
  optional?: boolean;
}) {
  return (
    <>
      <label htmlFor={id} className={`block ${q}`}>
        {label} {optional ? <span className="text-[var(--muted)]">(optional)</span> : null}
      </label>
      <input
        id={id}
        type="date"
        value={value}
        max={max}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputClass} sm:max-w-[14rem]`}
      />
    </>
  );
}

const EVIDENCE_OPTIONS: { id: keyof Evidence; label: string; notFoot?: boolean }[] = [
  { id: "photoHole", label: "Photos of the pothole" },
  { id: "scale", label: "…with a ruler or tape in the shot" },
  { id: "spot", label: "The exact spot noted (lamp post, house number, lane)" },
  { id: "photoDamage", label: "Photos of the damage", notFoot: true },
  { id: "bill", label: "The invoice, not just a quote", notFoot: true },
  { id: "mechanic", label: "The garage's note that a pothole caused it", notFoot: true },
  { id: "witness", label: "A witness or dashcam footage" },
];

export default function PotholeClient() {
  const [inp, setInp] = useState<PotholeInputs>(BLANK_POTHOLE);
  const [hydrated, setHydrated] = useState(false);
  const [carriedSeed, setCarriedSeed] = useState("");
  const [showExample, setShowExample] = useState(false);
  const [today] = useState(() => todayISO());

  useEffect(() => {
    const loaded = loadInputs();
    const carried = readCarriedSubject();
    const seeded = Boolean(carried) && !loaded.place.trim();
    /* eslint-disable react-hooks/set-state-in-effect -- one-time hydration from
       browser storage and the URL; intentionally synchronous on mount. */
    setInp(seeded ? { ...loaded, place: carried } : loaded);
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

  const set = <K extends keyof PotholeInputs>(k: K, v: PotholeInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const setEv = (k: keyof Evidence, v: boolean) => setInp((prev) => ({ ...prev, evidence: { ...prev.evidence, [k]: v } }));

  const read = useMemo(() => readPothole(inp, today), [inp, today]);
  const publicRoad = inp.road && inp.road !== "private";
  const claimed = inp.stage === "waiting" || inp.stage === "refused" || inp.stage === "offer";
  const costBad = moneyInvalid(inp.cost);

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
        {showExample ? <PotholeExample today={today} /> : null}
      </div>

      {/* ---- What happened ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <label htmlFor="pothole-place" className={`block ${eyebrow} mb-2`}>
          Where was it?
        </label>
        <input
          id="pothole-place"
          type="text"
          value={inp.place}
          onChange={(e) => set("place", e.target.value)}
          placeholder="e.g. Mill Lane, by the lamp post outside no. 14, heading north"
          className={inputClass}
        />
        <CarriedNote
          show={carriedSeed !== "" && inp.place.trim() === carriedSeed}
          onClear={() => {
            set("place", "");
            setCarriedSeed("");
          }}
        />
        <p className={q}>Where in the UK?</p>
        <Chips<Nation>
          label="Nation"
          value={inp.nation}
          onPick={(v) => set("nation", v)}
          options={[
            { id: "england", label: "England" },
            { id: "wales", label: "Wales" },
            { id: "scotland", label: "Scotland" },
            { id: "ni", label: "Northern Ireland" },
          ]}
        />
        <p className={q}>What kind of road?</p>
        <Chips<Road>
          label="Road"
          value={inp.road}
          onPick={(v) => set("road", v)}
          options={[
            { id: "local", label: "An ordinary street or local road" },
            { id: "major", label: "A motorway or major A road" },
            { id: "private", label: "A private road or car park" },
            { id: "unsure", label: "Not sure" },
          ]}
        />
        {inp.nation && publicRoad ? <p className={hint}>Who to claim from: {whoWords(inp)}</p> : null}
        <p className={q}>What hit it?</p>
        <Chips<Hit>
          label="What hit it"
          value={inp.hit}
          onPick={(v) => set("hit", v)}
          options={[
            { id: "car", label: "A car or van" },
            { id: "motorbike", label: "A motorbike" },
            { id: "bike", label: "A bicycle" },
            { id: "foot", label: "I tripped on foot" },
          ]}
        />
        {inp.hit ? (
          <label className="mt-4 flex items-start gap-2 text-sm text-[var(--foreground)]">
            <input type="checkbox" checked={inp.hurt} onChange={(e) => set("hurt", e.target.checked)} className="mt-1" />
            <span>Someone was hurt</span>
          </label>
        ) : null}
        {publicRoad ? (
          <DateField id="pothole-on" label="When did it happen?" value={inp.on} onChange={(v) => set("on", v)} max={today} optional={false} />
        ) : null}
      </div>

      {/* ---- The damage and the evidence ---- */}
      {publicRoad && inp.hit ? (
        <div className={card}>
          <p className={eyebrow}>The damage and the evidence</p>
          {inp.hit !== "foot" ? (
            <>
              <label htmlFor="pothole-cost" className={`block ${q}`}>
                What does the repair cost?
              </label>
              <input
                id="pothole-cost"
                type="text"
                inputMode="decimal"
                value={inp.cost}
                onChange={(e) => set("cost", e.target.value)}
                placeholder="e.g. £386"
                aria-invalid={costBad}
                className={`${inputClass} sm:max-w-[14rem]`}
              />
              {costBad ? <p className={hint}>Couldn&rsquo;t read that as an amount. Try something like £386.</p> : null}
            </>
          ) : null}
          <p className={q}>How deep was it?</p>
          <Chips<Depth>
            label="Depth"
            value={inp.depth}
            onPick={(v) => set("depth", v)}
            options={[
              { id: "lt40", label: "Under 40mm" },
              { id: "40to50", label: "40 to 50mm" },
              { id: "gt50", label: "Over 50mm" },
              { id: "unknown", label: "Didn't measure" },
            ]}
          />
          <p className={hint}>
            Many councils treat 40mm as the depth that needs repair on a road. Measure from a straight edge laid across
            the top.
          </p>
          <p className={q}>What have you got?</p>
          <ul className="space-y-2">
            {EVIDENCE_OPTIONS.filter((o) => !(o.notFoot && inp.hit === "foot")).map((o) => (
              <li key={o.id}>
                <label className="flex items-start gap-2 text-sm text-[var(--foreground)]">
                  <input type="checkbox" checked={inp.evidence[o.id]} onChange={(e) => setEv(o.id, e.target.checked)} className="mt-1" />
                  <span>{o.label}</span>
                </label>
              </li>
            ))}
          </ul>
          <p className={q}>Did anyone know about it before you hit it?</p>
          <Chips<Known>
            label="Known before"
            value={inp.known}
            onPick={(v) => set("known", v)}
            cols={1}
            options={[
              { id: "reported", label: "Yes, it had been reported (by me, or on FixMyStreet or the council's map)" },
              { id: "old", label: "It had clearly been there a while" },
              { id: "new", label: "It looked new" },
              { id: "unknown", label: "No idea" },
            ]}
          />
          {inp.known === "reported" ? (
            <DateField id="pothole-reported" label="When was it first reported?" value={inp.reportedOn} onChange={(v) => set("reportedOn", v)} max={inp.on || today} />
          ) : null}
          {inp.known && inp.known !== "reported" ? (
            <p className={hint}>
              Worth five minutes: search the street on FixMyStreet and the council&rsquo;s own reporting map. A dated
              report from before your incident is the strongest evidence a claim can have.
            </p>
          ) : null}
        </div>
      ) : null}

      {/* ---- Where it's got to ---- */}
      {publicRoad && inp.hit && !inp.hurt ? (
        <div className={card}>
          <p className={eyebrow}>Where it&rsquo;s got to</p>
          <p className={q}>Have you claimed?</p>
          <Chips<Stage>
            label="Where it's got to"
            value={inp.stage}
            onPick={(v) => set("stage", v)}
            options={[
              { id: "none", label: "Not yet" },
              { id: "waiting", label: "Yes, and I'm waiting" },
              { id: "refused", label: "Yes, and they refused" },
              { id: "offer", label: "Yes, and they offered less" },
            ]}
          />
          {claimed ? (
            <DateField id="pothole-claimed" label="When did you claim?" value={inp.claimedOn} onChange={(v) => set("claimedOn", v)} max={today} />
          ) : null}
          {inp.stage === "refused" ? (
            <>
              <p className={q}>What reason did they give?</p>
              <Chips<Why>
                label="Their reason"
                value={inp.why}
                onPick={(v) => set("why", v)}
                cols={1}
                options={[
                  { id: "s58", label: "They inspect regularly and didn't know (often \u201csection 58\u201d)" },
                  { id: "minor", label: "It wasn't deep enough to be dangerous" },
                  { id: "notours", label: "It isn't their road" },
                  { id: "proof", label: "Not enough evidence" },
                  { id: "other", label: "Something else, or no reason" },
                ]}
              />
            </>
          ) : null}
          {inp.stage === "offer" ? (
            <>
              <label htmlFor="pothole-offer" className={`block ${q}`}>
                What did they offer?
              </label>
              <input
                id="pothole-offer"
                type="text"
                inputMode="decimal"
                value={inp.offer}
                onChange={(e) => set("offer", e.target.value)}
                placeholder="e.g. £200"
                aria-invalid={moneyInvalid(inp.offer)}
                className={`${inputClass} sm:max-w-[14rem]`}
              />
            </>
          ) : null}
          {claimed ? (
            <>
              <p className={q}>Have you asked for their inspection records?</p>
              <Chips<Records>
                label="Records"
                value={inp.records}
                onPick={(v) => set("records", v)}
                options={[
                  { id: "none", label: "Not yet" },
                  { id: "asked", label: "Yes, waiting" },
                  { id: "back", label: "Yes, and they've come" },
                ]}
              />
              {inp.records === "asked" ? (
                <DateField id="pothole-recordson" label="When did you ask?" value={inp.recordsOn} onChange={(v) => set("recordsOn", v)} max={today} />
              ) : null}
            </>
          ) : null}
        </div>
      ) : null}

      {/* ---- What the records say ---- */}
      {publicRoad && claimed && inp.records === "back" && !inp.hurt ? (
        <div className={card}>
          <p className={eyebrow}>What their records say</p>
          <p className={hint}>
            Take these from the records they sent. Leave out what they didn&rsquo;t give you: a gap in what they
            produced counts too.
          </p>
          <p className={q}>How often does their policy say this road is inspected?</p>
          <Chips<Policy>
            label="Inspection policy"
            value={inp.policy}
            onPick={(v) => set("policy", v)}
            options={[
              { id: "1m", label: "Monthly" },
              { id: "3m", label: "Every three months" },
              { id: "4m", label: "Three times a year" },
              { id: "6m", label: "Twice a year" },
              { id: "12m", label: "Once a year" },
              { id: "unknown", label: "They didn't say" },
            ]}
          />
          <DateField
            id="pothole-last"
            label="The last inspection before your incident"
            value={inp.lastInspected}
            onChange={(v) => set("lastInspected", v)}
            max={inp.on || today}
          />
          <p className={q}>What did that inspection record about this spot?</p>
          <Chips<Seen>
            label="What the inspection recorded"
            value={inp.seen}
            onPick={(v) => set("seen", v)}
            cols={1}
            options={[
              { id: "no", label: "Nothing: no defect recorded" },
              { id: "noted", label: "A defect noted, but not marked for repair" },
              { id: "marked", label: "A defect marked for repair" },
              { id: "unknown", label: "They didn't say" },
            ]}
          />
          <p className={q}>Their response time for a defect like this</p>
          <Chips<FixWithin>
            label="Response time"
            value={inp.fixWithin}
            onPick={(v) => set("fixWithin", v)}
            options={[
              { id: "1d", label: "24 hours (urgent or dangerous)" },
              { id: "5d", label: "About five days" },
              { id: "28d", label: "28 days" },
              { id: "unknown", label: "They didn't say" },
            ]}
          />
          {inp.known !== "reported" ? (
            <p className={hint}>
              If the records show an earlier report of this defect, go back up and say it had been reported, with
              the date.
            </p>
          ) : null}
        </div>
      ) : null}

      {/* ---- The read ---- */}
      <AnnounceAnswer message={read ? potholeHeadline(inp, read) : null} />
      {read ? (
        <ReadBlock inp={inp} read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say where it was, what hit it, when, and where the claim has got to, and the read appears: who to claim
            from, the claim and the records request to send together, and once the records come, whether they show a
            gap in the council&rsquo;s defence.
          </p>
        </div>
      )}
      <ClearCallButton
        storeKey={STORE_KEY}
        onReset={() => {
          setInp(BLANK_POTHOLE);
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
      <p className={eyebrow} id={id}>
        {title}
      </p>
      {note ? <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{note}</p> : null}
      <pre aria-labelledby={id} className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]">
        {text}
      </pre>
      <button type="button" onClick={onCopy} className={`mt-3 ${action}`}>
        {copied ? "Copied" : "Copy the message"}
      </button>
    </div>
  );
}

function ReadBlock({ inp, read, today }: { inp: PotholeInputs; read: PotholeRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = potholeRule();
  const msgs = messagesFor(inp, read, today);
  const cal = calendarItems(inp, read);
  const showEvidence = read.toGet.length > 0 && (read.kind === "claim" || read.kind === "injury" || read.kind === "wait");
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{potholeHeadline(inp, read)}</p>
      <p className="mt-4 text-sm text-[var(--foreground)] leading-relaxed">{potholeBody(inp, read)}</p>

      {read.gaps.length ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>What their records show</p>
          <ul className="mt-3 space-y-3">
            {read.gaps.map((g) => (
              <li key={g.head} className="text-sm text-[var(--foreground)] leading-relaxed">
                <span className="font-medium">
                  {g.head}
                  {g.strength === "strong" ? "" : " (arguable)"}.
                </span>{" "}
                {g.body}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {read.missing.length && (read.kind === "court" || read.kind === "offer") ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>What they didn&rsquo;t give you</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
            {read.missing.map((m) => (
              <li key={m}>{m.charAt(0).toUpperCase() + m.slice(1)}.</li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
            {inp.nation === "scotland"
              ? "Ask for these again. If it goes to court, the sheriff can order them produced."
              : "Under section 58 the proof is theirs to give. The letter says so."}
          </p>
        </div>
      ) : null}

      {showEvidence ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>Still to get</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
            {read.toGet.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {msgs.map((m) => (
        <MessageBox
          key={m.id}
          id={`pothole-${m.id}-msg`}
          title={m.title}
          note={m.note}
          text={m.text}
          copied={copied === m.id}
          onCopy={async () => setCopied((await copyText(m.text)) ? m.id : "no")}
        />
      ))}

      {read.recordsDue && inp.records === "asked" ? (
        <p className="mt-4 text-sm text-[var(--foreground)]">
          Records due: <span className="font-medium">{actDate(read.recordsDue)}</span>
          {read.recordsLate ? <span className="text-[var(--accent)]"> (overdue)</span> : null}
        </p>
      ) : null}
      {read.limitBy && read.kind !== "private" && read.kind !== "late" ? (
        <p className="mt-2 text-sm text-[var(--foreground)]">
          Time limit for a court claim: <span className="font-medium">{actDate(read.limitBy)} {read.limitBy.slice(0, 4)}</span>
        </p>
      ) : null}
      {cal.length ? (
        <button type="button" onClick={() => downloadIcs(inp, read)} className={`mt-3 ${action}`}>
          {cal.length > 1 ? `Add the ${cal.length} dates to your calendar (.ics)` : "Add the date to your calendar (.ics)"}
        </button>
      ) : null}

      <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
        <p className={eyebrow}>At the roadside, next time</p>
        <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
          {onTheDayLines(inp).map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        Not legal advice. Councils set their own inspection frequencies, intervention depths and response times, so
        the read compares their records with their own policy, not a national rule. Court fees shown are for England
        and Wales as at 2026; check the current fee on gov.uk before you issue. A pothole that opened between two
        proper inspections, and that nobody had reported, is the claim that usually loses, and nothing here changes
        that.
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
            onClick={async () => setCopied((await copyText(potholeSummary(inp, read, today))) ? "all" : "no")}
            className={action}
          >
            {copied === "all" ? "Copied the whole plan" : "Copy the whole plan as text"}
          </button>
        </div>
        {copied === "no" ? <p className="mt-2 text-xs text-[var(--muted)]">Couldn&rsquo;t copy. Select the words above instead.</p> : null}
      </div>
      <Handoffs inp={inp} />
    </div>
  );
}

type Handoff = { href: string; label: string; note: string };

function Handoffs({ inp }: { inp: PotholeInputs }) {
  const list: Handoff[] = [
    {
      href: withSubject("/insurance", "pothole damage to my car"),
      label: "If you claim on your own insurance instead",
      note: "And it's refused or the excess is disputed: what the insurer has to prove.",
    },
    {
      href: withSubject("/records", "the council's records about the road"),
      label: "If you want what they hold about you",
      note: "Your claim file and the notes on it, under a subject access request.",
    },
    {
      href: withSubject("/rule", inp.place),
      label: "Make it a standing rule",
      note: "Measure it before they fill it; ask for the records with the claim.",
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
        <Link href="/writing/what-they-knew-and-when" className={link}>
          What they knew, and when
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
function PotholeExample({ today }: { today: string }) {
  const ex = potholeExample(today);
  const read = readPothole(ex, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
        A worked example — nothing here is saved
      </p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Alex hit a pothole on Mill Lane after dark: a flat front tyre and a cracked alloy, £386. Alex photographed it
        with a tape measure (over 50mm) and claimed. The council refused: it inspects the road regularly and
        didn&rsquo;t know about the hole. Alex had asked for the records the same day as the claim, and they came
        back a week after the refusal.
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{potholeHeadline(ex, read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          The council&rsquo;s policy is to inspect Mill Lane every three months, and the last inspection was over four
          months before. Someone had reported the hole on FixMyStreet six weeks before, and the council&rsquo;s own
          time to fix a defect like that is 28 days. &ldquo;We didn&rsquo;t know&rdquo; doesn&rsquo;t survive either
          fact. Alex sent a letter before claim quoting both, with 30 days to pay
          {read.fee !== null ? `, knowing the court fee would be £${read.fee} and recoverable` : ""}.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}pothole.
      </p>
    </div>
  );
}
