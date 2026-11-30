import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Bot,
  Sparkles,
  Server,
  Terminal,
  FileCode2,
  SlidersHorizontal,
  Workflow,
  ArrowUpRight,
  Layers,
  Code2,
  ShieldCheck,
} from "lucide-react";
import { AsciiRippleCanvas } from "@/components/AsciiRippleCanvas";
import { HeroShowcase } from "@/components/HeroShowcase";
import { SetupSection } from "@/components/SetupSection";
import { PublishSellSection } from "@/components/PublishSellSection";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CATEGORIES, FAQS, SAME_AS, SITE, jsonLd } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    types: { "text/markdown": `${SITE.appUrl}/llms.txt` },
  },
};

const REQUEST_ROWS = [
  {
    prompt: "Load a Next.js + FastAPI fullstack architecture skill",
    href: `${SITE.appUrl}/directory/skills/fullstack-backend-engineering`,
    icons: [Sparkles, Code2],
  },
  {
    prompt: "Drop ready-to-run Postgres & GitHub MCP server configs",
    href: `${SITE.appUrl}/directory/mcp-configs`,
    icons: [Server, Terminal],
  },
  {
    prompt: "Copy a pre-filled {{variable}} system prompt in one click",
    href: `${SITE.appUrl}/directory/prompts/system-base-contexts`,
    icons: [SlidersHorizontal],
  },
  {
    prompt: "Attach a deterministic pytest & compiler repair loop",
    href: `${SITE.appUrl}/directory/loops`,
    icons: [ShieldCheck, Terminal],
  },
  {
    prompt: "Apply curated DESIGN.md tokens and .cursorrules specs",
    href: `${SITE.appUrl}/directory/ide-design-specs`,
    icons: [FileCode2, Layers],
  },
  {
    prompt: "Import Flux.1 ComfyUI and n8n automation workflows",
    href: `${SITE.appUrl}/directory/workflows`,
    icons: [Workflow],
  },
];

