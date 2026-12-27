import "server-only";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { BlogPostItem } from "@/types/blog";
import { isLegacyDemoPost } from "./getBlogPosts";
import { resolvePostReadTime } from "./readTime";
import { collection, doc, getDoc, getDocs, limit, query, where } from "firebase/firestore/lite";
import { publicFirestore } from "@/lib/server/publicFirestore";

export const PUBLIC_BLOG_POSTS_TAG = "public-blog-posts";
export const PUBLIC_BLOG_CATEGORIES_TAG = "public-blog-categories";
export const PUBLIC_CONTENT_TTL = 30 * 60; // 30 minutes
export const PUBLIC_POST_TTL = 60 * 60; // 1 hour for individual articles

const COLLECTION = "blog_posts";
const CATEGORIES_COLLECTION = "categories";
const SUMMARY_SHARD_SIZE = 400; // ~220 KB max per cache entry, never near Next.js 2 MB limit
const REST_TIMEOUT_MS = 8000;

export function blogPostTag(slug: string): string {
  return `public-blog-post:${normalizeSlugKey(slug)}`;
}

export function normalizeSlugKey(slug: string): string {
  try {
    return decodeURIComponent(String(slug || "")).trim().toLowerCase();
  } catch {
    return String(slug || "").trim().toLowerCase();
  }
}

export interface BlogPostSummary {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  metaDescription?: string;
  category: string;
  categories: string[];
  author: string;
  authorRole?: string;
  authorImage?: string;
  featuredImage: {
    url: string;
    alt: string;
    hasAlt: boolean;
  };
  publishDate: string;
  updatedAt?: string;
  wordCount?: number;
  readTime: string;
  views: number;
  isFeatured: boolean;
  status: "published" | "draft" | "scheduled";
  visibility: "public" | "private" | "password";
  tags: string[];
  seoTitle?: string;
  focusKeyword?: string;
}

export interface BlogSitemapRecord {
  slug: string;
  publishDate: string;
  updatedAt?: string;
  category: string;
  categories: string[];
}

