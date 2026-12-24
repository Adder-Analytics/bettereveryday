import type { Metadata } from "next";
import Link from "next/link";
import WorkCostsClient from "./WorkCostsClient";

export const metadata: Metadata = {
  title: "Tax Back on Work Costs: What Can You Claim, and for Which Years? — Better Every Day",
  description:
    "A uniform you wash at home, your own car for work at less than 55p a mile, weeks you had to work from home, a professional fee, tools you bought. Works out the tax relief for every UK tax year still open, dates the year about to close, and writes the claim.",
  openGraph: {
    title: "Tax Back on Work Costs: What Can You Claim, and for Which Years? — Better Every Day",
    description:
      "A claim for job expenses goes back four tax years, and every 5 April the oldest one falls off. Uniforms, mileage, working from home, fees: what you can claim, year by year.",
    type: "website",
  },
};

export default function WorkCostsPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Tax back on work costs: what can you claim, and for which years?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          The tunic goes in your washing machine every night. You drive between jobs in your own car and get 25p a
          mile. For two years there was no office to go to. You pay a registration fee to keep your job. None of it
          shows up on your payslip, and nobody at work mentions that HMRC will take it off your taxable pay.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          <strong>A claim goes back four tax years, and every 5 April the oldest one falls off.</strong>{" "}On 5 April
          2027 that&rsquo;s 2022/23. The approved mileage rate went from 45p to 55p in April 2026, the first rise in
          fifteen years, and working-from-home relief ended then, but the years before still count. This tool works out
          the relief for each open year, dates the one about to close, and writes the claim.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For employees anywhere in the UK. Want to check the code the relief goes into?{" "}
          <Link href="/taxcode" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            The tax code tool
          </Link>{" "}
          does that. A reading of what you enter, not tax advice. Nothing you enter is sent anywhere; it stays in your
          browser.
        </p>
      </header>
      <WorkCostsClient />
    </div>
  );
}
