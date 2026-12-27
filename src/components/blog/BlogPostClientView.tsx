"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import type { BlogPostPreview, DetailedBlogPost } from "@/lib/blog/canonicalPosts";
import { BLOG_CATEGORIES, blogCategorySlug } from "@/lib/blog/getBlogPosts";
import { AuthorProfile } from "@/types/author";
import { WordPressSidebar } from "./WordPressSidebar";
import PosterButton from "@/components/home/PosterButton";
import { BASE_URL } from "@/lib/seo/site";
import { sanitizeBlogHtml } from "@/lib/blog/sanitizeHtml";
import { SOCIAL_LABELS, SocialIcon } from "@/components/icons/SocialIcon";
import {
  ChevronRight,
  Clock,
  Eye,
  FileText,
  Share2,
  Check,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Calendar,
} from "lucide-react";

interface BlogPostClientViewProps {
  initialPost: DetailedBlogPost;
  allPosts: BlogPostPreview[];
  authorProfile?: AuthorProfile;
  initialCategories?: string[];
}

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function authorSlugOf(profile: AuthorProfile | undefined, fallbackName: string): string {
  if (profile?.slug) return profile.slug;
  return fallbackName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function blocksToHtml(blocks: any[]): string {
  if (!Array.isArray(blocks) || blocks.length === 0) return "";
  return blocks
    .map((b) => {
      const text = typeof b === "string" ? b : b?.content || "";
      const type = b?.type || "paragraph";
      if (type.startsWith("heading_h") || type.startsWith("h")) {
        const level = type.slice(-1);
        return `<h${level}>${text}</h${level}>`;
      }
      if (type === "blockquote" || type === "callout") return `<blockquote>${text}</blockquote>`;
      if (type === "code" || type === "formula") return `<pre><code>${text}</code></pre>`;
      if (type === "image" && (b?.meta?.url || text)) {
        const url = b?.meta?.url || text;
        const caption = b?.meta?.caption ? `<figcaption>${b.meta.caption}</figcaption>` : "";
        return `<figure><img src="${url}" alt="${b?.meta?.alt || ""}" />${caption}</figure>`;
      }
      if (type === "youtube" && (b?.meta?.youtubeId || b?.meta?.url || text)) {
        const id = b.meta?.youtubeId || b.meta?.url || text;
        const caption = b.meta?.caption ? `<figcaption>${b.meta.caption}</figcaption>` : "";
        return `<figure class="wp-block-embed-youtube" data-block-type="youtube" data-youtube-id="${id}"><div class="video-container"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="YouTube video player" frameborder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe></div>${caption}</figure>`;
      }
      if (type === "button") {
        const label = b.content || b.meta?.label || "Learn More";
        const url = b.meta?.url || "#";
        const align = b.meta?.align || "center";
        const style = b.meta?.style || "primary";
        const size = b.meta?.size || "md";
        const radius = b.meta?.radius || "rounded-lg";
        const target = b.meta?.newTab ? ' target="_blank" rel="noopener noreferrer"' : "";
        const customBg = b.meta?.bgColor ? `background-color: ${b.meta.bgColor};` : "";
        const customColor = b.meta?.textColor ? `color: ${b.meta.textColor};` : "";
        const styleAttr = (customBg || customColor) ? ` style="${customBg} ${customColor}"` : "";
        return `<div class="wp-block-button-wrapper my-6" data-block-type="button" data-align="${align}" style="text-align: ${align};"><a href="${url}"${target} class="wp-block-button wp-block-button--${style} wp-block-button--size-${size} ${radius}" data-style="${style}" data-size="${size}" data-radius="${radius}"${styleAttr}>${label}</a></div>`;
      }
      if (type === "divider" || type === "hr") return `<hr />`;
      if (type === "bulleted_list" || type === "ul") return `<ul>${text}</ul>`;
      if (type === "numbered_list" || type === "ol") return `<ol>${text}</ol>`;
      if (type === "table") return text;
      return text ? `<p>${text}</p>` : "";
    })
    .join("");
}

export function BlogPostClientView({
  initialPost,
  allPosts,
  authorProfile: profile,
  initialCategories = [],
}: BlogPostClientViewProps) {
  const [localViews, setLocalViews] = useState<{ slug: string; count: number }>();
  const post = localViews?.slug === initialPost.slug
    ? { ...initialPost, views: localViews.count }
    : initialPost;
  const [openFaqIds, setOpenFaqIds] = useState<Set<string>>(new Set([initialPost.faqs?.[0]?.id || "faq-1"]));
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);

  const categoriesList = useMemo(() => {
    const fromPosts = allPosts.flatMap((p) => [p.category, ...(p.categories || [])]).filter(Boolean);
    const fromCurrent = [initialPost.category, ...(initialPost.categories || [])].filter(Boolean);
    return Array.from(new Set([...BLOG_CATEGORIES, ...initialCategories, ...fromCurrent, ...fromPosts]));
  }, [allPosts, initialCategories, initialPost]);

  useEffect(() => {
    try {
      const viewsKey = `framecipher_views_${initialPost.slug}`;
      const count = (Number(localStorage.getItem(viewsKey)) || 0) + 1;
      localStorage.setItem(viewsKey, String(count));
      setLocalViews({ slug: initialPost.slug, count });
    } catch {}
  }, [initialPost.slug]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
        setReadingProgress(progress);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const contentEl = document.querySelector(".blog-article-content");
    if (!contentEl) return;

    const tables = contentEl.querySelectorAll("table");
    tables.forEach((table) => {
      if (!table.parentElement?.classList.contains("blog-table-scroll")) {
        const wrapper = document.createElement("div");
        wrapper.className = "blog-table-wrapper";
        const scroll = document.createElement("div");
        scroll.className = "blog-table-scroll";
        const hint = document.createElement("div");
        hint.className = "blog-table-hint";
        hint.innerHTML = "<span>↔ Scroll horizontally to view full table</span>";

        table.parentNode?.insertBefore(wrapper, table);
        scroll.appendChild(table);
        wrapper.appendChild(scroll);
        wrapper.appendChild(hint);
      }
    });
  }, [post.content, post.blocks]);

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    }
  };

  const articleUrl = (post.canonicalUrl || `${BASE_URL}/blog/${post.slug}`).replace(/\/$/, "");
  const authorSlug = authorSlugOf(profile, post.author);
  const authorId = `${BASE_URL}/authors/${authorSlug}#person`;
  const cleanTitle = String(post.title ?? "").replace(/\s+/g, " ").trim();

  const schemaJson = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": post.schemaType || "BlogPosting",
        "@id": `${articleUrl}#article`,
        headline: cleanTitle,
        description: post.metaDescription || post.excerpt,
        image: post.featuredImage?.url
          ? (post.featuredImage.url.startsWith("http") ? post.featuredImage.url : `${BASE_URL}${post.featuredImage.url}`)
          : `${BASE_URL}/og-image.png`,
        author: {
          "@id": authorId,
        },
        publisher: {
          "@id": `${BASE_URL}/#organization`,
        },
        mainEntityOfPage: {
          "@id": `${articleUrl}#webpage`,
        },
        datePublished: post.publishDate ? `${post.publishDate}T00:00:00.000Z` : undefined,
      },
      {
        "@type": "Person",
        "@id": authorId,
        name: post.author,
        url: `${BASE_URL}/authors/${authorSlug}`,
        jobTitle: post.authorRole || "Founder & Lead Strategist",
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "American International University-Bangladesh (AIUB)",
          url: "https://aiub.edu",
        },
        worksFor: {
          "@id": `${BASE_URL}/#organization`,
        },
      },
      {
        "@type": "WebPage",
        "@id": `${articleUrl}#webpage`,
        url: articleUrl,
        name: `${cleanTitle} | Frame Cipher`,
        isPartOf: {
          "@id": `${BASE_URL}/#website`,
        },
        about: {
          "@id": `${articleUrl}#article`,
        },
        breadcrumb: {
          "@id": `${articleUrl}#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${articleUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${BASE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${BASE_URL}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: cleanTitle,
            item: articleUrl,
          },
        ],
      },
      ...(post.faqs && post.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${articleUrl}#faq`,
              mainEntity: post.faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: f.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  const relatedPosts = useMemo(() => {
    const sameCat = allPosts.filter(
      (p) => p.slug !== post.slug && p.category?.toLowerCase() === post.category?.toLowerCase()
    );
    if (sameCat.length >= 2) return sameCat.slice(0, 2);
    const others = allPosts.filter(
      (p) => p.slug !== post.slug && !sameCat.some((sc) => sc.slug === p.slug)
    );
    return [...sameCat, ...others].slice(0, 2);
  }, [allPosts, post.slug, post.category]);

  return (
    <article className="min-h-screen bg-[#09090B] text-[#FAFAFA] relative overflow-x-hidden">
      {/* Schema.org Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaJson).replace(/</g, "\\u003c"),
        }}
      />

      {/* Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-0.5 bg-purple-600 z-50 transition-[width] duration-75"
        style={{ width: `${readingProgress}%` }}
      />

      {/* ARTICLE EDITORIAL HEADER (Design System v3.0.0: Clean Breadcrumb + Unobstructed H1) */}
      <header className="relative border-b border-white/[0.08] bg-[#09090B] pt-28 pb-14 px-4 sm:px-6 md:px-8">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Clean Breadcrumbs */}
          <nav aria-label="Breadcrumbs" className="flex items-center gap-2 font-mono text-xs text-zinc-400 flex-wrap">
            <Link href="/" className="hover:text-white transition-colors duration-200">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600" aria-hidden="true" />
            <Link href="/blog" className="hover:text-white transition-colors duration-200">
              Blog
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600" aria-hidden="true" />
            <Link
              href={`/blog/category/${blogCategorySlug(post.category)}`}
              className="text-purple-400 hover:text-purple-300 transition-colors duration-200"
            >
              {post.category}
            </Link>
          </nav>

          <div className="space-y-4 max-w-4xl">
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.04] tracking-tight text-white">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-normal max-w-3xl">
                {post.excerpt}
              </p>
            )}
          </div>

          {/* Author Metadata Bar */}
          <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <Link
              href={`/authors/${authorSlugOf(profile, post.author)}`}
              className="flex items-center gap-3.5 group"
            >
              {profile?.image?.url ? (
                <div className="w-11 h-11 rounded-full overflow-hidden bg-[#18181B] border border-white/[0.08] shrink-0">
                  <img
                    src={profile.image.url}
                    alt={profile.image.alt || profile.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              ) : (
                <div className="w-11 h-11 rounded-full bg-purple-600 text-white flex items-center justify-center font-mono font-medium text-sm shrink-0">
                  {initialsOf(profile?.name || post.author)}
                </div>
              )}
              <div>
                <div className="text-sm font-medium text-white group-hover:text-purple-300 transition-colors duration-200">
                  {profile?.name || post.author}
                </div>
                <div className="text-xs font-mono text-zinc-400 mt-0.5">
                  {profile?.jobTitle || post.authorRole || "Founder & Lead Strategist"} &middot; {profile?.worksFor || "FrameCipher"}
                </div>
              </div>
            </Link>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                <span>{post.publishDate}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                <span>{post.readTime}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Eye className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                <span>
                  {post.views > 0
                    ? `${post.views.toLocaleString()} ${post.views === 1 ? "read" : "reads"}`
                    : "Verified"}
                </span>
              </span>
              <button
                type="button"
                onClick={handleShare}
                className="min-h-[40px] px-4 py-2 rounded-full border border-white/[0.14] bg-white/[0.03] hover:border-purple-600 hover:bg-purple-600 text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors duration-200 cursor-pointer"
                title="Copy link to clipboard"
              >
                {copiedUrl ? <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> : <Share2 className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{copiedUrl ? "Copied" : "Share"}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ARTICLE BODY & SIDEBAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Main Content (8 Cols) */}
          <main className="lg:col-span-8 space-y-10 min-w-0 max-w-full overflow-hidden">
            {/* Pure Editorial Featured Image */}
            {post.featuredImage?.url && (
              <figure className="space-y-2.5">
                <div className="relative w-full aspect-16/9 rounded-2xl overflow-hidden border border-white/[0.08] bg-[#121214] group">
                  <img
                    src={post.featuredImage.url}
                    alt={post.featuredImage.alt || post.title}
                    className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src = "/logo.png";
                    }}
                  />
                </div>
                {post.featuredImage.caption && (
                  <figcaption className="flex items-center justify-between px-1 text-xs text-zinc-400">
                    <span>{post.featuredImage.caption}</span>
                    <span className="font-mono text-[11px] text-zinc-500">FrameCipher Media</span>
                  </figcaption>
                )}
              </figure>
            )}

            {/* Table of Contents */}
            {post.tableOfContents && post.tableOfContents.length > 0 && (
              <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 space-y-4 transition-colors duration-200 hover:border-white/[0.16]">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <FileText className="h-5 w-5 text-purple-600" strokeWidth={1.9} aria-hidden="true" />
                    <h2 className="font-heading text-lg font-medium tracking-tight text-white">
                      Table of Contents
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-zinc-400 tabular-nums">
                    {post.tableOfContents.length} Sections
                  </span>
                </div>
                <ol className="space-y-2.5 pt-1">
                  {post.tableOfContents.map((item, idx) => (
                    <li key={item.id} className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs text-purple-400 shrink-0 tabular-nums">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <a
                        href={`#${item.id}`}
                        className="text-sm font-normal text-zinc-300 hover:text-white transition-colors duration-200 leading-snug"
                      >
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Structured Sections */}
            {post.sections && post.sections.length > 0 ? (
              <div className="space-y-10">
                {post.sections.map((section) => (
                  <section key={section.id} id={section.id} className="space-y-5 scroll-mt-24">
                    <h2 className="font-heading text-2xl sm:text-3xl font-medium leading-tight tracking-tight text-white">
                      {section.heading}
                    </h2>

                    {section.paragraphs?.map((p, idx) => (
                      <p key={idx} className="text-base sm:text-lg text-zinc-300 leading-relaxed break-words max-w-full font-normal">
                        {p}
                      </p>
                    ))}

                    {section.callout && (
                      <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 space-y-2 border-l-2 border-l-purple-600 transition-colors duration-200 hover:border-white/[0.16]">
                        <h3 className="font-heading text-base font-medium tracking-tight text-white">
                          {section.callout.title}
                        </h3>
                        <p className="text-base text-zinc-200 font-normal leading-relaxed break-words max-w-full">
                          {section.callout.message}
                        </p>
                      </div>
                    )}

                    {section.formula && (
                      <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 space-y-3 max-w-full transition-colors duration-200 hover:border-white/[0.16]">
                        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
                          <span className="font-mono text-xs text-zinc-300">
                            Mathematical Formulation
                          </span>
                          <span className="font-mono text-xs text-zinc-500">LaTeX</span>
                        </div>
                        <div className="font-mono text-sm sm:text-base text-purple-300 bg-[#09090B] p-4 rounded-xl border border-white/[0.08] overflow-x-auto max-w-full">
                          {section.formula.latex}
                        </div>
                        {section.formula.description && (
                          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed break-words">
                            {section.formula.description}
                          </p>
                        )}
                        {section.formula.variables && (
                          <div className="pt-3 border-t border-white/[0.08] grid grid-cols-1 gap-2 text-xs">
                            {section.formula.variables.map((v, i) => (
                              <div key={i} className="flex items-baseline gap-2">
                                <span className="font-mono font-medium text-purple-400">{v.symbol}:</span>
                                <span className="text-zinc-300 break-words">{v.label}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </section>
                ))}
              </div>
            ) : (post.content || (post.blocks && post.blocks.length > 0)) ? (
              <div
                className="blog-article-content text-base leading-relaxed space-y-4 prose prose-invert max-w-full break-words text-[#D4D4D8] overflow-hidden"
                dangerouslySetInnerHTML={{
                  __html: sanitizeBlogHtml(post.content || blocksToHtml(post.blocks || [])),
                }}
              />
            ) : null}

            {/* FAQ Section */}
            {post.faqs && post.faqs.length > 0 && (
              <div className="pt-10 border-t border-white/[0.08] space-y-6">
                <h2 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-white">
                  Frequently Asked Questions
                </h2>

                <div className="space-y-3">
                  {post.faqs.map((faq) => {
                    const isOpen = openFaqIds.has(faq.id);
                    return (
                      <div
                        key={faq.id}
                        className="rounded-2xl border border-white/[0.08] bg-[#121214] overflow-hidden transition-colors duration-200 hover:border-white/[0.16]"
                      >
                        <button
                          type="button"
                          onClick={() => toggleFaq(faq.id)}
                          className="w-full min-h-[56px] p-5 sm:p-6 flex items-center justify-between text-left gap-4 transition-colors duration-200 cursor-pointer"
                        >
                          <span className="font-medium text-sm sm:text-base text-white">
                            {faq.question}
                          </span>
                          {isOpen ? (
                            <ChevronUp className="h-5 w-5 text-purple-600 shrink-0" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-zinc-400 shrink-0" aria-hidden="true" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="px-5 sm:px-6 pb-6 pt-3 text-sm sm:text-base text-zinc-300 leading-relaxed border-t border-white/[0.08]">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Tags (Clean Inline List) */}
            {post.tags && post.tags.length > 0 && (
              <div className="pt-8 border-t border-white/[0.08] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-zinc-400">
                <span className="text-zinc-500">Topics:</span>
                {post.tags.map((tag, idx) => (
                  <span key={idx} className="text-zinc-300">
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Bottom Author Card */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 transition-colors duration-200 hover:border-white/[0.16]">
              <Link
                href={`/authors/${authorSlugOf(profile, post.author)}`}
                className="shrink-0 block group"
              >
                {profile?.image?.url ? (
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#18181B] border border-white/[0.08] shrink-0">
                    <img
                      src={profile.image.url}
                      alt={profile.image.alt || profile.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>
                ) : (
                  <div className="w-20 h-20 rounded-xl bg-purple-600 text-white flex items-center justify-center font-mono font-bold text-2xl shrink-0">
                    {initialsOf(profile?.name || post.author)}
                  </div>
                )}
              </Link>
              <div className="space-y-3 text-center sm:text-left flex-1 min-w-0">
                <div className="space-y-1">
                  <Link
                    href={`/authors/${authorSlugOf(profile, post.author)}`}
                    className="font-heading font-medium text-xl text-white tracking-tight hover:text-purple-300 transition-colors duration-200 block"
                  >
                    {profile?.name || post.author}
                  </Link>
                  <div className="font-mono text-xs text-purple-400">
                    {profile?.jobTitle || post.authorRole || "Founder & Lead Strategist"}
                  </div>
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed text-justify">
                  {profile?.bio || profile?.shortBio ||
                    "Strategist and contributor at FrameCipher, architecting high-converting digital systems, growth funnels, and technical marketing infrastructure."}
                </p>

                {(profile?.socialLinks && Object.values(profile.socialLinks).some((v) => v && v.trim())) ? (
                  <div className="flex flex-wrap gap-3 pt-1 justify-center sm:justify-start">
                    {Object.entries(profile.socialLinks)
                      .filter(([, value]) => value && value.trim())
                      .map(([key, value]) => (
                        <a
                          key={key}
                          href={value}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono text-zinc-400 hover:text-white transition-colors duration-200 inline-flex items-center gap-1.5"
                          aria-label={key}
                        >
                          <SocialIcon name={key} className="h-3.5 w-3.5 text-purple-600" />
                          <span>{SOCIAL_LABELS[key] || key}</span>
                        </a>
                      ))}
                  </div>
                ) : null}

                <div className="pt-2">
                  <PosterButton
                    href={`/authors/${authorSlugOf(profile, post.author)}`}
                    variant="outline"
                  >
                    View Full Profile
                  </PosterButton>
                </div>
              </div>
            </div>

            {/* Related Articles */}
            {relatedPosts.length > 0 && (
              <section className="pt-12 border-t border-white/[0.08] space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-white">
                    Related Articles
                  </h2>
                  <Link
                    href="/blog"
                    className="font-mono text-xs text-zinc-300 hover:text-white inline-flex items-center gap-1 transition-colors duration-200"
                  >
                    <span>View all</span>
                    <ChevronRight className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {relatedPosts.map((rel) => (
                    <article
                      key={rel.slug}
                      className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] flex flex-col justify-between space-y-5"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2 font-mono text-xs text-zinc-400 tabular-nums">
                          <span className="text-purple-400 truncate">{rel.category}</span>
                          <span className="shrink-0">{rel.readTime}</span>
                        </div>
                        <Link href={`/blog/${rel.slug}`} prefetch={false} className="block">
                          <h3 className="font-heading text-lg font-medium leading-snug tracking-tight text-white line-clamp-2">
                            {rel.title}
                          </h3>
                        </Link>
                        <p className="text-sm text-zinc-300 line-clamp-2 leading-relaxed">
                          {rel.excerpt}
                        </p>
                      </div>
                      <div className="pt-4 border-t border-white/[0.08] flex items-center justify-end">
                        <Link
                          href={`/blog/${rel.slug}`}
                          prefetch={false}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.03] px-4 py-2 text-xs font-medium text-white transition-colors duration-200 group-hover:border-purple-600 group-hover:bg-purple-600"
                        >
                          <span>Read Article</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </main>

          {/* Sticky Sidebar (4 Cols) */}
          <div className="lg:col-span-4 min-w-0 sticky top-24 self-start">
            <WordPressSidebar
              categories={categoriesList}
              activeCategory={post.category}
              recentPosts={allPosts}
              currentPostSlug={post.slug}
            />
          </div>
        </div>
      </div>

      {/* Signature Bottom Master CTA (HomeCTA Design System v3.0.0) */}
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
    </article>
  );
}
