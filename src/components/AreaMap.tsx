"use client";

import Link from "next/link";
import { useState } from "react";
import { LAKES } from "@/lib/map";

export type MapPin = {
  slug: string;
  name: string;
  region: string;
  x: number;
  y: number;
  label: "left" | "right" | "above" | "below";
  headline?: { label: string; value: string };
  stats?: { label: string; value: string; note?: string }[];
  /** Yearly prices since 2011 for the small trend chart. */
  trend?: number[];
  trendLabel?: string;
};

function Trend({ values, label }: { values: number[]; label: string }) {
  const max = Math.max(...values);
  return (
    <div className="mt-6">
      <div className="flex h-16 items-end gap-1" role="img" aria-label={label}>
        {values.map((v, i) => (
          <span
            key={i}
            className={`flex-1 rounded-t-sm ${i === values.length - 1 ? "bg-brass" : "bg-royal/70"}`}
            style={{ height: `${Math.max(6, (v / max) * 100)}%` }}
          />
        ))}
      </div>
      <p className="mt-2 text-xs text-ink-soft">{label}</p>
    </div>
  );
}

// Visible part of the lake map (it covers more than the cities we serve).
const VIEW = { x: 40, y: 175, w: 760, h: 690 };

export function AreaMap({ pins }: { pins: MapPin[] }) {
  const [active, setActive] = useState("toronto");
  const city = pins.find((p) => p.slug === active) ?? pins[0];

  return (
    <div className="grid overflow-hidden rounded-2xl border border-line bg-white shadow-xl shadow-ink/5 lg:grid-cols-[1.55fr_1fr]">
      <figure className="relative min-w-0 bg-[#f4efe6]">
        <svg
          viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
          className="block h-auto w-full"
          role="group"
          aria-label={`Map of the ${pins.length} cities where we buy houses`}
        >
          {LAKES.map((d, i) => (
            <path key={i} d={d} fill="#bfdcf5" stroke="#9cc6ec" strokeWidth={1} />
          ))}
          <text x={590} y={705} className="fill-[#4f86c6] text-[17px] italic tracking-[0.2em]">LAKE ONTARIO</text>
          <text x={478} y={236} className="fill-[#4f86c6] text-[12px] italic tracking-[0.15em]">LAKE SIMCOE</text>
          {pins.map((p) => {
            const on = p.slug === active;
            const tx = p.label === "right" ? p.x + 11 : p.label === "left" ? p.x - 11 : p.x;
            const ty = p.label === "above" ? p.y - 13 : p.label === "below" ? p.y + 24 : p.y + 5;
            const anchor = p.label === "right" ? "start" : p.label === "left" ? "end" : "middle";
            return (
              <g
                key={p.slug}
                role="button"
                tabIndex={0}
                aria-label={`${p.name}: show local market figures`}
                aria-pressed={on}
                className="cursor-pointer outline-none [&:focus-visible_circle]:stroke-ink"
                onClick={() => setActive(p.slug)}
                onMouseEnter={() => setActive(p.slug)}
                onFocus={() => setActive(p.slug)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setActive(p.slug))}
              >
                <circle cx={p.x} cy={p.y} r={18} fill="transparent" />
                {on && <circle cx={p.x} cy={p.y} r={15} className="fill-brass/25" />}
                <circle cx={p.x} cy={p.y} r={on ? 8.5 : 6.5} strokeWidth={2.5} className={`stroke-white ${on ? "fill-brass" : "fill-royal"}`} />
                <text
                  x={tx}
                  y={ty}
                  textAnchor={anchor}
                  paintOrder="stroke"
                  stroke="#f4efe6"
                  strokeWidth={4}
                  className={`text-[15px] font-bold ${on ? "fill-brass-dark" : "fill-ink"}`}
                >
                  {p.name}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="flex gap-2 overflow-x-auto border-t border-line bg-white px-3 py-3 lg:hidden">
          {pins.map((p) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => setActive(p.slug)}
              aria-pressed={p.slug === active}
              className={`flex-none rounded-full px-3.5 py-1.5 text-sm font-semibold ${p.slug === active ? "bg-brass text-white" : "bg-sky text-ink"}`}
            >
              {p.name}
            </button>
          ))}
        </div>
        <figcaption className="px-3 pb-2 text-right text-[10px] text-ink-soft/70 lg:absolute lg:bottom-2 lg:right-3 lg:p-0">Lakes © OpenStreetMap contributors</figcaption>
      </figure>

      <div className="flex flex-col p-6 sm:p-8" aria-live="polite">
        <p className="eyebrow">{city.region}</p>
        <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-ink">{city.name}</h2>
        {city.headline ? (
          <>
            <p className="mt-5 font-display text-4xl font-extrabold text-royal">{city.headline.value}</p>
            <p className="text-sm text-ink-soft">{city.headline.label}</p>
            <dl className="mt-6 grid grid-cols-2 gap-3">
              {city.stats?.slice(1, 5).map((s) => (
                <div key={s.label} className="rounded-xl bg-sky px-4 py-3">
                  <dt className="text-xs font-semibold text-ink-soft">{s.label}</dt>
                  <dd className="mt-1 font-display text-xl font-extrabold text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
            {city.trend && city.trend.length > 2 && <Trend values={city.trend} label={city.trendLabel ?? ""} />}
          </>
        ) : (
          <p className="mt-5 text-ink-soft">
            Published market figures for {city.name} are not part of our data set yet. We still buy houses here: ask us for a cash offer and we will
            walk you through recent local sales.
          </p>
        )}
        <div className="mt-auto flex flex-wrap gap-3 pt-8">
          <Link href={`/areas/${city.slug}`} className="btn-primary !px-6 !py-3">
            {city.name} market &amp; offer →
          </Link>
        </div>
        <p className="mt-4 text-xs text-ink-soft/70">Tap or hover a city to see its figures.</p>
      </div>
    </div>
  );
}
