"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  BLOG_CATEGORIES,
  isLegacyDemoPost,
} from "@/lib/blog/getBlogPosts";
import { DetailedBlogPost } from "@/lib/blog/canonicalPosts";
import type { BlogPostSummary } from "@/lib/blog/publicBlogStorage";
import { WordPressSidebar } from "@/components/blog/WordPressSidebar";
import PosterButton from "@/components/home/PosterButton";
import {
  Search,
  BookOpen,
  Clock,
  Eye,
  Calendar,
  ArrowRight,
} from "lucide-react";

import { resolveAuthorImage } from "@/lib/authors/getAuthors";

type BlogListingPost = Partial<DetailedBlogPost> &
  Pick<BlogPostSummary, "id" | "slug" | "title" | "excerpt" | "category" | "author" | "featuredImage" | "publishDate" | "views" | "isFeatured" | "status">;

interface BlogPageClientProps {
  initialPosts: BlogListingPost[];
  initialCategories: string[];
  postsUnavailable?: boolean;
}

/** Strip markdown / HTML noise down to plain readable text. */
function stripMarkup(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, " ")
    .replace(/[*_~`>]+/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Grid card excerpt: prefer the post's real first paragraph (~`wordLimit` words)
 * instead of a title/summary echo. Falls back to excerpt, then a generic line.
 */
function getCardExcerpt(post: BlogListingPost, wordLimit = 20): string {
  let firstParagraph = "";

  const raw = (post.content || "").trim();
  if (raw) {
    const paragraphs = raw
      .split(/\n{2,}/)
      .map((p) => stripMarkup(p))
      .filter((p) => p.split(/\s+/).length >= 6);
    firstParagraph = paragraphs[0] || stripMarkup(raw);
  } else if (Array.isArray(post.blocks) && post.blocks.length > 0) {
    for (const block of post.blocks) {
      const text = typeof block === "string" ? block : typeof block?.content === "string" ? block.content : "";
      const type = typeof block === "object" ? block?.type : undefined;
      if (!text || /^https?:\/\//i.test(text.trim())) continue;
      if (type && type !== "paragraph" && type !== "text") continue;
      firstParagraph = stripMarkup(text);
      break;
    }
  }

  const words = firstParagraph.split(/\s+/).filter(Boolean);
  if (words.length > 0) {
    return words.slice(0, wordLimit).join(" ") + (words.length > wordLimit ? "…" : "");
  }

  const fallback = (post.excerpt || "").trim();
  return fallback || "Strategic articles and growth playbooks authored by the FrameCipher team.";
}

export function BlogPageClient({
  initialPosts,
  initialCategories,
  postsUnavailable = false,
}: BlogPageClientProps) {
  const [localViews, setLocalViews] = useState<Record<string, number>>({});
  const [selectedCategory, setSelectedCategory] = useState<string>("All Articles");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const POSTS_PER_PAGE = 12;

  const categoriesList = useMemo(() => {
    const fromPosts = initialPosts.flatMap((post) => [post.category, ...(post.categories || [])]).filter(Boolean);
    return Array.from(new Set([...BLOG_CATEGORIES, ...initialCategories, ...fromPosts]));
  }, [initialCategories, initialPosts]);

  useEffect(() => {
    try {
      setLocalViews(Object.fromEntries(initialPosts.map(({ slug }) => [
        slug,
        Number(localStorage.getItem(`framecipher_views_${slug}`)) || 0,
      ])));
    } catch {}
  }, [initialPosts]);

  const posts = useMemo(() => initialPosts
    .filter((post) => !isLegacyDemoPost(post as any))
    .map((post) => ({ ...post, views: localViews[post.slug] ?? post.views })),
  [initialPosts, localViews]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      if (isLegacyDemoPost(post as any)) return false;
      if (post.status && post.status !== "published") return false;

      const matchesCat =
        selectedCategory === "All Articles" ||
        post.category === selectedCategory ||
        (post.categories && post.categories.includes(selectedCategory));

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        (post.excerpt || "").toLowerCase().includes(q) ||
        (post.focusKeyword || "").toLowerCase().includes(q) ||
        (post.tags && post.tags.some((t) => t.toLowerCase().includes(q)));

      return matchesCat && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery]);

  const featuredPost = filteredPosts.find((p) => p.isFeatured) || filteredPosts[0] || null;
  const regularPosts = filteredPosts.filter((p) => p.id !== featuredPost?.id);
  const totalPages = Math.max(1, Math.ceil(regularPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedRegularPosts = regularPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  return (
    <div className="blog-page min-h-screen bg-[#09090B] text-white font-sans relative overflow-x-hidden">
      {/* 1. Master Editorial Blog Hero (Design System v3.0.0: Two-Color H1, Zero Kickers, No Italics) */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 pt-32 pb-16 text-white sm:px-6 md:px-8 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-7xl">
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.03] tracking-tight text-white">
            Blog &amp; Growth{" "}
            <span className="text-purple-600">Playbooks.</span>
          </h1>

          <p className="mt-6 max-w-3xl text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Proprietary frameworks, front-end architecture benchmarks, and conversion engineering from our senior strategy team.
          </p>
        </div>
      </section>

      {/* 2. Main Content Container */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 py-12 md:py-16 space-y-10">
        {/* Search Toolbar */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-4 sm:p-5">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-lg">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-purple-600" aria-hidden="true" />
              <input
                type="text"
                placeholder="Search blog articles, playbooks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full min-h-[44px] pl-11 pr-14 py-2.5 rounded-xl bg-[#18181B] border border-white/[0.08] text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-600 transition-colors duration-200"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-zinc-400 hover:text-white transition-colors duration-200"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 self-end md:self-auto tabular-nums">
              <span>{postsUnavailable ? "Articles unavailable" : `${filteredPosts.length} Articles Published`}</span>
            </div>
          </div>
        </div>

        {/* 3. Two-Column Layout (8 Col Articles + 4 Col Sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Main Column */}
          <div className="lg:col-span-8 space-y-12 min-w-0">
            {filteredPosts.length === 0 ? (
              <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-12 text-center space-y-4">
                <BookOpen className="h-10 w-10 text-purple-600 mx-auto" strokeWidth={1.75} aria-hidden="true" />
                <h2 className="font-heading text-xl font-medium tracking-tight text-white">
                  {postsUnavailable ? "Articles Temporarily Unavailable" : searchQuery ? "No Articles Found" : "No Articles Published Yet"}
                </h2>
                <p className="text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
                  {postsUnavailable
                    ? "We couldn’t load the published articles. Please try again in a few minutes."
                    : searchQuery
                    ? `No published articles match "${searchQuery}". Try selecting another strategic category or clearing your search.`
                    : "Strategic articles and playbooks created in the FrameCipher Admin Portal will be published here automatically."}
                </p>
                {searchQuery && !postsUnavailable && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("All Articles");
                      setSearchQuery("");
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-purple-600 px-6 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-purple-500"
                  >
                    Reset Filters
                  </button>
                )}
              </div>
            ) : (
              <>
                {/* Featured Article Spotlight Card */}
                {featuredPost && (
                  <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] space-y-6">
                    {/* Pure Editorial Featured Image */}
                    <Link
                      href={`/blog/${featuredPost.slug}`}
                      prefetch={false}
                      className="block relative w-full h-64 sm:h-80 md:h-[400px] rounded-xl overflow-hidden border border-white/[0.08] bg-[#09090B]"
                    >
                      <img
                        src={featuredPost.featuredImage?.url || "/logo.png"}
                        alt={featuredPost.featuredImage?.alt || featuredPost.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.src = "/logo.png";
                        }}
                      />
                    </Link>

                    <div className="relative z-10 space-y-5">
                      {/* Clean Inline Metadata */}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-zinc-400 tabular-nums">
                        <span className="text-purple-400 font-medium">
                          {featuredPost.category}
                        </span>
                        <span aria-hidden="true" className="text-zinc-600">&bull;</span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                          <span>{featuredPost.readTime}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                          <span>{featuredPost.publishDate}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Eye className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                          <span>{featuredPost.views > 0 ? `${featuredPost.views.toLocaleString()} reads` : "Featured"}</span>
                        </span>
                      </div>

                      {/* Solid White H2 */}
                      <Link href={`/blog/${featuredPost.slug}`} prefetch={false} className="block">
                        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-medium leading-[1.08] tracking-tight text-white transition-colors duration-200 group-hover:text-zinc-100">
                          {featuredPost.title}
                        </h2>
                      </Link>

                      {/* Excerpt */}
                      <p className="text-base sm:text-lg font-normal text-zinc-300 leading-relaxed line-clamp-3">
                        {getCardExcerpt(featuredPost, 28)}
                      </p>

                      {/* Author & Primary CTA */}
                      <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="relative w-10 h-10 rounded-full overflow-hidden bg-[#18181B] border border-white/[0.08] shrink-0">
                            <img
                              src={resolveAuthorImage(featuredPost.author, featuredPost.authorImage)}
                              alt={featuredPost.author}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                                const fallback = e.currentTarget.parentElement?.querySelector(".avatar-fallback") as HTMLElement;
                                if (fallback) fallback.style.display = "flex";
                              }}
                            />
                            <div
                              style={{ display: "none" }}
                              className="avatar-fallback w-full h-full bg-purple-600 text-white items-center justify-center font-mono font-medium text-xs"
                            >
                              {featuredPost.author.slice(0, 2).toUpperCase()}
                            </div>
                          </div>
                          <div>
                            <div className="font-medium text-sm text-white">
                              {featuredPost.author}
                            </div>
                            <div className="text-xs text-zinc-400 font-mono">
                              {featuredPost.authorRole}
                            </div>
                          </div>
                        </div>

                        <PosterButton
                          href={`/blog/${featuredPost.slug}`}
                          variant="primary"
                          className="self-start sm:self-auto"
                        >
                          Read Article
                        </PosterButton>
                      </div>
                    </div>
                  </article>
                )}

                {/* Regular Articles Grid */}
                {regularPosts.length > 0 && (
                  <div className="space-y-6 pt-2">
                    <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                      <h2 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-white">
                        Latest Articles
                      </h2>
                      <span className="font-mono text-xs text-zinc-400 tabular-nums">
                        {regularPosts.length} Articles
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {paginatedRegularPosts.map((post) => (
                        <article
                          key={post.id}
                          className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] space-y-5"
                        >
                          {/* Pure Editorial Card Image */}
                          <Link
                            href={`/blog/${post.slug}`}
                            prefetch={false}
                            className="block w-full h-48 rounded-xl overflow-hidden bg-[#09090B] border border-white/[0.08] relative aspect-video"
                          >
                            <img
                              src={post.featuredImage?.url || "/logo.png"}
                              alt={post.featuredImage?.alt || post.title}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                              onError={(e) => {
                                e.currentTarget.src = "/logo.png";
                              }}
                            />
                          </Link>

                          <div className="space-y-2.5 flex-1">
                            <div className="flex items-center justify-between gap-2 text-xs font-mono tabular-nums">
                              <span className="text-purple-400 truncate">
                                {post.category}
                              </span>
                              <span className="inline-flex items-center gap-1 text-zinc-400 shrink-0">
                                <Clock className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                                <span>{post.readTime}</span>
                              </span>
                            </div>

                            {/* Solid White H3 */}
                            <Link href={`/blog/${post.slug}`} prefetch={false} className="block">
                              <h3 className="font-heading text-xl font-medium tracking-tight text-white line-clamp-2 leading-snug">
                                {post.title}
                              </h3>
                            </Link>

                            {/* Excerpt */}
                            <p className="text-sm font-normal text-zinc-300 leading-relaxed line-clamp-3">
                              {getCardExcerpt(post)}
                            </p>
                          </div>

                          {/* Card Footer */}
                          <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2 min-w-0">
                              <img
                                src={resolveAuthorImage(post.author, post.authorImage)}
                                alt={post.author}
                                loading="lazy"
                                decoding="async"
                                className="w-6 h-6 rounded-full object-cover border border-white/[0.08] shrink-0"
                                onError={(e) => {
                                  e.currentTarget.style.display = "none";
                                }}
                              />
                              <span className="text-xs text-zinc-400 font-mono truncate">
                                By {post.author.split(" ")[0]}
                              </span>
                            </div>

                            <Link
                              href={`/blog/${post.slug}`}
                              prefetch={false}
                              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.03] px-4 py-2 text-xs font-medium text-white transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600 shrink-0"
                            >
                              <span>Read Article</span>
                              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                            </Link>
                          </div>
                        </article>
                      ))}
                    </div>

                    {/* Pagination Controls */}
                    {totalPages > 1 && (
                      <nav
                        aria-label="Blog pagination"
                        className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/[0.08]"
                      >
                        <span className="font-mono text-xs text-zinc-400 tabular-nums">
                          Page {safePage} of {totalPages} ({regularPosts.length} articles)
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={safePage <= 1}
                            onClick={() => {
                              setCurrentPage((p) => Math.max(1, p - 1));
                              window.scrollTo({ top: 320, behavior: "smooth" });
                            }}
                            className="min-h-[44px] px-4 py-2 rounded-full border border-white/[0.12] bg-[#121214] font-mono text-xs text-zinc-200 transition-colors duration-200 hover:border-purple-600 hover:text-white disabled:opacity-40 disabled:pointer-events-none"
                          >
                            &larr; Prev
                          </button>
                          {Array.from({ length: totalPages }, (_, idx) => idx + 1)
                            .filter((p) => p === 1 || p === totalPages || Math.abs(p - safePage) <= 1)
                            .map((pageNum, idx, arr) => (
                              <React.Fragment key={pageNum}>
                                {idx > 0 && pageNum - arr[idx - 1] > 1 && (
                                  <span className="px-1 font-mono text-xs text-zinc-500">&hellip;</span>
                                )}
                                <button
                                  type="button"
                                  aria-current={pageNum === safePage ? "page" : undefined}
                                  onClick={() => {
                                    setCurrentPage(pageNum);
                                    window.scrollTo({ top: 320, behavior: "smooth" });
                                  }}
                                  className={`min-h-[44px] min-w-[44px] px-3 py-2 rounded-full border font-mono text-xs tabular-nums transition-colors duration-200 ${
                                    pageNum === safePage
                                      ? "border-purple-600 bg-purple-600 text-white font-semibold"
                                      : "border-white/[0.08] bg-[#121214] text-zinc-400 hover:border-white/[0.16] hover:text-white"
                                  }`}
                                >
                                  {pageNum}
                                </button>
                              </React.Fragment>
                            ))}
                          <button
                            type="button"
                            disabled={safePage >= totalPages}
                            onClick={() => {
                              setCurrentPage((p) => Math.min(totalPages, p + 1));
                              window.scrollTo({ top: 320, behavior: "smooth" });
                            }}
                            className="min-h-[44px] px-4 py-2 rounded-full border border-white/[0.12] bg-[#121214] font-mono text-xs text-zinc-200 transition-colors duration-200 hover:border-purple-600 hover:text-white disabled:opacity-40 disabled:pointer-events-none"
                          >
                            Next &rarr;
                          </button>
                        </div>
                      </nav>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Right Column: Sticky Sidebar */}
          <div className="lg:col-span-4 sticky top-24">
            <WordPressSidebar
              categories={categoriesList as any}
              activeCategory={selectedCategory}
              onSelectCategory={(cat) => setSelectedCategory(cat)}
              recentPosts={filteredPosts}
            />
          </div>
        </div>
      </main>

      {/* 4. Bottom Master CTA Section (HomeCTA Design System v3.0.0) */}
      <section className="relative isolate border-t border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] sm:p-10 md:p-16 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-frame-accent/60 before:to-transparent">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-semibold leading-[1.02] tracking-tight text-white">
                Bring us the brief.
                <br className="hidden sm:inline" /> We will bring the system.
              </h2>
              <span
                aria-hidden="true"
                className="hidden lg:block select-none font-heading text-7xl xl:text-8xl font-medium leading-none tracking-tight text-white/20 shrink-0 transition-transform duration-300 group-hover:translate-x-3"
              >
                &rarr;
              </span>
            </div>

            <div className="mt-10 grid gap-8 border-t border-white/[0.08] pt-8 lg:grid-cols-[1fr_0.65fr] lg:items-end lg:gap-12">
              <p className="max-w-2xl text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
                Tell us what you are building, selling, launching, or fixing. We will shape the
                strategy, content, technology, and marketing path around it.
              </p>
              <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
                <PosterButton href="/contact" variant="primary" className="w-full justify-center">
                  Book a strategy call
                </PosterButton>
                <PosterButton href="/contact" variant="outline" className="w-full justify-center">
                  Send a brief
                </PosterButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
