"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import { moneyInvalid } from "../data/worth";
import {
  BLANK_UNLOCKS,
  CLOCKS,
  HEALTHY_START_LIMIT,
  NHS_LIMIT,
  NHS_LIMIT_HIGH,
  checksOf,
  isGot,
  isISODate,
  keysBy,
  letterDate,
  messagesOf,
  money,
  parseUnlockInputs,
  readUnlocks,
  remindersOf,
  tilesOf,
  todayISO,
  unlockBody,
  unlockExample,
  unlockHeadline,
  unlockRule,
  unlockSummary,
  type DateLine,
  type Key,
  type Nation,
  type Status,
  type UnlockInputs,
  type UnlockRead,
  type Varies,
  type YesNo,
} from "../data/unlocks";

/**
 * What Universal Credit unlocks (/unlocks)
 *
 * Lists what a UC claim opens (school meals, Healthy Start, NHS costs, the Warm
 * Home Discount, social tariffs, Help to Save, childcare, the Scottish
 * payments), sorted by the clock each runs on, with a value where it can be
 * counted, a "have it" toggle, the near-misses, the dates and the messages.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/unlocks.ts` so it can be checked without a browser.
 */

const STORE_KEY = "unlocks:v1";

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

function loadInputs(): UnlockInputs {
  if (typeof window === "undefined") return BLANK_UNLOCKS;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseUnlockInputs(JSON.parse(raw)) : BLANK_UNLOCKS;
  } catch {
    return BLANK_UNLOCKS;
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
        `UID:unlocks-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/unlocks`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "What Universal Credit unlocks")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "universal-credit-unlocks.ics";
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
  cols?: 1 | 2 | 3 | 4;
}) {
  const grid =
    cols === 4
      ? "grid-cols-1 sm:grid-cols-4"
      : cols === 3
        ? "grid-cols-1 sm:grid-cols-3"
        : cols === 2
          ? "grid-cols-1 sm:grid-cols-2"
          : "grid-cols-1";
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
  money: isMoney = true,
  type = "text",
}: {
  id: string;
  label: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  hint?: React.ReactNode;
  money?: boolean;
  type?: "text" | "date";
}) {
  const bad = isMoney && moneyInvalid(value);
  return (
    <div className="mt-5">
      <label htmlFor={id} className="block text-sm text-[var(--foreground)] mb-2">
        {label}
      </label>
      <input
        id={id}
        type={type}
        inputMode={isMoney ? "decimal" : undefined}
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

export default function UnlocksClient() {
  const [inp, setInp] = useState<UnlockInputs>(BLANK_UNLOCKS);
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

  const set = <K extends keyof UnlockInputs>(k: K, v: UnlockInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const toggleGot = (id: string) =>
    setInp((prev) => ({ ...prev, got: prev.got.includes(id) ? prev.got.filter((g) => g !== id) : [...prev.got, id] }));
  const read = useMemo(() => readUnlocks(inp, today), [inp, today]);
  const not = inp.status === "not";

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
        {showExample ? <UnlocksExample today={today} /> : null}
      </div>

      {/* ---- The claim ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>The claim</p>
        <Question>Where do you live?</Question>
        <Chips<Nation>
          label="Where"
          value={inp.nation}
          onPick={(v) => set("nation", v)}
          cols={4}
          options={[
            { id: "england", label: "England" },
            { id: "wales", label: "Wales" },
            { id: "scotland", label: "Scotland" },
            { id: "ni", label: "Northern Ireland" },
          ]}
        />

        <Question>Are you on Universal Credit?</Question>
        <Chips<Status>
          label="Universal Credit"
          value={inp.status}
          onPick={(v) => set("status", v)}
          cols={1}
          options={[
            { id: "on", label: "Yes, it's being paid" },
            { id: "waiting", label: "I've claimed, and I'm waiting for the first payment" },
            { id: "not", label: "No, but I might get a small amount" },
          ]}
        />
        {not ? (
          <p className={hintCls}>
            The tool shows what a claim of any size would open. For the award itself, use an independent benefits
            calculator (Turn2us, entitledto or Policy in Practice&rsquo;s). Over State Pension age?{" "}
            <Link href="/pensioncredit" className={link}>
              Pension Credit
            </Link>{" "}
            is the key there.
          </p>
        ) : null}

        <TextField
          id="ul-earn"
          label={not ? "Take-home pay from work, a month, for you and any partner" : "Take-home pay from work on your last statement"}
          value={inp.earnings}
          onChange={(v) => set("earnings", v)}
          placeholder="£390"
          hint={
            not
              ? "After tax and National Insurance. Put 0 if nobody works."
              : "The \"take-home pay\" line on your Universal Credit statement, for you and any partner together. Put 0 if nobody works. Several of the lines are monthly, and this is the figure they check."
          }
        />

        <Question>Does your take-home pay change from month to month?</Question>
        <Chips<Varies>
          label="Pay changes"
          value={inp.varies}
          onPick={(v) => set("varies", v)}
          options={[
            { id: "steady", label: "No, about the same" },
            { id: "varies", label: "Yes, it moves" },
          ]}
        />
        {inp.varies === "varies" ? (
          <TextField
            id="ul-high"
            label={<>And in a high month, about how much? {optional}</>}
            value={inp.highMonth}
            onChange={(v) => set("highMonth", v)}
            placeholder="£700"
            hint="Extra shifts, a five-week month, or two paydays landing in one assessment period. The keys that check each month can open and close with it."
          />
        ) : null}
      </div>

      <div className={card}>
        <p className={eyebrow}>The household</p>
        <TextField
          id="ul-ages"
          label={<>Children&rsquo;s ages {optional}</>}
          value={inp.ages}
          onChange={(v) => set("ages", v)}
          placeholder="0, 8"
          money={false}
          hint="In years, separated by commas. Put 0 for a baby under one. Only children on your claim."
        />
        <TextField
          id="ul-due"
          label={<>Expecting a baby? The due date {optional}</>}
          value={inp.due}
          onChange={(v) => set("due", v)}
          placeholder=""
          money={false}
          type="date"
          hint="For Healthy Start and the one-off baby grant, whose windows open in pregnancy."
        />

        <Question>Does anyone on the claim have limited capability for work?</Question>
        <Chips<YesNo>
          label="Limited capability for work"
          value={inp.lcw}
          onPick={(v) => set("lcw", v)}
          options={[
            { id: "no", label: "No" },
            { id: "yes", label: "Yes (LCW or LCWRA)" },
          ]}
        />
        <p className={hintCls}>From a work capability assessment. It raises the NHS line and can bring Cold Weather Payments.</p>

        {inp.ages.trim() ? (
          <>
            <Question>Does the award include a disabled child element?</Question>
            <Chips<YesNo>
              label="Disabled child element"
              value={inp.disabledChild}
              onPick={(v) => set("disabledChild", v)}
              options={[
                { id: "no", label: "No" },
                { id: "yes", label: "Yes" },
              ]}
            />
            <p className={hintCls}>
              Added when a child gets Disability Living Allowance (or Child Disability Payment in Scotland).
            </p>
          </>
        ) : null}
      </div>

      <div className={card}>
        <p className={eyebrow}>Bills</p>
        {inp.nation !== "ni" ? (
          <>
            <Question>Is the electricity bill in your name, or your partner&rsquo;s?</Question>
            <Chips<YesNo>
              label="Electricity bill"
              value={inp.billName}
              onPick={(v) => set("billName", v)}
              options={[
                { id: "yes", label: "Yes" },
                { id: "no", label: "No (a landlord, a parent, a housemate)" },
              ]}
            />
          </>
        ) : null}
        <TextField
          id="ul-bb"
          label={<>Broadband, a month {optional}</>}
          value={inp.broadband}
          onChange={(v) => set("broadband", v)}
          placeholder="£38"
          hint="What you pay now, to price the social tariff against it."
        />
        {inp.nation === "england" ? (
          <TextField
            id="ul-items"
            label={<>Prescription items a month {optional}</>}
            value={inp.items}
            onChange={(v) => set("items", v)}
            placeholder="1"
            hint="Each item is £9.90 in England. Prescriptions are already free in Wales, Scotland and Northern Ireland."
          />
        ) : null}
      </div>

      <AnnounceAnswer message={read ? unlockHeadline(read) : null} />
      {read ? (
        <ReadBlock read={read} inp={inp} today={today} onToggle={toggleGot} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say where you live, whether you&rsquo;re on Universal Credit, and the take-home pay. The read appears: what
            the claim opens, what each is worth, which ones you have to ask for, and which follow the month (the NHS line
            is {money(NHS_LIMIT)}, or {money(NHS_LIMIT_HIGH)}{" "}with children; Healthy Start&rsquo;s is{" "}
            {money(HEALTHY_START_LIMIT)}).
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_UNLOCKS)} />
    </div>
  );
}

function Tiles({ read }: { read: UnlockRead }) {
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

function fitTag(k: Key): string | null {
  if (k.fit === "near") return "Just over the line";
  if (k.fit === "depends") return "Depends on the month";
  if (k.auto) return "Automatic";
  return null;
}

function KeyRow({ k, got, onToggle, readOnly }: { k: Key; got: boolean; onToggle?: (id: string) => void; readOnly?: boolean }) {
  const tag = fitTag(k);
  const near = k.fit === "near";
  return (
    <li className="py-3">
      <div className="flex items-baseline justify-between gap-4">
        <span className={`text-sm font-medium ${near || got ? "text-[var(--muted)]" : "text-[var(--foreground)]"}`}>
          {k.label}
          {tag ? (
            <span className="ml-2 align-middle text-[0.7rem] font-normal uppercase tracking-wider text-[var(--muted)]">
              {tag}
            </span>
          ) : null}
        </span>
        <span className="shrink-0 text-sm font-medium tabular-nums text-[var(--foreground)]">
          {k.value && !near ? `${money(k.value)}/yr` : "—"}
        </span>
      </div>
      <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">{k.valueNote}</p>
      <p className="mt-1.5 text-sm text-[var(--foreground)] leading-relaxed">{k.how}</p>
      <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">{k.why}</p>
      {!readOnly && !near && onToggle ? (
        <button
          type="button"
          aria-pressed={got}
          onClick={() => onToggle(k.id)}
          className={`mt-2 ${chipBase} ${got ? chipOn : chipOff}`}
        >
          {got ? "✓ I have this" : "I already have this"}
        </button>
      ) : null}
    </li>
  );
}

function KeyList({
  read,
  inp,
  onToggle,
  readOnly,
}: {
  read: UnlockRead;
  inp: UnlockInputs;
  onToggle?: (id: string) => void;
  readOnly?: boolean;
}) {
  return (
    <>
      {CLOCKS.map((c) => {
        const ks = keysBy(read, c.id);
        if (!ks.length) return null;
        return (
          <div key={c.id} className="mt-5 rounded-lg border border-[var(--border)] p-4">
            <p className={eyebrow}>{c.title}</p>
            <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">{c.blurb}</p>
            <ul className="mt-2 divide-y divide-[var(--border)]">
              {ks.map((k) => (
                <KeyRow key={k.id} k={k} got={isGot(inp, k.id)} onToggle={onToggle} readOnly={readOnly} />
              ))}
            </ul>
          </div>
        );
      })}
    </>
  );
}

function ReadBlock({
  read,
  inp,
  today,
  onToggle,
}: {
  read: UnlockRead;
  inp: UnlockInputs;
  today: string;
  onToggle: (id: string) => void;
}) {
  const [copied, setCopied] = useState("");
  const rule = unlockRule(read);
  const msgs = messagesOf(read, inp);
  const reminders = remindersOf(read, today);
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{unlockHeadline(read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{unlockBody(read)}</p>

      <Tiles read={read} />
      <KeyList read={read} inp={inp} onToggle={onToggle} />

      <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
        <p className={eyebrow}>Worth knowing</p>
        <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
          {checksOf(read).map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>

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
          <p className={eyebrow} id={`ul-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre
            aria-labelledby={`ul-msg-${m.id}`}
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
        2026/27 figures, from what you entered. Each scheme makes its own decision, and some figures (Scotland&rsquo;s
        and Northern Ireland&rsquo;s school meal lines, the value of a meal) are estimates to check. Citizens Advice,
        Turn2us and your council&rsquo;s welfare rights team can do a full benefits check for free.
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
            onClick={async () => setCopied((await copyText(unlockSummary(read, inp, today))) ? "all" : "no")}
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
      href: "/healthcosts",
      label: "A penalty letter for a prescription, or not sure the box is true?",
      note: "What you pay, the earnings line month by month, whether a prepayment certificate pays, and the letter.",
    },
    {
      href: "/uc",
      label: "One month's payment dropped by hundreds?",
      note: "Two paydays in one assessment period. See which months drop, and whether the extra shift is worth it.",
    },
    {
      href: "/childcare",
      label: "Paying a nursery or childminder?",
      note: "The funded hours, Tax-Free Childcare and the codes that expire.",
    },
    {
      href: "/baby",
      label: "A baby on the way?",
      note: "Maternity and paternity pay are decided by a week months before the due date.",
    },
    {
      href: "/counciltax",
      label: "Behind on council tax?",
      note: "The discounts, the reduction, and the instalments to keep.",
    },
    {
      href: "/budget",
      label: "More bills than money?",
      note: "Who comes first, and what to offer the rest.",
    },
    {
      href: "/challenge",
      label: "Refused something you think you qualify for?",
      note: "A decision is a first draft: ask for it to be looked at again.",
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
        <Link href="/writing/every-key-has-its-own-clock" className={link}>
          Every key has its own clock
        </Link>
        {" "}and{" "}
        <Link href="/writing/the-key-not-the-coin" className={link}>
          The key, not the coin
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function UnlocksExample({ today }: { today: string }) {
  const inp = unlockExample();
  const read = readUnlocks(inp, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Robin lives in England with two children, a baby of eight months and an eight-year-old, and works part-time in a
        care home. The last Universal Credit statement showed £390 of take-home pay; in a month with extra shifts it&rsquo;s
        about £700. Broadband is £38 a month, there&rsquo;s an inhaler on prescription every month, and the electricity
        is in Robin&rsquo;s name. &ldquo;The award&rsquo;s only a few hundred,&rdquo; Robin says. &ldquo;I don&rsquo;t
        think there&rsquo;s anything else.&rdquo;
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{unlockHeadline(read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          The eight-year-old gets free school meals now that every Universal Credit family in England does, about £494 a
          year, but only once Robin applies. The baby brings a Healthy Start card worth £9.30 a week, because £390 is under
          the £408 line. Moving to the broadband provider&rsquo;s social tariff saves about £216 a year, and Help to Save
          adds £300 a year for £50 a month put by. The £150 Warm Home Discount is automatic, and free prescriptions need
          only the right box ticked.
        </p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          The catch is the clocks. In a £700 month Robin is over the Healthy Start line (it&rsquo;s re-checked) and over
          the £7,400-a-year line that brings free holiday clubs, though the school meals stay. The prescription line, with
          children, is £935, so the box is safe in both months. So Robin asks once this week for the keys that keep going (school meals, broadband, Help to
          Save, water, council tax), applies for Healthy Start knowing it follows the statement, and keeps one habit:
          look at the latest statement before ticking any box.
        </p>
      </div>
      <KeyList read={read} inp={inp} readOnly />
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}figures.
      </p>
    </div>
  );
}
