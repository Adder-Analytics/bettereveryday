"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  BLANK_FRAUD,
  datesOf,
  fraudBody,
  fraudExample,
  fraudHeadline,
  fraudRule,
  fraudSummary,
  isISODate,
  keepList,
  letterDate,
  messagesOf,
  parseFraudInputs,
  readFraud,
  remindersOf,
  stepsOf,
  todayISO,
  type CodeWho,
  type DateLine,
  type FraudInputs,
  type FraudRead,
  type How,
  type Pay,
  type Scam,
  type Stage,
  type Warned,
  type YesNo,
} from "../data/fraud";

/**
 * Scammed or money taken: will your bank pay it back, and what do you write?
 * (/fraud)
 *
 * Picks up where /scam ends. Sorts the loss into its rulebook (unauthorised,
 * the 2024 reimbursement rules, the old code, a card, or none), dates what the
 * bank owes, and writes the letters for each stage.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/fraud.ts` so it can be checked without a browser.
 */

const STORE_KEY = "fraud:v1";

const inputClass =
  "w-full px-3 py-2 text-base rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors";
const chipBase = "text-sm px-3 py-1.5 rounded-lg border transition-colors cursor-pointer text-left";
const chipOn = "border-[var(--accent)] text-[var(--accent)] font-medium";
const chipOff = "border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]";
const eyebrow = "text-xs font-semibold uppercase tracking-widest text-[var(--muted)]";
const card = "mt-5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6";
const link = "text-[var(--accent)] hover:opacity-70 transition-opacity";
const action = "text-sm font-medium text-[var(--accent)] hover:opacity-70 transition-opacity";

