import Link from "next/link";
import { money, moneyShort, type MarketSummary } from "@/lib/market";

/** Bar chart of yearly average prices, drawn on the server. */
export function PriceChart({ series, label }: { series: MarketSummary["series"]; label: string }) {
  const W = 640, H = 240, pad = { l: 56, r: 8, t: 14, b: 26 };
  const max = Math.max(...series.map((s) => s.value));
  const top = Math.ceil(max / 250000) * 250000;
  const ticks = Array.from({ length: top / 250000 + 1 }, (_, i) => i * 250000);
  const bw = (W - pad.l - pad.r) / series.length;
  const y = (v: number) => pad.t + (H - pad.t - pad.b) * (1 - v / top);
  return (
    <figure>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={label}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} className="stroke-line" />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" className="fill-ink-soft text-[11px]">{t ? moneyShort(t) : "$0"}</text>
          </g>
        ))}
        {series.map((s, i) => {
          const last = i === series.length - 1;
          return (
            <g key={s.year}>
              <rect x={pad.l + i * bw + bw * 0.15} width={bw * 0.7} y={y(s.value)} height={y(0) - y(s.value)} rx={3} className={last ? "fill-brass" : "fill-royal"}>
                <title>{`${s.year}: ${money(s.value)}`}</title>
              </rect>
              {(i % 2 === 0 || last) && (
                <text x={pad.l + i * bw + bw / 2} y={H - 8} textAnchor="middle" className="fill-ink-soft text-[11px]">{last ? `${s.year}*` : s.year}</text>
              )}
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 text-xs text-ink-soft">{label}.</figcaption>
    </figure>
  );
}

export function StatTiles({ stats }: { stats: MarketSummary["stats"] }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((s, i) => (
        <div key={s.label} className={`rounded-2xl p-6 ${i === 0 ? "bg-royal text-white" : "bg-sky"}`}>
          <dt className={`text-sm font-semibold ${i === 0 ? "text-white/80" : "text-ink-soft"}`}>{s.label}</dt>
          <dd className={`mt-2 font-display text-3xl font-extrabold tracking-tight ${i === 0 ? "text-white" : "text-ink"}`}>{s.value}</dd>
          {s.note && <p className={`mt-1 text-xs ${i === 0 ? "text-white/70" : "text-ink-soft/80"}`}>{s.note}</p>}
        </div>
      ))}
    </dl>
  );
}

/** Full local market section for a city page. */
export function MarketSection({ city, m }: { city: string; m: MarketSummary }) {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <p className="eyebrow">{city} housing market</p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-[2.9rem]">
          What homes in {city} sell for
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Published figures for {m.area}, so you can judge any offer, ours included. A cash sale skips the listing time shown here and can close in as
          little as 14 days.
        </p>
        <div className="mt-10">
          <StatTiles stats={m.stats} />
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div className="rounded-2xl border border-line p-6">
            <h3 className="font-display text-xl font-extrabold text-ink">Prices since 2011</h3>
            <div className="mt-4">
              <PriceChart series={m.series} label={m.seriesLabel} />
            </div>
          </div>
          <div className="rounded-2xl border border-line p-6">
            {m.types?.length ? (
              <>
                <h3 className="font-display text-xl font-extrabold text-ink">By home type, 2026</h3>
                <table className="mt-4 w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-ink-soft">
                      <th className="pb-2 font-semibold">Home type</th>
                      <th className="pb-2 text-right font-semibold">Avg. price</th>
                      <th className="pb-2 text-right font-semibold">Days on market</th>
                    </tr>
                  </thead>
                  <tbody>
                    {m.types.map((t) => (
                      <tr key={t.label} className="border-t border-line">
                        <td className="py-2.5 font-semibold text-ink">{t.label}</td>
                        <td className="py-2.5 text-right text-ink">{money(t.avg)}</td>
                        <td className="py-2.5 text-right text-ink">{t.dom}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-3 text-xs text-ink-soft">January to November 2026. Days on market is the average time from listing to sale.</p>
              </>
            ) : (
              <>
                <h3 className="font-display text-xl font-extrabold text-ink">Typical prices by home type</h3>
                <table className="mt-4 w-full text-sm">
                  <tbody>
                    {m.bench?.map((b) => (
                      <tr key={b.label} className="border-t border-line first:border-0">
                        <td className="py-2.5 font-semibold text-ink">{b.label}</td>
                        <td className="py-2.5 text-right text-ink">{money(b.value)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-3 text-xs text-ink-soft">{m.benchNote}</p>
              </>
            )}
          </div>
        </div>
        <p className="mt-6 text-xs leading-relaxed text-ink-soft/80">
          Source: <a href={m.sourceUrl} className="underline" rel="noopener">{m.source}</a>. Market-wide averages for information only, not an appraisal
          of your home. MLS® is a trademark of The Canadian Real Estate Association. For a figure on your own property,{" "}
          <Link href="/#offer" className="font-semibold text-brass-dark underline">ask for a cash offer</Link>.
        </p>
      </div>
    </section>
  );
}
