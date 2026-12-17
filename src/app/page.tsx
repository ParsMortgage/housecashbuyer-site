import Link from "next/link";
import { SellerHero } from "@/components/Hero";
import { Photo } from "@/components/Photo";
import { Section, Heading, Steps, Situations, Comparison, Faq, CtaBand, JsonLd, Icon } from "@/components/Sections";
import { PhoneIcon } from "@/components/Layout";
import { site } from "@/lib/site";
import { cities } from "@/lib/cities";
import { sellerFaq } from "@/lib/faq";

export default function Home() {
  const regions = [...new Set(cities.map((c) => c.region))];
  return (
    <>
      <SellerHero
        title="Sell your house for cash."
        highlight="On your terms."
        intro="We buy homes in any condition across Toronto and Southern Ontario. Get a fair cash offer in 24 hours and close on the date that suits you. No repairs, no showings, no commissions."
        source="home"
      />

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading eyebrow="Homes we buy" title="Any type of home, in any condition" intro="Detached, semi, townhouse or condo. Move-in ready or in need of a full gut. We make a cash offer either way." />
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { p: "brick" as const, t: "Detached homes", b: "Bungalows, two-storeys and backsplits." },
            { p: "street" as const, t: "Semis and townhouses", b: "Freehold or condo townhomes." },
            { p: "condo" as const, t: "Condos", b: "Apartments and lofts, any floor." },
            { p: "porch" as const, t: "Fixer-uppers and estates", b: "Dated, damaged or inherited homes." },
          ].map((c) => (
            <Link key={c.t} href="/#offer" className="group overflow-hidden rounded-xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10">
              <div className="overflow-hidden">
                <Photo name={c.p} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3] w-full transition duration-500 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <p className="font-display text-lg font-extrabold text-ink">{c.t}</p>
                <p className="mt-1 text-sm text-ink-soft">{c.b}</p>
                <p className="mt-4 text-sm font-bold text-brass">Get an offer →</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="bg-sand">
        <Heading eyebrow="How it works" title="Sold in three simple steps" intro="No listing, no staging and no waiting on a buyer's financing. Just a clear offer and a closing date you choose." center />
        <Steps />
        <div className="mt-14 text-center">
          <Link href="/#offer" className="btn-primary">Start with your address →</Link>
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <div className="overflow-hidden rounded-xl">
              <Photo name="moving" sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[5/4] w-full" />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 flex items-center gap-4 rounded-xl bg-white p-4 shadow-xl shadow-ink/10 sm:left-auto sm:right-8 sm:w-72">
              <span className="grid h-12 w-12 flex-none place-items-center rounded-full bg-mint/10 text-mint"><Icon name="shield" /></span>
              <p className="text-sm text-ink-soft"><span className="block font-bold text-ink">Cash, no financing risk</span>Your sale can&apos;t fall through on a mortgage.</p>
            </div>
          </div>
          <div>
            <p className="eyebrow">Why sellers choose us</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-[2.9rem]">Move on with certainty, not guesswork.</h2>
            <ul className="mt-8 space-y-6">
              {[
                { i: "tools" as const, t: "Sell as-is", b: "Leave the repairs, clean-out and staging to us. We buy the home exactly as it is." },
                { i: "dollar" as const, t: "Keep more of your money", b: "No agent commissions and no hidden fees. We cover our own costs." },
                { i: "calendar" as const, t: "Close when you're ready", b: "As soon as 14 days, or later if you need time. You pick the date." },
              ].map((x) => (
                <li key={x.t} className="flex gap-4">
                  <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-brass/10 text-brass"><Icon name={x.i} /></span>
                  <div>
                    <p className="font-display text-lg font-extrabold text-ink">{x.t}</p>
                    <p className="mt-1 leading-relaxed text-ink-soft">{x.b}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section className="bg-sand">
        <Heading eyebrow="Compare" title="Cash sale vs. a traditional listing" intro="Listing works well for some homes. For many others, a direct sale saves months, money and stress." center />
        <Comparison />
      </Section>

      <Section>
        <Heading eyebrow="Any home, any situation" title="Life doesn't wait for the market. Neither do we." intro="Whatever is behind your decision to sell, we listen first and make it simple." center />
        <Situations />
      </Section>

      <section className="px-3 sm:px-4">
        <div className="mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-xl bg-ink lg:grid-cols-2">
          <div className="relative min-h-[300px] lg:min-h-[480px]">
            <Photo name="kitchen" sizes="(min-width: 1024px) 50vw, 100vw" className="absolute inset-0 h-full w-full" />
          </div>
          <div className="px-8 pb-14 sm:px-12 lg:py-14 lg:pl-4">
            <p className="eyebrow !text-sun">What happens next</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-[2.9rem]">Every home we buy gets a second life.</h2>
            <p className="mt-6 text-lg leading-relaxed text-white/80">
              After closing, we renovate with trusted local trades and bring the home back to the market, move-in ready for the
              next family. That is why we can buy as-is: the repairs become our job, not yours.
            </p>
            <Link href="/about" className="mt-8 inline-flex items-center gap-2 font-bold text-sun hover:text-white">More about us →</Link>
          </div>
        </div>
      </section>

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Heading eyebrow="Areas we buy" title="Local to the GTA and Southern Ontario" />
          <Link href="/areas" className="mb-12 font-bold text-brass hover:text-brass-dark">See all areas →</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { slug: "toronto", p: "toronto" as const },
            { slug: "mississauga", p: "mississauga" as const },
            { slug: "oakville", p: "oakville" as const },
            { slug: "hamilton", p: "hamilton" as const },
          ].map(({ slug, p }) => {
            const c = cities.find((x) => x.slug === slug)!;
            return (
              <Link key={slug} href={`/areas/${slug}`} className="group relative isolate block overflow-hidden rounded-xl">
                <Photo name={p} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[4/5] w-full transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-2xl font-extrabold text-white">{c.name}</p>
                  <p className="text-sm text-white/80">We buy houses in {c.name} →</p>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="mt-12 grid gap-x-8 gap-y-8 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {regions.map((r) => (
            <div key={r}>
              <p className="text-xs font-bold uppercase tracking-wider text-ink-soft/70">{r}</p>
              <ul className="mt-2 space-y-1.5">
                {cities
                  .filter((c) => c.region === r)
                  .map((c) => (
                    <li key={c.slug}>
                      <Link href={`/areas/${c.slug}`} className="text-sm font-semibold text-royal hover:text-brass">
                        {c.name}, ON
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-sand">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.7fr]">
          <div>
            <Heading eyebrow="FAQ" title="Questions sellers ask us" intro="Can't find your answer? Call us any time, we're happy to talk it through." />
            <a href={site.phoneHref} className="-mt-4 inline-flex items-center gap-2 font-bold text-brass hover:text-brass-dark"><PhoneIcon /> {site.phone}</a>
          </div>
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
