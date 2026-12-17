import { GTA_HISTORY, marketFor, pctChange, cagr, type Bench, type CityMarket } from "@/lib/market";
import type { City } from "@/lib/cities";

export const money = (n: number) => n.toLocaleString("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });
export const short = (n: number) => (n >= 1e6 ? `$${(n / 1e6).toFixed(2)}M` : `$${Math.round(n / 1000)}K`);

const MON: Record<string, string> = {
  "01": "January", "02": "February", "03": "March", "04": "April", "05": "May", "06": "June",
  "07": "July", "08": "August", "09": "September", "10": "October", "11": "November", "12": "December",
};
export const benchAsOf = (m: CityMarket) => (m.kind === "crea" && m.benchDate ? `${MON[m.benchDate.slice(5)]} ${m.benchDate.slice(0, 4)}` : "November 2026");

export const BENCH_ROWS: { key: keyof Bench; label: string }[] = [
  { key: "detached", label: "Detached" },
  { key: "attached", label: "Semi-detached" },
  { key: "townhouse", label: "Townhouse" },
  { key: "apartment", label: "Condo apartment" },
];

export type CityStats = {
  m: CityMarket;
  price: number;
  priceLabel: string;
  change: number;
  since: number;
  perYear: number;
  sales?: number;
  salesLabel?: string;
  dom?: number;
  series: [number, number][];
  seriesKind: "average" | "benchmark";
  areaNote?: string;
};

/** Plain numbers for one city, from published TRREB / CREA aggregates (see lib/market.ts). */
export function cityStats(city: City): CityStats | undefined {
  const m = marketFor(city.market ?? city.slug);
  if (!m) return undefined;
  if (m.history && m.history.length > 2) {
    const first = m.history[0];
    const full = m.history[m.history.length - 2];
    const ytd = m.history[m.history.length - 1];
    const sales = m.types?.reduce((a, t) => a + t.sales, 0) ?? 0;
    const dom = sales ? Math.round(m.types!.reduce((a, t) => a + t.dom * t.sales, 0) / sales) : undefined;
    return {
      m,
      price: ytd[1],
      priceLabel: "Average sale price, Jan to Nov 2026",
      change: pctChange(first[1], full[1]),
      since: first[0],
      perYear: cagr(first[1], full[1], full[0] - first[0]),
      sales: ytd[2],
      salesLabel: "Homes sold, Jan to Nov 2026",
      dom,
      series: m.history.map((p) => [p[0], p[1]] as [number, number]),
      seriesKind: "average",
    };
  }
  const h = m.hpiHistory!;
  const first = h[0];
  const full = h[h.length - 2];
  const region = m.area.replace(" board area", "").replace(/ \(.*\)/, "");
  return {
    m,
    price: m.bench.composite!,
    priceLabel: `Typical home price (MLS® HPI benchmark), ${benchAsOf(m)}`,
    change: pctChange(first[1], full[1]),
    since: first[0],
    perYear: cagr(first[1], full[1], full[0] - first[0]),
    sales: m.ytd?.sales,
    salesLabel: m.ytd ? `Homes sold in ${m.ytd.area}, Jan to Sep 2026` : undefined,
    series: h,
    seriesKind: "benchmark",
    areaNote: `${city.name} figures use the ${region} board area, which includes ${city.name}.`,
  };
}

export const GTA = GTA_HISTORY;
