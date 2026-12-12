import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/Sections";
import { ContactForm } from "@/components/Forms";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact House Cash Buyer about selling your house for cash or investing with us in the GTA and Southern Ontario.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to us" intro="Questions about selling or investing? Send us a message or give us a call." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-6">
            <div>
              <h2 className="font-semibold text-slate-900">Phone</h2>
              <a href={site.phoneHref} className="text-lg text-emerald-700">{site.phone}</a>
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">Email</h2>
              <a href={`mailto:${site.email}`} className="text-lg text-emerald-700">{site.email}</a>
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">Service area</h2>
              <p className="text-slate-600">Greater Toronto Area and Southern Ontario. <Link href="/areas" className="text-emerald-700">See all areas</Link>.</p>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-6">
              <p className="font-semibold text-slate-900">Want a cash offer?</p>
              <p className="mt-1 text-slate-600">The fastest way is our short property form.</p>
              <Link href="/#offer" className="mt-4 inline-block rounded-lg bg-amber-500 px-5 py-2.5 font-semibold text-slate-900">Get My Cash Offer</Link>
            </div>
          </div>
          <div className="rounded-2xl p-6 ring-1 ring-slate-200 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
