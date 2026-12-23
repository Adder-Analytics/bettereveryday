import type { Metadata } from "next";
import Link from "next/link";
import HolidayClient from "./HolidayClient";

export const metadata: Metadata = {
  title: "Package Holiday: Changed, Cancelled or Ruined — What Are You Owed? — Better Every Day",
  description:
    "A surcharge, a different hotel, a cancelled holiday and a voucher you didn't ask for, a cancellation fee, a hotel that wasn't as booked, a refund that hasn't come, a company gone bust. Reads it against the UK Package Travel Regulations, works out the refund, the 8% line and a fair price reduction, dates it, and writes the letter.",
  openGraph: {
    title: "Package Holiday: Changed, Cancelled or Ruined — What Are You Owed? — Better Every Day",
    description:
      "On a package, one company answers for all of it. Before you go, a big change or a surcharge over 8% is your choice, and their cancellation means your money back in 14 days, not a voucher.",
    type: "website",
  },
};

export default function HolidayPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Package holiday: changed, cancelled or ruined — what are you owed?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          The email says the hotel has changed, &ldquo;to one of a similar standard&rdquo;. Or there&rsquo;s a £215 fuel
          surcharge. Or the holiday is cancelled and there&rsquo;s a voucher waiting. Or you&rsquo;re there, the pool is a
          building site, and the hotel says it&rsquo;s the tour operator&rsquo;s problem while the tour operator says
          it&rsquo;s the hotel&rsquo;s.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          <strong>On a package, one company answers for all of it</strong>, and the law says what it owes you. Before you
          go, a big change or a surcharge over 8% is your choice to accept or cancel, and a cancellation means your money
          back within 14 days. While you&rsquo;re there, they have to fix it. Afterwards, a price reduction and
          compensation. This tool reads where you are, does the sums, dates it, and writes the letter.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          Anywhere in the UK, for holidays booked as a package. A flight on its own?{" "}
          <Link href="/flight" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            The flight tool
          </Link>{" "}
          covers that. A reading of what you enter, not legal advice. Nothing you enter is sent anywhere; it stays in your
          browser.
        </p>
      </header>
      <HolidayClient />
    </div>
  );
}
