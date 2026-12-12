import type { Metadata } from "next";
import Link from "next/link";
import WcaClient from "./WcaClient";

export const metadata: Metadata = {
  title: "The Universal Credit Health Form: Which Test, and What Do You Write? — Better Every Day",
  description:
    "The work capability form (WCA50, which replaced the UC50) is two tests on one page: 15 points for limited capability for work, which pays nothing extra, and any single descriptor for the health element (£217.26 or £429.80 a month). Score both from bad days and how often, see which answer meets the second test on its own, date the three-month wait from the first fit note, and get draft answers.",
  openGraph: {
    title: "The Universal Credit Health Form: Which Test, and What Do You Write? — Better Every Day",
    description:
      "15 points pays nothing extra; one sentence pays the health element. Score both tests on the WCA50 from bad days and how often, and draft each answer.",
    type: "website",
  },
};

export default function WcaPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          The Universal Credit health form: which test, and what do you write?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          Send Universal Credit a fit note and a form follows: the capability for work questionnaire (the WCA50, which
          replaced the UC50 in November 2025). It looks like one list of questions, and most people fill it in as if more
          points meant more money. It doesn&rsquo;t. The form hides two tests. Fifteen points, added across every activity,
          is <em>limited capability for work</em>: no job searching, but on a new claim, no extra money. The money is the
          second test, <em>limited capability for work-related activity</em>: the health element, £217.26 a month for most
          new claims (£429.80 for some). It takes no points at all. Any one of its sentences is enough.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          Most of those sentences are the top answer in an activity, so they&rsquo;re easy to step past for a milder one
          that feels more honest. Two of them, about eating and swallowing, score no points and look beside the point. One
          hides in a single word: not being able to walk 50 metres <em>again</em> within a reasonable time. This tool asks
          what happens on a bad day and how often, scores both tests, marks every answer that meets the second on its own,
          dates the three-month wait from the first fit note, and drafts each answer.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For Universal Credit anywhere in the UK (new-style ESA uses the same descriptors). 2026/27 rates. A scoring of
          what you enter, not advice; the DWP decides. Nothing you enter is sent anywhere; it stays in your browser. Already
          had a decision? See{" "}
          <Link href="/challenge" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            the DWP said no
          </Link>
          .
        </p>
      </header>
      <WcaClient />
    </div>
  );
}
