"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { readCarriedSubject, clearCarriedSubject, withSubject } from "../data/carry";
import CarriedNote from "../components/CarriedNote";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  BLANK_CARE,
  CARER_IMPACTS,
  HOWS,
  OUTCOMES,
  actDate,
  beforeTheVisit,
  careBody,
  careExample,
  careHeadline,
  careRule,
  careSummary,
  freeThings,
  isISODate,
  messagesFor,
  moneyText,
  parseCareInputs,
  readCare,
  todayISO,
  type CareInputs,
  type CareRead,
  type CarerImpact,
  type CarerState,
  type Consent,
  type How,
  type Money,
  type Nation,
  type Outcome,
  type Stage,
  type Who,
} from "../data/care";

/**
 * Help at home (/care)
 *
 * The council must assess anyone who may need care, whatever their money.
 * Eligibility turns on ten listed outcomes and a legal meaning of "unable"
 * that's wider than the everyday word (help, pain, risk, time), and it's
 * decided as if no carer were there. So the tool sorts what's hard into
 * those outcomes, asks how each is hard, and writes the request, the
 * chaser, the challenge, the review or the note to the discharge team in
 * those words, with a carer's assessment for the person helping.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic
 * lives in `app/data/care.ts` so it can be checked without a browser.
 */

const STORE_KEY = "care:v1";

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

