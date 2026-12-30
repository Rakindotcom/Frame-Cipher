import { siteUrl, services } from "../../data/agency";
import { getAllServicePages } from "../../data/servicePages";
import { growthCaseStudies } from "../../data/growthWork";
import { getStrategyPlanSlugs } from "../../data/strategyPlans";
import { CANONICAL_BLOG_POSTS } from "../blog/canonicalPosts";
import { BLOG_CATEGORIES, blogCategorySlug, isLegacyDemoPost } from "../blog/getBlogPosts";
import { CANONICAL_AUTHORS } from "../authors/canonicalAuthors";
import { getPublicBlogSitemapEntries } from "../blog/publicBlogStorage";
import { getPublicAuthors } from "../authors/serverAuthorStorage";
import { ALL_ADS_CALCULATORS } from "../../data/calculators/allAdsCalculatorsConfig";
import { getAllStudioServiceSlugs } from "../../data/studioServices";
import { redirectSourcePaths } from "./redirects";
import contentDates from "./contentDates.json";

export const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || siteUrl || "https://framecipher.info").replace(/\/$/, "");
export const SITE_CONTENT_UPDATED = new Date(contentDates?.fallback || "2026-09-24T00:00:00.000Z");

// Sitemap <lastmod> per route. Blog posts and CMS authors use their own real
// dates; everything code-driven resolves through contentDates.json, which is
// regenerated from git history by scripts/generate-content-dates.mjs on build.
// Exact routes win, then the longest matching route prefix.
export function contentUpdatedAt(routePath) {
  const dates = contentDates?.dates || {};
  const exact = dates[routePath];
  if (exact) return new Date(exact);

  const prefix = Object.keys(dates)
    .filter((key) => key.endsWith("/") && routePath.startsWith(key))
    .sort((a, b) => b.length - a.length)[0];
  if (prefix) return new Date(dates[prefix]);

  return SITE_CONTENT_UPDATED;
}

// Newest content date in the map: used as the <lastmod> of the sitemap index,
// which should reflect when any listed page last changed.
export function latestContentDate() {
  const times = Object.values(contentDates?.dates || {})
    .map((value) => new Date(value).getTime())
    .filter((value) => Number.isFinite(value));
  return times.length ? new Date(Math.max(...times)) : SITE_CONTENT_UPDATED;
}

export function absoluteUrl(path) {
  return `${BASE_URL}${path}`;
}

