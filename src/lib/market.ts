// Local market figures for each city, copied from the cashbackrealtorcanada.ca data set.
// Every number comes from a published, aggregate source:
//  - TRREB Market Watch (December issues 2011-2025 for full-year totals, monthly issues January to November 2026)
//  - TRREB Simcoe County Market Watch (September 2026)
//  - MLS® Home Price Index (TRREB tables for November 2026; CREA board data to October 2026)
// Never edit the numbers by hand.
import raw from "./market-data.json";

type TypeKey = "detached" | "semi" | "town" | "condoTown" | "condo";
type TypeRow = { type: TypeKey; sales: number; avg: number; dom: number };
type Bench = { composite?: number; detached?: number; attached?: number; townhouse?: number; apartment?: number };
type CityMarket = {
  kind: "trreb" | "crea";
  area: string;
  history?: [number, number, number][];
  hpiHistory?: [number, number][];
  types?: TypeRow[];
  bench: Bench;
  benchDate?: string;
  ytd?: { through: string; sales: number; avg: number; area: string };
};

const data = raw as unknown as { gta: [number, number][]; cities: Record<string, CityMarket> };

export const TRREB_PERIOD = "January to November 2026";
export const TRREB_URL = "https://trreb.ca/market-data/market-watch/";
export const CREA_URL = "https://www.crea.ca/housing-market-stats/mls-home-price-index/";

const TYPE_LABEL: Record<TypeKey, string> = {
  detached: "Detached",
  semi: "Semi-detached",
  town: "Freehold townhouse",
  condoTown: "Condo townhouse",
  condo: "Condo apartment",
};
const BENCH_LABEL: Record<keyof Bench, string> = {
  composite: "Typical home (all types)",
  detached: "Detached house",
  attached: "Semi-detached",
  townhouse: "Townhouse",
  apartment: "Condo apartment",
};

export const money = (n: number) => "$" + Math.round(n).toLocaleString("en-CA");
export const moneyShort = (n: number) => (n >= 1e6 ? `$${(n / 1e6).toFixed(2)}M` : `$${Math.round(n / 1000)}K`);
const monthName = (ym: string) =>
  new Date(`${ym}-01T12:00:00Z`).toLocaleString("en-CA", { month: "long", year: "numeric", timeZone: "UTC" });

export type Stat = { label: string; value: string; note?: string };
export type MarketSummary = {
  kind: "trreb" | "crea";
  area: string;
  headline: Stat;
  stats: Stat[];
  /** Yearly averages from 2011 for the chart, with the label for what is averaged. */
  series: { year: number; value: number }[];
  seriesLabel: string;
  types?: { label: string; sales: number; avg: number; dom: number }[];
  bench?: { label: string; value: number }[];
  benchNote?: string;
  source: string;
  sourceUrl: string;
};

/** Key figures for one city, or undefined when no published local data is available. */
export function marketSummary(slug: string): MarketSummary | undefined {
  const m = data.cities[slug];
  if (!m) return undefined;
  const bench = (Object.keys(BENCH_LABEL) as (keyof Bench)[])
    .filter((k) => m.bench[k])
    .map((k) => ({ label: BENCH_LABEL[k], value: m.bench[k]! }));

  if (m.kind === "trreb" && m.history?.length) {
    const h = m.history;
    const at = (y: number) => h.find((r) => r[0] === y);
    const now = h[h.length - 1];
    const y2011 = at(2011)!;
    const y2025 = at(2025)!;
    const types = (m.types ?? []).map((t) => ({ label: TYPE_LABEL[t.type], sales: t.sales, avg: t.avg, dom: t.dom }));
    const sold = types.reduce((s, t) => s + t.sales, 0);
    const dom = sold ? Math.round(types.reduce((s, t) => s + t.dom * t.sales, 0) / sold) : undefined;
    const change = Math.round((y2025[1] / y2011[1] - 1) * 100);
    return {
      kind: "trreb",
      area: m.area,
      headline: { label: `Average sale price, ${TRREB_PERIOD}`, value: money(now[1]) },
      stats: [
        { label: "Average sale price", value: money(now[1]), note: TRREB_PERIOD },
        { label: "Homes sold", value: now[2].toLocaleString("en-CA"), note: TRREB_PERIOD },
        ...(dom ? [{ label: "Average days on market", value: `${dom} days`, note: "All home types, 2026" }] : []),
        { label: "Price change since 2011", value: `${change > 0 ? "+" : ""}${change}%`, note: `${money(y2011[1])} in 2011 to ${money(y2025[1])} in 2025` },
      ],
      series: h.map(([year, value]) => ({ year, value })),
      seriesLabel: "Average sale price per year (2026: January to November)",
      types,
      bench,
      benchNote: "MLS® Home Price Index benchmark, November 2026: the price of a typical home of that type, not a specific listing.",
      source: "TRREB Market Watch and the MLS® Home Price Index",
      sourceUrl: TRREB_URL,
    };
  }

  const hpi = m.hpiHistory ?? [];
  const at = (y: number) => hpi.find((r) => r[0] === y)?.[1];
  const date = m.benchDate ? monthName(m.benchDate) : "2026";
  const stats: Stat[] = [];
  if (m.bench.composite) stats.push({ label: "Benchmark price, all home types", value: money(m.bench.composite), note: date });
  if (m.bench.detached) stats.push({ label: "Benchmark detached house", value: money(m.bench.detached), note: date });
  if (m.ytd) stats.push({ label: `Homes sold in ${m.ytd.area}`, value: m.ytd.sales.toLocaleString("en-CA"), note: `January to ${m.ytd.through}` });
  const a = at(2011), b = at(2025);
  if (a && b) {
    const change = Math.round((b / a - 1) * 100);
    stats.push({ label: "Benchmark change since 2011", value: `${change > 0 ? "+" : ""}${change}%`, note: `${money(a)} in 2011 to ${money(b)} in 2025` });
  }
  return {
    kind: "crea",
    area: m.area,
    headline: { label: `Benchmark price, ${date}`, value: money(m.bench.composite ?? 0) },
    stats,
    series: hpi.filter(([y]) => y >= 2011).map(([year, value]) => ({ year, value })),
    seriesLabel: "Average MLS® HPI benchmark price per year (2026: January to October)",
    bench,
    benchNote: `MLS® Home Price Index benchmark for the ${m.area}, ${date}: the price of a typical home of that type, not a specific listing.`,
    source: `CREA MLS® Home Price Index, ${m.area}`,
    sourceUrl: CREA_URL,
  };
}
