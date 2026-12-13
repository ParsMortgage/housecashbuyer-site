import Link from "next/link";
import { nav, site } from "@/lib/site";
import { cities } from "@/lib/cities";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="House Cash Buyer home">
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff5a1f" /><stop offset="1" stopColor="#e0287d" /></linearGradient></defs>
        <rect width="32" height="32" rx="9" fill="url(#lg)" />
        <path d="M8 15.5 16 9l8 6.5V24H8z" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M13.5 24v-5h5v5" fill="none" stroke="#ffc531" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
      <span className={`font-display font-extrabold text-[1.3rem] leading-none tracking-tight ${light ? "text-white" : "text-ink"}`}>
        House Cash Buyer
      </span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-8 text-[0.95rem] font-semibold text-ink-soft lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="transition hover:text-brass-dark">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a href={site.phoneHref} className="hidden items-center gap-2 rounded-full bg-mint/10 px-4 py-2 text-[0.95rem] font-bold text-mint md:flex">
            <PhoneIcon />
            {site.phone}
          </a>
          <Link
            href="/#offer"
            className="btn-primary whitespace-nowrap !px-5 !py-2.5 text-sm"
          >
            Get my offer
          </Link>
        </div>
      </div>
      <details className="border-t border-line/70 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-3 text-sm font-medium text-ink-soft">
          Menu <span aria-hidden="true">＋</span>
        </summary>
        <nav className="grid gap-1 px-5 pb-4 text-[0.95rem]">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-lg px-2 py-2.5 hover:bg-sand">
              {n.label}
            </Link>
          ))}
          <a href={site.phoneHref} className="rounded-lg px-2 py-2.5 font-medium">
            Call {site.phone}
          </a>
        </nav>
      </details>
    </header>
  );
}

export function PhoneIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" strokeLinejoin="round" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto bg-ink text-white/70">
      <div className="h-1.5 bg-gradient-to-r from-sun via-brass to-berry" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-4">
          <Logo light />
          <p className="mt-5 max-w-sm leading-relaxed">
            A local, direct home buyer serving the Greater Toronto Area and Southern Ontario. Any condition, any situation.
          </p>
          <p className="mt-6 space-y-1">
            <a href={site.phoneHref} className="block font-display font-extrabold text-2xl text-cream">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="block hover:text-cream">{site.email}</a>
          </p>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow !bg-transparent !px-0 !text-sun">Sellers</p>
          <ul className="mt-4 space-y-2.5">
            <li><Link href="/#offer" className="hover:text-cream">Get a cash offer</Link></li>
            <li><Link href="/how-it-works" className="hover:text-cream">How it works</Link></li>
            <li><Link href="/faq" className="hover:text-cream">FAQ</Link></li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow !bg-transparent !px-0 !text-sun">Company</p>
          <ul className="mt-4 space-y-2.5">
            <li><Link href="/about" className="hover:text-cream">About us</Link></li>
            <li><Link href="/contact" className="hover:text-cream">Contact</Link></li>
            <li><Link href="/privacy" className="hover:text-cream">Privacy policy</Link></li>
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="eyebrow !bg-transparent !px-0 !text-sun">Areas we buy</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
            {cities.slice(0, 12).map((c) => (
              <li key={c.slug}><Link href={`/areas/${c.slug}`} className="hover:text-cream">{c.name}</Link></li>
            ))}
          </ul>
          <Link href="/areas" className="mt-4 inline-block text-brass hover:text-cream">All areas →</Link>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto max-w-7xl space-y-2 px-5 py-7 text-xs leading-relaxed text-cream/45 lg:px-8">
          <p>
            House Cash Buyer purchases properties directly as a principal buyer and is not a real estate brokerage. We
            encourage every seller to get independent legal advice before signing any agreement.
          </p>
          <p>© <Year /> House Cash Buyer · <Link href="/privacy" className="hover:text-cream">Privacy Policy</Link></p>
        </div>
      </div>
    </footer>
  );
}

async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
