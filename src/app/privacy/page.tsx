import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy explaining how ${SITE.name} (operated by ${SITE.ownerName}) collects, uses, and protects user and payment information.`,
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <LegalPageShell
      eyebrow="Legal"
      title="Privacy Policy"
      subtitle={`Your privacy matters to us. This policy explains what data ${SITE.name} collects, how it is used, and how payments are securely handled.`}
    >
      <section>
        <h2>1. Information We Collect</h2>
        <ul>
          <li>
            <strong>Account Information:</strong> When you sign up via email or Google
            Sign-In, we collect your name, username, email address, and profile avatar.
          </li>
          <li>
            <strong>Workspace Content:</strong> Blueprints, collections, descriptions, and
            preview media you choose to create or upload inside {SITE.appUrl}.
          </li>
          <li>
            <strong>Technical &amp; Anti-Abuse Data:</strong> IP address, country code
            (used to display appropriate INR/USD pricing), session cookies, and basic
            device signals used for rate limiting and account security.
          </li>
        </ul>
      </section>

      <section>
        <h2>2. Payment Processing &amp; Financial Data</h2>
        <p>
          All subscription payments are processed exclusively by PCI-DSS compliant payment
          gateways: <strong>Razorpay</strong> for Indian INR transactions and{" "}
          <strong>Dodo Payments</strong> for international USD transactions.
        </p>
        <p className="mt-3">
          <strong>{SITE.name} never collects, accesses, or stores</strong> your credit/debit
          card numbers, CVV, bank passwords, or UPI PINs on our servers. We store only
          non-sensitive billing metadata such as subscription status, billing period end
          date, currency, and provider transaction reference IDs needed to activate and
          manage your Pro access.
        </p>
      </section>

      <section>
        <h2>3. How We Use Your Information</h2>
        <ul>
          <li>To provide, operate, and maintain your {SITE.name} account and Pro features.</li>
          <li>To send essential transactional emails (such as email verification and support replies).</li>
          <li>To prevent spam, brute-force attacks, and duplicate or fraudulent checkouts.</li>
          <li>To comply with applicable Indian legal and accounting obligations.</li>
        </ul>
      </section>

      <section>
        <h2>4. Cookies &amp; Security</h2>
        <p>
          We use secure, <code>HttpOnly</code> session cookies for authentication and local
          preferences (such as theme selection). Passwords are stored using industry-standard
          one-way cryptographic hashing (bcrypt), and all traffic is encrypted over HTTPS.
        </p>
      </section>

      <section>
        <h2>5. Data Sharing &amp; Retention</h2>
        <p>
          We do <strong>not</strong> sell or rent your personal information to third
          parties. Data is shared only with essential infrastructure and payment partners
          (such as Razorpay and transactional email delivery providers) strictly as needed
          to deliver the service, or when required by law. You may request account deletion
          or data export at any time by emailing{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      </section>

      <section>
        <h2>6. Grievance Officer</h2>
        <p>
          In accordance with the Information Technology Act, 2000 and applicable rules in
          India, the Grievance Officer for {SITE.name} is:
        </p>
        <ul>
          <li>
            <strong>Name:</strong> {SITE.ownerName}
          </li>
          <li>
            <strong>Platform:</strong> {SITE.name}
          </li>
          <li>
            <strong>Address:</strong> {SITE.address}
          </li>
          <li>
            <strong>Email:</strong> <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </li>
          <li>
            <strong>Response Hours:</strong> {SITE.supportHours}
          </li>
        </ul>
      </section>
    </LegalPageShell>
  );
}

