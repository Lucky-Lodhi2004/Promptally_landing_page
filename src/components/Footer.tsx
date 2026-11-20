import React from "react";
import Link from "next/link";
import { Mail, Globe } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#f2f2f4] pt-20 text-[#5a5a62]">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand Summary */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BrandMark size={26} />
              <span className="text-[19px] font-bold tracking-[-0.03em] text-[#f28c28]">
                promptally
              </span>
            </Link>
            <p className="mt-4 max-w-[260px] text-[14px] leading-relaxed text-[#6b6b73]">
              35,000+ AI prompts, SKILL.md agent packages, MCP configs, and workflows for
              developers and coding agents.
            </p>
            <p className="mt-3 text-[12.5px] leading-relaxed text-[#7c7c85]">
              Operated by {SITE.ownerName}
              <br />
              {SITE.address}
            </p>
          </div>

          {/* Column 1: Blueprints */}
          <div>
            <h3 className="text-[13px] font-semibold text-[#8a8a93]">Blueprints</h3>
            <ul className="mt-4 space-y-2.5 text-[14px] font-medium text-[#222226]">
              <li>
                <a
                  href={`${SITE.appUrl}/directory`}
                  className="transition-colors hover:text-[#f28c28]"
                >
                  Free Blueprints
                </a>
              </li>
              <li>
                <a
                  href={`${SITE.appUrl}/directory/skills`}
                  className="transition-colors hover:text-[#f28c28]"
                >
                  Agentic Skills
                </a>
              </li>
              <li>
                <a
                  href={`${SITE.appUrl}/directory/mcp-configs`}
                  className="transition-colors hover:text-[#f28c28]"
                >
                  MCP Configs
                </a>
              </li>
              <li>
                <Link href="/#categories" className="transition-colors hover:text-[#f28c28]">
                  All Categories
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="transition-colors hover:text-[#f28c28]">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Product */}
          <div>
            <h3 className="text-[13px] font-semibold text-[#8a8a93]">Product</h3>
            <ul className="mt-4 space-y-2.5 text-[14px] font-medium text-[#222226]">
              <li>
                <a href={SITE.appUrl} className="transition-colors hover:text-[#f28c28]">
                  Open Web App
                </a>
              </li>
              <li>
                <Link href="/#setup" className="transition-colors hover:text-[#f28c28]">
                  MCP for AI Agents
                </Link>
              </li>
              <li>
                <a
                  href={`${SITE.appUrl}/llms.txt`}
                  className="transition-colors hover:text-[#f28c28]"
                >
                  /llms.txt Manifest
                </a>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-[#f28c28]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-[#f28c28]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Policies (Mandatory Razorpay Footer Links) */}
          <div>
            <h3 className="text-[13px] font-semibold text-[#8a8a93]">Policies</h3>
            <ul className="mt-4 space-y-2.5 text-[14px] font-medium text-[#222226]">
              <li>
                <Link href="/terms" className="transition-colors hover:text-[#f28c28]">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition-colors hover:text-[#f28c28]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="transition-colors hover:text-[#f28c28]">
                  Refund &amp; Cancellation
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="transition-colors hover:text-[#f28c28]">
                  Shipping &amp; Delivery
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-black/[0.07] py-7 text-[13px] text-[#7c7c85] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Owned and built by {SITE.ownerName}.
          </p>
          <div className="flex items-center gap-4 text-[#5a5a62]">
            <a
              href={SITE.appUrl}
              aria-label="Promptally Web App"
              className="transition-colors hover:text-[#f28c28]"
            >
              <Globe className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${SITE.email}`}
              aria-label={`Email ${SITE.email}`}
              className="transition-colors hover:text-[#f28c28]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Signature Oversized Subtle Watermark (matching Pikaicons reference footer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden text-center leading-[0.82]"
      >
        <span className="block translate-y-[12%] text-[clamp(4.5rem,17vw,15rem)] font-black tracking-[-0.045em] text-black/[0.045]">
          Promptally
        </span>
      </div>
    </footer>
  );
}

