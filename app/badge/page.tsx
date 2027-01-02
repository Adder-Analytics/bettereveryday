import type { Metadata } from "next";
import BadgeClient from "./BadgeClient";

export const metadata: Metadata = {
  title: "Blue Badge: Do You Qualify, and What Do You Write? — Better Every Day",
  description:
    "Some people qualify for a Blue Badge without any walking test, from a benefit they already get; in England, 12 PIP points for planning journeys isn't one of them, though the further assessment usually is. For everyone else the test is the journey from the car to the door: how far before stopping, the pain, the breath, the time to recover, the danger or the distress. Find the route, describe a typical day rather than the best one, and write the reconsideration when a desk check says no.",
  openGraph: {
    title: "Blue Badge: Do You Qualify, and What Do You Write? — Better Every Day",
    description:
      "Describe the journey from the car to the door, not the diagnosis. Which route fits, what to send, and the letter when a desk check refuses.",
    type: "website",
  },
};

export default function BadgePage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Blue Badge: do you qualify, and what do you write?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          Margaret has COPD. Last week she got round the supermarket leaning on a trolley, stopped twice between the car and
          the door, and sat in the car for ten minutes afterwards before she could drive home. On the form she wrote
          &ldquo;can walk about 200 yards&rdquo;. The council refused on the papers. Leo is six, autistic, and has twice
          pulled free in a car park and run between moving cars. His mother wrote &ldquo;autism, ADHD&rdquo; and attached the
          diagnosis.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          Both forms describe the wrong thing. The test is the <strong>journey</strong>: from the car to where you&rsquo;re
          going, reliably, on a typical day, and back again. Some people skip the test altogether because of a benefit they
          already get, and one PIP score that looks high enough (12 points for planning journeys, in England) doesn&rsquo;t
          count automatically. This tool finds the route, says what to send, writes the journey in the criteria&rsquo;s words,
          and writes the chaser or the reconsideration when a desk check says no.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For England, Wales, Scotland and Northern Ireland, for yourself or someone you look after, adult or child. Nothing
          you enter is sent anywhere; it stays in your browser.
        </p>
      </header>
      <BadgeClient />
    </div>
  );
}
