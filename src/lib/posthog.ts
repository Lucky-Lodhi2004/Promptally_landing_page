"use client";

import posthog from "posthog-js";

let initialized = false;

export function initPostHog(): boolean {
  if (typeof window === "undefined") return false;
  const apiKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!apiKey) return false;
  if (!initialized) {
    const rawHost = (process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com").replace(/\/$/, "");
    const uiHost = rawHost.replace(".i.posthog.com", ".posthog.com");
    const isUsCloud = rawHost.includes("us.i.posthog.com") || rawHost.includes("us.posthog.com");
    posthog.init(apiKey, {
      api_host: isUsCloud ? "/ingest" : rawHost,
      ui_host: uiHost,
      persistence: "localStorage+cookie",
      cross_subdomain_cookie: true,
      capture_pageview: false,
      capture_pageleave: true,
      disable_session_recording: true,
      person_profiles: "identified_only",
    });
    initialized = true;
  }
  return true;
}

export function captureEvent(event: string, properties?: Record<string, unknown>): void {
  if (!initPostHog()) return;
  posthog.capture(event, properties);
}

