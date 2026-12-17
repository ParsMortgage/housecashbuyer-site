// City market data. Every number comes from a published, aggregate source:
//  - TRREB Market Watch (December issues 2011–2025 for full-year totals, monthly issues Jan–Nov 2026)
//  - TRREB Simcoe County Market Watch (September 2026)
//  - MLS® Home Price Index (TRREB tables for November 2026; CREA board data to October 2026)
// Rebuild with the extraction scripts, never edit numbers by hand.
import raw from './market-data.json';

export type Bench = { composite?: number; detached?: number; attached?: number; townhouse?: number; apartment?: number };
export type TypeRow = { type: 'detached' | 'semi' | 'town' | 'condoTown' | 'condo'; sales: number; avg: number; dom: number };
export type CityMarket = {
  kind: 'trreb' | 'trreb-districts' | 'crea';
  area: string;
  districts?: string[];
  proxy?: string;
  history?: [number, number, number][]; // [year, average sale price, sales]
  hpiHistory?: [number, number][]; // [year, average monthly composite benchmark]
  types?: TypeRow[];
  bench: Bench;
  benchDate?: string;
  hpiIndex?: number;
  months2026?: number;
  ytd?: { through: string; sales: number; avg: number; area: string };
};

const data = raw as unknown as { gta: [number, number][]; cities: Record<string, CityMarket> };
export const GTA_HISTORY = data.gta;
export const marketFor = (slug: string): CityMarket | undefined => data.cities[slug];

export const TYPE_LABEL: Record<TypeRow['type'], string> = {
  detached: 'Detached', semi: 'Semi-detached', town: 'Freehold townhouse', condoTown: 'Condo townhouse', condo: 'Condo apartment',
};
export const BENCH_LABEL: Record<keyof Bench, string> = {
  composite: 'Typical home (all types)', detached: 'Detached house', attached: 'Semi-detached', townhouse: 'Townhouse', apartment: 'Condo apartment',
};

export const TRREB_URL = 'https://trreb.ca/market-data/market-watch/';
export const CREA_URL = 'https://www.crea.ca/housing-market-stats/mls-home-price-index/';
export const pctChange = (a: number, b: number) => Math.round((b / a - 1) * 100);
export const cagr = (a: number, b: number, years: number) => Math.round(((b / a) ** (1 / years) - 1) * 1000) / 10;