function loadInputs(): FraudInputs {
  if (typeof window === "undefined") return BLANK_FRAUD;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseFraudInputs(JSON.parse(raw)) : BLANK_FRAUD;
  } catch {
    return BLANK_FRAUD;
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
        `UID:fraud-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/fraud`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Scam refund")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "scam-refund-dates.ics";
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

const HOW_OPTIONS: { id: Exclude<How, "">; label: string }[] = [
  { id: "tricked", label: "I sent the money myself, because someone tricked me" },
  { id: "taken", label: "Money went without me doing anything" },
  { id: "code", label: "I gave someone a code, or approved something in my banking app" },
];

const PAY_OPTIONS: { id: Exclude<Pay, "">; label: string }[] = [
  { id: "uk", label: "A bank transfer to someone else's UK account" },
  { id: "own", label: "First to an account in my own name (a crypto exchange, or one they told me to open)" },
  { id: "card", label: "A debit or credit card payment" },
  { id: "abroad", label: "A transfer to an account abroad" },
  { id: "cash", label: "Cash, gift cards or crypto" },
  { id: "app", label: "PayPal, or another app's own balance" },
];

const SCAM_OPTIONS: { id: Exclude<Scam, "">; label: string }[] = [
  { id: "purchase", label: "Something I bought never came" },
  { id: "impersonation", label: "They said they were my bank, the police or HMRC" },
  { id: "family", label: "A \"new number\" from family or a friend" },
  { id: "invoice", label: "An invoice or new bank details for a real firm" },
  { id: "investment", label: "An investment" },
  { id: "romance", label: "Someone I met online" },
  { id: "job", label: "A job I had to pay to start" },
  { id: "other", label: "Something else" },
];

const STAGE_OPTIONS: { id: Exclude<Stage, "">; label: string }[] = [
  { id: "notyet", label: "I haven't told the bank yet" },
  { id: "waiting", label: "I've told them and I'm waiting" },
  { id: "info", label: "They've asked me for more information" },
  { id: "refused", label: "They've said no" },
  { id: "civil", label: "They say it's a \"civil dispute\"" },
  { id: "partial", label: "They've paid back only part of it" },
  { id: "final", label: "I've had their final response, or eight weeks have passed" },
];

export default function FraudClient() {
  const [inp, setInp] = useState<FraudInputs>(BLANK_FRAUD);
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

  const set = <K extends keyof FraudInputs>(k: K, v: FraudInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));

  const read = useMemo(() => readFraud(inp, today), [inp, today]);
  const authorised = inp.how === "tricked" || (inp.how === "code" && inp.codeWho === "me");
  const known = inp.how && (inp.how !== "code" || inp.codeWho) && (!authorised || inp.pay);
  const told = inp.stage && inp.stage !== "notyet";
  const answered = inp.stage === "info" || inp.stage === "refused" || inp.stage === "civil" || inp.stage === "partial" || inp.stage === "final";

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
        {showExample ? <FraudExample today={today} /> : null}
      </div>

      {/* ---- Who pressed the button ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>What happened</p>
        <Ask>Who made the payment?</Ask>
        <Chips<How> label="Who made the payment" value={inp.how} onPick={(v) => set("how", v)} options={HOW_OPTIONS} cols={1} />
        {inp.how === "code" ? (
          <>
            <Ask>And then?</Ask>
            <Chips<CodeWho>
              label="Who made it in the end"
              value={inp.codeWho}
              onPick={(v) => set("codeWho", v)}
              cols={1}
              options={[
                { id: "they", label: "They used it to make the payment themselves" },
                { id: "me", label: "I approved a payment in my app, thinking it was something else" },
              ]}
            />
            <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">
              If you can&rsquo;t tell, pick the first: if they pressed the button, it&rsquo;s unauthorised, and the bank
              has the harder job.
            </p>
          </>
        ) : null}
        {authorised ? (
          <>
            <Ask>How did the money go?</Ask>
            <Chips<Pay> label="How it was paid" value={inp.pay} onPick={(v) => set("pay", v)} options={PAY_OPTIONS} cols={1} />
          </>
        ) : null}
        {known ? (
          <>
            <Ask>What kind of scam? {optional}</Ask>
            <Chips<Scam> label="What kind of scam" value={inp.scam} onPick={(v) => set("scam", v)} options={SCAM_OPTIONS} />
            <Ask>Where are you with the bank?</Ask>
            <Chips<Stage> label="Where you are" value={inp.stage} onPick={(v) => set("stage", v)} options={STAGE_OPTIONS} cols={1} />
          </>
        ) : null}
      </div>

      {/* ---- The money and the dates ---- */}
      {known && inp.stage ? (
        <div className={card}>
          <p className={eyebrow}>The money and the dates</p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField id="fr-amount" label="How much in total" value={inp.amount} onChange={(v) => set("amount", v)} placeholder="420" inputMode="decimal" />
            <TextField id="fr-payee" label={<>Paid to {optional}</>} value={inp.payee} onChange={(v) => set("payee", v)} placeholder="The name the bank showed" />
            <DateField id="fr-first" label={<>The first payment {optional}</>} value={inp.firstOn} onChange={(v) => set("firstOn", v)} hint="If there was more than one." />
            <DateField id="fr-last" label="The last payment" value={inp.lastOn} onChange={(v) => set("lastOn", v)} hint="The 13 months to claim run from here." />
            {told ? (
              <DateField id="fr-reported" label="The day you told the bank" value={inp.reportedOn} onChange={(v) => set("reportedOn", v)} hint="The bank's clock starts here." />
            ) : null}
            {answered ? (
              <DateField
                id="fr-response"
                label={inp.stage === "final" ? "The date of their final response" : "The date of their answer"}
                value={inp.responseOn}
                onChange={(v) => set("responseOn", v)}
                hint={inp.stage === "final" ? "The six months for the ombudsman run from here." : undefined}
              />
            ) : null}
            {told ? (
              <DateField
                id="fr-complained"
                label={<>When you made a formal complaint {optional}</>}
                value={inp.complainedOn}
                onChange={(v) => set("complainedOn", v)}
              />
            ) : null}
          </div>
        </div>
      ) : null}

      {/* ---- What counts ---- */}
      {known && inp.stage ? (
        <div className={card}>
          <p className={eyebrow}>What can tip it {optional}</p>
          {authorised ? (
            <>
              <Ask>Did the bank warn you before the payment?</Ask>
              <Chips<Warned>
                label="Warnings"
                value={inp.warned}
                onPick={(v) => set("warned", v)}
                cols={1}
                options={[
                  { id: "none", label: "No" },
                  { id: "screen", label: "A general warning on screen" },
                  { id: "call", label: "They called, or paused it and asked me questions" },
                  { id: "told", label: "The bank or police told me it was a scam, and I went ahead" },
                ]}
              />
              <Ask>Did they tell you what to say if the bank asked?</Ask>
              <Chips<YesNo>
                label="Coached"
                value={inp.coached}
                onPick={(v) => set("coached", v)}
                options={[
                  { id: "yes", label: "Yes" },
                  { id: "no", label: "No" },
                ]}
              />
            </>
          ) : null}
          <Ask>Was anything making it harder to protect yourself at the time?</Ask>
          <Chips<YesNo>
            label="Vulnerable"
            value={inp.vulnerable}
            onPick={(v) => set("vulnerable", v)}
            options={[
              { id: "yes", label: "Yes" },
              { id: "no", label: "No" },
            ]}
          />
          <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">
            Illness, grief, age, money worries, being on your own, a disability, being under pressure. It changes the
            rules in your favour.
          </p>
          <p className={`${eyebrow} mt-6`}>For the letters {optional}</p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField id="fr-name" label="Your name" value={inp.yourName} onChange={(v) => set("yourName", v)} placeholder="Sam Okafor" />
            <TextField id="fr-bank" label="Your bank" value={inp.bankName} onChange={(v) => set("bankName", v)} placeholder="Northgate Bank" />
            <TextField id="fr-ref" label="Claim or account reference" value={inp.reference} onChange={(v) => set("reference", v)} placeholder="Last four digits, or claim number" />
            <TextField id="fr-police" label="Report Fraud reference" value={inp.policeRef} onChange={(v) => set("policeRef", v)} placeholder="NFRC…" />
          </div>
        </div>
      ) : null}

      <AnnounceAnswer message={read ? fraudHeadline(inp, read) : null} />
      {read ? (
        <ReadBlock inp={inp} read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say who made the payment, how the money went and where you are with the bank. The read appears: which rules
            apply, the dates, and the letter.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_FRAUD)} />
    </div>
  );
}

