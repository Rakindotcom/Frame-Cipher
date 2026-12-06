"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { detectBrowser, detectDevice, detectOS, detectCountry } from "@/lib/analytics/telemetry";

const SESSION_KEY = "framecipher_session_v2";
const TRACKED_PATHS_KEY = "framecipher_tracked_paths_v1";
const SESSION_TTL_MS = 30 * 60 * 1000; // 30-minute sliding session expiration
const PATH_DEDUP_MS = 30 * 60 * 1000; // 30-minute per-path deduplication

const BOT_UA_PATTERN =
  /bot|crawl|spider|slurp|mediapartners|lighthouse|pagespeed|headlesschrome|puppeteer|playwright|phantomjs|selenium|webdriver|bingpreview|facebookexternalhit|twitterbot|linkedinbot|whatsapp|telegrambot|discordbot|gptbot|oai-searchbot|claudebot|anthropic-ai|perplexitybot|bytespider|ahrefsbot|semrushbot|mj12bot|dotbot|petalbot|yandex|baidu|duckduckbot|applebot|curl|wget|python-requests|httpclient|axios|node-fetch|go-http-client/i;

function isAutomatedBrowser(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") return true;
  if (navigator.webdriver) return true;
  const ua = navigator.userAgent || "";
  if (!ua || BOT_UA_PATTERN.test(ua)) return true;
  return false;
}

function getOrCreateSessionId(now: number): string {
  if (typeof window === "undefined") return "sess-init";
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { id?: string; lastSeen?: number };
      if (parsed?.id && typeof parsed.lastSeen === "number" && now - parsed.lastSeen < SESSION_TTL_MS) {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify({ id: parsed.id, lastSeen: now }));
        return parsed.id;
      }
    }
    const id = `sess-${now}-${Math.random().toString(36).substring(2, 8)}`;
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ id, lastSeen: now }));
    return id;
  } catch {
    return `sess-${now}-${Math.random().toString(36).substring(2, 8)}`;
  }
}

function shouldTrackPath(sessionId: string, pathname: string, now: number): boolean {
  try {
    const raw = sessionStorage.getItem(TRACKED_PATHS_KEY);
    const map: Record<string, number> = raw ? JSON.parse(raw) : {};
    const key = `${sessionId}:${pathname}`;
    const lastTracked = map[key];
    if (typeof lastTracked === "number" && now - lastTracked < PATH_DEDUP_MS) {
      return false;
    }

    // Prune expired entries to keep sessionStorage bounded
    const next: Record<string, number> = {};
    for (const [entryKey, ts] of Object.entries(map)) {
      if (typeof ts === "number" && now - ts < PATH_DEDUP_MS) {
        next[entryKey] = ts;
      }
    }
    next[key] = now;
    sessionStorage.setItem(TRACKED_PATHS_KEY, JSON.stringify(next));
    return true;
  } catch {
    return true;
  }
}

export function AnalyticsTracker() {
  const pathname = usePathname();
  const initialPathSentRef = useRef(false);

  useEffect(() => {
    // Never track admin panel views or API routes as public visitor hits
    if (!pathname || pathname.startsWith("/admin") || pathname.startsWith("/api")) {
      return;
    }

    // 1. Dispatch Google Analytics page_view ONLY on SPA route changes.
    // The initial page load is already recorded by gtag('config', 'G-VCCWEYVH74') in app/layout.jsx.
    if (initialPathSentRef.current) {
      if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
        try {
          (window as any).gtag("event", "page_view", {
            page_path: pathname,
            page_location: window.location.href,
            page_title: document.title,
          });
        } catch {}
      }
    } else {
      initialPathSentRef.current = true;
    }

    // 2. Skip automated browsers/crawlers for custom serverless analytics
    if (isAutomatedBrowser()) {
      return;
    }

    const now = Date.now();
    const sessionId = getOrCreateSessionId(now);
    if (!shouldTrackPath(sessionId, pathname, now)) {
      return;
    }

    const countryInfo = detectCountry();
    const payload = {
      path: pathname,
      referrer: typeof document !== "undefined" ? document.referrer || "direct" : "direct",
      sessionId,
      browser: detectBrowser(),
      device: detectDevice(),
      os: detectOS(),
      country: countryInfo.country,
      countryCode: countryInfo.code,
      flag: countryInfo.flag,
    };

    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  }, [pathname]);

  return null;
}
