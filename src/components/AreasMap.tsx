"use client";

import Link from "next/link";
import { useState } from "react";
import { LAKES } from "@/lib/map-lakes";

export type MapCity = {
  slug: string;
  name: string;
  region: string;
  x: number;
  y: number;
  /** label offset from the pin: [dx, dy, text-anchor] */
  label: [number, number, "start" | "middle" | "end"];
  price?: string;
  priceLabel?: string;
  change?: number;
  since?: number;
  sales?: string;
  salesLabel?: string;
  dom?: number;
};

// Visible part of the base map (base map is 1000 x 878, see lib/map-lakes.ts).
const VB = { x: 40, y: 170, w: 790, h: 700 };

export function AreasMap({ cities }: { cities: MapCity[] }) {
  const [active, setActive] = useState("toronto");
  const c = cities.find((x) => x.slug === active) ?? cities[0];

  return (
    <div className="grid overflow-hidden rounded-2xl bg-white shadow-2xl shadow-ink/10 ring-1 ring-line lg:grid-cols-[1.7fr_1fr]">
      <figure className="relative bg-[#f4f1ea]">
        <svg viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} className="block h-auto w-full" role="img" aria-label="Map of the cities where we buy houses">
          <rect x={VB.x} y={VB.y} width={VB.w} height={VB.h} fill="#f4f1ea" />
          {LAKES.map((d, i) => (
            <path key={i} d={d} fill="#cfe2f3" stroke="#a8c6e0" strokeWidth={1} />
          ))}
          <text x={600} y={740} fill="#5b84a8" fontSize={22} fontStyle="italic" letterSpacing="0.08em">Lake Ontario</text>
          <text x={585} y={240} fill="#5b84a8" fontSize={14} fontStyle="italic">Lake Simcoe</text>
          {cities.map((p) => {
            const on = p.slug === c.slug;
            const [dx, dy, anchor] = p.label;
            const tx = p.x + dx;
            const ty = p.y + dy;
            return (
              <g
                key={p.slug}
                role="button"
                tabIndex={0}
                aria-label={`${p.name}: show market stats`}
                aria-pressed={on}
                className="cursor-pointer outline-none"
                onMouseEnter={() => setActive(p.slug)}
                onFocus={() => setActive(p.slug)}
                onClick={() => setActive(p.slug)}
                onKeyDown={(e) => e.key === "Enter" && setActive(p.slug)}
              >
                {on && <circle cx={p.x} cy={p.y} r={20} fill="#f26419" opacity={0.2} />}
                <circle cx={p.x} cy={p.y} r={on ? 10 : 7} fill={on ? "#0d1b3e" : "#f26419"} stroke="#fff" strokeWidth={3} />
                <text
                  x={tx}
                  y={ty}
                  textAnchor={anchor}
                  fontSize={on ? 17 : 15}
                  fontWeight={on ? 800 : 700}
                  fill={on ? "#0d1b3e" : "#33405f"}
                  stroke="#f4f1ea"
                  strokeWidth={5}
                  paintOrder="stroke"
                  strokeLinejoin="round"
                >
                  {p.name}
                </text>
              </g>
            );
          })}
        </svg>
        <figcaption className="absolute bottom-2 right-3 text-[10px] text-ink-soft/70">Map data © OpenStreetMap contributors</figcaption>
      </figure>

      <aside className="flex flex-col border-t border-line p-6 sm:p-8 lg:border-l lg:border-t-0" aria-live="polite">
        <p className="text-xs font-bold uppercase tracking-wider text-brass">{c.region}</p>
        <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-ink">{c.name}</h2>
        {c.price ? (
          <>
          <dl className="mt-6">
            <div>
              <dt className="text-sm text-ink-soft">{c.priceLabel}</dt>
              <dd className="font-display text-4xl font-extrabold text-ink">{c.price}</dd>
            </div>
          </dl>
          <div className="mt-5 grid grid-cols-2 gap-4">
              {c.change !== undefined && (
                <div className="rounded-xl bg-sand p-4">
                  <p className="font-display text-2xl font-extrabold text-mint">{c.change > 0 ? "+" : ""}{c.change}%</p>
                  <p className="mt-1 text-xs text-ink-soft">Price change since {c.since}</p>
                </div>
              )}
              {c.sales ? (
                <div className="rounded-xl bg-sand p-4">
                  <p className="font-display text-2xl font-extrabold text-ink">{c.sales}</p>
                  <p className="mt-1 text-xs text-ink-soft">{c.salesLabel}</p>
                </div>
              ) : null}
              {c.dom ? (
                <div className="col-span-2 rounded-xl bg-sand p-4">
                  <p className="font-display text-2xl font-extrabold text-ink">{c.dom} days</p>
                  <p className="mt-1 text-xs text-ink-soft">Average time on market, 2026</p>
                </div>
              ) : null}
          </div>
          </>
        ) : (
          <p className="mt-4 text-ink-soft">We buy homes in any condition across {c.name}.</p>
        )}
        <div className="mt-auto pt-8">
          <Link href={`/areas/${c.slug}`} className="btn-primary w-full">
            {c.name} market and cash offer →
          </Link>
          <p className="mt-3 text-center text-xs text-ink-soft/70">Hover or tap a city on the map</p>
        </div>
      </aside>
    </div>
  );
}
