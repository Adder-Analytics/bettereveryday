"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { withSubject } from "../data/carry";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import { moneyInvalid } from "../data/worth";
import {
  BLANK_INSURANCE,
  EIGHT_WEEKS_DAYS,
  actDate,
  addDaysISO,
  complaintLetter,
  insuranceBody,
  insuranceExample,
  insuranceHeadline,
  insuranceRule,
  insuranceSummary,
  ombudsmanText,
  parseInsuranceInputs,
  readInsurance,
  reasonsFor,
  todayISO,
  type Asked,
  type InsuranceInputs,
  type InsuranceRead,
  type Mattered,
  type Outcome,
  type Policy,
  type Reason,
  type Slip,
  type Stage,
} from "../data/insurance";

/**
 * Insurance claim turned down or cut (/insurance)
 *
 * The instrument for the letter that says no, pays a fraction, or voids the
 * policy. Every reason an insurer gives has its own test (CIDRA for "you
 * didn't tell us", the exclusion burden for wear and tear, the ombudsman's
 * three storm questions, prejudice for late notice, section 11 for broken
 * conditions), and most of them are the insurer's to meet. The tool names the
 * test, works out the proportionate payment when the only problem is a careless
 * answer, dates the 8 weeks and the 6 months, and writes the complaint and the
 * ombudsman summary.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/insurance.ts` so it can be checked without a browser.
 */

const STORE_KEY = "insurance:v1";

const inputClass =
  "w-full px-3 py-2 text-base rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors";
const chipBase = "text-sm px-3 py-1.5 rounded-lg border transition-colors cursor-pointer text-left";
const chipOn = "border-[var(--accent)] text-[var(--accent)] font-medium";
const chipOff = "border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]";
const eyebrow = "text-xs font-semibold uppercase tracking-widest text-[var(--muted)]";
const card = "mt-5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6";
const link = "text-[var(--accent)] hover:opacity-70 transition-opacity";
const action = "text-sm font-medium text-[var(--accent)] hover:opacity-70 transition-opacity";

