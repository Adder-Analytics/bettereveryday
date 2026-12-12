/**
 * The read behind "The Universal Credit Health Form: Which Test, and What Do
 * You Write?" (/wca).
 *
 * When someone on Universal Credit sends a fit note, the DWP sends a
 * capability for work questionnaire (the WCA50, which replaced the UC50 on 24
 * November 2025) and usually an assessment follows. The form looks like one
 * list of activities. It is really two tests:
 *
 *   1. Limited capability for work (LCW), Schedule 6 of the Universal Credit
 *      Regulations 2013: seventeen activities, each a ladder of descriptors
 *      worth 0, 6, 9 or 15 points. The highest that applies in each activity
 *      counts; 15 in total, physical and mental added together, is LCW.
 *   2. Limited capability for work-related activity (LCWRA), Schedule 7: a
 *      list of single sentences. Meet any one and that's LCWRA, whatever the
 *      points. Most are the top rung of an LCW activity, but not all: eating
 *      and drinking, and chewing and swallowing, are LCWRA activities worth no
 *      LCW points at all, and the continence one needs "once a week" where
 *      the 15-point LCW rung needs "once a month".
 *
 * Only the second pays. The LCW element was abolished for new claims from 3
 * April 2017; LCW now brings a work allowance and turns off job searching, but
 * no extra money. LCWRA brings the health element and no work-related
 * requirements. So the question that decides the money isn't "how many points
 * do I have?" (the one people answer, and the one the layout invites) but
 * "does any one of these sentences describe me, most of the time, reliably?".
 * Hence this tool scores both, marks every answer that reaches an LCWRA
 * sentence, and drafts for the sentence rather than the score.
 *
 * Figures and rules. gov.uk, legislation.gov.uk, CPAG and Advicenow were
 * blocked from the sandbox; these are from search summaries where several
 * agreed, plus the regulations as I know them (see
 * docs/2026-12-12-session-notes.md):
 *
 *   - Health element (the LCWRA element), 2026/27, monthly: £217.26 for new
 *     claimants from 6 April 2026 (Universal Credit Act 2025); £429.80 for a
 *     "pre-2026 claimant" (entitled before 6 April 2026 and continuously since,
 *     or with an assessment pending on 5 April 2026 that later finds LCWRA),
 *     for the terminally ill, and for new claimants who meet the severe
 *     conditions criteria (an LCWRA descriptor that applies constantly, from a
 *     lifelong condition, with no realistic prospect of recovery). Constants
 *     shared with /uc.
 *   - WCA50 replaced UC50 and ESA50 from 24 November 2025. Return within four
 *     weeks of the date it was sent (the date is on the letter); late without
 *     good reason and the DWP can treat you as not having LCW.
 *   - The "relevant period": the health element isn't paid until three months
 *     after the date the claimant first provided evidence (a fit note) of the
 *     condition (reg. 28), then from the start of the next assessment period.
 *     Terminal illness skips the wait.
 *   - Schedule 8 (treated as LCW) and Schedule 9 (treated as LCWRA) routes:
 *     terminally ill (12 months or less, SR1 or similar); chemotherapy or
 *     radiotherapy, having it, likely to, or recovering; pregnancy with a
 *     serious risk to the mother's or baby's health; hospital in-patient;
 *     regular weekly haemodialysis, plasmapheresis or total parenteral
 *     nutrition; substantial risk to anyone's health if found not to have LCW
 *     (Sch. 8 para. 4) or LCWRA (Sch. 9 para. 4), unless reasonable
 *     adjustments or medication would reduce it significantly.
 *   - Descriptors: Schedules 6 and 7, from memory, in plain words; the 2023
 *     plan to remove the mobilising and getting-about descriptors was dropped
 *     (DWP equality analysis, 2025). **Verify wording.**
 *   - From memory, not verified this session: the DWP's WCA handbook says an
 *     activity is only done if it can be done reliably, repeatedly, safely and
 *     in a reasonable time; aids "normally used or could reasonably be used"
 *     (a manual wheelchair, for mobilising) count; a mandatory reconsideration
 *     is one month from the decision. **Verify.**
 *
 * The read is a scoring of what you describe, not a decision; the DWP
 * decides, usually after an assessment. Pure data and functions, no React.
 */

import { formatMoney } from "./worth";
import { addDaysISO, isISODate, letterDate, todayISO } from "./refund";
import { LCWRA_NEW, LCWRA_PROTECTED, WA_HOUSING, WA_NO_HOUSING } from "./uc";

export { isISODate, letterDate, todayISO, LCWRA_NEW, LCWRA_PROTECTED };

export const LCW_POINTS = 15;
/** The form is due back four weeks after it's sent. */
export const FORM_DUE_DAYS = 28;
/** Below this many activities answered, a low score is "so far", not a verdict. */
export const EARLY = 5;

export type Whose = "" | "mine" | "other";
export type Stage = "" | "none" | "waiting" | "form" | "review" | "decided";
export type YesNo = "" | "yes" | "no" | "unsure";
/** How many days in a typical week the bad-day answer is true. */
export type Days = "" | "most" | "some" | "few";

export type RouteId = "terminal" | "cancer" | "pregnancy" | "hospital" | "dialysis";

export type ActivityId =
  | "move"
  | "stand"
  | "reach"
  | "lift"
  | "hands"
  | "speak"
  | "understand"
  | "navigate"
  | "continence"
  | "conscious"
  | "learn"
  | "hazard"
  | "initiate"
  | "change"
  | "getabout"
  | "social"
  | "behaviour"
  | "eat"
  | "swallow";

export type Option = {
  /** The descriptor letter (in this tool; the Schedules' letters differ in places). */
  id: string;
  points: number;
  /** Meets a Schedule 7 (LCWRA) descriptor on its own. */
  lcwra: boolean;
  /** What happens, in plain words. */
  label: string;
  /** The sentence that opens the draft for this descriptor, first person. */
  draft: string;
};

export type Activity = {
  id: ActivityId;
  /** The order on the form. */
  n: number;
  part: "physical" | "mental" | "eating";
  label: string;
  /** What it covers, in plain words. */
  hint: string;
  options: Option[];
  /** What goes wrong when you push on, for the draft. */
  without: string;
};

const none = (label = "No problem with this, or it doesn't apply"): Option => ({ id: "z", points: 0, lcwra: false, label, draft: "" });

/*
 * The descriptors, in plain words, ordered from none upwards. Points are the
 * Schedule's; lcwra marks the rungs that also meet a Schedule 7 descriptor.
 */