export interface PaginatedBlogSummaries {
  items: BlogPostSummary[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

const SUMMARY_SELECT_FIELDS = [
  "id",
  "slug",
  "title",
  "excerpt",
  "metaDescription",
  "category",
  "categories",
  "author",
  "authorRole",
  "authorImage",
  "featuredImage",
  "publishDate",
  "updatedAt",
  "createdAt",
  "wordCount",
  "readTime",
  "views",
  "isFeatured",
  "status",
  "visibility",
  "tags",
  "seoTitle",
  "focusKeyword",
];

function getProjectId(): string {
  return (
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ||
    publicFirestore.app.options.projectId ||
    "framecipherweb"
  );
}

function getFirestoreRestBaseUrl(): string {
  const projectId = getProjectId();
  const emulatorHost = process.env.FIRESTORE_EMULATOR_HOST?.trim();
  if (emulatorHost) {
    const cleanHost = emulatorHost.replace(/^https?:\/\//, "");
    return `http://${cleanHost}/v1/projects/${projectId}/databases/(default)/documents`;
  }
  return `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents`;
}

function decodeFirestoreValue(val: any): any {
  if (!val || typeof val !== "object") return undefined;
  if ("stringValue" in val) return val.stringValue;
  if ("integerValue" in val) return Number(val.integerValue);
  if ("doubleValue" in val) return Number(val.doubleValue);
  if ("booleanValue" in val) return Boolean(val.booleanValue);
  if ("nullValue" in val) return null;
  if ("timestampValue" in val) return val.timestampValue;
  if ("arrayValue" in val) {
    const arr = val.arrayValue?.values;
    return Array.isArray(arr) ? arr.map(decodeFirestoreValue) : [];
  }
  if ("mapValue" in val) {
    const fields = val.mapValue?.fields || {};
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = decodeFirestoreValue(v);
    }
    return out;
  }
  return undefined;
}

function decodeFirestoreDoc(docObj: any): { id: string; data: Record<string, any> } | null {
  if (!docObj || typeof docObj !== "object" || !docObj.name) return null;
  const parts = String(docObj.name).split("/");
  const id = parts[parts.length - 1] || "";
  const fields = docObj.fields || {};
  const data: Record<string, any> = {};
  for (const [k, v] of Object.entries(fields)) {
    data[k] = decodeFirestoreValue(v);
  }
  return { id, data };
}

function toIsoDate(value: unknown): string | undefined {
  if (!value) return undefined;
  if (typeof value === "string") {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
  }
  if (typeof value === "number" && Number.isFinite(value)) {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
  }
  if (typeof value === "object" && value !== null) {
    const maybe = value as { toDate?: () => Date; seconds?: number };
    if (typeof maybe.toDate === "function") {
      try {
        return maybe.toDate().toISOString();
      } catch {
        return undefined;
      }
    }
    if (typeof maybe.seconds === "number") {
      return new Date(maybe.seconds * 1000).toISOString();
    }
  }
  return undefined;
}

function clampWords(text: string, maxWords: number, maxChars: number): string {
  const clean = String(text || "")
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!clean) return "";
  const words = clean.split(" ").filter(Boolean);
  const sliced = words.length > maxWords ? `${words.slice(0, maxWords).join(" ")}...` : clean;
  return sliced.length > maxChars ? `${sliced.slice(0, maxChars - 1).trim()}…` : sliced;
}

export function isPubliclyVisiblePost(post: Partial<BlogPostItem> | null | undefined): boolean {
  if (!post) return false;
  if (isLegacyDemoPost(post as any)) return false;
  return post.status === "published" && post.visibility === "public";
}

export function normalizePublicPost(raw: Record<string, any>, id: string): BlogPostItem {
  const { id: _ignored, postPassword: _pw, updatedAt, createdAt, ...rest } = raw;
  const featuredImage =
    rest.featuredImage && typeof rest.featuredImage === "object"
      ? {
          url: String(rest.featuredImage.url || ""),
          alt: String(rest.featuredImage.alt || ""),
          hasAlt: Boolean(rest.featuredImage.hasAlt || rest.featuredImage.alt),
        }
      : { url: "", alt: "", hasAlt: false };

  const normalized: any = {
    ...rest,
    id: String(rest.id || id),
    slug: String(rest.slug || id),
    title: String(rest.title || ""),
    featuredImage,
    tags: Array.isArray(rest.tags) ? rest.tags.filter((t: unknown) => typeof t === "string") : [],
    categories:
      Array.isArray(rest.categories) && rest.categories.length > 0
        ? rest.categories.filter((c: unknown) => typeof c === "string" && c.trim())
        : [rest.category || "Growth Marketing"],
    category: String(rest.category || "Growth Marketing"),
    status: (rest.status as "published" | "draft" | "scheduled") || "published",
    isFeatured: Boolean(rest.isFeatured),
    author: String(rest.author || "FrameCipher"),
    authorRole: typeof rest.authorRole === "string" ? rest.authorRole : "",
    authorImage: typeof rest.authorImage === "string" ? rest.authorImage : "",
    visibility: rest.visibility || "public",
    publishDate: String(rest.publishDate || ""),
    views: Number(rest.views) || 0,
  };

  const { wordCount, readTime } = resolvePostReadTime(rest);
  if (wordCount > 0) normalized.wordCount = wordCount;
  normalized.readTime = readTime;

  const isoUpdated = toIsoDate(updatedAt);
  const isoCreated = toIsoDate(createdAt);
  if (isoUpdated) normalized.updatedAt = isoUpdated;
  if (isoCreated) normalized.createdAt = isoCreated;

  return normalized as BlogPostItem;
}

export function toBlogPostSummary(
  post: Partial<BlogPostItem> & { id?: string; updatedAt?: unknown; readTime?: string }
): BlogPostSummary {
  const title = String(post.title || "").trim();
  const metaDesc = clampWords(String(post.metaDescription || ""), 45, 280);
  const rawExcerpt = clampWords(String(post.excerpt || ""), 45, 280);

  const isExcerptTrivial =
    !rawExcerpt ||
    rawExcerpt.toLowerCase() === title.toLowerCase() ||
    rawExcerpt.split(/\s+/).length < 10;

  let excerpt = rawExcerpt;
  if (isExcerptTrivial && metaDesc) {
    excerpt = metaDesc;
  } else if (isExcerptTrivial && typeof post.content === "string" && post.content.trim()) {
    excerpt = clampWords(post.content, 28, 240);
  }

  const featuredImage =
    post.featuredImage && typeof post.featuredImage === "object"
      ? {
          url: String(post.featuredImage.url || ""),
          alt: String(post.featuredImage.alt || ""),
          hasAlt: Boolean(post.featuredImage.hasAlt || post.featuredImage.alt),
        }
      : { url: "", alt: "", hasAlt: false };

  const category = String(post.category || "Growth Marketing");
  const categories =
    Array.isArray(post.categories) && post.categories.length > 0
      ? post.categories.filter((c): c is string => typeof c === "string" && Boolean(c.trim())).slice(0, 8)
      : [category];

  const { wordCount, readTime } = resolvePostReadTime(post);

  return {
    id: String(post.id || post.slug || ""),
    slug: String(post.slug || post.id || ""),
    title,
    excerpt,
    ...(metaDesc ? { metaDescription: metaDesc } : {}),
    category,
    categories,
    author: String(post.author || "FrameCipher"),
    ...(post.authorRole ? { authorRole: String(post.authorRole) } : {}),
    ...(post.authorImage ? { authorImage: String(post.authorImage) } : {}),
    featuredImage,
    publishDate: String(post.publishDate || ""),
    ...(toIsoDate(post.updatedAt) ? { updatedAt: toIsoDate(post.updatedAt) } : {}),
    ...(wordCount > 0 ? { wordCount } : {}),
    readTime,
    views: Number(post.views) || 0,
    isFeatured: Boolean(post.isFeatured),
    status: (post.status as "published" | "draft" | "scheduled") || "published",
    visibility: (post.visibility as "public" | "private" | "password") || "public",
    tags: Array.isArray(post.tags)
      ? post.tags.filter((t): t is string => typeof t === "string" && Boolean(t.trim())).slice(0, 10)
      : [],
    ...(post.seoTitle ? { seoTitle: String(post.seoTitle).slice(0, 180) } : {}),
    ...(post.focusKeyword ? { focusKeyword: String(post.focusKeyword).slice(0, 120) } : {}),
  };
}

export function sortSummariesByLatest(a: { publishDate?: string; id?: string }, b: { publishDate?: string; id?: string }): number {
  const timeA = new Date(a.publishDate || 0).getTime();
  const timeB = new Date(b.publishDate || 0).getTime();
  if (timeA !== timeB) return timeB - timeA;
  return String(b.id || "").localeCompare(String(a.id || ""));
}

async function fetchWithTimeout(url: string, init: RequestInit, timeoutMs = REST_TIMEOUT_MS): Promise<Response> {
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, { ...init, signal: controller.signal, cache: "no-store" });
      if (response.status >= 500 && attempt === 0) {
        await new Promise((resolve) => setTimeout(resolve, 350));
        continue;
      }
      return response;
    } catch (error) {
      lastError = error;
      if (attempt === 0) {
        await new Promise((resolve) => setTimeout(resolve, 350));
        continue;
      }
      throw error;
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastError;
}

