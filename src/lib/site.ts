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

