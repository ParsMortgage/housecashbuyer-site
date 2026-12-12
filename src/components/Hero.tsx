import { SellerForm } from "@/components/Forms";
import { Check } from "@/components/Sections";
import { site } from "@/lib/site";

const points = ["Any condition, no repairs", "No commissions or fees", "No showings or open houses", "Close in as little as 14 days"];

export function SellerHero({ title, intro, city, source }: { title: string; intro: string; city?: string; source?: string }) {
  return (
    <section id="offer" className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-slate-900">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr]">
        <div className="text-white">
          <p className="inline-block rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-emerald-100">
            Local cash home buyers · {city ?? "GTA & Southern Ontario"}
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-xl text-lg text-emerald-50/90">{intro}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-2 text-emerald-50">
                <span className="text-amber-400"><Check /></span>
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-emerald-100">
            Prefer to talk? Call <a href={site.phoneHref} className="font-semibold text-white underline decoration-amber-400 underline-offset-4">{site.phone}</a>
          </p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">Get your free cash offer</h2>
          <p className="mb-5 mt-1 text-sm text-slate-500">We respond within 24 hours.</p>
          <SellerForm defaultCity={city} source={source} />
        </div>
      </div>
    </section>
  );
}
