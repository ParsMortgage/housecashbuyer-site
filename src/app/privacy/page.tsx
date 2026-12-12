import type { Metadata } from "next";
import { PageHero, Section } from "@/components/Sections";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How House Cash Buyer collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy Policy" />
      <Section>
        <div className="max-w-3xl space-y-5 leading-relaxed text-slate-700">
          <p>House Cash Buyer respects your privacy and handles personal information in line with Canada&apos;s Personal Information Protection and Electronic Documents Act (PIPEDA).</p>
          <h2 className="pt-4 text-xl font-semibold text-slate-900">What we collect</h2>
          <p>When you submit a form or contact us, we collect the information you provide, such as your name, phone number, email address, property address and details about your property or investment interests.</p>
          <h2 className="pt-4 text-xl font-semibold text-slate-900">How we use it</h2>
          <p>We use your information only to respond to your inquiry, prepare an offer, discuss investment opportunities you asked about, and keep records required by law. We do not sell your personal information.</p>
          <h2 className="pt-4 text-xl font-semibold text-slate-900">Sharing</h2>
          <p>We may share information with service providers who help us operate (for example, email and hosting providers), and with lawyers and professionals involved in a transaction you take part in.</p>
          <h2 className="pt-4 text-xl font-semibold text-slate-900">Your choices</h2>
          <p>You can ask to see, correct or delete your personal information, or stop receiving messages from us, at any time by emailing <a href={`mailto:${site.email}`} className="text-emerald-700">{site.email}</a>.</p>
          <p className="pt-4 text-sm text-slate-500">Last updated: December 2026</p>
        </div>
      </Section>
    </>
  );
}
