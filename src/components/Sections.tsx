import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { Photo } from "@/components/Photo";
import { PhoneIcon } from "@/components/Layout";
import type { PhotoKey } from "@/lib/photos";

export function Section({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">{children}</div>
    </section>
  );
}

export function Heading({ eyebrow, title, intro, center, light }: { eyebrow?: string; title: string; intro?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`mb-14 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={`eyebrow ${light ? "!bg-white/10 !text-sun" : ""}`}>{eyebrow}</p>}
      <h2 className={`mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      {intro && <p className={`mt-5 text-lg leading-relaxed ${light ? "text-white/80" : "text-ink-soft"}`}>{intro}</p>}
    </div>
  );
}

export const steps = [
  { title: "Tell us about your home", body: "Share the address and a few details by form or phone. It takes about two minutes, with no obligation." },
  { title: "Receive a fair cash offer", body: "We study comparable sales and repair costs, then send a clear written offer, usually within 24 hours." },
  { title: "Close on your timeline", body: "Choose your date, as soon as 14 days or months away. Your lawyer handles closing and you are paid in full." },
];

const stepTones = [
  { badge: "from-brass to-berry", card: "bg-sand", bar: "bg-brass" },
  { badge: "from-royal to-[#4f7cff]", card: "bg-sky", bar: "bg-royal" },
  { badge: "from-mint to-[#34d399]", card: "bg-[#e7f8f1]", bar: "bg-mint" },
];

export function Steps() {
  return (
    <ol className="grid gap-6 md:grid-cols-3">
      {steps.map((s, i) => (
        <li key={s.title} className={`relative overflow-hidden rounded-3xl p-8 transition hover:-translate-y-1 sm:p-10 ${stepTones[i].card}`}>
          <span className={`grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br font-display text-3xl font-extrabold text-white shadow-lg ${stepTones[i].badge}`}>
            {i + 1}
          </span>
          <h3 className="mt-7 font-display text-2xl font-extrabold text-ink">{s.title}</h3>
          <p className="mt-3 leading-relaxed text-ink-soft">{s.body}</p>
          <span className={`absolute inset-x-0 bottom-0 h-1.5 ${stepTones[i].bar}`} />
        </li>
      ))}
    </ol>
  );
}

export const situations = [
  { t: "Inherited or estate property", e: "🏡" },
  { t: "Home needs major repairs", e: "🔨" },
  { t: "Behind on mortgage payments", e: "💳" },
  { t: "Divorce or separation", e: "🤝" },
  { t: "Relocating for work", e: "📦" },
  { t: "Tired landlord or difficult tenants", e: "🔑" },
  { t: "Downsizing or moving to care", e: "🌿" },
  { t: "Fire, water or mould damage", e: "💧" },
  { t: "Vacant or hard-to-sell property", e: "📍" },
];

const chipTones = ["bg-brass/10", "bg-royal/10", "bg-mint/10", "bg-sun/20", "bg-berry/10"];

export function Situations() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {situations.map((s, i) => (
        <li key={s.t} className="flex items-center gap-3 rounded-2xl bg-white p-3 pr-4 font-semibold text-ink shadow-sm ring-1 ring-line">
          <span className={`grid h-11 w-11 flex-none place-items-center rounded-xl text-xl ${chipTones[i % chipTones.length]}`} aria-hidden="true">
            {s.e}
          </span>
          {s.t}
        </li>
      ))}
    </ul>
  );
}

export function Check({ className = "h-5 w-5 flex-none text-mint" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
      <path d="m4.5 10.5 3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Cross() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 flex-none text-berry/70" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
      <path d="m6 6 8 8M14 6l-8 8" strokeLinecap="round" />
    </svg>
  );
}

const compareRows: [string, string, string][] = [
  ["Commissions", "None", "Typically 3% to 5% plus HST"],
  ["Repairs and staging", "None, we buy as-is", "Often expected before listing"],
  ["Showings", "None", "Weeks of open houses"],
  ["Closing date", "You choose, from 14 days", "Usually 60 to 90 days"],
  ["Financing risk", "None, we pay cash", "Buyer financing can fall through"],
];

export function Comparison() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div className="relative rounded-3xl bg-gradient-to-br from-royal to-ink p-7 text-white shadow-2xl shadow-royal/30">
        <span className="absolute -top-3 right-6 rounded-full bg-sun px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-ink">Best for most</span>
        <p className="font-display text-2xl font-extrabold">House Cash Buyer</p>
        <ul className="mt-6 space-y-5">
          {compareRows.map(([k, a]) => (
            <li key={k}>
              <p className="text-xs font-bold uppercase tracking-wider text-white/60">{k}</p>
              <p className="mt-1 flex items-center gap-2.5 font-semibold"><Check className="h-5 w-5 flex-none text-[#5eead4]" />{a}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-3xl bg-white p-7 ring-1 ring-line">
        <p className="font-display text-2xl font-extrabold text-ink-soft">Traditional listing</p>
        <ul className="mt-6 space-y-5">
          {compareRows.map(([k, , b]) => (
            <li key={k}>
              <p className="text-xs font-bold uppercase tracking-wider text-ink-soft/60">{k}</p>
              <p className="mt-1 flex items-center gap-2.5 text-ink-soft"><Cross />{b}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="space-y-3">
      {items.map((f) => (
        <details key={f.q} className="group rounded-2xl bg-white p-6 ring-1 ring-line transition open:shadow-lg open:shadow-ink/5 open:ring-brass/40">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-lg font-bold text-ink">
            {f.q}
            <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-brass/10 text-lg font-bold text-brass-dark transition group-open:rotate-45 group-open:bg-brass group-open:text-white">
              +
            </span>
          </summary>
          <p className="mt-4 max-w-3xl leading-relaxed text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({
  title = "Find out what your home is worth to us.",
  body = "A fair, no-obligation cash offer within 24 hours. No repairs, no showings, no commissions.",
  photo = "doors",
}: {
  title?: string;
  body?: string;
  photo?: PhotoKey;
}) {
  return (
    <section className="px-5 py-16 lg:px-8">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-brass via-berry to-royal px-8 py-16 sm:px-14 sm:py-20">
        <Photo name={photo} className="absolute inset-0 -z-10 h-full w-full opacity-15 mix-blend-overlay" />
        <div className="absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-sun/40 blur-3xl" />
        <h2 className="max-w-2xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">{title}</h2>
        <p className="mt-5 max-w-xl text-lg text-white/90">{body}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/#offer" className="rounded-full bg-white px-7 py-3.5 font-bold text-ink shadow-xl transition hover:-translate-y-0.5">
            Get my cash offer →
          </Link>
          <a href={site.phoneHref} className="flex items-center gap-2 rounded-full bg-white/15 px-7 py-3.5 font-bold text-white ring-1 ring-white/40 backdrop-blur transition hover:bg-white/25">
            <PhoneIcon /> {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, title, intro, photo }: { eyebrow?: string; title: string; intro?: string; photo?: PhotoKey }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      {photo && <Photo name={photo} priority className="absolute inset-0 -z-10 h-full w-full" />}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-ink via-royal/85 to-ink/40" />
      <div className="absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-brass/30 blur-3xl" />
      <div className="mx-auto max-w-7xl px-5 py-20 sm:py-28 lg:px-8">
        {eyebrow && <p className="eyebrow !bg-white/10 !text-sun">{eyebrow}</p>}
        <h1 className="mt-5 max-w-3xl font-display text-5xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{intro}</p>}
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