function loadInputs(): InsuranceInputs {
  if (typeof window === "undefined") return BLANK_INSURANCE;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseInsuranceInputs(JSON.parse(raw)) : BLANK_INSURANCE;
  } catch {
    return BLANK_INSURANCE;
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

function allDay(on: string, uid: string, summary: string, body: string): string[] {
  const day = on.replace(/-/g, "");
  const end = addDaysISO(on, 1).replace(/-/g, "");
  return [
    "BEGIN:VEVENT",
    `UID:insurance-${uid}-${on}@bettereveryday`,
    `DTSTAMP:${icsStamp()}`,
    `DTSTART;VALUE=DATE:${day}`,
    `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${icsEscape(summary)}`,
    `DESCRIPTION:${icsEscape(`${body}\n${SITE_URL}/insurance`)}`,
    "END:VEVENT",
  ];
}

/** The dates that matter, as all-day events: the 8 weeks, or the 6 months and a week before. */
function icsEvents(read: InsuranceRead, today: string): string[][] {
  const events: string[][] = [];
  if (read.kind === "complain") {
    const on = addDaysISO(today, EIGHT_WEEKS_DAYS);
    events.push(allDay(on, "8w", "Insurer's 8 weeks end", "No final response yet, or not happy with it? Take the complaint to the Financial Ombudsman Service (free)."));
  } else if (read.kind === "wait" && read.eightWeeks) {
    events.push(allDay(read.eightWeeks, "8w", "Insurer's 8 weeks end", "No final response yet, or not happy with it? Take the complaint to the Financial Ombudsman Service (free)."));
  } else if (read.kind === "ombudsman" && read.fosBy) {
    const before = addDaysISO(read.fosBy, -7);
    if (before >= today) events.push(allDay(before, "fos-1w", "A week left to go to the ombudsman", "Six months from the insurer's final response ends next week. Send the complaint to the Financial Ombudsman Service."));
    events.push(allDay(read.fosBy, "fos", "Last day for the ombudsman", "Six months from the insurer's final response. Refer it to the Financial Ombudsman Service today."));
  }
  return events;
}

function downloadIcs(read: InsuranceRead, today: string): void {
  const events = icsEvents(read, today);
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "Insurance claim")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "insurance-claim-dates.ics";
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

function reasonLabel(r: Reason, policy: Policy): string {
  switch (r) {
    case "misrep":
      if (policy === "travel" || policy === "pet" || policy === "life") return "You didn't tell us something: a medical condition, a past claim";
      if (policy === "car") return "You didn't tell us something: a claim, a conviction, a modification, who drives it";
      return "You didn't tell us something when you bought or renewed";
    case "wear":
      return "Wear and tear, gradual damage, or it was already there";
    case "storm":
      return "It wasn't a storm (or wasn't caused by one)";
    case "late":
      return "You told us too late";
    case "condition":
      return policy === "car"
        ? "You broke a condition: keys left in it, not locked"
        : "You broke a condition: alarm not set, not locked, home empty too long";
    case "underinsured":
      return "You were underinsured: the value you gave was too low";
    case "excluded":
      return "It isn't covered, or it's excluded";
    case "value":
      return policy === "car" ? "The valuation is too low (a write-off)" : "The offer won't cover putting it right";
    case "fraud":
      return "They think it's exaggerated or not genuine";
    case "none":
    default:
      return "No reason given, or I don't understand it";
  }
}

export default function InsuranceClient() {
  const [inp, setInp] = useState<InsuranceInputs>(BLANK_INSURANCE);
  const [hydrated, setHydrated] = useState(false);
  const [showExample, setShowExample] = useState(false);
  const [today] = useState(() => todayISO());

  useEffect(() => {
    /* eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from browser storage on mount. */
    setInp(loadInputs());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(inp));
    } catch {
      /* storage full or blocked: the tool still works, just won't persist */
    }
  }, [inp, hydrated]);

  const set = <K extends keyof InsuranceInputs>(k: K, v: InsuranceInputs[K]) =>
    setInp((prev) => ({ ...prev, [k]: v }));

  const read = useMemo(() => readInsurance(inp, today), [inp, today]);
  const reasons = reasonsFor(inp.policy, inp.outcome);
  const r = inp.outcome === "delay" ? "" : inp.reason;
  const misrepLike = r === "misrep" || r === "underinsured";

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
        {showExample ? <InsuranceExample today={today} /> : null}
      </div>

      {/* ---- The claim ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>The claim</p>
        <p className="mt-3 text-sm text-[var(--foreground)] mb-2">What kind of insurance?</p>
        <Chips<Policy>
          label="Kind of insurance"
          value={inp.policy}
          onPick={(v) => set("policy", v)}
          options={[
            { id: "home", label: "Home: buildings or contents" },
            { id: "car", label: "Car or van" },
            { id: "travel", label: "Travel" },
            { id: "pet", label: "Pet" },
            { id: "gadget", label: "Phone or gadget" },
            { id: "life", label: "Life, critical illness or income protection" },
            { id: "other", label: "Something else" },
          ]}
        />
        <p className="mt-5 text-sm text-[var(--foreground)] mb-2">What has the insurer done?</p>
        <Chips<Outcome>
          label="What the insurer has done"
          value={inp.outcome}
          onPick={(v) => set("outcome", v)}
          cols={1}
          options={[
            { id: "declined", label: "Turned the claim down" },
            { id: "voided", label: "Turned it down and cancelled or voided the policy" },
            { id: "cut", label: "Offered or paid less than it will cost" },
            { id: "delay", label: "Nothing: it's taking months, and no decision" },
          ]}
        />
        <label htmlFor="ins-what" className="block mt-5 text-sm text-[var(--foreground)] mb-2">
          What was the claim for? <span className="text-[var(--muted)]">(optional)</span>
        </label>
        <input
          id="ins-what"
          type="text"
          value={inp.what}
          onChange={(e) => set("what", e.target.value)}
          placeholder="e.g. the burglary, the leak in the bathroom, the cancelled holiday"
          className={inputClass}
        />
        <label htmlFor="ins-insurer" className="block mt-4 text-sm text-[var(--foreground)] mb-2">
          The insurer&rsquo;s name <span className="text-[var(--muted)]">(optional)</span>
        </label>
        <input
          id="ins-insurer"
          type="text"
          value={inp.insurer}
          onChange={(e) => set("insurer", e.target.value)}
          placeholder="As it appears on the letter"
          className={inputClass}
        />
      </div>

      {/* ---- Their reason ---- */}
      {inp.policy && inp.outcome && inp.outcome !== "delay" ? (
        <div className={card}>
          <p className={eyebrow}>Their reason</p>
          <p className="mt-3 text-sm text-[var(--foreground)] mb-2">What reason did they give?</p>
          <Chips<Reason>
            label="The reason they gave"
            value={reasons.includes(inp.reason) ? inp.reason : ""}
            onPick={(v) => set("reason", v)}
            cols={1}
            options={reasons.map((id) => ({ id, label: reasonLabel(id, inp.policy) }))}
          />

          {misrepLike ? (
            <>
              <p className="mt-5 text-sm text-[var(--foreground)] mb-2">
                {r === "underinsured"
                  ? "When you gave the value, how were you asked?"
                  : "When you bought or renewed, were you asked about it?"}
              </p>
              <Chips<Asked>
                label="How the question was asked"
                value={inp.asked}
                onPick={(v) => set("asked", v)}
                cols={1}
                options={[
                  { id: "clear", label: "Yes, a clear question, and I got it wrong" },
                  { id: "vague", label: "Sort of: the question was vague or confusing" },
                  { id: "notasked", label: "No, I don't think it was asked" },
                ]}
              />
              <p className="mt-5 text-sm text-[var(--foreground)] mb-2">Be honest with yourself here: it changes the law that applies.</p>
              <Chips<Slip>
                label="Your state of mind"
                value={inp.slip}
                onPick={(v) => set("slip", v)}
                cols={1}
                options={[
                  { id: "honest", label: "An honest mistake: I forgot, misread it, or didn't know" },
                  { id: "knew", label: "I knew the answer wasn't right" },
                ]}
              />
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ins-premium" className="block text-sm text-[var(--foreground)] mb-2">
                    Premium you paid <span className="text-[var(--muted)]">(a year)</span>
                  </label>
                  <input
                    id="ins-premium"
                    type="text"
                    inputMode="decimal"
                    value={inp.premium}
                    onChange={(e) => set("premium", e.target.value)}
                    placeholder="e.g. £240"
                    aria-invalid={moneyInvalid(inp.premium)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="ins-higher" className="block text-sm text-[var(--foreground)] mb-2">
                    Premium they say they&rsquo;d have charged
                  </label>
                  <input
                    id="ins-higher"
                    type="text"
                    inputMode="decimal"
                    value={inp.higher}
                    onChange={(e) => set("higher", e.target.value)}
                    placeholder="If they've said"
                    aria-invalid={moneyInvalid(inp.higher)}
                    className={inputClass}
                  />
                </div>
              </div>
              <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">
                If they haven&rsquo;t said, leave it: the letter asks them. With both figures, the tool works out the proportionate payment.
              </p>
            </>
          ) : null}

          {r === "condition" ? (
            <>
              <p className="mt-5 text-sm text-[var(--foreground)] mb-2">
                Could keeping to that condition have stopped this loss?
              </p>
              <Chips<Mattered>
                label="Could the condition have mattered"
                value={inp.mattered}
                onPick={(v) => set("mattered", v)}
                cols={1}
                options={[
                  { id: "no", label: "No: it's about something else (an alarm, and this was a flood)" },
                  { id: "yes", label: "Yes, probably: it's how it happened" },
                  { id: "unsure", label: "I'm not sure" },
                ]}
              />
            </>
          ) : null}
        </div>
      ) : null}

      {/* ---- The money and the dates ---- */}
      {inp.policy && inp.outcome ? (
        <div className={card}>
          <p className={eyebrow}>The money</p>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ins-claim" className="block text-sm text-[var(--foreground)] mb-2">
                What you claimed <span className="text-[var(--muted)]">(optional)</span>
              </label>
              <input
                id="ins-claim"
                type="text"
                inputMode="decimal"
                value={inp.claim}
                onChange={(e) => set("claim", e.target.value)}
                placeholder="e.g. £4,200"
                aria-invalid={moneyInvalid(inp.claim)}
                className={inputClass}
              />
            </div>
            {inp.outcome === "cut" ? (
              <div>
                <label htmlFor="ins-offered" className="block text-sm text-[var(--foreground)] mb-2">
                  What they&rsquo;ve offered
                </label>
                <input
                  id="ins-offered"
                  type="text"
                  inputMode="decimal"
                  value={inp.offered}
                  onChange={(e) => set("offered", e.target.value)}
                  placeholder="e.g. £2,100"
                  aria-invalid={moneyInvalid(inp.offered)}
                  className={inputClass}
                />
              </div>
            ) : null}
          </div>
          {[inp.claim, inp.offered].some(moneyInvalid) ? (
            <p className="mt-1.5 text-xs text-[var(--muted)]">Couldn&rsquo;t read that as an amount. Try something like £4,200.</p>
          ) : null}
          <label htmlFor="ins-claimed" className="block mt-5 text-sm text-[var(--foreground)] mb-2">
            When did you claim? <span className="text-[var(--muted)]">(optional)</span>
          </label>
          <input
            id="ins-claimed"
            type="date"
            value={inp.claimedOn}
            max={today}
            onChange={(e) => set("claimedOn", e.target.value)}
            className={`${inputClass} sm:max-w-[14rem]`}
          />
        </div>
      ) : null}

      {inp.policy && inp.outcome ? (
        <div className={card}>
          <p className={eyebrow}>Where it&rsquo;s got to</p>
          <p className="mt-3 text-sm text-[var(--foreground)] mb-2">Have you made a formal complaint?</p>
          <Chips<Stage>
            label="Where the complaint has got to"
            value={inp.stage}
            onPick={(v) => set("stage", v)}
            cols={1}
            options={[
              { id: "none", label: "Not yet: I've only had the decision, or been told on the phone" },
              { id: "complained", label: "Yes, and I'm waiting for their answer" },
              { id: "final", label: "Yes, and I've had a \"final response\" letter" },
            ]}
          />
          {inp.stage === "complained" || inp.stage === "final" ? (
            <>
              <label htmlFor="ins-complained" className="block mt-4 text-sm text-[var(--foreground)] mb-2">
                When did you complain?
              </label>
              <input
                id="ins-complained"
                type="date"
                value={inp.complainedOn}
                max={today}
                onChange={(e) => set("complainedOn", e.target.value)}
                className={`${inputClass} sm:max-w-[14rem]`}
              />
            </>
          ) : null}
          {inp.stage === "final" ? (
            <>
              <label htmlFor="ins-final" className="block mt-4 text-sm text-[var(--foreground)] mb-2">
                Date on the final response
              </label>
              <input
                id="ins-final"
                type="date"
                value={inp.finalOn}
                max={today}
                onChange={(e) => set("finalOn", e.target.value)}
                className={`${inputClass} sm:max-w-[14rem]`}
              />
              <button
                type="button"
                aria-pressed={!inp.finalMentions6}
                onClick={() => set("finalMentions6", !inp.finalMentions6)}
                className={`mt-4 w-full ${chipBase} ${!inp.finalMentions6 ? chipOn : chipOff}`}
              >
                <span aria-hidden="true">{!inp.finalMentions6 ? "✓ " : ""}</span>
                It doesn&rsquo;t mention the ombudsman or the six months
              </button>
            </>
          ) : null}
        </div>
      ) : null}

      <AnnounceAnswer message={read ? insuranceHeadline(inp, read) : null} />
      {read ? (
        <ReadBlock inp={inp} read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Say what kind of insurance, what they did, the reason they gave and whether you&rsquo;ve complained, and the
            read appears: the test the reason has to meet, who has to prove it, the dates, and the letters.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_INSURANCE)} />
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
      <pre
        aria-labelledby={id}
        className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]"
      >
        {text}
      </pre>
      <button type="button" onClick={onCopy} className={`mt-3 ${action}`}>
        {copied ? "Copied" : "Copy the text"}
      </button>
    </div>
  );
}

