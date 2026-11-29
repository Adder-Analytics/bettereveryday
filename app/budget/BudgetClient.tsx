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
  BLANK_BU,
  BU_EXAMPLE,
  FREQ_OPTIONS,
  KINDS,
  actDate,
  allocLabel,
  blankDebt,
  buActions,
  buBody,
  buHeadline,
  buLetters,
  buReminders,
  buRule,
  buStatement,
  buSummary,
  consequence,
  isISODate,
  isPriority,
  kindInfo,
  money,
  money2,
  monthsText,
  parseBuInputs,
  readBudget,
  todayISO,
  type BuAlloc,
  type BuDebt,
  type BuFreq,
  type BuInputs,
  type BuKind,
  type BuLine,
  type BuRead,
  type BuRegion,
} from "../data/budget";

/**
 * Can't pay everyone: who comes first, and what do you offer the rest? (/budget)
 *
 * The income and spending statement, and what a debt adviser does with it:
 * priority debts first, by what each creditor can do; what's left shared
 * between the others in proportion to what each is owed; a letter for each.
 * Several tools (/energy, /counciltax, /bailiff, /collector) assume the person
 * has this sheet. This makes it.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/budget.ts` so it can be checked without a browser.
 */

const STORE_KEY = "budget:v1";

const inputClass =
  "w-full px-3 py-2 text-base rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors";
const chipBase = "text-sm px-3 py-1.5 rounded-lg border transition-colors cursor-pointer text-left";
const chipOn = "border-[var(--accent)] text-[var(--accent)] font-medium";
const chipOff = "border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]";
const eyebrow = "text-xs font-semibold uppercase tracking-widest text-[var(--muted)]";
const card = "mt-5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6";
const link = "text-[var(--accent)] hover:opacity-70 transition-opacity";
const action = "text-sm font-medium text-[var(--accent)] hover:opacity-70 transition-opacity";
const MONEY_BAD = "Couldn't read that as an amount. Try something like £120.";