export const ACTIVITIES: Activity[] = [
  {
    id: "move",
    n: 1,
    part: "physical",
    label: "Moving around, and steps",
    hint: "Walking (with a stick or crutches if you use them) or using a manual wheelchair if you use one or reasonably could, on level ground. The question is how far before you have to stop because of pain, breathlessness or exhaustion, and whether you could do it again soon after.",
    without: "[I have to stop and lean on something / I get so breathless I can't speak / I'm in pain for the rest of the day]",
    options: [
      none(),
      { id: "d", points: 6, lcwra: false, label: "I have to stop before 200 metres (about two football pitches), or can't do 200 metres again soon after", draft: "I can't walk 200 metres without stopping, because [pain / breathlessness / exhaustion]. After [distance] I have to stop for [how long]." },
      { id: "c", points: 9, lcwra: false, label: "I have to stop before 100 metres (about the length of a football pitch), or can't do 100 metres again soon after", draft: "I can't walk 100 metres without stopping, because [pain / breathlessness / exhaustion]. After [distance] I have to stop for [how long]." },
      { id: "b", points: 9, lcwra: false, label: "I can't go up or down two steps, even holding a rail, without someone helping", draft: "I can't go up or down two steps on my own, even with a handrail, because [my legs give way / I can't lift my leg / I lose my balance]. Someone has to help me." },
      { id: "a", points: 15, lcwra: true, label: "I have to stop before 50 metres (about five bus lengths)", draft: "I can't walk 50 metres, about five bus lengths, without stopping, because [pain / breathlessness / exhaustion]. I have to stop after about [distance]." },
      { id: "r", points: 15, lcwra: true, label: "I can get to 50 metres, but I can't do it again within a reasonable time", draft: "I can sometimes manage about 50 metres once, but then I have to stop for [how long, e.g. 10 minutes] before I can go any further, because [pain / breathlessness / exhaustion]. I can't repeat it within a reasonable time." },
    ],
  },
  {
    id: "stand",
    n: 2,
    part: "physical",
    label: "Standing and sitting",
    hint: "Staying at a desk or workstation, standing, sitting, or switching between the two, before you have to move away because of pain or exhaustion. And moving from one seat to the one next to it.",
    without: "[I have to lie down / the pain builds until I can't concentrate / my legs go numb]",
    options: [
      none(),
      { id: "c", points: 6, lcwra: false, label: "Most of the time I can't stay at a workstation, sitting or standing or both, for more than an hour", draft: "Most of the time I can't stay sitting or standing, or both, for more than an hour before I have to move away, because [pain / stiffness / exhaustion]." },
      { id: "b", points: 9, lcwra: false, label: "Most of the time I can't stay at a workstation, sitting or standing or both, for more than 30 minutes", draft: "Most of the time I can't stay sitting or standing, or both, for more than 30 minutes before I have to move away, because [pain / stiffness / exhaustion]. Then I need [to lie down / to walk about / how long] before I can carry on." },
      { id: "a", points: 15, lcwra: true, label: "I can't move from one chair to the one next to it without someone physically helping", draft: "I can't move from one seat to another next to it without someone physically helping me, because [my legs / arms can't take my weight / I fall]." },
    ],
  },
  {
    id: "reach",
    n: 3,
    part: "physical",
    label: "Reaching",
    hint: "Raising either arm: above your head, to the top of your head, or to a top pocket.",
    without: "[the pain shoots down my arm / my shoulder locks]",
    options: [
      none(),
      { id: "c", points: 6, lcwra: false, label: "I can't raise either arm above my head, as if to reach a high shelf", draft: "I can't raise either arm above my head, because [pain / stiffness / weakness in my shoulders]." },
      { id: "b", points: 9, lcwra: false, label: "I can't raise either arm to the top of my head, as if to put on a hat", draft: "I can't raise either arm to the top of my head, because [reason]." },
      { id: "a", points: 15, lcwra: true, label: "I can't raise either arm as far as a top pocket", draft: "I can't raise either arm as far as to put something in a top pocket of a jacket, because [reason]." },
    ],
  },
  {
    id: "lift",
    n: 4,
    part: "physical",
    label: "Picking up and moving things",
    hint: "Using your arms and upper body to pick up and move a carton of liquid or an empty box, at about waist height.",
    without: "[I drop it / the pain means I can't do it again / my grip goes]",
    options: [
      none(),
      { id: "c", points: 6, lcwra: false, label: "I can't move something light but bulky, like an empty cardboard box", draft: "I can't pick up and move something light but bulky, like an empty cardboard box, because [reason]." },
      { id: "b", points: 9, lcwra: false, label: "I can't pick up and move a full one-litre carton of milk", draft: "I can't pick up and move a full one-litre carton, because [weakness / pain / tremor]." },
      { id: "a", points: 15, lcwra: true, label: "I can't pick up and move a full half-litre carton or bottle", draft: "I can't pick up and move a full half-litre carton, because [reason]." },
    ],
  },
  {
    id: "hands",
    n: 5,
    part: "physical",
    label: "Using your hands",
    hint: "Pressing buttons, turning pages, picking up a coin, writing, using a keyboard or mouse, with either hand.",
    without: "[my fingers lock / I can't feel what I'm holding / the tremor gets worse]",
    options: [
      none(),
      { id: "d", points: 9, lcwra: false, label: "I can't use a keyboard or mouse with one hand, even an adapted one", draft: "I can't use a keyboard or mouse with either hand on its own, because [reason]." },
      { id: "c", points: 9, lcwra: false, label: "I can't make a meaningful mark with a pen or pencil with either hand", draft: "I can't write or make a meaningful mark with a pen or pencil with either hand, because [reason]." },
      { id: "b", points: 15, lcwra: false, label: "I can't pick up a £1 coin with either hand", draft: "I can't pick up a £1 coin with either hand, because [reason]." },
      { id: "a", points: 15, lcwra: true, label: "I can't press a button, like a phone keypad, or turn the pages of a book, with either hand", draft: "I can't [press a button, such as on a phone keypad / turn the pages of a book] with either hand, because [reason]." },
    ],
  },
  {
    id: "speak",
    n: 6,
    part: "physical",
    label: "Making yourself understood",
    hint: "Getting a simple message across to someone you don't know, by speaking, writing, typing or any means you'd normally use, without someone helping.",
    without: "[people can't understand me / I lose the words / I freeze]",
    options: [
      none(),
      { id: "c", points: 6, lcwra: false, label: "I have some difficulty getting a simple message across to strangers", draft: "I have some difficulty getting a simple message across to people I don't know, because [reason]." },
      { id: "b", points: 15, lcwra: false, label: "I have significant difficulty getting a simple message across to strangers", draft: "I have significant difficulty getting a simple message across to people I don't know, because [reason]. They often don't understand me, and I have to [repeat it / write it / get someone to say it for me]." },
      { id: "a", points: 15, lcwra: true, label: "I can't get a simple message across at all, like warning someone of danger", draft: "I can't get a simple message across, such as warning someone of danger, because [reason]." },
    ],
  },
  {
    id: "understand",
    n: 7,
    part: "physical",
    label: "Understanding what you're told",
    hint: "Because of a problem with hearing or sight: understanding a simple message from a stranger, said or written (in large print or Braille if you use it).",
    without: "[I miss what's said / I can't read it]",
    options: [
      none(),
      { id: "c", points: 6, lcwra: false, label: "I have some difficulty understanding a simple message from a stranger", draft: "Because of my [hearing / sight], I have some difficulty understanding a simple message from someone I don't know." },
      { id: "b", points: 15, lcwra: false, label: "I have significant difficulty understanding a simple message from a stranger", draft: "Because of my [hearing / sight], I have significant difficulty understanding a simple message from someone I don't know, even with [hearing aids / glasses / large print]." },
      { id: "a", points: 15, lcwra: true, label: "I can't understand a simple message, like where the fire exit is", draft: "Because of my [hearing / sight], I can't understand a simple message, such as where the fire exit is." },
    ],
  },
  {
    id: "navigate",
    n: 8,
    part: "physical",
    label: "Finding your way, because of your sight",
    hint: "Getting around safely without someone with you, because of a sight problem (with a guide dog or cane if you use one).",
    without: "[I walk into things / I get lost / I nearly stepped into the road on [date]]",
    options: [
      none(),
      { id: "c", points: 9, lcwra: false, label: "I can't find my way around somewhere unfamiliar without someone with me", draft: "Because of my sight, I can't find my way around somewhere I don't know without someone with me." },
      { id: "b", points: 15, lcwra: false, label: "I can't safely do something like crossing a road without someone with me", draft: "Because of my sight, I can't safely cross a road or do something similarly risky without someone with me." },
      { id: "a", points: 15, lcwra: false, label: "I can't find my way around familiar places without someone with me", draft: "Because of my sight, I can't find my way around even places I know without someone with me." },
    ],
  },
  {
    id: "continence",
    n: 9,
    part: "physical",
    label: "Bladder and bowel control",
    hint: "While awake, not bed-wetting. Losing control of your bladder or bowel, or a stoma bag or catheter leaking, badly enough to need to clean up and change clothes.",
    without: "[I have to carry spare clothes / I plan every trip round toilets / I don't go out]",
    options: [
      none(),
      { id: "c", points: 6, lcwra: false, label: "Most of the time I'm at risk of losing control if I can't reach a toilet quickly", draft: "Most of the time I'm at risk of losing control of my [bladder / bowel] if I can't get to a toilet quickly, badly enough that I'd need to clean up and change." },
      { id: "b", points: 15, lcwra: false, label: "At least once a month I lose control, or my stoma bag or catheter leaks badly", draft: "At least once a month I [lose control of my bladder / bowel / my stoma bag leaks], badly enough that I have to clean myself up and change my clothes. It last happened on [date]." },
      { id: "a", points: 15, lcwra: true, label: "At least once a week I lose control, or my stoma bag or catheter leaks badly", draft: "At least once a week I [lose control of my bladder / bowel / my stoma bag leaks], badly enough that I have to clean myself up and change my clothes. In the last month it happened [number] times." },
    ],
  },
  {
    id: "conscious",
    n: 10,
    part: "physical",
    label: "Staying conscious while awake",
    hint: "Seizures, blackouts, absences or anything that stops you being aware, while you're awake.",
    without: "[I hurt myself when I fell on [date] / I lose time / I'm wiped out for [how long] after]",
    options: [
      none(),
      { id: "b", points: 6, lcwra: false, label: "At least once a month, an episode where I lose or have altered consciousness", draft: "At least once a month I have [a seizure / a blackout / an absence] that badly disrupts my awareness or concentration. Afterwards I [what happens, and for how long]." },
      { id: "a", points: 15, lcwra: false, label: "At least once a week, an episode where I lose or have altered consciousness", draft: "At least once a week I have [a seizure / a blackout / an absence] that badly disrupts my awareness or concentration. In the last month I had [number]. Afterwards I [what happens, and for how long]." },
    ],
  },
  {
    id: "learn",
    n: 11,
    part: "mental",
    label: "Learning how to do things",
    hint: "Learning a new task, such as setting an alarm clock (simple) or using a washing machine (moderately complex), because of how your mind works.",
    without: "[I forget the steps / I need it shown again and again]",
    options: [
      none(),
      { id: "c", points: 6, lcwra: false, label: "I can't learn anything more complicated than, say, using a washing machine", draft: "I can't learn anything more complicated than a task like using a washing machine, because [reason]." },
      { id: "b", points: 9, lcwra: false, label: "I can only learn a simple task, like setting an alarm clock", draft: "I can't learn anything beyond a simple task, like setting an alarm clock, because [reason]." },
      { id: "a", points: 15, lcwra: true, label: "I can't learn even a simple task, like setting an alarm clock", draft: "I can't learn how to do a simple task such as setting an alarm clock, because [reason]." },
    ],
  },
  {
    id: "hazard",
    n: 12,
    part: "mental",
    label: "Being aware of danger",
    hint: "Noticing everyday dangers, like boiling water, sharp knives, traffic or the gas, because of how your mind works, so that someone has to keep an eye on you.",
    without: "[I left the gas on on [date] / I burned myself / I walked into the road]",
    options: [
      none(),
      { id: "c", points: 6, lcwra: false, label: "Someone occasionally needs to watch over me to keep me safe", draft: "Because I don't always notice everyday dangers, someone occasionally needs to watch over me. For example, [what happened]." },
      { id: "b", points: 9, lcwra: false, label: "Someone frequently needs to watch over me to keep me safe", draft: "Because I don't notice everyday dangers like [hot pans / traffic / the gas], someone frequently needs to watch over me. For example, [what happened]." },
      { id: "a", points: 15, lcwra: true, label: "Someone needs to watch over me most of the time to keep me safe", draft: "Because I don't notice everyday dangers like [hot pans / traffic / the gas], someone needs to watch over me most of the time to keep me and others safe. For example, [what happened]." },
    ],
  },
  {
    id: "initiate",
    n: 13,
    part: "mental",
    label: "Starting and finishing things",
    hint: "Planning, organising, solving problems, or switching between tasks: starting and finishing everyday things like getting washed and dressed, or making a meal, because of your mental health or how your mind works.",
    without: "[I stay in bed / I leave things half done / I can't decide where to start]",
    options: [
      none(),
      { id: "c", points: 6, lcwra: false, label: "I frequently can't start or finish two everyday tasks in a row without help", draft: "Because of my [mental health / condition], I frequently can't start or finish everyday things, such as [getting up and washed / making a meal / dealing with post], without someone prompting me." },
      { id: "b", points: 9, lcwra: false, label: "Most of the time I can't start or finish two everyday tasks without help", draft: "Because of my [mental health / condition], most of the time I can't start or finish everyday things, such as [getting up and washed / making a meal / dealing with post], without someone prompting me." },
      { id: "a", points: 15, lcwra: true, label: "I can't reliably start or finish two everyday tasks one after the other at all", draft: "Because of my [mental health / condition], I can't reliably start or finish even two everyday tasks one after the other, such as getting up and then getting washed. Without [name] prompting me, [what happens]." },
    ],
  },
  {
    id: "change",
    n: 14,
    part: "mental",
    label: "Coping with change",
    hint: "Changes to your routine or plans, planned or unexpected, and how far they make day-to-day life harder.",
    without: "[I panic / I shut down for the day / I can't go]",
    options: [
      none(),
      { id: "c", points: 6, lcwra: false, label: "I can't cope with small unexpected changes, like an appointment moved on the day", draft: "I can't cope with small unexpected changes, such as an appointment being moved on the day. When it happens I [panic / shut down / can't go], and it makes day-to-day life much harder." },
      { id: "b", points: 9, lcwra: false, label: "I can't cope with small planned changes, like lunch at a different time", draft: "I can't cope with small changes even when they're planned, such as a lunch break at a different time. When it happens I [what happens], and it makes day-to-day life much harder." },
      { id: "a", points: 15, lcwra: true, label: "I can't cope with any change, to the point that I can't manage day-to-day life", draft: "I can't cope with any change to my routine, to the point that I can't manage day-to-day life. For example, when [what changed] on [date], I [what happened]." },
    ],
  },
  {
    id: "getabout",
    n: 15,
    part: "mental",
    label: "Going out",
    hint: "Getting to places outside your home, familiar or not, without someone with you, because of your mental health or how your mind works.",
    without: "[I turn back / I have a panic attack / I get lost]",
    options: [
      none(),
      { id: "c", points: 6, lcwra: false, label: "I can't get to an unfamiliar place without someone with me", draft: "I can't get to a place I don't know without someone with me, because [I panic / I get lost / anxiety]." },
      { id: "b", points: 9, lcwra: false, label: "I can't get to a familiar place, like my GP surgery, without someone with me", draft: "I can't get to a place I know well, such as [my GP surgery / the shop], without someone with me, because [reason]." },
      { id: "a", points: 15, lcwra: false, label: "I can't get to any familiar place outside my home, even with someone", draft: "I can't get to any place outside my home that I know, because [reason]." },
    ],
  },
  {
    id: "social",
    n: 16,
    part: "mental",
    label: "Dealing with other people",
    hint: "Meeting and talking to people, known or unknown, because of difficulty relating to them or the distress it causes.",
    without: "[I panic / I can't speak / I avoid going out]",
    options: [
      none(),
      { id: "c", points: 6, lcwra: false, label: "Most of the time I can't deal with people I don't know", draft: "Most of the time I can't deal with people I don't know, because of [the distress it causes / difficulty relating to them]. When I try, I [what happens]." },
      { id: "b", points: 9, lcwra: false, label: "I can never deal with people I don't know", draft: "I can never deal with people I don't know, because of [the distress it causes / difficulty relating to them]. When I've tried, I [what happened]." },
      { id: "a", points: 15, lcwra: true, label: "I can never deal with anyone, even people I know", draft: "I can't deal with anyone, even people I know, because of [the distress it causes / difficulty relating to them]. [Who I can't see, and what happens if I try.]" },
    ],
  },
  {
    id: "behaviour",
    n: 17,
    part: "mental",
    label: "Behaviour with other people",
    hint: "Episodes of aggressive or disinhibited behaviour you can't control, that would be unacceptable in any workplace.",
    without: "[I shout / I lash out / I say things I can't stop]",
    options: [
      none(),
      { id: "c", points: 9, lcwra: false, label: "Occasionally I have episodes I can't control", draft: "Occasionally I have episodes of [aggressive / disinhibited] behaviour I can't control. For example, on [date], I [what happened]." },
      { id: "b", points: 15, lcwra: false, label: "Frequently I have episodes I can't control", draft: "I frequently have episodes of [aggressive / disinhibited] behaviour I can't control, about [how often]. For example, on [date], I [what happened]." },
      { id: "a", points: 15, lcwra: true, label: "Every day I have episodes I can't control", draft: "Every day I have episodes of [aggressive / disinhibited] behaviour I can't control. For example, [what happened]." },
    ],
  },
  {
    id: "eat",
    n: 18,
    part: "eating",
    label: "Getting food and drink to your mouth",
    hint: "No points for the first test, but each answer here meets the health element test on its own. Includes needing reminding to eat because of your mental health.",
    without: "[I don't eat for [how long] / I have lost [amount] since [when]]",
    options: [
      none(),
      { id: "b", points: 0, lcwra: true, label: "I need someone there to remind or encourage me, or I don't eat and drink", draft: "I can't get food and drink to my mouth without someone with me regularly prompting me. Without that I don't eat or drink, because [my mental health / I forget / I have no appetite]. Since [when], I have lost [weight]." },
      { id: "c", points: 0, lcwra: true, label: "I have to keep stopping, or it makes me breathless or in severe pain", draft: "I can't get food and drink to my mouth without repeatedly stopping, or without [breathlessness / severe discomfort], because [reason]." },
      { id: "a", points: 0, lcwra: true, label: "I need someone to physically help me get food or drink to my mouth", draft: "I can't get food and drink to my mouth without someone physically helping me, because [reason]." },
    ],
  },
  {
    id: "swallow",
    n: 19,
    part: "eating",
    label: "Chewing and swallowing",
    hint: "No points for the first test, but each answer here meets the health element test on its own.",
    without: "[I choke / I cough / I avoid eating]",
    options: [
      none(),
      { id: "b", points: 0, lcwra: true, label: "I need someone there to remind or encourage me to chew or swallow", draft: "I can't chew or swallow food or drink without someone regularly prompting me, because [reason]." },
      { id: "c", points: 0, lcwra: true, label: "I have to keep stopping, or it makes me breathless or in severe pain", draft: "I can't chew or swallow food or drink without repeatedly stopping, or without [breathlessness / severe discomfort / choking], because [reason]." },
      { id: "a", points: 0, lcwra: true, label: "I can't chew or swallow food or drink at all", draft: "I can't chew or swallow food or drink, because [reason]. I take nutrition by [how]." },
    ],
  },
];

