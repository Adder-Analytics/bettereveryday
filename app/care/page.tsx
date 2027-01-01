import type { Metadata } from "next";
import CareClient from "./CareClient";

export const metadata: Metadata = {
  title: "Help at Home: Get the Council to Assess, and What Counts? — Better Every Day",
  description:
    "Mum can't get out of the bath, the fridge is empty, there have been falls, and she says she's fine. You already do the shopping and the washing. The council must assess anyone who may need care, whatever their money, and the test is wider than it sounds: managing only with help, or with pain, risk, or far too slowly, counts as 'can't'. And your help doesn't count against her. Write the request in the words of the test, prepare for the visit, chase a delay, challenge a 'not eligible', and get a carer's assessment for yourself.",
  openGraph: {
    title: "Help at Home: Get the Council to Assess, and What Counts? — Better Every Day",
    description:
      "Describe the worst day, as if no one were helping, in the words of the test. A request for a Care Act assessment, a carer's assessment, a chaser and a challenge.",
    type: "website",
  },
};

export default function CarePage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
          Help at home: get the council to assess, and what counts?
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          Christmas at Mum&rsquo;s. The fridge is nearly empty, she hasn&rsquo;t had a bath since the autumn because she
          can&rsquo;t get out of it, and she mentions two falls in passing. She says she&rsquo;s fine. You already do the
          shopping and the washing, and you&rsquo;re not sleeping. Nobody has asked the council, because &ldquo;they&rsquo;ll
          say she has family&rdquo;, or &ldquo;she&rsquo;d have to sell the house&rdquo;.
        </p>
        <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
          Neither is true. The council must assess anyone who <em>may</em>{" "}need care, whatever their money, and for care at
          home the house isn&rsquo;t counted. The test is wider than it sounds: managing only with help, or alone but with
          pain, risk or far too slowly, all count as &ldquo;can&rsquo;t&rdquo;. And the assessment is{" "}
          <strong>carer-blind</strong>: needs are judged as if you weren&rsquo;t there. This tool sorts what&rsquo;s hard into
          the areas the law lists, writes the request in those words, prepares you for the visit, and handles the delay,
          the &ldquo;not eligible&rdquo; and the hospital discharge. It also asks for a carer&rsquo;s assessment for you.
        </p>
        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          Written for England&rsquo;s Care Act, with the differences for Wales, Scotland and Northern Ireland. For yourself or
          someone you look after. Nothing you enter is sent anywhere; it stays in your browser.
        </p>
      </header>
      <CareClient />
    </div>
  );
}
