import type { Metadata } from "next";
import Link from "next/link";
import UnclaimedClient from "./UnclaimedClient";

export const metadata: Metadata = {
  title: "Money You've Lost Track Of: Is Some of It Yours, and Where Do You Look? — Better Every Day",
  description:
    "A Child Trust Fund nobody told you about, a pension from an old job, a building society account under an old name, Premium Bonds prizes sent to an old address, credit left on an energy account when you moved. Turn your old names, addresses and employers into a list of free searches, with what each needs, the letters and the chase dates. Also for executors.",
  openGraph: {
    title: "Money You've Lost Track Of: Is Some of It Yours, and Where Do You Look? — Better Every Day",
    description:
      "Lost money is filed under who you were: the old address, the old name, the old employer. Search by those, for free, and never pay a finder.",
    type: "website",
  },
};

export default function UnclaimedPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Money you&rsquo;ve lost track of: is some of it yours, and where do you look?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          About 827,000 young adults have a matured Child Trust Fund they haven&rsquo;t claimed. More than three million
          workplace pension pots have lost touch with their owners. There are millions of Premium Bonds prizes nobody
          collected, and millions of pounds of credit sitting in closed energy accounts.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          Almost none of it is really lost. It&rsquo;s filed under details that used to be true: the address you had at
          24, the name you had before you married, the employer that has since been bought. Every free search works on
          those old details, so you search by who you were. This tool collects them once and turns them into a list of
          searches, each with what it needs, the letters to send and the dates to chase. There&rsquo;s a mode for an
          executor, too.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          For the UK. Every route it lists is free. Not financial advice, and nothing you enter is sent anywhere; it stays
          in your browser. It never asks for your National Insurance number. For everything else after a death, see{" "}
          <Link href="/bereavement" className="text-[var(--accent)] hover:opacity-70 transition-opacity">
            someone has died
          </Link>
          .
        </p>
      </header>
      <UnclaimedClient />
    </div>
  );
}