export const ACTIVITY_IDS = ACTIVITIES.map((a) => a.id);

export function activityOf(id: ActivityId): Activity {
  return ACTIVITIES.find((a) => a.id === id)!;
}

export const ROUTES: { id: RouteId; label: string; lcwra: boolean; note: string }[] = [
  { id: "terminal", label: "A doctor or nurse has said it may be 12 months or less to live", lcwra: true, note: "treated as having LCWRA without the form; the higher rate, with no three-month wait" },
  { id: "cancer", label: "Chemotherapy or radiotherapy for cancer: having it, about to, or recovering from it", lcwra: true, note: "treated as having LCWRA while it applies" },
  { id: "pregnancy", label: "Pregnant, and a doctor says work-related activity would put my health or the baby's at serious risk", lcwra: true, note: "treated as having LCWRA" },
  { id: "dialysis", label: "Regular weekly treatment: haemodialysis, plasmapheresis or feeding through a vein", lcwra: false, note: "treated as having LCW for weeks of treatment" },
  { id: "hospital", label: "In hospital as an in-patient, or recovering from it", lcwra: false, note: "treated as having LCW while in hospital and recovering" },
];

/** One activity's answer: what happens on a bad day, how many days are like that, and what happens on the others. */
export type Answer = { opt: string; days: Days; usual?: string };

