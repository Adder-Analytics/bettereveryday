"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import { moneyInvalid } from "../data/worth";
import {
  BLANK_CARFINANCE,
  carFinanceBody,
  carFinanceExample,
  carFinanceHeadline,
  carFinanceRule,
  carFinanceSummary,
  commissionLine,
  countInvalid,
  datesOf,
  isISODate,
  keepList,
  letterDate,
  messagesOf,
  money,
  parseCarFinanceInputs,
  readCarFinance,
  remindersOf,
  stepsOf,
  todayISO,
  type Arranged,
  type CarFinanceInputs,
  type CarFinanceRead,
  type Complaint,
  type Condition,
  type DateLine,
  type Kind,
  type Letter,
  type Miles,
  type Told,
  type Why,
} from "../data/carfinance";

/**
 * Car on finance: hand it back, sell it, or keep paying, and are you owed
 * commission? (/carfinance)
 *
 * On a PCP or hire purchase the Consumer Credit Act prices the exit: half the
 * total price is the most a voluntary termination can cost (s99, s100), and
 * after a third is paid the car can't be repossessed without a court order
 * (s90). The tool draws both lines on the agreement, compares the ways out
 * with the car's value and the settlement figure, and writes the letters,
 * plus where the commission complaints stand.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/carfinance.ts` so it can be checked without a browser.
 */

const STORE_KEY = "carfinance:v1";

const inputClass =
  "w-full px-3 py-2 text-base rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors";
const chipBase = "text-sm px-3 py-1.5 rounded-lg border transition-colors cursor-pointer text-left";
const chipOn = "border-[var(--accent)] text-[var(--accent)] font-medium";
const chipOff = "border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]";
const eyebrow = "text-xs font-semibold uppercase tracking-widest text-[var(--muted)]";
const card = "mt-5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6";
const link = "text-[var(--accent)] hover:opacity-70 transition-opacity";
const action = "text-sm font-medium text-[var(--accent)] hover:opacity-70 transition-opacity";

function loadInputs(): CarFinanceInputs {
  if (typeof window === "undefined") return BLANK_CARFINANCE;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseCarFinanceInputs(JSON.parse(raw)) : BLANK_CARFINANCE;
  } catch {
    return BLANK_CARFINANCE;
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
        `UID:carfinance-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/carfinance`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P2D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Car finance")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "car-finance-dates.ics";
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

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
  bad,
  badText,
}: {
  id: string;
  label: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  hint?: string;
  bad: boolean;
  badText: string;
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
        aria-invalid={bad}
        className={inputClass}
      />
      {bad ? (
        <p className="mt-1.5 text-xs text-[var(--muted)]">{badText}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">{hint}</p>
      ) : null}
    </div>
  );
}

function MoneyField(props: { id: string; label: React.ReactNode; value: string; onChange: (v: string) => void; placeholder: string; hint?: string }) {
  return <Field {...props} bad={moneyInvalid(props.value)} badText={`Couldn't read that as an amount. Try something like ${props.placeholder}.`} />;
}

const optional = <span className="text-[var(--muted)]">(optional)</span>;

