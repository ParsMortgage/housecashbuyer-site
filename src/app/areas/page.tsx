import type { Metadata } from "next";
import Link from "next/link";
import { Section, Heading, CtaBand } from "@/components/Sections";
import { AreasMap, type MapCity } from "@/components/AreasMap";
import { cities } from "@/lib/cities";
import { cityStats, money, short } from "@/lib/cityMarket";
import { MAP } from "@/lib/map-lakes";

export const metadata: Metadata = {
  title: "Areas We Buy Houses in the GTA & Southern Ontario",
  description:
    "Map of the cities where we buy houses for cash, with local home prices: Toronto, Mississauga, Brampton, Vaughan, Markham, Oakville, Durham Region, Hamilton, Barrie and more.",
  alternates: { canonical: "/areas" },
};

const cos = Math.cos((44 * Math.PI) / 180);
const xy = ([lat, lng]: [number, number]) => [(lng - MAP.L0) * cos * MAP.k, (MAP.B1 - lat) * MAP.k];

// Where each label sits next to its pin, so nearby cities don't overlap.
const R: MapCity["label"] = [12, 5, "start"];
const Lf: MapCity["label"] = [-12, 5, "end"];
const LABEL: Record<string, MapCity["label"]> = {
  toronto: [0, 26, "middle"], mississauga: Lf, brampton: Lf, vaughan: Lf, "richmond-hill": [-6, -12, "end"], markham: [4, -14, "start"],
  oakville: R, burlington: Lf, milton: Lf, hamilton: Lf, pickering: [0, 25, "middle"], ajax: [11, 6, "start"], whitby: [0, -14, "middle"],
  oshawa: R, newmarket: R, barrie: R, "kitchener-waterloo": [0, 26, "middle"], "st-catharines": R,
};

export default function Areas() {
  const regions = [...new Set(cities.map((c) => c.region))];
  const points: MapCity[] = cities.map((c) => {
    const [x, y] = xy(c.ll);
    const s = cityStats(c);
    return {
      slug: c.slug, name: c.name, region: c.region, x, y, label: LABEL[c.slug] ?? R,
      price: s && money(s.price), priceLabel: s?.priceLabel, change: s?.change, since: s?.since,
      sales: s?.sales?.toLocaleString("en-CA"), salesLabel: s?.salesLabel, dom: s?.dom,
    };
  });

  return (
    <>
      <section className="bg-ink pb-24 pt-14 sm:pt-20">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <p className="inline-flex rounded-md bg-brass px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white">Areas we buy</p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">
            We buy houses across the GTA and Southern Ontario
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
            Pick a city on the map to see what homes sell for there, then get a cash offer for your own property.
          </p>
        </div>
      </section>

      <div className="mx-auto -mt-16 max-w-6xl px-3 sm:px-5 lg:px-8">
        <AreasMap cities={points} />
      </div>

      <Section>
        <Heading eyebrow="City by city" title="Local home prices where we buy" intro="Each city's numbers come from the local real estate board. Open a city for its full price history and sales by home type." />
        <div className="space-y-12">
          {regions.map((r) => (
            <div key={r}>
              <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-ink-soft">{r}</h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {cities
                  .filter((c) => c.region === r)
                  .map((c) => {
                    const s = cityStats(c);
                    return (
                      <Link
                        key={c.slug}
                        href={`/areas/${c.slug}`}
                        className="group flex flex-col rounded-xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-brass/40 hover:shadow-xl hover:shadow-ink/10"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <p className="font-display text-2xl font-extrabold text-ink">{c.name}</p>
                          {s && (
                            <span className="rounded-full bg-mint/10 px-2.5 py-1 text-xs font-bold text-mint">
                              {s.change > 0 ? "+" : ""}{s.change}% since {s.since}
                            </span>
                          )}
                        </div>
                        {s && (
                          <>
                            <p className="mt-4 font-display text-3xl font-extrabold text-brass">{money(s.price)}</p>
                            <p className="text-sm text-ink-soft">{s.priceLabel}</p>
                            <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-line pt-4 text-center">
                              {[
                                ["Detached", s.m.bench.detached],
                                ["Townhouse", s.m.bench.townhouse ?? s.m.bench.attached],
                                ["Condo", s.m.bench.apartment],
                              ].map(([l, v]) => (
                                <div key={l as string}>
                                  <dt className="text-xs text-ink-soft">{l}</dt>
                                  <dd className="mt-0.5 font-bold text-ink">{v ? short(v as number) : "–"}</dd>
                                </div>
                              ))}
                            </dl>
                            {(s.sales || s.dom) && (
                              <p className="mt-4 text-xs text-ink-soft">
                                {s.sales ? `${s.sales.toLocaleString("en-CA")} homes sold in 2026` : ""}
                                {s.sales && s.dom ? " · " : ""}
                                {s.dom ? `${s.dom} days on market on average` : ""}
                              </p>
                            )}
                          </>
                        )}
                        <p className="mt-auto pt-5 text-sm font-bold text-brass group-hover:text-brass-dark">We buy houses in {c.name} →</p>
                      </Link>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-12 text-xs leading-relaxed text-ink-soft/80">
          Typical prices by type are MLS® Home Price Index benchmarks. GTA figures come from TRREB Market Watch; Hamilton, Kitchener-Waterloo, St. Catharines and
          Barrie use their local board areas (CREA). Figures are market-wide aggregates for information only, not an appraisal or the price we offer.
        </p>
        <p className="mt-6 text-ink-soft">
          Don&apos;t see your city? We buy throughout Southern Ontario.{" "}
          <Link href="/#offer" className="font-semibold text-brass hover:text-brass-dark">Tell us about your property</Link>.
        </p>
      </Section>
      <CtaBand />
    </>
  );
}
