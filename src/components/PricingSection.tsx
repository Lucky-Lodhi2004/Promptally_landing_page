import React from "react";
import Link from "next/link";
import { Check, Sparkles, ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/site";

const FREE_FEATURES = [
  "Full access to 35,000+ public prompts, SKILL.md packages & workflows",
  "Unlimited clipboard copies and source file downloads",
  "Interactive {{variable}} interpolation playground",
  "Read-only MCP server (OAuth 2.1) & .md Markdown twins",
  "No account required to browse or copy free blueprints",
];

const PRO_FEATURES = [
  "Everything included in the Free tier",
  "Unlimited Private & Public Blueprint Collections",
  "Curated comparison matrices & shareable team stacks",
  "Creator publishing workspace with multi-file ZIP bundles",
  "Priority email support at contact@promptally.dev",
  "Instant digital activation · Cancel anytime before renewal",
];

export function PricingSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section
      id="pricing"
      className={`mx-auto max-w-5xl px-6 ${standalone ? "pt-32 pb-20" : "py-24"}`}
    >
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff4e5] px-3.5 py-1 text-[12.5px] font-bold text-[#c6600a] border border-[#f4b56a]/60">
          <Sparkles className="h-3.5 w-3.5 text-[#f28c28]" />
          <span>Transparent SaaS Pricing</span>
        </span>
        <Heading className="mt-4 text-[34px] sm:text-[44px] font-black leading-[1.1] tracking-[-0.03em] text-[#16161a]">
          Simple pricing,{" "}
          <span className="text-[#6b6b73]">instant digital access</span>
        </Heading>
        <p className="mt-4 text-[16px] leading-relaxed text-[#6b6b73]">
          Browse and copy public blueprints for free forever. Upgrade to{" "}
          <strong className="text-[#16161a]">Promptally Pro</strong> for{" "}
          <strong className="text-[#16161a]">${SITE.proPriceUsd}/month</strong> to
          organize unlimited collections and unlock creator publishing &amp; workspace
          tools.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Free Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-black/[0.08] bg-white p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-[20px] font-bold text-[#16161a]">Free Registry</h3>
              <span className="rounded-full bg-[#f3f3f5] px-3 py-1 text-[12px] font-bold text-[#5a5a62]">
                Forever Free
              </span>
            </div>
            <p className="mt-2 text-[14.5px] text-[#6b6b73]">
              Everything individual developers need to discover, test, and copy public AI
              blueprints.
            </p>

            <div className="mt-6 flex items-baseline gap-1.5">
              <span className="text-[44px] font-black tracking-tight text-[#16161a]">
                $0
              </span>
              <span className="text-[14px] font-medium text-[#7c7c85]">/ month</span>
            </div>
            <p className="mt-1 text-[12.5px] text-[#8a8a93]">
              No credit card required
            </p>

            <ul className="mt-7 space-y-3 text-[14.5px] text-[#3a3a40]">
              {FREE_FEATURES.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#f28c28]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={`${SITE.appUrl}/directory`}
            className="mt-8 inline-flex w-full items-center justify-center rounded-full border border-black/[0.12] bg-white px-5 py-3 text-[14.5px] font-bold text-[#16161a] transition-colors hover:border-[#f28c28] hover:text-[#d66f0f]"
          >
            Browse Free Registry →
          </a>
        </div>

        {/* Pro Card */}
        <div className="relative flex flex-col justify-between rounded-3xl border-2 border-[#f28c28] bg-white p-8 shadow-[0_20px_50px_rgba(242,140,40,0.14)]">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-[20px] font-bold text-[#16161a]">Promptally Pro</h3>
              <span className="rounded-full bg-[#fff4e5] px-3 py-1 text-[12px] font-bold text-[#c6600a] border border-[#f4b56a]/60">
                Monthly SaaS Plan
              </span>
            </div>
            <p className="mt-2 text-[14.5px] text-[#6b6b73]">
              For engineers, power users, and creators managing reusable AI blueprint
              collections and publishing workspaces.
            </p>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-[44px] font-black tracking-tight text-[#16161a]">
                ${SITE.proPriceUsd}
              </span>
              <span className="text-[14px] font-medium text-[#7c7c85]">/ month</span>
            </div>
            <p className="mt-1 text-[12.5px] text-[#7c7c85]">
              Billed monthly in INR equivalent via Razorpay in India (UPI, Cards,
              NetBanking) · USD via Dodo Payments internationally
            </p>

            <ul className="mt-7 space-y-3 text-[14.5px] text-[#222226]">
              {PRO_FEATURES.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#fff4e5] text-[#d66f0f]">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={`${SITE.appUrl}/dashboard?tab=membership`}
            className="cta-pill-saffron mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[14.5px] font-bold text-white"
          >
            <span>Subscribe to Promptally Pro — ${SITE.proPriceUsd}/mo</span>
            <span aria-hidden="true" className="text-[10px]">
              ▶
            </span>
          </a>
        </div>
      </div>

      {/* Billing & Fulfillment Clarity Strip (Important for Razorpay reviewers) */}
      <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-black/[0.07] bg-white px-6 py-4 text-[13.5px] text-[#5a5a62] sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#f28c28]" />
          <p>
            <strong className="text-[#16161a]">100% digital SaaS service:</strong> Pro
            features activate automatically on your Promptally account immediately after
            payment confirmation. Cancel anytime from your dashboard.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-4 text-[13px] font-semibold">
          <Link href="/refund-policy" className="text-[#d66f0f] hover:underline">
            Refund Policy
          </Link>
          <Link href="/shipping-policy" className="text-[#d66f0f] hover:underline">
            Delivery Policy
          </Link>
        </div>
      </div>
    </section>
  );
}

