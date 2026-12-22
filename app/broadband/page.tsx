import type { Metadata } from "next";
import Link from "next/link";
import BroadbandClient from "./BroadbandClient";

export const metadata: Metadata = {
  title: "Phone and Broadband: Can You Leave Without Paying, and What Are You Owed? — Better Every Day",
  description:
    "A price rise, slow broadband, a fault that won't get fixed, a missed engineer, an exit fee, or a complaint going nowhere. Finds the free ways out of a UK phone, broadband or TV contract, works out the exit fee and the automatic compensation you're owed, dates it, and writes the message.",
  openGraph: {
    title: "Phone and Broadband: Can You Leave Without Paying, and What Are You Owed? — Better Every Day",
    description:
      "A contract has doors in it. A price rise that wasn't in it, a speed below the guarantee, the end of the term: each one lets you leave without the fee. And a fault, a missed engineer or a late start is worth money.",
    type: "website",
  },
};

export default function BroadbandPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Phone and broadband: can you leave without paying, and what are you owed?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          The letter says the price goes up in April. The broadband crawls every evening. The line has been dead for a
          week and the engineer didn&rsquo;t come. You&rsquo;d leave, but there are 14 months left and you assume
          that&rsquo;s the end of it.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          <strong>A contract has doors in it.</strong>{" "}A price rise that wasn&rsquo;t in the contract, a speed below the
          one they guaranteed, the end of the minimum term, the first 14 days: each lets you leave without the exit
          fee. And when the service fails, most providers owe you money without you asking. This tool finds the door,
          does the sums on staying and leaving, gives you the dates, and writes the message.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          Anywhere in the UK, for home phone, broadband, TV bundles and mobile. On a low income? A{" "}
          <Link href="/unlocks" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            social tariff
          </Link>{" "}
          may cut the bill more than any switch. A reading of what you enter, not legal advice. Nothing you enter is sent
          anywhere; it stays in your browser.
        </p>
      </header>
      <BroadbandClient />
    </div>
  );
}
