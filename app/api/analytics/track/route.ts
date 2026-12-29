import { NextRequest, NextResponse } from "next/server";
import { collection, addDoc, serverTimestamp } from "firebase/firestore/lite";
import { publicFirestore } from "@/lib/server/publicFirestore";

const MAX_PATH_LENGTH = 511; // Must be strictly < 512 to satisfy firestore.rules
const MAX_REFERRER_LENGTH = 511;
const MAX_BODY_BYTES = 4096;

const BOT_UA_PATTERN =
  /bot|crawl|spider|slurp|mediapartners|lighthouse|pagespeed|headlesschrome|puppeteer|playwright|phantomjs|selenium|webdriver|bingpreview|facebookexternalhit|twitterbot|linkedinbot|whatsapp|telegrambot|discordbot|gptbot|oai-searchbot|claudebot|anthropic-ai|perplexitybot|bytespider|ahrefsbot|semrushbot|mj12bot|dotbot|petalbot|yandex|baidu|duckduckbot|applebot|curl|wget|python-requests|httpclient|axios|node-fetch|go-http-client/i;

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function isAllowedOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // Same-origin fetch or keepalive without Origin header
  try {
    const parsed = new URL(origin);
    const host = parsed.hostname.toLowerCase();
    const reqHost = req.nextUrl.hostname.toLowerCase();
    if (host === reqHost) return true;
    if (host === "framecipher.info" || host === "www.framecipher.info") return true;
    if (host.endsWith(".netlify.app") || host === "localhost" || host === "127.0.0.1") return true;
    return false;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    if (!isAllowedOrigin(req)) {
      return NextResponse.json(
        { success: false, error: "Forbidden origin." },
        { status: 403, headers: { "Cache-Control": "no-store" } }
      );
    }

    const ua = req.headers.get("user-agent") || "";
    if (!ua || BOT_UA_PATTERN.test(ua)) {
      return NextResponse.json(
        { success: true, skipped: true },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    }

    const contentLength = Number(req.headers.get("content-length") || "0");
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { success: false, error: "Payload too large." },
        { status: 413, headers: { "Cache-Control": "no-store" } }
      );
    }

    const rawText = await req.text().catch(() => "");
    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { success: false, error: "Payload too large." },
        { status: 413, headers: { "Cache-Control": "no-store" } }
      );
    }

    let body: Record<string, unknown> = {};
    if (rawText) {
      try {
        const parsed = JSON.parse(rawText);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          body = parsed as Record<string, unknown>;
        }
      } catch {
        return NextResponse.json(
          { success: false, error: "Invalid JSON payload." },
          { status: 400, headers: { "Cache-Control": "no-store" } }
        );
      }
    }

    // Legacy cached tabs may still emit heartbeat pings; accept silently without writing Firestore.
    if (Boolean(body.isHeartbeat)) {
      return NextResponse.json(
        { success: true, ignored: true },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    const now = Date.now();
    const sessionId =
      cleanString(body.sessionId, 128) || `sess-${now}-${Math.random().toString(36).substring(2, 8)}`;
    const pathName = cleanString(body.path, MAX_PATH_LENGTH) || "/";
    if (!pathName.startsWith("/") || pathName.startsWith("/admin") || pathName.startsWith("/api")) {
      return NextResponse.json(
        { success: true, skipped: true },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    const isCalculation = Boolean(body.isCalculation);

    // Page-view analytics are handled by Google Analytics 4 (G-VCCWEYVH74).
    // Only persist high-value tool/calculator events to Firestore to protect the free Spark write quota.
    if (!isCalculation) {
      return NextResponse.json(
        { success: true, skipped: true, reason: "ga4_handled" },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    const device = cleanString(body.device, 32);
    const browser = cleanString(body.browser, 64);
    const os = cleanString(body.os, 64);
    const country = cleanString(body.country, 64);
    const countryCode = cleanString(body.countryCode, 8);
    const flag = cleanString(body.flag, 16);
    const referrer = cleanString(body.referrer, MAX_REFERRER_LENGTH);

    // Only include keys permitted by Firestore rules:
    // sessionId, path, device, browser, os, country, countryCode, flag, referrer,
    // isCalculation, timestamp
    const hit = {
      sessionId,
      path: pathName,
      device,
      browser,
      os,
      country,
      countryCode,
      flag,
      referrer,
      isCalculation,
    };

    try {
      await addDoc(collection(publicFirestore, "analytics_hits"), {
        ...hit,
        timestamp: serverTimestamp(),
      });
    } catch (error: any) {
      console.error("Analytics hit write failed:", error?.code || error?.message);
      return NextResponse.json(
        {
          success: false,
          error:
            error?.code === "permission-denied"
              ? "Firestore rules rejected the analytics write."
              : "Could not save the analytics visit.",
        },
        { status: 503, headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json(
      { success: true, sessionId, lastActive: now },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error: any) {
    console.error("Analytics track API error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to record the hit." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
