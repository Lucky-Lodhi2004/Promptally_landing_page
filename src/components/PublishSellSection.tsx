"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Copy,
  Check,
  ArrowUpRight,
  Lock,
  Upload,
  BadgeDollarSign,
  ExternalLink,
} from "lucide-react";
import { SITE } from "@/lib/site";

const DEMO_GAME_PROMPT = `Build a 3D synthwave arcade drift racing game in Three.js + TypeScript ("Neon Ridge Drift") running at 60 FPS in the browser.

1. Visuals & Atmosphere
- Sunset coastal highway looping around a mountain ridge with an ocean horizon, silhouetted palm trees, glowing billboards, and a neon-lit futuristic skyline.
- Deep twilight sky shader transitioning from indigo zenith to magenta-peach sunset clouds, with additive bloom on headlights, brake trails, and checkpoint gates.
- Tunnel segment with overhead neon strips and dramatic exit light bloom.

2. Arcade Vehicle & Drift Physics
- Responsive 4-car race (player + 3 AI opponents following spline waypoints with rubber-banding).
- Handbrake / counter-steer drift controller with rear slip-angle physics, progressive drift multiplier (x1 -> x5), white volumetric tire-smoke particle trails, and speed lines above 160 KM/H.
- Boost gauge charged by sustained drifts; triggers FOV warp + exhaust flame burst.

3. Racing HUD & Telemetry
- Top-left: live rank badge (1ST/4) and lap counter (LAP 1/3).
- Top-center: millisecond lap timer, best lap split, and flashing CHECKPOINT delta (-4.18s).
- Bottom-left: closed-loop glowing cyan minimap with color-coded racer dots.
- Bottom-right: radial tachometer (KM/H), gear indicator, and boost arc.
- Floating right-side combo callout (+2,848 DRIFT x5) that banks into total score.`;

const DEMO_VARIABLES = [
  { name: "track_theme", value: "Coastal Sunset Synthwave" },
  { name: "engine", value: "Three.js + WebGL2" },
  { name: "opponents", value: "3 AI Spline Racers" },
];