export type WcaInputs = {
  whose: Whose;
  /** What you call them, for the messages. */
  name: string;
  stage: Stage;
  /** The date the first fit note went in (ISO), if known. */
  fitNote: string;
  /** The date the form is due back (ISO): the date on its letter plus four weeks. */
  formDue: string;
  /** The date on the decision letter (ISO). */
  decided: string;
  routes: RouteId[];
  /** Being found fit for work, or doing work-related activity, would seriously risk anyone's health. */
  risk: YesNo;
  /** Getting the health element, or waiting on an assessment, before 6 April 2026. */
  pre2026: YesNo;
  /** The condition is lifelong and the limit doesn't lift. */
  lifelong: YesNo;
  answers: Partial<Record<ActivityId, Answer>>;
};

export const BLANK_WCA: WcaInputs = {
  whose: "",
  name: "",
  stage: "",
  fitNote: "",
  formDue: "",
  decided: "",
  routes: [],
  risk: "",
  pre2026: "",
  lifelong: "",
  answers: {},
};

export function money(n: number): string {
  return formatMoney(Math.round(n), "£");
}

export function pounds2(n: number): string {
  return `£${n.toFixed(2)}`;
}

/** Add calendar months, holding the day (clamped to the month's end). */
export function addMonthsISO(iso: string, months: number): string {
  if (!isISODate(iso)) return iso;
  const [y, m, d] = iso.split("-").map(Number);
  const first = new Date(y, m - 1 + months, 1);
  const last = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const day = Math.min(d, last);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${first.getFullYear()}-${p(first.getMonth() + 1)}-${p(day)}`;
}

export type Scored = {
  id: ActivityId;
  n: number;
  part: Activity["part"];
  label: string;
  opt: Option;
  days: Days;
  usual: Option | null;
  /** Points that count on what's described (the bad-day answer on most days). */
  points: number;
  /** Points if the bad-day answer turns out to be true most of the time. */
  potential: number;
  /** Meets an LCWRA descriptor on what's described. */
  lcwra: boolean;
  /** Would meet one if the bad days turn out to be most days. */
  lcwraPotential: boolean;
};

/**
 * Score one activity. The bad-day answer counts if it's true on most days. If
 * not, what happens on the other days counts, and the bad-day answer is the
 * "potential": what it would be if a count shows it's most of the time.
 */
export function scoreOf(a: Activity, ans: Answer | undefined): Scored | null {
  if (!ans || !ans.opt) return null;
  const opt = a.options.find((o) => o.id === ans.opt);
  if (!opt) return null;
  const live = opt.points > 0 || opt.lcwra;
  const days: Days = ans.days || (!live ? "most" : "");
  const usualRaw = days && days !== "most" ? (a.options.find((o) => o.id === ans.usual) ?? null) : null;
  const usual = usualRaw && a.options.indexOf(usualRaw) < a.options.indexOf(opt) ? usualRaw : null;
  const base = usual ? usual.points : 0;
  const baseLcwra = !!usual && usual.lcwra;
  const points = days === "most" ? opt.points : base;
  const potential = days === "most" || days === "some" ? Math.max(opt.points, base) : base;
  const lcwra = days === "most" ? opt.lcwra : baseLcwra;
  const lcwraPotential = lcwra || ((days === "most" || days === "some") && opt.lcwra);
  return { id: a.id, n: a.n, part: a.part, label: a.label, opt, days, usual, points, potential, lcwra, lcwraPotential };
}

export type Verdict = "terminal" | "lcwra" | "lcw" | "close" | "unlikely";

export type WcaRead = {
  verdict: Verdict;
  other: boolean;
  name: string;
  stage: Exclude<Stage, "">;
  scored: Scored[];
  points: number;
  potential: number;
  /** The answers that meet an LCWRA descriptor on what's described. */
  lcwraHits: Scored[];
  /** Answers that would meet one if the bad days are most days. */
  lcwraNear: Scored[];
  routes: RouteId[];
  routeLcwra: boolean;
  routeLcw: boolean;
  risk: boolean;
  riskUnsure: boolean;
  /** The health element a month on what's described (0 if not LCWRA). */
  monthly: number;
  /** The rate that would apply if LCWRA is found. */
  rate: number;
  higher: "yes" | "maybe" | "no";
  /** Points-only LCW with no LCWRA: nothing extra a month. */
  lcwOnly: boolean;
  fitNote: string;
  /** Three months after the first fit note: the health element starts with the next assessment period. */
  relevantEnds: string;
  formDue: string;
  decided: string;
  mrBy: string;
  answered: number;
};

export function wcaReady(inp: WcaInputs): boolean {
  if (!inp.stage) return false;
  if (inp.routes.length) return true;
  if (inp.risk === "yes") return true;
  return ACTIVITIES.some((a) => {
    const s = scoreOf(a, inp.answers[a.id]);
    return !!s && (s.opt.points === 0 && !s.opt.lcwra ? true : !!s.days);
  });
}

export function readWca(inp: WcaInputs, today = todayISO()): WcaRead | null {
  if (!wcaReady(inp)) return null;
  const stage = inp.stage || "none";
  const scored = ACTIVITIES.map((a) => scoreOf(a, inp.answers[a.id])).filter((s): s is Scored => !!s);
  const points = scored.reduce((t, s) => t + s.points, 0);
  const potential = scored.reduce((t, s) => t + s.potential, 0);
  const lcwraHits = scored.filter((s) => s.lcwra);
  const lcwraNear = scored.filter((s) => !s.lcwra && s.lcwraPotential);
  const routes = ROUTES.filter((r) => inp.routes.includes(r.id)).map((r) => r.id);
  const terminal = routes.includes("terminal");
  const routeLcwra = ROUTES.some((r) => r.lcwra && routes.includes(r.id));
  const routeLcw = ROUTES.some((r) => !r.lcwra && routes.includes(r.id));
  const risk = inp.risk === "yes";
  const lcwraNow = routeLcwra || lcwraHits.length > 0;
  const lcwNow = points >= LCW_POINTS || routeLcw;
  let verdict: Verdict;
  if (terminal) verdict = "terminal";
  else if (lcwraNow) verdict = "lcwra";
  else if (lcwNow) verdict = "lcw";
  else if (lcwraNear.length || potential >= LCW_POINTS || risk) verdict = "close";
  else verdict = "unlikely";
  const higher: WcaRead["higher"] = terminal || inp.pre2026 === "yes" ? "yes" : inp.lifelong === "yes" ? "maybe" : "no";
  const rate = higher === "yes" ? LCWRA_PROTECTED : LCWRA_NEW;
  const fitNote = isISODate(inp.fitNote) ? inp.fitNote : stage === "none" ? today : "";
  const decided = stage === "decided" && isISODate(inp.decided) ? inp.decided : "";
  return {
    verdict,
    other: inp.whose === "other",
    name: inp.name.trim().slice(0, 30),
    stage,
    scored,
    points,
    potential,
    lcwraHits,
    lcwraNear,
    routes,
    routeLcwra,
    routeLcw,
    risk,
    riskUnsure: inp.risk === "unsure",
    monthly: verdict === "lcwra" || verdict === "terminal" ? rate : 0,
    rate,
    higher,
    lcwOnly: verdict === "lcw",
    fitNote,
    relevantEnds: fitNote ? addMonthsISO(fitNote, 3) : "",
    formDue: stage === "form" && isISODate(inp.formDue) ? inp.formDue : "",
    decided,
    mrBy: decided ? addMonthsISO(decided, 1) : "",
    answered: scored.length,
  };
}

/* ---------------------------------------------------------------- prose -- */

function whoCap(read: WcaRead): string {
  if (!read.other) return "You";
  const n = read.name || "They";
  return n[0].toUpperCase() + n.slice(1);
}

function verb(read: WcaRead, you: string, they: string): string {
  return read.other ? they : you;
}

function listOf(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function labels(list: Scored[]): string {
  return listOf(list.map((s) => s.label.toLowerCase()));
}

export function rateLine(read: Pick<WcaRead, "higher">): string {
  return read.higher === "yes"
    ? `${pounds2(LCWRA_PROTECTED)} a month`
    : read.higher === "maybe"
      ? `${pounds2(LCWRA_NEW)} a month, or ${pounds2(LCWRA_PROTECTED)} if the severe conditions criteria are met`
      : `${pounds2(LCWRA_NEW)} a month`;
}

export function wcaHeadline(read: WcaRead): string {
  switch (read.verdict) {
    case "terminal":
      return `Tell the DWP today: the health element at ${pounds2(LCWRA_PROTECTED)} a month, no form, no wait.`;
    case "lcwra":
      return read.routeLcwra && !read.lcwraHits.length
        ? `${whoCap(read)} should be treated as having LCWRA: the health element, ${rateLine(read)}.`
        : `${whoCap(read)} ${verb(read, "meet", "meets")} the health element test: ${rateLine(read)}.`;
    case "lcw":
      return read.lcwraNear.length || read.risk
        ? `${read.points} points is the first test, which pays nothing extra. The health element turns on one sentence.`
        : `${read.points} points: the first test, but it pays nothing extra on its own.`;
    case "close":
      return read.lcwraNear.length
        ? `Close: the health element turns on how often the bad days are.`
        : read.risk && read.potential < LCW_POINTS
          ? `The points fall short, but the risk route may apply.`
          : `Close: ${read.potential} points if the bad days count, ${read.points} on what you've said.`;
    case "unlikely":
      return read.answered < EARLY
        ? `So far: ${read.points} point${read.points === 1 ? "" : "s"}, and no health element sentence. Keep going.`
        : `Probably not on what you've described.`;
  }
}

