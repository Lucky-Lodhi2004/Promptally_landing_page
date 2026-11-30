import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageShell } from "@/components/LegalPageShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions governing use of ${SITE.name} (${SITE.url} and ${SITE.appUrl}), operated by ${SITE.ownerName}.`,
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <LegalPageShell
      eyebrow="Legal"
      title="Terms & Conditions"
      subtitle={`These Terms & Conditions govern your access to and use of ${SITE.name} (${SITE.url} and ${SITE.appUrl}), owned and operated by ${SITE.ownerName}.`}
    >
      <section>
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing or using {SITE.name}, creating an account, or subscribing to
          Promptally Pro, you agree to be bound by these Terms &amp; Conditions, our{" "}
          <Link href="/privacy">Privacy Policy</Link>, our{" "}
          <Link href="/refund-policy">Cancellation &amp; Refund Policy</Link>, and our{" "}
          <Link href="/shipping-policy">Shipping &amp; Delivery Policy</Link>. If you do
          not agree with these terms, please do not use the service.
        </p>
      </section>

      <section>
        <h2>2. Description of Service</h2>
        <p>
          {SITE.name} is a digital Software-as-a-Service (SaaS) platform that provides a
          searchable online catalog of AI prompts, agentic skill files, Model Context
          Protocol (MCP) configurations, IDE rules, and workflow blueprints, together with
          optional Pro workspace features including Blueprint Collections, curation tools,
          and creator publishing capabilities.
        </p>
      </section>

      <section>
        <h2>3. User Accounts &amp; Responsibilities</h2>
        <ul>
          <li>
            You must provide accurate registration details and verify your email address
            when creating a {SITE.name} account.
          </li>
          <li>
            You are responsible for maintaining the confidentiality of your account
            credentials and for all activity occurring under your account.
          </li>
          <li>
            You agree not to abuse rate limits, attempt unauthorized access, scrape
            protected endpoints, upload malicious code, or use the platform for unlawful
            activity.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Promptally Pro Subscription &amp; Billing</h2>
        <ul>
          <li>
            <strong>Pricing:</strong> Promptally Pro is offered as a recurring monthly SaaS
            subscription at <strong>${SITE.proPriceUsd} USD/month</strong> (billed in
            local INR equivalent at checkout for users in India via Razorpay, or in USD
            for international users via Dodo Payments), inclusive of applicable platform
            charges as shown at checkout.
          </li>
          <li>
            <strong>Payment Processing:</strong> Domestic Indian payments are processed
            securely via <strong>Razorpay</strong>, and international payments via{" "}
            <strong>Dodo Payments</strong>.
          </li>
          <li>
            <strong>Automatic Renewal &amp; Cancellation:</strong> Subscriptions renew
            monthly until cancelled. You may cancel anytime from your account dashboard
            before the next billing date, and your Pro features remain active until the
            end of the current paid period.
          </li>
          <li>
            <strong>Refunds:</strong> Refunds are governed by our{" "}
            <Link href="/refund-policy">Cancellation &amp; Refund Policy</Link>.
          </li>
        </ul>
      </section>

      <section>
        <h2>5. Intellectual Property &amp; User Content</h2>
        <p>
          The {SITE.name} brand, website design, software code, and platform infrastructure
          belong to {SITE.ownerName}. Public blueprints listed in the registry remain
          subject to their respective open-source or creator-specified licenses (such as
          MIT). When you publish content on {SITE.name}, you confirm that you have the
          necessary rights to publish it and grant {SITE.name} a license to host and
          display it within the platform according to your visibility settings.
        </p>
      </section>

      <section>
        <h2>6. Service Availability &amp; Limitation of Liability</h2>
        <p>
          We strive to maintain reliable uptime and accurate developer resources, but the
          service is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
          basis. To the maximum extent permitted by applicable law, {SITE.name} and{" "}
          {SITE.ownerName} shall not be liable for indirect, incidental, or consequential
          damages arising from your use of blueprints or third-party AI models. Our total
          aggregate liability for any claim relating to a paid subscription is limited to
          the subscription fees paid by you in the preceding three (3) months.
        </p>
      </section>

      <section>
        <h2>7. Governing Law &amp; Jurisdiction</h2>
        <p>
          These Terms &amp; Conditions are governed by and construed in accordance with the
          laws of India. Any disputes arising out of or relating to {SITE.name} shall be
          subject to the exclusive jurisdiction of the competent courts in{" "}
          <strong>
            {SITE.city}, {SITE.state}, India
          </strong>
          .
        </p>
      </section>

      <section>
        <h2>8. Contact Information</h2>
        <p>
          Operator: <strong>{SITE.ownerName}</strong> ({SITE.name})<br />
          Address: {SITE.address}
          <br />
          Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
      </section>
    </LegalPageShell>
  );
}

