import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shipping & Delivery Policy",
  description: `Digital delivery and service activation policy for ${SITE.name}. 100% digital SaaS with instant online activation and zero physical shipping.`,
  alternates: { canonical: "/shipping-policy/" },
};

export default function ShippingPolicyPage() {
  return (
    <LegalPageShell
      eyebrow="Fulfillment Policy"
      title="Shipping & Digital Delivery Policy"
      subtitle={`${SITE.name} is a 100% digital cloud software platform. No physical goods are shipped.`}
    >
      <section>
        <h2>1. No Physical Shipping</h2>
        <p>
          All products and subscriptions offered by <strong>{SITE.name}</strong> (operated
          by {SITE.ownerName}) are <strong>100% digital software services</strong> accessed
          online through our web application (<a href={SITE.appUrl}>{SITE.appUrl}</a>). No
          physical items, hardware, or printed materials are shipped, and no shipping or
          courier charges apply.
        </p>
      </section>

      <section>
        <h2>2. Instant Digital Activation</h2>
        <ul>
          <li>
            <strong>Free Registry Access:</strong> Public prompts, agentic skills, MCP
            configs, and workflow blueprints are available immediately online with zero
            waiting time.
          </li>
          <li>
            <strong>Promptally Pro Subscription (${SITE.proPriceUsd}/month):</strong> Upon
            successful payment confirmation from Razorpay (for Indian INR payments) or Dodo
            Payments (for international USD payments), your Promptally account is upgraded
            to <strong>Pro automatically and instantaneously</strong> (typically within a
            few seconds, and at most within 15 minutes if the payment gateway experiences a
            webhook delay).
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Confirmation &amp; Access</h2>
        <p>
          Once activated, your active subscription status, billing period end date, and Pro
          features (including My Collections and workspace tools) become immediately
          visible in your account at{" "}
          <a href={`${SITE.appUrl}/dashboard?tab=membership`}>
            {SITE.appUrl}/dashboard?tab=membership
          </a>
          . Payment receipts are issued electronically by the payment gateway to your
          registered email address.
        </p>
      </section>

      <section>
        <h2>4. Delayed Activation Support</h2>
        <p>
          If your payment was deducted and your Pro membership has not activated within 15
          minutes, please email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> with your
          account email and payment reference ID. We will reconcile and activate your
          account (or issue a full refund per our Refund Policy) within 24 business hours.
        </p>
      </section>
    </LegalPageShell>
  );
}

