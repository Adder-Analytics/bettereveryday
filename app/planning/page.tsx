import type { Metadata } from "next";
import PlanningClient from "./PlanningClient";

export const metadata: Metadata = {
  title: "A Planning Application Next Door: Object, and What Actually Counts? — Better Every Day",
  description:
    "A letter or a notice on a lamp post: next door wants to extend. You have 21 days. The council can only weigh planning points (privacy, light, a wall that looms, noise, parking, the look of the street) and must set aside views, house prices, boundaries and builders. Sort what counts from what doesn't, get the specifics the officer needs, and write the objection in their terms, ending with the conditions you'd accept. Also: the larger-home-extension notice, a late comment, a grant, a refusal, an appeal, and building without permission.",
  openGraph: {
    title: "A Planning Application Next Door: Object, and What Actually Counts? — Better Every Day",
    description:
      "The decision is a report that answers each objection. Write for the report: which window, which room, how far, and the condition you'd accept.",
    type: "website",
  },
};

export default function PlanningPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          A planning application next door: object, and what actually counts?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          A letter from the council, or a notice cable-tied to a lamp post: next door wants a two-storey extension, and
          you have 21 days to comment. The first draft writes itself. It&rsquo;ll ruin the view, knock thousands off the
          house, and the builders will be a nightmare.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          None of those three counts. The decision is made by a planning officer, in a report that lists each objection
          and answers it, and the officer can only weigh <strong>planning harm</strong>: privacy, light, a wall that
          looms, noise, parking, the look of the street. Since 31 October 2026, officers decide householder applications
          in England, and the number of objections no longer sends one to committee. This tool sorts what you&rsquo;re
          worried about into what counts and what doesn&rsquo;t, asks for the specifics that make a point usable, and
          writes the letter in the officer&rsquo;s terms, ending with the change or condition you&rsquo;d accept.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For England, Wales, Scotland and Northern Ireland. Nothing you enter is sent anywhere; it stays in your
          browser.
        </p>
      </header>
      <PlanningClient />
    </div>
  );
}
