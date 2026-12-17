import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SellerHero } from "@/components/Hero";
import { Photo } from "@/components/Photo";
import { Section, Heading, Steps, Situations, Faq, CtaBand, JsonLd } from "@/components/Sections";
import { cities, getCity } from "@/lib/cities";
import { marketSummary } from "@/lib/market";
import { MarketSection } from "@/components/Market";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/areas/[city]">): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) return {};
  const title = `We Buy Houses for Cash in ${city.name}, ON`;
  const description = `Sell your ${city.name} house fast for cash. Any condition, no repairs, no commissions. Get a fair cash offer in 24 hours and close in as little as 14 days.`;
  return {
    title,
    description,
    alternates: { canonical: `/areas/${city.slug}` },
    openGraph: { title, description, url: `${site.url}/areas/${city.slug}` },
  };
}

export default async function CityPage({ params }: PageProps<"/areas/[city]">) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();

  const faq = [
    { q: `How quickly can you buy my house in ${city.name}?`, a: `We usually send a written cash offer within 24 hours and can close in as little as 14 days, depending on title and your lawyer. You can also pick a later date.` },
    { q: `Do you buy ${city.name} houses that need major repairs?`, a: `Yes. We buy as-is, including homes with foundation, roof, water or mould issues, outdated interiors or full renovations needed.` },
    { q: `Which parts of ${city.name} do you buy in?`, a: `All of ${city.name}, including ${city.neighbourhoods.join(", ")} and surrounding areas in ${city.region}.` },
    { q: "Are there fees or commissions?", a: "No commissions and no fees from us. You will use your own real estate lawyer to close, as with any Ontario sale." },
  ];
  const market = marketSummary(city.slug);
  const nearby = cities.filter((c) => c.region === city.region && c.slug !== city.slug).slice(0, 4);
  const others = nearby.length ? nearby : cities.filter((c) => c.slug !== city.slug).slice(0, 4);

  return (
    <>
      <SellerHero
        title="We buy houses for cash in"
        highlight={city.name}
        intro={`${city.blurb} Get a fair cash offer in 24 hours, with no repairs, no showings and no commissions.`}
        city={city.name}
        source={`area:${city.slug}`}
      />
      {market && <MarketSection city={city.name} m={market} />}
      <Section>
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <Heading eyebrow={city.name} title={`Selling your ${city.name} home, simplified`} />
          <p className="mb-14 max-w-md text-lg leading-relaxed text-ink-soft/80 lg:justify-self-end">
            We are local cash buyers who know {city.region}. Here is how a sale with us works.
          </p>
        </div>
        <Steps />
      </Section>
      <section className="bg-sand">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
          <div className="relative min-h-[380px] lg:min-h-full">
            <Photo name="porch" sizes="(min-width: 1024px) 50vw, 100vw" className="absolute inset-0 h-full w-full" />
          </div>
          <div className="px-5 py-20 sm:px-12 sm:py-24 lg:px-16">
            <p className="eyebrow">{city.name} neighbourhoods</p>
            <h2 className="mt-3 font-display font-extrabold text-4xl leading-[1.1] tracking-tight text-ink">We buy across {city.name}</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {city.neighbourhoods.map((n) => (
                <li key={n} className="rounded-full border border-ink/15 bg-cream px-4 py-1.5 text-sm text-ink">{n}</li>
              ))}
            </ul>
            <p className="mb-6 mt-12 font-display font-extrabold text-2xl text-ink">Common reasons homeowners sell to us</p>
            <Situations cols={2} />
          </div>
        </div>
      </section>
      <Section>
        <div className="grid gap-16 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Heading eyebrow="FAQ" title={`Selling a house in ${city.name}`} />
            <p className="eyebrow !text-ink-soft/60">We also buy houses in</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {others.map((c) => (
                <Link key={c.slug} href={`/areas/${c.slug}`} className="rounded-full border border-line px-4 py-1.5 text-sm text-ink transition hover:border-brass hover:text-brass-dark">
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
          <Faq items={faq} />
        </div>
      </Section>
      <CtaBand title={`Get your ${city.name} cash offer today.`} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: `Cash home buying in ${city.name}, ON`,
              serviceType: "Cash home buyer",
              provider: { "@id": `${site.url}/#business` },
              areaServed: { "@type": "City", name: `${city.name}, ON` },
            },
            {
              "@type": "FAQPage",
              mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: "Areas", item: `${site.url}/areas` },
                { "@type": "ListItem", position: 3, name: city.name, item: `${site.url}/areas/${city.slug}` },
              ],
            },
          ],
        }}
      />
    </>
  );
}