const ROUTE_LABEL: Record<FraudRead["route"], string> = {
  unauth: "Unauthorised payment",
  scheme: "Scam by UK bank transfer: the 2024 reimbursement rules",
  old: "Scam before October 2024: the voluntary code",
  card: "Card payment: chargeback and section 75",
  own: "Through an account in your own name",
  outside: "Outside the reimbursement rules",
};

function Notes({ read }: { read: FraudRead }) {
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

function ReadBlock({ inp, read, today }: { inp: FraudInputs; read: FraudRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = fraudRule(read);
  const msgs = messagesOf(inp, read);
  const reminders = remindersOf(inp, read, today);
  const dates = datesOf(inp, read, today);
  const steps = stepsOf(inp, read, today);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read · {ROUTE_LABEL[read.route]}</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{fraudHeadline(inp, read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{fraudBody(inp, read)}</p>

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
          <p className={eyebrow} id={`fr-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre aria-labelledby={`fr-msg-${m.id}`} className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]">
            {m.text}
          </pre>
          <button type="button" onClick={async () => setCopied((await copyText(m.text)) ? m.id : "no")} className={`mt-3 ${action}`}>
            {copied === m.id ? "Copied" : "Copy it"}
          </button>
        </div>
      ))}

      <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
        <p className={eyebrow}>What to keep together</p>
        <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
          {keepList(inp).map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        Not legal advice. The reimbursement rules were set by the Payment Systems Regulator, whose work is moving to the
        FCA; the rules stay. Credit unions, building societies and payment firms that send Faster Payments are covered
        too. If you were asked to receive and pass on money, stop and tell your bank: that&rsquo;s money laundering, and
        victims are often recruited this way. Free help: Victim Support (08 08 16 89 111), Citizens Advice.
      </p>

      <div className="mt-5 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>Your line, to keep</p>
        <p className="mt-2 text-base leading-relaxed text-[var(--foreground)]">{rule}</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <button type="button" onClick={async () => setCopied((await copyText(rule)) ? "line" : "no")} className={action}>
            {copied === "line" ? "Copied your line" : "Copy your line"}
          </button>
          <button type="button" onClick={async () => setCopied((await copyText(fraudSummary(inp, read, today))) ? "all" : "no")} className={action}>
            {copied === "all" ? "Copied the whole plan" : "Copy the whole plan as text"}
          </button>
        </div>
        {copied === "no" ? <p className="mt-2 text-xs text-[var(--muted)]">Couldn&rsquo;t copy. Select the words above instead.</p> : null}
      </div>
      <Handoffs read={read} />
    </div>
  );
}

function Handoffs({ read }: { read: FraudRead }) {
  const list = [
    { href: "/records", label: "Want the call recordings?", note: "A subject access request gets the bank's notes and recordings of your calls, free, within a month." },
    ...(read.route === "card" ? [{ href: "/refund", label: "Card payment for something that never came?", note: "Chargeback, section 75, and the letter." }] : []),
    { href: "/scam", label: "Another message just arrived?", note: "The check a scammer can't fake, before you reply." },
    { href: "/budget", label: "Left short this month?", note: "Which bills to pay first when you can't pay everyone." },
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
        <Link href="/writing/who-pressed-the-button" className={link}>
          Who pressed the button
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function FraudExample({ today }: { today: string }) {
  const ex = fraudExample(today);
  const read = readFraud(ex, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        On {letterDate(ex.lastOn)}, Sam paid £420 by bank transfer for a games console listed on a marketplace, a
        Christmas present. The seller, &ldquo;Dan&rdquo;, gave account details in another name, then blocked Sam. Sam
        told the bank the next day. A week later the bank wrote: &ldquo;this appears to be a civil dispute between you
        and the seller.&rdquo;
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{fraudHeadline(ex, read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          A civil dispute is a real seller who sent something poor or late. A seller who takes the money, never meant to
          send anything and blocks you is a scam, and the rules that began on 7 October 2024 cover it. Sam&rsquo;s
          reply lists what shows it: the name mismatch, the block, the copied photos. It asks the bank for its evidence
          that the seller was genuine, and says it&rsquo;s a formal complaint. The rules gave the bank until{" "}
          {read.dueOn ? letterDate(read.dueOn) : "five working days after the claim"}{" "}to decide, and it answered in
          time, so the fight is over the reason, not the delay. If it still says no, the ombudsman is free.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}loss.
      </p>
    </div>
  );
}
