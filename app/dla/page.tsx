import type { Metadata } from "next";
import Link from "next/link";
import DlaClient from "./DlaClient";

export const metadata: Metadata = {
  title: "DLA for a Child: Could They Get It, and What Do You Write? — Better Every Day",
  description:
    "Disability Living Allowance for children pays £30.30 to £194.60 a week (2026/27) for a child under 16 who needs more care, supervision or help getting about than other children the same age. No diagnosis needed, not means-tested. See which rates the needs point to, what the award unlocks (Carer's Allowance, the UC disabled child addition, a Blue Badge), and get draft answers that say what most children that age do, then what yours needs.",
  openGraph: {
    title: "DLA for a Child: Could They Get It, and What Do You Write? — Better Every Day",
    description:
      "The DLA test is a comparison with other children the same age, and the form never says so. Draft answers that start from what's ordinary at that age and describe the difference.",
    type: "website",
  },
};

export default function DlaPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          DLA for a child: could they get it, and what do you write?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          Disability Living Allowance is paid to a parent for a child under 16 who needs a lot more looking after than
          other children the same age, or who has real difficulty walking or staying safe outdoors. It&rsquo;s{" "}
          £30.30 to £194.60 a week (2026/27). It isn&rsquo;t means-tested, and it needs no diagnosis, so a child on a
          two-year waiting list can claim now. And it unlocks more: Carer&rsquo;s Allowance or the Universal Credit
          carer element, the UC disabled child addition, the benefit cap exemption, a Blue Badge.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          The test is a comparison, and the form never says so. The DWP wants the <em>difference</em>{" "}between your
          child and an ordinary child of the same age. Parents describe their own child against their own yardstick
          (&ldquo;that&rsquo;s just how they are&rdquo;), which has moved without anyone noticing. This tool asks the age
          first. Every draft answer starts with what most children that age do, then says what yours needs on top.
          It dates the claim too: payment starts from the day you call for the form, and never earlier.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For England and Wales, with pointers for Scotland (Child Disability Payment) and Northern Ireland. A judgement
          from what you enter, not advice; the DWP decides. Contact (0808 808 3555) and Citizens Advice help with the
          form for free. Nothing you enter is sent anywhere; it stays in your browser. Refused? See{" "}
          <Link href="/challenge" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            the DWP said no
          </Link>
          .
        </p>
      </header>
      <DlaClient />
    </div>
  );
}
