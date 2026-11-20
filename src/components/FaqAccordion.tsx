"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SITE } from "@/lib/site";

const FAQS = [
  {
    q: `What does the $${SITE.proPriceUsd}/month Promptally Pro subscription include?`,
    a: `Promptally Pro is a monthly SaaS membership ($${SITE.proPriceUsd}/month, billed in INR equivalent via Razorpay in India or USD via Dodo Payments internationally) that unlocks unlimited Private and Public Blueprint Collections, curated side-by-side comparison tables, custom cover artwork, creator publishing tools, and priority email support.`,
  },
  {
    q: "How is my Pro subscription delivered after payment?",
    a: "Promptally is a 100% digital cloud software service with no physical shipping. As soon as your payment is confirmed by Razorpay (or Dodo Payments outside India), your account is upgraded to Pro instantaneously and you can use all Pro features immediately inside app.promptally.dev.",
  },
  {
    q: "Which AI models and coding agents does Promptally work with?",
    a: "Promptally blueprints are model-agnostic and work with ChatGPT, Claude, Gemini, Cursor, Claude Code, Codex, Antigravity, ComfyUI, and n8n. Any agent supporting MCP (JSON-RPC 2.0) or Markdown fetches can read our public /api/v1/mcp endpoint and .md blueprint twins directly.",
  },
  {
    q: "Can I cancel my subscription or request a refund?",
    a: "Yes. You can cancel your monthly Pro subscription anytime from Dashboard → Membership and you will keep Pro access until the end of your current paid billing period. Eligible refund requests (duplicate charges, billing errors, or requests within 7 days of charge) can be submitted to contact@promptally.dev and are processed within 5–7 business days.",
  },
  {
    q: "How are payments processed and secured?",
    a: "Indian INR subscriptions (UPI, Cards, NetBanking) are processed securely through Razorpay, and international USD subscriptions are processed through Dodo Payments. Promptally never collects, sees, or stores raw credit/debit card numbers or UPI PINs on its servers.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-24">
      <h2 className="text-center text-[32px] sm:text-[38px] font-black tracking-[-0.03em] text-[#16161a]">
        Questions about Promptally
      </h2>

      <div className="mt-10 space-y-1">
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className={`rounded-2xl transition-colors ${
                isOpen ? "bg-black/[0.035]" : "hover:bg-black/[0.03]"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="text-[16px] font-bold text-[#16161a]">{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#5a5a62] transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-[#f28c28]" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-5 text-[15px] leading-relaxed text-[#5a5a62]">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

