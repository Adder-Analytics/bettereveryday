import type { Metadata } from "next";
import Link from "next/link";
import EhcpClient from "./EhcpClient";

export const metadata: Metadata = {
  title: "Support at School: Getting an EHC Plan, and When the Council Says No — Better Every Day",
  description:
    "Your child is struggling at school and the school or council says no to an EHC plan. See what the law in England actually asks, the council's deadlines (6, 16 and 20 weeks), the appeal clock, and the request, draft response, chase or appeal letters to send.",
  openGraph: {
    title: "Support at School: Getting an EHC Plan, and When the Council Says No — Better Every Day",
    description: "The test is may, not must. The timetable is fixed. And the tribunal finds for families almost every time.",
    type: "website",
  },
};

export default function EhcpPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Support at school: getting an EHC plan, and when the council says no
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          Your child is struggling at school, or can&rsquo;t face going. You
          ask about an education, health and care plan and hear that it needs
          a diagnosis first, or that they&rsquo;re making progress, or that the
          school has to spend £6,000 before anyone will look. Or the council
          has said no, or gone quiet, or sent a draft full of &ldquo;access
          to&rdquo; and &ldquo;opportunities for&rdquo;. Most families take each
          of those as the answer. The law says something simpler: you can ask
          the council yourself, the test is that your child{" "}
          <em>may</em>{" "}need a plan, the timetable is fixed, and a no can be
          appealed to a tribunal that finds for families in almost every case
          it decides.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          This tool reads where you are (no plan yet, waiting, refused, a
          draft, a final plan, support not happening, a review, a school move,
          or the plan being ended), sets the council&rsquo;s deadlines against
          today, answers what you&rsquo;ve been told, and writes the letter for
          that stage.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          Worked through for England. Wales, Scotland and Northern Ireland get
          a pointer. The 2026 White Paper&rsquo;s proposals aren&rsquo;t law,
          so today&rsquo;s rights apply in full. It isn&rsquo;t legal advice,
          and nothing you enter is sent anywhere; it stays in your browser. If
          your child is out of school, it also writes the letter asking the
          council to arrange education now. Caring for a disabled child as well
          as working?{" "}
          <Link href="/carers" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            Carer&rsquo;s Allowance
          </Link>
          .
        </p>
      </header>
      <EhcpClient />
    </div>
  );
}
