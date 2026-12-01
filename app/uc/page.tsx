import type { Metadata } from "next";
import Link from "next/link";
import UcClient from "./UcClient";

export const metadata: Metadata = {
  title: "Universal Credit and Your Pay: Which Months Drop, and Is the Extra Shift Worth It? — Better Every Day",
  description:
    "Paid weekly, fortnightly or every four weeks on Universal Credit? Some months catch an extra payday and the payment drops, sometimes to nothing. See which months, by how much, what to put aside, whether it costs you anything over the year, and what more hours are really worth.",
  openGraph: {
    title: "Universal Credit and Your Pay: Which Months Drop, and Is the Extra Shift Worth It? — Better Every Day",
    description:
      "Thirteen four-weekly paydays don't fit into twelve monthly assessment periods. The drop usually isn't a cut, just early pay. Plan the thin month, check the statement, and price the extra hours after the 55% taper.",
    type: "website",
  },
};

export default function UcPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Universal Credit and your pay: which months drop, and is the extra shift worth it?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          Universal Credit is worked out a month at a time, over your assessment period, and counts whatever pay lands
          inside it. Pay that comes weekly, fortnightly or every four weeks doesn&rsquo;t fit a month. Thirteen four-weekly
          paydays go into twelve periods, so once a year one period gets two, and the payment for it drops by hundreds of
          pounds, sometimes to nothing, a week after the extra pay has been spent.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          Usually that isn&rsquo;t a cut. Over the year the Universal Credit comes out the same as if the pay came evenly:
          the pay arrived early, and the UC catches up. The problem is timing, and timing can be planned for. This tool lays
          the next twelve periods against your paydays, shows which payments drop and by how much, what to put aside and
          when, when the pattern <em>does</em>{" "}cost you, and what an extra shift is worth after tax and the 55% taper. It
          writes the journal messages for when the statement gets it wrong.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For employees in England, Scotland and Wales on 2026/27 rates (Northern Ireland&rsquo;s UC works the same way,
          with its own bank holidays). It isn&rsquo;t advice, and the DWP decides. Nothing you enter is sent anywhere; it
          stays in your browser. A decision gone against you? See{" "}
          <Link href="/challenge" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            the DWP said no
          </Link>
          .
        </p>
      </header>
      <UcClient />
    </div>
  );
}
