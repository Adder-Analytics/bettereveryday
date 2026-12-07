"use client";

import ClearCallButton from "../components/ClearCallButton";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnounceAnswer from "../components/AnnounceAnswer";
import { SITE_URL, icsEscape, icsStamp, wrapCalendar } from "../data/ics";
import {
  BLANK_DLA,
  CARE_HIGHEST,
  CARE_LOWEST,
  MOB_HIGHER,
  NEEDS,
  checksOf,
  dlaBody,
  dlaExample,
  dlaHeadline,
  dlaRule,
  dlaSummary,
  draftsOf,
  formRules,
  isISODate,
  keepList,
  letterDate,
  messagesOf,
  money,
  parseDlaInputs,
  pounds2,
  readDla,
  remindersOf,
  tilesOf,
  todayISO,
  type Band,
  type Carer,
  type Current,
  type DateLine,
  type DayFreq,
  type DlaInputs,
  type DlaRead,
  type Duration,
  type Earns,
  type NeedId,
  type Night,
  type Outdoors,
  type Uc,
  type Walking,
  type Where,
} from "../data/dla";

/**
 * DLA for a child: could they get it, and what do you write? (/dla)
 *
 * Asks the child's age first, then what actually happens (which areas need
 * extra help, how often by day, what happens at night, walking and safety
 * outdoors), reads which care and mobility rates that points to, counts what
 * an award opens, and drafts each answer for the form as a comparison with an
 * ordinary child of the same age. Dates the claim from the call for the form.
 *
 * Nothing here is sent anywhere. Inputs persist in the browser. The logic lives
 * in `app/data/dla.ts` so it can be checked without a browser.
 */

const STORE_KEY = "dla:v1";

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