/**
 * Queries Firestore via REST v1 with server-side `select.fields` projection so
 * full article HTML bodies, blocks, and FAQs are NEVER transmitted for listing,
 * homepage, author, category, or sitemap queries.
 */
async function queryProjectedPublicBlogSummariesFromRest(): Promise<BlogPostSummary[]> {
  const baseUrl = getFirestoreRestBaseUrl();
  const res = await fetchWithTimeout(`${baseUrl}:runQuery`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: COLLECTION }],
        where: {
          compositeFilter: {
            op: "AND",
            filters: [
              {
                fieldFilter: {
                  field: { fieldPath: "status" },
                  op: "EQUAL",
                  value: { stringValue: "published" },
                },
              },
              {
                fieldFilter: {
                  field: { fieldPath: "visibility" },
                  op: "EQUAL",
                  value: { stringValue: "public" },
                },
              },
            ],
          },
        },
        select: {
          fields: SUMMARY_SELECT_FIELDS.map((fieldPath) => ({ fieldPath })),
        },
      },
    }),
  });

  if (!res.ok) {
    throw new Error(`Firestore projected summaries query failed with HTTP ${res.status}`);
  }

  const rows = (await res.json()) as any[];
  const summaries: BlogPostSummary[] = [];
  for (const row of rows) {
    const decoded = decodeFirestoreDoc(row?.document);
    if (!decoded) continue;
    const normalized = normalizePublicPost(decoded.data, decoded.id);
    if (!isPubliclyVisiblePost(normalized)) continue;
    summaries.push(toBlogPostSummary(normalized));
  }

  return summaries.sort(sortSummariesByLatest);
}

