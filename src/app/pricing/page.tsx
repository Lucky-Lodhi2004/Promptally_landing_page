import type { Metadata } from "next";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FAQS, SITE, jsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description: `Transparent pricing for ${SITE.name}. Browse 35,000+ free AI prompts and agent skills, or upgrade to Promptally Pro at $${SITE.proPriceUsd}/month.`,
  alternates: { canonical: "/pricing/" },
};

export default function PricingPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div className="bg-[#f7f7f8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqLd) }}
      />
      <PricingSection standalone />
      <FaqAccordion />
    </div>
  );
}

