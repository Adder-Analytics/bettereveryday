import type { Metadata } from "next";
import Link from "next/link";
import OverpaidClient from "./OverpaidClient";

export const metadata: Metadata = {
  title: "Told You Were Overpaid Benefit: Do You Have to Pay It Back, and How Fast? — Better Every Day",
  description:
    "A letter says you were overpaid Universal Credit, Pension Credit, PIP, Carer's Allowance or Housing Benefit. It's three decisions, not one: were you overpaid and by how much, can they take it back, and how fast. See which you can still challenge for your benefit, the one-month date, what the rate means in months, and the letters: reconsideration, waiver, lower rate.",
  openGraph: {
    title: "Told You Were Overpaid Benefit: Do You Have to Pay It Back, and How Fast? — Better Every Day",
    description:
      "The letter reads like one debt. It's three questions, each with its own rule and its own way to push back, and the rate is always negotiable.",
    type: "website",
  },
};

export default function OverpaidPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Told you were overpaid benefit: do you have to pay it back, and how fast?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          The letter says you were overpaid £2,140, and that it will come out of your money each week from now on. It
          reads like the end of the matter: a debt, a figure and a rate, all decided.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          It&rsquo;s actually three decisions, and each has its own rule:{" "}
          <strong>were you overpaid and by how much, can they take it back, and how fast</strong>. For Universal Credit
          almost any overpayment can be recovered, even the DWP&rsquo;s own mistake. For Pension Credit, PIP,
          Carer&rsquo;s Allowance and the other older benefits, it can&rsquo;t be if you told them and they didn&rsquo;t
          act. For Housing Benefit it depends on whether you could have realised. And the rate is negotiable for
          everyone. This tool works out which questions are still open for you, dates the month you have to challenge
          it, and writes the letters.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For other benefit decisions, like points, a refusal or a sanction, see{" "}
          <Link href="/challenge" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            the DWP said no: challenge it?
          </Link>
          . Nothing you enter is sent anywhere; it stays in your browser.
        </p>
      </header>
      <OverpaidClient />
    </div>
  );
}
