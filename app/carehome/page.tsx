import type { Metadata } from "next";
import Link from "next/link";
import CareHomeClient from "./CareHomeClient";

export const metadata: Metadata = {
  title: "Paying for a Care Home: Who Should Pay, and How Long Does the Money Last? — Better Every Day",
  description:
    "Ask the NHS question before the money one, check whether the house counts at all, see how long the savings last and when to tell the council, and get the letters.",
  openGraph: {
    title: "Paying for a Care Home: Who Should Pay, and How Long Does the Money Last? — Better Every Day",
    description:
      "Everyone asks whether the house will have to be sold. The first question is whether the NHS should be paying. Then whether the house counts at all.",
    type: "website",
  },
};

export default function CareHomePage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Paying for a care home: who should pay, and how long does the money last?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          Families arrive at a care home with one question: will the house have to be sold? It&rsquo;s the wrong first
          question. The first is whether the need is a health need, because then the NHS pays, whatever the savings. The
          second is whether the house counts at all. Often it doesn&rsquo;t, and when it does it rarely has to be sold.
          Only then does &ldquo;how long does the money last?&rdquo; make sense, and its useful answer is a date.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          Put in the health needs, the savings, the income and the home. This tool says whether to ask the NHS first,
          whether the home is counted, how long the money lasts, when to tell the council (before, not after), and drafts
          the letters.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For the UK, with 2026/27 figures for each nation. It isn&rsquo;t financial or legal advice, and nothing you enter
          is sent anywhere; it stays in your browser. If nobody can sign for them yet, start with{" "}
          <Link href="/lpa" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            power of attorney
          </Link>
          .
        </p>
      </header>
      <CareHomeClient />
    </div>
  );
}
