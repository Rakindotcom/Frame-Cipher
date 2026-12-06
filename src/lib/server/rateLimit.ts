export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAt: number; // epoch seconds
  retryAfterSeconds: number;
}

interface RateLimitBucket {
  count: number;
  resetAtMs: number;
}

const MAX_BUCKETS = 5000;
const memoryStore = new Map<string, RateLimitBucket>();

function pruneMemoryStore(nowMs: number) {
  if (memoryStore.size < MAX_BUCKETS) return;
  for (const [k, v] of memoryStore.entries()) {
    if (v.resetAtMs <= nowMs) memoryStore.delete(k);
  }
  if (memoryStore.size >= MAX_BUCKETS) {
    const excess = memoryStore.size - Math.floor(MAX_BUCKETS * 0.75);
    let removed = 0;
    for (const k of memoryStore.keys()) {
      memoryStore.delete(k);
      removed += 1;
      if (removed >= excess) break;
    }
  }
}

/**
 * Distributed-capable sliding/fixed-window rate limiter.
 * Uses Upstash Redis REST API automatically when UPSTASH_REDIS_REST_URL and
 * UPSTASH_REDIS_REST_TOKEN are configured in Netlify environment variables;
 * otherwise falls back safely to a bounded per-instance in-memory window.
 */
export async function checkRateLimit(
  key: string,
  limit: number,
  windowSeconds: number
): Promise<RateLimitResult> {
  const nowMs = Date.now();
  const windowMs = windowSeconds * 1000;
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (upstashUrl && upstashToken) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 1500);
    try {
      const windowSlot = Math.floor(nowMs / windowMs);
      const redisKey = `fc:rl:${key}:${windowSlot}`;
      const resetAt = Math.ceil(((windowSlot + 1) * windowMs) / 1000);
      const res = await fetch(`${upstashUrl.replace(/\/$/, "")}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${upstashToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", redisKey],
          ["EXPIRE", redisKey, windowSeconds + 5],
        ]),
        cache: "no-store",
        signal: controller.signal,
      });
      if (res.ok) {
        const data = (await res.json()) as Array<{ result?: number }>;
        const count = Number(data?.[0]?.result || 1);
        const allowed = count <= limit;
        const remaining = Math.max(0, limit - count);
        const retryAfterSeconds = Math.max(1, resetAt - Math.floor(nowMs / 1000));
        return { allowed, limit, remaining, resetAt, retryAfterSeconds };
      }
    } catch {
      // Fall through to in-memory limiter if Redis times out or is transiently unreachable
    } finally {
      clearTimeout(timeout);
    }
  }

  pruneMemoryStore(nowMs);
  const existing = memoryStore.get(key);
  if (!existing || existing.resetAtMs <= nowMs) {
    const resetAtMs = nowMs + windowMs;
    memoryStore.set(key, { count: 1, resetAtMs });
    return {
      allowed: true,
      limit,
      remaining: Math.max(0, limit - 1),
      resetAt: Math.ceil(resetAtMs / 1000),
      retryAfterSeconds: windowSeconds,
    };
  }

  existing.count += 1;
  const allowed = existing.count <= limit;
  const remaining = Math.max(0, limit - existing.count);
  const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAtMs - nowMs) / 1000));
  return {
    allowed,
    limit,
    remaining,
    resetAt: Math.ceil(existing.resetAtMs / 1000),
    retryAfterSeconds,
  };
}

export function getClientIpFromHeaders(headers: Headers): string {
  const netlifyIp = headers.get("x-nf-client-connection-ip")?.trim();
  if (netlifyIp) return netlifyIp;
  const cfIp = headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded) return forwarded;
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}
