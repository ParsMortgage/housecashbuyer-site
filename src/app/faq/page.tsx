import type { Metadata } from "next";
import { PageHero, Section, Heading, Faq, CtaBand, JsonLd } from "@/components/Sections";
import { sellerFaq, investorFaq } from "@/lib/faq";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers to common questions about selling your house for cash in Ontario and investing with House Cash Buyer.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently asked questions" />
      <Section>
        <div className="mx-auto max-w-3xl space-y-14">
          <div><Heading title="Selling your house" /><Faq items={sellerFaq} /></div>
          <div><Heading title="Investing with us" /><Faq items={investorFaq} /></div>
        </div>
      </Section>
      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [...sellerFaq, ...investorFaq].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}
