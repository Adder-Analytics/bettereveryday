import type { Metadata } from "next";
import Link from "next/link";
import MortgageClient from "./MortgageClient";

export const metadata: Metadata = {
  title: "Behind on the Mortgage: What Can the Lender Do, and What Do You Offer? — Better Every Day",
  description:
    "Behind on the mortgage, or about to be. See what the lender has to do at your stage, price the options (a longer term, interest-only, adding the arrears, Support for Mortgage Interest), the plan to offer, and the letter to send.",
  openGraph: {
    title: "Behind on the Mortgage: What Can the Lender Do, and What Do You Offer? — Better Every Day",
    description:
      "The letter asks you to clear the arrears in a year. A court starts from the whole remaining term.",
    type: "website",
  },
};

export default function MortgagePage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Behind on the mortgage: what can the lender do, and what do you offer?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          A fixed rate ends and the payment jumps by hundreds, or the hours
          are cut, or someone falls ill, and a payment is missed. The
          lender&rsquo;s letter asks you to clear the arrears within a year, on
          top of the full payment. If you can&rsquo;t, it reads as if the home
          is already on the line. Usually it isn&rsquo;t. The lender has to
          consider ways to make the payment fit, and in England and Wales a
          court deciding whether to give it the home starts from the{" "}
          <em>whole remaining term</em>{" "}as the time you can take to catch up.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          This tool reads where you are (worried, behind, a letter warning of
          court, court papers, or an order), says what the lender can and
          can&rsquo;t do now, prices each way of making the payment fit, picks
          the one to ask for, and writes the letter with your offer in it.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For the UK, with England and Wales, Scotland and Northern Ireland
          told apart. It isn&rsquo;t legal advice, and nothing you enter is sent
          anywhere; it stays in your browser. If you&rsquo;re up to date and
          the fixed rate is about to end, start with{" "}
          <Link
            href="/remortgage"
            className="text-[var(--accent)] hover:opacity-70 transition-opacity"
          >
            a fixed rate ending
          </Link>
          . A service charge bill for a leasehold flat you don&rsquo;t think is
          right? See{" "}
          <Link
            href="/servicecharge"
            className="text-[var(--accent)] hover:opacity-70 transition-opacity"
          >
            service charge
          </Link>
          .
        </p>
      </header>
      <MortgageClient />
    </div>
  );
}
