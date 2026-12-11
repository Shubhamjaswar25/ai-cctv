import crypto from "node:crypto";
import { getDb } from "@/db";
import { leads } from "@/db/schema";
import { and, count, eq, gte } from "drizzle-orm";

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

const globalForRateLimit = globalThis as typeof globalThis & {
  __cleanSphereLeadRateLimit?: Map<string, number[]>;
};

const memoryBuckets =
  globalForRateLimit.__cleanSphereLeadRateLimit ?? new Map<string, number[]>();

if (process.env.NODE_ENV !== "production") {
  globalForRateLimit.__cleanSphereLeadRateLimit = memoryBuckets;
}

export function getClientIp(headers: Headers): string {
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const cfIp = headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;
  return "127.0.0.1";
}

export function hashClientIp(ip: string): string {
  const salt = process.env.RATE_LIMIT_SALT || "cleansphere-ai-cctv-leads-v1";
  return crypto.createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
  remaining: number;
}

export async function checkLeadRateLimit(ipHash: string): Promise<RateLimitResult> {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;

  // Prune and check fast in-memory window first
  const existing = (memoryBuckets.get(ipHash) ?? []).filter((ts) => ts > windowStart);
  if (existing.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = existing[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + WINDOW_MS - now) / 1000));
    memoryBuckets.set(ipHash, existing);
    return { allowed: false, retryAfterSeconds, remaining: 0 };
  }

  // Also verify against PostgreSQL so limits hold across restarts / multiple workers
  try {
    const cutoffDate = new Date(windowStart);
    const rows = await getDb()
      .select({ total: count() })
      .from(leads)
      .where(and(eq(leads.ipHash, ipHash), gte(leads.createdAt, cutoffDate)));

    const dbCount = Number(rows[0]?.total ?? 0);
    if (dbCount >= MAX_REQUESTS_PER_WINDOW) {
      return {
        allowed: false,
        retryAfterSeconds: Math.ceil(WINDOW_MS / 1000),
        remaining: 0,
      };
    }

    const effectiveUsed = Math.max(existing.length, dbCount);
    existing.push(now);
    memoryBuckets.set(ipHash, existing);

    // Opportunistic map size bounding
    if (memoryBuckets.size > 2000) {
      for (const [key, timestamps] of memoryBuckets.entries()) {
        const fresh = timestamps.filter((ts) => ts > windowStart);
        if (fresh.length === 0) memoryBuckets.delete(key);
        else memoryBuckets.set(key, fresh);
      }
    }

    return {
      allowed: true,
      retryAfterSeconds: 0,
      remaining: Math.max(0, MAX_REQUESTS_PER_WINDOW - (effectiveUsed + 1)),
    };
  } catch {
    // If DB count temporarily fails, fall back strictly to in-memory counter
    existing.push(now);
    memoryBuckets.set(ipHash, existing);
    return {
      allowed: true,
      retryAfterSeconds: 0,
      remaining: Math.max(0, MAX_REQUESTS_PER_WINDOW - existing.length),
    };
  }
}
