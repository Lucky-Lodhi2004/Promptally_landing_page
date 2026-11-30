import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy",
  description: `Transparent cancellation and refund policy for ${SITE.name} Pro monthly subscriptions ($${SITE.proPriceUsd}/month).`,
  alternates: { canonical: "/refund-policy/" },
};

export default function RefundPolicyPage() {
  return (
    <LegalPageShell
      eyebrow="Billing Policy"
      title="Cancellation & Refund Policy"
      subtitle={`Clear and fair terms for cancelling your ${SITE.name} Pro subscription or requesting a refund.`}
    >
      <section>
        <h2>1. Subscription Cancellation</h2>
        <p>
          You may cancel your monthly <strong>Promptally Pro</strong> subscription ($
          {SITE.proPriceUsd}/month, or local INR equivalent) at any time directly
          from your web app account under <strong>Dashboard → Membership</strong>.
        </p>
        <ul className="mt-3">
          <li>
            Cancellation takes effect at the end of your current paid billing period, and
            no further renewal charges will be made.
          </li>
          <li>
            You retain full access to all Promptally Pro features through the remainder of
            your paid billing cycle.
          </li>
        </ul>
      </section>

      <section>
        <h2>2. Refund Eligibility</h2>
        <p>
          Because Promptally Pro is a low-cost digital software subscription with immediate
          online activation, we evaluate refund requests fairly under the following
          conditions:
        </p>
        <ul className="mt-3">
          <li>
            <strong>Duplicate Charges or Billing Errors:</strong> 100% full refund if you
            were charged twice or billed in error due to a technical issue.
          </li>
          <li>
            <strong>Service Activation Failure:</strong> 100% full refund if payment was
            deducted and Pro access could not be activated on your account within 24 hours.
          </li>
          <li>
            <strong>7-Day Request Window:</strong> If you are dissatisfied with Promptally
            Pro or forgot to cancel before a renewal, you may request a refund within{" "}
            <strong>7 calendar days</strong> of the charge date by contacting our support
            team.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. How to Request a Refund</h2>
        <p>
          Email us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a> with the subject
          line <strong>&ldquo;Refund Request&rdquo;</strong> and include:
        </p>
        <ul className="mt-3">
          <li>Your registered Promptally account email address</li>
          <li>Your Razorpay / Dodo payment ID or transaction receipt</li>
          <li>A brief reason for the refund request</li>
        </ul>
      </section>

      <section>
        <h2>4. Refund Processing Timeline</h2>
        <p>
          Once we review and approve your refund request (typically within 1–2 business
          days), the refund is initiated immediately through the original payment gateway
          (Razorpay or Dodo Payments). Approved refunds are credited back to your{" "}
          <strong>original payment method</strong> (UPI, bank account, or card) within{" "}
          <strong>5–7 business days</strong>, depending on your bank or card issuer&apos;s
          settlement timelines.
        </p>
      </section>
    </LegalPageShell>
  );
}