function loadInputs(): DlaInputs {
  if (typeof window === "undefined") return BLANK_DLA;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? parseDlaInputs(JSON.parse(raw)) : BLANK_DLA;
  } catch {
    return BLANK_DLA;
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
        `UID:dla-${todayISO()}-${r.on}-${i}@bettereveryday`,
        `DTSTAMP:${icsStamp()}`,
        `DTSTART;VALUE=DATE:${day}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${icsEscape(r.title)}`,
        `DESCRIPTION:${icsEscape(`${r.body}\n${SITE_URL}/dla`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(r.title)}`,
        "END:VALARM",
        "END:VEVENT",
      ];
    });
  if (!events.length) return;
  const blob = new Blob([wrapCalendar(events, "DLA for a child")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "dla-dates.ics";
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

function Question({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 text-sm text-[var(--foreground)] mb-2">{children}</p>;
}

const optional = <span className="text-[var(--muted)]">(optional)</span>;

type AgeBand = Exclude<Band, "" | "16">;

export default function DlaClient() {
  const [inp, setInp] = useState<DlaInputs>(BLANK_DLA);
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

  const set = <K extends keyof DlaInputs>(k: K, v: DlaInputs[K]) => setInp((prev) => ({ ...prev, [k]: v }));
  const toggleNeed = (id: NeedId) =>
    setInp((prev) => ({
      ...prev,
      needs: prev.needs.includes(id) ? prev.needs.filter((n) => n !== id) : NEEDS.map((n) => n.id).filter((n) => n === id || prev.needs.includes(n)),
    }));
  const read = useMemo(() => readDla(inp, today), [inp, today]);
  const child = inp.name.trim() || "your child";
  const band = inp.band && inp.band !== "16" ? (inp.band as AgeBand) : null;
  const assessing = !!band && band !== "newborn" && !!inp.duration && inp.duration !== "terminal";
  const showMobility = !!band && (band === "3-4" || band === "5-7" || band === "8-11" || band === "12-15") && !!inp.duration;
  const showHousehold = !!band && !!inp.duration && band !== "newborn";
  const ageWords =
    band === "baby" ? "the same age" : band === "3-4" ? "3 or 4" : band === "5-7" ? "5 to 7" : band === "8-11" ? "8 to 11" : "12 to 15";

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
        {showExample ? <DlaExample today={today} /> : null}
      </div>

      {/* ---- The child ---- */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className={eyebrow}>Your child</p>
        <div className="mt-3">
          <label htmlFor="dla-name" className="block text-sm text-[var(--foreground)] mb-2">
            Their first name {optional}
          </label>
          <input
            id="dla-name"
            type="text"
            value={inp.name}
            maxLength={30}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Rowan"
            className={inputClass}
          />
          <p className={hintCls}>Only used in the drafts below, so they read like your child, not a form.</p>
        </div>

        <Question>Where do you live?</Question>
        <Chips<Where>
          label="Where"
          value={inp.where}
          onPick={(v) => set("where", v)}
          cols={3}
          options={[
            { id: "ew", label: "England or Wales" },
            { id: "scotland", label: "Scotland" },
            { id: "ni", label: "Northern Ireland" },
          ]}
        />

        <Question>How old is {child}?</Question>
        <Chips<Band>
          label="Age"
          value={inp.band}
          onPick={(v) => set("band", v)}
          cols={2}
          options={[
            { id: "newborn", label: "Under 3 months" },
            { id: "baby", label: "3 months to 2" },
            { id: "3-4", label: "3 or 4" },
            { id: "5-7", label: "5 to 7" },
            { id: "8-11", label: "8 to 11" },
            { id: "12-15", label: "12 to 15" },
            { id: "16", label: "16 or over" },
          ]}
        />
        <p className={hintCls}>
          The age comes first because the whole test is a comparison with other children the same age.
        </p>

        {band ? (
          <>
            <div className="mt-5">
              <label htmlFor="dla-dob" className="block text-sm text-[var(--foreground)] mb-2">
                Date of birth {optional}
              </label>
              <input
                id="dla-dob"
                type="date"
                value={inp.dob}
                max={today}
                onChange={(e) => set("dob", e.target.value)}
                className={inputClass}
              />
              <p className={hintCls}>For the birthdays that matter: 3 and 5 (the mobility rates) and 16 (PIP).</p>
            </div>
            <Question>How long have the extra needs been there?</Question>
            <Chips<Duration>
              label="How long"
              value={inp.duration}
              onPick={(v) => set("duration", v)}
              cols={1}
              options={[
                { id: "over3", label: "Three months or more" },
                { id: "under3", label: "Less than three months (a new condition, injury or diagnosis)" },
                { id: "terminal", label: "A doctor or nurse has said they may have 12 months or less to live" },
              ]}
            />
            <Question>Have you claimed before?</Question>
            <Chips<Current>
              label="Before"
              value={inp.current}
              onPick={(v) => set("current", v)}
              cols={3}
              options={[
                { id: "none", label: "No, this is the first time" },
                { id: "refused", label: "Yes, and it was refused" },
                { id: "renewal", label: "A renewal form has come" },
              ]}
            />
          </>
        ) : null}
      </div>

      {assessing && band ? (
        <div className={card}>
          <p className={eyebrow}>By day, against a child of {ageWords}</p>
          <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
            Tick everything where {child} needs more help, watching or encouragement than other children of {ageWords}.
            Think of a bad day, not the best one. Help at school counts.
          </p>
          <div role="group" aria-label="Extra help needed" className="mt-4 grid grid-cols-1 gap-2">
            {NEEDS.map((n) => {
              const on = inp.needs.includes(n.id);
              return (
                <button
                  key={n.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleNeed(n.id)}
                  className={`${chipBase} ${on ? chipOn : chipOff}`}
                >
                  <span className="block">
                    {on ? "✓ " : ""}
                    {n.label}
                  </span>
                  <span className="block text-xs text-[var(--muted)] font-normal">{n.hint}</span>
                  {on ? (
                    <span className="mt-1 block text-xs text-[var(--foreground)] font-normal">
                      <span className="font-medium">The yardstick:</span> {n.norm[band]}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          <Question>Across a typical day, how much extra help does that add up to?</Question>
          <Chips<DayFreq>
            label="How much by day"
            value={inp.dayFreq}
            onPick={(v) => set("dayFreq", v)}
            cols={1}
            options={[
              { id: "little", label: "A little: under an hour a day on top of what any child needs" },
              { id: "hour", label: "An hour or more in total, in a few spells" },
              { id: "several", label: "Several times through the day: morning, meals, the toilet, evening" },
              { id: "throughout", label: "Throughout the day, or they can't be left unwatched" },
            ]}
          />
          <p className={hintCls}>
            Count every time you step in, check, remind, calm or wait, and how long it takes. A week&rsquo;s diary is
            usually a surprise.
          </p>
        </div>
      ) : null}

      {assessing && band ? (
        <div className={card}>
          <p className={eyebrow}>At night</p>
          <Question>What happens at night?</Question>
          <Chips<Night>
            label="Night"
            value={inp.night}
            onPick={(v) => set("night", v)}
            cols={1}
            options={[
              { id: "none", label: "Sleeps through, or no more waking than other children the same age" },
              { id: "short", label: "Needs me once, briefly" },
              { id: "repeated", label: "Needs me twice or more (settling, changing, medicines, fear)" },
              { id: "prolonged", label: "Needs me for 20 minutes or more at a time" },
              { id: "watch", label: "Someone has to be awake to watch over them (wandering, seizures, breathing)" },
            ]}
          />
          <p className={hintCls}>
            The night is its own test. Day and night together is the highest care rate, {pounds2(CARE_HIGHEST)}; and the
            middle or highest is what opens Carer&rsquo;s Allowance.
          </p>
        </div>
      ) : null}

      {showMobility ? (
        <div className={card}>
          <p className={eyebrow}>Getting about</p>
          <Question>Walking</Question>
          <Chips<Walking>
            label="Walking"
            value={inp.walking}
            onPick={(v) => set("walking", v)}
            cols={1}
            options={[
              { id: "fine", label: "Walks about as far as other children the same age" },
              { id: "limited", label: "Only a short way, very slowly, in pain, or has to be carried or pushed" },
              { id: "cannot", label: "Can't walk at all, or uses a wheelchair" },
              { id: "sight", label: "Severely sight impaired or blind" },
              { id: "deafblind", label: "Deaf and blind" },
            ]}
          />
          <Question>Out of doors</Question>
          <Chips<Outdoors>
            label="Outdoors"
            value={inp.outdoors}
            onPick={(v) => set("outdoors", v)}
            cols={1}
            options={[
              { id: "fine", label: "No more supervision than other children the same age" },
              { id: "guidance", label: "Needs someone with them more than other children: bolts, no road sense, panics, gets lost" },
              { id: "behaviour", label: "Behaviour outside is severe: has to be physically held, lies in the road, attacks" },
            ]}
          />
          <p className={hintCls}>
            The higher mobility rate ({pounds2(MOB_HIGHER)}) can start at 3 and brings a Blue Badge and Motability; the
            lower rate starts at 5.
          </p>
        </div>
      ) : null}

      {showHousehold ? (
        <div className={card}>
          <p className={eyebrow}>What else it could open</p>
          <Question>Do you get Universal Credit?</Question>
          <Chips<Uc>
            label="Universal Credit"
            value={inp.uc}
            onPick={(v) => set("uc", v)}
            cols={3}
            options={[
              { id: "yes", label: "Yes" },
              { id: "no", label: "No" },
              { id: "unsure", label: "Not sure" },
            ]}
          />
          <Question>Do you (or a partner) care for {child} 35 hours a week or more?</Question>
          <Chips<Carer>
            label="Carer"
            value={inp.carer}
            onPick={(v) => set("carer", v)}
            options={[
              { id: "yes", label: "Yes, counting nights and everything else" },
              { id: "no", label: "No" },
            ]}
          />
          {inp.carer === "yes" && inp.uc !== "yes" ? (
            <>
              <Question>That carer&rsquo;s earnings, after tax, NI and half of pension contributions?</Question>
              <Chips<Earns>
                label="Earnings"
                value={inp.earns}
                onPick={(v) => set("earns", v)}
                options={[
                  { id: "under", label: "Under £204 a week (or nothing)" },
                  { id: "over", label: "Over £204 a week" },
                ]}
              />
            </>
          ) : null}
          <p className={hintCls}>
            Not sure about Universal Credit? See{" "}
            <Link href="/unlocks" className={link}>
              what Universal Credit unlocks
            </Link>
            . For the earnings limit in detail, see{" "}
            <Link href="/carers" className={link}>
              Carer&rsquo;s Allowance
            </Link>
            .
          </p>
        </div>
      ) : null}

      <AnnounceAnswer message={read ? dlaHeadline(read) : null} />
      {read ? (
        <ReadBlock read={read} today={today} />
      ) : (
        <div className={card}>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Answer your child&rsquo;s age, how long the needs have been there, and what happens by day and at night. The
            read appears: which care and mobility rates the needs point to ({pounds2(CARE_LOWEST)}{" "}to{" "}
            {pounds2(CARE_HIGHEST + MOB_HIGHER)}{" "}a week), what else the award opens, draft answers for each part of
            the form written against a child the same age, and the date the claim starts.
          </p>
        </div>
      )}
      <ClearCallButton storeKey={STORE_KEY} onReset={() => setInp(BLANK_DLA)} />
    </div>
  );
}

function Tiles({ read }: { read: DlaRead }) {
  const tiles = tilesOf(read);
  if (!tiles.length) return null;
  return (
    <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
      {tiles.map((t) => (
        <div key={t.label} className="rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>{t.label}</p>
          <p className="mt-1 text-xl font-semibold tabular-nums text-[var(--foreground)]">{t.value}</p>
          <p className="text-xs text-[var(--muted)] leading-relaxed">{t.note}</p>
        </div>
      ))}
    </div>
  );
}

function Unlocks({ read }: { read: DlaRead }) {
  if (!read.unlocks.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>What the award opens</p>
      <ul className="mt-3 divide-y divide-[var(--border)]">
        {read.unlocks.map((u) => (
          <li key={u.id} className="py-2.5 flex items-baseline justify-between gap-4 text-sm">
            <span className="min-w-0">
              <span className="text-[var(--foreground)]">{u.label}</span>
              <span className="block text-xs text-[var(--muted)]">{u.note}</span>
            </span>
            <span className="shrink-0 font-medium text-[var(--foreground)] tabular-nums">
              {u.value ? `${money(u.value)}/yr${u.counted ? "" : "*"}` : "—"}
            </span>
          </li>
        ))}
      </ul>
      {read.unlocks.some((u) => u.value && !u.counted) ? (
        <p className="mt-2 text-xs text-[var(--muted)]">* Not in the total until you confirm the earnings are under the limit.</p>
      ) : null}
    </div>
  );
}

function Drafts({ read }: { read: DlaRead }) {
  const [copied, setCopied] = useState("");
  const drafts = draftsOf(read);
  if (!drafts.length) return null;
  return (
    <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
      <p className={eyebrow}>Draft answers for the form</p>
      <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
        Each one opens with what most children that age do, because that&rsquo;s the comparison the decision turns on.
        Correct it if your other children or their classmates were different. Replace every [bracket] with what really
        happens, and delete what doesn&rsquo;t apply. A time, a number and a date beat an adjective.
      </p>
      <div className="mt-3 space-y-4">
        {drafts.map((d) => (
          <details key={d.id} className="rounded-lg border border-[var(--border)] p-3 group">
            <summary className="cursor-pointer text-sm font-medium text-[var(--foreground)]">{d.title}</summary>
            <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{d.prompt}</p>
            <pre
              aria-label={`Draft: ${d.title}`}
              className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]"
            >
              {d.text}
            </pre>
            <button type="button" onClick={async () => setCopied((await copyText(d.text)) ? d.id : "no")} className={`mt-2 ${action}`}>
              {copied === d.id ? "Copied" : "Copy it"}
            </button>
          </details>
        ))}
      </div>
      {copied === "no" ? <p className="mt-2 text-xs text-[var(--muted)]">Couldn&rsquo;t copy. Select the words instead.</p> : null}
    </div>
  );
}

function ReadBlock({ read, today }: { read: DlaRead; today: string }) {
  const [copied, setCopied] = useState("");
  const rule = dlaRule(read);
  const msgs = messagesOf(read);
  const reminders = remindersOf(read, today);
  const live = read.verdict === "award" || read.verdict === "borderline";
  return (
    <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className={eyebrow}>The read</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{dlaHeadline(read)}</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">{dlaBody(read)}</p>

      <Tiles read={read} />
      <Unlocks read={read} />
      <Drafts read={read} />

      {live && !read.terminal ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>Writing the form: what turns a true claim into a no</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
            {formRules(read).map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      ) : null}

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
          <p className={eyebrow} id={`dla-msg-${m.id}`}>
            {m.title}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{m.note}</p>
          <pre
            aria-labelledby={`dla-msg-${m.id}`}
            className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]"
          >
            {m.text}
          </pre>
          <button type="button" onClick={async () => setCopied((await copyText(m.text)) ? m.id : "no")} className={`mt-3 ${action}`}>
            {copied === m.id ? "Copied" : "Copy it"}
          </button>
        </div>
      ))}

      {live ? (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <p className={eyebrow}>What to keep together</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)] leading-relaxed list-disc pl-5">
            {keepList(read).map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <p className="mt-5 text-xs text-[var(--muted)] leading-relaxed">
        2026/27 rates. A judgement from what you entered, not a decision: the DWP (or Social Security Scotland) decides,
        and the test turns on details a checklist can&rsquo;t capture. The &ldquo;most children this age&rdquo; lines
        are broad prompts, not the DWP&rsquo;s own guidance. Contact (0808 808 3555) and Citizens Advice help with the
        form for free.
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
            onClick={async () => setCopied((await copyText(dlaSummary(read, today))) ? "all" : "no")}
            className={action}
          >
            {copied === "all" ? "Copied the whole read" : "Copy the whole read and drafts as text"}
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
      href: "/challenge",
      label: "Refused, or a lower rate than the needs?",
      note: "Ask for a mandatory reconsideration within a month. A decision is a first draft.",
    },
    {
      href: "/carers",
      label: "Caring 35 hours a week?",
      note: "Carer's Allowance needs the middle or highest care rate, and has an earnings limit with a cliff.",
    },
    {
      href: "/ehcp",
      label: "Struggling at school too?",
      note: "An EHC plan needs no diagnosis either. The legal test, the council's deadlines, and the letters.",
    },
    {
      href: "/unlocks",
      label: "On Universal Credit, or could be?",
      note: "What's waiting once you're on it, and what you have to ask for.",
    },
    {
      href: "/pip",
      label: "Turning 16?",
      note: "It's PIP: scored on twelve activities, and decided by how many days are bad.",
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
        More on why the form goes wrong:{" "}
        <Link href="/writing/normal-for-us" className={link}>
          Normal for Us
        </Link>
        .
      </p>
    </div>
  );
}

/** The worked example, read-only, on the same read the live tool uses. */
function DlaExample({ today }: { today: string }) {
  const read = readDla(dlaExample(), today);
  if (!read) return null;
  const night = draftsOf(read).find((d) => d.id === "night");
  return (
    <div className="mt-4 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--card)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">A worked example — nothing here is saved</p>
      <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
        Rowan is 7 and on a two-year waiting list for an autism assessment. Asked how Rowan is, the answer is
        &ldquo;fine, that&rsquo;s just Rowan&rdquo;. Written down for a week, &ldquo;just Rowan&rdquo; looks like this:
        still having toilet accidents and being dressed every morning; five foods; a meltdown most days, an hour each;
        bolting at the kerb; and awake two or three times every night. The family is on Universal Credit, and one parent
        gave up work to manage it.
      </p>
      <div className="mt-4 rounded-lg border border-[var(--accent)] p-4">
        <p className={eyebrow}>The read</p>
        <p className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">{dlaHeadline(read)}</p>
        <p className="mt-3 text-sm text-[var(--foreground)] leading-relaxed">
          Help throughout the day and repeatedly at night, set against an ordinary 7-year-old, is the highest care rate;
          needing to be held near roads at an age when most children walk beside you is the lower mobility rate. On
          Universal Credit, the award adds the higher disabled child addition and the carer element, and lifts the benefit
          cap. Together, about <span className="font-semibold">{money(read.yearValue)}</span>{" "}a year, with no diagnosis,
          from a family that would have written &ldquo;fine&rdquo;.
        </p>
        {night ? (
          <>
            <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">The draft for nights, before the brackets are filled in:</p>
            <pre className="mt-2 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--foreground)]">{night.text}</pre>
          </>
        ) : null}
      </div>
      <p className="mt-4 text-xs text-[var(--muted)] leading-relaxed">
        Your own fields below are blank. Run it on <em>your</em>{" "}situation.
      </p>
    </div>
  );
}
