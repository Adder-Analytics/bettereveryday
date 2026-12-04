"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import { moneyInvalid } from "../data/worth";
import {
  BLANK_MORTGAGE,
  checksOf,
  isISODate,
  letterDate,
  messagesOf,
  money,
  mortgageBody,
  mortgageExample,
  mortgageHeadline,
  mortgageRule,
  mortgageSummary,
  parseMortgageInputs,
  readMortgage,
  remindersOf,
  stepsOf,
  tilesOf,
  todayISO,
  type Benefit,
  type DateLine,
  type Kind,
  type MortgageInputs,
  type MortgageRead,
  type Nation,
  type Option,
  type RepType,
  type Stage,
} from "../data/mortgage";

/**
 * Behind on the mortgage (/mortgage)
 *
 * Reads the stage (worried, behind, a letter warning of court, court papers,
 * an order), what the lender must and mustn't do there, prices each way to
 * make the payment fit (the arrears over the term, capitalising, a longer
 * term, interest-only, Support for Mortgage Interest, a reduced payment),
 * picks the one to ask for, and writes the letter.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/mortgage.ts` so it can be checked without a browser.
 */

const STORE_KEY = "mortgage:v1";

const inputClass =
  "w-full px-3 py-2 text-base rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors";
const chipBase = "text-sm px-3 py-1.5 rounded-lg border transition-colors cursor-pointer text-left";
const chipOn = "border-[var(--accent)] text-[var(--accent)] font-medium";
const chipOff = "border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]";
const eyebrow = "text-xs font-semibold uppercase tracking-widest text-[var(--muted)]";
const card = "mt-5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6";
const link = "text-[var(--accent)] hover:opacity-70 transition-opacity";
const action = "text-sm font-medium text-[var(--accent)] hover:opacity-70 transition-opacity";
const hintCls = "mt-1.5 text-xs text-[var(--muted)] leading-relaxed";

function loadInputs(): MortgageInputs {
  if (typeof window === "undefined") return BLANK_MORTGAGE;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseMortgageInputs(JSON.parse(raw)) : BLANK_MORTGAGE;
  } catch {
    return BLANK_MORTGAGE;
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
        `UID:mortgage-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/mortgage`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Behind on the mortgage")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "mortgage-dates.ics";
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
  const grid = cols === 3 ? "grid-cols-1 sm:grid-cols-3" : cols === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1";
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

function TextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
  kind = "money",
}: {
  id: string;
  label: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  hint?: React.ReactNode;
  kind?: "money" | "number" | "date" | "text";
}) {
  const bad = kind === "money" && moneyInvalid(value);
  return (
    <div className="mt-5">
      <label htmlFor={id} className="block text-sm text-[var(--foreground)] mb-2">
        {label}
      </label>
      <input
        id={id}
        type={kind === "date" ? "date" : "text"}
        inputMode={kind === "money" || kind === "number" ? "decimal" : undefined}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={bad}
        className={inputClass}
      />
      {bad ? (
        <p className={hintCls}>Couldn&rsquo;t read that as an amount. Try something like {placeholder}.</p>
      ) : hint ? (
        <p className={hintCls}>{hint}</p>
      ) : null}
    </div>
  );
}