const STRENGTH: Record<InsuranceRead["strength"], string> = {
  strong: "On what you've said, their reason looks weak against this test.",
  arguable: "This one turns on the evidence. Worth complaining.",
  uphill: "On what you've said, this is uphill for you. Still ask for the evidence.",
};

function ReadBlock({ inp, read, today }: { inp: InsuranceInputs; read: InsuranceRead; today: string }) {
  const [copied, setCopied] = useState<"" | "letter" | "fos" | "line" | "all" | "no">("");
  const rule = insuranceRule();
  const letter = complaintLetter(inp, read, today);
  const fos = ombudsmanText(inp, read);
  const events = icsEvents(read, today);
  const onusLine =
    read.onus === "insurer" ? "Who has to prove it: the insurer." : read.onus === "you" ? "Who has to show it: you." : "Who has to show what: both of you.";
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{insuranceHeadline(inp, read)}</p>
      <p className="mt-4 text-sm text-[var(--foreground)] leading-relaxed">{insuranceBody(inp, read)}</p>

      {read.tiles.length ? (
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {read.tiles.map((t) => (
            <div key={t.label} className="rounded-lg border border-[var(--border)] p-3">
              <p className="text-xs text-[var(--muted)]">{t.label}</p>
              <p className="mt-1 text-lg font-semibold tracking-tight text-[var(--foreground)]">{t.value}</p>
              <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">{t.note}</p>
            </div>
          ))}
        </div>
      ) : null}

      <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
        <p className={eyebrow}>{read.testName}</p>
        <ol className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-decimal pl-5">
          {read.test.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-[var(--foreground)]">
          <span className="font-medium">{onusLine}</span> <span className="text-[var(--muted)]">{STRENGTH[read.strength]}</span>
        </p>
      </div>

      {read.checks.length ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>Weak points, honestly</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--muted)] leading-relaxed list-disc pl-5">
            {read.checks.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
        <p className={eyebrow}>What to do</p>
        <ol className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-decimal pl-5">
          {read.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        {events.length ? (
          <button type="button" onClick={() => downloadIcs(read, today)} className={`mt-3 ${action}`}>
            Add the {read.kind === "ombudsman" ? "ombudsman deadline" : "8-week date"} to your calendar (.ics)
          </button>
        ) : null}
      </div>

      {fos ? (
        <MessageBox
          id="ins-fos"
          title="For the ombudsman's complaint form"
          note={`Paste it into the form at financial-ombudsman.org.uk, or read from it on the phone. Fill in the square brackets, and attach the final response, the policy wording and your evidence.${read.fosBy ? ` By ${actDate(read.fosBy)}.` : ""}`}
          text={fos}
          copied={copied === "fos"}
          onCopy={async () => setCopied((await copyText(fos)) ? "fos" : "no")}
        />
      ) : null}

      <MessageBox
        id="ins-letter"
        title={read.kind === "complain" ? "Your complaint to the insurer" : read.kind === "wait" ? "The complaint you sent, or should have" : "Your complaint, if you haven't put it in writing"}
        note="Fill in the square brackets. Keep it calm and specific: the reason they gave, the test, what you want. Send it by email or their complaints form so it's dated, and keep a copy."
        text={letter}
        copied={copied === "letter"}
        onCopy={async () => setCopied((await copyText(letter)) ? "letter" : "no")}
      />

      <Ladder read={read} />

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        UK law, for policies you hold as a consumer; not legal advice. The ombudsman is free and decides what&rsquo;s
        fair and reasonable, which can be more than the small print. Claims companies charge a share of what you get
        for the same form. For a business policy, a large or complex claim, or an allegation of fraud, get advice
        (Citizens Advice, or a solicitor).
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
            onClick={async () => setCopied((await copyText(insuranceSummary(inp, read))) ? "all" : "no")}
            className={action}
          >
            {copied === "all" ? "Copied the whole plan" : "Copy the whole plan as text"}
          </button>
        </div>
        {copied === "no" ? (
          <p className="mt-2 text-xs text-[var(--muted)]">Couldn&rsquo;t copy. Select the words above instead.</p>
        ) : null}
      </div>
      <Handoffs inp={inp} />
    </div>
  );
}

function Ladder({ read }: { read: InsuranceRead }) {
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>The ladder, decided in advance</p>
      <ol className="mt-3 space-y-3 text-sm leading-relaxed">
        {read.rungs.map((r, i) => (
          <li key={r.id} className={`pl-3 border-l-2 ${r.now ? "border-[var(--accent)]" : "border-[var(--border)]"}`}>
            <p className={r.now ? "font-medium text-[var(--accent)]" : "font-medium text-[var(--foreground)]"}>
              {i + 1}. {r.head}
              {r.now ? " ← you're here" : ""}
            </p>
            <p className="mt-1 text-[var(--muted)]">{r.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

type Handoff = { href: string; label: string; note: string };

function Handoffs({ inp }: { inp: InsuranceInputs }) {
  const list: Handoff[] = [];
  if (inp.policy === "travel") {
    list.push({
      href: "/flight",
      label: "If a flight was cancelled or delayed",
      note: "The airline may owe you first, under the UK's flight compensation rules, whatever the travel insurer says.",
    });
  }
  if (inp.policy === "gadget") {
    list.push({
      href: withSubject("/refund", inp.what),
      label: "If it's a fault, not an accident",
      note: "The shop owes a repair, replacement or refund under the Consumer Rights Act for up to six years, before any insurance.",
    });
  }
  if (inp.policy === "home" && (inp.reason === "wear" || inp.reason === "storm")) {
    list.push({
      href: "/repairs",
      label: "If you rent",
      note: "Damage to the building is usually the landlord's to repair, whatever their insurer decides.",
    });
  }
  list.push({
    href: withSubject("/cover", "the renewal"),
    label: "At the next renewal",
    note: "Insure the losses you couldn't absorb, carry the ones you could, and answer every question as if it will be checked after a claim. It will be.",
  });
  list.push({
    href: withSubject("/rule", "insurance claims"),
    label: "Make it a standing rule",
    note: "Any no from a firm: ask for the reason and the evidence in writing, complain once, and diarise the 8 weeks.",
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
        <Link href="/writing/careless-is-not-lying" className={link}>
          Careless Is Not Lying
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
function InsuranceExample({ today }: { today: string }) {
  const ex = insuranceExample(today);
  const read = readInsurance(ex, today);
  if (!read) return null;
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
        A worked example — nothing here is saved
      </p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Jo&rsquo;s flat was burgled: a laptop, a bike and a ring, £4,200. The insurer checked a claims database and
        found a £350 claim for a broken phone three years earlier. Jo had answered &ldquo;no&rdquo; to &ldquo;any
        claims in the last five years?&rdquo;, having simply forgotten. The insurer refused the claim, voided the
        policy, and its final response said it would have charged £312 instead of £240.
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{insuranceHeadline(ex, read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          A forgotten phone claim is careless, not deliberate, and the insurer&rsquo;s own figure says it would still
          have insured Jo, just for more. So the law fixes the answer: {read.share !== null ? `${Math.round(read.share * 1000) / 10}%` : "a proportion"}{" "}
          of the claim (£240 ÷ £312), and the policy carries on. Jo sent the ombudsman the final response, the
          insurer&rsquo;s own premium figure and the sum, well inside the six months
          {read.fosBy ? ` (by ${actDate(read.fosBy)})` : ""}.
        </p>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}claim.
      </p>
    </div>
  );
}
