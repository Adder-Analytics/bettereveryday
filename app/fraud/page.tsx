import type { Metadata } from "next";
import Link from "next/link";
import FraudClient from "./FraudClient";

export const metadata: Metadata = {
  title: "Scammed or Money Taken: Will Your Bank Pay It Back, and What Do You Write? — Better Every Day",
  description:
    "Tricked into a bank transfer, or money taken without you: UK banks have to pay most of it back. Works out which rules apply (unauthorised, the October 2024 reimbursement rules, or neither), the dates the bank must meet, and writes the claim, the reply to \"gross negligence\" or \"it's a civil dispute\", the complaint and the ombudsman text.",
  openGraph: {
    title: "Scammed or Money Taken: Will Your Bank Pay It Back, and What Do You Write? — Better Every Day",
    description:
      "Who pressed the button decides the rulebook. Most UK scam losses by bank transfer must be paid back within five working days, and it's for the bank to prove why not.",
    type: "website",
  },
};

export default function FraudPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Scammed or money taken: will your bank pay it back, and what do you write?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          You paid for a console that never came. A caller from &ldquo;the fraud team&rdquo; talked you into moving your
          savings. Someone used a code you read out. You called the bank, and now it says no, or that it&rsquo;s
          &ldquo;a civil dispute&rdquo;, or nothing at all.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          <strong>
            In the UK, a bank has to pay back most money lost this way, and when it refuses, it&rsquo;s for the bank to
            prove why
          </strong>
          . Which rules apply depends on one thing: who pressed the button. This tool works that out, gives you the dates
          the bank has to meet, and writes the claim, the reply to a refusal, the complaint and the text for the
          ombudsman.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          Anywhere in the UK. Still deciding whether a message is real? Use{" "}
          <Link href="/scam" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            Is it a scam?
          </Link>{" "}
          first. A reading of what you enter, not legal advice. Nothing you enter is sent anywhere; it stays in your
          browser.
        </p>
      </header>
      <FraudClient />
    </div>
  );
}
