import Link from "next/link";
import { SellerHero } from "@/components/Hero";
import { Photo } from "@/components/Photo";
import { Section, Heading, Steps, Situations, Comparison, Faq, CtaBand, JsonLd } from "@/components/Sections";
import { cities } from "@/lib/cities";
import { sellerFaq } from "@/lib/faq";

export default function Home() {
  const regions = [...new Set(cities.map((c) => c.region))];
  return (
    <>
      <SellerHero
        title="Sell your house for cash, on your terms."
        intro="We buy homes in any condition across Toronto and Southern Ontario. Get a fair cash offer in 24 hours, skip the repairs and showings, and close on the date that suits you."
        source="home"
      />

      <Section>
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <Heading eyebrow="How it works" title="Three simple steps. No surprises." />
          <p className="mb-14 max-w-md text-lg leading-relaxed text-ink-soft/80 lg:justify-self-end">
            No listing, no staging and no waiting on a buyer&apos;s financing. Just a clear offer and a closing date you choose.
          </p>
        </div>
        <Steps />
      </Section>

      <section className="bg-sand">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
          <div className="relative min-h-[420px] lg:min-h-full">
            <Photo name="brick" sizes="(min-width: 1024px) 50vw, 100vw" className="absolute inset-0 h-full w-full" />
          </div>
          <div className="px-5 py-20 sm:px-12 sm:py-28 lg:px-16">
            <p className="eyebrow">Any home, any situation</p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl">
              Life doesn&apos;t wait for the market. Neither do we.
            </h2>
            <p className="mb-10 mt-5 text-lg leading-relaxed text-ink-soft/80">
              Whatever is behind your decision to sell, we listen first and make it simple.
            </p>
            <Situations />
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr]">
          <Heading
            eyebrow="Compare"
            title="A cash sale vs. a traditional listing"
            intro="Listing works well for some homes. For many others, a direct sale saves months, money and stress."
          />
          <Comparison />
        </div>
      </Section>

      <section className="bg-ink text-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:py-28 lg:grid-cols-2 lg:px-8">
          <div className="overflow-hidden rounded-3xl">
            <Photo name="kitchen" sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] w-full" />
          </div>
          <div className="lg:pl-8">
            <p className="eyebrow !text-brass">What happens next</p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight sm:text-5xl">Every home we buy gets a second life.</h2>
            <p className="mt-6 text-lg leading-relaxed text-cream/70">
              After closing, we renovate with trusted local trades and bring the home back to the market, move-in ready for
              the next family. That is why we can buy as-is: the repairs become our job, not yours.
            </p>
            <Link href="/about" className="mt-8 inline-block border-b border-brass pb-1 text-brass transition hover:text-cream">
              More about us
            </Link>
          </div>
        </div>
      </section>

      <Section>
        <Heading eyebrow="Areas we buy" title="Local to the GTA and Southern Ontario" />
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {regions.map((r) => (
            <div key={r}>
              <p className="border-b border-ink/80 pb-3 font-serif text-xl text-ink">{r}</p>
              <ul className="mt-3 space-y-2">
                {cities
                  .filter((c) => c.region === r)
                  .map((c) => (
                    <li key={c.slug}>
                      <Link href={`/areas/${c.slug}`} className="text-ink-soft/80 transition hover:text-brass-dark">
                        {c.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-t border-line">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.6fr]">
          <Heading eyebrow="FAQ" title="Questions sellers ask us" intro="Can't find your answer? Call us any time, we're happy to talk it through." />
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
