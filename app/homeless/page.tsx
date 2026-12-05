import type { Metadata } from "next";
import Link from "next/link";
import HomelessClient from "./HomelessClient";

export const metadata: Metadata = {
  title: "Losing Your Home: What Does the Council Have to Do? — Better Every Day",
  description:
    "About to lose your home, homeless now, or turned away by the council. See what the council owes you at your stage in England (help within 56 days, somewhere to stay, a written plan, the main housing duty), the dates that matter, and the application, review or offer letter to send.",
  openGraph: {
    title: "Losing Your Home: What Does the Council Have to Do? — Better Every Day",
    description: "What you're told at the desk isn't a decision. Decisions come in writing, and each one can be reviewed.",
    type: "website",
  },
};

export default function HomelessPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Losing your home: what does the council have to do?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          The landlord has served notice, or family have said you have to go, or
          you&rsquo;ve already left. You go to the council and are told to come
          back when there&rsquo;s a bailiff date, or that you&rsquo;re not a
          priority, or handed a list of letting agents. Most people take that as
          the answer. It isn&rsquo;t one. Once the council has{" "}
          <em>reason to believe</em>{" "}you may be homeless, or may be within 56
          days, it has to take an application, and every decision after that
          comes in writing, with reasons, and can be reviewed.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          This tool reads where you are (about to lose your home, homeless now,
          turned away, waiting, offered somewhere, or holding a decision), says
          what the council owes you at that point, dates the deadlines, and
          writes the application, the review request or the reply to an offer.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          Worked through for England. Wales, Scotland and Northern Ireland get a
          pointer. It isn&rsquo;t legal advice, and nothing you enter is sent
          anywhere; it stays in your browser. If it&rsquo;s a notice from a
          private landlord, start with{" "}
          <Link href="/notice" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            a notice to leave
          </Link>
          {" "}to check it. If you&rsquo;re in danger, call 999.
        </p>
      </header>
      <HomelessClient />
    </div>
  );
}
