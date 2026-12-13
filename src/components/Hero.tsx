import { AddressOfferForm } from "@/components/Forms";
import { Photo } from "@/components/Photo";
import { site } from "@/lib/site";
import type { PhotoKey } from "@/lib/photos";

export const promises = [
  { k: "24 hours", v: "to your written cash offer" },
  { k: "14 days", v: "fastest possible closing" },
  { k: "$0", v: "commissions, fees or repairs" },
];

function Tick() {
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5 flex-none" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="10" className="fill-mint" />
      <path d="m6 10.3 2.6 2.6L14.2 7.3" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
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
    <section id="offer" className="relative isolate overflow-hidden bg-ink">
      <Photo name={photo} priority className="absolute inset-0 -z-10 h-full w-full" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/65 to-ink/20" />
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-16 sm:pb-20 sm:pt-24 lg:px-8">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-md bg-brass px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
            {city ? `Cash home buyers in ${city}` : "Cash home buyers · Toronto & the GTA"}
          </p>
          <h1 className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">
            {title}
            {highlight && (
              <>
                {" "}
                <span className="text-sun">{highlight}</span>
              </>
            )}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">{intro}</p>
        </div>
        <div className="mt-9 max-w-2xl">
          <AddressOfferForm defaultCity={city} source={source} />
        </div>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-white">
          {["Free and no obligation", "Sell as-is", "You pick the closing date"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <Tick /> {t}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-white/80">
          Rather talk? Call{" "}
          <a href={site.phoneHref} className="font-bold text-white underline decoration-sun decoration-2 underline-offset-4">
            {site.phone}
          </a>
        </p>
      </div>
      <div className="border-t border-white/15 bg-ink/60 backdrop-blur">
        <dl className="mx-auto grid max-w-6xl grid-cols-3 px-2 text-white lg:px-8">
          {promises.map((p, i) => (
            <div key={p.k} className={`px-3 py-5 sm:px-6 sm:py-6 ${i ? "border-l border-white/15" : ""}`}>
              <dt className="font-display text-2xl font-extrabold text-sun sm:text-3xl">{p.k}</dt>
              <dd className="mt-1 text-xs text-white/85 sm:text-sm">{p.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
