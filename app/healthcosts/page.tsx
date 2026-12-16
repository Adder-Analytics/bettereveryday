import type { Metadata } from "next";
import Link from "next/link";
import HealthClient from "./HealthClient";

export const metadata: Metadata = {
  title: "Prescriptions, Dentist and Eye Tests: Do You Pay, and What If a Penalty Letter Comes? — Better Every Day",
  description:
    "Free prescriptions, NHS dental charges, sight tests, glasses vouchers and hospital travel in England: who pays, the Universal Credit earnings line that changes month by month, whether a prepayment certificate pays, and what to do with a penalty charge notice.",
  openGraph: {
    title: "Prescriptions, Dentist and Eye Tests: Do You Pay, and What If a Penalty Letter Comes? — Better Every Day",
    description:
      "The box on the back of the prescription form is a declaration, checked months later. What you pay, which box is true this month, and the letter if a penalty comes.",
    type: "website",
  },
};

export default function HealthCostsPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Prescriptions, dentist and eye tests: do you pay, and what if a penalty letter comes?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          At the pharmacy you tick a box on the back of the form, or say &ldquo;I&rsquo;m exempt&rdquo;, and nobody
          checks. Months later the NHS does, against benefit and certificate records, and if the box wasn&rsquo;t true
          that day, a penalty notice arrives: the charge, plus up to five times it. Meanwhile plenty of people who
          shouldn&rsquo;t pay do: a thyroid or diabetes prescription with no exemption certificate, or two items a month
          paid one by one when a certificate would cover the year.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          This tool reads what you pay in England for prescriptions, the dentist, sight tests, glasses and travel to
          hospital; checks the Universal Credit earnings line, which changes month by month; works out whether a
          prepayment certificate pays; and, if a letter has come, says whether to challenge or pay, by when, and writes
          the letter.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For England, with the 2026/27 charges; Scotland, Wales and Northern Ireland get a pointer (prescriptions are
          free there). A reading of what you enter, not medical, legal or financial advice. Nothing you enter is sent
          anywhere; it stays in your browser. On Universal Credit? See{" "}
          <Link href="/unlocks" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            what Universal Credit unlocks
          </Link>
          .
        </p>
      </header>
      <HealthClient />
    </div>
  );
}
