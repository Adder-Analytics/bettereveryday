"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  BLANK_RECORDS,
  GAPS,
  ITEMS,
  WHO_LABELS,
  datesOf,
  isISODate,
  keepList,
  letterDate,
  messagesOf,
  parseRecordsInputs,
  readRecords,
  recordsBody,
  recordsExample,
  recordsHeadline,
  recordsRule,
  recordsSummary,
  remindersOf,
  stepsOf,
  todayISO,
  type DateLine,
  type Gap,
  type RecordsInputs,
  type RecordsRead,
  type Refusal,
  type Stage,
  type Who,
  type YesNo,
} from "../data/records";

/**
 * Your records: get what they hold on you, and what if they don't reply?
 * (/records)
 *
 * A subject access request, from the first letter to the ICO. Says what to
 * ask for by who holds it, dates the month (with ID, clarification pauses and
 * extensions), warns when another deadline comes first, and writes the
 * letters.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/records.ts` so it can be checked without a browser.
 */

const STORE_KEY = "records:v1";

const inputClass =
  "w-full px-3 py-2 text-base rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors";
const chipBase = "text-sm px-3 py-1.5 rounded-lg border transition-colors cursor-pointer text-left";
const chipOn = "border-[var(--accent)] text-[var(--accent)] font-medium";
const chipOff = "border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]";
const eyebrow = "text-xs font-semibold uppercase tracking-widest text-[var(--muted)]";
const card = "mt-5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6";
const link = "text-[var(--accent)] hover:opacity-70 transition-opacity";
const action = "text-sm font-medium text-[var(--accent)] hover:opacity-70 transition-opacity";