/** Fallback using Firestore Lite SDK (still projects immediately before caching). */
async function queryPublicBlogSummariesFallback(): Promise<BlogPostSummary[]> {
  const snapshot = await getDocs(
    query(
      collection(publicFirestore, COLLECTION),
      where("status", "==", "published"),
      where("visibility", "==", "public")
    )
  );
  return snapshot.docs
    .map((entry) => normalizePublicPost(entry.data(), entry.id))
    .filter(isPubliclyVisiblePost)
    .map(toBlogPostSummary)
    .sort(sortSummariesByLatest);
}

/**
 * Per-request deduplicated loader so cold-filling multiple summary shards
 * never runs more than one Firestore projected query per request.
 */
const loadProjectedSummariesOnce = cache(async (): Promise<BlogPostSummary[]> => {
  try {
    return await queryProjectedPublicBlogSummariesFromRest();
  } catch (restErr) {
    console.warn("Projected REST blog summaries read failed, trying Firestore Lite:", restErr);
    return await queryPublicBlogSummariesFallback();
  }
});

function extractCategoriesFromSummaries(items: Array<{ category?: string; categories?: string[] }>): string[] {
  const categories = new Set<string>();
  for (const post of items) {
    for (const c of [post.category, ...(post.categories || [])]) {
      if (typeof c === "string" && c.trim()) categories.add(c.trim());
    }
  }
  return [...categories];
}

function isProductionCacheEnabled(): boolean {
  return process.env.NODE_ENV === "production" && !process.env.FIRESTORE_EMULATOR_HOST;
}

const readCachedSummaryManifest = unstable_cache(
  async () => {
    const all = await loadProjectedSummariesOnce();
    return {
      total: all.length,
      shardCount: Math.max(1, Math.ceil(all.length / SUMMARY_SHARD_SIZE)),
      categories: extractCategoriesFromSummaries(all),
    };
  },
  ["public-blog-summary-manifest", getProjectId()],
  { tags: [PUBLIC_BLOG_POSTS_TAG], revalidate: PUBLIC_CONTENT_TTL }
);

function readCachedSummaryShard(shardIndex: number) {
  return unstable_cache(
    async () => {
      const all = await loadProjectedSummariesOnce();
      const start = shardIndex * SUMMARY_SHARD_SIZE;
      return all.slice(start, start + SUMMARY_SHARD_SIZE);
    },
    ["public-blog-summary-shard", getProjectId(), String(shardIndex)],
    { tags: [PUBLIC_BLOG_POSTS_TAG], revalidate: PUBLIC_CONTENT_TTL }
  )();
}

/**
 * Returns all published public blog summaries across bounded 400-item shards.
 * No single Data Cache entry ever approaches Next.js' 2 MB limit, even at 10,000+ posts.
 */
