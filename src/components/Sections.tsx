import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { Photo } from "@/components/Photo";
import { PhoneIcon } from "@/components/Layout";
import type { PhotoKey } from "@/lib/photos";

export function Section({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 lg:px-8">{children}</div>
    </section>
  );
}

export function Heading({ eyebrow, title, intro, center, light }: { eyebrow?: string; title: string; intro?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={`eyebrow ${light ? "!text-sun" : ""}`}>{eyebrow}</p>}
      <h2 className={`mt-3 font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-[2.9rem] ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      {intro && <p className={`mt-5 text-lg leading-relaxed ${light ? "text-white/80" : "text-ink-soft"}`}>{intro}</p>}
    </div>
  );
}

type IconName = "form" | "offer" | "calendar" | "home" | "tools" | "card" | "people" | "truck" | "key" | "heart" | "drop" | "pin" | "dollar" | "shield";

export function Icon({ name, className = "h-6 w-6" }: { name: IconName; className?: string }) {
  const d: Record<IconName, ReactNode> = {
    form: <path d="M8 4h8l3 3v13H5V4h3zM9 11h6M9 15h6M9 7h3" />,
    offer: <path d="M4 7h16v10H4zM12 9.5v5M14 10.2c-.4-.5-1.1-.7-2-.7-1.1 0-2 .5-2 1.3 0 1.8 4 1 4 2.8 0 .8-.9 1.4-2 1.4-.9 0-1.7-.3-2.1-.9" />,
    calendar: <path d="M5 6h14v14H5zM5 10h14M9 3.5v4M15 3.5v4" />,
    home: <path d="M4 11 12 4l8 7M6.5 9.5V20h11V9.5M10 20v-5h4v5" />,
    tools: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a1.8 1.8 0 0 0 2.6 2.6l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.4-.6-.6-2.4z" />,
    card: <path d="M3.5 6.5h17v11h-17zM3.5 10h17M7 14.5h4" />,
    people: <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.5 19.5c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5M16 5.3a3 3 0 0 1 0 5.4M17.5 15.2c1.6.6 2.7 2 3 4.3" />,
    truck: <path d="M3 6.5h11v10H3zM14 10h4l3 3v3.5h-7M7 19a1.8 1.8 0 1 0 0-.1M17 19a1.8 1.8 0 1 0 0-.1" />,
    key: <path d="M14.5 9.5a4 4 0 1 0-3.2 3.9L13 15h2v2h2v2h3v-3l-5.8-5.8c.2-.5.3-1.1.3-1.7zM8.5 8.5h.01" />,
    heart: <path d="M12 19.5s-7.5-4.4-7.5-10A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7.5 2.5c0 5.6-7.5 10-7.5 10z" />,
    drop: <path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z" />,
    pin: <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />,
    dollar: <path d="M12 3v18M16.5 7.5c-.8-1.3-2.5-2-4.5-2-2.5 0-4.5 1.2-4.5 3.2 0 4.6 9.5 2.4 9.5 7 0 2-2 3.3-5 3.3-2.2 0-4-.8-5-2.3" />,
    shield: <path d="M12 3.5 5 6v6c0 4.4 3 7.4 7 8.5 4-1.1 7-4.1 7-8.5V6zM9 12l2.2 2.2L15.5 10" />,
  };
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {d[name]}
    </svg>
  );
}

export const steps = [
  { title: "Tell us about your home", body: "Share the address and a few details by form or phone. It takes about two minutes, with no obligation.", icon: "form" as const },
  { title: "Get a fair cash offer", body: "We study comparable sales and repair costs, then send a clear written offer, usually within 24 hours.", icon: "offer" as const },
  { title: "Close on your timeline", body: "Pick your date, as soon as 14 days or months away. Your lawyer handles closing and you are paid in full.", icon: "calendar" as const },
];

export function Steps() {
  return (
    <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
      <div className="absolute left-[16%] right-[16%] top-8 hidden border-t-2 border-dashed border-brass/30 md:block" aria-hidden="true" />
      {steps.map((s, i) => (
        <li key={s.title} className="relative text-center">
          <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-brass text-white shadow-lg shadow-brass/30 ring-8 ring-white">
            <Icon name={s.icon} className="h-7 w-7" />
            <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-ink text-xs font-bold text-white">{i + 1}</span>
          </span>
          <h3 className="mt-6 font-display text-xl font-extrabold text-ink">{s.title}</h3>
          <p className="mx-auto mt-3 max-w-xs leading-relaxed text-ink-soft">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

export const situations: { t: string; i: IconName }[] = [
  { t: "Inherited or estate property", i: "home" },
  { t: "Home needs major repairs", i: "tools" },
  { t: "Behind on mortgage payments", i: "card" },
  { t: "Divorce or separation", i: "people" },
  { t: "Relocating for work", i: "truck" },
  { t: "Tired landlord or difficult tenants", i: "key" },
  { t: "Downsizing or moving to care", i: "heart" },
  { t: "Fire, water or mould damage", i: "drop" },
  { t: "Vacant or hard-to-sell property", i: "pin" },
];

export function Situations({ cols = 3 }: { cols?: 2 | 3 }) {
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : ""}`}>
      {situations.map((s) => (
        <li key={s.t} className="flex items-center gap-4 rounded-xl border border-line bg-white p-4 transition hover:border-brass/40 hover:shadow-lg hover:shadow-ink/5">
          <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-brass/10 text-brass">
            <Icon name={s.i} />
          </span>
          <span className="font-semibold text-ink">{s.t}</span>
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

const compareRows: [string, string, string][] = [
  ["Commissions", "None", "Typically 3% to 5% plus HST"],
  ["Repairs and staging", "None, we buy as-is", "Often expected before listing"],
  ["Showings", "None", "Weeks of open houses"],
  ["Closing date", "You choose, from 14 days", "Usually 60 to 90 days"],
  ["Financing risk", "None, we pay cash", "Buyer financing can fall through"],
];

export function Comparison() {
  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow-xl shadow-ink/5 ring-1 ring-line">
      <table className="w-full min-w-[620px] text-left">
        <thead>
          <tr>
            <th className="p-5 sm:p-6"></th>
            <th className="bg-brass p-5 font-display text-lg font-extrabold text-white sm:p-6">House Cash Buyer</th>
            <th className="p-5 font-display text-lg font-bold text-ink-soft sm:p-6">Listing with an agent</th>
          </tr>
        </thead>
        <tbody>
          {compareRows.map(([k, a, b], i) => (
            <tr key={k} className="border-t border-line">
              <td className="p-5 font-semibold text-ink sm:px-6">{k}</td>
              <td className={`bg-brass/5 p-5 font-semibold text-ink sm:px-6 ${i === compareRows.length - 1 ? "rounded-b-none" : ""}`}>
                <span className="flex items-center gap-2.5"><Check />{a}</span>
              </td>
              <td className="p-5 text-ink-soft sm:px-6">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-xl border border-line bg-white px-6 sm:px-8">
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-bold text-ink">
            {f.q}
            <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-sand text-lg text-ink transition group-open:rotate-45 group-open:bg-brass group-open:text-white">
              +
            </span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({
  title = "Ready to see your cash offer?",
  body = "It's free, it takes two minutes, and there's no obligation. Most sellers hear back the same day.",
  photo = "welcome",
}: {
  title?: string;
  body?: string;
  photo?: PhotoKey;
}) {
  return (
    <section className="px-3 py-16 sm:px-4">
      <div className="relative isolate mx-auto grid max-w-6xl overflow-hidden rounded-xl bg-ink lg:grid-cols-2">
        <div className="px-8 py-14 sm:px-14 sm:py-16">
          <h2 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">{title}</h2>
          <p className="mt-5 max-w-md text-lg text-white/80">{body}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/#offer" className="btn-primary">Get my cash offer →</Link>
            <a href={site.phoneHref} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-7 py-3.5 font-bold text-white ring-1 ring-white/25 transition hover:bg-white/20">
              <PhoneIcon /> {site.phone}
            </a>
          </div>
        </div>
        <div className="relative min-h-[260px]">
          <Photo name={photo} sizes="(min-width: 1024px) 50vw, 100vw" className="absolute inset-0 h-full w-full" />
        </div>
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, title, intro, photo = "hero" }: { eyebrow?: string; title: string; intro?: string; photo?: PhotoKey }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <Photo name={photo} priority className="absolute inset-0 -z-10 h-full w-full" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/65 to-ink/20" />
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
        {eyebrow && <p className="inline-flex rounded-md bg-brass px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white">{eyebrow}</p>}
        <h1 className="mt-5 max-w-3xl font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{intro}</p>}
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
