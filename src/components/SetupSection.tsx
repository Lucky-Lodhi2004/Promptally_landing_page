"use client";

import React, { useState } from "react";
import { Copy, Check, Terminal, Code2, Sparkles, Server } from "lucide-react";
import { SITE } from "@/lib/site";

const MCP_ENDPOINT = `${SITE.appUrl}/api/v1/mcp`;
const MCP_MANIFEST = `${SITE.appUrl}/.well-known/mcp.json`;
const OAUTH_METADATA = `${SITE.appUrl}/.well-known/oauth-protected-resource`;

type TabId = "mcp-json" | "claude-cli" | "agent-rules";

const CONFIG_TABS: { id: TabId; label: string; filename: string; code: string }[] = [
  {
    id: "mcp-json",
    label: "mcp.json",
    filename: ".mcp.json · Cursor / VS Code / Antigravity / Windsurf",
    code: `{
  "mcpServers": {
    "promptally": {
      "url": "${MCP_ENDPOINT}"
    }
  }
}`,
  },
  {
    id: "claude-cli",
    label: "Claude Code CLI",
    filename: "terminal · OAuth 2.1 Streamable HTTP MCP",
    code: `# Add Promptally's read-only MCP server (opens Google Sign-In OAuth consent)
claude mcp add --transport http promptally ${MCP_ENDPOINT}

# Verify public discovery manifest & OAuth resource metadata
curl -s ${MCP_MANIFEST}
curl -s ${OAUTH_METADATA}`,
  },
  {
    id: "agent-rules",
    label: "Agent Rules",
    filename: "CLAUDE.md / AGENTS.md",
    code: `Use Promptally as our blueprint registry for prompts, SKILL.md packages, and MCP configs.

- MCP endpoint: ${MCP_ENDPOINT} (JSON-RPC 2.0, OAuth 2.1 Google Sign-In)
- Tools: search_promptally, get_free_artifact, preview_marketplace_artifact
- Markdown twin (no auth for free): append .md to any ${SITE.appUrl}/p/<slug> URL
  or send Accept: text/markdown for zero-noise source.
- Full directory manifest: ${SITE.appUrl}/llms.txt`,
  },
];

const AGENTS = [
  { name: "Claude Code", file: ".mcp.json / CLAUDE.md", icon: Sparkles },
  { name: "Cursor", file: ".cursor/mcp.json", icon: Code2 },
  { name: "Codex / Antigravity", file: "mcp_config.json / AGENTS.md", icon: Terminal },
];

const MCP_TOOLS = [
  {
    name: "search_promptally",
    desc: "Search by keyword, modality (prompts, skills, mcp-configs, workflows, loops) or vendor.",
  },
  {
    name: "get_free_artifact",
    desc: "Fetch the full pre-filled text or source code of any free blueprint by slug.",
  },
  {
    name: "preview_marketplace_artifact",
    desc: "Inspect teaser, benchmark output, variables & checkout URL for paid listings.",
  },
];