export function wcaBody(read: WcaRead): string {
  const parts: string[] = [];
  const t = read.other ? "they" : "you";
  const yearly = (m: number) => money(m * 12);
  switch (read.verdict) {
    case "terminal":
      parts.push(
        `When a doctor or nurse says someone may have 12 months or less to live, Universal Credit treats them as having limited capability for work and work-related activity without the questionnaire or an assessment. The health element is paid at the higher rate (${pounds2(LCWRA_PROTECTED)} a month, about ${yearly(LCWRA_PROTECTED)} a year), with no three-month wait. Report it in the journal or by phone, and ask the doctor or nurse for an SR1 form.`,
      );
      return parts.join(" ");
    case "lcwra": {
      const via: string[] = [];
      if (read.lcwraHits.length) via.push(`what ${t} described for ${labels(read.lcwraHits)} meets a health element descriptor on its own`);
      if (read.routeLcwra)
        via.push(
          `${listOf(ROUTES.filter((r) => r.lcwra && read.routes.includes(r.id)).map((r) => (r.id === "cancer" ? "cancer treatment" : r.id === "pregnancy" ? "a pregnancy risk" : "end of life")))} means ${t} should be treated as meeting the test without any descriptor`,
        );
      const lead = via.join("; and ");
      parts.push(
        `${lead.charAt(0).toUpperCase()}${lead.slice(1)}. That's limited capability for work and work-related activity (LCWRA): the health element of ${pounds2(read.monthly)} a month (about ${yearly(read.monthly)} a year), and no job search or work-related requirements.${read.lcwraHits.length ? " It doesn't take any points: one descriptor is enough." : ""} ${read.points >= LCW_POINTS ? `The ${read.points} points are the first test, which comes with it.` : ""}`.trim(),
      );
      if (read.higher === "maybe")
        parts.push(
          `New claims since 6 April 2026 get ${pounds2(LCWRA_NEW)} unless the severe conditions criteria are met: the descriptor applies all the time, from a lifelong condition, with no realistic prospect of getting better. Say so plainly on the form, and ask the doctor to say it too.`,
        );
      break;
    }
    case "lcw":
      parts.push(
        `${read.points} points is limited capability for work (LCW). Since April 2017 that brings no extra money on a new claim. It does mean no job searching (only "work preparation", like a CV or a course), and a work allowance: the first ${money(WA_HOUSING)} a month of earnings (${money(WA_NO_HOUSING)} without help with rent) doesn't reduce Universal Credit. The money is in the second test, the health element: ${rateLine(read)}, about ${yearly(read.rate)} a year.`,
      );
      if (read.lcwraNear.length)
        parts.push(
          `And it's close. For ${labels(read.lcwraNear)}, the bad-day answer meets a health element descriptor on its own. If it's true most of the time, that's the health element, whatever the points. Count a fortnight before writing that answer.`,
        );
      else
        parts.push(
          `No answer so far reaches a health element sentence. Go through again for a bad day, and look at the two eating questions: they score no points, but either can be enough on its own.`,
        );
      break;
    case "close":
      if (read.lcwraNear.length)
        parts.push(
          `On what happens most days, it's ${read.points} point${read.points === 1 ? "" : "s"} and no health element sentence. But for ${labels(read.lcwraNear)}, the bad-day answer meets a health element descriptor on its own, and ${t}'ve said it's true on some days. The DWP looks at what's true most of the time. If a two-week count shows it's more than half the days, it's the health element, ${rateLine(read)}.`,
        );
      else if (read.potential >= LCW_POINTS)
        parts.push(
          `Counting only most days, it's ${read.points} points (15 is the line). If the bad days count, it's ${read.potential}. Count a fortnight before writing those answers.`,
        );
      break;
    case "unlikely":
      parts.push(
        read.answered < EARLY
          ? `The first test needs 15 points, added across every activity, physical and mental. The second needs just one sentence. Go through the rest, including the two eating questions at the end.`
          : `${read.points} point${read.points === 1 ? "" : "s"} (15 is the line), and no answer reaches a health element sentence. Before deciding, go through each activity again for a bad day, and ask of each thing ${t} "can" do: safely? again, soon after? in a reasonable time? without paying for it the next day? If not, ${t} can't, for the form's purposes.`,
      );
      break;
  }
  if (read.risk && read.verdict !== "lcwra")
    parts.push(
      `There's also the risk route: if being found fit for work, or being made to do work-related activity, would put anyone's physical or mental health at substantial risk, ${t} should be treated as having LCW or LCWRA even without the points. It's the route that matters most for serious mental illness. It has to be said, with the reasons, in the form's extra box and by whoever treats ${read.other ? "them" : "you"}.`,
    );
  else if (read.riskUnsure && read.verdict !== "lcwra")
    parts.push(
      `If being made to look for work or go to appointments could trigger a crisis or a relapse, that's the risk route: say so on the form, with what happened last time.`,
    );
  if (read.stage === "decided" && read.verdict !== "unlikely")
    parts.push(
      `If the decision said otherwise, ask for a mandatory reconsideration${read.mrBy ? ` by ${letterDate(read.mrBy)}` : " within one month of the date on it"}, saying which descriptor or route applies and why, with the day count and any letters.`,
    );
  if (read.routeLcw && !read.routeLcwra)
    parts.push(`Hospital stays and regular weekly treatment like dialysis mean ${t} should be treated as having LCW while they apply.`);
  if (read.relevantEnds && read.verdict !== "unlikely")
    parts.push(
      read.stage === "none"
        ? `The health element isn't paid until three months after the first fit note goes in, so the clock starts when it's sent: send it today and the three months end on ${letterDate(read.relevantEnds)}.`
        : `The health element is paid from the assessment period after the three months from the first fit note: ${read.fitNote ? `here, after ${letterDate(read.relevantEnds)}` : "check the date the first one went in"}. If the decision comes later, it's backdated.`,
    );
  return parts.join(" ");
}