function CountField(props: { id: string; label: React.ReactNode; value: string; onChange: (v: string) => void; placeholder: string; hint?: string }) {
  return <Field {...props} bad={countInvalid(props.value)} badText="A whole number of payments, like 30." />;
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

function Ask({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 text-sm text-[var(--foreground)] mb-2">{children}</p>;
}

export default function CarFinanceClient() {
  const [inp, setInp] = useState<CarFinanceInputs>(BLANK_CARFINANCE);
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

  const set = <K extends keyof CarFinanceInputs>(k: K, v: CarFinanceInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));

  const read = useMemo(() => readCarFinance(inp, today), [inp, today]);
  const hp = inp.kind === "pcp" || inp.kind === "hp" || inp.kind === "unsure";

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
        {showExample ? <CarFinanceExample today={today} /> : null}
      </div>

      {/* ---- The agreement ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>The agreement</p>
        <Ask>What kind of finance is it?</Ask>
        <Chips<Kind>
          label="Kind of finance"
          value={inp.kind}
          onPick={(v) => set("kind", v)}
          options={[
            { id: "pcp", label: "PCP (a big final payment at the end)" },
            { id: "hp", label: "Hire purchase (HP)" },
            { id: "lease", label: "A lease (personal contract hire)" },
            { id: "loan", label: "A personal loan I spent on the car" },
            { id: "unsure", label: "Not sure: it was arranged at the dealer" },
          ]}
        />
        <Ask>What&rsquo;s going on?</Ask>
        <Chips<Why>
          label="Why"
          value={inp.why}
          onPick={(v) => set("why", v)}
          options={[
            { id: "afford", label: "I can't keep up with the payments" },
            { id: "change", label: "I don't want or need the car any more" },
            ...(inp.kind === "pcp" ? [{ id: "end" as Why, label: "The PCP is ending: pay, hand back or part-exchange?" }] : []),
            { id: "faulty", label: "The car has a fault" },
          ]}
        />
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <DateField
            id="cf-start"
            label="The date you signed it"
            value={inp.start}
            onChange={(v) => set("start", v)}
            hint="On the agreement. Month and year is enough: pick the 1st."
          />
          <MoneyField id="cf-monthly" label={inp.kind === "lease" ? "The monthly rental" : "The monthly payment"} value={inp.monthly} onChange={(v) => set("monthly", v)} placeholder="£289" />
        </div>
        {hp ? (
          <>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <MoneyField
                id="cf-total"
                label="The total amount payable"
                value={inp.total}
                onChange={(v) => set("total", v)}
                placeholder="£23,543"
                hint="On the first page of the agreement. It includes the deposit, every payment, the fees and any final payment."
              />
              <MoneyField
                id="cf-deposit"
                label="Your deposit"
                value={inp.deposit}
                onChange={(v) => set("deposit", v)}
                placeholder="£2,000"
                hint="Cash and any part-exchange you put in. Not a dealer's ‘deposit contribution’."
              />
              <CountField
                id="cf-made"
                label={<>Monthly payments made so far {optional}</>}
                value={inp.made}
                onChange={(v) => set("made", v)}
                placeholder="30"
                hint="Blank: worked out from the date you signed."
              />
              <CountField
                id="cf-missed"
                label={<>Payments missed and still owed {optional}</>}
                value={inp.missed}
                onChange={(v) => set("missed", v)}
                placeholder="0"
              />
              {inp.kind === "pcp" ? (
                <MoneyField
                  id="cf-balloon"
                  label="The final payment"
                  value={inp.balloon}
                  onChange={(v) => set("balloon", v)}
                  placeholder="£7,960"
                  hint="Also called the optional final payment, balloon or guaranteed future value."
                />
              ) : null}
            </div>
          </>
        ) : null}
        {inp.kind === "lease" ? (
          <div className="mt-5">
            <MoneyField
              id="cf-lease-fee"
              label={<>The early termination charge they quoted {optional}</>}
              value={inp.leaseFee}
              onChange={(v) => set("leaseFee", v)}
              placeholder="£2,400"
            />
          </div>
        ) : null}
      </div>

      {/* ---- The car ---- */}
      {inp.kind && inp.kind !== "lease" ? (
        <div className={card}>
          <p className={eyebrow}>The car and the figures {optional}</p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
            A car-buying website gives a floor price in a couple of minutes. The settlement figure comes from the
            lender&rsquo;s app or a phone call, free; the message below asks for it in writing.
          </p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <MoneyField id="cf-value" label="What the car would sell for today" value={inp.value} onChange={(v) => set("value", v)} placeholder="£9,800" />
            {inp.why !== "end" ? (
              <MoneyField id="cf-settle" label="The lender's settlement figure" value={inp.settle} onChange={(v) => set("settle", v)} placeholder="£11,740" />
            ) : null}
          </div>
          {hp ? (
            <>
              <Ask>The condition</Ask>
              <Chips<Condition>
                label="Condition"
                value={inp.condition}
                onPick={(v) => set("condition", v)}
                options={[
                  { id: "fine", label: "Normal wear: small chips, light marks" },
                  { id: "damage", label: "Damage that needs fixing" },
                ]}
              />
              {inp.condition === "damage" ? (
                <div className="mt-4">
                  <MoneyField id="cf-damage" label="Roughly what it would cost to fix" value={inp.damage} onChange={(v) => set("damage", v)} placeholder="£400" />
                </div>
              ) : null}
              {inp.kind === "pcp" ? (
                <>
                  <Ask>The mileage, so far</Ask>
                  <Chips<Miles>
                    label="Mileage"
                    value={inp.miles}
                    onPick={(v) => set("miles", v)}
                    options={[
                      { id: "under", label: "Within the allowance, for the time so far" },
                      { id: "over", label: "Over it" },
                    ]}
                  />
                </>
              ) : null}
            </>
          ) : null}
        </div>
      ) : null}

      {/* ---- Letters ---- */}
      {inp.kind ? (
        <div className={card}>
          <p className={eyebrow}>Letters from the lender</p>
          <Chips<Letter>
            label="Letters"
            value={inp.letter}
            onPick={(v) => set("letter", v)}
            cols={1}
            options={[
              { id: "none", label: "Nothing worrying" },
              { id: "arrears", label: "Arrears letters, calls or texts" },
              { id: "default", label: "A default notice (it gives a date to pay by)" },
              { id: "terminated", label: "A letter saying the agreement is terminated" },
              { id: "court", label: "A court claim form" },
            ]}
          />
          {inp.letter === "default" ? (
            <div className="mt-4">
              <DateField id="cf-default-by" label="The date the default notice says to pay by" value={inp.defaultBy} onChange={(v) => set("defaultBy", v)} />
            </div>
          ) : null}
        </div>
      ) : null}

      {/* ---- Commission ---- */}
      {inp.kind && inp.kind !== "lease" ? (
        <div className={card}>
          <p className={eyebrow}>Commission {optional}</p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
            For finance taken out between April 2007 and November 2024. Any car finance, even if it&rsquo;s paid off.
          </p>
          <Ask>How was the finance arranged?</Ask>
          <Chips<Arranged>
            label="Arranged"
            value={inp.arranged}
            onPick={(v) => set("arranged", v)}
            options={[
              { id: "dealer", label: "At the dealer, or through a broker" },
              { id: "direct", label: "I went straight to a bank or lender" },
            ]}
          />
          {inp.arranged !== "direct" ? (
            <>
              <Ask>Were you told the dealer was paid commission?</Ask>
              <Chips<Told>
                label="Told about commission"
                value={inp.told}
                onPick={(v) => set("told", v)}
                cols={1}
                options={[
                  { id: "no", label: "No, or I don't remember" },
                  { id: "may", label: "The small print said they 'may' receive commission" },
                  { id: "amount", label: "Yes, with the amount" },
                ]}
              />
              <Ask>Have you complained to the lender?</Ask>
              <Chips<Complaint>
                label="Complaint"
                value={inp.complaint}
                onPick={(v) => set("complaint", v)}
                cols={1}
                options={[
                  { id: "no", label: "Not yet" },
                  { id: "sent", label: "Yes, I'm waiting" },
                  { id: "rejected", label: "Yes, and they said no" },
                ]}
              />
              {inp.complaint === "sent" ? (
                <div className="mt-4">
                  <DateField id="cf-complained" label="The date you complained" value={inp.complainedOn} onChange={(v) => set("complainedOn", v)} />
                </div>
              ) : null}
            </>
          ) : null}
        </div>
      ) : null}

      <AnnounceAnswer message={read ? carFinanceHeadline(inp, read) : null} />
      {read ? (
        <ReadBlock inp={inp} read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Pick the kind of finance, then give the total amount payable, the deposit, the monthly payment and either
            the payments made or the date you signed. The read appears: the half line and the third line on your
            agreement, the ways out side by side, and the letters.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_CARFINANCE)} />
    </div>
  );
}

