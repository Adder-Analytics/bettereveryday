import type { Metadata } from "next";
import Link from "next/link";
import ExclusionClient from "./ExclusionClient";

export const metadata: Metadata = {
  title: "Excluded From School: Which Meeting, Which Clock, and What Do You Write? — Better Every Day",
  description:
    "A suspension, a permanent exclusion, or a child sent home without a letter. The law counts suspension days per term: over 5 you can make the governors meet, over 15 they must, within 15 school days. Count your child's days, date the meeting and day-6 education in school days, and get the letter for your stage. England.",
  openGraph: {
    title: "Excluded From School: Which Meeting, Which Clock, and What Do You Write? — Better Every Day",
    description:
      "Every short suspension counts towards the term's total, and the total decides who has to meet. Count the days, date the deadlines in school days, and write to the governors.",
    type: "website",
  },
};

export default function ExclusionPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Excluded from school: which meeting, which clock, and what do you write?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          A call to collect your child &ldquo;to calm down&rdquo;. A letter saying three days. Then another. Most
          families take each one on its own: a few days, already served, nothing to appeal. The law doesn&rsquo;t. It
          counts suspension days <em>per term</em>, and the total decides who has to listen. More than 5 and you can make
          the governors meet. More than 15, or a permanent exclusion, and they must, within 15 school days, whether or
          not you ask.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          That meeting is the place a decision can be undone: an independent review panel, later, can&rsquo;t put a
          child back in school. And being sent home without a letter isn&rsquo;t a softer option; it&rsquo;s an
          exclusion with none of the protections. This tool counts the term, dates the meeting, day-6 education and the
          review deadline in school days, and writes the letter for where you are.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For maintained schools, academies and pupil referral units in England, under the DfE&rsquo;s 2024 statutory
          guidance; Wales, Scotland and Northern Ireland get a pointer. A reading of what you enter, not legal advice.
          Nothing you enter is sent anywhere; it stays in your browser. Need more support at school, not just a fairer
          hearing? See{" "}
          <Link href="/ehcp" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            an EHC plan for your child
          </Link>
          .
        </p>
      </header>
      <ExclusionClient />
    </div>
  );
}
