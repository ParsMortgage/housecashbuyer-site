import Link from "next/link";
import { nav, site } from "@/lib/site";
import { cities } from "@/lib/cities";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-700 text-white">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
          <path d="M3 11.5 12 4l9 7.5M5.5 9.5V20h13V9.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 11v6m-2-4.5c0-.8.9-1.5 2-1.5s2 .6 2 1.4c0 1.9-4 1-4 2.8 0 .8.9 1.3 2 1.3s2-.6 2-1.5" strokeLinecap="round" />
        </svg>
      </span>
      <span className="text-lg leading-none">
        House<span className="text-emerald-700">Cash</span>Buyer<span className="text-slate-400">.ca</span>
      </span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-emerald-700">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={site.phoneHref} className="hidden text-sm font-semibold text-slate-900 sm:block">
            {site.phone}
          </a>
          <Link href="/#offer" className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-400">
            Get Cash Offer
          </Link>
        </div>
      </div>
      <details className="border-t border-slate-100 lg:hidden">
        <summary className="cursor-pointer list-none px-4 py-2 text-sm font-medium text-slate-700">Menu ▾</summary>
        <nav className="grid gap-1 px-4 pb-3 text-sm">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="rounded px-2 py-2 hover:bg-slate-50">
              {n.label}
            </Link>
          ))}
          <a href={site.phoneHref} className="rounded px-2 py-2 font-semibold">Call {site.phone}</a>
        </nav>
      </details>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="text-lg font-bold text-white">House Cash Buyer</p>
          <p className="mt-3 text-sm leading-relaxed">
            We buy houses for cash across the Greater Toronto Area and Southern Ontario. Any condition, any situation.
          </p>
          <p className="mt-4 text-sm">
            <a href={site.phoneHref} className="font-semibold text-white">{site.phone}</a>
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
        <div>
          <p className="font-semibold text-white">Sellers</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/#offer">Get a cash offer</Link></li>
            <li><Link href="/how-it-works">How it works</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
            <li><Link href="/contact">Contact us</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Investors</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/investors">Partner with us</Link></li>
            <li><Link href="/investors#model">Our model</Link></li>
            <li><Link href="/investors#inquire">Investor inquiry</Link></li>
            <li><Link href="/about">About us</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Areas we buy</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
            {cities.slice(0, 12).map((c) => (
              <li key={c.slug}><Link href={`/areas/${c.slug}`}>{c.name}</Link></li>
            ))}
          </ul>
          <Link href="/areas" className="mt-3 inline-block text-sm text-amber-400">All areas →</Link>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="mx-auto max-w-6xl space-y-2 px-4 py-6 text-xs text-slate-400">
          <p>
            House Cash Buyer purchases properties directly as a principal buyer and is not a real estate brokerage.
            We encourage every seller to get independent legal advice before signing any agreement.
          </p>
          <p>
            Information on this site about investing is general in nature and is not an offer to sell, or a
            solicitation of an offer to buy, any security. Any investment opportunity is made only through proper
            documentation and in compliance with applicable Ontario securities laws.
          </p>
          <p>
            © <Year /> House Cash Buyer · <Link href="/privacy">Privacy Policy</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
