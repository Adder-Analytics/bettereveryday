import type { Metadata } from "next";
import Link from "next/link";
import UnlocksClient from "./UnlocksClient";

export const metadata: Metadata = {
  title: "What Universal Credit Unlocks: What's Waiting, and What Do You Have to Ask For? — Better Every Day",
  description:
    "Free school meals, Healthy Start, free prescriptions, the Warm Home Discount, social broadband and water tariffs, Help to Save, childcare for two-year-olds and, in Scotland, the Scottish Child Payment. See what your Universal Credit claim opens, what each is worth, and which ones you have to ask for.",
  openGraph: {
    title: "What Universal Credit Unlocks: What's Waiting, and What Do You Have to Ask For? — Better Every Day",
    description:
      "A Universal Credit award is a key ring as well as a payment, and every key has its own clock. Sort them by when you have to act, and get the messages to send.",
    type: "website",
  },
};

export default function UnlocksPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          What Universal Credit unlocks: what&rsquo;s waiting, and what do you have to ask for?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          A Universal Credit award opens other things: free school meals, a Healthy Start card, free prescriptions and
          dental care, the Warm Home Discount, cheaper broadband and water, a savings bonus, funded childcare. Most of
          them need you to ask, because being on Universal Credit doesn&rsquo;t tell the school, the council or the
          broadband company. Billions go unclaimed every year.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          And every one runs on its own clock. Some you ask for once. Some are one-offs with a window. Some are decided
          on a single day. And some are checked against each month&rsquo;s earnings, so if your pay moves, the answer
          moves with it. This tool lists what your claim opens, sorted by when you have to act, with what each is worth
          and the messages to send.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For England, Scotland, Wales and Northern Ireland, 2026/27 figures. It doesn&rsquo;t work out the award
          itself; it reads what the award opens. Not advice, and nothing you enter is sent anywhere; it stays in your
          browser. If a month&rsquo;s payment has dropped because of how your pay landed, see{" "}
          <Link href="/uc" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            Universal Credit and your pay
          </Link>
          .
        </p>
      </header>
      <UnlocksClient />
    </div>
  );
}