export function PublishSellSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(DEMO_GAME_PROMPT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section id="publish" className="mx-auto max-w-5xl px-6 py-24">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff4e5] px-3.5 py-1 text-[12.5px] font-bold text-[#c6600a] border border-[#f4b56a]/60">
            <BadgeDollarSign className="h-3.5 w-3.5 text-[#f28c28]" />
            <span>Creator Workspace · Included with Pro ($1/mo)</span>
          </span>
          <h2 className="mt-4 text-[32px] sm:text-[40px] font-black leading-[1.12] tracking-[-0.03em] text-[#16161a]">
            Publish and sell your{" "}
            <span className="text-[#6b6b73]">custom artifacts</span>
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-[#6b6b73]">
            Package your best prompts, <code className="font-mono text-[14.5px] text-[#333338]">SKILL.md</code>{" "}
            bundles, game blueprints, or ComfyUI/n8n workflows. Upload an animated GIF
            preview so buyers see real results before unlocking your protected source.
          </p>
        </div>

        <a
          href={`${SITE.appUrl}/publish`}
          className="cta-pill-saffron inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-bold text-white"
        >
          <Upload className="h-4 w-4 text-[#ffaa3d]" />
          <span>Publish an Artifact</span>
          <span aria-hidden="true" className="text-[10px]">
            ▶
          </span>
        </a>
      </div>

      {/* Main 2-Column Showcase: 10s Game GIF Preview + Demo Game Prompt */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[1.02fr_0.98fr] lg:items-stretch">
        {/* Left: Visual GIF Preview Listing Card */}
        <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-black/[0.08] bg-white shadow-[0_14px_40px_rgba(0,0,0,0.06)]">
          <div>
            {/* Card Listing Header */}
            <div className="flex items-center justify-between gap-2 border-b border-black/[0.06] bg-[#fafafa] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-[#fff4e5] px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#c6600a] border border-[#f4b56a]/50">
                  Game Blueprint
                </span>
                <span className="rounded-md bg-[#18181b] px-2 py-0.5 text-[10.5px] font-bold text-white">
                  10s GIF Preview
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#fff4e5] px-2.5 py-0.5 text-[12px] font-bold text-[#d66f0f] border border-[#f4b56a]/60">
                <Lock className="h-3 w-3" />
                <span>Example Paid Listing</span>
              </span>
            </div>

            {/* 10-second Animated GIF */}
            <div className="relative bg-[#0c0a18]">
              <img
                src="/demo-game-artifact.gif"
                alt="10-second synthwave 3D drift racing game gameplay preview"
                width={554}
                height={360}
                className="block w-full aspect-[1108/720] object-cover"
              />
              <span className="absolute right-3 top-3 rounded-md bg-black/75 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-white backdrop-blur-sm">
                GIF · 10s LOOP
              </span>
            </div>

            {/* Listing Meta & Video Credit */}
            <div className="p-5 sm:p-6">
              <h3 className="text-[18px] font-bold text-[#16161a]">
                Neon Ridge Drift — 3D Synthwave Arcade Racer Prompt
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#6b6b73]">
                Attach a looping GIF or preview image so visitors immediately see what your
                prompt, shader, or agent skill generates. Source files and full prompt text
                stay server-side protected until unlocked.
              </p>

              {/* Highlight Chips */}
              <div className="mt-4 flex flex-wrap gap-2">
                {DEMO_VARIABLES.map((v) => (
                  <span
                    key={v.name}
                    className="rounded-lg border border-black/[0.08] bg-[#fafafa] px-2.5 py-1 font-mono text-[11.5px] text-[#4b4b4d]"
                  >
                    <span className="text-[#d66f0f]">{`{{${v.name}}}`}</span>: {v.value}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Proper Credit Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.06] bg-[#fafafa] px-5 py-3 text-[12px] text-[#6b6b73]">
            <span>
              Gameplay demo clip credit:{" "}
              <a
                href="https://x.com/majidmanzarpour/status/2064565389036540327?s=20"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#d66f0f] hover:underline"
              >
                <span>@majidmanzarpour on X</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </span>
            <span className="font-mono text-[11px] text-[#8a8a93]">
              WebGL · Three.js demo
            </span>
          </div>
        </div>

        {/* Right: Demo Game Blueprint Prompt Viewer */}
        <div className="flex flex-col overflow-hidden rounded-3xl border border-black/[0.1] bg-[#17171a] text-[#e4e4e7] shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
          {/* Terminal / Editor Top Bar */}
          <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#202024] px-4 py-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
              </div>
              <span className="truncate font-mono text-[12px] text-[#b4b4be]">
                neon-ridge-drift.prompt.md
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1 text-[12px] font-semibold text-white transition-colors hover:border-[#f4b56a]/60 hover:bg-white/[0.12]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#ffaa3d]" />
                  <span>Copied prompt</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#a1a1aa]" />
                  <span>Copy demo prompt</span>
                </>
              )}
            </button>
          </div>

          {/* Prompt Body */}
          <div className="flex-1 overflow-y-auto p-5">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#f28c28]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#ffaa3d] border border-[#f28c28]/30">
              <Sparkles className="h-3 w-3" />
              <span>Demo Blueprint Prompt</span>
            </div>
            <pre className="whitespace-pre-wrap break-words font-mono text-[12px] leading-[1.7] text-[#d4d4d8]">
              <code>{DEMO_GAME_PROMPT}</code>
            </pre>
          </div>

          {/* Bottom Creator Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#1e1e22] px-5 py-3.5 text-[12.5px]">
            <span className="text-[#a1a1aa]">
              Upload pasted text, single files, or full folder ZIPs.
            </span>
            <a
              href={`${SITE.appUrl}/publish`}
              className="inline-flex items-center gap-1 font-bold text-[#ffaa3d] hover:underline"
            >
              <span>Start publishing</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