export function xmlEscape(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// Deduplicate by path and render a valid <urlset> from the merged entries.
export function buildUrlset(entries) {
  const unique = new Map();
  entries.forEach((entry) => unique.set(entry.path, entry));
  const urls = [...unique.values()]
    .map((entry) => {
      const lastmod = (entry.lastModified || SITE_CONTENT_UPDATED).toISOString();
      return `  <url>\n    <loc>${xmlEscape(absoluteUrl(entry.path))}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
}

export function corePageEntries() {
  const studioRoutes = [
    "/studio",
    ...getAllStudioServiceSlugs().map((slug) => `/studio/${slug}`),
  ];
  return ["/", "/about", "/services", ...studioRoutes, "/projects", "/case-studies", "/blog", "/contact", "/privacy", "/terms"].map(
    (path) => ({ path, lastModified: contentUpdatedAt(path) })
  );
}

export function calculatorPageEntries() {
  const calcRoutes = ALL_ADS_CALCULATORS.map((calc) => ({
    path: `/calculators/${calc.slug}`,
    lastModified: contentUpdatedAt(`/calculators/${calc.slug}`),
  }));
  return [
    { path: "/calculators", lastModified: contentUpdatedAt("/calculators") },
    { path: "/tools/ads-calculator", lastModified: contentUpdatedAt("/tools/ads-calculator") },
    ...calcRoutes,
  ];
}

// Static service, legacy service, and case-study pages (cache-bust safe).
export function servicePageEntries() {
  const docServicePages = getAllServicePages();
  const docServiceRoutes = docServicePages.map((page) => ({
    path: page.fullPath,
    lastModified: contentUpdatedAt(page.fullPath),
  }));

  const coveredPaths = new Set(docServiceRoutes.map((r) => r.path));

  const legacyServiceRoutes = services
    .map((service) => ({
      path: `/services/${service.slug}`,
      lastModified: contentUpdatedAt(`/services/${service.slug}`),
    }))
    // A sitemap must list canonical, 200-status URLs. Some legacy service
    // aliases are 301/308 redirect sources (see src/lib/seo/redirects.js), and
    // listing them made Search Console report "Page with redirect" for the
    // sitemap, so they are excluded here.
    .filter((route) => !coveredPaths.has(route.path) && !redirectSourcePaths.has(route.path));

  const caseStudyRoutes = growthCaseStudies.map((study) => ({
    path: `/case-studies/${study.slug}`,
    lastModified: contentUpdatedAt(`/case-studies/${study.slug}`),
  }));

  const campaignPlanRoutes = getStrategyPlanSlugs().map((slug) => ({
    path: `/campaign-plans/${slug}`,
    lastModified: contentUpdatedAt(`/campaign-plans/${slug}`),
  }));

  return [...docServiceRoutes, ...legacyServiceRoutes, ...caseStudyRoutes, ...campaignPlanRoutes];
}

async function withTimeout(promise, ms, label) {
  let timer;
  try {
    return await Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(label)), ms);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

export async function categoryEntries({ throwOnError = false } = {}) {
  const categoryNames = new Set(BLOG_CATEGORIES.filter((category) => category !== "All Articles"));

  const addFromPost = (post) => {
    if (!post || isLegacyDemoPost(post)) return;
    if (post.status && post.status !== "published") return;
    if (post.category) categoryNames.add(post.category);
    (post.categories || []).forEach((category) => {
      if (category && category !== "All Articles") categoryNames.add(category);
    });
  };

  CANONICAL_BLOG_POSTS.forEach(addFromPost);

  try {
    const posts = await withTimeout(getPublicBlogSitemapEntries(), 15000, "CMS category sitemap timeout");
    posts.forEach(addFromPost);
  } catch (error) {
    if (throwOnError) throw error;
    // Fixed categories + canonical post categories remain if Firestore is unavailable.
  }

  return [...categoryNames].map((category) => {
    const path = `/blog/category/${blogCategorySlug(category)}`;
    return { path, lastModified: contentUpdatedAt(path) };
  });
}

// Published blog posts: canonical seeds + any dashboard-created posts from
// Server storage / Firestore, with a short timeout so a slow CMS never blocks the sitemap.
export async function publishedBlogEntries({ throwOnError = false } = {}) {
  const entries = CANONICAL_BLOG_POSTS.filter((post) => post.status === "published").map((post) => ({
    path: `/blog/${post.slug}`,
    lastModified: new Date(`${post.publishDate}T00:00:00.000Z`),
  }));

  try {
    const posts = await withTimeout(getPublicBlogSitemapEntries(), 15000, "CMS blog sitemap timeout");
    posts
      .filter((post) => typeof post?.slug === "string" && post.slug && !isLegacyDemoPost(post))
      .forEach((post) => {
        const lastMod =
          (post.updatedAt ? new Date(post.updatedAt) : null) ||
          (post.publishDate ? new Date(`${post.publishDate}T00:00:00.000Z`) : SITE_CONTENT_UPDATED);
        entries.push({
          path: `/blog/${post.slug}`,
          lastModified: Number.isNaN(lastMod.getTime()) ? SITE_CONTENT_UPDATED : lastMod,
        });
      });
  } catch (error) {
    if (throwOnError) throw error;
    // Canonical posts remain available if Firestore/storage is temporarily unavailable.
  }

  return entries;
}

// Published author profiles: canonical seeds + dashboard-created authors.
export async function authorEntries({ throwOnError = false } = {}) {
  const canonical = CANONICAL_AUTHORS.filter((a) => a.status === "published" && a.name && a.slug);
  const entries = canonical.map((a) => ({
    path: `/authors/${a.slug}`,
    lastModified: contentUpdatedAt(`/authors/${a.slug}`),
  }));

  try {
    const authors = await withTimeout(getPublicAuthors(), 15000, "CMS author sitemap timeout");
    (authors || [])
      .filter((a) => a?.status === "published" && typeof a?.slug === "string" && a?.name)
      .forEach((a) => {
        const lastMod = a.updatedAt ? new Date(a.updatedAt) : SITE_CONTENT_UPDATED;
        entries.push({
          path: `/authors/${a.slug}`,
          lastModified: Number.isNaN(lastMod.getTime()) ? SITE_CONTENT_UPDATED : lastMod,
        });
      });
  } catch (error) {
    if (throwOnError) throw error;
    // Canonical authors remain available if Firestore is temporarily unavailable.
  }

  return entries;
}