export type Tile = { label: string; value: string; note: string };

export function tilesOf(read: WcaRead): Tile[] {
  const out: Tile[] = [];
  if (read.verdict === "terminal") {
    out.push({ label: "A month", value: pounds2(LCWRA_PROTECTED), note: "the higher rate, from the date it's reported" });
    return out;
  }
  out.push({
    label: "First test",
    value: `${read.points} pts`,
    note: read.potential > read.points ? `${read.potential} if the bad days count; 15 is the line` : "15 is the line; pays nothing extra on its own",
  });
  out.push({
    label: "Second test",
    value: read.lcwraHits.length || read.routeLcwra ? "Met" : read.lcwraNear.length ? "Close" : "Not yet",
    note: read.lcwraHits.length
      ? `by ${read.lcwraHits[0].label.toLowerCase()}${read.lcwraHits.length > 1 ? ` and ${read.lcwraHits.length - 1} more` : ""}`
      : read.routeLcwra
        ? "by the treatment route"
        : read.lcwraNear.length
          ? `if ${read.lcwraNear[0].label.toLowerCase()} is most days`
          : "one sentence is enough; no points needed",
  });
  out.push(
    read.monthly > 0
      ? { label: "A month", value: pounds2(read.monthly), note: `about ${money(read.monthly * 12)} a year${read.higher === "maybe" ? `; ${pounds2(LCWRA_PROTECTED)} if the severe conditions criteria are met` : ""}` }
      : { label: "If met", value: pounds2(read.rate), note: `a month, about ${money(read.rate * 12)} a year` },
  );
  return out;
}

/* ------------------------------------------------------- the form drafts -- */

export type Draft = { id: string; title: string; prompt: string; text: string };

function follow(sentence: string): string {
  return /^I\b/.test(sentence) ? sentence : sentence.charAt(0).toLowerCase() + sentence.slice(1);
}

