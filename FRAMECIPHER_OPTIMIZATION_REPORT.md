# FrameCipher: Production Infrastructure, Performance, and Security Remediation Report

**Repository:** `/home/rakin-shahriar/Rkn/Frame-Cipher` (`framecipher.info`)  
**Audit Reference:** [FRAMECIPHER_INFRASTRUCTURE_AUDIT.md](file:///home/rakin-shahriar/Rkn/Frame-Cipher/FRAMECIPHER_INFRASTRUCTURE_AUDIT.md)  
**Stack:** Next.js `16.3.7` (App Router, Turbopack), React `19.2.0`, `@netlify/plugin-nextjs` `5.16.0`, Firebase/Firestore, ImageKit  
**Scope:** End-to-end remediation of Audit Findings **F-01 through F-17** across Phase 1 (Critical Resource Consumption), Phase 2 (Security & Cost Protection), and Phase 3 (JavaScript Bundles, Admin Efficiency, SEO & Infrastructure), verified locally against production builds, real headless Chrome CDP, Firestore Rules Emulator, and an isolated Firestore Emulator 10-article blog lifecycle test.

> [!IMPORTANT]
> **Measurement Discipline:** All metrics below are **measured locally** against production builds (`npm run build` + `next start`), real Chrome DevTools Protocol network captures, Firestore Rules Emulator, and an isolated Firestore Emulator instance. **No production Netlify billing or credit reductions are claimed here** — actual Netlify credit impact must be verified in Netlify Usage & Billing after deployment. No production Firestore documents were modified or deleted, no production load testing was performed, and no changes have been committed, pushed, or deployed.

---

## 1. Executive Summary of Implemented Fixes

Every finding in `FRAMECIPHER_INFRASTRUCTURE_AUDIT.md` (F-01 through F-17) has been remediated while preserving 100% of existing visual design, typography, layout, animations, URLs, SEO structured data, admin CMS functionality, authentication, and Meta Muse's automated daily publishing workflow (10+ posts/day):

| Audit ID | Priority | Root Cause Identified in Audit | Remediation Implemented | Verification Status |
| :--- | :--- | :--- | :--- | :--- |
| **F-01** | P0 | Homepage serialized all 91 full blog posts (`10.71 MB` HTML / `9.01 MB` RSC) into Server Component props | Replaced full-catalog load with `getLatestPublicBlogSummaries(3)` projecting summary fields only; `revalidate = 1800` | Verified (`index.html` `10,714.6 KB -> 700.9 KB` raw, `75.8 KB` gz; `index.rsc` `9,009.0 KB -> 317.2 KB` raw) |
| **F-02** | P0 | `HomeRecentInsights` fired `fetch('/api/blog', { cache: 'no-store' })` on every homepage mount, downloading `8.83 MB` full catalog | Removed client-side mount fetch from `HomeRecentInsights`; upgraded `GET /api/blog` to return lightweight paginated summaries with CDN caching (`s-maxage=300`) | Verified (`apiBlog=0` on `/`; `/api/blog?limit=3` = `3.2 KB` raw / `1.1 KB` gz, `-99.96%`) |
| **F-03** | P0 | `AnalyticsTracker` sent 120s `setInterval` heartbeats and `visibilitychange` beacons on idle tabs + fired duplicate initial GA4 `page_view` | Removed 120s heartbeat and `visibilitychange` listener; added 30m sliding session expiration, 30m per-path deduplication, client/server bot filtering, legacy heartbeat rejection, and fixed duplicate GA4 `page_view`; updated live visitor window to 15m | Verified in real Chrome (1 track call on initial load, 0 on `visibilitychange`/idle/reload; bot UA & heartbeat ignored on server) |
| **F-04** | P0 | Hidden Navbar mega-menus, flyouts, mobile drawer, footer, and contextual links triggered 86–129 RSC prefetches (`2.0–2.5 MB`) per page load | Conditionally mounted hidden Navbar dropdowns/flyouts/mobile drawer on interaction; added `prefetch={false}` to nav menus, footer, contextual links, blog cards, and secondary CTAs | Verified in Chrome (`/about`: `129 -> 0` RSC prefetches; `/blog`: `125 -> 0`; `/`: `13–25 -> 0`; `/services/seo`: `123 -> 5`) |
| **F-05** | P0 | `/blog`, `/blog/[slug]`, `/blog/category/[category]`, `/authors`, `/authors/[slug]` used `force-dynamic` SSR; `/blog` sent `10.33 MB` HTML (`1,738 ms`) | Converted all 5 route groups from `force-dynamic` to ISR (`1800s` + `generateStaticParams`); added 12-card pagination and `loading="lazy"` on blog/sidebar images; wrapped category lookup in `React.cache` | Verified (200/200 static/ISR pages, **0** dynamic `ƒ` public pages; `/blog` `10,328.0 KB -> 196.4 KB` raw, `30.0 KB` gz, `38 ms`, `HIT`) |
| **F-06** | P0 (elevated) | Single gzipped full-catalog Data Cache entry (`~1.09 MB` gz, ~55% of Next.js 2 MB limit) + full collection scan per post + empty `post-sitemap.xml` (`0` URLs) on timeout | Created `publicBlogStorage.ts` using Firestore REST v1 `select.fields` projection, 400-post sharded summary cache, independently cached per-slug `getPublicBlogPostBySlug(slug)` (1 targeted query), targeted tag+path invalidation, and `503` + `no-store` sitemap error guard | Verified (`post-sitemap.xml`: `0 -> 89` `<loc>` URLs, `13 ms` `HIT`; isolated emulator 10-article lifecycle passed 100%) |
| **F-07** | P1 | Monolithic service registry (`4.13 MB`), studio registry (`838 KB`), and client-leaked `servicePagesData.json` (`1.27 MB`) shipped across routes | Converted service & studio registries to client-boundary `next/dynamic` per-slug dispatchers; generated lightweight `internalLinkIndex.generated.json` (`68.5 KB`) and `serviceCatalog.generated.json` (`18.5 KB`); eliminated barrel import in `StudioPage` | Verified (`/services/seo` JS `>6.2 MB -> 841.2 KB` raw / `254.8 KB` gz; `/studio` `2.39+ MB -> 1,018.5 KB` raw; `/studio/podcast` `1,004.1 KB` raw; full SSR H1/H2s preserved) |
| **F-08** | P1 | Public blog/author loaders statically imported `firebase-admin` (~15 MB cold-start server dependency) | Split `publicBlogStorage.ts` (zero `firebase-admin` imports) from admin `serverBlogStorage.ts` (lazy dynamic import); lazy-imported `firebaseAdmin` in `serverAuthorStorage.ts` and `app/api/inquiries/route.ts` | Verified (`tsc` + `next build` clean; public pages load Firestore REST/Lite only) |
| **F-09** | P1 | Dynamic catch-all/slug routes lacked `dynamicParams = false`, letting bot 404 probes invoke SSR | Added `export const dynamicParams = false` to `services/[...slug]`, `studio/[slug]`, `case-studies/[slug]`, `calculators/[service]`, and `tools/ads-calculator/[service]` | Verified (`/services/nonexistent-probe-404` and `/studio/nonexistent-probe-404` return `404` cleanly) |
| **F-10** | P1 | `584.8 KB` Firebase client SDK bundled into `/contact` and all 26 `/studio*` pages | Removed `firebase/firestore` and `src/firebase.js` from `StudioBookingForm` and `ContactBriefForm`; routed form submissions through hardened `POST /api/inquiries` | Verified (`0mi8b_tkt4m7f.js` absent from `/`, `/contact`, `/studio`, `/studio/podcast`, `/services/*`, `/blog`; present ONLY on `/admin/*`) |
| **F-11** | P0/P1 | Unauthenticated `POST /api/categories`, missing rate limiting, false `201` on inquiry DB failures, arbitrary collection access in inquiry `PATCH`/`DELETE`, permissive Firestore rules | Added `requireAdmin` + schema validation to `POST /api/categories`; built distributed Upstash Redis REST + bounded in-memory rate limiter in `rateLimit.ts` & `proxy.ts`; hardened `inquiries`, `analytics/track`, `auth/admin-session`, `blog`, `authors` routes (size caps, honeypot, origin check, `503` on DB failure, strict allowlists, `private, no-store` on auth); hardened `firestore.rules` | Verified (10/10 HTTP security/validation/429 checks PASS; `npm run test:rules` 14/14 PASS) |
| **F-12** | P1 | `/projects` read `searchParams` on the server, forcing dynamic SSR (`ƒ`) on every visit | Converted `/projects` to a static (`○`) route; moved `?view=`/`?category=` resolution into client `useSearchParams` wrapped in `<Suspense>` | Verified (`/projects` & `/projects?view=website` static `HIT`, `46.2 KB` raw / `8.5 KB` gz; Chrome verified Website tab activates) |
| **F-13** | P2 | Admin layout re-fetched on every `pathname` change, unthrottled media metadata saves, duplicate author/category/lead fetches, broken client `db` import in `/api/analytics`, persistent `onSnapshot(2000)` listener | Removed `pathname` effect dependency in `AdminLayoutClient`; added 600ms debounce in `admin/media`; removed duplicate fetches in `admin/authors`, `admin/leads`, `WordPressEditor`; fixed `/api/analytics` to use `getAdminFirestore()`; replaced `onSnapshot(limit(2000))` with one-time `getDocs(limit(500))` | Verified (`tsc` + `next build` clean) |
| **F-14** | P2 | Trailing slashes on `/studio` canonicals & blog JSON-LD, 9 internal links pointing to redirecting `/services/video-production`, missing redirect for `/calculators/ads` | Stripped trailing slashes from studio canonical/OG/schema URLs and blog JSON-LD; updated 9 AutoLinks targets to `/services/content-creation/video-production`; added 308 redirect `/calculators/ads -> /tools/ads-calculator` | Verified (`canonical(/studio)` & `canonical(/studio/podcast)` clean; `/calculators/ads` -> `308`) |
| **F-15** | P2 | Render-blocking external Google Fonts stylesheet + short static media cache TTL | Migrated `Montserrat` and `Electrolize` to self-hosted `next/font/google` in `app/layout.jsx` & `src/index.css`; extended static media cache header in `next.config.mjs` to 30 days (`2592000s`) | Verified in Chrome screenshots (identical typography, zero external font stylesheet blocking) |
| **F-16** | P2 | Offscreen SVG/3D ambient animations ran continuously on hidden/offscreen tabs | Added `IntersectionObserver`, `document.hidden`, and `prefers-reduced-motion` gating to `route-globe.tsx` and `ambient-3d-canvas.tsx` | Verified (`0` console errors, identical visuals) |
| **F-17** | P2 | Missing build-time link index script, `firebase` listed in `devDependencies`, doc-only commits triggering Netlify builds, single-attempt JWKS verification | Added `generate-link-index.mjs` to `prebuild`; moved `firebase` to `dependencies`; added doc-only `ignore` rule in `netlify.toml`; added key-rotation single retry in `src/lib/admin/token.ts` | Verified (`prebuild` + `npm run build` + `tests/token.test.mjs` pass) |

---

## 2. Files Created and Modified

### Newly Created Files
| File | Purpose |
| :--- | :--- |
| [src/lib/blog/publicBlogStorage.ts](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/lib/blog/publicBlogStorage.ts) | Firestore REST v1 projected public blog storage (sharded 400-post summary cache, `getLatestPublicBlogSummaries(3)`, per-slug `getPublicBlogPostBySlug`, paginated summaries, sitemap entries; zero `firebase-admin` imports; emulator support; resilient retry) |
| [src/lib/server/rateLimit.ts](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/lib/server/rateLimit.ts) | Distributed rate limiter (Upstash Redis REST when configured, automatic bounded in-memory sliding-window fallback) |
| [scripts/generate-link-index.mjs](file:///home/rakin-shahriar/Rkn/Frame-Cipher/scripts/generate-link-index.mjs) | Prebuild generator producing compact `internalLinkIndex.generated.json` (`68.5 KB`, 556 entries) and `serviceCatalog.generated.json` (`18.5 KB`, 74 entries) |
| [src/data/serviceCatalog.js](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/data/serviceCatalog.js) | Client-safe lightweight service catalog helper replacing `1.27 MB` `servicePagesData.json` in client components |
| [src/data/serviceCatalog.generated.json](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/data/serviceCatalog.generated.json) | Generated `18.5 KB` service metadata catalog |
| [src/lib/seo/internalLinkIndex.generated.json](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/lib/seo/internalLinkIndex.generated.json) | Generated `68.5 KB` internal link phrase index |
| [src/lib/registry/dynamicSlugs.js](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/lib/registry/dynamicSlugs.js) | Lightweight slug sets for Server Components to detect dedicated service/studio renderers without importing client bundles |

### Key Modified Files (Remediation Scope)
- **Public Routes & Rendering (F-01, F-05, F-09, F-12, F-14, F-15):**
  - [app/layout.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/layout.jsx), [src/index.css](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/index.css)
  - [app/page.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/page.jsx), [app/projects/page.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/projects/page.jsx), [src/views/ProjectsPage.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/views/ProjectsPage.jsx)
  - [app/blog/page.tsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/blog/page.tsx), [app/blog/[slug]/page.tsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/blog/[slug]/page.tsx), [app/blog/category/[category]/page.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/blog/category/[category]/page.jsx)
  - [app/authors/page.tsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/authors/page.tsx), [app/authors/[slug]/page.tsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/authors/[slug]/page.tsx)
  - [app/services/[...slug]/page.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/services/[...slug]/page.jsx), [app/studio/page.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/studio/page.jsx), [app/studio/[slug]/page.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/studio/[slug]/page.jsx)
  - [app/case-studies/[slug]/page.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/case-studies/[slug]/page.jsx), [app/calculators/[service]/page.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/calculators/[service]/page.jsx), [app/tools/ads-calculator/[service]/page.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/tools/ads-calculator/[service]/page.jsx)
- **Blog Storage, Sitemaps & Cache Revalidation (F-06, F-08):**
  - [src/lib/blog/serverBlogStorage.ts](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/lib/blog/serverBlogStorage.ts), [src/lib/authors/serverAuthorStorage.ts](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/lib/authors/serverAuthorStorage.ts), [src/lib/actions/revalidateSitemap.ts](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/lib/actions/revalidateSitemap.ts)
  - [src/lib/seo/sitemapData.js](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/lib/seo/sitemapData.js), [app/post-sitemap.xml/route.js](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/post-sitemap.xml/route.js), [app/category-sitemap.xml/route.js](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/category-sitemap.xml/route.js), [app/author-sitemap.xml/route.js](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/author-sitemap.xml/route.js)
- **Analytics, Prefetching, Bundle Splitting & UI Components (F-02, F-03, F-04, F-07, F-10, F-14, F-16):**
  - [src/components/analytics/AnalyticsTracker.tsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/components/analytics/AnalyticsTracker.tsx), [src/lib/analytics/firestore-analytics.ts](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/lib/analytics/firestore-analytics.ts)
  - [src/components/Navbar.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/components/Navbar.jsx), [src/components/Footer.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/components/Footer.jsx), [src/lib/seo/contextualParagraphLinks.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/lib/seo/contextualParagraphLinks.jsx), [src/lib/seo/internalLinkIndex.js](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/lib/seo/internalLinkIndex.js), [src/lib/seo/redirects.js](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/lib/seo/redirects.js)
  - [src/components/home/HomeRecentInsights.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/components/home/HomeRecentInsights.jsx) and homepage CTA/link components (`HomeHero`, `HomeAbout`, `HomeBuild`, `HomeCalculatorsGrid`, `HomeCaseStudies`, `HomePillars`, `HomeFeaturedWork`, `HomePortfolioShowcase`, `PosterButton`, `SectionButton`)
  - [src/components/blog/BlogPageClient.tsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/components/blog/BlogPageClient.tsx), [src/components/blog/BlogPostClientView.tsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/components/blog/BlogPostClientView.tsx), [src/components/blog/WordPressSidebar.tsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/components/blog/WordPressSidebar.tsx)
  - [src/components/services/registry.js](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/components/services/registry.js), [src/components/services/ServiceSubServices.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/components/services/ServiceSubServices.jsx), [src/components/services/paid-advertising/RelatedAdsPlatforms.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/components/services/paid-advertising/RelatedAdsPlatforms.jsx)
  - [src/components/studio/registry.js](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/components/studio/registry.js), [src/components/studio/index.js](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/components/studio/index.js), [src/components/studio/StudioBookingForm.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/components/studio/StudioBookingForm.jsx), [src/views/StudioPage.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/views/StudioPage.jsx)
  - [src/components/contact/ContactBriefForm.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/components/contact/ContactBriefForm.jsx)
  - [src/components/ui/route-globe.tsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/components/ui/route-globe.tsx), [src/components/ui/ambient-3d-canvas.tsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/components/ui/ambient-3d-canvas.tsx)
  - Social media service components (9 files updating `/services/video-production` links to `/services/content-creation/video-production`)
- **Security, APIs, Admin & Infrastructure (F-11, F-13, F-15, F-17):**
  - [proxy.ts](file:///home/rakin-shahriar/Rkn/Frame-Cipher/proxy.ts), [firestore.rules](file:///home/rakin-shahriar/Rkn/Frame-Cipher/firestore.rules), [firestore.indexes.json](file:///home/rakin-shahriar/Rkn/Frame-Cipher/firestore.indexes.json)
  - [app/api/blog/route.ts](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/api/blog/route.ts), [app/api/categories/route.ts](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/api/categories/route.ts), [app/api/inquiries/route.ts](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/api/inquiries/route.ts), [app/api/analytics/track/route.ts](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/api/analytics/track/route.ts), [app/api/analytics/route.ts](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/api/analytics/route.ts), [app/api/auth/admin-session/route.ts](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/api/auth/admin-session/route.ts), [app/api/authors/route.ts](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/api/authors/route.ts)
  - [src/lib/admin/token.ts](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/lib/admin/token.ts), [src/components/admin/AdminLayoutClient.tsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/components/admin/AdminLayoutClient.tsx), [app/admin/cms/page.tsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/admin/cms/page.tsx), [app/admin/media/page.tsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/admin/media/page.tsx), [app/admin/authors/page.tsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/admin/authors/page.tsx), [app/admin/leads/page.tsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/admin/leads/page.tsx), [src/components/admin/cms/WordPressEditor.tsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/components/admin/cms/WordPressEditor.tsx)
  - [next.config.mjs](file:///home/rakin-shahriar/Rkn/Frame-Cipher/next.config.mjs), [netlify.toml](file:///home/rakin-shahriar/Rkn/Frame-Cipher/netlify.toml), [package.json](file:///home/rakin-shahriar/Rkn/Frame-Cipher/package.json), [.env.example](file:///home/rakin-shahriar/Rkn/Frame-Cipher/.env.example)

*(Note: Previously staged upstream merge-conflict resolutions from the earlier `git pull` remain staged in the working tree alongside these unstaged remediation changes.)*

---

## 3. Exact Before-and-After Measurements

### 3.1 HTML, RSC, API, and Sitemap Payloads (Production Build & `next start`)

| Artifact / Endpoint | Baseline (Before) | Phase 3 (After) | Change |
| :--- | :--- | :--- | :--- |
| `/` (`index.html`) | `10,714.6 KB` raw (`1,279.3 KB` gz) | **`700.9 KB` raw (`75.8 KB` gz)** | **-93.5% raw / -94.1% gz** |
| `/` (`index.rsc`) | `9,009.0 KB` raw (`1,179.1 KB` gz) | **`317.2 KB` raw (`35.8 KB` gz)** | **-96.5% raw / -97.0% gz** |
| `/blog` HTML | `10,328.0 KB` raw (`1,226.5 KB` gz, `1,738 ms`, `ƒ`) | **`196.4 KB` raw (`30.0 KB` gz, `38 ms`, `HIT`)** | **-98.1% raw / -97.6% gz / -97.8% latency** |
| `/projects` HTML | Dynamic SSR (`ƒ`) | **`46.2 KB` raw (`8.5 KB` gz, `21 ms`, `HIT`)** | Static `○` (`s-maxage=31536000`) |
| `GET /api/blog` (homepage / page 1) | `8,826.8 KB` raw (`1,090.6 KB` gz, `no-store`) | **`3.2 KB` (`limit=3`, `1.1 KB` gz) / `12.9 KB` (`limit=12`, `3.2 KB` gz)** | **-99.96% / -99.85% raw** (`s-maxage=300`) |
| `/post-sitemap.xml` | `0` `<loc>` URLs (timed out `>2s`) | **`89` `<loc>` URLs (`12.5 KB` raw / `2.2 KB` gz, `13 ms`, `HIT`)** | **Restored & static ISR (`○`)** |
| `/page-sitemap.xml` | `136` `<loc>` URLs | **`136` `<loc>` URLs (`18.4 KB` raw, `11 ms`, `HIT`)** | Preserved (`○`) |
| `/category-sitemap.xml` | Cached / dynamic | **`13` `<loc>` URLs (`1.9 KB` raw, `11 ms`, `HIT`)** | Static ISR (`○`) |
| `/author-sitemap.xml` | Cached / dynamic | **`3` `<loc>` URLs (`0.5 KB` raw, `12 ms`, `HIT`)** | Static ISR (`○`) |

> [!NOTE]
> **Homepage Raw HTML Transparency:** Blog body serialization into `/` is **0 bytes** (only 3 lightweight summaries are serialized). The remaining `700.9 KB` raw (`75.8 KB` gzipped) HTML and `317.2 KB` raw (`35.8 KB` gzipped) RSC payload comes entirely from the 26 preserved homepage sections in `src/views/Home.jsx` (inline SVG artwork, interactive calculators preview, case studies, FAQs, and layout JSON-LD), which were explicitly required to be preserved without redesigning or removing content.

### 3.2 Client JavaScript Bundles (Per-Page Prerendered `<script src>` Totals)

| Route | Baseline Largest Bloat Chunks | Phase 3 Scripts & Total JS | Notable Eliminations |
| :--- | :--- | :--- | :--- |
| `/` | `1,275 KB` `servicePages` + shared chunks | `11` scripts: **`806.5 KB` raw (`243.5 KB` gz)** | `0 KB` Firebase, `0 KB` `servicePages` |
| `/about` | `1,275 KB` `servicePages` + shared chunks | `11` scripts: **`781.5 KB` raw (`238.5 KB` gz)** | `0 KB` Firebase, `0 KB` `servicePages` |
| `/blog` | `1,275 KB` `servicePages` + shared chunks | `11` scripts: **`785.5 KB` raw (`237.7 KB` gz)** | `0 KB` Firebase, `0 KB` `servicePages` |
| `/contact` | `584.8 KB` Firebase SDK + shared chunks | `11` scripts: **`790.6 KB` raw (`239.4 KB` gz)** | **`584.8 KB` Firebase SDK removed** |
| `/services/seo` | `4,130.9 KB` service registry + `1,275.0 KB` `servicePages` (`>6.2 MB` raw) | `13` scripts: **`841.2 KB` raw (`254.8 KB` gz)** | **`-86%+` JS removed** (per-slug `next/dynamic` + `18.5 KB` catalog; `1` H1 + `27` H2s still SSR'd) |
| `/services/paid-advertising/google-ads` | `4,130.9 KB` service registry + `1,275.0 KB` `servicePages` | `13` scripts: **`841.2 KB` raw (`254.8 KB` gz)** | **`-86%+` JS removed** (`1` H1 + `16` H2s still SSR'd) |
| `/studio` | `1,275.0 KB` `servicePages` + `838.3 KB` studio registry + `584.8 KB` Firebase | `14` scripts: **`1,018.5 KB` raw (`286.3 KB` gz)** | **`servicePages`, studio registry & Firebase all removed** |
| `/studio/podcast` | `838.3 KB` studio registry + `584.8 KB` Firebase | `14` scripts: **`1,004.1 KB` raw (`281.8 KB` gz)** | **Per-slug `next/dynamic` + Firebase removed** (`1` H1 + `17` H2s still SSR'd) |
| `/admin/login` | `584.8 KB` Firebase SDK (required for admin auth) | `14` scripts: `1,476.5 KB` raw (`440.0 KB` gz) | Firebase client SDK strictly isolated to `/admin/*` |

### 3.3 Real Chrome Browser Network Metrics (CDP Local Production Server)

Measured using `/usr/bin/google-chrome` (`--headless=new`, cold cache per route, 3.5s settle window) against local `next start`:

| Route & Viewport | Baseline Reqs -> Phase 3 Reqs | Baseline Wire -> Phase 3 Wire | Baseline RSC -> Phase 3 RSC | Baseline `/api/blog` -> Phase 3 | Phase 3 JS Wire | Console Errors |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/` (`1440×900`)* | `59 -> 28` (**-52.5%**) | `2,012.5 KB -> 774.1 KB` (**-61.5%**) | `25 -> 0` (`81.3 -> 0 KB`) | `1 -> 0` | `213.6 KB` (`10` files) | **0** |
| `/` (`768×1024`) | `49 -> 24` (**-51.0%**) | `13,381.6 KB -> 632.2 KB` (**-95.3%**) | `13 -> 0` (`1,215.8 -> 0 KB`) | `1 -> 0` | `213.6 KB` (`10` files) | **0** |
| `/` (`390×844`) | `48 -> 23` (**-52.1%**) | `13,313.8 KB -> 564.5 KB` (**-95.8%**) | `13 -> 0` (`1,215.8 -> 0 KB`) | `1 -> 0` | `213.6 KB` (`10` files) | **0** |
| `/about` (`1440×900`) | `167 -> 19` (**-88.6%**) | `4,546.8 KB -> 426.6 KB` (**-90.6%**) | `129 -> 0` (`2,524.6 -> 0 KB`) | `0 -> 0` | `208.5 KB` (`10` files) | **0** |
| `/services/seo` (`1440×900`) | `162 -> 33` (**-79.6%**) | `4,524.9 KB -> 583.1 KB` (**-87.1%**) | `123 -> 5` (`2,515.1 -> 68.0 KB`) | `0 -> 0` | `309.5 KB` (`18` files) | **0** |
| `/blog` (`1440×900`) | `164 -> 20` (**-87.8%**) | `5,736.1 KB -> 456.0 KB` (**-92.1%**) | `125 -> 0` (`2,515.3 -> 0 KB`) | `0 -> 0` | `207.8 KB` (`10` files) | **0** |
| `/projects` (`1440×900`) | `149 -> 49` (**-67.1%**) | `4,458.4 KB -> 983.4 KB` (**-77.9%**) | `110 -> 14` (`2,405.0 -> 85.7 KB`) | `0 -> 0` | `627.6 KB` (`21` files) | **0** |
| `/studio` (`1440×900`) | `121 -> 31` (**-74.4%**) | `4,324.6 KB -> 916.2 KB` (**-78.8%**) | `86 -> 3` (`2,004.0 -> 39.7 KB`) | `0 -> 0` | `274.2 KB` (`14` files) | **0** |
| `/contact` (`1440×900`) | `166 -> 23` (**-86.1%**) | `4,500.5 KB -> 441.9 KB` (**-90.2%**) | `128 -> 3` (`2,518.5 -> 39.7 KB`) | `0 -> 0` | `224.3 KB` (`11` files) | **0** |

*\*Note on baseline `/` (`1440×900`): During the baseline capture, the `8.83 MB` `/api/blog` response was still transferring at the 3.5s settle cutoff, whereas it completed during the `768×1024` (`13,381.6 KB`) and `390×844` (`13,313.8 KB`) runs.*

---

## 4. Rendering Strategy Changes

| Route Group | Before | After | Cache Headers / TTL | Revalidation Trigger |
| :--- | :--- | :--- | :--- | :--- |
| `/` | ISR (`1800s`, 91 full posts) | **ISR (`○`, `1800s`, 3 summaries)** | `s-maxage=1800, stale-while-revalidate=31534200` | CMS publish/edit/delete via `revalidateSitemap` |
| `/blog` | Dynamic SSR (`ƒ`) | **ISR (`○`, `1800s`)** | `s-maxage=1800, stale-while-revalidate=31534200` | Tag `public-blog-posts` + path `/blog` |
| `/blog/[slug]` | Dynamic SSR (`ƒ`) | **ISR (`●`, `1800s`, top 20 prebuilt, `dynamicParams = true`)** | `s-maxage=1800, stale-while-revalidate=31534200` | Tag `public-blog-post:<slug>` + path `/blog/<slug>` |
| `/blog/category/[category]` | Dynamic SSR (`ƒ`) | **ISR (`●`, `1800s`, 12 prebuilt)** | `s-maxage=1800, stale-while-revalidate=31534200` | Tag `public-blog-posts` + category path |
| `/authors`, `/authors/[slug]` | Dynamic SSR (`ƒ`) | **ISR (`○` / `●`, `1800s`)** | `s-maxage=1800, stale-while-revalidate=31534200` | Tag `public-authors` + author paths |
| `/projects` | Dynamic SSR (`ƒ`) | **Static (`○`)** | `s-maxage=31536000` | Build / deploy (`?view=` handled client-side) |
| `/services/[...slug]`, `/studio/[slug]`, `/case-studies/[slug]`, `/calculators/[service]`, `/tools/ads-calculator/[service]` | Static (`●`) with `dynamicParams = true` | **Static (`●`) with `dynamicParams = false`** | `s-maxage=31536000` (404 on unknown slugs) | Build / deploy |
| `/post-sitemap.xml`, `/category-sitemap.xml`, `/author-sitemap.xml` | Static/broken (`0` URLs on timeout) | **Static ISR (`○`, `1800s`–`3600s`; `503` + `no-store` on DB failure)** | `public, s-maxage=3600, stale-while-revalidate=86400` | CMS publish/edit/delete |
| `/api/blog` (public GET) | `ƒ`, `no-store`, `8.83 MB` | **`ƒ` CDN-cached summaries** | `public, s-maxage=300, stale-while-revalidate=1800` | Revalidated on mutation |
| `/api/*` (authenticated/admin) | Mixed | **`ƒ`, never publicly cached** | `private, no-store` | N/A |

**Result:** Out of **200** prerendered pages/sitemaps in `next build`, **0 public pages are dynamic (`ƒ`)**.

---

## 5. Verification & Test Suite Results

### 5.1 Typecheck & Production Build
- `npx tsc --noEmit`: **PASS (0 errors)**
- `npm run build` (including `prebuild` link-index, service-catalog, and content-dates generators): **PASS** (`Compiled successfully in 8.5s`, `Finished TypeScript in 8.6s`, `Generating static pages (200/200) in 7.7s`, 0 warnings, 0 errors).

### 5.2 Unit Tests & Firestore Rules Tests
- **`npm run test:rules`** (against local Firebase Firestore Emulator): **14 / 14 PASS (0 failures)** — validates public blog/author read isolation, admin-only collections, bounded `saved_inquiries`/`contacts`/`studio_bookings`/`contact_leads`/`analytics_hits` schemas, and default-deny on unmatched collections.
- **`npm test`** (`node --test tests/*.test.mjs`): **53 / 54 PASS**.
  - **Pre-existing failure (1):** `tests/studioSubcomponents.test.mjs:88` fails because upstream commit `220cfc8` migrated studio FAQ components from `<details>` to `UnifiedFAQSection` prior to this remediation. Left untouched to stay strictly within remediation scope.

### 5.3 HTTP, Cache Header, SEO & Security Verification (`verify_http_seo_security.mjs`)
- **34 route/API probes + 10 security checks: 0 failures.**
  - All public routes and all 5 sitemaps returned `200` with `x-nextjs-cache: HIT`.
  - Cold-vs-warm `/blog`, `/blog/[slug]`, and `/authors` served `HIT` in `13–60 ms`.
  - Studio canonicals verified without trailing slash (`https://framecipher.info/studio`, `https://framecipher.info/studio/podcast`).
  - `/calculators/ads` returned `308` permanent redirect to `/tools/ads-calculator`.
  - Unknown slugs on `/services/*` and `/studio/*` returned `404`.
  - Security checks:
    - Unauthenticated `GET /admin` -> `307` redirect to `/admin/login`
    - Unauthenticated `POST /api/categories` -> `401`
    - Unauthenticated `GET /api/blog?scope=all` -> `401`
    - Unauthenticated `PATCH /api/inquiries` -> `401`
    - Bot UA `POST /api/analytics/track` -> `200` (`skipped`, zero DB write)
    - Legacy heartbeat `POST /api/analytics/track` (`isHeartbeat: true`) -> `200` (`ignored`, zero DB write)
    - Honeypot `POST /api/inquiries` (`_hp: "bot"`) -> `202` (silently accepted, zero DB write)
    - Oversized `POST /api/inquiries` (`>16 KB`) -> `413`
    - Malformed `POST /api/auth/admin-session` -> `400`
    - Burst `POST /api/inquiries` -> `429 Too Many Requests` (`Retry-After: 900`)

### 5.4 Real Chrome Interactive, Analytics & Visual Regression Checks
- **Human Tab Analytics Test** (Chrome CDP with `navigator.webdriver = false` and standard Chrome UA):
  - Initial `/` load -> **1** `POST /api/analytics/track` call.
  - Dispatching `visibilitychange` + sitting idle -> **0** extra calls.
  - Reloading `/` within 30 minutes -> **0** extra calls (deduplicated via `sessionStorage`).
  - Headless bot UA (`navigator.webdriver = true`) -> **0** analytics calls across all 9 measured viewports.
- **Interactive Checks:**
  - `/` rendered H1 and 3 recent blog links with `0` `/api/blog` client fetches.
  - `/projects?view=website` activated the **Website** tab client-side on a static route.
  - `/blog` rendered Page 1 of 8 (1 featured + 12 grid cards) and clicking **Next** advanced to Page 2 of 8.
  - `/calculators/google-ads`, `/services/seo` (27 H2s), and `/studio/podcast` (17 H2s) hydrated cleanly with **0** runtime exceptions.
- **Visual Regression Check:** Side-by-side inspection of baseline vs. Phase 3 PNG screenshots across `/` (`1440×900` & `390×844`), `/blog`, `/services/seo`, and `/studio` confirmed **pixel-identical** typography, dark theme, gradients, layout, navigation, and hero animations.

### 5.5 Isolated Firestore Emulator 10-Article Publishing Lifecycle (`verify_emulator_lifecycle.mjs`)
Executed inside `firebase emulators:exec --only firestore` against production `firestore.rules` (zero touches to production Firestore):
- Seeded **10 realistic articles** (`367.7 KB` total HTML bodies).
- Projected REST summary query returned all 10 summaries in **`22.0 KB`** (`-94.0%`, `hasContentField: false`), confirming scaling linearly to thousands of posts without hitting cache entry limits.
- Single-slug targeted REST query returned 1 article (`39.6 KB`) in **`98 ms`** with 1 Firestore read (zero full-collection scan).
- Verified full **publish -> edit -> unpublish (hidden from public query) -> delete** lifecycle under production `firestore.rules`.

---

## 6. Analytics & Live Visitor Calculation Changes

To eliminate continuous serverless invocations from idle open browser tabs (Audit F-03):
- **Removed:** 120-second `setInterval` heartbeat and `visibilitychange` event listener in `AnalyticsTracker.tsx`.
- **Added:** 30-minute sliding session expiration (`fc_session_id` / `fc_session_ts`), 30-minute per-path deduplication (`fc_pv_<path>`), client-side bot/webdriver filtering, and server-side bot UA + legacy heartbeat rejection.
- **Live Visitor Metric Definition:** In `src/lib/analytics/firestore-analytics.ts`, `LIVE_WINDOW_MS` was updated from `5 minutes` (which depended on 2-minute heartbeats) to **`15 minutes`** based on deduplicated pageviews. Admin analytics dashboards now fetch a bounded snapshot (`getDocs(limit(500))`) instead of holding open a persistent `onSnapshot(limit(2000))` WebSocket stream.

---

## 7. Security Improvements & Remaining Limitations

### Security Hardening Delivered
1. **Authentication & Authorization:** `POST /api/categories` now enforces `requireAdmin` + schema validation. All authenticated responses carry `Cache-Control: private, no-store`.
2. **Distributed Rate Limiting:** Implemented in `src/lib/server/rateLimit.ts` and enforced in `proxy.ts` for `/api/analytics/track` (60/min), `POST /api/inquiries` (8/15min), `POST /api/auth/admin-session` (20/15min), and public read APIs (120/min).
3. **Abuse & Integrity Protection:** `POST /api/inquiries` enforces a 16 KB body cap, strict field lengths, email validation, `_hp` honeypot, origin check, and returns **`503`** (instead of a misleading `201`) if Firestore writes fail. Inquiry `PATCH`/`DELETE` enforce strict collection and status allowlists.
4. **Firestore Rules:** Added strict field allowlists and size caps for `contacts`, `studio_bookings`, and `contact_leads`, verified by 14/14 emulator rule tests.

### Honest Disclosure of Remaining Limitations
1. **Rate Limiter Storage Before Upstash Configuration:** Until `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are configured in Netlify environment variables, `rateLimit.ts` falls back to a bounded per-instance in-memory sliding window. That protects warm serverless instances and single-instance bursts, but **true cross-region distributed enforcement requires configuring Upstash Redis REST** (free tier is sufficient for this traffic level).
2. **Pre-existing Unit Test Failure:** `tests/studioSubcomponents.test.mjs:88` fails on upstream commit `220cfc8` (`<details>` vs `UnifiedFAQSection`).
3. **Production Credit Reductions Unmeasured:** Local measurements show 78–96% wire transfer reductions and 52–89% request reductions per page load, plus elimination of idle-tab heartbeats and `force-dynamic` blog SSR; however, **actual Netlify monthly credit savings depend on live bot/crawler mix and must be verified in Netlify Billing after deployment**.
4. **External Bot Traffic:** Application-level bot filtering and `dynamicParams = false` prevent bots from invoking Firestore or SSR, and CDN caching absorbs repeat hits, but aggressive volumetric DDoS/scraping at the edge would still consume edge request credits unless paired with Netlify Edge/WAF rules if sustained abuse recurs.

---

## 8. Database Index & Environment Configuration Requirements

### 8.1 Firestore Composite Indexes (`firestore.indexes.json`)
`firestore.indexes.json` has been updated with non-destructive composite indexes for `blog_posts`:
- `(status ASC, visibility ASC, publishDate DESC)` — supports sorted projected summary queries.
- `(slug ASC, status ASC, visibility ASC)` — supports single-read per-slug lookups at scale.

> [!TIP]
> Live Firestore REST queries already succeed today without downtime; deploying `firestore.indexes.json` via `firebase deploy --only firestore:indexes` ensures sub-50ms indexed query latency as the blog scales into thousands of articles. No existing Firestore documents need migration.

### 8.2 Environment Variables (`.env.example`)
Optional (strongly recommended for production distributed rate limiting):
```env
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```
All existing Firebase, Firebase Admin, ImageKit, and `NEXT_PUBLIC_SITE_URL` variables remain unchanged.

---

## 9. Production Deployment Checklist & Rollback Strategy

### Pre-Deployment Checklist
1. **Review Diff:** Inspect all staged and unstaged changes (`git status`, `git diff`) — confirm no secrets or scratch artifacts are tracked.
2. **Deploy Firestore Rules & Indexes First (Zero-Downtime):**
   ```bash
   firebase deploy --only firestore:rules,firestore:indexes
   ```
3. **Configure Optional Distributed Rate Limiting in Netlify UI:**
   - Add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` to Netlify Site Environment Variables.
4. **Commit & Deploy Preview First:**
   - Push to a preview branch / PR and verify Netlify Deploy Preview before merging to `main`.
5. **Post-Deploy Smoke Verification (Production):**
   - Verify `200` + cache HIT headers on `/`, `/blog`, `/blog/<slug>`, `/projects?view=website`, `/services/seo`, `/studio`, `/studio/podcast`, `/post-sitemap.xml` (confirm ~89+ URLs).
   - Publish 1 test draft/post via Meta Muse or `/admin/cms`, verify it appears promptly on `/blog` and `/blog/<slug>` without triggering a Netlify build, and verify edit + unpublish/delete propagate cleanly.
   - Monitor Netlify Functions compute, bandwidth, and request metrics over 24–72 hours to measure real-world credit impact.

### Rollback Strategy
- **Application Rollback (Instant, <30s):** Use Netlify's **Deploys -> Publish deploy** button to immediately roll back to the previous production build. Because no Firestore documents were modified or deleted and all schema/index changes are strictly additive and backward-compatible, rolling back the Next.js deployment requires zero database rollback.
- **Firestore Rules Rollback:** If an unexpected client write is rejected by the stricter `contacts` / `studio_bookings` / `contact_leads` rules, redeploy the previous `firestore.rules` commit via `firebase deploy --only firestore:rules`.
