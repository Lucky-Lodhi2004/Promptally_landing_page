import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageShell } from "@/components/LegalPageShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${SITE.name}, operated by ${SITE.ownerName} in ${SITE.city}, ${SITE.state}, India — our developer SaaS platform for AI prompts, agentic skills, and MCP configurations.`,
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <LegalPageShell
      eyebrow="About Promptally"
      title="An open blueprint platform built for developers and AI workflows"
      subtitle="Promptally organizes structured prompts, agentic skills, MCP server configs, IDE rules, and engineering workflows in one clean software workspace."
    >
      <section>
        <h2>What Promptally Does</h2>
        <p>
          <strong>{SITE.name}</strong> (accessible at{" "}
          <a href={SITE.url}>{SITE.url}</a> with our live web application at{" "}
          <a href={SITE.appUrl}>{SITE.appUrl}</a>) is a digital Software-as-a-Service (SaaS)
          platform and structured catalog for software engineers, AI builders, and technical
          teams. We maintain over 35,000 organized blueprints across eight categories:
          Prompts, Agentic Skills (<code>SKILL.md</code>), Model Context Protocol (MCP)
          Configurations, Subagents &amp; Slash Commands, IDE Rules &amp; Design Specs,
          Custom GPT Definitions, Visual Automation Workflows, and Deterministic
          Verification Loops.
        </p>
      </section>

      <section>
        <h2>How Our SaaS Subscription Works</h2>
        <p>
          Anyone can browse, test variables, copy, and download free public blueprints on
          Promptally without paying. For power users, creators, and teams who want advanced
          workspace productivity tools, we offer{" "}
          <strong>
            Promptally Pro at ${SITE.proPriceUsd}/month (billed in INR equivalent in India
            via Razorpay, or USD internationally)
          </strong>
          . Promptally Pro unlocks unlimited private and public Blueprint Collections,
          structured comparison matrices, custom cover uploads, creator publishing tools,
          and priority email support.
        </p>
        <p className="mt-3">
          See full plan details on our <Link href="/pricing">Pricing page</Link>.
        </p>
      </section>

      <section>
        <h2>Ownership &amp; Business Information</h2>
        <ul>
          <li>
            <strong>Brand / Platform Name:</strong> {SITE.name}
          </li>
          <li>
            <strong>Owner &amp; Operator:</strong> {SITE.ownerName} (Independent
            Proprietor / Individual Developer)
          </li>
          <li>
            <strong>Operational Location:</strong> {SITE.address}
          </li>
          <li>
            <strong>Official Website:</strong> <a href={SITE.url}>{SITE.url}</a>
          </li>
          <li>
            <strong>Web Application:</strong> <a href={SITE.appUrl}>{SITE.appUrl}</a>
          </li>
          <li>
            <strong>Customer Support Email:</strong>{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </li>
        </ul>
      </section>
    </LegalPageShell>
  );
}

