import type { Metadata } from "next";
import { PageHero, Section, Heading, Faq, Check } from "@/components/Sections";
import { InvestorForm } from "@/components/Forms";
import { investorFaq } from "@/lib/faq";

export const metadata: Metadata = {
  title: "Real Estate Investment Partners in Ontario",
  description: "Partner with House Cash Buyer to buy, renovate and resell homes in the GTA and Southern Ontario. Learn about our model and request investor information.",
  alternates: { canonical: "/investors" },
};

const model = [
  { t: "Source", b: "We find homes below market value through direct-to-seller marketing across the GTA: estates, homes needing repairs and motivated sellers." },
  { t: "Analyze", b: "Each deal is underwritten with comparable sales, a contractor-backed renovation budget, holding costs and a conservative resale price." },
  { t: "Buy & renovate", b: "We purchase with cash and manage the renovation with trusted contractors, permits where needed, and a fixed timeline." },
  { t: "Resell", b: "The finished home is listed on the open market. After sale costs, profits are distributed according to the agreed structure." },
];

const why = [
  "Local focus on the GTA and Southern Ontario",
  "Deal-by-deal transparency with full budgets",
  "Investment secured by real property",
  "Regular progress updates with photos",
  "Documentation reviewed by your own lawyer",
  "Aligned interests: we invest alongside you",
];

export default function Investors() {
  return (
    <>
      <PageHero
        eyebrow="For investors"
        title="Invest in Ontario real estate, without the day-to-day work"
        intro="We buy homes below market value, renovate them and resell them. You provide capital, we handle sourcing, renovation and sale, and we share the results."
      />
      <Section id="model">
        <Heading eyebrow="Our model" title="Buy, renovate, resell" center />
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {model.map((m, i) => (
            <li key={m.t} className="rounded-2xl border border-slate-200 p-6">
              <span className="text-sm font-bold text-amber-600">0{i + 1}</span>
              <h3 className="mt-2 text-lg font-semibold text-slate-900">{m.t}</h3>
              <p className="mt-2 text-slate-600">{m.b}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section className="bg-slate-50">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Heading eyebrow="Why partner with us" title="Built on discipline and transparency" />
            <ul className="space-y-3">
              {why.map((w) => (
                <li key={w} className="flex gap-3 text-slate-800"><Check />{w}</li>
              ))}
            </ul>
            <div className="mt-10">
              <h3 className="mb-4 text-xl font-semibold text-slate-900">Investor FAQ</h3>
              <Faq items={investorFaq} />
            </div>
          </div>
          <div id="inquire" className="h-fit rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-200 sm:p-8 lg:sticky lg:top-24">
            <h2 className="text-xl font-bold text-slate-900">Request investor information</h2>
            <p className="mb-5 mt-1 text-sm text-slate-500">Tell us a little about yourself and we will follow up within one business day.</p>
            <InvestorForm />
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              This page is for information only and is not an offer to sell or a solicitation to buy securities.
              Opportunities are available only to investors who qualify under applicable exemptions, and only through
              formal offering documents. Past results do not guarantee future returns. Real estate investing involves risk,
              including loss of capital.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
