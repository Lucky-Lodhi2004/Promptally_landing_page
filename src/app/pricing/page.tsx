import type { Metadata } from "next";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description: `Transparent pricing for ${SITE.name}. Browse 35,000+ free AI prompts and agent skills, or upgrade to Promptally Pro at $${SITE.proPriceUsd}/month.`,
};

export default function PricingPage() {
  return (
    <div className="bg-[#f7f7f8]">
      <PricingSection standalone />
      <FaqAccordion />
    </div>
  );
}

