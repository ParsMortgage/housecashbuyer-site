import type { Metadata } from "next";
import { PageHero, Section, Heading, Steps, Comparison, CtaBand, Check } from "@/components/Sections";

export const metadata: Metadata = {
  title: "How Selling Your House for Cash Works",
  description: "See how a cash home sale works in Ontario: tell us about your property, get a fair cash offer in 24 hours and close with your own lawyer on your timeline.",
  alternates: { canonical: "/how-it-works" },
};

const details = [
  { t: "We look at the numbers with you", b: "Our offer is based on recent comparable sales, the condition of the home and realistic repair costs. We walk you through it line by line." },
  { t: "A quick visit, not a showing", b: "We may ask for one short walkthrough or a video call. No open houses, no strangers in your home, no need to clean or stage." },
  { t: "Your lawyer protects you", b: "Every sale closes through real estate lawyers, just like any Ontario sale. We encourage you to have your lawyer review the agreement before you sign." },
  { t: "You choose the closing date", b: "Close in as little as 14 days, or take months if you need time to move. We work around you." },
];

export default function HowItWorks() {
  return (
    <>
      <PageHero eyebrow="How it works" title="Sell your house without the listing hassle" intro="A direct sale to House Cash Buyer is simple and transparent. Here is what to expect." photo="keys" />
      <Section><Steps /></Section>
      <Section className="bg-sand">
        <Heading title="What makes our process different" />
        <div className="grid gap-6 md:grid-cols-2">
          {details.map((d) => (
            <div key={d.t} className="flex gap-4 rounded-3xl bg-cream p-8 border border-line">
              <Check />
              <div>
                <h3 className="font-display font-extrabold text-xl text-ink">{d.t}</h3>
                <p className="mt-2 text-ink-soft/80">{d.b}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section>
        <Heading title="Cash sale vs. listing" />
        <Comparison />
      </Section>
      <CtaBand />
    </>
  );
}