export default function HomePage() {
  const sameAs = Array.from(new Set([`${SITE.appUrl}/`, ...SAME_AS]));
  const structured = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE.url}/#organization`,
        name: SITE.name,
        url: `${SITE.url}/`,
        email: SITE.email,
        logo: {
          "@type": "ImageObject",
          url: `${SITE.url}/logo-512x512.png`,
          width: 512,
          height: 512,
        },
        founder: { "@type": "Person", name: SITE.ownerName },
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: `${SITE.url}/`,
        name: SITE.name,
        alternateName: ["Promptally AI", "Promptally Registry"],
        description: SITE.description,
        inLanguage: "en",
        publisher: { "@id": `${SITE.url}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE.appUrl}/directory?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE.url}/#software`,
        name: SITE.name,
        url: `${SITE.appUrl}/`,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        description: SITE.description,
        publisher: { "@id": `${SITE.url}/#organization` },
        offers: [
          {
            "@type": "Offer",
            name: "Free Registry",
            price: "0",
            priceCurrency: "USD",
            url: `${SITE.appUrl}/directory`,
          },
          {
            "@type": "Offer",
            name: "Promptally Pro",
            price: String(SITE.proPriceUsd),
            priceCurrency: "USD",
            url: `${SITE.url}/pricing/`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE.url}/#faq`,
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-[#f7f7f8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(structured) }}
      />
      {/* 1. HERO SECTION (Pikaicons-inspired clean centered hero + saffron ASCII ripple flanks) */}
      <section className="relative overflow-hidden pt-32 pb-10 sm:pt-40 sm:pb-16">
        <AsciiRippleCanvas />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          {/* Pill Badge */}
          <a
            href="#setup"
            className="agent-pill-badge inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13.5px] font-semibold text-[#16161a] transition-transform hover:-translate-y-0.5"
          >
            <Bot className="h-4 w-4 text-[#f28c28]" />
            <span>Promptally for developers &amp; agents</span>
            <span aria-hidden="true" className="text-[10px] text-[#d66f0f]">
              ▶
            </span>
          </a>

          {/* Bold Display Headline */}
          <h1 className="hero-headline-gradient mx-auto mt-8 max-w-3xl text-[46px] font-black leading-[1.05] tracking-[-0.04em] sm:text-[68px] md:text-[76px]">
            Blueprints your coding agent is going to love
          </h1>

          {/* Concise Subtitle */}
          <p className="mx-auto mt-6 max-w-xl text-[16px] sm:text-[18px] font-normal leading-[1.6] text-[#66666e]">
            Search 35,000+ free AI prompts,{" "}
            <code className="font-mono text-[15px] text-[#333338]">SKILL.md</code>{" "}
            packages, MCP configs, and engineering workflows — explore free packages or sell
            your artifacts with pro subscription
          </p>

          {/* Dual CTA Row */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-6">
            <a
              href="#setup"
              className="inline-flex items-center gap-1.5 text-[15px] font-bold text-[#16161a] transition-colors hover:text-[#d66f0f]"
            >
              <span>Set up your agent</span>
              <span aria-hidden="true" className="text-[10px]">
                ▶
              </span>
            </a>

            <Link
              href="/pricing"
              className="cta-pill-saffron inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-bold text-white"
            >
              <span>Get Promptally Pro</span>
              <span aria-hidden="true" className="text-[10px]">
                ▶
              </span>
            </Link>
          </div>
        </div>

        {/* 2. OVERLAPPING BROWSER + TERMINAL SHOWCASE */}
        <div className="relative z-10">
          <HeroShowcase />
        </div>
      </section>

      {/* 3. "ASK FOR WHAT YOU NEED" — 2-COLUMN REQUEST LIST */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <div className="max-w-xl">
          <h2 className="text-[32px] sm:text-[40px] font-black leading-[1.12] tracking-[-0.03em] text-[#16161a]">
            Ask for what you{" "}
            <span className="text-[#6b6b73]">need</span>
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-[#6b6b73]">
            Describe the workflow and pull battle-tested prompts, skills, or MCP configs
            straight from the registry. A few everyday requests:
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-12 md:grid-cols-2">
          {REQUEST_ROWS.map((row) => (
            <a
              key={row.prompt}
              href={row.href}
              className="group flex items-center justify-between gap-4 border-t border-black/[0.08] py-4 last:border-b md:[&:nth-last-child(2)]:border-b focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4b56a] rounded-sm"
            >
              <span className="text-[15px] font-medium text-[#222226] transition-colors group-hover:text-[#d66f0f]">
                {row.prompt}
              </span>
              <div className="flex shrink-0 items-center gap-2.5 text-[#5a5a62] transition-colors group-hover:text-[#f28c28]">
                {row.icons.map((Icon, i) => (
                  <Icon key={i} className="h-4 w-4" strokeWidth={1.9} />
                ))}
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 4. "CONNECT VIA MCP WITH ONE PASTE" — EXACT MCP CONFIG + AGENT TABLE */}
      <SetupSection />

      {/* 5. "PUBLISH AND SELL YOUR CUSTOM ARTIFACTS" — 10s GAME GIF + DEMO PROMPT */}
      <PublishSellSection />

      {/* 6. "SAFE TO HAND TO YOUR AGENT" — TWO SIDE-BY-SIDE TERMINAL CARDS */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="max-w-xl">
          <h2 className="text-[32px] sm:text-[40px] font-black leading-[1.12] tracking-[-0.03em] text-[#16161a]">
            Safe to hand to{" "}
            <span className="text-[#6b6b73]">your agent</span>
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-[#6b6b73]">
            Your agent receives clean Markdown twins and deterministic specs, while your
            workspace, collections, and account stay strictly in your hands.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Left Showcase Card */}
          <div className="rounded-3xl border border-black/[0.06] bg-[#ededf0] p-6 sm:p-7">
            <div className="overflow-hidden rounded-2xl bg-[#17171a] text-[#e4e4e7] shadow-xl">
              <div className="flex items-center gap-1.5 border-b border-white/[0.08] bg-[#202024] px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
              </div>
              <div className="p-4 font-mono text-[11.5px] leading-[1.7] space-y-2">
                <p className="text-[#a1a1aa]">
                  <span className="text-[#f4b56a]">&gt;</span> Fetch raw Markdown twin for
                  the FastAPI security skill
                </p>
                <p className="text-white">
                  $ curl -H &quot;Accept: text/markdown&quot; \
                  <br />
                  &nbsp;&nbsp;app.promptally.dev/p/fastapi-security-skill
                </p>
                <p className="text-[#c4c4cc]">
                  <span className="text-[#27c93f]">200 OK</span> · text/markdown · 1,180
                  tokens
                </p>
                <p className="text-[#9a9aa3]">
                  # FastAPI Security Skill (MIT)
                  <br />
                  Zero HTML boilerplate. Ready for agent context.
                </p>
              </div>
            </div>
            <h3 className="mt-5 text-[16px] font-bold text-[#16161a]">
              Token-dense .md twins on every URL
            </h3>
            <p className="mt-1 text-[14px] leading-relaxed text-[#6b6b73]">
              Append <code className="font-mono text-[13px]">.md</code> or send{" "}
              <code className="font-mono text-[13px]">Accept: text/markdown</code> to skip
              DOM noise and feed crisp instructions directly to your LLM.
            </p>
          </div>

          {/* Right Showcase Card */}
          <div className="rounded-3xl border border-black/[0.06] bg-[#ededf0] p-6 sm:p-7">
            <div className="overflow-hidden rounded-2xl bg-[#17171a] text-[#e4e4e7] shadow-xl">
              <div className="flex items-center gap-1.5 border-b border-white/[0.08] bg-[#202024] px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
              </div>
              <div className="p-4 font-mono text-[11.5px] leading-[1.7] space-y-2">
                <p className="text-[#a1a1aa]">
                  <span className="text-[#f4b56a]">&gt;</span> Interpolate variables &amp;
                  save stack to Pro Collection
                </p>
                <p className="text-white">
                  {"{{framework}}"} = <span className="text-[#ffd29d]">&quot;Next.js 15&quot;</span>
                  <br />
                  {"{{database}}"}&nbsp; = <span className="text-[#ffd29d]">&quot;PostgreSQL 16&quot;</span>
                </p>
                <p className="text-[#c4c4cc]">
                  <span className="text-[#f28c28]">✓</span> Saved to{" "}
                  <span className="text-white">Production SWE Stack</span> (Private)
                </p>
                <p className="text-[#9a9aa3]">
                  Comparison matrix generated · 12 blueprints organized
                </p>
              </div>
            </div>
            <h3 className="mt-5 text-[16px] font-bold text-[#16161a]">
              Interactive variables &amp; Pro Collections
            </h3>
            <p className="mt-1 text-[14px] leading-relaxed text-[#6b6b73]">
              Fill dynamic <code className="font-mono text-[13px]">{"{{placeholders}}"}</code>{" "}
              live before copying, and curate reusable private or public stacks with
              Promptally Pro.
            </p>
          </div>
        </div>
      </section>

      {/* 6. 8 BLUEPRINT MODALITIES / CATEGORIES */}
      <section id="categories" className="mx-auto max-w-5xl px-6 py-20">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <h2 className="text-[32px] sm:text-[40px] font-black leading-[1.12] tracking-[-0.03em] text-[#16161a]">
              Eight modalities,{" "}
              <span className="text-[#6b6b73]">one open registry</span>
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#6b6b73]">
              Every category is live and browsable inside the web application without a
              login wall.
            </p>
          </div>
          <a
            href={`${SITE.appUrl}/directory`}
            className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#d66f0f] hover:underline"
          >
            <span>Explore full directory</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <a
              key={cat.slug}
              href={`${SITE.appUrl}/directory/${cat.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-black/[0.07] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f4b56a] hover:shadow-[0_12px_30px_rgba(242,140,40,0.09)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#fff4e5] px-2.5 py-0.5 text-[11px] font-bold text-[#c6600a]">
                    {cat.count}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#9a9aa3] transition-colors group-hover:text-[#f28c28]" />
                </div>
                <h3 className="mt-3.5 text-[16px] font-bold text-[#16161a] group-hover:text-[#d66f0f]">
                  {cat.name}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#6b6b73]">
                  {cat.summary}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 7. TRANSPARENT SAAS PRICING SECTION ($1/month) */}
      <PricingSection />

      {/* 8. FAQ ACCORDION */}
      <FaqAccordion />

      {/* 9. DARK ROUNDED FINAL CTA BANNER (matching Frame 013 above footer) */}
      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div
          className="relative overflow-hidden rounded-[28px] bg-[#18181b] px-8 py-14 text-center text-white shadow-[0_24px_60px_rgba(0,0,0,0.18)] sm:px-14 sm:py-16"
          style={{
            backgroundImage:
              "radial-gradient(65% 90% at 50% 0%, rgba(242,140,40,0.28) 0%, rgba(24,24,27,0) 70%)",
          }}
        >
          <h2 className="mx-auto max-w-2xl text-[30px] sm:text-[42px] font-black leading-[1.1] tracking-[-0.03em]">
            Start building with Promptally today
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#b4b4be]">
            Explore 35,000+ free AI prompts, skills, and MCP configs right now, or unlock
            Promptally Pro collections &amp; workspace tools for ${SITE.proPriceUsd}/month.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={SITE.appUrl}
              className="rounded-full bg-white px-6 py-3 text-[14.5px] font-bold text-[#16161a] transition-colors hover:bg-[#fff4e5]"
            >
              Open Web App
            </a>
            <Link
              href="/pricing"
              className="rounded-full bg-[#f28c28] px-6 py-3 text-[14.5px] font-bold text-white shadow-lg shadow-[#f28c28]/25 transition-colors hover:bg-[#d66f0f]"
            >
              View Pro Pricing (${SITE.proPriceUsd}/mo) ▶
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