/** Where the payments are, against the third line and the half line. */
function Lines({ read }: { read: CarFinanceRead }) {
  if (!read.regulated || read.total <= 0) return null;
  const pct = (n: number) => `${Math.max(0, Math.min(100, (n / read.total) * 100))}%`;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>Your agreement, end to end</p>
      <div className="relative mt-8 mb-6 h-3 rounded-full bg-[var(--border)]" role="img" aria-label={`Paid ${money(read.paid)} of ${money(read.total)}. A third is ${money(read.third)}; half is ${money(read.half)}.`}>
        <div className="absolute inset-y-0 left-0 rounded-full bg-[var(--accent)]" style={{ width: pct(read.paid) }} />
        {read.arrears > 0 ? (
          <div className="absolute inset-y-0 rounded-r-full bg-[var(--accent)] opacity-40" style={{ left: pct(read.paid), width: pct(read.arrears) }} />
        ) : null}
        {[
          { at: read.third, label: "⅓" },
          { at: read.half, label: "½" },
        ].map((m) => (
          <div key={m.label} className="absolute -top-6 bottom-[-6px] w-px bg-[var(--foreground)]" style={{ left: pct(m.at) }}>
            <span className="absolute -top-0.5 -translate-x-1/2 text-xs font-semibold text-[var(--foreground)]">{m.label}</span>
          </div>
        ))}
        {read.balloon > 0 ? (
          <div className="absolute inset-y-0 right-0 rounded-r-full border-l-2 border-dashed border-[var(--muted)]" style={{ width: pct(read.balloon) }} />
        ) : null}
      </div>
      <ul className="text-xs text-[var(--muted)] leading-relaxed space-y-1">
        <li>
          <span className="text-[var(--foreground)] font-medium">Paid {money(read.paid)}</span>
          {read.arrears ? `, plus ${money(read.arrears)} overdue (counts toward half, but is still owed)` : ""} of {money(read.total)}.
        </li>
        <li>
          <span className="text-[var(--foreground)] font-medium">⅓ = {money(read.third)}.</span>{" "}Past it, the car can&rsquo;t be taken without a court order.{" "}
          {read.protectedGoods ? "You're past it." : `${money(read.toThird)} to go.`}
        </li>
        <li>
          <span className="text-[var(--foreground)] font-medium">½ = {money(read.half)}.</span> The most handing it back can cost.{" "}
          {read.vtNow - read.arrears <= 0.5 ? "You're past it." : `${money(read.vtNow - read.arrears)} to go.`}
        </li>
        {read.balloon > 0 ? <li>The dashed end is the {money(read.balloon)} final payment.</li> : null}
      </ul>
    </div>
  );
}

