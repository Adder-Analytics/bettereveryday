import type { Metadata } from "next";
import Link from "next/link";
import InsuranceClient from "./InsuranceClient";

export const metadata: Metadata = {
  title: "Insurance Claim Turned Down or Cut: Was That Fair, and What Do You Write? — Better Every Day",
  description:
    "Home, car, travel, pet, gadget or life insurance claim refused, cut, or the policy voided. The test each reason has to meet (non-disclosure, wear and tear, storm, late notice, a broken condition, underinsurance), who has to prove it, the proportionate payment the law fixes for an honest mistake, the 8-week and 6-month dates, and the letters.",
  openGraph: {
    title: "Insurance Claim Turned Down or Cut: Was That Fair, and What Do You Write? — Better Every Day",
    description:
      "An insurer's no is a reason, and every reason has a test, most of them the insurer's to meet. Careless isn't lying: an honest mistake means a proportionate payment, not nothing.",
    type: "website",
  },
};

export default function InsurancePage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Insurance claim turned down or cut: was that fair, and what do you write?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          The letter says no. Or it pays a third of the quote. Or it says you didn&rsquo;t mention something years ago,
          so the policy is void and the premiums are kept. It reads like a verdict, and most people stop there.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          It&rsquo;s a reason, and almost every reason an insurer gives has its own test: in law, or in the way the
          Financial Ombudsman Service decides. Most of those tests are{" "}
          <strong>the insurer&rsquo;s to meet, not yours to disprove</strong>. And the most common one has an answer
          fixed by law: an honest mistake on the application means a proportionate payment, not nothing. This tool
          names the test for your insurer&rsquo;s reason, works out that payment, dates the 8 weeks and the 6 months,
          and writes the complaint and the ombudsman summary.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For policies you hold as a consumer, anywhere in the UK. A reading of what you enter, not legal advice.
          Nothing you enter is sent anywhere; it stays in your browser. Deciding what to buy in the first place? See{" "}
          <Link href="/cover" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            insure it or carry it
          </Link>
          . Want the call recordings and the claim notes they&rsquo;re relying on? See{" "}
          <Link href="/records" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            your records
          </Link>
          .
        </p>
      </header>
      <InsuranceClient />
    </div>
  );
}