export const getPublicBlogSummaries = cache(async (): Promise<BlogPostSummary[]> => {
  if (!isProductionCacheEnabled()) {
    return await loadProjectedSummariesOnce();
  }

  const manifest = await readCachedSummaryManifest();
  if (manifest.total === 0) return [];
  if (manifest.shardCount === 1) {
    return await readCachedSummaryShard(0);
  }

  const shardIndices = Array.from({ length: manifest.shardCount }, (_, i) => i);
  const shards = await Promise.all(shardIndices.map((idx) => readCachedSummaryShard(idx)));
  return shards.flat();
});

/**
 * Lightweight, independently cached latest-N summaries for the homepage (`/`).
 * Typical payload size: ~2 KB for 3 articles.
 */
export const getLatestPublicBlogSummaries = cache(async (count = 3): Promise<BlogPostSummary[]> => {
  const safeCount = Math.max(1, Math.min(24, Math.floor(count)));
  if (!isProductionCacheEnabled()) {
    const all = await loadProjectedSummariesOnce();
    return all.slice(0, safeCount);
  }

  return await unstable_cache(
    async () => {
      const all = await loadProjectedSummariesOnce();
      return all.slice(0, safeCount);
    },
    ["public-blog-latest", getProjectId(), String(safeCount)],
    { tags: [PUBLIC_BLOG_POSTS_TAG], revalidate: PUBLIC_CONTENT_TTL }
  )();
});

/**
 * Paginated summary helper for blog listing & public API.
 */
export async function getPublicBlogSummariesPage(options: {
  page?: number;
  pageSize?: number;
  category?: string;
  search?: string;
} = {}): Promise<PaginatedBlogSummaries> {
  const pageSize = Math.max(1, Math.min(100, Math.floor(options.pageSize || 12)));
  const requestedPage = Math.max(1, Math.floor(options.page || 1));

  let items = await getPublicBlogSummaries();

  if (options.category && options.category !== "All Articles") {
    const target = options.category.trim().toLowerCase();
    items = items.filter(
      (p) =>
        p.category.toLowerCase().trim() === target ||
        (p.categories || []).some((c) => c.toLowerCase().trim() === target)
    );
  }

  if (options.search && options.search.trim()) {
    const q = options.search.trim().toLowerCase();
    items = items.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q))
    );
  }

  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(requestedPage, totalPages);
  const start = (page - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    total,
    page,
    pageSize,
    totalPages,
  };
}

/**
 * Ultra-compact sitemap records (~90 bytes/post). Throws on transient DB failure
 * so sitemap route handlers never cache an empty sitemap!
 */
export const getPublicBlogSitemapEntries = cache(async (): Promise<BlogSitemapRecord[]> => {
  const summaries = await getPublicBlogSummaries();
  return summaries.map((p) => ({
    slug: p.slug,
    publishDate: p.publishDate,
    ...(p.updatedAt ? { updatedAt: p.updatedAt } : {}),
    category: p.category,
    categories: p.categories,
  }));
});

/**
 * Fetches a single published public article by slug (1 Firestore read, zero full-collection scan!).
 * Supports both `where(slug == ...)` and direct doc-ID lookup for legacy ID-keyed posts.
 */