export function SetupSection() {
  const [activeTab, setActiveTab] = useState<TabId>("mcp-json");
  const [copied, setCopied] = useState(false);

  const currentTab = CONFIG_TABS.find((t) => t.id === activeTab) || CONFIG_TABS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentTab.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored in unsupported environments
    }
  };

  return (
    <section id="setup" className="mx-auto max-w-5xl px-6 py-24">
      <div className="max-w-2xl">
        <h2 className="text-[32px] sm:text-[40px] font-black leading-[1.12] tracking-[-0.03em] text-[#16161a]">
          Connect via MCP{" "}
          <span className="text-[#6b6b73]">with one paste</span>
        </h2>
        <p className="mt-3 text-[16px] leading-relaxed text-[#6b6b73]">
          Drop Promptally&apos;s Streamable HTTP MCP config into Cursor, Claude Code, VS Code,
          Windsurf, or Antigravity — connect in one click with OAuth 2.1 Google Sign-In
          (no manual API keys required).
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1.28fr_0.92fr] lg:items-start">
        {/* Left Dark Code Card with Exact MCP Config Tabs */}
        <div className="overflow-hidden rounded-2xl border border-black/[0.1] bg-[#17171a] text-[#e4e4e7] shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
          {/* Header with traffic lights + tabs + copy button */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#202024] px-4 py-2.5">
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
              </div>

              <div className="flex items-center gap-1 rounded-lg bg-black/30 p-0.5">
                {CONFIG_TABS.map((tab) => {
                  const active = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(tab.id);
                        setCopied(false);
                      }}
                      className={`rounded-md px-2.5 py-1 text-[11.5px] font-bold transition-colors ${
                        active
                          ? "bg-[#f28c28] text-white"
                          : "text-[#a1a1aa] hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1 text-[12px] font-semibold text-white transition-colors hover:border-[#f4b56a]/60 hover:bg-white/[0.12]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#ffaa3d]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#a1a1aa]" />
                  <span>Copy config</span>
                </>
              )}
            </button>
          </div>

          <div className="border-b border-white/[0.06] bg-[#1a1a1e] px-5 py-2 font-mono text-[11px] text-[#8a8a93]">
            {currentTab.filename}
          </div>

          <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-[1.75] text-[#e4e4e7]">
            <code>{currentTab.code}</code>
          </pre>

          {/* Exposed MCP Tools Footer */}
          <div className="border-t border-white/[0.08] bg-[#1c1c20] px-5 py-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#f4b56a]">
              Exposed MCP Tools (Read-Only · OAuth 2.1)
            </p>
            <ul className="mt-2.5 space-y-1.5 text-[12px] text-[#b4b4be]">
              {MCP_TOOLS.map((tool) => (
                <li key={tool.name} className="flex flex-col sm:flex-row sm:gap-2">
                  <code className="shrink-0 font-mono font-semibold text-white">
                    {tool.name}
                  </code>
                  <span className="text-[#8e8e98]">— {tool.desc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Endpoint Summary + Compatible Agents Table */}
        <div className="space-y-6 pt-1">
          <div className="rounded-2xl border border-black/[0.08] bg-white p-5 shadow-[0_6px_24px_rgba(0,0,0,0.03)]">
            <div className="flex items-center gap-2 text-[13px] font-bold text-[#16161a]">
              <Server className="h-4 w-4 text-[#f28c28]" />
              <span>Connection Details</span>
            </div>
            <dl className="mt-3 space-y-2.5 text-[13px]">
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-wider text-[#8a8a93]">
                  Streamable HTTP Endpoint
                </dt>
                <dd className="mt-0.5 break-all font-mono text-[12.5px] font-semibold text-[#d66f0f]">
                  {MCP_ENDPOINT}
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-[#8a8a93]">
                    Protocol
                  </dt>
                  <dd className="mt-0.5 font-mono text-[12px] text-[#222226]">
                    JSON-RPC 2.0 (2025-03-26)
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-[#8a8a93]">
                    Auth Required
                  </dt>
                  <dd className="mt-0.5 font-mono text-[12px] text-[#222226]">
                    OAuth 2.1 (Google Sign-In)
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {AGENTS.map((agent) => {
              const Icon = agent.icon;
              return (
                <div
                  key={agent.name}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fff4e5] text-[#d66f0f]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-[14.5px] font-bold text-[#16161a]">
                      {agent.name}
                    </span>
                  </div>
                  <code className="font-mono text-[12px] text-[#7c7c85]">
                    {agent.file}
                  </code>
                </div>
              );
            })}
          </div>

          <p className="text-[13.5px] text-[#6b6b73]">
            Are you an agent? Read{" "}
            <a
              href={`${SITE.appUrl}/llms.txt`}
              className="font-mono font-semibold text-[#d66f0f] underline decoration-[#f4b56a] underline-offset-4 hover:text-[#b2550b]"
            >
              /llms.txt
            </a>{" "}
            or{" "}
            <a
              href={MCP_MANIFEST}
              className="font-mono font-semibold text-[#d66f0f] underline decoration-[#f4b56a] underline-offset-4 hover:text-[#b2550b]"
            >
              /.well-known/mcp.json
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
