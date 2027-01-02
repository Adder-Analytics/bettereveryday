"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { readCarriedSubject, clearCarriedSubject, withSubject } from "../data/carry";
import CarriedNote from "../components/CarriedNote";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  BLANK_BADGE,
  DIFFICULTIES,
  DISTANCES,
  EVIDENCE,
  actDate,
  badgeBody,
  badgeExample,
  badgeHeadline,
  badgeRule,
  badgeSummary,
  beforeYouWrite,
  benefitOptions,
  isISODate,
  messagesFor,
  parseBadgeInputs,
  proofList,
  readBadge,
  todayISO,
  usingIt,
  type Age,
  type BadgeInputs,
  type BadgeRead,
  type Benefit,
  type Difficulty,
  type Distance,
  type Evidence,
  type Nation,
  type RefusalReason,
  type Stage,
  type Who,
} from "../data/badge";

/**
 * Blue Badge (/badge)
 *
 * Two routes: without further assessment (a benefit or status already held,
 * which differs by nation), and with it, where the test is the journey from
 * a vehicle to a destination. So the tool checks the automatic routes first,
 * flags the PIP score that looks as if it should count and doesn't, then
 * asks what happens on the way (distance, pain, breath, falls, speed, aids,
 * recovery, danger, distress) and writes it in the criteria's words. For a
 * refusal it writes the reconsideration with a request to be seen in
 * person, which the ombudsman has repeatedly backed.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic
 * lives in `app/data/badge.ts` so it can be checked without a browser.
 */

const STORE_KEY = "badge:v1";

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