function Routes({ read }: { read: CarFinanceRead }) {
  if (!read.routes.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>The ways out, side by side</p>
      <ul className="mt-3 divide-y divide-[var(--border)]">
        {read.routes.map((r) => (
          <li key={r.id} className="py-2.5 text-sm">
            <span className="flex items-baseline justify-between gap-4">
              <span className={r.best ? "text-[var(--accent)] font-semibold" : r.id === "surrender" ? "text-[var(--muted)] font-medium" : "text-[var(--foreground)] font-medium"}>
                {r.label}
                {r.best && read.routes.length > 1 ? " (cheapest today)" : ""}
              </span>
              <span className="shrink-0 font-medium tabular-nums text-[var(--foreground)]">
                {r.cost === null ? (r.id === "surrender" ? "no cap" : "ask") : r.cost < 0 ? `+${money(-r.cost)}` : money(r.cost)}
              </span>
            </span>
            <span className="block text-xs text-[var(--muted)] leading-relaxed">
              {r.when === "now" ? "Out now. " : r.when === "the end" ? "Out at the end. " : `Out ${r.when}. `}
              {r.note}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
        What you&rsquo;d pay to take each route, from today; a plus is money you&rsquo;d keep. Any damage is included.
      </p>
    </div>
  );
}

function ReadBlock({ inp, read, today }: { inp: CarFinanceInputs; read: CarFinanceRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = carFinanceRule(inp, read);
  const msgs = messagesOf(inp, read);
  const reminders = remindersOf(inp, read, today);
  const dates = datesOf(inp, read, today);
  const steps = stepsOf(inp, read);
  const commission = commissionLine(inp, read);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{carFinanceHeadline(inp, read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{carFinanceBody(inp, read)}</p>

      <Lines read={read} />
      <Routes read={read} />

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

      {commission ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>{commission.title}</p>
          <p className="mt-2 text-sm text-[var(--foreground)] leading-relaxed">{commission.body}</p>
          {inp.complaint === "rejected" ? (
            <p className="mt-2 text-sm text-[var(--foreground)] leading-relaxed">
              Turned down? You have six months from the final response to go to the Financial Ombudsman Service, free.
              With the scheme gone, it&rsquo;s worth sending it there rather than letting it lapse.
            </p>
          ) : null}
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
          <p className={eyebrow} id={`cf-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre aria-labelledby={`cf-msg-${m.id}`} className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]">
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
          {keepList(read).map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        Not legal or financial advice. Free debt advice: StepChange, National Debtline, Citizens Advice. A voluntary
        termination is a legal right, not a default, but it usually shows on your credit file as a termination, and
        some lenders look at that. Anyone who rings offering to &ldquo;take over your finance&rdquo; or to sell the car
        for you while it&rsquo;s still on finance should be treated as a scam: the lender owns it until it&rsquo;s
        settled.
      </p>

      <div className="mt-5 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>Your line, to keep</p>
        <p className="mt-2 text-base leading-relaxed text-[var(--foreground)]">{rule}</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <button type="button" onClick={async () => setCopied((await copyText(rule)) ? "line" : "no")} className={action}>
            {copied === "line" ? "Copied your line" : "Copy your line"}
          </button>
          <button type="button" onClick={async () => setCopied((await copyText(carFinanceSummary(inp, read, today))) ? "all" : "no")} className={action}>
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

function Handoffs({ inp }: { inp: CarFinanceInputs }) {
  const list: Handoff[] = [];
  if (inp.why === "faulty") list.push({ href: "/refund", label: "The car has a fault?", note: "Your remedy for the fault and its age, and the message to send." });
  if (inp.why === "afford" || inp.letter === "arrears" || inp.letter === "default" || inp.letter === "terminated")
    list.push({ href: "/budget", label: "Other bills behind too?", note: "Who comes first, and what to offer the rest." });
  if (inp.letter === "court") list.push({ href: "/claim", label: "The court claim form", note: "Pay, admit, defend or do nothing: the 14 days and the forms." });
  list.push({ href: "/sell", label: "Sell it, or keep it?", note: "Would you buy it today at what it would fetch? If not, the price is the only question left." });
  list.push({ href: "/monthly", label: "Next time: pay now or pay monthly?", note: "What the monthly price really costs, before you sign." });
  list.push({ href: "/scam", label: "A message about your car finance wants money?", note: "Check it before you pay anything." });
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
        <Link href="/writing/the-halfway-line" className={link}>
          The halfway line
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function CarFinanceExample({ today }: { today: string }) {
  const ex = carFinanceExample(today);
  const read = readCarFinance(ex, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Alex took a four-year PCP in {letterDate(ex.start).replace(/^\d+ /, "")}: £2,000 down, £289 a month, a £7,960
        final payment, £23,543 in all. Thirty payments in, Alex&rsquo;s hours were cut. The lender&rsquo;s settlement
        figure was £11,740; the car would sell for about £9,800. The dealer said the way out was to find the £1,940
        gap.
      </p>
      <Lines read={read} />
      <Routes read={read} />
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{carFinanceHeadline(ex, read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          Half of £23,543 is {money(read.half)}. Alex had paid {money(read.paid)}, so handing the car back under section
          99 would cost {money(read.vtNow)}, not £1,940. And {read.toHalf} more payments would cost much the same, while
          Alex kept the car. Alex asked the lender for a short break in payments, kept driving to work until{" "}
          {read.halfDate ? letterDate(read.halfDate) : "halfway"}, then sent the notice and handed it back owing
          nothing. The agreement was signed inside the commission window with a line saying the dealer &ldquo;may&rdquo;
          be paid, so Alex sent the commission complaint the same week.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}agreement.
      </p>
    </div>
  );
}