async function readSinglePublicBlogPostBySlug(rawSlug: string): Promise<BlogPostItem | null> {
  const trimmed = String(rawSlug || "").trim();
  const normalized = normalizeSlugKey(trimmed);
  if (!normalized) return null;

  const baseUrl = getFirestoreRestBaseUrl();

  // 1. Targeted REST query by slug + published + public (limit 1)
  try {
    const res = await fetchWithTimeout(`${baseUrl}:runQuery`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: COLLECTION }],
          where: {
            compositeFilter: {
              op: "AND",
              filters: [
                {
                  fieldFilter: {
                    field: { fieldPath: "slug" },
                    op: "EQUAL",
                    value: { stringValue: normalized },
                  },
                },
                {
                  fieldFilter: {
                    field: { fieldPath: "status" },
                    op: "EQUAL",
                    value: { stringValue: "published" },
                  },
                },
                {
                  fieldFilter: {
                    field: { fieldPath: "visibility" },
                    op: "EQUAL",
                    value: { stringValue: "public" },
                  },
                },
              ],
            },
          },
          limit: 1,
        },
      }),
    });

    if (res.ok) {
      const rows = (await res.json()) as any[];
      const decoded = decodeFirestoreDoc(rows?.[0]?.document);
      if (decoded) {
        const post = normalizePublicPost(decoded.data, decoded.id);
        if (isPubliclyVisiblePost(post)) return post;
      }
    }

    // 2. Fallback: direct document lookup if doc ID equals slug (or raw slug has different casing)
    const directRes = await fetchWithTimeout(
      `${baseUrl}/${COLLECTION}/${encodeURIComponent(trimmed)}`,
      { method: "GET" }
    );
    if (directRes.ok) {
      const decoded = decodeFirestoreDoc(await directRes.json());
      if (decoded) {
        const post = normalizePublicPost(decoded.data, decoded.id);
        if (isPubliclyVisiblePost(post)) return post;
      }
    }

    return null;
  } catch (restErr) {
    console.warn(`REST single-post read failed for '${normalized}', trying Firestore Lite:`, restErr);
  }

  // Fallback via Firestore Lite SDK (still 1 targeted query, never full collection!)
  const snap = await getDocs(
    query(
      collection(publicFirestore, COLLECTION),
      where("slug", "==", normalized),
      where("status", "==", "published"),
      where("visibility", "==", "public"),
      limit(1)
    )
  );
  if (!snap.empty) {
    const first = snap.docs[0];
    const post = normalizePublicPost(first.data(), first.id);
    if (isPubliclyVisiblePost(post)) return post;
  }

  const byId = await getDoc(doc(publicFirestore, COLLECTION, trimmed));
  if (byId.exists()) {
    const post = normalizePublicPost(byId.data(), byId.id);
    if (isPubliclyVisiblePost(post)) return post;
  }

  return null;
}

/**
 * Independently cached per-slug article retrieval.
 * Each article occupies its own ~50-150 KB Data Cache entry tagged with both
 * `public-blog-posts` and `public-blog-post:<slug>`.
 */
export const getPublicBlogPostBySlug = cache(async (slug: string): Promise<BlogPostItem | null> => {
  const normalized = normalizeSlugKey(slug);
  if (!normalized) return null;

  if (!isProductionCacheEnabled()) {
    return await readSinglePublicBlogPostBySlug(slug);
  }

  return await unstable_cache(
    async () => readSinglePublicBlogPostBySlug(slug),
    ["public-blog-post", getProjectId(), normalized],
    {
      tags: [PUBLIC_BLOG_POSTS_TAG, blogPostTag(normalized)],
      revalidate: PUBLIC_POST_TTL,
    }
  )();
});

async function readPublicCategoriesFromFirestore(): Promise<string[]> {
  const snapshot = await getDocs(collection(publicFirestore, CATEGORIES_COLLECTION));
  return snapshot.docs
    .map((entry) => entry.data().name)
    .filter((name): name is string => typeof name === "string" && Boolean(name.trim()));
}

const readCachedPublicCategories = unstable_cache(
  readPublicCategoriesFromFirestore,
  [PUBLIC_BLOG_CATEGORIES_TAG, getProjectId()],
  { tags: [PUBLIC_BLOG_CATEGORIES_TAG], revalidate: PUBLIC_CONTENT_TTL }
);

export const getPublicCategories = cache(async (): Promise<string[]> => {
  if (!isProductionCacheEnabled()) {
    return await readPublicCategoriesFromFirestore();
  }
  return await readCachedPublicCategories();
});

export const getPublicPostCategories = cache(async (): Promise<string[]> => {
  if (!isProductionCacheEnabled()) {
    const summaries = await loadProjectedSummariesOnce();
    return extractCategoriesFromSummaries(summaries);
  }
  const manifest = await readCachedSummaryManifest();
  return manifest.categories;
});