function Question({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 text-sm text-[var(--foreground)] mb-2">{children}</p>;
}

const optional = <span className="text-[var(--muted)]">(optional)</span>;

export default function MortgageClient() {
  const [inp, setInp] = useState<MortgageInputs>(BLANK_MORTGAGE);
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

  const set = <K extends keyof MortgageInputs>(k: K, v: MortgageInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const read = useMemo(() => readMortgage(inp, today), [inp, today]);
  const behind = inp.stage !== "" && inp.stage !== "worried";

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
        {showExample ? <MortgageExample today={today} /> : null}
      </div>

      {/* ---- Where you are ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>Where you are</p>
        <Question>Where is the home?</Question>
        <Chips<Nation>
          label="Where"
          value={inp.nation}
          onPick={(v) => set("nation", v)}
          cols={3}
          options={[
            { id: "ew", label: "England or Wales" },
            { id: "scotland", label: "Scotland" },
            { id: "ni", label: "Northern Ireland" },
          ]}
        />

        <Question>What kind of loan?</Question>
        <Chips<Kind>
          label="Kind of loan"
          value={inp.kind}
          onPick={(v) => set("kind", v)}
          cols={1}
          options={[
            { id: "home", label: "The mortgage on the home I live in" },
            { id: "secured", label: "A secured loan on my home (a second charge)" },
            { id: "btl", label: "A buy-to-let mortgage" },
          ]}
        />

        <Question>How far has it gone?</Question>
        <Chips<Stage>
          label="Stage"
          value={inp.stage}
          onPick={(v) => set("stage", v)}
          cols={1}
          options={[
            { id: "worried", label: "I'm up to date, but I won't be able to keep paying" },
            { id: "behind", label: "I've missed one or more payments" },
            { id: "letter", label: "A letter says they may go to court" },
            { id: "court", label: "Court papers, or a hearing date" },
            { id: "order", label: "A possession order, or an eviction date" },
          ]}
        />
      </div>

      <div className={card}>
        <p className={eyebrow}>The mortgage</p>
        <TextField
          id="mg-monthly"
          label="The monthly payment now"
          value={inp.monthly}
          onChange={(v) => set("monthly", v)}
          placeholder="£1,040"
          hint="The contractual payment on your latest statement, not counting anything towards arrears."
        />
        {behind ? (
          <TextField
            id="mg-arrears"
            label="How much you're behind"
            value={inp.arrears}
            onChange={(v) => set("arrears", v)}
            placeholder="£3,120"
            hint="The arrears on the lender's last letter or statement, including any fees they've added."
          />
        ) : null}
        <TextField
          id="mg-balance"
          label="What's left to pay (the balance)"
          value={inp.balance}
          onChange={(v) => set("balance", v)}
          placeholder="£148,000"
        />
        <TextField
          id="mg-rate"
          label="Interest rate now, % a year"
          value={inp.rate}
          onChange={(v) => set("rate", v)}
          placeholder="5.4"
          kind="number"
          hint="If a fixed rate ended, the rate you've moved to (often the lender's standard variable rate)."
        />
        <TextField
          id="mg-years"
          label="Years left on the mortgage"
          value={inp.years}
          onChange={(v) => set("years", v)}
          placeholder="19"
          kind="number"
        />
        <Question>Repayment or interest-only?</Question>
        <Chips<RepType>
          label="Repayment type"
          value={inp.repType}
          onPick={(v) => set("repType", v)}
          options={[
            { id: "repayment", label: "Repayment (or part and part)" },
            { id: "interest", label: "Interest-only" },
          ]}
        />
      </div>

      <div className={card}>
        <p className={eyebrow}>What you can pay</p>
        <TextField
          id="mg-afford"
          label="What you can pay towards the mortgage each month"
          value={inp.afford}
          onChange={(v) => set("afford", v)}
          placeholder="£900"
          hint={
            <>
              After food, energy, council tax and other essentials, before cards and loans: the mortgage comes before
              them. Not sure?{" "}
              <Link href="/budget" className={link}>
                The budget tool
              </Link>{" "}
              works it out and writes the statement lenders ask for.
            </>
          }
        />
        <Question>Are you on a benefit?</Question>
        <Chips<Benefit>
          label="Benefit"
          value={inp.benefit}
          onPick={(v) => set("benefit", v)}
          cols={3}
          options={[
            { id: "uc", label: "Universal Credit" },
            { id: "pc", label: "Pension Credit" },
            { id: "none", label: "Neither" },
          ]}
        />
        {inp.benefit === "uc" ? (
          <TextField
            id="mg-ucstart"
            label={<>When the Universal Credit claim started {optional}</>}
            value={inp.ucStart}
            onChange={(v) => set("ucStart", v)}
            placeholder=""
            kind="date"
            hint="Support for Mortgage Interest can start after three assessment periods."
          />
        ) : null}
        <TextField
          id="mg-age"
          label={<>Your age (the elder of you, if joint) {optional}</>}
          value={inp.age}
          onChange={(v) => set("age", v)}
          placeholder="41"
          kind="number"
          hint="Lenders rarely run a mortgage past about 75, which limits how far the term can stretch."
        />
        <TextField
          id="mg-value"
          label={<>What the home would sell for {optional}</>}
          value={inp.value}
          onChange={(v) => set("value", v)}
          placeholder="£215,000"
          hint="A rough figure from local sales. It shows whether a sale would clear the mortgage, if it comes to that."
        />
      </div>

      <div className={card}>
        <p className={eyebrow}>Dates and names</p>
        {behind ? (
          <TextField
            id="mg-missed"
            label={<>The first missed payment {optional}</>}
            value={inp.firstMissed}
            onChange={(v) => set("firstMissed", v)}
            placeholder=""
            kind="date"
            hint="Lenders that signed the Mortgage Charter don't repossess without consent within 12 months of it."
          />
        ) : null}
        {inp.stage === "court" || inp.stage === "order" ? (
          <TextField
            id="mg-hearing"
            label={<>{inp.stage === "order" ? "The eviction date" : "The hearing date"} {optional}</>}
            value={inp.hearing}
            onChange={(v) => set("hearing", v)}
            placeholder=""
            kind="date"
          />
        ) : null}
        <TextField
          id="mg-lender"
          label={<>The lender&rsquo;s name {optional}</>}
          value={inp.lender}
          onChange={(v) => set("lender", v)}
          placeholder="For the letter"
          kind="text"
        />
      </div>

      <AnnounceAnswer message={read ? mortgageHeadline(read) : null} />
      {read ? (
        <ReadBlock read={read} inp={inp} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say where the home is, the kind of loan and the stage, then the payment, the arrears, the balance, the rate,
            the years left and what you can pay. The read appears: what the lender can and can&rsquo;t do now, what each
            option would make the payment, which one to ask for, and the letter.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_MORTGAGE)} />
    </div>
  );
}

function Tiles({ read }: { read: MortgageRead }) {
  return (
    <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
      {tilesOf(read).map((t) => (
        <div key={t.label} className="rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>{t.label}</p>
          <p className="mt-1 text-xl font-semibold tabular-nums text-[var(--foreground)]">{t.value}</p>
          <p className="text-xs text-[var(--muted)] leading-relaxed">{t.note}</p>
        </div>
      ))}
    </div>
  );
}

/**
 * Each option as a bar against what you can pay, so the ones that fit sit
 * left of the line.
 */
function OptionList({ read }: { read: MortgageRead }) {
  const max = Math.max(read.monthly + read.plan12, read.afford, ...read.options.map((o) => o.payment)) || 1;
  const affordPct = Math.min(100, (read.afford / max) * 100);
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>The ways to make it fit</p>
      <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">
        Each bar is what you&rsquo;d pay a month. The line is what you can pay ({money(read.afford)}).
      </p>
      <ul className="mt-3 divide-y divide-[var(--border)]">
        {read.options.map((o) => (
          <OptionRow key={o.id} o={o} best={read.best?.id === o.id} max={max} affordPct={affordPct} />
        ))}
      </ul>
    </div>
  );
}

function OptionRow({ o, best, max, affordPct }: { o: Option; best: boolean; max: number; affordPct: number }) {
  const w = Math.max(2, Math.min(100, (o.payment / max) * 100));
  return (
    <li className="py-3">
      <div className="flex items-baseline justify-between gap-4">
        <span className={`text-sm font-medium ${o.fits ? "text-[var(--foreground)]" : "text-[var(--muted)]"}`}>
          {o.label}
          {best ? (
            <span className="ml-2 align-middle text-[0.7rem] font-normal uppercase tracking-wider text-[var(--accent)]">
              Ask for this
            </span>
          ) : !o.fits ? (
            <span className="ml-2 align-middle text-[0.7rem] font-normal uppercase tracking-wider text-[var(--muted)]">
              Doesn&rsquo;t fit
            </span>
          ) : null}
        </span>
        <span className="shrink-0 text-sm font-medium tabular-nums text-[var(--foreground)]">{money(o.payment)}</span>
      </div>
      <div className="relative mt-2 h-2 rounded-full bg-[var(--border)]" aria-hidden="true">
        <div
          className={`h-2 rounded-full ${o.fits ? "bg-[var(--accent)]" : "bg-[var(--muted)] opacity-50"}`}
          style={{ width: `${w}%` }}
        />
        <div className="absolute -top-1 h-4 w-0.5 bg-[var(--foreground)]" style={{ left: `${affordPct}%` }} />
      </div>
      <p className="mt-2 text-sm text-[var(--foreground)] leading-relaxed">{o.what}</p>
      <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">{o.cost}</p>
    </li>
  );
}

function ReadBlock({ read, inp, today }: { read: MortgageRead; inp: MortgageInputs; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = mortgageRule(read);
  const msgs = messagesOf(read, inp);
  const reminders = remindersOf(read, today);
  const steps = stepsOf(read);
  const checks = checksOf(read);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{mortgageHeadline(read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{mortgageBody(read)}</p>

      {read.kind !== "btl" ? (
        <>
          <Tiles read={read} />
          <OptionList read={read} />
        </>
      ) : null}

      {steps.length ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>Where you stand</p>
          <ol className="mt-3 space-y-3">
            {steps.map((s, i) => (
              <li key={s.title} className="text-sm leading-relaxed">
                <span className="font-medium text-[var(--foreground)]">
                  {i + 1}. {s.title}
                </span>
                <span className="block text-[var(--muted)]">{s.body}</span>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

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

      {reminders.length ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>The dates</p>
          <ul className="mt-3 divide-y divide-[var(--border)]">
            {reminders.map((r) => (
              <li key={`${r.on}-${r.title}`} className="py-2.5 flex items-baseline justify-between gap-4 text-sm">
                <span className="min-w-0">
                  <span className="text-[var(--foreground)]">{r.title}</span>
                  <span className="block text-xs text-[var(--muted)]">{r.body}</span>
                </span>
                <span className="shrink-0 font-medium text-[var(--foreground)] tabular-nums">
                  {r.on === today ? "Today" : letterDate(r.on)}
                </span>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => downloadIcs(reminders)} className={`mt-2 ${action}`}>
            Add {reminders.length === 1 ? "the reminder" : `${reminders.length} reminders`} to your calendar (.ics)
          </button>
        </div>
      ) : null}

      {msgs.map((m) => (
        <div key={m.id} className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow} id={`mg-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre
            aria-labelledby={`mg-msg-${m.id}`}
            className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]"
          >
            {m.text}
          </pre>
          <button type="button" onClick={async () => setCopied((await copyText(m.text)) ? m.id : "no")} className={`mt-3 ${action}`}>
            {copied === m.id ? "Copied" : "Copy it"}
          </button>
        </div>
      ))}

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        From what you entered, with 2026 rules and figures (Support for Mortgage Interest at {"3.66%"}). The payments
        are estimates from a standard repayment formula; the lender&rsquo;s own figures will differ a little. Not legal
        advice. Free help: Shelter, Citizens Advice, StepChange and National Debtline, or in Northern Ireland Housing
        Rights.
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
            onClick={async () => setCopied((await copyText(mortgageSummary(read, inp, today))) ? "all" : "no")}
            className={action}
          >
            {copied === "all" ? "Copied the whole read" : "Copy the whole read as text"}
          </button>
        </div>
        {copied === "no" ? <p className="mt-2 text-xs text-[var(--muted)]">Couldn&rsquo;t copy. Select the words above instead.</p> : null}
      </div>
      <Handoffs />
    </div>
  );
}

type Handoff = { href: string; label: string; note: string };

function Handoffs() {
  const list: Handoff[] = [
    {
      href: "/budget",
      label: "Need the income and spending statement?",
      note: "It pays the debts that can cost you your home first, and writes to the rest.",
    },
    {
      href: "/remortgage",
      label: "Fixed rate about to end?",
      note: "What waiting costs, and the date to have a new deal by.",
    },
    {
      href: "/unlocks",
      label: "On Universal Credit?",
      note: "What the claim opens besides the payment, and what you have to ask for.",
    },
    {
      href: "/counciltax",
      label: "Behind on council tax too?",
      note: "The other debt that can't wait, and the instalments to get back.",
    },
    {
      href: "/energy",
      label: "Behind on energy?",
      note: "Who a prepayment meter can't be forced on, and the plan to offer.",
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
        <Link href="/writing/twenty-years-to-catch-up" className={link}>
          Twenty years to catch up
        </Link>
        {" "}and{" "}
        <Link href="/writing/the-loudest-creditor" className={link}>
          The loudest creditor
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function MortgageExample({ today }: { today: string }) {
  const inp = mortgageExample();
  const read = readMortgage(inp, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Kai is 41 and lives in England. The five-year fix at 1.9% ended in the spring, and the payment went from £720 to
        £1,040 at 5.4%. Then the hours were cut. Three payments later Kai is £3,120 behind on a £148,000 balance with 19
        years to run, and can pay £900 a month. The lender&rsquo;s letter asks for £1,040 plus £260 a month, £1,300 in
        all, and mentions court. &ldquo;I can&rsquo;t find £400 more,&rdquo; Kai says. &ldquo;So that&rsquo;s it.&rdquo;
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{mortgageHeadline(read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          The £1,300 is one way to clear the arrears, not the only one. Spread over the 19 years left they&rsquo;re
          £13.68 a month, and in England and Wales that&rsquo;s where a court would start. The real problem is the
          £1,040 itself. Adding the arrears to the balance and stretching the term by eight years brings the payment to
          about £888, inside the £900, with the mortgage ending at 68. It costs about £47,000 more interest over the
          life of the loan if Kai never shortens it again, which is the price of keeping the home through a bad year.
          Six months of interest-only, about £680, is the other way to bridge the gap while the hours come back.
        </p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          So Kai keeps paying £900 from now, sends the letter asking for the longer term with a budget attached, and
          asks the lender to hold off court action while it considers it, which the pre-action protocol expects.
        </p>
      </div>
      <OptionList read={read} />
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}figures.
      </p>
    </div>
  );
}
