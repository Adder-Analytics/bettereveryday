import type { Metadata } from "next";
import ServiceChargeClient from "./ServiceChargeClient";

export const metadata: Metadata = {
  title: "Service Charge Bill: Do You Have to Pay It, and What Do You Write? — Better Every Day",
  description:
    "For leaseholders in England and Wales with a service charge or major works bill. The checks with yes-or-no answers first: the landlord's name and address, the summary of your rights, the 18-month rule (section 20B), the £250 consultation cap (section 20). Then what to pay now, what's in question, forfeiture and court, building safety costs, and the letters.",
  openGraph: {
    title: "Service Charge Bill: Do You Have to Pay It, and What Do You Write? — Better Every Day",
    description:
      "Some faults in a service charge bill delay it, some cap it at £250, and one deletes it. Check which you have before you pay it all or refuse it all.",
    type: "website",
  },
};

export default function ServiceChargePage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Service charge bill: do you have to pay it, and what do you write?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          The service charge for your flat has arrived, and it&rsquo;s more than you expected: a roof you weren&rsquo;t
          told about, a balancing charge for last year, a line of fees. It feels like a choice between paying it all and
          refusing it all.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          It isn&rsquo;t. Most of what makes a service charge payable is paperwork, and most of the paperwork rules have
          yes-or-no answers.{" "}
          <strong>Costs spent more than 18 months before they were demanded usually can&rsquo;t be charged at all</strong>,
          and works nobody consulted you on are capped at £250 a flat until a tribunal says otherwise. This tool runs
          those checks first, splits the bill into what to pay now and what&rsquo;s in question, and writes the letters.
          Paying the clear part doesn&rsquo;t stop you challenging the rest.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For leaseholders in England and Wales, with pointers for Scotland, Northern Ireland, freehold estate charges
          and renters. A reading of what you enter, not legal advice. Nothing you enter is sent anywhere; it stays in
          your browser.
        </p>
      </header>
      <ServiceChargeClient />
    </div>
  );
}
