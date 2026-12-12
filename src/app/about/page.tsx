import type { Metadata } from "next";
import { PageHero, Section, CtaBand, Check } from "@/components/Sections";

export const metadata: Metadata = {
  title: "About Us",
  description: "House Cash Buyer is a local Ontario company that buys houses for cash, renovates them and returns them to the market, improving homes and neighbourhoods across the GTA.",
  alternates: { canonical: "/about" },
};

const values = [
  { t: "Honest offers", b: "We show you how we arrive at our number. If listing with an agent is better for you, we will tell you." },
  { t: "Respect for your situation", b: "Many sellers come to us during hard times. We listen first and never pressure anyone to sign." },
  { t: "Better homes for the next family", b: "Every house we buy is renovated properly, with quality work, before it returns to the market." },
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="Local buyers who make selling simple" intro="House Cash Buyer is an Ontario-based real estate company focused on the Greater Toronto Area and Southern Ontario." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-4 text-lg leading-relaxed text-slate-700">
            <p>We buy houses directly from homeowners who want a fast, certain sale without repairs, showings or commissions. With the support of our investment partners, we pay cash and close on the seller&apos;s timeline.</p>
            <p>After we buy, we renovate the home with trusted local contractors and bring it back to the market as a move-in-ready property. It is a model that helps sellers move on, gives buyers a better home and improves neighbourhoods across the region.</p>
          </div>
          <ul className="space-y-6">
            {values.map((v) => (
              <li key={v.t} className="flex gap-4">
                <Check />
                <div>
                  <h2 className="font-semibold text-slate-900">{v.t}</h2>
                  <p className="mt-1 text-slate-600">{v.b}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
