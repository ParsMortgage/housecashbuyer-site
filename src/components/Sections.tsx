import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";

export function Section({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`py-16 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-6xl px-4">{children}</div>
    </section>
  );
}

export function Heading({ eyebrow, title, intro, center }: { eyebrow?: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={`mb-10 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">{eyebrow}</p>}
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg text-slate-600">{intro}</p>}
    </div>
  );
}

export const steps = [
  { title: "Tell us about your property", body: "Fill out the short form or call us. It takes about two minutes and there is no obligation." },
  { title: "Get a fair cash offer", body: "We review the property, comparable sales and any repairs needed, then send a written cash offer, usually within 24 hours." },
  { title: "Close on your timeline", body: "Pick your closing date, as soon as 14 days or months from now. Your lawyer handles the paperwork and you get paid on closing." },
];

export function Steps() {
  return (
    <ol className="grid gap-6 md:grid-cols-3">
      {steps.map((s, i) => (
        <li key={s.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-700 font-bold text-white">{i + 1}</span>
          <h3 className="mt-4 text-lg font-semibold text-slate-900">{s.title}</h3>
          <p className="mt-2 text-slate-600">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

export const situations = [
  "Inherited or estate property",
  "House needs major repairs",
  "Behind on mortgage payments",
  "Divorce or separation",
  "Relocating for work",
  "Tired landlord or problem tenants",
  "Downsizing or moving to care",
  "Fire, water or mould damage",
  "Power of sale pressure",
  "Vacant or hard-to-sell property",
];

export function Situations() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {situations.map((s) => (
        <li key={s} className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
          <Check />
          <span className="font-medium text-slate-800">{s}</span>
        </li>
      ))}
    </ul>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 flex-none text-emerald-600" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z" clipRule="evenodd" />
    </svg>
  );
}

const compareRows: [string, string, string][] = [
  ["Commissions", "None", "Typically 3% to 5% plus HST"],
  ["Repairs and staging", "None, we buy as-is", "Often expected before listing"],
  ["Showings and open houses", "None", "Many, for weeks"],
  ["Closing date", "You choose, as soon as 14 days", "Usually 60 to 90 days"],
  ["Financing risk", "None, we pay cash", "Buyer financing can fall through"],
  ["Certainty", "Firm written offer", "Depends on market and buyer"],
];

export function Comparison() {
  return (
    <div className="overflow-x-auto rounded-2xl ring-1 ring-slate-200">
      <table className="w-full min-w-[560px] bg-white text-left text-sm sm:text-base">
        <thead className="bg-slate-50 text-slate-900">
          <tr>
            <th className="px-5 py-4 font-semibold"></th>
            <th className="px-5 py-4 font-semibold text-emerald-700">Selling to House Cash Buyer</th>
            <th className="px-5 py-4 font-semibold">Listing with an agent</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {compareRows.map(([k, a, b]) => (
            <tr key={k}>
              <td className="px-5 py-4 font-medium text-slate-900">{k}</td>
              <td className="px-5 py-4 text-slate-800">{a}</td>
              <td className="px-5 py-4 text-slate-500">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-slate-200 rounded-2xl bg-white ring-1 ring-slate-200">
      {items.map((f) => (
        <details key={f.q} className="group px-6 py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
            {f.q}
            <span className="text-emerald-700 transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 leading-relaxed text-slate-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({ title = "Ready to see what we can offer?", body = "Get a fair, no-obligation cash offer for your house in 24 hours." }: { title?: string; body?: string }) {
  return (
    <section className="bg-emerald-800">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>
          <p className="mt-2 text-emerald-100">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/#offer" className="rounded-lg bg-amber-500 px-6 py-3 font-semibold text-slate-900 hover:bg-amber-400">Get My Cash Offer</Link>
          <a href={site.phoneHref} className="rounded-lg border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10">Call {site.phone}</a>
        </div>
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <section className="bg-gradient-to-b from-emerald-50 to-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        {eyebrow && <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">{eyebrow}</p>}
        <h1 className="mt-2 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg text-slate-600">{intro}</p>}
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
