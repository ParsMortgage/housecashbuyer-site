import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, CtaBand } from "@/components/Sections";
import { cities } from "@/lib/cities";

export const metadata: Metadata = {
  title: "Areas We Buy Houses in the GTA & Southern Ontario",
  description: "We buy houses for cash in Toronto, Mississauga, Brampton, Vaughan, Markham, Oakville, Durham Region, Hamilton, Barrie and across Southern Ontario.",
  alternates: { canonical: "/areas" },
};

export default function Areas() {
  const regions = [...new Set(cities.map((c) => c.region))];
  return (
    <>
      <PageHero eyebrow="Areas we buy" title="We buy houses across the GTA and Southern Ontario" intro="Find your city below for local information, or request a cash offer for any property in Southern Ontario." />
      <Section>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {regions.map((r) => (
            <div key={r} className="rounded-2xl p-6 ring-1 ring-slate-200">
              <h2 className="font-semibold text-slate-900">{r}</h2>
              <ul className="mt-3 space-y-2">
                {cities.filter((c) => c.region === r).map((c) => (
                  <li key={c.slug}>
                    <Link href={`/areas/${c.slug}`} className="text-emerald-700 hover:underline">We buy houses in {c.name} →</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 text-slate-600">Don&apos;t see your city? We buy throughout Southern Ontario. <Link href="/#offer" className="font-semibold text-emerald-700">Tell us about your property</Link>.</p>
      </Section>
      <CtaBand />
    </>
  );
}
