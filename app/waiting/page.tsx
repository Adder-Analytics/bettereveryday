import type { Metadata } from "next";
import Link from "next/link";
import WaitingClient from "./WaitingClient";

export const metadata: Metadata = {
  title: "NHS Waiting List: Can You Be Seen Sooner, and What Do You Write? — Better Every Day",
  description:
    "Waiting for a hospital appointment or an operation in England? Use the right to choose a provider at the referral, date your 18 weeks, ask the ICB for a faster alternative once they've passed, answer the \"do you still need this?\" letter, and get the letter for where you are.",
  openGraph: {
    title: "NHS Waiting List: Can You Be Seen Sooner, and What Do You Write? — Better Every Day",
    description:
      "Waits for the same specialty differ by months between hospitals, and the two rights that let you move only work if you ask. The date, the right, and the letter.",
    type: "website",
  },
};

export default function WaitingPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          NHS waiting list: can you be seen sooner, and what do you write?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          The GP says they&rsquo;ll refer you, a letter comes with a hospital on it, and then you wait. Most people treat
          the referral as something done to them. But in England the wait for the same specialty can differ by months
          between hospitals, and you have a legal right to choose where a first appointment happens, free, including
          some independent hospitals. Once you&rsquo;ve waited 18 weeks, you can ask to be moved somewhere faster.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          Neither happens unless you ask. This tool finds where you are on the pathway, dates your 18 weeks, tells you
          which right fits, and writes the letter: to the GP, to the integrated care board, to the consultant if
          it&rsquo;s got worse, or the reply to the &ldquo;do you still need this?&rdquo; text that can quietly take you
          off the list.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For England, under the NHS Constitution and the NHS Choice Framework; Scotland, Wales and Northern Ireland get
          a pointer. A reading of what you enter, not medical or legal advice: if it&rsquo;s urgent, call 111; in an
          emergency, 999. Nothing you enter is sent anywhere; it stays in your browser. Too ill to work while you wait?
          See{" "}
          <Link href="/sick" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            off sick
          </Link>{" "}
          and{" "}
          <Link href="/pip" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            PIP
          </Link>
          .
        </p>
      </header>
      <WaitingClient />
    </div>
  );
}
