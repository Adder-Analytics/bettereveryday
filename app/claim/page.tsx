import type { Metadata } from "next";
import Link from "next/link";
import ClaimClient from "./ClaimClient";

export const metadata: Metadata = {
  title: "A Court Claim Form: Pay, Admit, Defend, or Do Nothing? — Better Every Day",
  description:
    "A county court claim form has arrived. You have 14 days from service to pay, admit, defend or acknowledge it, and silence lets the claimant ask for judgment. See your exact deadline, where each of the four answers ends up (including six years on your credit file, and the one-month rule that wipes a paid judgment), and get the letter, admission wording or starting defence for the one that fits.",
  openGraph: {
    title: "A Court Claim Form: Pay, Admit, Defend, or Do Nothing? — Better Every Day",
    description:
      "Four answers to a court claim, and the one that decides your credit file for six years is usually the one nobody chose. The deadline, the doors side by side, and the words to send.",
    type: "website",
  },
};

export default function ClaimPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          A court claim form: pay, admit, defend, or do nothing?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          An envelope from the County Court Business Centre, a claim number, a total with a court fee and costs added,
          and a pack of forms. About 1.16 million county court judgments were registered in England and Wales in 2025,
          and more than nine in ten judgments are default judgments (Ministry of Justice): nobody answered, so the
          claimant asked for judgment and got it. That judgment sits on a credit file for six years.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          There are four answers: pay, admit and offer instalments, defend (all or part), or do nothing. They end in
          very different places, and the one people drift into, doing nothing, is the worst of them. This tool works out
          your deadline from the date on the form, lays the four answers side by side with where each one leaves your
          credit file, and writes the letter, the admission wording or a starting defence for the one that fits. It
          includes the line almost nobody is told: a judgment paid in full within a month of its date is removed as if
          it was never there.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For England and Wales, with pointers for Scotland and Northern Ireland. Not legal advice: National Debtline
          (0808 808 4000), StepChange and Citizens Advice help with court forms for free. Nothing you enter is sent
          anywhere; it stays in your browser. Only a letter so far, not a court form? See{" "}
          <Link href="/collector" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            an old debt, a new letter
          </Link>
          .
        </p>
      </header>
      <ClaimClient />
    </div>
  );
}
