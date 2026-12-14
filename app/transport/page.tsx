import type { Metadata } from "next";
import Link from "next/link";
import TransportClient from "./TransportClient";

export const metadata: Metadata = {
  title: "School Transport: Will the Council Pay, and What Do You Write? — Better Every Day",
  description:
    "Refused free school transport, or offered a journey your child can't manage? Check the four legal routes in England (needs, distance, an unsafe route, low income), see why section I of an EHC plan often decides it first, date the two-stage appeal in working days, and get the letter.",
  openGraph: {
    title: "School Transport: Will the Council Pay, and What Do You Write? — Better Every Day",
    description:
      "For a child with an EHC plan, the transport is often decided in one sentence of section I, months before the form. Check the four routes, the clock, and the letter.",
    type: "website",
  },
};

export default function TransportPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          School transport: will the council pay, and what do you write?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          The refusal letter says &ldquo;within walking distance&rdquo; or &ldquo;not the nearest suitable school&rdquo;.
          Both phrases are defined in law, and both are measured in ways families don&rsquo;t expect. The walking
          distance runs along footpaths the car can&rsquo;t use. A child whose needs mean they can&rsquo;t walk it is
          eligible at any distance. And for a child with an EHC plan, the &ldquo;nearest suitable school&rdquo; is
          whatever section I of the plan says: named alone, it counts, however far away.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          So the transport is often decided months before the transport form, in one sentence of the plan. This tool
          checks the four legal routes, tells you whether the fight is with the transport team or with section I, dates
          the two-stage appeal in working days, and writes the letter.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For children of compulsory school age in England, under the Education Act 1996 and the DfE&rsquo;s travel to
          school guidance; reception, post-16, Wales, Scotland and Northern Ireland get a pointer. A reading of what you
          enter, not legal advice. Nothing you enter is sent anywhere; it stays in your browser. Still asking for the
          plan itself? See{" "}
          <Link href="/ehcp" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            an EHC plan for your child
          </Link>
          .
        </p>
      </header>
      <TransportClient />
    </div>
  );
}
