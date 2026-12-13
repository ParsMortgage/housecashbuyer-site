import { SellerForm } from "@/components/Forms";
import { Photo } from "@/components/Photo";
import { PhoneIcon } from "@/components/Layout";
import { site } from "@/lib/site";
import type { PhotoKey } from "@/lib/photos";
import type { ReactNode } from "react";

export const promises = [
  { k: "24 hrs", v: "to a written cash offer", tone: "from-brass to-berry", icon: "clock" },
  { k: "14 days", v: "fastest closing date", tone: "from-royal to-[#4f7cff]", icon: "calendar" },
  { k: "$0", v: "commissions or fees", tone: "from-mint to-[#34d399]", icon: "dollar" },
  { k: "As-is", v: "no repairs or showings", tone: "from-sun to-brass", icon: "tools" },
] as const;

type IconName = (typeof promises)[number]["icon"];

export function PromiseIcon({ name, className = "h-6 w-6" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    calendar: (
      <>
        <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
        <path d="M3.5 10h17M8 3v4M16 3v4" />
      </>
    ),
    dollar: <path d="M12 3v18M16.5 7.5c-.8-1.3-2.5-2-4.5-2-2.5 0-4.5 1.2-4.5 3.2 0 4.6 9.5 2.4 9.5 7 0 2-2 3.3-5 3.3-2.2 0-4-.8-5-2.3" />,
    tools: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a1.8 1.8 0 0 0 2.6 2.6l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.4-.6-.6-2.4z" />,
  };
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export function SellerHero({
  title,
  highlight,
  intro,
  city,
  source,
  photo = "hero",
}: {
  title: string;
  highlight?: string;
  intro: string;
  city?: string;
  source?: string;
  photo?: PhotoKey;
}) {
  return (
    <>
      <section id="offer" className="relative isolate overflow-hidden bg-ink">
        <Photo name={photo} priority className="absolute inset-0 -z-10 h-full w-full" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-ink via-royal/85 to-ink/40" />
        <div className="absolute -left-40 -top-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-brass/30 blur-3xl" />
        <div className="absolute -bottom-48 right-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-berry/25 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-28 pt-14 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:px-8">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-mint" />
              {city ? `Buying homes in ${city} now` : "Buying homes across the GTA now"}
            </p>
            <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
              {title} {highlight && <span className="text-gradient">{highlight}</span>}
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/85">{intro}</p>
            <ul className="mt-8 flex flex-wrap gap-2.5 text-sm font-semibold text-white">
              {["Any condition", "No agents", "Cash in hand", "You pick the date"].map((t) => (
                <li key={t} className="rounded-full bg-white/10 px-4 py-2 ring-1 ring-white/20">✓ {t}</li>
              ))}
            </ul>
            <a href={site.phoneHref} className="mt-9 inline-flex items-center gap-3 text-white/90 transition hover:text-white">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-mint text-white shadow-lg shadow-mint/40">
                <PhoneIcon className="h-5 w-5" />
              </span>
              <span>
                Prefer to talk? <span className="block text-lg font-bold text-white">{site.phone}</span>
              </span>
            </a>
          </div>
          <div className="relative">
            <div className="absolute -inset-1.5 -z-10 rounded-[2rem] bg-gradient-to-br from-sun via-brass to-berry opacity-90 blur-sm" />
            <div className="rounded-[1.75rem] bg-white p-7 shadow-2xl shadow-black/40 sm:p-9">
              <p className="inline-flex rounded-full bg-mint/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-mint">Free · No obligation</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink">Get your cash offer</h2>
              <p className="mb-6 mt-2 text-sm text-ink-soft">Takes 2 minutes. We reply within 24 hours.</p>
              <SellerForm defaultCity={city} source={source} />
            </div>
          </div>
        </div>
      </section>
      <section className="relative z-10 -mt-16 px-5 lg:px-8">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-4 lg:grid-cols-4">
          {promises.map((p) => (
            <div key={p.k} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-xl shadow-ink/10 ring-1 ring-line">
              <span className={`grid h-14 w-14 flex-none place-items-center rounded-2xl bg-gradient-to-br ${p.tone} text-white shadow-md`}>
                <PromiseIcon name={p.icon} />
              </span>
              <div>
                <dt className="font-display text-2xl font-extrabold text-ink sm:text-3xl">{p.k}</dt>
                <dd className="text-sm text-ink-soft">{p.v}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