function loadInputs(): RecordsInputs {
  if (typeof window === "undefined") return BLANK_RECORDS;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseRecordsInputs(JSON.parse(raw)) : BLANK_RECORDS;
  } catch {
    return BLANK_RECORDS;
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
        `UID:records-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/records`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P2D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Your records")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "records-request-dates.ics";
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
  const grid = cols === 3 ? "grid-cols-3" : cols === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1";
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

function TextField({ id, label, value, onChange, placeholder }: { id: string; label: React.ReactNode; value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-[var(--foreground)] mb-2">
        {label}
      </label>
      <input id={id} type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={inputClass} />
    </div>
  );
}

const optional = <span className="text-[var(--muted)]">(optional)</span>;

function Ask({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 text-sm text-[var(--foreground)] mb-2">{children}</p>;
}

const STAGE_OPTIONS: { id: Exclude<Stage, "">; label: string }[] = [
  { id: "notsent", label: "I haven't asked yet" },
  { id: "waiting", label: "I've asked and I'm waiting" },
  { id: "id", label: "They've asked me for ID" },
  { id: "clarify", label: "They've asked me to say what I want" },
  { id: "extended", label: "They've said they need longer" },
  { id: "partial", label: "They sent something, but not everything" },
  { id: "refused", label: "They've refused, or asked for a fee" },
];

export default function RecordsClient() {
  const [inp, setInp] = useState<RecordsInputs>(BLANK_RECORDS);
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

  const set = <K extends keyof RecordsInputs>(k: K, v: RecordsInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const pickWho = (w: Who) => setInp((prev) => ({ ...prev, who: w, items: prev.who === w ? prev.items : [] }));
  const toggleItem = (id: string) =>
    setInp((prev) => ({ ...prev, items: prev.items.includes(id) ? prev.items.filter((x) => x !== id) : [...prev.items, id] }));
  const toggleGap = (g: Gap) => setInp((prev) => ({ ...prev, gaps: prev.gaps.includes(g) ? prev.gaps.filter((x) => x !== g) : [...prev.gaps, g] }));

  const read = useMemo(() => readRecords(inp, today), [inp, today]);
  const items = inp.who ? ITEMS[inp.who] : [];
  const footage = inp.items.includes("cctv") || inp.items.includes("bodycam");
  const sent = inp.stage && inp.stage !== "notsent";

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
        {showExample ? <RecordsExample today={today} /> : null}
      </div>

      {/* ---- Who and where ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>Who holds it</p>
        <Ask>Who do you want your records from?</Ask>
        <Chips<Who> label="Who holds it" value={inp.who} onPick={pickWho} options={WHO_LABELS.map((w) => ({ id: w.id, label: w.label }))} />
        <Ask>Where are you with it?</Ask>
        <Chips<Stage> label="Where you are" value={inp.stage} onPick={(v) => set("stage", v)} options={STAGE_OPTIONS} />
      </div>

      {/* ---- What to ask for ---- */}
      {inp.who && inp.stage ? (
        <div className={card}>
          <p className={eyebrow}>What you want {inp.stage === "notsent" ? null : optional}</p>
          <Ask>Ask for everything they hold about you?</Ask>
          <Chips<YesNo>
            label="Everything"
            value={inp.everything}
            onPick={(v) => set("everything", v)}
            options={[
              { id: "yes", label: "Yes, and name what matters most" },
              { id: "no", label: "No, only the things I pick" },
            ]}
          />
          <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">
            Everything is safest: naming items as well stops a narrow search from missing them.
          </p>
          <Ask>What matters most?</Ask>
          <div role="group" aria-label="What to ask for" className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {items.map((it) => (
              <button
                key={it.id}
                type="button"
                aria-pressed={inp.items.includes(it.id)}
                onClick={() => toggleItem(it.id)}
                className={`${chipBase} ${inp.items.includes(it.id) ? chipOn : chipOff}`}
              >
                {it.label}
              </button>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DateField id="rec-from" label={<>From {optional}</>} value={inp.fromOn} onChange={(v) => set("fromOn", v)} hint="A period helps them search; leave blank for everything." />
            <DateField id="rec-to" label={<>To {optional}</>} value={inp.toOn} onChange={(v) => set("toOn", v)} />
          </div>
          {footage ? (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <DateField id="rec-cctv" label="The day of the footage" value={inp.cctvOn} onChange={(v) => set("cctvOn", v)} hint="Many systems overwrite after about a month." />
              <TextField id="rec-cctv-where" label="Where, and roughly what time" value={inp.cctvWhere} onChange={(v) => set("cctvWhere", v)} placeholder="Front entrance, about 3pm" />
            </div>
          ) : null}
        </div>
      ) : null}

      {/* ---- Dates ---- */}
      {inp.who && sent ? (
        <div className={card}>
          <p className={eyebrow}>The dates</p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DateField
              id="rec-received"
              label="The day they got your request"
              value={inp.receivedOn}
              onChange={(v) => set("receivedOn", v)}
              hint="By email, the day you sent it. By post, the delivery date on the tracking (or about two working days after posting)."
            />
            {inp.stage === "id" || inp.stage === "clarify" ? (
              <>
                <DateField id="rec-asked" label={inp.stage === "id" ? "When they asked for ID" : "When they asked you to clarify"} value={inp.askedOn} onChange={(v) => set("askedOn", v)} />
                <DateField
                  id="rec-replied"
                  label={<>When they got your {inp.stage === "id" ? "ID" : "reply"} {optional}</>}
                  value={inp.repliedOn}
                  onChange={(v) => set("repliedOn", v)}
                  hint="Leave blank if you haven't sent it yet."
                />
              </>
            ) : null}
            {inp.stage === "extended" ? (
              <DateField id="rec-ext" label="When they told you they needed longer" value={inp.extendedOn} onChange={(v) => set("extendedOn", v)} />
            ) : null}
            {inp.stage === "partial" || inp.stage === "refused" ? (
              <DateField id="rec-resp" label="The date of their response" value={inp.respondedOn} onChange={(v) => set("respondedOn", v)} />
            ) : null}
            {inp.stage !== "id" && inp.stage !== "clarify" ? (
              <DateField
                id="rec-complained"
                label={<>When you complained to them {optional}</>}
                value={inp.complainedOn}
                onChange={(v) => set("complainedOn", v)}
                hint="If you already have. It resets the ICO's three months."
              />
            ) : null}
          </div>
          {inp.stage === "partial" ? (
            <>
              <Ask>What&rsquo;s wrong with what they sent?</Ask>
              <div role="group" aria-label="What's wrong" className="grid grid-cols-1 gap-2">
                {GAPS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    aria-pressed={inp.gaps.includes(g.id)}
                    onClick={() => toggleGap(g.id)}
                    className={`${chipBase} ${inp.gaps.includes(g.id) ? chipOn : chipOff}`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </>
          ) : null}
          {inp.stage === "refused" ? (
            <>
              <Ask>What did they say?</Ask>
              <Chips<Refusal>
                label="What they said"
                value={inp.refusal}
                onPick={(v) => set("refusal", v)}
                cols={1}
                options={[
                  { id: "fee", label: "They want a fee" },
                  { id: "unfounded", label: "The request is “manifestly unfounded” or “excessive”" },
                  { id: "exempt", label: "It's exempt, or withheld for someone else's privacy" },
                  { id: "reason", label: "They want to know why, or say it's because of a dispute or claim" },
                  { id: "form", label: "I have to use their form" },
                ]}
              />
            </>
          ) : null}
        </div>
      ) : null}

      {/* ---- Other deadline and names ---- */}
      {inp.who && inp.stage ? (
        <div className={card}>
          <p className={eyebrow}>Anything else on a clock? {optional}</p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
            An appeal, a mandatory reconsideration, a tribunal or Acas deadline, an ombudsman time limit. The request
            doesn&rsquo;t pause any of them.
          </p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField id="rec-other-what" label="What it is" value={inp.otherWhat} onChange={(v) => set("otherWhat", v)} placeholder="Ask for a mandatory reconsideration" />
            <DateField id="rec-other-on" label="The last day" value={inp.otherOn} onChange={(v) => set("otherOn", v)} />
          </div>
          <p className={`${eyebrow} mt-6`}>For the letters {optional}</p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField id="rec-name" label="Your name" value={inp.yourName} onChange={(v) => set("yourName", v)} placeholder="Jordan Reid" />
            <TextField id="rec-org" label="Their name" value={inp.orgName} onChange={(v) => set("orgName", v)} placeholder="Harlow Logistics Ltd" />
            <TextField id="rec-ref" label="Your reference" value={inp.reference} onChange={(v) => set("reference", v)} placeholder="Claim, account, NI or employee number" />
          </div>
        </div>
      ) : null}

      <AnnounceAnswer message={read ? recordsHeadline(inp, read) : null} />
      {read ? (
        <ReadBlock inp={inp} read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say who holds your records and where you are with it. The read appears: the deadline, what to do next, and
            the letter.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_RECORDS)} />
    </div>
  );
}

function OtherFirst({ inp, read }: { inp: RecordsInputs; read: RecordsRead }) {
  if (!read.otherFirst || !isISODate(inp.otherOn)) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--accent)] p-4">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Your other deadline comes first</p>
      <p className="mt-2 text-sm text-[var(--foreground)] leading-relaxed">
        <strong>{inp.otherWhat.trim() || "Your other deadline"}</strong>: {letterDate(inp.otherOn)}.{" "}
        {read.dueOn ? <>The records aren&rsquo;t due until {letterDate(read.dueOn)}.</> : null}{" "}A subject access request
        doesn&rsquo;t stop any other clock. Meet that deadline with what you have, say you&rsquo;ve asked for the records,
        and add to it when they arrive.
      </p>
    </div>
  );
}

function ReadBlock({ inp, read, today }: { inp: RecordsInputs; read: RecordsRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = recordsRule(inp, read);
  const msgs = messagesOf(inp, read);
  const reminders = remindersOf(inp, read, today);
  const dates = datesOf(inp, read, today);
  const steps = stepsOf(inp, read, today);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{recordsHeadline(inp, read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{recordsBody(inp, read)}</p>

      <OtherFirst inp={inp} read={read} />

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
                  <span className="block text-xs text-[var(--muted)]">{r.body}</span>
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
          <p className={eyebrow} id={`rec-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre aria-labelledby={`rec-msg-${m.id}`} className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]">
            {m.text}
          </pre>
          <button type="button" onClick={async () => setCopied((await copyText(m.text)) ? m.id : "no")} className={`mt-3 ${action}`}>
            {copied === m.id ? "Copied" : "Copy it"}
          </button>
        </div>
      ))}

      <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
        <p className={eyebrow}>What they can hold back</p>
        <p className="mt-2 text-sm text-[var(--foreground)] leading-relaxed">
          Other people&rsquo;s details (usually blacked out, not the whole page), legal advice, their plans for
          negotiating with you, confidential references, and for health, social care and school records, anything
          likely to cause serious harm. Each one covers the parts it applies to, not the whole file, and they should
          tell you what they&rsquo;ve withheld. You get your <em>data</em>, not every document: an email about you
          counts; the policy manual doesn&rsquo;t.
        </p>
      </div>

      <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
        <p className={eyebrow}>What to keep together</p>
        <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
          {keepList(inp).map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        Not legal advice. Not the same as a Freedom of Information request, which is about a public body&rsquo;s
        information in general, not yours. For someone who has died, health records come under the Access to Health
        Records Act 1990 instead. A parent can usually ask on behalf of a young child; older children can ask for
        their own. Help: the ICO&rsquo;s helpline, Citizens Advice.
      </p>

      <div className="mt-5 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>Your line, to keep</p>
        <p className="mt-2 text-base leading-relaxed text-[var(--foreground)]">{rule}</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <button type="button" onClick={async () => setCopied((await copyText(rule)) ? "line" : "no")} className={action}>
            {copied === "line" ? "Copied your line" : "Copy your line"}
          </button>
          <button type="button" onClick={async () => setCopied((await copyText(recordsSummary(inp, read, today))) ? "all" : "no")} className={action}>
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

const HANDOFF: Partial<Record<Who, Handoff[]>> = {
  employer: [
    { href: "/dismissed", label: "Dismissed?", note: "Whether it was fair, and the Acas date." },
    { href: "/leaving", label: "Leaving a job?", note: "The final pay, notice and holiday you're owed." },
  ],
  insurer: [{ href: "/insurance", label: "Claim turned down or cut?", note: "Whether the reason holds up, and what to write." }],
  bank: [
    { href: "/carfinance", label: "Car on finance?", note: "Hand it back, sell it, or keep paying, and commission." },
    { href: "/collector", label: "A collector chasing a debt?", note: "Is it yours, is it too old, and what to send." },
  ],
  collector: [{ href: "/collector", label: "A collector chasing a debt?", note: "Is it yours, is it too old, and what to send." }],
  dwp: [
    { href: "/challenge", label: "The DWP said no?", note: "The one-month deadline for a mandatory reconsideration." },
    { href: "/pip", label: "Claiming PIP?", note: "The descriptors, and what to write on the form." },
    { href: "/wca", label: "The Universal Credit health form?", note: "Which test, and what to write." },
  ],
  hmrc: [{ href: "/taxcode", label: "Tax code look wrong?", note: "Read it, and what to tell HMRC." }],
  council: [
    { href: "/homeless", label: "Homeless or about to be?", note: "What the council has to do." },
    { href: "/counciltax", label: "Council tax letter?", note: "What happens next, and what to offer." },
  ],
  nhs: [{ href: "/waiting", label: "On an NHS waiting list?", note: "Can you be seen sooner, and what to write." }],
  school: [
    { href: "/exclusion", label: "An exclusion?", note: "Which meeting, which clock, and what to write." },
    { href: "/ehcp", label: "Support at school?", note: "EHC plans, and when the council says no." },
  ],
  landlord: [
    { href: "/repairs", label: "Something needs fixing?", note: "The landlord's duty, the dates and the letters." },
    { href: "/deposit", label: "Deposit kept back?", note: "What they have to prove, and the dispute." },
  ],
  company: [{ href: "/refund", label: "Something went wrong with a purchase?", note: "Your rights, and the letter." }],
};

function Handoffs({ inp }: { inp: RecordsInputs }) {
  const list: Handoff[] = [...(inp.who ? (HANDOFF[inp.who] ?? []) : [])];
  return (
    <div className="mt-5 pt-5 border-t border-[var(--border)]">
      {list.length ? (
        <>
          <p className={eyebrow}>The dispute itself</p>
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
        </>
      ) : null}
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        More on why this works:{" "}
        <Link href="/writing/the-file-theyve-already-read" className={link}>
          The file they&rsquo;ve already read
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function RecordsExample({ today }: { today: string }) {
  const ex = recordsExample(today);
  const read = readRecords(ex, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Jordan was dismissed on {ex.toOn ? letterDate(ex.toOn) : "a date ten weeks ago"}{" "}after a disciplinary hearing.
        The dismissal letter relied on &ldquo;witness statements&rdquo; and an investigation report Jordan was never
        shown. Jordan wants them before deciding whether to bring a claim, and planned to wait for them.
      </p>
      <OtherFirst inp={ex} read={read} />
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{recordsHeadline(ex, read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          The request goes today, asking for everything and naming the emails, the meeting notes and the investigation
          report. But the records aren&rsquo;t due until {read.dueOn ? letterDate(read.dueOn) : "next month"}, and the
          deadline to contact Acas is {ex.otherOn ? letterDate(ex.otherOn) : "sooner"}. So Jordan contacts Acas this
          week with what Jordan already knows, and adds the file to the claim when it arrives. Waiting for the file
          would have lost the claim.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}request.
      </p>
    </div>
  );
}
