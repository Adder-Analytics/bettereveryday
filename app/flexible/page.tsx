import type { Metadata } from "next";
import Link from "next/link";
import FlexibleClient from "./FlexibleClient";

export const metadata: Metadata = {
  title: "Flexible Working: Ask So It's Hard to Refuse, and What If They Say No? — Better Every Day",
  description:
    "Different hours, fewer days, working from home, term-time. Writes the statutory request with an answer to each of the eight reasons an employer can refuse, dates the two-month decision, checks a refusal against the rules, and writes the appeal.",
  openGraph: {
    title: "Flexible Working: Ask So It's Hard to Refuse, and What If They Say No? — Better Every Day",
    description:
      "An employer can refuse a flexible working request for one of eight reasons, only after talking to you, within two months. Write their no before you ask, and answer it in the request.",
    type: "website",
  },
};

export default function FlexiblePage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Flexible working: ask so it&rsquo;s hard to refuse, and what if they say no?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          You want to start at 8 and leave at 4 for the school run, or drop a day, or work from home twice a week. You
          send a two-line email. Twelve days later the answer comes back in two lines too: no, &ldquo;we need full
          cover.&rdquo; Nobody sat down with you.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          <strong>An employer can refuse for only eight reasons, only after talking to you, and has two months to
          decide.</strong>{" "}You can ask from your first day, twice a year. Most refusals reach for one of the same
          few reasons, so the strongest request answers them before they&rsquo;re given. This tool lists the ones
          they&rsquo;re likeliest to use for what you&rsquo;re asking, writes the request, dates the decision, checks a
          refusal against the rules, and writes the appeal.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For employees in Great Britain, with a cautious read for Northern Ireland. Treated badly or let go after
          asking?{" "}
          <Link href="/dismissed" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            The dismissal tool
          </Link>{" "}
          has the tribunal deadlines. A reading of what you enter, not legal advice. Nothing you enter is sent
          anywhere; it stays in your browser.
        </p>
      </header>
      <FlexibleClient />
    </div>
  );
}
