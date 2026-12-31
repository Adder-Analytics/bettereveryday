"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { readCarriedSubject, clearCarriedSubject, withSubject } from "../data/carry";
import CarriedNote from "../components/CarriedNote";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  BLANK_PLANNING,
  CONCERNS,
  FIXES,
  actDate,
  beforeYouWrite,
  commentDays,
  droppedWhy,
  isISODate,
  messagesFor,
  parsePlanningInputs,
  planningBody,
  planningExample,
  planningHeadline,
  planningRule,
  planningSummary,
  readPlanning,
  todayISO,
  type AppealType,
  type Concern,
  type Fault,
  type Fix,
  type Kind,
  type Nation,
  type PlanningInputs,
  type PlanningRead,
  type Stage,
  type Where,
} from "../data/planning";

/**
 * A planning application next door (/planning)
 *
 * The decision is written by an officer, as a report that lists each
 * objection and answers it. So the tool sorts what you're worried about into
 * what the officer can weigh and what they must set aside, asks for the
 * specifics that make a point usable (which window, which room, how far),
 * and writes the letter in that order, ending with the conditions you'd
 * accept. Also: the larger-home-extension notice, late comments, a grant,
 * a refusal, an appeal, and building without permission.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic
 * lives in `app/data/planning.ts` so it can be checked without a browser.
 */

const STORE_KEY = "planning:v1";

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

