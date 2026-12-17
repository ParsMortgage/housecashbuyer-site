import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/Sections";
import { AreaMap, type MapPin } from "@/components/AreaMap";
import { cities } from "@/lib/cities";
import { CITY_LL, toXY } from "@/lib/map";
import { marketSummary, money, TRREB_URL, CREA_URL } from "@/lib/market";

export const metadata: Metadata = {
  title: "Areas We Buy Houses: Map & Local Home Prices",
  description:
    "Map of the 18 cities where we buy houses for cash, from Toronto to Barrie, Hamilton and Kitchener-Waterloo, with average sale prices, sales and days on market for each.",
  alternates: { canonical: "/areas" },
};

// Where each city name sits next to its pin, so names in the busy GTA core do not overlap.
const LABEL: Record<string, MapPin["label"]> = {
  "richmond-hill": "above",
  vaughan: "left",
  brampton: "left",
  mississauga: "left",
  milton: "left",
  hamilton: "left",
  pickering: "below",
  whitby: "above",
};

export default function Areas() {
  const pins: MapPin[] = cities.map((c) => {
    const [x, y] = toXY(CITY_LL[c.slug]);
    const m = marketSummary(c.slug);
    return {
      slug: c.slug,
      name: c.name,
      region: c.region,
      x: Math.round(x * 10) / 10,
      y: Math.round(y * 10) / 10,
      label: LABEL[c.slug] ?? "right",
      headline: m?.headline,
      stats: m && [
        ...m.stats,
        ...(m.types?.find((t) => t.label === "Detached")
          ? [{ label: "Average detached price", value: money(m.types.find((t) => t.label === "Detached")!.avg) }]
          : []),
      ],
      trend: m?.series.map((p) => p.value),
      trendLabel: m && (m.kind === "trreb" ? "Average sale price, 2011 to 2026" : "Benchmark price, 2011 to 2026"),
    };
  });

  return (
    <>
      <section className="bg-ink">
        <div className="mx-auto max-w-6xl px-5 pb-28 pt-16 sm:pt-20 lg:px-8">
          <p className="inline-flex rounded-md bg-brass px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white">Areas we buy</p>
          <h1 className="mt-5 max-w-3xl font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">
            Where we buy houses, and what homes sell for there
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
            We buy in {cities.length} cities across the GTA and Southern Ontario. Pick a city on the map to see its latest published prices, sales and
            days on market.
          </p>
        </div>
      </section>

      <section className="-mt-20 px-3 sm:px-5">
        <div className="mx-auto max-w-6xl">
          <AreaMap pins={pins} />
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <p className="eyebrow">Local market figures</p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-[2.9rem]">
            Every city at a glance
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pins.map((p) => (
              <Link
                key={p.slug}
                href={`/areas/${p.slug}`}
                className="group flex flex-col rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-brass hover:shadow-lg"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-brass">{p.region}</span>
                <span className="mt-1 font-display text-2xl font-extrabold text-ink">{p.name}</span>
                {p.headline ? (
                  <>
                    <span className="mt-3 font-display text-3xl font-extrabold text-royal">{p.headline.value}</span>
                    <span className="text-sm text-ink-soft">{p.headline.label}</span>
                    <dl className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm">
                      {p.stats?.slice(1, 4).map((s) => (
                        <div key={s.label} className="flex justify-between gap-3">
                          <dt className="text-ink-soft">{s.label}</dt>
                          <dd className="font-bold text-ink">{s.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </>
                ) : (
                  <span className="mt-3 text-sm text-ink-soft">Local figures are not in our data set yet. We buy across {p.name}, in any condition.</span>
                )}
                <span className="mt-auto pt-5 text-sm font-bold text-brass-dark group-hover:underline">Sell your {p.name} house →</span>
              </Link>
            ))}
          </div>
          <p className="mt-12 max-w-3xl text-xs leading-relaxed text-ink-soft/80">
            Sources: <a href={TRREB_URL} className="underline" rel="noopener">TRREB Market Watch</a> (GTA cities, January to November 2026, with full-year
            figures from 2011) and the <a href={CREA_URL} className="underline" rel="noopener">CREA MLS® Home Price Index</a> (Hamilton, Barrie and
            Kitchener-Waterloo board areas, October 2026). Market-wide averages for information only, not an appraisal. Don&apos;t see your city? We buy
            throughout Southern Ontario: <Link href="/#offer" className="font-semibold text-brass-dark underline">tell us about your property</Link>.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
