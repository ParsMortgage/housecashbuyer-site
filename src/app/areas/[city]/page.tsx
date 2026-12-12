import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SellerHero } from "@/components/Hero";
import { Section, Heading, Steps, Situations, Faq, CtaBand, JsonLd } from "@/components/Sections";
import { cities, getCity } from "@/lib/cities";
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
  const nearby = cities.filter((c) => c.region === city.region && c.slug !== city.slug).slice(0, 4);
  const others = nearby.length ? nearby : cities.filter((c) => c.slug !== city.slug).slice(0, 4);

  return (
    <>
      <SellerHero
        title={`We buy houses for cash in ${city.name}`}
        intro={`${city.blurb} Get a fair cash offer in 24 hours, with no repairs, no showings and no commissions.`}
        city={city.name}
        source={`area:${city.slug}`}
      />
      <Section>
        <Heading eyebrow={city.name} title={`Selling your ${city.name} home, the simple way`} intro={`We are local cash buyers who know ${city.region}. Here is how a sale with us works.`} center />
        <Steps />
      </Section>
      <Section className="bg-slate-50">
        <Heading title={`${city.name} neighbourhoods we buy in`} />
        <ul className="flex flex-wrap gap-2">
          {city.neighbourhoods.map((n) => (
            <li key={n} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-200">{n}</li>
          ))}
        </ul>
        <div className="mt-14">
          <Heading title={`Common reasons ${city.name} homeowners sell to us`} />
          <Situations />
        </div>
      </Section>
      <Section>
        <Heading eyebrow="FAQ" title={`Selling a house in ${city.name}: common questions`} center />
        <div className="mx-auto max-w-3xl"><Faq items={faq} /></div>
        <div className="mx-auto mt-12 max-w-3xl text-center">
          <p className="text-sm font-semibold text-slate-500">We also buy houses in</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {others.map((c) => (
              <Link key={c.slug} href={`/areas/${c.slug}`} className="rounded-full px-4 py-2 text-sm font-medium text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-50">{c.name}</Link>
            ))}
          </div>
        </div>
      </Section>
      <CtaBand title={`Get your ${city.name} cash offer today`} />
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