function draftFor(s: Scored, a: Activity): Draft {
  const opening =
    s.days !== "most" && s.usual && (s.usual.points > 0 || s.usual.lcwra)
      ? `${s.usual.draft} On bad days, which are [number] days out of 7, it's worse: ${follow(s.opt.draft)}`
      : s.days !== "most" && s.usual
        ? `On better days I can manage this, but on bad days, which are [number] days out of 7, ${follow(s.opt.draft)}`
        : s.opt.draft;
  const reliability =
    s.id === "move"
      ? "Afterwards I'm [in pain / breathless / exhausted] for [how long], and on [number] days a week I can't go out at all. I [don't / can't] use a wheelchair, because [I'd need someone to push it / my arms and shoulders can't propel one / I've never been assessed for one]."
      : a.part === "mental"
        ? `Without help, ${a.without}. Someone [name, relationship] helps by [what they do], about [how often].`
        : `If I try, it takes me [how long], it hurts [where], and I [can't do it again for [how long] / pay for it the next day]. When I've pushed on, ${a.without}.`;
  const tests = [s.opt.points ? `${s.opt.points} point${s.opt.points === 1 ? "" : "s"} for the first test` : "no points for the first test", s.opt.lcwra ? "meets the health element test on its own" : ""].filter(Boolean).join(", and ");
  return {
    id: s.id,
    title: `${a.label}`,
    prompt: `On most days: ${tests}.${s.points !== s.opt.points || s.lcwra !== s.opt.lcwra ? ` On what you've said now: ${s.points} point${s.points === 1 ? "" : "s"}${s.lcwra ? ", health element met" : ""}.` : ""} Tick the box that fits, then write in the space under it: that's where the days, the distances and the examples go.`,
    text: `${opening} ${s.days === "most" ? "This is how it is on most days." : s.days === "some" ? "[Count a fortnight: if the bad days are more than half, say so, with the number.]" : ""}

${reliability}

[One real example: On [date], I [what happened].]`,
  };
}

function variesDraft(read: WcaRead): Draft {
  return {
    id: "varies",
    title: "How it varies (for the extra information box)",
    prompt: "The form asks about each activity in turn. Say once how it changes from day to day, so nobody reads one good answer as every day.",
    text: `My condition varies. In a typical week I have about [number] bad days, when [what I can't do], and [number] better days, when I can [what], but slowly and with [pain / exhaustion], and I pay for it the next day with [what].

I kept a record for [two weeks]: out of 14 days, [number] were bad days. I have answered each question for how things are most of the time, not my best days.${read.lcwraNear.length ? `

For ${labels(read.lcwraNear)}, the bad-day answer was true on [number] days out of 14.` : ""}`,
  };
}

function riskDraft(): Draft {
  return {
    id: "risk",
    title: "Substantial risk (for the extra information box)",
    prompt: "Only if it's true. This is the route for someone whose health would be put at serious risk by being found fit for work, or by being made to do work-related activity. Say what would happen and why, with what happened before, and ask whoever treats you to say it too.",
    text: `I believe that if I were found capable of work, or required to take part in work-related activity, there would be a substantial risk to [my mental / physical health / the health of others], because [reason].

The last time I [was under pressure to look for work / had to attend appointments / was in work], [what happened, e.g. I relapsed / was admitted to hospital on [date] / self-harmed / stopped eating].

I am under the care of [name, e.g. the community mental health team / my GP / consultant], who can confirm this. [My medication / treatment] has not reduced the risk enough because [reason].`,
  };
}

export function draftsOf(read: WcaRead): Draft[] {
  if (read.verdict === "terminal") return [];
  const out: Draft[] = [];
  for (const s of read.scored) {
    if (s.potential === 0 && !s.lcwraPotential) continue;
    out.push(draftFor(s, activityOf(s.id)));
  }
  if (out.length) out.push(variesDraft(read));
  if (read.risk || read.riskUnsure) out.push(riskDraft());
  return out;
}

/** What turns a true claim into the wrong group. */
export function formRules(read: WcaRead): string[] {
  const t = read.other ? "they" : "you";
  return [
    `It's two tests on one form. 15 points is the first, and pays nothing extra. Any one health element sentence is the second, and that's the money. If the top answer in an activity is true, don't settle for a lower one because it feels less dramatic.`,
    `Answer the eating and drinking, and chewing and swallowing, questions even if they seem beside the point. They score no points, but needing someone there to prompt ${t === "you" ? "you" : "them"} to eat, because of depression for example, meets the second test on its own.`,
    `Something only counts as done if ${t} can do it reliably: safely, to a reasonable standard, again soon after, and in a reasonable time. Walking 50 metres once and then needing ten minutes is not walking 50 metres.`,
    `Answer for most of the time, not the best day. If it varies, say how many days a week, and keep a two-week count first.`,
    `Describe the effect, not the diagnosis: distances, minutes, days a week, and one real example with a date. "I have to stop after about 30 metres, the length of three buses" beats "I can't walk far".`,
    `If being found fit for work or made to go to appointments would put ${t === "you" ? "your" : "their"} health or anyone else's at serious risk, say so in the extra box, with what happened last time. It's a route of its own.`,
    `Send it within four weeks of the date on the letter, recorded, with copies of what you already have (care plan, clinic letters, prescription list). Don't hold it back waiting for a new letter. Photocopy every page first.`,
    `Many decisions are made from the form alone. If there's an assessment, ask for it to be recorded, take someone with ${t === "you" ? "you" : "them"}, and describe a bad day; don't perform a good one.`,
  ];
}

/* --------------------------------------------------------------- checks -- */

export function checksOf(read: WcaRead): string[] {
  const t = read.other ? "they" : "you";
  const out: string[] = [];
  out.push(`It isn't about whether ${t} can do ${read.other ? "their" : "your"} old job, or any job the DWP has in mind. It's the descriptors, scored the same for everyone.`);
  out.push(
    `Two rates since 6 April 2026: ${pounds2(LCWRA_PROTECTED)} a month for anyone already getting the health element before then (or waiting on an assessment that started before then), for the terminally ill, and for new claims that meet the severe conditions criteria; ${pounds2(LCWRA_NEW)} for other new claims. ${read.higher === "yes" ? "You've said the higher rate applies here; keep the old award letter or journal message that shows the date." : ""}`.trim(),
  );
  out.push("Keep sending fit notes, covering every day, until the decision. A gap can be read as being well enough to work.");
  out.push("The form is now the WCA50. It replaced the UC50 on 24 November 2025; the questions and the descriptors didn't change.");
  out.push("PIP is a different test, with different questions. A PIP award doesn't decide this one, and this doesn't decide PIP, but the same letters and the same day count help both.");
  out.push("On new-style ESA instead of Universal Credit? The descriptors are the same, but the money and the groups have different names. In Northern Ireland the Department for Communities runs the same test.");
  out.push("If the decision is wrong, ask for a mandatory reconsideration within one month of the date on it, then appeal. A large share of work capability appeals succeed, often on evidence the form left out.");
  return out;
}

/* ---------------------------------------------------------------- dates -- */

export type DateLine = { on: string; title: string; body: string };

export function remindersOf(read: WcaRead, today: string): DateLine[] {
  const out: DateLine[] = [];
  const whose = read.other ? (read.name ? `${read.name}'s ` : "their ") : "";
  if (read.verdict === "terminal") {
    out.push({ on: today, title: "Report it in the Universal Credit journal or by phone", body: "Say a doctor or nurse has said it may be 12 months or less, and that an SR1 form is coming. The health element starts without the three-month wait." });
    return out;
  }
  if (read.stage === "none") {
    out.push({ on: today, title: `Report ${whose}health condition and send the fit note`, body: "In the Universal Credit journal: say you can't work because of your health, and upload the fit note. The three months before the health element is paid start from this date." });
    if (read.relevantEnds) out.push({ on: read.relevantEnds, title: "Three months since the first fit note", body: "The health element is paid from the next assessment period if the decision is LCWRA, backdated if the decision comes later." });
  }
  if (read.stage === "waiting" || read.stage === "none")
    out.push({ on: today, title: "Start the two-week day count", body: "Each evening, tick the activities that were bad that day. When the form comes, you'll know how many days out of 14." });
  if (read.stage === "form" || read.stage === "review") {
    out.push({ on: today, title: "Start the two-week day count", body: "Each evening, tick the activities that were bad. Fill the form in from the count, not from memory." });
    if (read.formDue) {
      out.push({ on: addDaysISO(read.formDue, -7), title: "Post the form this week", body: `Photocopy every page first. It's due back by ${letterDate(read.formDue)}. Send it recorded, or ask for more time in the journal before then.` });
      out.push({ on: read.formDue, title: "The form is due back", body: "Late without a good reason and the DWP can treat you as fit for work. If it's late, send it anyway, with the reason in writing." });
    }
  }
  if (read.stage === "waiting" && read.relevantEnds)
    out.push({ on: read.relevantEnds, title: "Three months since the first fit note", body: "If the decision is LCWRA, the health element is paid from the next assessment period, or backdated to it." });
  if (read.stage === "decided" && read.mrBy) {
    out.push({ on: addDaysISO(read.mrBy, -7), title: "Ask for the mandatory reconsideration this week", body: "In the journal, in writing. Say which descriptors apply and why, and ask for the assessment report." });
    out.push({ on: read.mrBy, title: "Last day for a mandatory reconsideration", body: "One month from the decision. Later is possible within 13 months with a good reason, but don't rely on it." });
  }
  return out.filter((d) => isISODate(d.on) && d.on >= today).sort((a, b) => (a.on < b.on ? -1 : a.on > b.on ? 1 : 0));
}

/* ------------------------------------------------------------- messages -- */

export type Message = { id: string; title: string; note: string; text: string };

export function messagesOf(read: WcaRead): Message[] {
  const out: Message[] = [];
  const we = read.other ? `${read.name || "[name]"}` : "I";
  if (read.stage === "none" || read.verdict === "terminal")
    out.push({
      id: "journal",
      title: read.verdict === "terminal" ? "To the journal: end of life" : "To the journal: reporting the condition",
      note: read.verdict === "terminal" ? "Or call the Universal Credit helpline. Someone else can report it for the claimant." : "Upload the fit note with it. The three months start from when the DWP has the evidence, so don't wait for the next appointment.",
      text:
        read.verdict === "terminal"
          ? `${we} ${read.other ? "has" : "have"} been told by [doctor / nurse] that ${read.other ? "they" : "I"} may have 12 months or less to live. Please treat this as a claim for the LCWRA element under the special rules for end of life. An SR1 form is being sent by [name]. Please confirm what else you need.`
          : `${we} can't work because of ${read.other ? "their" : "my"} health. ${read.other ? "Their" : "My"} fit note from [GP / hospital], dated [date], is attached; it covers [dates].

Please record today as the date ${read.other ? "they" : "I"} reported this, and start the work capability assessment. ${read.other ? "They" : "I"} will keep sending fit notes until the decision.${read.routes.includes("cancer") ? "\n\nI am having [chemotherapy / radiotherapy] for cancer, which I understand means I should be treated as having limited capability for work and work-related activity." : ""}`,
    });
  if (read.stage === "form")
    out.push({
      id: "time",
      title: "To the journal: asking for more time",
      note: "Ask before the due date, in the journal, and keep the reply. If it's already late, send the form anyway with the reason.",
      text: `${we} received the capability for work questionnaire (WCA50) on [date], due back by ${read.formDue ? letterDate(read.formDue) : "[date]"}. Because of ${read.other ? "their" : "my"} condition, ${read.other ? "they need" : "I need"} more time to complete it [and I am waiting for help from [Citizens Advice / support worker] on [date]]. Please confirm a new date of [date]. Thank you.`,
    });
  if (read.verdict !== "unlikely" && read.verdict !== "terminal") {
    const rows = [...read.lcwraHits, ...read.lcwraNear];
    out.push({
      id: "letter",
      title: "To the GP, consultant, nurse or support worker",
      note: "Not required, and don't wait for it. A short letter about what the condition stops someone doing, and how often, does more than a list of diagnoses. Some surgeries charge.",
      text: `Dear [name],

${read.other ? `${read.name || "[name]"} (date of birth [date]) is` : "I (date of birth [date]) am"} being assessed for Universal Credit's work capability assessment. Could you write a short letter about how ${read.other ? "their" : "my"} condition affects what ${read.other ? "they" : "I"} can do reliably, and how often? In particular:

${(rows.length ? rows : read.scored.filter((s) => s.potential > 0)).map((s) => `- ${s.label}: ${s.opt.label.charAt(0).toLowerCase() + s.opt.label.slice(1)}`).join("\n") || "- [activities]"}${read.risk || read.riskUnsure ? `\n\nAnd, if you agree, whether being found fit for work or required to do work-related activity would put ${read.other ? "their" : "my"} health, or anyone else's, at substantial risk, and why.` : ""}${read.higher === "maybe" ? `\n\nIt would also help to say whether the condition is lifelong, and whether the limitation is constant.` : ""}

Thank you.

[Name]`,
    });
    out.push({
      id: "assessment",
      title: "Before the assessment: recording and adjustments",
      note: "You can ask for a phone or video assessment to be recorded, and for reasonable adjustments. Ask as soon as the appointment letter comes.",
      text: `Reference / NI number: [number]

I have a work capability assessment on [date]. Please arrange for it to be audio recorded, and send me a copy of the assessment report with the decision.

Because of my condition, I need these adjustments: [a home visit / a phone assessment / a ground-floor room / breaks / [name] to be with me].

Thank you,
[Name]`,
    });
  }
  return out;
}

export function keepList(): string[] {
  return [
    "The date the first fit note went in, and every fit note since: the three months count from the first.",
    "The two-week day count, which is your evidence for 'most of the time'.",
    "A photocopy or photos of every page of the form, and the proof of postage.",
    "Copies of every letter you send with it, and the journal messages.",
    "The decision, and ask for the assessment report: a decision starts a one-month clock.",
  ];
}

export function wcaRule(read: WcaRead): string {
  if (read.verdict === "terminal") return "I report it today, under the special rules, and don't wait for the form.";
  if (read.verdict === "unlikely") return "I come back if something changes, and count a fortnight before deciding.";
  return "I answer every question for most of the time, look for the one sentence as well as the points, and send it by the date.";
}

export function wcaSummary(read: WcaRead, today = todayISO()): string {
  const lines = [`Universal Credit health form: ${wcaHeadline(read)}`, "", wcaBody(read), ""];
  const rows = read.scored.filter((s) => s.potential > 0 || s.lcwraPotential);
  if (rows.length) {
    lines.push("By activity (points counted / if the bad days count; * meets the health element test):");
    for (const s of rows) lines.push(`- ${s.label}: ${s.points} / ${s.potential}${s.lcwra ? " *" : s.lcwraPotential ? " (* if most days)" : ""}`);
    lines.push("");
  }
  const drafts = draftsOf(read);
  if (drafts.length) {
    lines.push("Draft answers for the form (fill in the brackets):", "");
    for (const d of drafts) lines.push(`## ${d.title}`, d.text, "");
  }
  lines.push("Writing the form:");
  for (const r of formRules(read)) lines.push(`- ${r}`);
  lines.push("", "Checks:");
  for (const c of checksOf(read)) lines.push(`- ${c}`);
  const rem = remindersOf(read, today);
  if (rem.length) {
    lines.push("", "Dates:");
    for (const d of rem) lines.push(`- ${letterDate(d.on)}: ${d.title}. ${d.body}`);
  }
  lines.push(
    "",
    `Rule: ${wcaRule(read)}`,
    "",
    `2026/27: health element ${pounds2(LCWRA_NEW)} or ${pounds2(LCWRA_PROTECTED)} a month. From https://bettereveryday.vercel.app/wca. A scoring of what you entered, not advice; the DWP decides.`,
  );
  return lines.join("\n");
}

/* -------------------------------------------------------------- parsing -- */

const WHOSES: Exclude<Whose, "">[] = ["mine", "other"];
const STAGES: Exclude<Stage, "">[] = ["none", "waiting", "form", "review", "decided"];
const YESNOS: Exclude<YesNo, "">[] = ["yes", "no", "unsure"];
const DAYSES: Exclude<Days, "">[] = ["most", "some", "few"];
const ROUTE_IDS: RouteId[] = ROUTES.map((r) => r.id);

function oneOf<T extends string>(v: unknown, list: T[]): T | "" {
  return typeof v === "string" && (list as string[]).includes(v) ? (v as T) : "";
}

function dateOf(v: unknown): string {
  return typeof v === "string" && isISODate(v) ? v : "";
}

export function parseWcaInputs(raw: unknown): WcaInputs {
  if (!raw || typeof raw !== "object") return BLANK_WCA;
  const v = raw as Record<string, unknown>;
  const answers: Partial<Record<ActivityId, Answer>> = {};
  const a = v.answers && typeof v.answers === "object" ? (v.answers as Record<string, unknown>) : {};
  for (const act of ACTIVITIES) {
    const o = a[act.id] as Record<string, unknown> | undefined;
    if (!o || typeof o !== "object") continue;
    const ids = act.options.map((x) => x.id);
    const opt = oneOf(o.opt, ids);
    if (!opt) continue;
    const usual = oneOf(o.usual, ids);
    answers[act.id] = usual ? { opt, days: oneOf(o.days, DAYSES), usual } : { opt, days: oneOf(o.days, DAYSES) };
  }
  return {
    whose: oneOf(v.whose, WHOSES),
    name: typeof v.name === "string" ? v.name.slice(0, 30) : "",
    stage: oneOf(v.stage, STAGES),
    fitNote: dateOf(v.fitNote),
    formDue: dateOf(v.formDue),
    decided: dateOf(v.decided),
    routes: Array.isArray(v.routes) ? (v.routes.filter((r) => ROUTE_IDS.includes(r as RouteId)) as RouteId[]) : [],
    risk: oneOf(v.risk, YESNOS),
    pre2026: oneOf(v.pre2026, YESNOS),
    lifelong: oneOf(v.lifelong, YESNOS),
    answers,
  };
}

/**
 * The worked example: Dana is 52, with COPD, and sent a first fit note on 2
 * November 2026. The bus stop is 100 metres away and Dana gets there with one
 * stop, so the box ticked is "stop before 100 metres": 9 points. With an hour
 * at most sitting at a desk (6), that's 15: the first test, which pays nothing
 * extra. But the stop is after about 60 metres, and it's ten minutes before
 * the next stretch, on most days.
 * That's the "can't repeat 50 metres within a reasonable time" half of the
 * top mobilising descriptor, which meets the health element test on its own.
 */
export function wcaExample(): WcaInputs {
  return {
    ...BLANK_WCA,
    whose: "mine",
    stage: "form",
    fitNote: "2026-11-02",
    formDue: "2026-12-29",
    pre2026: "no",
    lifelong: "no",
    risk: "no",
    answers: {
      move: { opt: "r", days: "most" },
      stand: { opt: "c", days: "most" },
    },
  };
}

/** The same case, answered as a distance: 100 metres. */
export function wcaExampleAsDistance(): WcaInputs {
  const ex = wcaExample();
  return { ...ex, answers: { ...ex.answers, move: { opt: "c", days: "most" } } };
}