function loadInputs(): BuInputs {
  if (typeof window === "undefined") return BLANK_BU;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseBuInputs(JSON.parse(raw)) : BLANK_BU;
  } catch {
    return BLANK_BU;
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
        `UID:budget-${todayISO()}-${r.on}-${r.title.length}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/budget`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Budget and debts")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `budget-${list[0].on}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

let idSeq = 0;
function newId(prefix: string): string {
  idSeq += 1;
  return `${prefix}${Date.now().toString(36)}${idSeq}`;
}

function Lines({
  title,
  intro,
  lines,
  onChange,
  addLabel,
  idPrefix,
}: {
  title: string;
  intro: string;
  lines: BuLine[];
  onChange: (next: BuLine[]) => void;
  addLabel: string;
  idPrefix: string;
}) {
  const update = (id: string, patch: Partial<BuLine>) => onChange(lines.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  return (
    <div className={card}>
      <p className={eyebrow}>{title}</p>
      <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">{intro}</p>
      <ul className="mt-4 space-y-4">
        {lines.map((l) => {
          const bad = moneyInvalid(l.amount);
          return (
            <li key={l.id} className="grid grid-cols-[1fr_auto] gap-x-2 gap-y-2">
              <label htmlFor={`${idPrefix}-${l.id}-label`} className="sr-only">
                What it is
              </label>
              <input
                id={`${idPrefix}-${l.id}-label`}
                type="text"
                value={l.label}
                onChange={(e) => update(l.id, { label: e.target.value })}
                placeholder="What it is"
                className={`${inputClass} col-span-2 sm:col-span-1 text-sm`}
              />
              <button
                type="button"
                onClick={() => onChange(lines.filter((x) => x.id !== l.id))}
                className="hidden sm:block text-xs text-[var(--muted)] hover:text-[var(--foreground)] px-2"
                aria-label={`Remove ${l.label || "this line"}`}
              >
                Remove
              </button>
              <div className="col-span-2 grid grid-cols-[1fr_1fr_auto] sm:grid-cols-[1fr_1fr] gap-2">
                <div>
                  <label htmlFor={`${idPrefix}-${l.id}-amt`} className="sr-only">
                    Amount for {l.label || "this line"}
                  </label>
                  <input
                    id={`${idPrefix}-${l.id}-amt`}
                    type="text"
                    inputMode="decimal"
                    value={l.amount}
                    onChange={(e) => update(l.id, { amount: e.target.value })}
                    placeholder="£0"
                    aria-invalid={bad}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor={`${idPrefix}-${l.id}-freq`} className="sr-only">
                    How often
                  </label>
                  <select
                    id={`${idPrefix}-${l.id}-freq`}
                    value={l.freq}
                    onChange={(e) => update(l.id, { freq: e.target.value as BuFreq })}
                    className={inputClass}
                  >
                    {FREQ_OPTIONS.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.label}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() => onChange(lines.filter((x) => x.id !== l.id))}
                  className="sm:hidden text-xs text-[var(--muted)] hover:text-[var(--foreground)] px-1"
                  aria-label={`Remove ${l.label || "this line"}`}
                >
                  ✕
                </button>
              </div>
              {bad ? <p className="col-span-2 text-xs text-[var(--muted)]">{MONEY_BAD}</p> : null}
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={() => onChange([...lines, { id: newId(idPrefix), label: "", amount: "", freq: "month" }])}
        className={`mt-4 ${action}`}
      >
        + {addLabel}
      </button>
    </div>
  );
}

const PRIORITY_KINDS = KINDS.filter((k) => k.priority);
const OTHER_KINDS = KINDS.filter((k) => !k.priority);

function DebtRow({
  d,
  region,
  onChange,
  onRemove,
}: {
  d: BuDebt;
  region: BuRegion;
  onChange: (patch: Partial<BuDebt>) => void;
  onRemove: () => void;
}) {
  const info = kindInfo(d.kind);
  const pri = isPriority(d.kind);
  return (
    <li className="rounded-lg border border-[var(--border)] p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={`bu-${d.id}-kind`} className="block text-sm text-[var(--foreground)] mb-1.5">
            What kind of debt
          </label>
          <select
            id={`bu-${d.id}-kind`}
            value={d.kind}
            onChange={(e) => onChange({ kind: e.target.value as BuKind })}
            className={inputClass}
          >
            <option value="">Choose…</option>
            <optgroup label="Priority: home, supply, car or liberty at stake">
              {PRIORITY_KINDS.map((k) => (
                <option key={k.id} value={k.id}>
                  {k.label}
                </option>
              ))}
            </optgroup>
            <optgroup label="Everything else">
              {OTHER_KINDS.map((k) => (
                <option key={k.id} value={k.id}>
                  {k.label}
                </option>
              ))}
            </optgroup>
          </select>
        </div>
        <div>
          <label htmlFor={`bu-${d.id}-name`} className="block text-sm text-[var(--foreground)] mb-1.5">
            Who you owe <span className="text-[var(--muted)]">(optional)</span>
          </label>
          <input
            id={`bu-${d.id}-name`}
            type="text"
            value={d.name}
            onChange={(e) => onChange({ name: e.target.value })}
            placeholder={info ? `e.g. ${info.who.toLowerCase()}` : "e.g. the name on the letter"}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`bu-${d.id}-owed`} className="block text-sm text-[var(--foreground)] mb-1.5">
            {pri ? "Arrears owed" : "Balance owed"}
          </label>
          <input
            id={`bu-${d.id}-owed`}
            type="text"
            inputMode="decimal"
            value={d.owed}
            onChange={(e) => onChange({ owed: e.target.value })}
            placeholder="e.g. £480"
            aria-invalid={moneyInvalid(d.owed)}
            className={inputClass}
          />
          {moneyInvalid(d.owed) ? <p className="mt-1 text-xs text-[var(--muted)]">{MONEY_BAD}</p> : null}
        </div>
        <div>
          <label htmlFor={`bu-${d.id}-asked`} className="block text-sm text-[var(--foreground)] mb-1.5">
            {pri ? "They're asking a month" : "Normal monthly payment"}{" "}
            <span className="text-[var(--muted)]">(optional)</span>
          </label>
          <input
            id={`bu-${d.id}-asked`}
            type="text"
            inputMode="decimal"
            value={d.asked}
            onChange={(e) => onChange({ asked: e.target.value })}
            placeholder={pri ? "towards the arrears" : "the minimum or the instalment"}
            aria-invalid={moneyInvalid(d.asked)}
            className={inputClass}
          />
          {moneyInvalid(d.asked) ? <p className="mt-1 text-xs text-[var(--muted)]">{MONEY_BAD}</p> : null}
        </div>
      </div>
      <div className="mt-3 flex items-start justify-between gap-4">
        <p className="text-xs text-[var(--muted)] leading-relaxed">
          {info
            ? `${info.priority ? "Priority" : "Not priority"}: it ${consequence(info.id, region)}.${pri && (info.id === "rent" || info.id === "counciltax" || info.id === "energy" || info.id === "mortgage") ? " Only what's behind goes here; the regular bill goes in spending." : ""}`
            : "Priority debts are the ones that can cost you your home, your supply, a car you need, or your liberty."}
        </p>
        <button type="button" onClick={onRemove} className="shrink-0 text-xs text-[var(--muted)] hover:text-[var(--foreground)]">
          Remove
        </button>
      </div>
    </li>
  );
}

export default function BudgetClient() {
  const [inp, setInp] = useState<BuInputs>(BLANK_BU);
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

  const set = <K extends keyof BuInputs>(k: K, v: BuInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const updateDebt = (id: string, patch: Partial<BuDebt>) =>
    setInp((prev) => ({ ...prev, debts: prev.debts.map((d) => (d.id === id ? { ...d, ...patch } : d)) }));

  const read = useMemo(() => readBudget(inp), [inp]);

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
        {showExample ? <BuExample /> : null}
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className="text-sm text-[var(--foreground)] mb-2">Where do you live?</p>
        <div role="group" aria-label="Where you live" className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {(
            [
              { id: "ew", label: "England or Wales" },
              { id: "scot", label: "Scotland" },
              { id: "ni", label: "Northern Ireland" },
            ] as { id: BuRegion; label: string }[]
          ).map((o) => (
            <button
              key={o.id}
              type="button"
              aria-pressed={inp.region === o.id}
              onClick={() => set("region", o.id)}
              className={`${chipBase} ${inp.region === o.id ? chipOn : chipOff}`}
            >
              {o.label}
            </button>
          ))}
        </div>
        <div className="mt-4">
          <label htmlFor="bu-what" className="block text-sm text-[var(--foreground)] mb-2">
            Anything a creditor should know <span className="text-[var(--muted)]">(optional)</span>
          </label>
          <input
            id="bu-what"
            type="text"
            value={inp.what}
            onChange={(e) => set("what", e.target.value)}
            placeholder="e.g. hours cut in October; single parent, one child"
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

      {inp.region ? (
        <>
          <Lines
            title="What comes in"
            intro="After tax and deductions: what actually lands. Pick how often each is paid; the tool turns it into a month."
            lines={inp.income}
            onChange={(v) => set("income", v)}
            addLabel="Add income"
            idPrefix="in"
          />
          <Lines
            title="What has to go out"
            intro="Ongoing essentials at what they really cost, not what you wish they cost. A statement that looks too thin gets queried. Debts go in the next section."
            lines={inp.spending}
            onChange={(v) => set("spending", v)}
            addLabel="Add spending"
            idPrefix="out"
          />
          <Totals read={read} />
          <div className={card}>
            <p className={eyebrow}>What you owe</p>
            <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
              One row per debt. Arrears on rent, council tax or energy count as debts; the regular bill stays in spending.
            </p>
            <ul className="mt-4 space-y-3">
              {inp.debts.map((d) => (
                <DebtRow
                  key={d.id}
                  d={d}
                  region={inp.region}
                  onChange={(patch) => updateDebt(d.id, patch)}
                  onRemove={() => setInp((prev) => ({ ...prev, debts: prev.debts.filter((x) => x.id !== d.id) }))}
                />
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setInp((prev) => ({ ...prev, debts: [...prev.debts, blankDebt(newId("d"))] }))}
              className={`mt-4 ${action}`}
            >
              + Add a debt
            </button>
          </div>
        </>
      ) : null}

      <AnnounceAnswer message={read ? buHeadline(read) : null} />
      {read ? (
        <ReadBlock inp={inp} read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say where you live and put in at least one amount that comes in.
            The plan appears: what&rsquo;s left after essentials, who gets paid
            first, each creditor&rsquo;s fair share, the statement to attach,
            and the letters.
          </p>
        </div>
      )}
      <ClearCallButton
        storeKey={STORE_KEY}
        onReset={() => {
          setInp(BLANK_BU);
          setCarriedSeed("");
        }}
      />
    </div>
  );
}

function Totals({ read }: { read: BuRead | null }) {
  if (!read) return null;
  return (
    <div className="mt-5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-5">
      <dl className="grid grid-cols-3 gap-2 text-center">
        <div>
          <dt className="text-xs text-[var(--muted)]">In, a month</dt>
          <dd className="mt-1 font-medium tabular-nums text-[var(--foreground)]">{money(Math.round(read.income))}</dd>
        </div>
        <div>
          <dt className="text-xs text-[var(--muted)]">Out, a month</dt>
          <dd className="mt-1 font-medium tabular-nums text-[var(--foreground)]">{money(Math.round(read.spending))}</dd>
        </div>
        <div>
          <dt className="text-xs text-[var(--muted)]">Left</dt>
          <dd className={`mt-1 font-semibold tabular-nums ${read.available < 0 ? "text-[var(--foreground)]" : "text-[var(--accent)]"}`}>
            {read.available < 0 ? "−" : ""}
            {money(Math.abs(Math.round(read.available)))}
          </dd>
        </div>
      </dl>
    </div>
  );
}

/** Where each pound of income goes, to scale: essentials, priority debts, everyone else. */
function Split({ read }: { read: BuRead }) {
  if (read.income <= 0) return null;
  const pct = (n: number) => Math.max(0, Math.min(100, (n / read.income) * 100));
  const ess = pct(read.spending);
  const pri = pct(read.priorityTotal);
  const oth = pct(read.othersTotal);
  const spare = Math.max(0, 100 - ess - pri - oth);
  const segs = [
    { label: "Essentials", value: read.spending, w: ess, cls: "bg-[var(--foreground)]/60" },
    { label: "Priority debts", value: read.priorityTotal, w: pri, cls: "bg-[var(--accent)]" },
    { label: "Everyone else", value: read.othersTotal, w: oth, cls: "bg-[var(--accent)]/45" },
  ].filter((s) => s.value > 0.005);
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>Where each month&rsquo;s money goes</p>
      <div className="mt-3 flex h-4 w-full overflow-hidden rounded bg-[var(--border)]/40" aria-hidden>
        {segs.map((s) => (
          <div key={s.label} className={s.cls} style={{ width: `${s.w}%` }} />
        ))}
        {spare > 0 ? <div style={{ width: `${spare}%` }} /> : null}
      </div>
      <ul className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-1 text-xs text-[var(--muted)]">
        {segs.map((s) => (
          <li key={s.label} className="flex items-center gap-2">
            <span className={`inline-block h-2.5 w-2.5 rounded-sm ${s.cls}`} aria-hidden />
            {s.label}: <span className="tabular-nums text-[var(--foreground)]">{money2(s.value)}</span>
          </li>
        ))}
      </ul>
      {read.spending > read.income ? (
        <p className="mt-2 text-xs text-[var(--muted)]">Essentials alone are more than the income, so the bar is full before any debt.</p>
      ) : null}
    </div>
  );
}

function AllocTable({ title, rows, showShare }: { title: string; rows: BuAlloc[]; showShare: boolean }) {
  if (!rows.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>{title}</p>
      <ul className="mt-3 divide-y divide-[var(--border)]">
        {rows.map((a) => (
          <li key={a.id} className="py-2.5 first:pt-0 last:pb-0">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-sm text-[var(--foreground)]">{allocLabel(a)}</span>
              <span className="text-sm font-semibold tabular-nums text-[var(--foreground)]">
                {a.offer > 0.005 ? `${money2(a.offer)} a month` : "Hold for now"}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-[var(--muted)] leading-relaxed">
              {money(a.owed)} owed
              {showShare && a.share !== null ? ` · ${Math.round(a.share * 1000) / 10}% of the total` : ""}
              {a.asked !== null ? ` · asks ${money(a.asked)}` : a.priority && a.assumed ? " · no ask given, so a year's pace" : ""}
              {a.months !== null ? ` · clear in ${monthsText(a.months)}` : ""}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <tr className={strong ? "font-medium" : ""}>
      <td className="py-1 pr-3 text-[var(--foreground)]">{label}</td>
      <td className="py-1 text-right tabular-nums text-[var(--foreground)] whitespace-nowrap">{value}</td>
    </tr>
  );
}

function StatementBlock({ inp, read, today }: { inp: BuInputs; read: BuRead; today: string }) {
  const [copied, setCopied] = useState("");
  const text = buStatement(inp, read, today);
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow} id="bu-statement">
        Your income and spending statement
      </p>
      <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
        Attach it to every letter. It follows the shape of the Standard Financial Statement creditors use; a free
        adviser can turn it into the official one.
      </p>
      <table aria-labelledby="bu-statement" className="mt-3 w-full text-sm">
        <tbody>
          <tr>
            <th colSpan={2} className="pt-1 pb-1 text-left text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
              Income, a month
            </th>
          </tr>
          {read.incomeLines.map((l, i) => (
            <Row key={`i${i}`} label={l.label} value={money2(l.monthly)} />
          ))}
          <Row label="Total income" value={money2(read.income)} strong />
          <tr>
            <th colSpan={2} className="pt-4 pb-1 text-left text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
              Essential spending, a month
            </th>
          </tr>
          {read.spendingLines.map((l, i) => (
            <Row key={`s${i}`} label={l.label} value={money2(l.monthly)} />
          ))}
          <Row label="Total essential spending" value={money2(read.spending)} strong />
          <tr>
            <td colSpan={2} className="pt-3" />
          </tr>
          <Row label="Left after essential spending" value={`${read.available < 0 ? "−" : ""}${money2(Math.abs(read.available))}`} strong />
        </tbody>
      </table>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
        <button type="button" onClick={async () => setCopied((await copyText(text)) ? "st" : "no")} className={action}>
          {copied === "st" ? "Copied the statement" : "Copy the statement (with the debts) as text"}
        </button>
      </div>
      {copied === "no" ? <p className="mt-2 text-xs text-[var(--muted)]">Couldn&rsquo;t copy. Select the words instead.</p> : null}
    </div>
  );
}

function ReadBlock({ inp, read, today }: { inp: BuInputs; read: BuRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = buRule(read);
  const letters = buLetters(inp, read, today);
  const actions = buActions(inp, read, today);
  const reminders = buReminders(inp, read, today);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The plan</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{buHeadline(read)}</p>
      <p className="mt-4 text-sm text-[var(--foreground)] leading-relaxed">{buBody(inp, read)}</p>

      <Split read={read} />

      {read.checks.length ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>Before you send it</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
            {read.checks.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <AllocTable title="Priority debts: paid first" rows={read.priority} showShare={false} />
      <AllocTable
        title={read.priority.length ? "Everyone else: the same share each" : "Your creditors: the same share each"}
        rows={read.others}
        showShare={read.status === "prorata"}
      />
      {read.status === "prorata" || read.status === "token" ? (
        <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
          Months assume interest and charges are frozen, which the letters ask for. Rounded down to the penny, so the
          shares never add up to more than you have.
        </p>
      ) : null}

      {actions.length ? (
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
                Dates: {reminders.map((r) => `${actDate(r.on)} (${r.title.charAt(0).toLowerCase()}${r.title.slice(1)})`).join("; ")}.
              </p>
              <button type="button" onClick={() => downloadIcs(reminders)} className={`mt-2 ${action}`}>
                Add {reminders.length === 1 ? "it" : "the dates"} to your calendar (.ics)
              </button>
            </div>
          ) : null}
        </div>
      ) : null}

      <StatementBlock inp={inp} read={read} today={today} />

      {letters.length ? (
        <div className="mt-5">
          <p className={eyebrow}>The letters ({letters.length})</p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
            Fill in the bracketed parts, attach the statement, and send them on the same day. Email or a letter keeps a
            dated record; if you phone, follow up in writing.
          </p>
          {letters.map((l) => (
            <details key={l.id} className="mt-3 rounded-lg border border-[var(--border)] p-4 group">
              <summary className="cursor-pointer list-none">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="text-sm font-medium text-[var(--foreground)]">{l.title}</span>
                  <span className="text-xs text-[var(--accent)] group-open:hidden">Show ↓</span>
                  <span className="text-xs text-[var(--accent)] hidden group-open:inline">Hide ↑</span>
                </span>
                <span className="mt-1 block text-xs text-[var(--muted)] leading-relaxed">{l.note}</span>
              </summary>
              <pre className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]">
                {l.text}
              </pre>
              <button
                type="button"
                onClick={async () => setCopied((await copyText(`${l.text}\n\n${buStatement(inp, read, today)}`)) ? l.id : "no")}
                className={`mt-3 ${action}`}
              >
                {copied === l.id ? "Copied, with the statement" : "Copy the letter and statement"}
              </button>
            </details>
          ))}
          {read.others.some((a) => a.kind === "family") ? (
            <p className="mt-3 text-xs text-[var(--muted)] leading-relaxed">
              No letter for family or friends: tell them the plan and their share in person. Paying them first while
              others get less is the kind of thing a creditor or a court can question.
            </p>
          ) : null}
        </div>
      ) : null}

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        Not debt advice. Free, confidential help:{" "}
        {inp.region === "scot"
          ? "Advice Direct Scotland, StepChange and Citizens Advice Scotland"
          : inp.region === "ni"
            ? "Advice NI, StepChange and Citizens Advice"
            : "National Debtline, StepChange and Citizens Advice"}
        . They build the official statement with you, contact creditors on your behalf, and know when a formal
        solution beats a long plan.{inp.region === "ew" ? " In England and Wales they can also apply for Breathing Space (60 days with most interest, charges and collection paused)." : ""}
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
            onClick={async () => setCopied((await copyText(buSummary(inp, read, today))) ? "all" : "no")}
            className={action}
          >
            {copied === "all" ? "Copied the whole plan" : "Copy the whole plan as text"}
          </button>
        </div>
        {copied === "no" ? <p className="mt-2 text-xs text-[var(--muted)]">Couldn&rsquo;t copy. Select the words above instead.</p> : null}
      </div>
      <Handoffs inp={inp} read={read} />
    </div>
  );
}

type Handoff = { href: string; label: string; note: string };

function Handoffs({ inp, read }: { inp: BuInputs; read: BuRead }) {
  const subject = inp.what.trim() || "debts";
  const kinds = new Set([...read.priority, ...read.others].map((a) => a.kind));
  const list: Handoff[] = [];
  if (kinds.has("energy"))
    list.push({
      href: withSubject("/energy", subject),
      label: "Behind on gas or electricity?",
      note: "Some homes can't have a prepayment meter forced in, and there's winter money you may be missing.",
    });
  if (kinds.has("counciltax"))
    list.push({
      href: withSubject("/counciltax", subject),
      label: "Council tax letter?",
      note: "One missed instalment can make the whole year due. This shows the date and the email to stop it.",
    });
  if (kinds.has("fine") || kinds.has("counciltax"))
    list.push({
      href: withSubject("/bailiff", subject),
      label: "A bailiff's letter already?",
      note: "The fees step up at fixed points. This tells you which stage you're at and what it costs to wait.",
    });
  if (read.status === "covered" && read.others.length > 1)
    list.push({
      href: withSubject("/debts", subject),
      label: "Where should the spare go?",
      note: "Runs costliest-first and smallest-first on your own debts and says what the difference costs.",
    });
  list.push({
    href: withSubject("/collector", subject),
    label: "A collector chasing something old?",
    note: "Ask for proof before you add it to the plan; some old debts can't be enforced.",
  });
  list.push({
    href: withSubject("/scam", subject),
    label: "An advert promising to write off your debts?",
    note: "The free services do the same without a fee. Check who's behind it first.",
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
        <Link href="/writing/the-loudest-creditor" className={link}>
          The loudest creditor
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only: same read, fixed case, nothing saved. */
function BuExample() {
  const ex = BU_EXAMPLE;
  const read = readBudget(ex);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
        A worked example — nothing here is saved
      </p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        I&rsquo;m a single parent with a seven-year-old. I take home £1,150 a
        month, get £420 of Universal Credit and Child Benefit every four weeks.
        I missed two council tax instalments in the autumn and I&rsquo;m £300
        behind on electricity. Then there&rsquo;s a card, a loan, an overdraft
        and a catalogue, whose minimums come to £222 a month. The card company
        texts most days, so that&rsquo;s who I&rsquo;d been paying.
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The plan</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{buHeadline(read)}</p>
        <ul className="mt-3 space-y-1 text-sm text-[var(--foreground)]">
          {[...read.priority, ...read.others].map((a) => (
            <li key={a.id} className="flex items-baseline justify-between gap-3">
              <span>{allocLabel(a)}</span>
              <span className="tabular-nums font-medium">{money2(a.offer)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          I sent the council and the electricity supplier their letters first,
          then the four others the same evening, each with the statement.
          The council put me back on instalments instead of sending it to
          bailiffs. Three of the four lenders froze interest. The plan said
          the card would take {read.longest !== null ? monthsText(read.longest) : "years"} at that
          rate, so I rang National Debtline, who are looking at whether
          something more formal would be better.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}money.
      </p>
    </div>
  );
}
