import type { Metadata } from "next";
import { PageHero, Section, Faq, CtaBand, JsonLd } from "@/components/Sections";
import { sellerFaq } from "@/lib/faq";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers to common questions about selling your house for cash in Ontario.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently asked questions" />
      <Section>
        <div className="mx-auto max-w-3xl">
          <Faq items={sellerFaq} />
        </div>
      </Section>
      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: sellerFaq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}
