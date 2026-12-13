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

export function Heading({ eyebrow, title, intro, center }: { eyebrow?: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={`mb-14 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-ink-soft/80">{intro}</p>}
    </div>
  );
}

export const steps = [
  { title: "Tell us about your home", body: "Share the address and a few details by form or phone. It takes about two minutes, with no obligation." },
  { title: "Receive a fair cash offer", body: "We study comparable sales and repair costs, then send a clear written offer, usually within 24 hours." },
  { title: "Close on your timeline", body: "Choose your date, as soon as 14 days or months away. Your lawyer handles closing and you are paid in full." },
];

export function Steps() {
  return (
    <ol className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
      {steps.map((s, i) => (
        <li key={s.title} className="bg-cream p-8 sm:p-10">
          <span className="font-serif text-6xl leading-none text-brass">0{i + 1}</span>
          <h3 className="mt-6 font-serif text-2xl text-ink">{s.title}</h3>
          <p className="mt-3 leading-relaxed text-ink-soft/80">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

export const situations = [
  "Inherited or estate property",
  "Home needs major repairs",
  "Behind on mortgage payments",
  "Divorce or separation",
  "Relocating for work",
  "Tired landlord or difficult tenants",
  "Downsizing or moving to care",
  "Fire, water or mould damage",
  "Vacant or hard-to-sell property",
];

export function Situations() {
  return (
    <ul className="grid gap-x-10 sm:grid-cols-2">
      {situations.map((s) => (
        <li key={s} className="flex items-center gap-4 border-b border-line py-4 text-[1.05rem] text-ink">
          <Check />
          {s}
        </li>
      ))}
    </ul>
  );
}

export function Check({ className = "h-5 w-5 flex-none text-brass" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <path d="m4.5 10.5 3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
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
    <div className="overflow-x-auto">
      <table className="w-full min-w-[620px] text-left">
        <thead>
          <tr className="border-b border-ink/80">
            <th className="py-4 pr-6 text-sm font-medium text-ink-soft/70"></th>
            <th className="py-4 pr-6 font-serif text-xl font-normal text-ink">House Cash Buyer</th>
            <th className="py-4 font-serif text-xl font-normal text-ink-soft/60">Traditional listing</th>
          </tr>
        </thead>
        <tbody>
          {compareRows.map(([k, a, b]) => (
            <tr key={k} className="border-b border-line">
              <td className="py-5 pr-6 text-sm font-medium uppercase tracking-wider text-ink-soft/70">{k}</td>
              <td className="py-5 pr-6 text-ink">
                <span className="flex items-center gap-3"><Check />{a}</span>
              </td>
              <td className="py-5 text-ink-soft/60">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-line py-6">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-serif text-xl text-ink">
            {f.q}
            <span className="mt-1 grid h-7 w-7 flex-none place-items-center rounded-full border border-line text-brass-dark transition group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-4 max-w-3xl leading-relaxed text-ink-soft/80">{f.a}</p>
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
    <section className="relative isolate overflow-hidden bg-ink">
      <Photo name={photo} className="absolute inset-0 -z-10 h-full w-full opacity-30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/40" />
      <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <h2 className="max-w-2xl font-serif text-4xl leading-[1.1] text-cream sm:text-5xl">{title}</h2>
        <p className="mt-5 max-w-xl text-lg text-cream/70">{body}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/#offer" className="rounded-full bg-brass px-7 py-3.5 font-medium text-ink transition hover:bg-cream">
            Get my cash offer
          </Link>
          <a href={site.phoneHref} className="flex items-center gap-2 rounded-full border border-cream/30 px-7 py-3.5 font-medium text-cream transition hover:border-cream">
            <PhoneIcon /> {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, title, intro, photo }: { eyebrow?: string; title: string; intro?: string; photo?: PhotoKey }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      {photo && (
        <>
          <Photo name={photo} priority className="absolute inset-0 -z-10 h-full w-full" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cream via-cream/95 to-cream/40" />
        </>
      )}
      <div className="mx-auto max-w-7xl px-5 py-20 sm:py-28 lg:px-8">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft/80">{intro}</p>}
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
