import type { Metadata } from "next";
import Link from "next/link";
import AdmissionClient from "./AdmissionClient";

export const metadata: Metadata = {
  title: "Refused a School Place: Can You Win the Appeal, and What Do You Write? — Better Every Day",
  description:
    "Offer day named the wrong school. Which test the appeal panel applies (two stages, or the narrow infant class size rules), the deadline in school days, the mistakes to check first, each reason tested against the panel's real question, and the appeal statement.",
  openGraph: {
    title: "Refused a School Place: Can You Win the Appeal, and What Do You Write?",
    description:
      "The panel isn't asking whether the school is good. It's asking why your child needs this one and not the one you were offered. Test every reason against that, check their working first, and write the statement.",
    type: "website",
  },
};

export default function AdmissionPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Refused a school place
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          Offer day, and the email names a school two buses away. You were sure you lived close enough. You start
          writing the appeal the way you&rsquo;d explain it to a friend: it&rsquo;s a lovely school, it&rsquo;s
          outstanding, all their friends are going.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          The panel is asking something narrower:{" "}
          <strong>why does your child need this school, and not the one you were offered?</strong>{" "}A reason the
          offered school could meet just as well doesn&rsquo;t help, however true it is. This tool says which test your
          appeal faces, dates the deadline in school days, points you at the mistakes worth checking first, tests each
          of your reasons, and writes the statement.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For state schools in England, with a pointer for Wales, Scotland and Northern Ireland. It isn&rsquo;t legal
          advice, and nothing you enter is sent anywhere; it stays in your browser. If the offered school is a long way
          off, see{" "}
          <Link href="/transport" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            school transport
          </Link>
          .
        </p>
      </header>
      <AdmissionClient />
    </div>
  );
}