function loadInputs(): PlanningInputs {
  if (typeof window === "undefined") return BLANK_PLANNING;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parsePlanningInputs(JSON.parse(raw)) : BLANK_PLANNING;
  } catch {
    return BLANK_PLANNING;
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

function calendarItems(inp: PlanningInputs, read: PlanningRead, today: string): CalItem[] {
  const where = inp.siteAddress.trim() || "the application next door";
  const items: CalItem[] = [];
  if (read.commentBy && read.commentBy >= today && (read.kind === "open" || read.kind === "prior")) {
    items.push({ on: read.commentBy, summary: `Last day to comment on the planning application: ${where}`, body: "Send the objection before today ends, and keep a copy." });
  }
  if (read.decisionAbout && read.decisionAbout >= today && (read.kind === "open" || read.kind === "late" || read.kind === "prior")) {
    items.push({ on: read.decisionAbout, summary: `Planning decision about due: ${where}`, body: "Check the application page for the decision and the officer's report." });
  }
  if (read.appealCommentBy && read.appealCommentBy >= today) {
    items.push({ on: read.appealCommentBy, summary: `Appeal comments due: ${where}`, body: "Usually five weeks from the start date. Check the council's letter for the exact date." });
  }
  if (read.jrBy && read.jrBy >= today) {
    items.push({ on: read.jrBy, summary: `Judicial review time limit: ${where}`, body: "The last day to bring a legal challenge to the permission. Take advice well before." });
  }
  return items.filter((i) => isISODate(i.on));
}

function downloadIcs(items: CalItem[]): void {
  if (!items.length) return;
  const events = items.map((it, n) => [
    "BEGIN:VEVENT",
    `UID:planning-${todayISO()}-${it.on}-${n}@bettereveryday`,
    `DTSTAMP:${icsStamp()}`,
    `DTSTART;VALUE=DATE:${it.on.replace(/-/g, "")}`,
    `DTEND;VALUE=DATE:${dayAfter(it.on)}`,
    `SUMMARY:${icsEscape(it.summary)}`,
    `DESCRIPTION:${icsEscape(`${it.body}\n${SITE_URL}/planning`)}`,
    "END:VEVENT",
  ]);
  const blob = new Blob([wrapCalendar(events, "Planning application")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "planning-dates.ics";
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

function Toggle({ on, label, onChange }: { on: boolean; label: string; onChange: (v: boolean) => void }) {
  return (
    <button type="button" aria-pressed={on} onClick={() => onChange(!on)} className={`${chipBase} ${on ? chipOn : chipOff}`}>
      {on ? "✓ " : ""}
      {label}
    </button>
  );
}

function DateField({ id, label, value, onChange, max }: { id: string; label: string; value: string; onChange: (v: string) => void; max: string }) {
  return (
    <>
      <label htmlFor={id} className={`block ${q}`}>
        {label}
      </label>
      <input id={id} type="date" value={value} max={max} onChange={(e) => onChange(e.target.value)} className={`${inputClass} sm:max-w-[14rem]`} />
    </>
  );
}

function TextField({ id, label, value, onChange, placeholder }: { id: string; label: string; value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <>
      <label htmlFor={id} className={`block ${q}`}>
        {label}
      </label>
      <input id={id} type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={inputClass} />
    </>
  );
}

export default function PlanningClient() {
  const [inp, setInp] = useState<PlanningInputs>(BLANK_PLANNING);
  const [hydrated, setHydrated] = useState(false);
  const [carriedSeed, setCarriedSeed] = useState("");
  const [showExample, setShowExample] = useState(false);
  const [today] = useState(() => todayISO());

  useEffect(() => {
    const loaded = loadInputs();
    const carried = readCarriedSubject();
    const seeded = Boolean(carried) && !loaded.siteAddress.trim();
    /* eslint-disable react-hooks/set-state-in-effect -- one-time hydration from
       browser storage and the URL; intentionally synchronous on mount. */
    setInp(seeded ? { ...loaded, siteAddress: carried } : loaded);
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

  const set = <K extends keyof PlanningInputs>(k: K, v: PlanningInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const toggleConcern = (c: Concern) =>
    setInp((prev) => ({ ...prev, concerns: prev.concerns.includes(c) ? prev.concerns.filter((x) => x !== c) : [...prev.concerns, c] }));
  const toggleFix = (f: Fix) => setInp((prev) => ({ ...prev, fixes: prev.fixes.includes(f) ? prev.fixes.filter((x) => x !== f) : [...prev.fixes, f] }));
  const setNote = (c: Concern, v: string) => setInp((prev) => ({ ...prev, notes: { ...prev.notes, [c]: v } }));

  const read = useMemo(() => readPlanning(inp, today), [inp, today]);
  const built = inp.kind === "built";
  const pending = inp.stage === "pending";
  const prior = inp.kind === "prior" && inp.nation === "england";
  const material = CONCERNS.filter((c) => c.material);
  const private_ = CONCERNS.filter((c) => !c.material);
  const showConcerns = built || pending || inp.stage === "appeal";
  const showFixes = (pending || (inp.stage === "appeal" && inp.appealType !== "householder")) && !built;

  const kindOptions: { id: Kind; label: string }[] = [
    { id: "householder", label: "An extension, loft, garage or other work to a house" },
    ...(inp.nation === "england" ? [{ id: "prior" as Kind, label: "A notice about a larger single-storey rear extension (\u201cprior approval\u201d)" }] : []),
    { id: "homes", label: "New homes: a house in a garden, flats, a development" },
    { id: "change", label: "A change of use: an HMO, a business, a holiday let" },
    { id: "built", label: "It's being built without permission, or not to the plans" },
  ];

  return (
    <div>
      <div className="mb-5">
        <button type="button" onClick={() => setShowExample((s) => !s)} aria-expanded={showExample} className="text-sm text-[var(--accent)] hover:opacity-70 transition-opacity">
          {showExample ? "Hide the worked example ↑" : "New here? See a worked example ↓"}
        </button>
        {showExample ? <PlanningExample today={today} /> : null}
      </div>

      {/* ---- What's happening ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <label htmlFor="planning-site" className={`block ${eyebrow} mb-2`}>
          Which property is it?
        </label>
        <input
          id="planning-site"
          type="text"
          value={inp.siteAddress}
          onChange={(e) => set("siteAddress", e.target.value)}
          placeholder="e.g. 14 Elm Road"
          className={inputClass}
        />
        <CarriedNote
          show={carriedSeed !== "" && inp.siteAddress.trim() === carriedSeed}
          onClear={() => {
            set("siteAddress", "");
            setCarriedSeed("");
          }}
        />
        <p className={q}>Where in the UK?</p>
        <Chips<Nation>
          label="Nation"
          value={inp.nation}
          onPick={(v) => setInp((prev) => ({ ...prev, nation: v, kind: v !== "england" && prev.kind === "prior" ? "householder" : prev.kind }))}
          options={[
            { id: "england", label: "England" },
            { id: "wales", label: "Wales" },
            { id: "scotland", label: "Scotland" },
            { id: "ni", label: "Northern Ireland" },
          ]}
        />
        <p className={q}>What do they want to do?</p>
        <Chips<Kind> label="What kind" value={inp.kind} onPick={(v) => set("kind", v)} options={kindOptions} cols={1} />
        {prior ? (
          <p className={hint}>
            This is the letter that says the neighbour has &ldquo;notified the council of a proposed larger home extension&rdquo;. Only the effect on
            next door counts, and only if someone objects.
          </p>
        ) : null}
        {!built ? (
          <>
            <p className={q}>Where has it got to?</p>
            <Chips<Stage>
              label="Stage"
              value={inp.stage}
              onPick={(v) => set("stage", v)}
              options={[
                { id: "pending", label: "Not decided yet: I've had a letter or seen a notice" },
                { id: "granted", label: "It's been granted" },
                { id: "refused", label: "It was refused" },
                { id: "appeal", label: "They've appealed against a refusal" },
              ]}
            />
          </>
        ) : null}
        <p className={q}>Where are you, compared with the site?</p>
        <Chips<Where>
          label="Where you are"
          value={inp.where}
          onPick={(v) => set("where", v)}
          options={[
            { id: "next", label: "Next door" },
            { id: "behind", label: "Behind, gardens back onto each other" },
            { id: "opposite", label: "Opposite" },
            { id: "nearby", label: "Nearby" },
          ]}
        />

        {pending && !built ? (
          <>
            <DateField id="planning-notice" label="The date on the neighbour letter or site notice (optional)" value={inp.noticeOn} onChange={(v) => set("noticeOn", v)} max={today} />
            <p className={hint}>
              {inp.nation ? `You have ${prior ? 21 : commentDays(inp.nation)} days from this date.` : "Usually 21 days from this date (14 in Northern Ireland)."}{" "}If you only saw it on
              the council&rsquo;s website, use the &ldquo;consultation expiry&rdquo; date it gives, minus {inp.nation === "ni" ? 14 : 21} days.
            </p>
          </>
        ) : null}
        {inp.stage === "granted" && !built ? (
          <>
            <DateField id="planning-decided" label="The date on the decision notice (optional)" value={inp.decidedOn} onChange={(v) => set("decidedOn", v)} max={today} />
            <p className={q}>Was anything wrong with how it was handled?</p>
            <Chips<Fault>
              label="Process"
              value={inp.fault}
              onPick={(v) => set("fault", v)}
              options={[
                { id: "none", label: "No, I just disagree with it" },
                { id: "notnotified", label: "I was never told about it" },
                { id: "ignored", label: "I objected, and the report doesn't mention my point" },
              ]}
              cols={1}
            />
          </>
        ) : null}
        {inp.stage === "appeal" && !built ? (
          <>
            <p className={q}>What does the council&rsquo;s letter about the appeal say?</p>
            <Chips<AppealType>
              label="Appeal type"
              value={inp.appealType}
              onPick={(v) => set("appealType", v)}
              options={[
                ...(inp.nation === "england" ? [{ id: "householder" as AppealType, label: "It's a householder appeal, and says no further comments can be made" }] : []),
                { id: "other", label: "It invites comments by a date" },
              ]}
              cols={1}
            />
            {inp.appealType === "other" ? (
              <DateField id="planning-appeal" label="The appeal start date (optional)" value={inp.appealStartOn} onChange={(v) => set("appealStartOn", v)} max={today} />
            ) : null}
          </>
        ) : null}

        {built ? (
          <>
            <label htmlFor="planning-built" className={`block ${q}`}>
              What&rsquo;s being built or done?
            </label>
            <textarea
              id="planning-built"
              rows={3}
              value={inp.builtWhat}
              onChange={(e) => set("builtWhat", e.target.value)}
              placeholder="e.g. raised decking about 1m high along our fence, with no application on the council's portal; started 3 November"
              className={inputClass}
            />
          </>
        ) : null}
      </div>

      {/* ---- What's worrying you ---- */}
      {showConcerns ? (
        <div className={card}>
          <p className={eyebrow}>What&rsquo;s worrying you?</p>
          <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
            Tick everything, including the things you&rsquo;re not sure count. The read sorts them.
          </p>
          <p className={q}>The council can weigh these</p>
          <div className="grid grid-cols-1 gap-2">
            {material.map((c) => {
              const on = inp.concerns.includes(c.id);
              const off = prior && !c.prior;
              return (
                <div key={c.id}>
                  <Toggle on={on} label={`${c.label}${off ? " (not on this kind of notice)" : ""}`} onChange={() => toggleConcern(c.id)} />
                  {on && !off && !built ? (
                    <div className="mt-2 mb-2 pl-3 border-l-2 border-[var(--border)]">
                      <label htmlFor={`planning-note-${c.id}`} className="block text-xs text-[var(--muted)] leading-relaxed mb-1.5">
                        {c.ask}
                      </label>
                      <textarea
                        id={`planning-note-${c.id}`}
                        rows={3}
                        value={inp.notes[c.id] ?? ""}
                        onChange={(e) => setNote(c.id, e.target.value)}
                        placeholder={c.placeholder}
                        className={inputClass}
                      />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
          <p className={q}>These are private matters planning can&rsquo;t weigh</p>
          <div className="grid grid-cols-1 gap-2">
            {private_.map((c) => (
              <Toggle key={c.id} on={inp.concerns.includes(c.id)} label={c.label} onChange={() => toggleConcern(c.id)} />
            ))}
          </div>
          {!built && pending ? (
            <div className="mt-4 flex flex-wrap gap-2">
              <Toggle on={inp.conservation} label="It's in a conservation area" onChange={(v) => set("conservation", v)} />
              {!prior ? <Toggle on={inp.history} label="An earlier application here was refused or withdrawn" onChange={(v) => set("history", v)} /> : null}
            </div>
          ) : null}
        </div>
      ) : null}

      {showFixes ? (
        <div className={card}>
          <p className={eyebrow}>What would you settle for?</p>
          <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
            Most applications are granted. An officer who can&rsquo;t refuse can often add a condition or ask for a change. Tick what you&rsquo;d accept, and
            the letter asks for it.
          </p>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {FIXES.map((f) => (
              <Toggle key={f.id} on={inp.fixes.includes(f.id)} label={f.label} onChange={() => toggleFix(f.id)} />
            ))}
          </div>
          <div className="mt-4">
            <Toggle on={inp.invite} label="Invite the case officer to see it from my side" onChange={(v) => set("invite", v)} />
          </div>
        </div>
      ) : null}

      {/* ---- For the letter ---- */}
      {inp.kind ? (
        <div className={card}>
          <p className={eyebrow}>For the letter (optional)</p>
          <TextField id="planning-name" label="Your name" value={inp.yourName} onChange={(v) => set("yourName", v)} placeholder="e.g. Priya Shah" />
          <TextField id="planning-address" label="Your address" value={inp.yourAddress} onChange={(v) => set("yourAddress", v)} placeholder="e.g. 12 Elm Road" />
          <TextField id="planning-council" label="The council" value={inp.council} onChange={(v) => set("council", v)} placeholder="e.g. Leeds City Council" />
          <p className={hint}>In two-tier areas of England, planning is the district or borough council, not the county.</p>
          <TextField id="planning-ref" label="The application reference" value={inp.reference} onChange={(v) => set("reference", v)} placeholder="e.g. 26/01482/HOUS" />
        </div>
      ) : null}

      <AnnounceAnswer message={read ? planningHeadline(inp, read) : null} />
      {read ? (
        <ReadBlock inp={inp} read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say where you are, what they want to do and where it&rsquo;s got to, and tick what&rsquo;s worrying you. The read sorts what the council can weigh
            from what it can&rsquo;t, dates the deadline, and writes the letter in the officer&rsquo;s terms.
          </p>
        </div>
      )}
      <ClearCallButton
        storeKey={STORE_KEY}
        onReset={() => {
          setInp(BLANK_PLANNING);
          setCarriedSeed("");
        }}
      />
    </div>
  );
}

function MessageBox({ title, note, text, copied, onCopy, id }: { title: string; note?: string; text: string; copied: boolean; onCopy: () => void; id: string }) {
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

function ReadBlock({ inp, read, today }: { inp: PlanningInputs; read: PlanningRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = planningRule();
  const msgs = messagesFor(inp, read);
  const cal = calendarItems(inp, read, today);
  const writing = read.kind === "open" || read.kind === "late" || read.kind === "prior" || read.kind === "prior-late" || read.kind === "nothing";
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{planningHeadline(inp, read)}</p>
      <p className="mt-4 text-sm text-[var(--foreground)] leading-relaxed">{planningBody(inp, read, today)}</p>

      {read.counted.length && writing ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>What goes in the letter</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
            {read.counted.map((c) => (
              <li key={c.id}>
                <span className="font-medium">{c.ground}.</span>{" "}
                {(inp.notes[c.id] ?? "").trim() ? "Your specifics are in." : "Add the specifics above: which window or room, how far, how high. Without them it reads as a general worry."}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {read.dropped.length ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>Left out of the letter, and where it goes instead</p>
          <ul className="mt-3 space-y-3">
            {read.dropped.map((c) => (
              <li key={c.id} className="text-sm text-[var(--foreground)] leading-relaxed">
                <span className="font-medium">{c.label}.</span> {droppedWhy(inp, c)}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {writing ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>Before you write</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
            {beforeYouWrite(inp).map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {msgs.map((m) => (
        <MessageBox
          key={m.id}
          id={`planning-${m.id}-msg`}
          title={m.title}
          note={m.note}
          text={m.text}
          copied={copied === m.id}
          onCopy={async () => setCopied((await copyText(m.text)) ? m.id : "no")}
        />
      ))}

      {read.commentBy && (read.kind === "open" || read.kind === "prior") ? (
        <p className="mt-4 text-sm text-[var(--foreground)]">
          Comment by: <span className="font-medium">{actDate(read.commentBy)}</span>
        </p>
      ) : null}
      {read.jrBy ? (
        <p className="mt-2 text-sm text-[var(--foreground)]">
          Judicial review time limit: <span className="font-medium">{actDate(read.jrBy)} {read.jrBy.slice(0, 4)}</span>
        </p>
      ) : null}
      {cal.length ? (
        <button type="button" onClick={() => downloadIcs(cal)} className={`mt-3 ${action}`}>
          {cal.length > 1 ? `Add the ${cal.length} dates to your calendar (.ics)` : "Add the date to your calendar (.ics)"}
        </button>
      ) : null}

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        Not legal advice. Councils set their own design guidance, and each decides what weight a point carries; the read sorts what can be weighed from what
        can&rsquo;t, not how it will come out. Time limits are as at December 2026; check the notice and the council&rsquo;s page for the dates that apply.
      </p>

      <div className="mt-5 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>Your line, to keep</p>
        <p className="mt-2 text-base leading-relaxed text-[var(--foreground)]">{rule}</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <button type="button" onClick={async () => setCopied((await copyText(rule)) ? "line" : "no")} className={action}>
            {copied === "line" ? "Copied your line" : "Copy your line"}
          </button>
          <button type="button" onClick={async () => setCopied((await copyText(planningSummary(inp, read, today))) ? "all" : "no")} className={action}>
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

function Handoffs({ inp }: { inp: PlanningInputs }) {
  const list: Handoff[] = [
    {
      href: withSubject("/records", "the council's planning file"),
      label: "If you want what the council holds about your complaint",
      note: "Your own correspondence and notes, under a subject access request.",
    },
    {
      href: withSubject("/crux", inp.siteAddress ? `the extension at ${inp.siteAddress}` : "the extension next door"),
      label: "If you'd rather talk to them first",
      note: "Find where you actually disagree before it hardens into letters.",
    },
    {
      href: withSubject("/rule", inp.siteAddress),
      label: "Make it a standing rule",
      note: "Read the drawings, measure, write in their terms, ask for the condition.",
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
        <Link href="/writing/write-for-the-report" className={link}>
          Write for the report
        </Link>
        .
      </p>
    </div>
  );
}

function PlanningExample({ today }: { today: string }) {
  const ex = planningExample(today);
  const read = readPlanning(ex, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Priya&rsquo;s neighbours at 14 Elm Road want a two-storey side and rear extension. Her first draft said it would ruin the view, knock thousands off
        her house, and the builders would be a nightmare. Then she opened the drawings: a new first-floor window in the side wall, 8m from her bedroom, and a
        4m-deep two-storey wall south of her kitchen.
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{planningHeadline(ex, read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          The view, the house price and the builders come out: the council can&rsquo;t weigh them, and the builders become a condition on working hours. What
          goes in is two numbered points the officer can put straight into the report: overlooking from a side window 8m away, and a wall that fails the
          council&rsquo;s own 45-degree test from her only kitchen window. Then what she&rsquo;d accept: obscure glass, a shorter first floor, and building
          hours. And an invitation to see it from her kitchen.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}neighbour&rsquo;s plans.
      </p>
    </div>
  );
}
