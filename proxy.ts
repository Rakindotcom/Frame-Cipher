import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE, readSessionValue, verifyFirebaseIdToken } from "@/lib/admin/token";
import { checkRateLimit, getClientIpFromHeaders } from "@/lib/server/rateLimit";

const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

// GET on these is deliberately reachable without a session for public reads.
// A full read (drafts included) requires `?scope=all`, which each route re-checks
// against the admin session cookie.
const PUBLIC_API_READS = new Set(["/api/blog", "/api/authors", "/api/categories"]);
const PUBLIC_API_ALL_METHODS = new Set(["/api/auth/admin-session", "/api/analytics/track"]);
const PUBLIC_API_POSTS = new Set(["/api/inquiries"]);

function withNoIndex(response: NextResponse): NextResponse {
  response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive, nocache");
  return response;
}

function unauthorized() {
  return NextResponse.json(
    { success: false, error: "Administrator authentication required." },
    { status: 401, headers: { "Cache-Control": "private, no-store" } }
  );
}

function tooManyRequests(retryAfterSeconds: number, limit: number, resetAt: number) {
  return NextResponse.json(
    { success: false, error: "Too many requests. Please try again shortly." },
    {
      status: 429,
      headers: {
        "Cache-Control": "no-store",
        "Retry-After": String(retryAfterSeconds),
        "X-RateLimit-Limit": String(limit),
        "X-RateLimit-Remaining": "0",
        "X-RateLimit-Reset": String(resetAt),
      },
    }
  );
}

function ratePolicyFor(pathname: string, method: string): { bucket: string; limit: number; windowSeconds: number } | null {
  if (pathname === "/api/analytics/track" && method === "POST") {
    return { bucket: "analytics-track", limit: 60, windowSeconds: 60 };
  }
  if (pathname === "/api/inquiries" && method === "POST") {
    return { bucket: "inquiries-post", limit: 8, windowSeconds: 15 * 60 };
  }
  if (pathname === "/api/auth/admin-session" && method === "POST") {
    return { bucket: "admin-session-post", limit: 20, windowSeconds: 15 * 60 };
  }
  if (PUBLIC_API_READS.has(pathname) && method === "GET") {
    return { bucket: "public-api-read", limit: 120, windowSeconds: 60 };
  }
  return null;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isApi = pathname.startsWith("/api");

  if (isApi) {
    const policy = ratePolicyFor(pathname, request.method);
    if (policy) {
      const ip = getClientIpFromHeaders(request.headers);
      const rl = await checkRateLimit(`${policy.bucket}:${ip}`, policy.limit, policy.windowSeconds);
      if (!rl.allowed) {
        return withNoIndex(tooManyRequests(rl.retryAfterSeconds, rl.limit, rl.resetAt));
      }
    }

    const isFullyPublic = PUBLIC_API_ALL_METHODS.has(pathname);
    const isPublicRead = PUBLIC_API_READS.has(pathname) && !MUTATING_METHODS.has(request.method);
    const isPublicPost = PUBLIC_API_POSTS.has(pathname) && request.method === "POST";
    if (isFullyPublic || isPublicRead || isPublicPost) {
      return withNoIndex(NextResponse.next());
    }
  }

  let identity = await readSessionValue(request.cookies.get(SESSION_COOKIE)?.value);
  if (!identity && isApi) {
    const authHeader = request.headers.get("authorization") || "";
    if (authHeader.startsWith("Bearer ")) {
      const verified = await verifyFirebaseIdToken(authHeader.slice(7).trim());
      if (verified.success && verified.identity) {
        identity = verified.identity;
      }
    }
  }
  if (identity) {
    const res = withNoIndex(NextResponse.next());
    res.headers.set("Cache-Control", "private, no-store");
    res.headers.set("CDN-Cache-Control", "private, no-store");
    return res;
  }

  if (isApi) {
    return withNoIndex(unauthorized());
  }

  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/admin/login";
    loginUrl.search = "";
    if (pathname !== "/admin") loginUrl.searchParams.set("next", pathname);
    return withNoIndex(NextResponse.redirect(loginUrl));
  }

  return withNoIndex(NextResponse.next());
}

export const config = {
  matcher: ["/admin/:path*", "/api/:path*"],
};
