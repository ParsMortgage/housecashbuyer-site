"use client";

import { useState } from "react";

type Series = { name: string; points: [number, number][]; color: string; dash?: boolean };
const W = 600, H = 300, L = 58, R = 14, T = 14, B = 34;
const k = (n: number) => (n >= 1e6 ? `$${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1)}M` : `$${Math.round(n / 1000)}K`);
const full = (n: number) => n.toLocaleString("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });

/** Line chart of yearly prices, with a hover read-out. Ported from the sister site. */
export function PriceChart({ series, lastLabel, caption }: { series: Series[]; lastLabel?: string; caption: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const years = Array.from(new Set(series.flatMap((s) => s.points.map((p) => p[0])))).sort((a, b) => a - b);
  const x0 = years[0], x1 = years[years.length - 1];
  const max = Math.max(...series.flatMap((s) => s.points.map((p) => p[1])));
  const step = max > 1.6e6 ? 500000 : max > 800000 ? 250000 : 100000;
  const yMax = Math.ceil(max / step) * step;
  const sx = (y: number) => L + ((y - x0) / (x1 - x0)) * (W - L - R);
  const sy = (v: number) => T + (1 - v / yMax) * (H - T - B);
  const ticks = Array.from({ length: yMax / step + 1 }, (_, i) => i * step);
  const xt = years.filter((y) => (y % 5 === 0 && x1 - y >= 3) || y === x1);
  const path = (pts: [number, number][]) => pts.map((p, i) => `${i ? "L" : "M"}${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join("");
  const main = series.find((s) => !s.dash);
  const area = main ? `${path(main.points)}L${sx(main.points[main.points.length - 1][0])},${sy(0)}L${sx(main.points[0][0])},${sy(0)}Z` : "";
  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    const yr = Math.round(x0 + ((px - L) / (W - L - R)) * (x1 - x0));
    setHover(Math.min(x1, Math.max(x0, yr)));
  };
  const hv = hover !== null ? series.map((s) => ({ s, p: s.points.find((p) => p[0] === hover) })).filter((v) => v.p) : [];
  const tipLeft = hover !== null ? (sx(hover) / W) * 100 : 0;
  return (
    <figure>
      <div className="mb-3 flex flex-wrap gap-5 text-sm text-ink-soft">
        {series.map((s) => (
          <span key={s.name} className="inline-flex items-center gap-2">
            <i className="inline-block h-0.5 w-5" style={{ background: s.dash ? "none" : s.color, borderTop: s.dash ? `2px dashed ${s.color}` : undefined }} />
            {s.name}
          </span>
        ))}
      </div>
      <div className="relative rounded-xl border border-line bg-white px-2 pt-3">
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full touch-pan-y" role="img" aria-label={caption} onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
          <defs>
            <linearGradient id="pc-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={main?.color} stopOpacity={0.22} />
              <stop offset="1" stopColor={main?.color} stopOpacity={0} />
            </linearGradient>
          </defs>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={L} x2={W - R} y1={sy(t)} y2={sy(t)} stroke="#e7e8ee" strokeWidth={1} />
              <text x={L - 10} y={sy(t) + 4} textAnchor="end" fontSize="13" fill="#4a5578">{k(t)}</text>
            </g>
          ))}
          {xt.map((y) => (
            <text key={y} x={sx(y)} y={H - 10} textAnchor="middle" fontSize="13" fill="#4a5578">{y === x1 && lastLabel ? lastLabel : y}</text>
          ))}
          {main && <path d={area} fill="url(#pc-fill)" />}
          {series.map((s) => (
            <path key={s.name} d={path(s.points)} fill="none" stroke={s.color} strokeWidth={s.dash ? 2 : 3} strokeDasharray={s.dash ? "6 5" : undefined} strokeLinejoin="round" strokeLinecap="round" />
          ))}
          {main && (() => { const p = main.points[main.points.length - 1]; return <circle cx={sx(p[0])} cy={sy(p[1])} r={5} fill={main.color} stroke="#fff" strokeWidth={2} />; })()}
          {hover !== null && <line x1={sx(hover)} x2={sx(hover)} y1={T} y2={H - B} stroke="#94a3b8" strokeWidth={1} />}
          {hv.map(({ s, p }) => <circle key={s.name} cx={sx(p![0])} cy={sy(p![1])} r={5} fill={s.color} stroke="#fff" strokeWidth={2} />)}
          <rect x={L} y={T} width={W - L - R} height={H - T - B} fill="transparent" />
        </svg>
        {hover !== null && hv.length > 0 && (
          <div
            className="pointer-events-none absolute top-3 z-10 whitespace-nowrap rounded-lg border border-line bg-white px-3 py-2 text-sm shadow-lg"
            style={{ left: `${tipLeft}%`, transform: `translateX(${tipLeft > 70 ? "-105%" : "5%"})` }}
          >
            <strong className="text-ink">{hover === x1 && lastLabel ? lastLabel : hover}</strong>
            {hv.map(({ s, p }) => (
              <div key={s.name} className="flex items-center gap-1.5 text-ink-soft">
                <i className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                {s.name}: <b className="text-ink">{full(p![1])}</b>
              </div>
            ))}
          </div>
        )}
      </div>
      <figcaption className="mt-2 text-xs text-ink-soft/80">{caption}</figcaption>
    </figure>
  );
}
