import type { Metadata } from "next";
import Link from "next/link";
import MaintenanceClient from "./MaintenanceClient";

export const metadata: Metadata = {
  title: "Child Maintenance: What's the Fair Figure, and Do You Need the CMS? — Better Every Day",
  description:
    "Separated, and nobody knows what's fair? Work out what the Child Maintenance Service formula would set, see how overnight stays move it, what each way of paying costs, when it changes, and get the agreement to write down.",
  openGraph: {
    title: "Child Maintenance: What's the Fair Figure, and Do You Need the CMS? — Better Every Day",
    description:
      "Every private arrangement is struck in the shadow of the formula. Start from the number the rule would set, see where the nights bands sit, and keep the fees.",
    type: "website",
  },
};

export default function MaintenancePage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Child maintenance: what&rsquo;s the fair figure, and do you need the CMS?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          Most separated parents never open a Child Maintenance Service case.
          They agree something between themselves, often a round number picked
          in a hard week, and then argue about it for years. But there&rsquo;s
          a figure behind every one of those arrangements: the one the CMS
          would set if either of you asked. It&rsquo;s worked out by a
          published formula, and you can work it out together at the kitchen
          table.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          This tool works it out step by step, shows how overnight stays move
          it (the bands have sharp edges), compares paying between you with the
          CMS&rsquo;s two services and their fees, says what changes when each
          child turns 16, and writes the message and the agreement.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For England, Scotland and Wales, with Northern Ireland on the same
          rates. It isn&rsquo;t legal advice, and nothing you enter is sent
          anywhere; it stays in your browser. If paying it leaves other bills
          short, see{" "}
          <Link
            href="/budget"
            className="text-[var(--accent)] hover:opacity-70 transition-opacity"
          >
            can&rsquo;t pay everyone
          </Link>
          .
        </p>
      </header>
      <MaintenanceClient />
    </div>
  );
}
