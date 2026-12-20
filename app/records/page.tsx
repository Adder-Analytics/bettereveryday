import type { Metadata } from "next";
import RecordsClient from "./RecordsClient";

export const metadata: Metadata = {
  title: "Your Records: Get What They Hold on You, and What If They Don't Reply? — Better Every Day",
  description:
    "A subject access request gets you a copy of what an employer, insurer, lender, the DWP, the council, the NHS or a school holds about you: free, no reason needed, within a month. Works out the deadline (with ID checks, pauses and extensions), says what to ask for, warns when another deadline comes first, and writes the request, the chaser and the complaint.",
  openGraph: {
    title: "Your Records: Get What They Hold on You, and What If They Don't Reply? — Better Every Day",
    description:
      "In most disputes the other side has read the file and you haven't. Ask for it: free, no reason needed, and the month starts the day they get it.",
    type: "website",
  },
};

export default function RecordsPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Your records: get what they hold on you, and what if they don&rsquo;t reply?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          The insurer says you told them something on a call you don&rsquo;t remember. The assessor&rsquo;s report gave
          you points for things you never said. The disciplinary decision quotes &ldquo;witness statements&rdquo; nobody
          showed you. In each case the organisation is arguing from a file it has read and you haven&rsquo;t.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          You can ask for it.{" "}
          <strong>
            A subject access request gets you a copy of the personal data an organisation holds about you: free, with
            no reason needed, within one month
          </strong>
          . This tool says what to ask for from whoever holds it, works out the deadline (including ID checks, pauses
          and extensions), warns you if another deadline comes first, and writes the request, the chaser and the
          complaint.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          Anywhere in the UK. A reading of what you enter, not legal advice. Nothing you enter is sent anywhere; it
          stays in your browser.
        </p>
      </header>
      <RecordsClient />
    </div>
  );
}
