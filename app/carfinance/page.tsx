import type { Metadata } from "next";
import Link from "next/link";
import CarFinanceClient from "./CarFinanceClient";

export const metadata: Metadata = {
  title: "Car on Finance: Hand It Back, Sell It, or Keep Paying — and Are You Owed Commission? — Better Every Day",
  description:
    "PCP or hire purchase you can't keep up with, or don't want any more. The half rule (section 99 and 100 of the Consumer Credit Act: the most leaving can cost), the third rule (no repossession without a court order), the settlement figure against the car's value, voluntary surrender and why to avoid it, the end of a PCP, and the commission complaint after the FCA dropped its scheme in December 2026. With the letters.",
  openGraph: {
    title: "Car on Finance: Hand It Back, Sell It, or Keep Paying — and Are You Owed Commission? — Better Every Day",
    description:
      "Half the total price is the most leaving a car finance agreement can cost, by law, since 1938. The settlement figure is the price of keeping the car, not of giving it back.",
    type: "website",
  },
};

export default function CarFinancePage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Car on finance: hand it back, sell it, or keep paying, and are you owed commission?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          The payment has become too much, or the car doesn&rsquo;t suit any more. You ring the lender and they give
          you a settlement figure, thousands more than the car is worth, and it feels like you&rsquo;re stuck until the
          end.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          On a PCP or hire purchase, the law has priced the exit since 1938.{" "}
          <strong>Half the total price is the most handing the car back can cost</strong>, and once you&rsquo;ve paid a
          third, nobody can take it without a court order. This tool draws both lines on your agreement, sets the ways
          out side by side (sell it, hand it back now, pay to halfway then hand it back, keep it), warns you off the one
          that has no cap, and writes the letters. It also says where the commission claims stand after the
          regulator dropped its compensation scheme in December 2026.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For consumer car finance anywhere in the UK. A reading of what you enter, not legal or financial advice.
          Nothing you enter is sent anywhere; it stays in your browser. Choosing finance in the first place? See{" "}
          <Link href="/monthly" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            pay now or pay monthly
          </Link>
          .
        </p>
      </header>
      <CarFinanceClient />
    </div>
  );
}
