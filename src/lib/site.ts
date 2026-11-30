export const SITE = {
  name: "Promptally",
  tagline: "Blueprints your coding agent is going to love",
  description:
    "Promptally is a developer SaaS platform and open registry of 35,000+ AI prompts, SKILL.md agentic skills, MCP server configurations, IDE rules, and engineering workflows.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://promptally.dev").replace(/\/$/, ""),
  appUrl: (process.env.NEXT_PUBLIC_APP_URL || "https://app.promptally.dev").replace(/\/$/, ""),
  ownerName: process.env.NEXT_PUBLIC_OWNER_NAME || "Lucky S Lodhi",
  city: "Indore",
  state: "Madhya Pradesh",
  pincode: "452020",
  country: "India",
  address:
    process.env.NEXT_PUBLIC_BUSINESS_ADDRESS ||
    "Indore, Madhya Pradesh - 452020, India",
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "contact@promptally.dev",
  supportHours: "Monday – Friday, 10:00 AM – 6:00 PM IST",
  proPriceInr: Number(process.env.NEXT_PUBLIC_PRO_PRICE_INR || 92),
  proPriceUsd: Number(process.env.NEXT_PUBLIC_PRO_PRICE_USD || 1),
  effectiveDate: "November 20, 2026",
} as const;

export const SAME_AS: string[] = (process.env.NEXT_PUBLIC_SAME_AS || "")
  .split(",")
  .map((u) => u.trim())
  .filter((u) => /^https:\/\//.test(u));

/** Escape `<` so JSON-LD can never close its own <script> element. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export const FAQS = [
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
    a: "Promptally blueprints are model-agnostic and work with ChatGPT, Claude, Gemini, Cursor, Claude Code, Codex, Antigravity, ComfyUI, and n8n. Any MCP client can connect to app.promptally.dev/api/v1/mcp via OAuth 2.1 (Google Sign-In), and agents can fetch .md Markdown twins or /llms.txt directly with zero login required for free blueprints.",
  },
  {
    q: "Can I cancel my subscription or request a refund?",
    a: "Yes. You can cancel your monthly Pro subscription anytime from Dashboard → Membership and you will keep Pro access until the end of your current paid billing period. Eligible refund requests (duplicate charges, billing errors, or requests within 7 days of charge) can be submitted to contact@promptally.dev and are processed within 5–7 business days.",
  },
  {
    q: "How are payments processed and secured?",
    a: "Indian INR subscriptions (UPI, Cards, NetBanking) are processed securely through Razorpay, and international USD subscriptions are processed through Dodo Payments. Promptally never collects, sees, or stores raw credit/debit card numbers or UPI PINs on its servers.",
  },
] as const;

export const CATEGORIES = [
  {
    slug: "prompts",
    name: "Prompts",
    count: "20,490+",
    summary: "System contexts, creative writing, coding, image & video templates with live {{variables}}.",
  },
  {
    slug: "skills",
    name: "Agentic Skills",
    count: "6,442+",
    summary: "Self-contained SKILL.md execution packages for Next.js, FastAPI, DevOps, and motion design.",
  },
  {
    slug: "mcp-configs",
    name: "MCP Configs",
    count: "4,370+",
    summary: "Ready-to-paste mcpServers JSON configs for Postgres, GitHub, Playwright, AWS, and Linear.",
  },
  {
    slug: "agents-commands",
    name: "Subagents & Commands",
    count: "838+",
    summary: "Drop-in .claude/agents/*.md orchestrators and interactive slash command manifests.",
  },
  {
    slug: "ide-design-specs",
    name: "IDE Rules & Design",
    count: "585+",
    summary: ".cursorrules, .mdc files, AGENTS.md directives, and curated DESIGN.md token specs.",
  },
  {
    slug: "custom-gpts",
    name: "Custom GPTs",
    count: "1,255+",
    summary: "Structured-output JSON schemas, multimodal assistants, and data-science agent blueprints.",
  },
  {
    slug: "workflows",
    name: "Workflows",
    count: "548+",
    summary: "Importable ComfyUI, n8n, Make.com, and Langflow visual automation node graphs.",
  },
  {
    slug: "loops",
    name: "Verification Loops",
    count: "26+",
    summary: "Deterministic compiler, AST, and test-driven repair loops with exit-code gates.",
  },
] as const;

