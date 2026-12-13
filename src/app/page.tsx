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
        title="Sell your house"
        highlight="for cash, fast."
        intro="We buy homes in any condition across Toronto and Southern Ontario. Get a fair cash offer in 24 hours, skip the repairs and showings, and close on the date that suits you."
        source="home"
      />

      <Section>
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <Heading eyebrow="How it works" title="Three simple steps. No surprises." />
          <p className="mb-14 max-w-md text-lg leading-relaxed text-ink-soft lg:justify-self-end">
            No listing, no staging and no waiting on a buyer&apos;s financing. Just a clear offer and a closing date you choose.
          </p>
        </div>
        <Steps />
      </Section>

      <section className="bg-gradient-to-b from-sand to-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="relative">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] bg-gradient-to-br from-sun to-brass" />
            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl">
              <Photo name="brick" sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/5] w-full" />
            </div>
            <div className="absolute -bottom-6 right-6 rounded-2xl bg-white px-5 py-4 shadow-xl">
              <p className="font-display text-3xl font-extrabold text-mint">100%</p>
              <p className="text-sm font-semibold text-ink-soft">as-is, no repairs</p>
            </div>
          </div>
          <div>
            <p className="eyebrow">Any home, any situation</p>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl">
              Life doesn&apos;t wait for the market. <span className="text-brass">Neither do we.</span>
            </h2>
            <p className="mb-10 mt-5 text-lg leading-relaxed text-ink-soft">
              Whatever is behind your decision to sell, we listen first and make it simple.
            </p>
            <Situations />
          </div>
        </div>
      </section>

      <Section className="bg-sky">
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.4fr]">
          <Heading
            eyebrow="Compare"
            title="A cash sale vs. a traditional listing"
            intro="Listing works well for some homes. For many others, a direct sale saves months, money and stress."
          />
          <Comparison />
        </div>
      </Section>

      <section className="relative isolate overflow-hidden bg-gradient-to-br from-ink via-[#14246b] to-royal text-white">
        <div className="absolute -right-32 top-10 -z-10 h-96 w-96 rounded-full bg-berry/30 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:py-28 lg:grid-cols-2 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] shadow-2xl ring-4 ring-white/10">
            <Photo name="kitchen" sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] w-full" />
          </div>
          <div className="lg:pl-8">
            <p className="eyebrow !bg-white/10 !text-sun">What happens next</p>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
              Every home we buy gets a <span className="text-gradient">second life.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/80">
              After closing, we renovate with trusted local trades and bring the home back to the market, move-in ready for
              the next family. That is why we can buy as-is: the repairs become our job, not yours.
            </p>
            <Link href="/about" className="btn-primary mt-8">More about us →</Link>
          </div>
        </div>
      </section>

      <Section>
        <Heading eyebrow="Areas we buy" title="Local to the GTA and Southern Ontario" center />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {regions.map((r, i) => (
            <div key={r} className="rounded-3xl bg-white p-6 shadow-lg shadow-ink/5 ring-1 ring-line">
              <p className="flex items-center gap-3 font-display text-xl font-extrabold text-ink">
                <span className={`h-3 w-3 rounded-full ${["bg-brass", "bg-royal", "bg-mint", "bg-berry"][i % 4]}`} />
                {r}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {cities
                  .filter((c) => c.region === r)
                  .map((c) => (
                    <li key={c.slug}>
                      <Link href={`/areas/${c.slug}`} className="inline-block rounded-full bg-sky px-3.5 py-1.5 text-sm font-semibold text-royal transition hover:bg-royal hover:text-white">
                        {c.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-sand">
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
