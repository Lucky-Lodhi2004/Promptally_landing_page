"use client";

import React, { useState } from "react";
import {
  FileText,
  Sparkles,
  Server,
  FolderHeart,
  Workflow,
  Check,
} from "lucide-react";

const SIDEBAR_ITEMS = [
  { id: "prompts", label: "Prompts", icon: FileText, count: "20.4K" },
  { id: "skills", label: "Agentic Skills", icon: Sparkles, count: "6.4K" },
  { id: "mcp", label: "MCP Configs", icon: Server, count: "4.3K" },
  { id: "collections", label: "Collections", icon: FolderHeart, count: "PRO" },
  { id: "workflows", label: "Workflows", icon: Workflow, count: "548" },
] as const;

const PREVIEW_ROWS: Record<string, { title: string; badge: string; meta: string }[]> = {
  prompts: [
    { title: "Senior Staff Code Reviewer System Prompt", badge: "Free", meta: "1,420 tokens · 3 vars" },
    { title: "First-Principles System Architecture Spec", badge: "Free", meta: "2,180 tokens · 4 vars" },
    { title: "PostgreSQL Query Performance Auditor", badge: "Free", meta: "980 tokens · 2 vars" },
    { title: "Deterministic PR Summary & Risk Checklist", badge: "Free", meta: "740 tokens · 2 vars" },
    { title: "Technical RFC & API Design Blueprint", badge: "Free", meta: "1,650 tokens · 5 vars" },
  ],
  skills: [
    { title: "Next.js 15 App Router & RSC Discipline", badge: "SKILL.md", meta: "Vercel best practices" },
    { title: "FastAPI Production Security & Auth Skill", badge: "SKILL.md", meta: "Python · SQLAlchemy 2" },
    { title: "Anti-AI-Slop Typography & Token System", badge: "SKILL.md", meta: "Design discipline" },
    { title: "Playwright Self-Healing E2E Skill", badge: "SKILL.md", meta: "Browser automation" },
    { title: "Docker Multi-Stage & CI Hardening", badge: "SKILL.md", meta: "DevOps & Cloud" },
  ],
  mcp: [
    { title: "PostgreSQL Read-Only Inspection MCP", badge: "mcp.json", meta: "npx · Databases" },
    { title: "GitHub Issues, PRs & Actions MCP", badge: "mcp.json", meta: "docker · DevTools" },
    { title: "Playwright Live Browser Verification MCP", badge: "mcp.json", meta: "npx · Scraping" },
    { title: "Cloudflare Workers & KV Deploy MCP", badge: "mcp.json", meta: "npx · Cloud Infra" },
    { title: "Linear & Notion Engineering Sync MCP", badge: "mcp.json", meta: "uvx · Productivity" },
  ],
  collections: [
    { title: "Production Fullstack Stack (14 blueprints)", badge: "Private", meta: "Synced · Pro Workspace" },
    { title: "Autonomous SWE Loop Starter Kit", badge: "Public", meta: "8 items · Comparison table" },
    { title: "Design System & UI Polish Stack", badge: "Private", meta: "11 items · Team notes" },
    { title: "FastAPI + Postgres Security Pack", badge: "Public", meta: "9 items · Shareable URL" },
    { title: "ComfyUI Flux.1 Lighting Presets", badge: "Private", meta: "6 items · Reference media" },
  ],
  workflows: [
    { title: "Flux.1 Dev Photoreal Studio Pipeline", badge: "ComfyUI", meta: "JSON node graph" },
    { title: "Webhook → Triage → Linear Auto-Router", badge: "n8n", meta: "Importable workflow" },
    { title: "SWE-Agent Compile & Pytest Repair Loop", badge: "YAML", meta: "Exit-code gated" },
    { title: "RAG Document Chunking & Eval Flow", badge: "Langflow", meta: "Multi-step DAG" },
    { title: "PR Diff Security Gate & Summary Bot", badge: "n8n", meta: "GitHub trigger" },
  ],
};

