import type { Metadata } from "next";
import Link from "next/link";
import PotholeClient from "./PotholeClient";

export const metadata: Metadata = {
  title: "Hit a Pothole: Can You Claim, and What If the Council Says It Didn't Know? — Better Every Day",
  description:
    "A pothole burst a tyre, cracked a wheel or threw you off your bike. Most claims are refused because the council says it inspects the road and didn't know about the hole. See who to claim from, what evidence to get before it's filled, the claim and the records request to send the same day, and whether their own inspection records show a gap: an overdue inspection, an earlier report not fixed in time, a defect seen and passed. Then the letter before claim and the court fee.",
  openGraph: {
    title: "Hit a Pothole: Can You Claim, and What If the Council Says It Didn't Know? — Better Every Day",
    description:
      "Most refusals say the same thing: we inspect, and we didn't know. That defence lives in their own records. Ask for them with the claim, and check them against their own policy.",
    type: "website",
  },
};

export default function PotholePage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Hit a pothole: can you claim, and what if the council says it didn&rsquo;t know?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          A bang in the dark, then a flat tyre and a cracked wheel: £386. The claim form is easy to find. Three months
          later the answer comes back: the council inspects the road regularly, didn&rsquo;t know about the hole, and
          isn&rsquo;t liable.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          That&rsquo;s the most common answer there is. Councils pay roughly one claim in five, and most refusals rest
          on that one defence. In England and Wales it&rsquo;s{" "}
          <strong>theirs to prove, and the proof is in their own records</strong>: how often their policy says the
          road is inspected, when it actually was, and what reports they had. This tool says who to claim from and what
          to photograph before the hole is filled. It writes the claim and the records request to send on the same day.
          When the records come, it checks them against the council&rsquo;s own rules and writes the letter before
          claim.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          Claiming on your own insurance instead? See{" "}
          <Link href="/insurance" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            the insurer said no
          </Link>
          . Nothing you enter is sent anywhere; it stays in your browser.
        </p>
      </header>
      <PotholeClient />
    </div>
  );
}
