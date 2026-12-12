import Link from "next/link";
import { SellerHero } from "@/components/Hero";
import { Section, Heading, Steps, Situations, Comparison, Faq, CtaBand, JsonLd } from "@/components/Sections";
import { cities } from "@/lib/cities";
import { sellerFaq } from "@/lib/faq";

export default function Home() {
  return (
    <>
      <SellerHero
        title="Sell your house fast for cash in the GTA"
        intro="We buy houses in any condition across Toronto and Southern Ontario. Get a fair cash offer in 24 hours, skip the repairs and showings, and close on the date that works for you."
        source="home"
      />

      <Section>
        <Heading eyebrow="How it works" title="A simple, three-step sale" intro="No listing, no staging and no waiting for a buyer's financing to come through." center />
        <Steps />
      </Section>

      <Section className="bg-slate-50">
        <Heading eyebrow="We can help" title="Every situation, every condition" intro="Life does not always line up with the real estate market. We buy houses from homeowners facing all kinds of situations." />
        <Situations />
      </Section>

      <Section>
        <Heading eyebrow="Compare" title="Cash sale vs. listing with an agent" intro="A traditional listing can work well for some homes. For others, a direct cash sale saves time, money and stress." />
        <Comparison />
      </Section>

      <Section className="bg-slate-50">
        <Heading eyebrow="Areas we buy" title="Buying houses across the GTA and Southern Ontario" />
        <ul className="flex flex-wrap gap-2">
          {cities.map((c) => (
            <li key={c.slug}>
              <Link href={`/areas/${c.slug}`} className="inline-block rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-200 hover:text-emerald-700 hover:ring-emerald-600">
                We buy houses in {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="grid items-center gap-10 rounded-3xl bg-slate-900 p-8 text-white sm:p-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-amber-400">For investors</p>
            <h2 className="mt-2 text-3xl font-bold">Partner with us on Ontario real estate</h2>
            <p className="mt-4 text-slate-300">
              We source homes below market value, renovate them and resell them on the open market. Investors provide
              capital and share in the results of each project.
            </p>
          </div>
          <div className="lg:text-right">
            <Link href="/investors" className="inline-block rounded-lg bg-amber-500 px-6 py-3 font-semibold text-slate-900 hover:bg-amber-400">
              Learn about investing
            </Link>
          </div>
        </div>
      </Section>

      <Section className="bg-slate-50">
        <Heading eyebrow="FAQ" title="Questions sellers ask us" center />
        <div className="mx-auto max-w-3xl">
          <Faq items={sellerFaq.slice(0, 6)} />
        </div>
      </Section>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: sellerFaq.slice(0, 6).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}
