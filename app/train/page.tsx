import type { Metadata } from "next";
import Link from "next/link";
import TrainClient from "./TrainClient";

export const metadata: Metadata = {
  title: "Train Late or Cancelled: What's Delay Repay Worth, and by When? — Better Every Day",
  description:
    "Fifteen minutes late at your station, whatever the cause. Price each delay to the penny (singles, returns and season tickets), see the day each claim runs out, get the refund when you didn't travel, and the complaint and Rail Ombudsman summary if they say no.",
  openGraph: {
    title: "Train Late or Cancelled: What's Delay Repay Worth, and by When?",
    description:
      "Delay Repay pays whatever caused the delay. The only thing standing between you and the money is a 28-day clock. A log for every delay, its value and its deadline.",
    type: "website",
  },
};

export default function TrainPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Train late or cancelled
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          The 07:32 is twenty minutes late into Paddington, again. You mean to
          claim, but the form wants a photo of the ticket and you&rsquo;re
          late for the meeting. Four weeks later the claim has quietly
          expired. Fewer than half the people who could claim ever do.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          Unlike a flight, the cause doesn&rsquo;t matter: Delay Repay pays
          for weather, trespass and signal failures the same as anything else.
          The company&rsquo;s only real defence is the 28-day clock. This tool
          works out{" "}
          <strong>what each delay is worth, to the penny</strong>, keeps a log
          with the day each claim runs out, adds up what a season of them is
          worth, and writes the complaint if they say no.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          National Rail in Great Britain. It isn&rsquo;t legal advice, and
          nothing you enter is sent anywhere; it stays in your browser. For a
          flight that went wrong, try{" "}
          <Link
            href="/flight"
            className="text-[var(--accent)] hover:opacity-70 transition-opacity"
          >
            flight delayed or cancelled
          </Link>
          .
        </p>
      </header>
      <TrainClient />
    </div>
  );
}