function loadInputs(): BadgeInputs {
  if (typeof window === "undefined") return BLANK_BADGE;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseBadgeInputs(JSON.parse(raw)) : BLANK_BADGE;
  } catch {
    return BLANK_BADGE;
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

function calendarItems(read: BadgeRead, inp: BadgeInputs, today: string): CalItem[] {
  const items: CalItem[] = [];
  if (read.chaseOn && read.chaseOn >= today)
    items.push({ on: read.chaseOn, summary: "Blue Badge: chase if there's no decision", body: "Eight weeks since applying. No decision? Send the chaser." });
  if (read.reconsiderBy && read.reconsiderBy >= today)
    items.push({ on: read.reconsiderBy, summary: "Blue Badge: send the reconsideration by today", body: "Many councils set a deadline of about a month from the refusal letter. Check yours." });
  if (read.renewFrom && read.renewFrom >= today) items.push({ on: read.renewFrom, summary: "Blue Badge: apply to renew", body: "About 12 weeks before the badge runs out. Renewal is a new application." });
  if (inp.stage === "renew" && isISODate(inp.expiresOn) && inp.expiresOn >= today)
    items.push({ on: inp.expiresOn, summary: "Blue Badge expires", body: "It can't be used after this date." });
  return items.filter((i) => isISODate(i.on));
}

function downloadIcs(items: CalItem[]): void {
  if (!items.length) return;
  const events = items.map((it, n) => [
    "BEGIN:VEVENT",
    `UID:badge-${todayISO()}-${it.on}-${n}@bettereveryday`,
    `DTSTAMP:${icsStamp()}`,
    `DTSTART;VALUE=DATE:${it.on.replace(/-/g, "")}`,
    `DTEND;VALUE=DATE:${dayAfter(it.on)}`,
    `SUMMARY:${icsEscape(it.summary)}`,
    `DESCRIPTION:${icsEscape(`${it.body}\n${SITE_URL}/badge`)}`,
    "END:VEVENT",
  ]);
  const blob = new Blob([wrapCalendar(events, "Blue Badge")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "blue-badge-dates.ics";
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

function toggleIn<T>(list: T[], x: T): T[] {
  return list.includes(x) ? list.filter((y) => y !== x) : [...list, x];
}

export default function BadgeClient() {
  const [inp, setInp] = useState<BadgeInputs>(BLANK_BADGE);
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

  const set = <K extends keyof BadgeInputs>(k: K, v: BadgeInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const toggleBenefit = (b: Benefit) => setInp((prev) => ({ ...prev, benefits: toggleIn(prev.benefits, b) }));
  const toggleDiff = (d: Difficulty) => setInp((prev) => ({ ...prev, difficulties: toggleIn(prev.difficulties, d) }));
  const toggleEvidence = (e: Evidence) => setInp((prev) => ({ ...prev, evidence: toggleIn(prev.evidence, e) }));

  const read = useMemo(() => readBadge(inp, today), [inp, today]);
  const other = inp.who === "other";
  const name = inp.personName.trim() || "they";
  const they = other ? name : "you";
  const under3 = inp.age === "under3";
  const benefits = benefitOptions(inp.nation);
  const automatic = Boolean(read?.autoBy);
  const diffs = DIFFICULTIES.filter((d) => (under3 ? d.group === "baby" : d.group !== "baby" && (d.group !== "arms" || inp.age === "adult")));

  return (
    <div>
      <div className="mb-5">
        <button type="button" onClick={() => setShowExample((s) => !s)} aria-expanded={showExample} className="text-sm text-[var(--accent)] hover:opacity-70 transition-opacity">
          {showExample ? "Hide the worked example ↑" : "New here? See a worked example ↓"}
        </button>
        {showExample ? <BadgeExample today={today} /> : null}
      </div>

      {/* ---- Who, where, when ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>Who is the badge for?</p>
        <div className="mt-3">
          <Chips<Who>
            label="Who"
            value={inp.who}
            onPick={(v) => set("who", v)}
            options={[
              { id: "self", label: "Me" },
              { id: "other", label: "Someone I look after: a child, a parent, a partner" },
            ]}
          />
        </div>
        {other ? (
          <>
            <TextField id="badge-name" label="What do you call them?" value={inp.personName} onChange={(v) => set("personName", v)} placeholder="e.g. Leo, or Dad" />
            <CarriedNote
              show={carriedSeed !== "" && inp.personName.trim() === carriedSeed}
              onClear={() => {
                set("personName", "");
                setCarriedSeed("");
              }}
            />
          </>
        ) : null}
        <p className={q}>How old {other ? "are they" : "are you"}?</p>
        <Chips<Age>
          label="Age"
          value={inp.age}
          onPick={(v) => set("age", v)}
          options={[
            { id: "under3", label: "Under 3" },
            { id: "child", label: "3 to 15" },
            { id: "adult", label: "16 or over" },
          ]}
        />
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
            { id: "new", label: "Thinking of applying" },
            { id: "renew", label: "The badge runs out soon" },
            { id: "waiting", label: "Applied, and waiting for a decision" },
            { id: "refused", label: "Refused" },
          ]}
        />
        {inp.stage === "waiting" ? (
          <>
            <label htmlFor="badge-applied" className={`block ${q}`}>
              When did you apply?
            </label>
            <input id="badge-applied" type="date" value={inp.appliedOn} max={today} onChange={(e) => set("appliedOn", e.target.value)} className={`${inputClass} sm:max-w-[14rem]`} />
          </>
        ) : null}
        {inp.stage === "renew" ? (
          <>
            <label htmlFor="badge-expires" className={`block ${q}`}>
              The expiry date on the badge
            </label>
            <input id="badge-expires" type="date" value={inp.expiresOn} onChange={(e) => set("expiresOn", e.target.value)} className={`${inputClass} sm:max-w-[14rem]`} />
          </>
        ) : null}
        {inp.stage === "refused" ? (
          <>
            <label htmlFor="badge-refused" className={`block ${q}`}>
              The date on the refusal letter
            </label>
            <input id="badge-refused" type="date" value={inp.refusedOn} max={today} onChange={(e) => set("refusedOn", e.target.value)} className={`${inputClass} sm:max-w-[14rem]`} />
            <p className={q}>What reason did it give?</p>
            <Chips<RefusalReason>
              label="Reason"
              value={inp.reason}
              onPick={(v) => set("reason", v)}
              cols={1}
              options={[
                { id: "walks", label: "Can walk far enough, or no \"very considerable difficulty\"" },
                { id: "evidence", label: "Not enough evidence" },
                { id: "desk", label: "Doesn't meet the criteria (a desk assessment)" },
                { id: "noreason", label: "No real reason given" },
              ]}
            />
            <div className="mt-3">
              <Toggle on={inp.sawSomeone} label={`Someone assessed ${other ? "them" : "me"} in person`} onChange={(v) => set("sawSomeone", v)} />
            </div>
          </>
        ) : null}
      </div>

      {/* ---- Automatic routes ---- */}
      {inp.who && inp.age && inp.nation && !under3 ? (
        <div className={card}>
          <p className={eyebrow}>Do {other ? "they" : "you"} get any of these?</p>
          <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
            Any one of these can mean a badge without a walking test. The points are on the award letter. Tick all that apply, or none.
          </p>
          {inp.age === "adult" ? (
            <p className={hint}>Attendance Allowance, at either rate, doesn&rsquo;t count towards a badge: it has no mobility part. Use the journey below instead.</p>
          ) : null}
          <div className="mt-3 grid grid-cols-1 gap-2">
            {benefits.map((b) => (
              <div key={b.id}>
                <Toggle on={inp.benefits.includes(b.id)} label={b.label} onChange={() => toggleBenefit(b.id)} />
                {b.hint && inp.benefits.includes(b.id) ? <p className={hint}>{b.hint}</p> : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* ---- The journey ---- */}
      {inp.who && inp.age && inp.nation && !automatic ? (
        <div className={card}>
          <p className={eyebrow}>{under3 ? "What has to come with them?" : "The journey, from the car to the door"}</p>
          <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
            {under3
              ? "Under 3, the test isn't walking. It's equipment that must always go with them, or needing to stay near the car."
              : `Think of an ordinary trip: parked, then to a shop or surgery door. Tick what happens on a typical day, not ${other ? "their" : "your"} best one.`}
          </p>
          {!under3 ? (
            <>
              <p className={q}>How far can {they} walk before having to stop?</p>
              <Chips<Exclude<Distance, "">>
                label="Distance"
                value={inp.distance as Exclude<Distance, "">}
                onPick={(v) => set("distance", inp.distance === v ? "" : v)}
                cols={1}
                options={DISTANCES.map((d) => ({ id: d.id, label: d.label }))}
              />
              <p className={hint}>Not sure? Walk it with a phone counting steps. Memory tends to say further than the day does.</p>
              <p className={q}>What happens on the way?</p>
            </>
          ) : null}
          <div className="mt-2 grid grid-cols-1 gap-2">
            {diffs.map((d) => (
              <Toggle key={d.id} on={inp.difficulties.includes(d.id)} label={d.label} onChange={() => toggleDiff(d.id)} />
            ))}
          </div>
          <label htmlFor="badge-incident" className={`block ${q}`}>
            {under3 ? "What the equipment is, and what happens if it's not there" : "One recent journey, with the date"}
          </label>
          <textarea
            id="badge-incident"
            rows={3}
            value={inp.incident}
            onChange={(e) => set("incident", e.target.value)}
            placeholder={
              under3
                ? "e.g. oxygen cylinder, suction machine and feed pump, about 9 kg together; she can't be more than a minute from the oxygen"
                : "e.g. on 18 December, 40 metres from the car to the surgery door: stopped twice for breath, sat down inside for five minutes before I could speak"
            }
            className={inputClass}
          />
          <div className="mt-4">
            <Toggle on={inp.lasting} label="It's permanent, or likely to last at least 12 months" onChange={(v) => set("lasting", v)} />
          </div>
          <p className={q}>What evidence do you have?</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {EVIDENCE.map((e) => (
              <Toggle key={e.id} on={inp.evidence.includes(e.id)} label={e.label} onChange={() => toggleEvidence(e.id)} />
            ))}
          </div>
        </div>
      ) : null}

      {/* ---- Letter details ---- */}
      {inp.stage === "waiting" || inp.stage === "refused" || (read && !automatic && read.route !== "none") ? (
        <div className={card}>
          <p className={eyebrow}>For the letter (optional)</p>
          {other ? <TextField id="badge-relation" label={`Who is ${name} to you?`} value={inp.relation} onChange={(v) => set("relation", v)} placeholder="e.g. my son" /> : null}
          <TextField id="badge-yourname" label="Your name" value={inp.yourName} onChange={(v) => set("yourName", v)} placeholder="e.g. Margaret Hale" />
          <TextField id="badge-address" label={other ? "Their address" : "Your address"} value={inp.address} onChange={(v) => set("address", v)} placeholder="e.g. 12 Orchard Close" />
          <TextField
            id="badge-council"
            label={inp.nation === "ni" ? "Who decides" : "The council"}
            value={inp.council}
            onChange={(v) => set("council", v)}
            placeholder={inp.nation === "ni" ? "the Blue Badge Unit" : "e.g. Kent County Council"}
          />
          {inp.nation === "england" ? <p className={hint}>Blue Badges are issued by the county or unitary council, not the district.</p> : null}
        </div>
      ) : null}

      <AnnounceAnswer message={read ? badgeHeadline(inp, read) : null} />
      {read ? (
        <ReadBlock inp={inp} read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say who it&rsquo;s for, their age, where, and where it&rsquo;s got to. The read says which route fits, what to send, and writes the journey, the
            chaser or the reconsideration in the criteria&rsquo;s words.
          </p>
        </div>
      )}
      <ClearCallButton
        storeKey={STORE_KEY}
        onReset={() => {
          setInp(BLANK_BADGE);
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
        {copied ? "Copied" : "Copy the text"}
      </button>
    </div>
  );
}

function ListBox({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>{title}</p>
      <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
        {items.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
    </div>
  );
}

function ReadBlock({ inp, read, today }: { inp: BadgeInputs; read: BadgeRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = badgeRule();
  const msgs = messagesFor(inp, read);
  const cal = calendarItems(read, inp, today);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{badgeHeadline(inp, read)}</p>
      <p className="mt-4 text-sm text-[var(--foreground)] leading-relaxed">{badgeBody(inp, read)}</p>

      <ListBox title="Still missing from the description" items={read.gaps} />
      <ListBox title={read.stage === "refused" ? "Before you write back" : "Before you apply"} items={beforeYouWrite(inp, read)} />
      {read.stage !== "waiting" ? <ListBox title={read.stage === "refused" ? "What to send with it" : "What to send"} items={proofList(inp, read)} /> : null}

      {msgs.map((m) => (
        <MessageBox
          key={m.id}
          id={`badge-${m.id}-msg`}
          title={m.title}
          note={m.note}
          text={m.text}
          copied={copied === m.id}
          onCopy={async () => setCopied((await copyText(m.text)) ? m.id : "no")}
        />
      ))}

      {read.chaseOn && read.stage === "waiting" ? (
        <p className="mt-4 text-sm text-[var(--foreground)]">
          Chase from: <span className="font-medium">{actDate(read.chaseOn)}</span>
        </p>
      ) : null}
      {read.reconsiderBy ? (
        <p className="mt-4 text-sm text-[var(--foreground)]">
          To be safe, send it by: <span className="font-medium">{actDate(read.reconsiderBy)}</span>
        </p>
      ) : null}
      {cal.length ? (
        <button type="button" onClick={() => downloadIcs(cal)} className={`mt-3 ${action}`}>
          {cal.length > 1 ? `Add the ${cal.length} dates to your calendar (.ics)` : "Add the date to your calendar (.ics)"}
        </button>
      ) : null}

      <ListBox title="Once it arrives" items={usingIt(inp)} />

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        Not legal advice. The read says which route looks open on what you&rsquo;ve described, not what the council will decide. Criteria and fees as far as
        I could check them for 2026/27; councils apply the guidance in their own way, so check yours.
      </p>

      <div className="mt-5 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>Your line, to keep</p>
        <p className="mt-2 text-base leading-relaxed text-[var(--foreground)]">{rule}</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <button type="button" onClick={async () => setCopied((await copyText(rule)) ? "line" : "no")} className={action}>
            {copied === "line" ? "Copied your line" : "Copy your line"}
          </button>
          <button type="button" onClick={async () => setCopied((await copyText(badgeSummary(inp, read))) ? "all" : "no")} className={action}>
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

function Handoffs({ inp }: { inp: BadgeInputs }) {
  const list: Handoff[] = [];
  const pipish = inp.benefits.some((b) => b === "piplow" || b === "pipunknown" || b === "pipplan12");
  if (pipish) list.push({ href: "/challenge", label: "Challenge the PIP decision", note: "If the points for moving around look too low, the award itself may be wrong. One month for a mandatory reconsideration." });
  if (inp.age === "adult" && !inp.benefits.some((b) => b.startsWith("pip") || b === "dlahigh"))
    list.push({ href: "/pip", label: "PIP", note: "Walking this hard may score 8 points or more for moving around, which pays the mobility part and opens the badge on its own." });
  if (inp.age === "child" || inp.age === "under3")
    list.push({ href: "/dla", label: "DLA for a child", note: "The higher mobility rate, from age 3, opens a badge without an assessment." });
  list.push({ href: "/parking", label: "A parking ticket anyway", note: "The badge wasn't seen, the clock was missing, or the bay was private: how to challenge it." });
  list.push({ href: withSubject("/records", "the Blue Badge file"), label: "Get the council's file", note: "The assessment notes behind a refusal, under a subject access request." });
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
        <Link href="/writing/from-the-car-to-the-door" className={link}>
          From the car to the door
        </Link>
        .
      </p>
    </div>
  );
}

function BadgeExample({ today }: { today: string }) {
  const ex = badgeExample();
  const read = readBadge(ex, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Margaret is 71 and has COPD. She never claimed PIP, and a new claim can&rsquo;t start after State Pension age; Attendance Allowance doesn&rsquo;t count for a badge. On the form she wrote &ldquo;can walk about 200
        yards&rdquo;, because she once could, and the council refused on the papers: &ldquo;no very considerable difficulty walking.&rdquo; Last week she
        paced the 40 metres from a parking space to the supermarket door: two stops for breath, a trolley to lean on, ten minutes in the car before she
        could drive home.
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{badgeHeadline(ex, read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          Under 50 metres before stopping, breathless, slow, and a long recovery: that reads as very considerable difficulty walking. The letter asks for an
          assessment in person (a desk check can&rsquo;t decide a case that isn&rsquo;t clear-cut), says the test is more than distance, and puts last
          week&rsquo;s trip, with its date and its stops, in place of &ldquo;200 yards&rdquo;.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}situation.
      </p>
    </div>
  );
}
