# FrameCipher: Final Production-Readiness & Regression Audit

**Repository:** `/home/rakin-shahriar/Rkn/Frame-Cipher` (`framecipher.info`, branch `main` at `220cfc8`)  
**Companion Reports:** [FRAMECIPHER_INFRASTRUCTURE_AUDIT.md](file:///home/rakin-shahriar/Rkn/Frame-Cipher/FRAMECIPHER_INFRASTRUCTURE_AUDIT.md) | [FRAMECIPHER_OPTIMIZATION_REPORT.md](file:///home/rakin-shahriar/Rkn/Frame-Cipher/FRAMECIPHER_OPTIMIZATION_REPORT.md)  
**Audit Date:** December 6, 2026

> [!IMPORTANT]
> **Final Verdict: CONDITIONAL GO**  
> All engineering, performance, caching, security, Firestore rule, and 5,000-article stress tests pass with **0 failures** (`54/54` unit tests, `14/14` Firestore rules tests, `0` TypeScript errors, `200/200` static/ISR build pages, `0` dynamic public routes). Two mandatory pre-commit Git hygiene actions must be executed before pushing (`git add src/data/siteMetrics.js` and discarding modified `tsconfig.tsbuildinfo`), and the zero-downtime deployment sequence in Section 10 must be followed. No commits, pushes, deployments, or production Firestore changes were made during this audit.

---

## 1. Git Working Tree, Merge Resolutions & Secret Audit

- **Staged changes (earlier merge-conflict resolution):** `113` files staged cleanly against `220cfc8`; `stash@{0}` (`On main: local work before pull`) remains preserved untouched.
- **Unstaged changes (Phases 1–3 + readiness hardening):** `87` tracked files modified + `10` untracked files.
- **Conflict Markers:** `git grep -n -E '^(<{7}|={7}|>{7})' -- ':!*.md'` -> **0 matches**.
- **Secrets Scan:** Full diff scan (`git diff HEAD`) for private keys, Firebase API keys, Upstash tokens, and bearer secrets -> **0 leaked secrets**.
- **Double-Modified (`MM`) Files Verified:** All 8 files modified in both the earlier merge resolution and Phases 1–3 (`app/layout.jsx`, `src/components/Navbar.jsx`, `src/components/admin/cms/WordPressEditor.tsx`, `src/components/home/HomeAbout.jsx`, `src/components/home/HomeHero.jsx`, `src/components/ui/ambient-3d-canvas.tsx`, `src/components/ui/route-globe.tsx`, `src/index.css`) were inspected and confirmed free of unintended overwrites.

### Mandatory Pre-Commit Git Hygiene Findings
| Item | Status | Risk if Ignored | Required Action Before Commit |
| :--- | :--- | :--- | :--- |
| [src/data/siteMetrics.js](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/data/siteMetrics.js) | Untracked (`??`) | **BUILD BLOCKER:** 15 staged files (`app/about/page.jsx`, `HomeAbout.jsx`, `HomeHero.jsx`, `Clients.jsx`, etc.) import this file. Committing only staged files will fail Netlify builds with `Module not found`. | Must be staged (`git add src/data/siteMetrics.js`). |
| `tsconfig.tsbuildinfo` | Tracked & modified (`M`) | Pollutes Git history with a ~678 KB TypeScript incremental build cache artifact. | Revert before committing (`git checkout -- tsconfig.tsbuildinfo`). |
| `next-env.d.ts` | Tracked & modified (`M`) | Harmless Next.js 16 `next build` auto-update (`./.next/dev/types/routes.d.ts` -> `./.next/types/routes.d.ts` + `root-params.d.ts`). | Safe to include or revert; regenerated on build. |
| `FRAMECIPHER_*.md` (3 reports) | Untracked (`??`) | Documentation only (`netlify.toml` ignores doc-only changes on future commits). | Decide whether to commit into repo or keep outside version control. |
| Emulator debug logs (`firestore-debug.log`, `ui-debug.log`) | Removed | Not present in working tree. | Verified absent. |

---

## 2. Failed Unit Test Investigation & Resolution

- **Root Cause:** `tests/studioSubcomponents.test.mjs:88` asserted `faqContent.includes('<details')` across all 25 studio service `FAQ.jsx` components.
- **Verification:** Git history (`220cfc8`, `Mahedi`) and full scan of `src/components/studio/**/FAQ.jsx` proved **25/25** studio FAQ files were migrated prior to this remediation from `<details>` to [UnifiedFAQSection.jsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/components/shared/UnifiedFAQSection.jsx) (`0` files with `<details>`, `25` files with `UnifiedFAQSection`, which renders an accessible button/panel accordion + `FAQPage` JSON-LD).
- **Resolution:** Updated [tests/studioSubcomponents.test.mjs](file:///home/rakin-shahriar/Rkn/Frame-Cipher/tests/studioSubcomponents.test.mjs#L86-L91) to verify `faqContent.includes('UnifiedFAQSection') || faqContent.includes('<details')`.
- **Result:** `npm test` now passes **54 / 54 (0 failures)**.

---

## 3. Reconciliation: 91 Published Articles vs. 89 Post-Sitemap URLs

Read-only Firestore REST query against `framecipherweb` (`status == "published"` AND `visibility == "public"`) compared against `.next/server/app/post-sitemap.xml.body`:

| Check | Count / Value |
| :--- | :--- |
| Published + public Firestore documents | **91** |
| Missing/empty slugs | **0** |
| Legacy demo posts excluded | **0** |
| Firestore slugs missing from `/post-sitemap.xml` | **0** |
| Exact duplicate slugs in production Firestore | **2** (`tiktok-management-for-brands` × 2, `how-to-write-a-case-study` × 2) |
| Unique canonical URLs in `/post-sitemap.xml` | **89** (`91 - 2 = 89`, deduplicated cleanly by `buildUrlset()`) |

**Conclusion:** Zero published articles were lost or omitted. The exact 2-document delta is caused by 2 pre-existing duplicate-slug documents in production Firestore.  
**Post-Deploy Recommendation (Non-Blocking):** Review and unpublish/merge the duplicate documents for `tiktok-management-for-brands` and `how-to-write-a-case-study` via `/admin/cms` after deployment so `/blog` and `/post-sitemap.xml` match 1:1.

---

## 4. Firestore Indexes, Rules & Dual-Version Backward Compatibility

### 4.1 Security Rules Compatibility (`firestore.rules`)
Compared every write path in the **currently deployed application (`HEAD` `220cfc8`)** against the hardened `firestore.rules`:

| Collection | Currently Deployed App (`HEAD`) Write Payload | Hardened `firestore.rules` Requirement | Compatible? |
| :--- | :--- | :--- | :--- |
| `studio_bookings` | `StudioBookingForm.jsx`: 9 keys (`name`, `email`, `phone`, `service`, `date`, `duration`, `brief`, `createdAt`, `source`) | `<= 20` keys; `name` non-empty string `<= 120`; optional `email <= 254`, `phone <= 40`, `service <= 200`, `brief <= 5000` | **Yes** (HTML form enforces required `name`; server Admin SDK writes bypass rules) |
| `contact_leads` | `app/api/inquiries/route.ts` via Admin SDK | `<= 20` keys; bounded `name`, `email`, `phone`, `brief`, `details` | **Yes** (Admin SDK bypasses client rules; bounded public writes also valid) |
| `contacts` | No direct public write in `HEAD` (previously `allow create: if true`) | `<= 20` keys; non-empty `name <= 120`; optional bounded `email`, `details` | **Yes** (closes open unvalidated spam vector) |
| `contact_messages`, `saved_inquiries`, `analytics_hits`, `blog_posts`, `author_profiles`, `categories` | Unchanged rule shapes | Unchanged rule shapes | **Yes (100%)** |

### 4.2 Composite Indexes (`firestore.indexes.json`)
- Added 2 strictly additive composite indexes on `blog_posts`:
  1. `(status ASC, visibility ASC, publishDate DESC)`
  2. `(slug ASC, status ASC, visibility ASC)`
- **Backward Compatibility:** Strictly additive; zero impact on existing documents or queries; no data migration required.
- **Rules Emulator Suite (`npm run test:rules`):** **14 / 14 PASS**.

---

## 5. Cache Isolation, Netlify CDN Behavior & Query Parameter Handling

| Endpoint / Pattern | Cache Headers Returned | Netlify CDN Behavior & Isolation |
| :--- | :--- | :--- |
| Public `GET /api/blog?limit=3`, `?page=1&limit=12`, `?slug=...` | `Cache-Control: public, s-maxage=300, stale-while-revalidate=1800` | Cached per query string at CDN edge; returns published public summaries only (`<= 100` items if `limit` omitted). |
| Public `GET /api/authors`, `GET /api/categories` | `Cache-Control: public, s-maxage=300, stale-while-revalidate=1800` | Published public records only. |
| Admin `GET /api/blog?scope=all`, `GET /api/authors?scope=all` | `Cache-Control: private, no-store`, `CDN-Cache-Control: private, no-store`, `Vary: Cookie, Authorization` | Unauth requests return `401` (`no-store`); authenticated responses explicitly forbid CDN and browser caching; separate query key from public endpoints. |
| Authenticated `POST`/`PATCH`/`DELETE` APIs & `/admin/*` | `Cache-Control: private, no-store`, `CDN-Cache-Control: private, no-store`, `X-Robots-Tag: noindex, nofollow, noarchive, nocache` | Never publicly cached or indexed. |
| Public HTML routes (`/`, `/blog`, `/services/*`, `/studio/*`, `/projects`) | `s-maxage=1800` (ISR) or `s-maxage=31536000` (Static) | Full CDN edge caching; `/projects?view=website` resolves query params client-side without bypassing static generation. |

---

## 6. Cache Invalidation Audit (Publish, Edit, Unpublish, Delete & Slug Rename)

Audited both invalidation pathways ([src/lib/actions/revalidateSitemap.ts](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/lib/actions/revalidateSitemap.ts) and [app/api/blog/route.ts](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/api/blog/route.ts)):

- **Invalidated Tags:** `PUBLIC_BLOG_POSTS_TAG` (busts manifest, all 400-post shards, homepage `latest3`, AND every per-slug entry since each per-slug entry carries both `PUBLIC_BLOG_POSTS_TAG` and `public-blog-post:<slug>`), plus targeted `blogPostTag(slug)` and `blogPostTag(previousSlug)`.
- **Invalidated Paths:** `/`, `/blog`, `/blog/<slug>`, `/blog/<previousSlug>`, `/blog/[slug]` (`"page"`), `/blog/category/[category]` (`"page"`), `/authors` *(added during this readiness audit for symmetry)*, `/authors/[slug]` (`"page"`), `/post-sitemap.xml`, and `/category-sitemap.xml`.
- **Newly Published Slugs:** [app/blog/[slug]/page.tsx](file:///home/rakin-shahriar/Rkn/Frame-Cipher/app/blog/%5Bslug%5D/page.tsx#L44) sets `export const dynamicParams = true` and `revalidate = 3600`, ensuring newly published articles render on-demand via ISR immediately without a Netlify deployment.

---

## 7. Meta Muse Automated Publishing Workflow Compatibility

Verified compatibility across **both** possible Meta Muse integration modes (10+ articles/day):
1. **Browser Automation via `/admin/login` -> `/admin/cms`:**
   - Headless/automation detection (`navigator.webdriver`) is isolated strictly to `AnalyticsTracker.tsx` and `/api/analytics/track`; it **never** blocks `/admin/*`, `/api/auth/admin-session`, `/api/blog`, or Firestore client writes.
   - `POST /api/auth/admin-session` allows `20 requests / 15 min / IP`, comfortably exceeding daily login needs.
   - Saving/publishing in `/admin/cms` writes via Firebase Auth to Firestore (`saveBlogPostToFirestore`) and invokes `revalidateSitemaps(["post", "category"], { slug, previousSlug })`, making new posts live immediately without triggering a Netlify build.
2. **Direct API Publishing (`Authorization: Bearer <FirebaseIdToken>`):**
   - **Readiness Fix Applied:** Updated [proxy.ts](file:///home/rakin-shahriar/Rkn/Frame-Cipher/proxy.ts#L81-L94) to verify `Authorization: Bearer` tokens via `verifyFirebaseIdToken` for `/api/*` requests (matching `requireAdmin.ts`), ensuring API-driven publishes to `POST /api/blog` and `POST /api/categories` succeed without requiring a browser session cookie.

---

## 8. Isolated Emulator Stress Test (100 / 500 / 1,000 / 5,000 Synthetic Articles)

Executed against production `firestore.rules` inside `npx firebase emulators:exec --only firestore --project framecipherweb-stress` with realistic ~15 KB HTML bodies per article (~76.7 MB full catalog at 5,000 posts):

| Scale | Est. Full Catalog | Projected REST Wire & Latency | `content` Leaked? | Cache Shards (`400`/shard) | Max Single Shard (Limit: `2,048 KB`) | `latest3` Cache | Single-Slug Query (`limit=1`) | Pagination (`12`/page) | Sitemap `<loc>` & Size (raw / gz) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **100** | `1.5 MB` | `222.5 KB` (`571 ms`) | `false` | `1` | **`82.7 KB`** (`4.0%`) | `2.49 KB` | `17.3 KB` (`33 ms`) | `9` pages (`12`/`4`) | `100/100` (`13.7 KB` / `0.7 KB` gz) |
| **500** | `7.7 MB` | `1,114.6 KB` (`363 ms`) | `false` | `2` | **`333.2 KB`** (`16.3%`) | `2.49 KB` | `17.3 KB` (`41 ms`) | `42` pages (`12`/`8`) | `500/500` (`68.0 KB` / `3.0 KB` gz) |
| **1,000** | `15.3 MB` | `2,230.1 KB` (`305 ms`) | `false` | `3` | **`333.4 KB`** (`16.3%`) | `2.51 KB` | `17.3 KB` (`32 ms`) | `84` pages (`12`/`4`) | `1,000/1,000` (`135.8 KB` / `5.9 KB` gz) |
| **5,000** | `76.7 MB` | `11,175.1 KB` (`1,184 ms`) | `false` | `13` | **`335.1 KB`** (`16.4%`) | `2.52 KB` | `17.3 KB` (`63 ms`) | `417` pages (`12`/`8`) | `5,000/5,000` (`678.8 KB` / `24.2 KB` gz) |

**Key Stress-Test Takeaways:**
- **Zero Cache-Limit Risk:** Max single cache shard plateaus at **`335.1 KB`** (16.4% of Next.js' 2 MB Data Cache limit) even at 5,000 posts.
- **O(1) Homepage & Article Reads:** Homepage `latest3` stays `2.52 KB` and single-slug lookup stays `17.3 KB` (`32–63 ms`) regardless of catalog size.
- **100% Sitemap Completeness:** All `5,000/5,000` URLs generate in `24.2 KB` gzipped (well below the 50,000-URL / 50 MB sitemap protocol limit).
- **Future Scaling Horizon (Non-Blocking Today):** All-summaries JSON reaches `832.6 KB` (`33.3 KB` gz) at 1,000 posts and `4,187.8 KB` (`169.9 KB` gz) at 5,000 posts. Before reaching ~1,000–1,500 articles (~3–5 months at 10 posts/day), plan a follow-up to load page 2+ on `/blog` via the already-built `GET /api/blog?page=...` endpoint instead of passing all summaries into `/blog` HTML.

---

## 9. Functional, Rate-Limiting & Security Verification Results

### Test & Build Matrix
| Suite / Check | Result | Notes |
| :--- | :--- | :--- |
| `npm test` (`node --test tests/*.test.mjs`) | **54 / 54 PASS** | `0` failures (`studioSubcomponents.test.mjs` updated and passing) |
| `npm run test:rules` (Firestore Emulator) | **14 / 14 PASS** | All collection rules & schema bounds verified |
| `npx tsc --noEmit` | **PASS** | `0` TypeScript errors |
| `npm run build` (`prebuild` + `next build`) | **PASS (200/200)** | `0` errors, `0` warnings, `0` dynamic (`ƒ`) public pages |
| Isolated Emulator Stress Test (100–5,000 posts) | **PASS** | Zero failures across all 4 scales |
| Runtime Readiness Suite (`verify_readiness.mjs`) | **PASS** | Forms (`/contact`, `/studio`, `/studio/podcast`), calculators (`/calculators`, `/calculators/google-ads`, `/calculators/meta-ads`, `/tools/ads-calculator`), `/admin` redirect + `noindex`, `/admin/login` `200 HIT` (`Suspense` hydration), API bounds (`<= 100`), auth isolation (`401` + `no-store`), inquiry validation (`400`/`413`), bot/heartbeat filtering, malformed JWT (`400`) |
| Spoofed `X-Forwarded-For` Bypass Test | **PASS (429)** | 9 requests sharing `x-nf-client-connection-ip: 203.0.113.99` with rotating spoofed `X-Forwarded-For` headers triggered `429 Too Many Requests` (`Retry-After: 900s`) |

### Rate-Limiting & Cache-Bypass Summary (Item 10)
- **Trusted IP Precedence:** [src/lib/server/rateLimit.ts](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/lib/server/rateLimit.ts#L112-L122) prioritizes `x-nf-client-connection-ip` (Netlify's unspoofable edge client IP) ahead of `cf-connecting-ip`, `x-forwarded-for`, and `x-real-ip`.
- **Upstash Timeout Resilience:** Upstash Redis REST pipeline calls enforce a `1,500 ms` `AbortController` timeout and degrade safely to the bounded 5,000-bucket in-memory sliding window if Redis is unset or unreachable.
- **Cache-Bypass Protection:** Random query-string bursts against public read APIs (`/api/blog`, `/api/authors`, `/api/categories`) are capped at `120 req/min/IP` in `proxy.ts` and served from warm Next.js Data Cache (0 Firestore reads on cache hits).

---

## 10. Required Environment Variables & Safe Zero-Downtime Deployment Sequence

### Required & Recommended Environment Variables
- **Existing (verify already set in Netlify Site Settings -> Environment Variables):**
  - `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`, `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`, `NEXT_PUBLIC_FIREBASE_APP_ID`
  - `FIREBASE_ADMIN_PROJECT_ID`, `FIREBASE_ADMIN_CLIENT_EMAIL`, `FIREBASE_ADMIN_PRIVATE_KEY` (or `FIREBASE_SERVICE_ACCOUNT_JSON`)
  - `NEXT_PUBLIC_ADMIN_UIDS` / `ADMIN_UIDS`
  - `NEXT_PUBLIC_SITE_URL=https://framecipher.info`
  - ImageKit credentials (`IMAGEKIT_PUBLIC_KEY`, `IMAGEKIT_PRIVATE_KEY`, `IMAGEKIT_URL_ENDPOINT`)
- **Recommended New Variables (for cross-region distributed rate limiting):**
  - `UPSTASH_REDIS_REST_URL`
  - `UPSTASH_REDIS_REST_TOKEN`
  *(Non-blocking: if omitted initially, `rateLimit.ts` safely uses its bounded per-instance in-memory fallback until configured.)*

### Safe Deployment Sequence (Zero Downtime & Zero Legacy Breakage)
> [!TIP]
> **Why deploy `firestore.indexes.json` BEFORE the app, and `firestore.rules` AFTER the app?**  
> Composite indexes are additive and speed up the new app's queries immediately. Deploying hardened `firestore.rules` **after** the optimized Next.js app is live guarantees zero possibility of rejecting an edge-case direct Firestore write from a cached legacy client tab before the new app replaces direct client writes with `/api/inquiries`.

1. **Step 1 — Git Hygiene & Commit (Local, after user approval):**
   ```bash
   git checkout -- tsconfig.tsbuildinfo
   git add src/data/siteMetrics.js
   git add -A
   # Optional: unstage audit reports if you prefer not to commit them:
   # git reset HEAD FRAMECIPHER_INFRASTRUCTURE_AUDIT.md FRAMECIPHER_OPTIMIZATION_REPORT.md FRAMECIPHER_PRODUCTION_READINESS.md
   git status -sb
   git commit -m "perf(infra): optimize Next.js caching, blog storage, bundles, and API security"
   ```
2. **Step 2 — Deploy Additive Firestore Composite Indexes (Zero-Impact):**
   ```bash
   npx firebase deploy --only firestore:indexes --project framecipherweb
   ```
   Wait until Firebase Console -> Firestore -> Indexes shows both new `blog_posts` composite indexes as **Enabled**.
3. **Step 3 — Set Optional Upstash Redis Variables in Netlify UI:**
   Add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in Netlify Site Settings (or defer to post-deploy).
4. **Step 4 — Deploy Preview & Smoke Check:**
   Push to a preview branch (or open PR), verify Netlify Deploy Preview builds cleanly (`200/200` static/ISR pages), and spot-check `/`, `/blog`, `/services/seo`, `/studio`, `/contact`, `/projects?view=website`, `/post-sitemap.xml`, and `/admin/login`.
5. **Step 5 — Deploy to Production (`main`):**
   Merge/push to `main` and allow Netlify production deploy to complete.
6. **Step 6 — Deploy Hardened Firestore Rules (After New App Is Live):**
   ```bash
   npx firebase deploy --only firestore:rules --project framecipherweb
   ```
7. **Step 7 — Production Smoke Test & Monitoring (24–72 Hours):**
   - Confirm `200` + CDN cache HIT on `/`, `/blog`, `/blog/<slug>`, `/post-sitemap.xml` (`89` URLs), `/projects?view=website`.
   - Submit 1 real test inquiry from `/contact` and `/studio` and verify it appears in `/admin/leads`.
   - Publish 1 test article via Meta Muse / `/admin/cms`, verify immediate visibility on `/blog` and `/blog/<slug>` without a Netlify deploy, then clean up test post.
   - Monitor Netlify Functions compute, bandwidth, and request metrics over 24–72 hours to measure real-world credit impact.

---

## 11. Rollback Instructions

- **Next.js Application Rollback (<30 seconds, zero data impact):**
  1. In Netlify Dashboard -> **Deploys**, select the previous known-good production deploy and click **Publish deploy**.
  2. No database rollback is needed because no Firestore documents were modified and the new composite indexes are strictly additive.
- **Firestore Rules Rollback (if any unexpected client write is denied):**
  ```bash
  git checkout 220cfc8 -- firestore.rules
  npx firebase deploy --only firestore:rules --project framecipherweb
  ```
- **Upstash Rate-Limiter Rollback:** Removing `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` in Netlify automatically reverts to the bounded in-memory limiter with zero code changes.

---

## 12. Remaining Blockers & Final Verdict

- **Hard Technical Blockers:** **0**
- **Mandatory Pre-Commit Checklist Items (2):**
  1. Stage untracked [src/data/siteMetrics.js](file:///home/rakin-shahriar/Rkn/Frame-Cipher/src/data/siteMetrics.js) so the 15 staged files importing it compile on Netlify.
  2. Discard modified `tsconfig.tsbuildinfo` (`git checkout -- tsconfig.tsbuildinfo`).
- **Recommended Post-Deploy Follow-Ups (Non-Blocking):**
  1. Configure `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` in Netlify for cross-instance distributed rate limiting.
  2. Deduplicate the 2 pre-existing duplicate-slug Firestore articles (`tiktok-management-for-brands`, `how-to-write-a-case-study`) via `/admin/cms`.
  3. Revisit server-backed pagination on `/blog` before exceeding ~1,000–1,500 published articles.

**Final Verdict: CONDITIONAL GO** — approved for production deployment once the 2 pre-commit Git hygiene steps above are applied and the safe deployment sequence in Section 10 is followed.
