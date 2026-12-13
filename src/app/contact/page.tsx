import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/Sections";
import { ContactForm } from "@/components/Forms";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact House Cash Buyer about selling your house for cash in the GTA and Southern Ontario.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to us" intro="Questions about selling your house? Send us a message or give us a call." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-6">
            <div>
              <h2 className="font-display font-extrabold text-xl text-ink">Phone</h2>
              <a href={site.phoneHref} className="text-lg text-brass-dark">{site.phone}</a>
            </div>
            <div>
              <h2 className="font-display font-extrabold text-xl text-ink">Email</h2>
              <a href={`mailto:${site.email}`} className="text-lg text-brass-dark">{site.email}</a>
            </div>
            <div>
              <h2 className="font-display font-extrabold text-xl text-ink">Service area</h2>
              <p className="text-ink-soft/80">Greater Toronto Area and Southern Ontario. <Link href="/areas" className="text-brass-dark">See all areas</Link>.</p>
            </div>
            <div className="rounded-2xl bg-sand p-6">
              <p className="font-display font-extrabold text-xl text-ink">Want a cash offer?</p>
              <p className="mt-1 text-ink-soft/80">The fastest way is our short property form.</p>
              <Link href="/#offer" className="btn-primary mt-5">Get My Cash Offer</Link>
            </div>
          </div>
          <div className="rounded-2xl p-6 border border-line sm:p-8">
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
