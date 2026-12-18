import type { Metadata } from "next";
import Link from "next/link";
import BudgetClient from "./BudgetClient";

export const metadata: Metadata = {
  title: "Can't Pay Everyone: Who Comes First, and What Do You Offer the Rest? — Better Every Day",
  description:
    "Income and essential spending, turned into the statement creditors ask for. Priority debts first, by what each can do to you; what's left shared fairly between the rest; and the letters to send.",
  openGraph: {
    title: "Can't Pay Everyone: Who Comes First, and What Do You Offer the Rest? — Better Every Day",
    description:
      "The creditor who phones most isn't the one who can take your home. Pay by consequence, then the same share to everyone else.",
    type: "website",
  },
};

export default function BudgetPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Can&rsquo;t pay everyone: who comes first, and what do you offer the rest?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          When there isn&rsquo;t enough to go round, the money tends to go to
          whoever is loudest: the card company that texts every day, the loan
          that rings at teatime. The council, which goes quiet until the whole
          year&rsquo;s bill falls due and a bailiff writes, gets nothing. The
          order that protects you is the other way round.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          Put in what comes in and what has to go out. This tool writes the
          income and spending statement creditors ask for, pays the debts that
          can cost you your home, supply or liberty first, shares what&rsquo;s
          left fairly between everyone else, and drafts a letter for each.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For the UK. It isn&rsquo;t debt advice, and nothing you enter is sent
          anywhere; it stays in your browser. Free debt advisers do this for
          you and talk to the creditors too. If you can pay every minimum and
          want to know where the extra should go, use{" "}
          <Link href="/debts" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            which debt first
          </Link>
          . Behind on car finance? The{" "}
          <Link href="/carfinance" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            car finance
          </Link>{" "}
          tool works out what handing the car back would cost.
        </p>
      </header>
      <BudgetClient />
    </div>
  );
}
