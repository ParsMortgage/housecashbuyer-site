import { SellerForm } from "@/components/Forms";
import { Photo } from "@/components/Photo";
import { PhoneIcon } from "@/components/Layout";
import { site } from "@/lib/site";
import type { PhotoKey } from "@/lib/photos";

export const promises = [
  { k: "24 hours", v: "to a written cash offer" },
  { k: "14 days", v: "fastest closing date" },
  { k: "$0", v: "commissions or fees" },
  { k: "As-is", v: "no repairs or showings" },
];

export function SellerHero({
  title,
  intro,
  city,
  source,
  photo = "hero",
}: {
  title: string;
  intro: string;
  city?: string;
  source?: string;
  photo?: PhotoKey;
}) {
  return (
    <>
      <section id="offer" className="relative isolate overflow-hidden bg-ink">
        <Photo name={photo} priority className="absolute inset-0 -z-10 h-full w-full" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/80 to-ink/30" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[1.15fr_1fr] lg:px-8">
          <div>
            <p className="eyebrow !text-brass">{city ? `Cash home buyers in ${city}` : "Cash home buyers · GTA & Southern Ontario"}</p>
            <h1 className="mt-5 font-serif text-5xl leading-[1.04] tracking-tight text-cream sm:text-6xl lg:text-7xl">{title}</h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-cream/75">{intro}</p>
            <a href={site.phoneHref} className="mt-9 inline-flex items-center gap-3 text-cream/80 transition hover:text-cream">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-cream/25">
                <PhoneIcon />
              </span>
              <span>
                Prefer to talk? <span className="font-medium text-cream">{site.phone}</span>
              </span>
            </a>
          </div>
          <div className="rounded-3xl bg-cream p-7 shadow-2xl shadow-black/30 sm:p-9">
            <h2 className="font-serif text-3xl text-ink">Get your cash offer</h2>
            <p className="mb-6 mt-2 text-sm text-ink-soft/70">Free, private and no obligation. We reply within 24 hours.</p>
            <SellerForm defaultCity={city} source={source} />
          </div>
        </div>
      </section>
      <section className="border-b border-line bg-cream">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 lg:grid-cols-4 lg:px-8">
          {promises.map((p, i) => (
            <div key={p.k} className={`py-8 ${i % 2 ? "pl-6" : "pr-6"} lg:px-8 ${i > 0 ? "lg:border-l lg:border-line" : "lg:pl-0"}`}>
              <dt className="font-serif text-3xl text-ink sm:text-4xl">{p.k}</dt>
              <dd className="mt-1 text-sm text-ink-soft/70">{p.v}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
