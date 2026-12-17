import Link from "next/link";
import type { City } from "@/lib/cities";
import { cityStats, money, benchAsOf, BENCH_ROWS, GTA } from "@/lib/cityMarket";
import { TYPE_LABEL, TRREB_URL, CREA_URL } from "@/lib/market";
import { PriceChart } from "@/components/PriceChart";

/** Local market numbers for one city page. */
export function CityMarket({ city }: { city: City }) {
  const s = cityStats(city);
  if (!s) return null;
  const { m } = s;
  const bench = BENCH_ROWS.filter((r) => m.bench[r.key]);
  const isAvg = s.seriesKind === "average";

  const tiles = [
    { v: money(s.price), l: s.priceLabel, hi: true },
    { v: `${s.change > 0 ? "+" : ""}${s.change}%`, l: `Price change, ${s.since} to 2025 (about ${s.perYear}% a year)` },
    s.sales ? { v: s.sales.toLocaleString("en-CA"), l: s.salesLabel! } : null,
    s.dom ? { v: `${s.dom} days`, l: "Average days on market, 2026" } : { v: money(m.bench.detached ?? s.price), l: `Typical detached home, ${benchAsOf(m)}` },
  ].filter(Boolean) as { v: string; l: string; hi?: boolean }[];

  return (
    <section id="market" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="eyebrow">{city.name} market data</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-[2.9rem]">
            What homes sell for in {city.name}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Real numbers from the local real estate boards, so you know the market before you decide how to sell.
          </p>
        </div>

        <div className={`grid gap-4 sm:grid-cols-2 ${tiles.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {tiles.map((t) => (
            <div key={t.l} className={`rounded-xl p-5 ${t.hi ? "bg-ink text-white" : "border border-line bg-white"}`}>
              <p className={`font-display text-3xl font-extrabold tracking-tight ${t.hi ? "text-sun" : "text-ink"}`}>{t.v}</p>
              <p className={`mt-2 text-sm leading-snug ${t.hi ? "text-white/75" : "text-ink-soft"}`}>{t.l}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h3 className="mb-4 font-display text-xl font-extrabold text-ink">Price history, {s.since} to today</h3>
            <PriceChart
              series={[
                { name: isAvg ? `${city.name} average price` : `${city.name} area benchmark`, points: s.series, color: "#f26419" },
                { name: "Whole TRREB market average", points: GTA, color: "#4a5578", dash: true },
              ]}
              lastLabel="2026*"
              caption={`${isAvg ? "Average sale price per year" : "Benchmark price, average of monthly values"}. *2026 = January to ${isAvg ? "November" : "October"}.`}
            />
          </div>
          <div>
            <h3 className="mb-4 font-display text-xl font-extrabold text-ink">Typical price by home type</h3>
            <ul className="divide-y divide-line rounded-xl border border-line bg-white">
              {bench.map((r) => (
                <li key={r.key} className="flex items-center justify-between px-5 py-4">
                  <span className="font-semibold text-ink">{r.label}</span>
                  <span className="font-display text-lg font-extrabold text-ink">{money(m.bench[r.key]!)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-ink-soft/80">MLS® Home Price Index benchmark, {benchAsOf(m)}.</p>
            <div className="mt-6 rounded-xl bg-brass/10 p-5">
              <p className="font-display text-lg font-extrabold text-ink">Want a number for your own home?</p>
              <p className="mt-1 text-sm text-ink-soft">Market averages are a guide. Get a firm cash offer for your property within 24 hours.</p>
              <Link href="#offer" className="btn-primary mt-4 !py-2.5 text-sm">Get my cash offer →</Link>
            </div>
          </div>
        </div>

        {m.types && m.types.length > 0 && (
          <div className="mt-12">
            <h3 className="mb-4 font-display text-xl font-extrabold text-ink">Sales by home type in {city.name}, January to November 2026</h3>
            <div className="overflow-x-auto rounded-xl border border-line bg-white">
              <table className="w-full min-w-[560px] text-left">
                <thead className="bg-sand text-sm text-ink-soft">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Home type</th>
                    <th className="px-5 py-3 font-semibold">Homes sold</th>
                    <th className="px-5 py-3 font-semibold">Average price</th>
                    <th className="px-5 py-3 font-semibold">Avg. days on market</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {m.types.map((t) => (
                    <tr key={t.type}>
                      <td className="px-5 py-3.5 font-semibold text-ink">{TYPE_LABEL[t.type]}</td>
                      <td className="px-5 py-3.5 text-ink-soft">{t.sales.toLocaleString("en-CA")}</td>
                      <td className="px-5 py-3.5 font-semibold text-ink">{money(t.avg)}</td>
                      <td className="px-5 py-3.5 text-ink-soft">{t.dom} days</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <p className="mt-8 max-w-4xl text-xs leading-relaxed text-ink-soft/80">
          {s.areaNote && <>{s.areaNote} </>}
          Sources:{" "}
          {isAvg ? (
            <>
              <a href={TRREB_URL} rel="nofollow noopener" target="_blank" className="underline">TRREB Market Watch</a> (December issues 2011 to 2025, monthly issues January to November 2026) and the MLS® Home Price Index for November 2026.
            </>
          ) : (
            <>
              <a href={CREA_URL} rel="nofollow noopener" target="_blank" className="underline">CREA MLS® Home Price Index</a> ({m.area}, January 2005 to {benchAsOf(m)})
              {m.ytd && <>; <a href={TRREB_URL} rel="nofollow noopener" target="_blank" className="underline">TRREB Simcoe County Market Watch</a>, September 2026</>}.
            </>
          )}{" "}
          Dashed line: TRREB historic annual statistics. Figures are market-wide aggregates for information only, not an appraisal of any home or the price we
          offer. MLS® is a trademark of The Canadian Real Estate Association.
        </p>
      </div>
    </section>
  );
}