export function HeroShowcase() {
  const [activeTab, setActiveTab] = useState<string>("skills");
  const rows = PREVIEW_ROWS[activeTab] || PREVIEW_ROWS.skills;

  return (
    <div className="mx-auto mt-14 max-w-5xl px-4 sm:px-6">
      <div className="relative mx-auto max-w-[920px] pb-6 md:pb-12">
        {/* Back / Left Browser Window (matching Pikaicons localhost window) */}
        <div className="w-full md:w-[74%] overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
          {/* Browser Chrome */}
          <div className="flex items-center justify-between border-b border-black/[0.06] bg-[#fafafa] px-4 py-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-black/[0.12]" />
              <span className="h-2.5 w-2.5 rounded-full bg-black/[0.12]" />
              <span className="h-2.5 w-2.5 rounded-full bg-black/[0.12]" />
            </div>
            <span className="font-mono text-[11.5px] text-[#7c7c85]">
              app.promptally.dev
            </span>
            <span className="w-10" />
          </div>

          {/* App Body */}
          <div className="grid grid-cols-1 sm:grid-cols-[185px_1fr] min-h-[340px]">
            {/* App Sidebar */}
            <div className="border-b border-black/[0.06] bg-[#fcfcfd] p-3 sm:border-b-0 sm:border-r">
              <div className="mb-3 flex items-center gap-2 px-2.5 py-1">
                <span className="h-4 w-4 rounded bg-[#f28c28]" />
                <span className="h-2.5 w-20 rounded-full bg-black/[0.1]" />
              </div>
              <div className="flex gap-1 overflow-x-auto sm:flex-col">
                {SIDEBAR_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`flex shrink-0 items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors ${
                        active
                          ? "bg-[#fff4e5] font-bold text-[#c6600a]"
                          : "font-medium text-[#55565a] hover:bg-black/[0.035]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Icon
                          className={`h-4 w-4 ${
                            active ? "text-[#f28c28]" : "text-[#7c7c85]"
                          }`}
                        />
                        <span>{item.label}</span>
                      </span>
                      <span
                        className={`text-[10px] font-bold ${
                          item.count === "PRO"
                            ? "rounded bg-[#f28c28] px-1.5 py-0.5 text-white"
                            : "text-[#9a9aa3]"
                        }`}
                      >
                        {item.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* App Main List */}
            <div className="p-5 sm:pr-24">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-[14px] font-bold text-[#1f1f24] capitalize">
                  {SIDEBAR_ITEMS.find((i) => i.id === activeTab)?.label}
                </p>
                <span className="rounded-full bg-[#fff8ef] px-2.5 py-0.5 text-[11px] font-bold text-[#d66f0f] border border-[#f4b56a]/50">
                  Live Registry
                </span>
              </div>
              <div className="space-y-3">
                {rows.map((row, idx) => (
                  <div
                    key={row.title}
                    className="flex items-center justify-between gap-3 rounded-xl border border-black/[0.06] bg-[#fafafa]/70 px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          idx === 0 ? "bg-[#f28c28]" : "bg-black/[0.18]"
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[12.5px] font-bold text-[#2f3032]">
                          {row.title}
                        </p>
                        <p className="truncate text-[11px] text-[#7c7c85]">{row.meta}</p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-md bg-white px-2 py-0.5 text-[10.5px] font-bold text-[#5a5a62] border border-black/[0.07]">
                      {row.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Front / Right Overlapping macOS Dark Terminal Window */}
        <div className="mt-6 md:mt-0 md:absolute md:right-0 md:top-10 md:w-[53%] overflow-hidden rounded-2xl border border-white/10 bg-[#17171a] text-[#e4e4e7] shadow-[0_28px_70px_rgba(0,0,0,0.34)]">
          {/* macOS Window Bar */}
          <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#202024] px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <span className="font-mono text-[11px] text-[#9a9aa3]">~/my-ai-workspace</span>
            <span className="w-10" />
          </div>

          {/* Terminal Session Output */}
          <div className="p-4 sm:p-5 font-mono text-[11.5px] leading-[1.68] space-y-3">
            <div className="border-b border-white/[0.07] pb-2.5 text-[#a1a1aa]">
              <span className="text-[#f4b56a]">&gt;</span> Load a Next.js + FastAPI skill and
              Postgres MCP config from Promptally
            </div>

            <div>
              <p className="flex items-center gap-1.5 text-white font-semibold">
                <span className="inline-block h-2 w-2 rounded-full bg-[#f28c28]" />
                <span>mcp call promptally.search_promptally</span>
              </p>
              <div className="mt-1 pl-3.5 text-[#a1a1aa] space-y-0.5">
                <p>
                  <span className="text-[#71717a]">└</span>{" "}
                  <span className="text-[#ffd29d]">nextjs-fastapi-fullstack-skill</span>{" "}
                  <span className="text-[#71717a]">free · SKILL.md</span>
                </p>
                <p className="pl-3">
                  <span className="text-[#ffd29d]">postgres-readonly-mcp-server</span>{" "}
                  <span className="text-[#71717a]">free · mcp.json</span>
                </p>
              </div>
            </div>

            <div>
              <p className="flex items-center gap-1.5 text-white font-semibold">
                <span className="inline-block h-2 w-2 rounded-full bg-[#f28c28]" />
                <span>curl -H &quot;Accept: text/markdown&quot; app.promptally.dev/p/...</span>
              </p>
              <div className="mt-1 pl-3.5 text-[#c4c4cc] space-y-0.5">
                <p>
                  <span className="text-[#27c93f]">+</span> .claude/skills/fullstack/SKILL.md
                </p>
                <p>
                  <span className="text-[#27c93f]">+</span> .mcp.json{" "}
                  <span className="text-[#71717a]">(postgres-readonly)</span>
                </p>
                <p>
                  <span className="text-[#27c93f]">+</span> promptally.lock.json
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2 pt-1 text-[#d4d4d8]">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f28c28]" />
              <span>
                Installed 2 verified blueprints as zero-noise Markdown. Ready to build.
              </span>
            </div>

            <div className="border-t border-white/[0.08] pt-2 text-[#a1a1aa]">
              <span className="text-[#f28c28]">&gt;</span>{" "}
              <span className="inline-block h-3.5 w-1.5 align-middle bg-[#f28c28]/80 animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-[13px] text-[#7c7c85]">
        Real JSON-RPC 2.0 MCP &amp; <code className="font-mono text-[#5a5a62]">.md</code>{" "}
        Markdown twin output · 2 calls · 0 login walls for free blueprints
      </p>
    </div>
  );
}