function dayAfter(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const next = new Date(y, m - 1, d + 1);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${next.getFullYear()}${p(next.getMonth() + 1)}${p(next.getDate())}`;
}

type CalItem = { on: string; summary: string; body: string };

function calendarItems(read: CareRead, today: string): CalItem[] {
  const items: CalItem[] = [];
  if (read.kind !== "hospital") {
    items.push({ on: read.replyBy, summary: "Care assessment: reply due", body: "The date the letter asked for a reply by. No reply? Send the next letter." });
  }
  if (read.kind === "waiting" && read.chaseOn && read.chaseOn >= today) {
    items.push({ on: read.chaseOn, summary: "Care assessment: chase if there's no date", body: "Four weeks since you asked. Send the chaser if no date has been given." });
  }
  return items.filter((i) => isISODate(i.on));
}

function downloadIcs(items: CalItem[]): void {
  if (!items.length) return;
  const events = items.map((it, n) => [
    "BEGIN:VEVENT",
    `UID:care-${todayISO()}-${it.on}-${n}@bettereveryday`,
    `DTSTAMP:${icsStamp()}`,
    `DTSTART;VALUE=DATE:${it.on.replace(/-/g, "")}`,
    `DTEND;VALUE=DATE:${dayAfter(it.on)}`,
    `SUMMARY:${icsEscape(it.summary)}`,
    `DESCRIPTION:${icsEscape(`${it.body}\n${SITE_URL}/care`)}`,
    "END:VEVENT",
  ]);
  const blob = new Blob([wrapCalendar(events, "Care assessment")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "care-dates.ics";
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

export default function CareClient() {
  const [inp, setInp] = useState<CareInputs>(BLANK_CARE);
  const [hydrated, setHydrated] = useState(false);
  const [carriedSeed, setCarriedSeed] = useState("");
  const [showExample, setShowExample] = useState(false);
  const [today] = useState(() => todayISO());

  useEffect(() => {
    const loaded = loadInputs();
    const carried = readCarriedSubject();
    const seeded = Boolean(carried) && !loaded.personName.trim();
    /* eslint-disable react-hooks/set-state-in-effect -- one-time hydration from
       browser storage and the URL; intentionally synchronous on mount. */
    setInp(seeded ? { ...loaded, personName: carried, who: loaded.who || "other" } : loaded);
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

  const set = <K extends keyof CareInputs>(k: K, v: CareInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const toggleOutcome = (o: Outcome) =>
    setInp((prev) => ({ ...prev, outcomes: prev.outcomes.includes(o) ? prev.outcomes.filter((x) => x !== o) : [...prev.outcomes, o] }));
  const toggleHow = (o: Outcome, h: How) =>
    setInp((prev) => {
      const cur = prev.hows[o] ?? [];
      return { ...prev, hows: { ...prev.hows, [o]: cur.includes(h) ? cur.filter((x) => x !== h) : [...cur, h] } };
    });
  const setNote = (o: Outcome, v: string) => setInp((prev) => ({ ...prev, notes: { ...prev.notes, [o]: v } }));
  const toggleImpact = (c: CarerImpact) =>
    setInp((prev) => ({ ...prev, carerImpacts: prev.carerImpacts.includes(c) ? prev.carerImpacts.filter((x) => x !== c) : [...prev.carerImpacts, c] }));

  const read = useMemo(() => readCare(inp, today), [inp, today]);
  const other = inp.who === "other";
  const name = inp.personName.trim() || (other ? "they" : "you");
  const subj = other ? name : "you";
  const showAsked = inp.stage === "waiting" || inp.stage === "refused";

  return (
    <div>
      <div className="mb-5">
        <button type="button" onClick={() => setShowExample((s) => !s)} aria-expanded={showExample} className="text-sm text-[var(--accent)] hover:opacity-70 transition-opacity">
          {showExample ? "Hide the worked example ↑" : "New here? See a worked example ↓"}
        </button>
        {showExample ? <CareExample today={today} /> : null}
      </div>

      {/* ---- Who and where ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>Who needs the help?</p>
        <div className="mt-3">
          <Chips<Who>
            label="Who"
            value={inp.who}
            onPick={(v) => set("who", v)}
            options={[
              { id: "other", label: "Someone I look after or worry about" },
              { id: "self", label: "Me" },
            ]}
          />
        </div>
        {other ? (
          <>
            <TextField id="care-name" label="What do you call them?" value={inp.personName} onChange={(v) => set("personName", v)} placeholder="e.g. Joan, or Mum" />
            <CarriedNote
              show={carriedSeed !== "" && inp.personName.trim() === carriedSeed}
              onClear={() => {
                set("personName", "");
                setCarriedSeed("");
              }}
            />
          </>
        ) : null}
        <p className={q}>Where do {other ? "they" : "you"} live?</p>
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
        <p className={q}>Where has it got to?</p>
        <Chips<Stage>
          label="Stage"
          value={inp.stage}
          onPick={(v) => set("stage", v)}
          cols={1}
          options={[
            { id: "notasked", label: "Nobody has asked the council yet" },
            { id: "waiting", label: "We've asked, and we're waiting for an assessment" },
            { id: "refused", label: "Assessed, and told not eligible, or just given leaflets" },
            { id: "toolittle", label: "There's a care plan, but it doesn't cover what's needed" },
            { id: "hospital", label: `${other ? "They're" : "I'm"} in hospital, and discharge is coming` },
          ]}
        />
        {showAsked ? (
          <>
            <label htmlFor="care-asked" className={`block ${q}`}>
              When did you first ask? (optional)
            </label>
            <input id="care-asked" type="date" value={inp.askedOn} max={today} onChange={(e) => set("askedOn", e.target.value)} className={`${inputClass} sm:max-w-[14rem]`} />
          </>
        ) : null}
        {other && inp.stage === "notasked" ? (
          <>
            <p className={q}>Would {name} agree to an assessment?</p>
            <Chips<Consent>
              label="Consent"
              value={inp.consent}
              onPick={(v) => set("consent", v)}
              cols={1}
              options={[
                { id: "yes", label: "Yes" },
                { id: "unsure", label: "Not sure, or reluctant" },
                { id: "refuses", label: "They've said no" },
              ]}
            />
          </>
        ) : null}
        <div className="mt-4 flex flex-wrap gap-2">
          <Toggle on={inp.urgent} label={`${other ? "They're" : "I'm"} at risk now: falls, not eating, alone at night`} onChange={(v) => set("urgent", v)} />
          <Toggle on={inp.hard} label={`${other ? "They'd" : "I'd"} find the assessment itself hard: memory, speech, understanding`} onChange={(v) => set("hard", v)} />
        </div>
      </div>

      {/* ---- What's hard ---- */}
      {inp.who && !(other && inp.consent === "refuses" && inp.stage === "notasked") ? (
        <div className={card}>
          <p className={eyebrow}>What&rsquo;s hard?</p>
          <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
            These are the ten areas in England&rsquo;s regulations. Tick each one that&rsquo;s hard, then say <em>how</em>. &ldquo;Can&rsquo;t&rdquo; in
            law includes doing it only with help or reminding, or alone but with pain, risk or far too slowly.
            {other ? " Answer as if you weren't helping." : ""}
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2">
            {OUTCOMES.map((o) => {
              const on = inp.outcomes.includes(o.id);
              const hs = inp.hows[o.id] ?? [];
              return (
                <div key={o.id}>
                  <Toggle on={on} label={`${o.label}${o.overlooked ? " (often missed)" : ""}`} onChange={() => toggleOutcome(o.id)} />
                  {on ? (
                    <div className="mt-2 mb-2 pl-3 border-l-2 border-[var(--border)]">
                      <p className="text-xs text-[var(--muted)] leading-relaxed">{o.covers} How is it hard for {subj}?</p>
                      <div role="group" aria-label={`How ${o.label.toLowerCase()} is hard`} className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {HOWS.map((h) => (
                          <Toggle key={h.id} on={hs.includes(h.id)} label={h.label} onChange={() => toggleHow(o.id, h.id)} />
                        ))}
                      </div>
                      <label htmlFor={`care-note-${o.id}`} className="block mt-3 text-xs text-[var(--muted)] leading-relaxed mb-1.5">
                        What happens on a bad day? Times, how long, what went wrong.
                      </label>
                      <textarea id={`care-note-${o.id}`} rows={3} value={inp.notes[o.id] ?? ""} onChange={(e) => setNote(o.id, e.target.value)} placeholder={o.placeholder} className={inputClass} />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* ---- The carer ---- */}
      {other ? (
        <div className={card}>
          <p className={eyebrow}>And you</p>
          <p className={q}>Do you help {name} now?</p>
          <Chips<CarerState>
            label="Carer"
            value={inp.carer}
            onPick={(v) => set("carer", v)}
            cols={1}
            options={[
              { id: "none", label: "Not really" },
              { id: "coping", label: "Yes, and I can keep it up" },
              { id: "struggling", label: "Yes, and I'm struggling" },
              { id: "cant", label: "Yes, and I can't carry on like this" },
            ]}
          />
          {inp.carer && inp.carer !== "none" ? (
            <>
              <p className={q}>What&rsquo;s it doing to you? (for your own carer&rsquo;s assessment)</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {CARER_IMPACTS.map((c) => (
                  <Toggle key={c.id} on={inp.carerImpacts.includes(c.id)} label={c.label} onChange={() => toggleImpact(c.id)} />
                ))}
              </div>
            </>
          ) : null}
        </div>
      ) : null}

      {/* ---- Money and letter details ---- */}
      {inp.who && inp.stage ? (
        <div className={card}>
          <p className={eyebrow}>For the letter (optional)</p>
          {inp.stage === "toolittle" ? (
            <>
              <label htmlFor="care-gap" className={`block ${q}`}>
                What does the plan leave out?
              </label>
              <textarea
                id="care-gap"
                rows={3}
                value={inp.gap}
                onChange={(e) => set("gap", e.target.value)}
                placeholder="e.g. two 15-minute visits a day, no help at night; she gets up three times and has fallen twice since the plan started"
                className={inputClass}
              />
            </>
          ) : null}
          {inp.nation === "england" ? (
            <>
              <p className={q}>Roughly how much {other ? `does ${name}` : "do you"} have in savings? (not the home)</p>
              <Chips<Money>
                label="Savings"
                value={inp.money}
                onPick={(v) => set("money", v)}
                options={[
                  { id: "under", label: "Under £14,250" },
                  { id: "between", label: "£14,250 to £23,250" },
                  { id: "over", label: "Over £23,250" },
                  { id: "unknown", label: "Don't know" },
                ]}
              />
              <p className={hint}>It doesn&rsquo;t change whether the council must assess. It only affects what, if anything, is charged later.</p>
            </>
          ) : null}
          {other ? (
            <TextField id="care-relation" label={`Who is ${name} to you?`} value={inp.relation} onChange={(v) => set("relation", v)} placeholder="e.g. my mother" />
          ) : null}
          <TextField id="care-address" label={other ? `${name === "they" ? "Their" : `${name}'s`} address` : "Your address"} value={inp.personAddress} onChange={(v) => set("personAddress", v)} placeholder="e.g. 4 Mill Lane" />
          <TextField id="care-yourname" label="Your name" value={inp.yourName} onChange={(v) => set("yourName", v)} placeholder="e.g. Sarah Price" />
          <TextField
            id="care-council"
            label={inp.nation === "ni" ? "The Health and Social Care Trust" : "The council"}
            value={inp.council}
            onChange={(v) => set("council", v)}
            placeholder={inp.nation === "ni" ? "e.g. the Southern Trust" : "e.g. Kent County Council"}
          />
          {inp.nation === "england" ? <p className={hint}>Adult social care is the county or unitary council where {other ? "they live" : "you live"}, not the district.</p> : null}
        </div>
      ) : null}

      <AnnounceAnswer message={read ? careHeadline(inp, read) : null} />
      {read ? (
        <ReadBlock inp={inp} read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say who it&rsquo;s for, where, and where it&rsquo;s got to, then tick what&rsquo;s hard. The read says whether the national test looks met, what
            counts that you might have left out, and writes the letter in the test&rsquo;s own words.
          </p>
        </div>
      )}
      <ClearCallButton
        storeKey={STORE_KEY}
        onReset={() => {
          setInp(BLANK_CARE);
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

function ReadBlock({ inp, read, today }: { inp: CareInputs; read: CareRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = careRule();
  const msgs = messagesFor(inp, read);
  const cal = calendarItems(read, today);
  const prep = read.kind !== "hospital" && read.kind !== "toolittle";
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{careHeadline(inp, read)}</p>
      <p className="mt-4 text-sm text-[var(--foreground)] leading-relaxed">{careBody(inp, read)}</p>

      {read.counted.length || read.unclear.length ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>In the words of the test</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
            {read.counted.map((o) => (
              <li key={o.id}>
                <span className="font-medium">{o.ground}.</span>{" "}
                {HOWS.filter((h) => (inp.hows[o.id] ?? []).includes(h.id))
                  .map((h) => h.short)
                  .join(", ")}
                {(inp.notes[o.id] ?? "").trim() ? "; your bad-day detail is in." : ". Add what happens on a bad day: it's what the assessor will write down."}
              </li>
            ))}
            {read.unclear.map((o) => (
              <li key={o.id}>
                <span className="font-medium">{o.ground}.</span>{" "}Say how it&rsquo;s hard (help, pain, risk or time), or it won&rsquo;t read as a need.
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <p className="mt-5 text-sm text-[var(--foreground)] leading-relaxed">{moneyText(inp)}</p>

      {prep ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>Before the assessment</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
            {beforeTheVisit(inp, read).map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {msgs.map((m) => (
        <MessageBox
          key={m.id}
          id={`care-${m.id}-msg`}
          title={m.title}
          note={m.note}
          text={m.text}
          copied={copied === m.id}
          onCopy={async () => setCopied((await copyText(m.text)) ? m.id : "no")}
        />
      ))}

      {read.kind !== "hospital" ? (
        <p className="mt-4 text-sm text-[var(--foreground)]">
          Reply asked for by: <span className="font-medium">{actDate(read.replyBy)}</span>
        </p>
      ) : null}
      {cal.length ? (
        <button type="button" onClick={() => downloadIcs(cal)} className={`mt-3 ${action}`}>
          {cal.length > 1 ? `Add the ${cal.length} dates to your calendar (.ics)` : "Add the date to your calendar (.ics)"}
        </button>
      ) : null}

      <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
        <p className={eyebrow}>Free, or outside the means test</p>
        <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
          {freeThings(inp).map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        Not legal advice. The read says whether the national test looks met on what you&rsquo;ve described, not what the council will decide. Figures are
        for 2026/27 as far as I could check them; England&rsquo;s pledge of free personal care isn&rsquo;t law yet, so today&rsquo;s charging rules apply.
      </p>

      <div className="mt-5 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>Your line, to keep</p>
        <p className="mt-2 text-base leading-relaxed text-[var(--foreground)]">{rule}</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <button type="button" onClick={async () => setCopied((await copyText(rule)) ? "line" : "no")} className={action}>
            {copied === "line" ? "Copied your line" : "Copy your line"}
          </button>
          <button type="button" onClick={async () => setCopied((await copyText(careSummary(inp, read))) ? "all" : "no")} className={action}>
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

function Handoffs({ inp }: { inp: CareInputs }) {
  const other = inp.who === "other";
  const list: Handoff[] = [
    {
      href: "/attendance",
      label: "Attendance Allowance",
      note: "Over State Pension age and needing help with personal care? Not means-tested, and the form asks the same questions.",
    },
  ];
  if (other && inp.carer && inp.carer !== "none")
    list.push({ href: "/carers", label: "Carer's Allowance", note: "If you care for 35 hours a week or more and they get a qualifying disability benefit." });
  list.push({ href: "/lpa", label: "Power of attorney", note: "While they can still choose who decides for them, if things get worse." });
  list.push({ href: "/carehome", label: "If a care home comes up", note: "Who pays, whether the house counts, and when to tell the council." });
  list.push({ href: withSubject("/records", "the adult social care file"), label: "Get the assessment file", note: "The notes behind a decision you're challenging, under a subject access request." });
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
        <Link href="/writing/as-if-you-werent-there" className={link}>
          As if you weren&rsquo;t there
        </Link>
        .
      </p>
    </div>
  );
}

function CareExample({ today }: { today: string }) {
  const ex = careExample();
  const read = readCare(ex, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Joan is 84 and lives alone. Over Christmas her daughter Sarah noticed the empty fridge, that Joan hadn&rsquo;t had a bath since September, and that
        one of two falls had left her on the kitchen floor for three hours. Joan says she&rsquo;s fine. Sarah already drives over three times a week for the
        shopping, washing and cleaning, around a full-time job, and isn&rsquo;t sleeping. Her first thought: &ldquo;they&rsquo;ll just say she has me.&rdquo;
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{careHeadline(ex, read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          Five of the ten outcomes, each with how it&rsquo;s hard: meals only with help; washing that&rsquo;s unsafe and takes all morning; falls; a home
          kept going only by Sarah; and nobody to see. The letter asks for the assessment to treat Sarah as absent, because the guidance says it must, says
          she can&rsquo;t keep up the current level, and asks for her own carer&rsquo;s assessment. Joan&rsquo;s savings don&rsquo;t stop any of it, and
          her house isn&rsquo;t counted for care at home.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}situation.
      </p>
    </div>
  );
}
