"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { BlogPostItem } from "@/types/blog";
import { isLegacyDemoPost } from "@/lib/blog/getBlogPosts";
import { CANONICAL_BLOG_POSTS } from "@/lib/blog/canonicalPosts";
import { WordPressEditor } from "@/components/admin/cms/WordPressEditor";
import { revalidateSitemaps } from "@/lib/actions/revalidateSitemap";
import { getAdminBlogPostsFromFirestore, saveBlogPostToFirestore, deleteBlogPostFromFirestore } from "@/lib/firebase";
import {
  PageContainer,
  StatCard,
  Card,
  Tabs,
  SearchInput,
  Button,
  IconButton,
  Badge,
  EmptyState,
  tableClass,
  theadClass,
  thClass,
  tdClass,
  trClass,
  cx,
} from "@/components/admin/ui";
import {
  FileText,
  Plus,
  Edit,
  Trash2,
  Eye,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Image as ImageIcon,
  Search,
  CheckSquare,
  Square,
  Award,
  BookOpen,
} from "lucide-react";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function canonicalSectionsToHtml(sections: typeof CANONICAL_BLOG_POSTS[number]["sections"]): string {
  return sections
    .map((section) => {
      const heading = `<${section.level}>${escapeHtml(section.heading)}</${section.level}>`;
      const paragraphs = section.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("");
      const formula = section.formula
        ? `<pre><code>${escapeHtml(section.formula.latex)}\n\n${escapeHtml(section.formula.description)}</code></pre>`
        : "";
      const callout = section.callout
        ? `<blockquote><strong>${escapeHtml(section.callout.title)}</strong><br>${escapeHtml(section.callout.message)}</blockquote>`
        : "";
      return `${heading}${paragraphs}${formula}${callout}`;
    })
    .join("");
}

// Helper to convert code-defined canonical posts into editable BlogPostItem format
function getCanonicalAsBlogItems(): BlogPostItem[] {
  return CANONICAL_BLOG_POSTS.map((c) => ({
    id: c.id,
    title: c.title,
    slug: c.slug,
    category: c.category,
    categories: c.categories || [c.category],
    status: (c.status as "published" | "draft" | "scheduled") || "published",
    author: c.author,
    publishDate: c.publishDate,
    views: typeof c.views === "number" ? c.views : 0,
    wordCount: c.wordCount || 1800,
    seoScore: typeof c.seoScore === "number" ? c.seoScore : null,
    featuredImage: c.featuredImage,
    focusKeyword: c.focusKeyword,
    canonicalUrl: c.canonicalUrl,
    relatedToolSlugs: c.relatedToolSlugs,
    schemaType: c.schemaType || "TechArticle",
    faqs: c.faqs || [],
    excerpt: c.excerpt,
    metaDescription: c.metaDescription,
    seoTitle: c.title,
    tags: c.tags || [],
    blocks: [],
    content: canonicalSectionsToHtml(c.sections),
    visibility: "public",
    postPassword: "",
    allowComments: true,
    allowPingbacks: true,
  }));
}

// Seamless 2-way merger: Code files + Dashboard edits
function mergeCanonicalWithCustom(customList: BlogPostItem[]): BlogPostItem[] {
  const canonicalList = getCanonicalAsBlogItems();
  const customMap = new Map<string, BlogPostItem>();

  customList.filter((item) => !isLegacyDemoPost(item)).forEach((item) => {
    if (item.slug) customMap.set(item.slug, item);
    if (item.id) customMap.set(item.id, item);
  });

  const merged: BlogPostItem[] = [];

  canonicalList.forEach((c) => {
    const override = customMap.get(c.slug) || customMap.get(c.id);
    if (override) {
      merged.push({ ...c, ...override });
      customMap.delete(c.slug);
      customMap.delete(c.id);
    } else {
      merged.push(c);
    }
  });

  // Append any newly created custom articles from dashboard
  customMap.forEach((item) => {
    if (!merged.some((m) => m.id === item.id || m.slug === item.slug)) {
      merged.push(item);
    }
  });

  return merged;
}

export default function BlogCmsPage() {
  const [posts, setPosts] = useState<BlogPostItem[]>(getCanonicalAsBlogItems());
  const [activeTab, setActiveTab] = useState<"all" | "published" | "draft">("all");
  const [search, setSearch] = useState("");
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Partial<BlogPostItem> | null>(null);

  // Bulk Selection State for Blog Posts
  const [selectedPostIds, setSelectedPostIds] = useState<Set<string>>(new Set());

  // Show rejected Firestore writes before changing the visible list.
  const [saveError, setSaveError] = useState<string | null>(null);

  // Firestore is the source of truth; local browser data never impersonates it.
  useEffect(() => {
    async function loadPosts() {
      try {
        const remote = await getAdminBlogPostsFromFirestore();
        setPosts(mergeCanonicalWithCustom(remote.filter((p) => !isLegacyDemoPost(p))));
        setSaveError(null);
      } catch (error: any) {
        setSaveError(error?.message || "Could not load posts from Firestore.");
      }
    }
    void loadPosts();
  }, []);

  const handleOpenNew = () => {
    setSaveError(null);
    setEditingPost({
      title: "",
      slug: "",
      category: "Growth Marketing",
      status: "draft",
      author: "Mahedi Hasan Perves",
      wordCount: 0,
      seoScore: null,
      focusKeyword: "",
      canonicalUrl: "",
      featuredImage: {
        url: "",
        alt: "",
        hasAlt: false,
      },
      relatedToolSlugs: ["webflow-development", "performance-marketing"],
    });
    setIsEditorOpen(true);
  };

  const handleEditPost = (post: BlogPostItem) => {
    setSaveError(null);
    setEditingPost(post);
    setIsEditorOpen(true);
  };

  const handleDeletePost = async (id: string) => {
    if (confirm("Are you sure you want to delete this dispatch?")) {
      const result = await deleteBlogPostFromFirestore(id);
      if (!result.success) {
        setSaveError(result.error || "Could not delete post from Firestore.");
        return;
      }
      const deletedPost = posts.find((p) => p.id === id);
      setPosts((current) => current.filter((p) => p.id !== id));
      setSaveError(null);
      void revalidateSitemaps(["post", "category"], { slug: deletedPost?.slug }).catch(() => {});
      setSelectedPostIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  };

  // Bulk Selection Handlers
  const toggleSelectOne = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSelectedPostIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selectedPostIds.size === filteredPosts.length && filteredPosts.length > 0) {
      setSelectedPostIds(new Set());
    } else {
      setSelectedPostIds(new Set(filteredPosts.map((p) => p.id)));
    }
  };

  const handleBulkDelete = async () => {
    const count = selectedPostIds.size;
    if (count === 0) return;
    if (!confirm(`Are you sure you want to permanently delete ${count} selected articles?`)) return;

    const ids = [...selectedPostIds];
    const results = await Promise.all(ids.map((id) => deleteBlogPostFromFirestore(id)));
    const deleted = new Set(ids.filter((_, index) => results[index].success));
    setPosts((current) => current.filter((p) => !deleted.has(p.id)));
    setSelectedPostIds(new Set(ids.filter((id) => !deleted.has(id))));
    const failure = results.find((result) => !result.success);
    setSaveError(failure ? failure.error || "Some posts could not be deleted." : null);
    if (deleted.size > 0) void revalidateSitemaps(["post", "category"]).catch(() => {});
  };

  const handleSaveFromEditor = async (savedPost: BlogPostItem) => {
    const result = await saveBlogPostToFirestore(savedPost);
    if (!result.success) {
      setSaveError(result.error || "Could not save post to Firestore.");
      return false;
    }
    const previousSlug = editingPost?.slug;
    setPosts((current) => mergeCanonicalWithCustom([
      savedPost,
      ...current.filter((post) => post.id !== savedPost.id && post.slug !== savedPost.slug),
    ]));
    setSaveError(null);
    setIsEditorOpen(false);
    void revalidateSitemaps(["post", "category"], {
      slug: savedPost.slug,
      previousSlug,
    }).catch(() => {});
    return true;
  };

  const handleToggleFeatured = async (post: BlogPostItem) => {
    const nextStatus = !post.isFeatured;
    // Immediate optimistic update
    setPosts((current) =>
      current.map((p) => {
        if (p.id === post.id) return { ...p, isFeatured: nextStatus };
        if (nextStatus) return { ...p, isFeatured: false };
        return p;
      })
    );

    const updatedPost = { ...post, isFeatured: nextStatus };
    const res = await saveBlogPostToFirestore(updatedPost);
    if (!res.success) {
      setSaveError(res.error || "Failed to update featured post.");
      return;
    }

    if (nextStatus) {
      const previouslyFeatured = posts.find((p) => p.isFeatured && p.id !== post.id);
      if (previouslyFeatured) {
        await saveBlogPostToFirestore({ ...previouslyFeatured, isFeatured: false });
      }
    }

    void revalidateSitemaps(["post", "category"], { slug: post.slug }).catch(() => {});
  };

  const filteredPosts = posts.filter((p) => {
    const matchesTab = activeTab === "all" || p.status === activeTab;
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const isAllSelected =
    filteredPosts.length > 0 && selectedPostIds.size === filteredPosts.length;

  const publishedCount = posts.filter((p) => p.status === "published").length;
  const draftCount = posts.filter((p) => p.status === "draft").length;
  const altCompliancePct = Math.round(
    (posts.filter((p) => p.featuredImage?.hasAlt).length / (posts.length || 1)) * 100
  );
  const scoredPosts = posts.filter((p) => typeof p.seoScore === "number");
  const avgSeoScore = scoredPosts.length
    ? Math.round(
        scoredPosts.reduce((sum, p) => sum + (p.seoScore || 0), 0) / scoredPosts.length
      )
    : null;
  const avgWordCount = posts.length
    ? Math.round(posts.reduce((sum, p) => sum + (p.wordCount || 0), 0) / posts.length)
    : 0;

  const tabItems: Array<{ id: "all" | "published" | "draft"; label: string; count: number }> = [
    { id: "all", label: "All", count: posts.length },
    { id: "published", label: "Published", count: publishedCount },
    { id: "draft", label: "Drafts", count: draftCount },
  ];

  return (
    <div>
      <AdminHeader
        title="Blog CMS"
        subtitle="Manage strategic growth playbooks, SEO parameters, and article publishing"
        actions={
          <Button variant="primary" size="md" icon={Plus} onClick={handleOpenNew}>
            New guide
          </Button>
        }
      />

      <PageContainer>
        {saveError && (
          <div
            role="alert"
            className="flex items-start justify-between gap-4 rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4"
          >
            <div className="flex items-start gap-2.5 min-w-0">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#991B1B]">
                  Changes were not saved to the server
                </p>
                <p className="mt-0.5 break-words text-sm text-[#B91C1C]">{saveError}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setSaveError(null)} className="text-[#991B1B] hover:bg-[#FEE2E2]">
              Dismiss
            </Button>
          </div>
        )}

        {/* Top 4 KPI Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Published guides"
            value={publishedCount}
            icon={FileText}
            hint={`${posts.length} total in library`}
          />
          <StatCard
            label="Image alt SEO"
            value={`${altCompliancePct}%`}
            icon={ImageIcon}
            hint="Compliant cover alt text"
          />
          <StatCard
            label="Average SEO score"
            value={avgSeoScore !== null ? `${avgSeoScore} / 100` : "—"}
            icon={Award}
            hint={
              scoredPosts.length
                ? `Across ${scoredPosts.length} analysed posts`
                : "No scored posts yet"
            }
          />
          <StatCard
            label="Avg article length"
            value={posts.length ? `${avgWordCount.toLocaleString()} w` : "—"}
            icon={BookOpen}
            hint="Average words per post"
          />
        </div>

        {/* Action Toolbar & Filters */}
        <Card className="p-3.5 sm:p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:flex-1">
              <div className="overflow-x-auto">
                <Tabs tabs={tabItems} value={activeTab} onChange={setActiveTab as (id: string) => void} />
              </div>
              <SearchInput
                icon={Search}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles or categories..."
                className="w-full sm:max-w-xs"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant={isAllSelected ? "subtle" : "secondary"}
                size="sm"
                icon={isAllSelected ? CheckSquare : Square}
                onClick={toggleSelectAll}
              >
                {isAllSelected ? "Deselect all" : "Select all"}
              </Button>
            </div>
          </div>
        </Card>

        {/* Bulk Actions Bar */}
        {selectedPostIds.size > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DDD6FE] bg-[#F5F3FF] px-4 py-3 text-sm">
            <div className="flex items-center gap-2 font-medium text-[#6D28D9]">
              <CheckSquare className="h-4 w-4" />
              <span className="adm-num">
                {selectedPostIds.size} {selectedPostIds.size === 1 ? "article" : "articles"} selected
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={() => setSelectedPostIds(new Set())}>
                Cancel
              </Button>
              <Button
                variant="danger"
                size="sm"
                icon={Trash2}
                onClick={handleBulkDelete}
                className="bg-[#DC2626] text-white border-[#DC2626] hover:bg-[#B91C1C]"
              >
                Delete ({selectedPostIds.size})
              </Button>
            </div>
          </div>
        )}

        {/* Mobile Card List (< md) */}
        <div className="space-y-3 md:hidden">
          {filteredPosts.length === 0 ? (
            <Card>
              <EmptyState
                icon={FileText}
                title="No articles found"
                description="Try adjusting your search or filter, or write a new guide."
              />
            </Card>
          ) : (
            filteredPosts.map((post) => {
              const isChecked = selectedPostIds.has(post.id);
              return (
                <Card
                  key={post.id}
                  className={cx("space-y-3 p-4", isChecked && "border-[#DDD6FE] bg-[#F5F3FF]/60")}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleSelectOne(post.id)}
                        className="mt-1 h-4 w-4 rounded border-[#D4D4D8] cursor-pointer"
                      />
                      <div className="min-w-0">
                        <div className="line-clamp-2 text-sm font-semibold leading-snug text-[#09090B]">
                          {post.title}
                        </div>
                        <div className="mt-0.5 truncate font-mono text-xs text-[#71717A]">
                          /blog/{post.slug}
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-0.5">
                      <IconButton icon={Edit} label="Edit article" size="sm" onClick={() => handleEditPost(post)} />
                      <a
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#71717A] transition-colors hover:bg-[#F4F4F5] hover:text-[#09090B]"
                        title="View live"
                      >
                        <Eye className="h-4 w-4" />
                      </a>
                      <IconButton
                        icon={Trash2}
                        label="Delete article"
                        size="sm"
                        onClick={() => handleDeletePost(post.id)}
                        className="hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-[#F4F4F5] pt-3">
                    <Badge tone="accent">{post.category}</Badge>
                    <Badge tone={post.status === "published" ? "success" : "neutral"} dot>
                      {post.status}
                    </Badge>
                    <button
                      type="button"
                      onClick={() => handleToggleFeatured(post)}
                      className={cx(
                        "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium transition-colors",
                        post.isFeatured
                          ? "border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]"
                          : "border-[#E4E4E7] bg-white text-[#71717A] hover:text-[#09090B]"
                      )}
                    >
                      <Sparkles className={cx("h-3 w-3", post.isFeatured && "fill-[#F59E0B] text-[#F59E0B]")} />
                      <span>{post.isFeatured ? "Featured" : "Pin"}</span>
                    </button>
                    {post.seoScore === null ? (
                      <Badge tone="neutral">SEO: —</Badge>
                    ) : (
                      <Badge tone="success">SEO: {post.seoScore}/100</Badge>
                    )}
                    <span className="adm-num ml-auto text-xs text-[#71717A]">
                      {post.wordCount.toLocaleString()} words
                    </span>
                  </div>
                </Card>
              );
            })
          )}
        </div>

        {/* Desktop Posts Table (>= md) — Fits cleanly with zero horizontal overflow */}
        <Card padded={false} className="hidden overflow-hidden md:block">
          {filteredPosts.length === 0 ? (
            <EmptyState
              icon={FileText}
              title="No articles found"
              description="Try adjusting your search or filter, or create a new guide."
              action={
                <Button variant="primary" size="sm" icon={Plus} onClick={handleOpenNew}>
                  New guide
                </Button>
              }
            />
          ) : (
            <div className="w-full overflow-x-auto">
              <table className={cx(tableClass, "table-fixed")}>
                <thead className={theadClass}>
                  <tr>
                    <th className="w-11 px-4 py-3">
                      <input
                        type="checkbox"
                        checked={isAllSelected}
                        onChange={toggleSelectAll}
                        aria-label="Select all articles"
                        className="h-4 w-4 cursor-pointer rounded border-[#D4D4D8]"
                      />
                    </th>
                    <th className={cx(thClass, "w-[44%]")}>Article</th>
                    <th className={cx(thClass, "w-[16%]")}>Category</th>
                    <th className={cx(thClass, "w-[14%]")}>SEO &amp; alt</th>
                    <th className={cx(thClass, "w-[14%]")}>Status</th>
                    <th className={cx(thClass, "w-[12%] text-right")}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPosts.map((post) => {
                    const isChecked = selectedPostIds.has(post.id);
                    return (
                      <tr
                        key={post.id}
                        className={cx(trClass, isChecked && "bg-[#F5F3FF]/60 hover:bg-[#F5F3FF]")}
                      >
                        <td className="px-4 py-3.5 align-middle">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleSelectOne(post.id)}
                            aria-label={`Select ${post.title}`}
                            className="h-4 w-4 cursor-pointer rounded border-[#D4D4D8]"
                          />
                        </td>

                        <td className={cx(tdClass, "min-w-0 py-3.5")}>
                          <div className="flex min-w-0 items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleEditPost(post)}
                              className="truncate text-left text-sm font-semibold text-[#09090B] transition-colors hover:text-[#7C3AED]"
                              title={post.title}
                            >
                              {post.title}
                            </button>
                            {post.isFeatured && (
                              <span
                                className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#FDE68A] bg-[#FFFBEB] px-1.5 py-0.5 text-[11px] font-medium text-[#B45309]"
                                title="Featured article"
                              >
                                <Sparkles className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" />
                                Featured
                              </span>
                            )}
                          </div>
                          <div className="mt-1 flex min-w-0 items-center gap-2 text-xs text-[#71717A]">
                            <span className="truncate font-mono">/blog/{post.slug}</span>
                            <span className="shrink-0" aria-hidden="true">·</span>
                            <span className="adm-num shrink-0 whitespace-nowrap">
                              {post.wordCount.toLocaleString()} words
                            </span>
                            {post.author && (
                              <>
                                <span className="hidden shrink-0 xl:inline" aria-hidden="true">·</span>
                                <span className="hidden shrink-0 whitespace-nowrap xl:inline">
                                  {post.author}
                                </span>
                              </>
                            )}
                          </div>
                        </td>

                        <td className={cx(tdClass, "py-3.5")}>
                          <Badge tone="accent" className="max-w-full truncate">
                            {post.category}
                          </Badge>
                        </td>

                        <td className={cx(tdClass, "py-3.5")}>
                          <div className="flex flex-col items-start gap-1">
                            {post.seoScore === null ? (
                              <span className="adm-num text-xs font-medium text-[#71717A]">
                                Not analysed
                              </span>
                            ) : (
                              <span className="adm-num text-xs font-semibold text-[#15803D]">
                                {post.seoScore}/100 SEO
                              </span>
                            )}
                            {post.featuredImage?.hasAlt ? (
                              <span className="inline-flex items-center gap-1 text-[11px] text-[#15803D]">
                                <CheckCircle2 className="h-3 w-3" />
                                Alt OK
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[11px] text-[#B45309]">
                                <AlertTriangle className="h-3 w-3" />
                                Missing alt
                              </span>
                            )}
                          </div>
                        </td>

                        <td className={cx(tdClass, "py-3.5")}>
                          <div className="flex items-center gap-1.5">
                            <Badge tone={post.status === "published" ? "success" : "neutral"} dot>
                              {post.status === "published" ? "Published" : "Draft"}
                            </Badge>
                            <button
                              type="button"
                              onClick={() => handleToggleFeatured(post)}
                              className={cx(
                                "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border transition-colors",
                                post.isFeatured
                                  ? "border-[#FDE68A] bg-[#FFFBEB] text-[#D97706] hover:bg-[#FEF3C7]"
                                  : "border-transparent text-[#A1A1AA] hover:border-[#E4E4E7] hover:bg-[#F4F4F5] hover:text-[#3F3F46]"
                              )}
                              title={post.isFeatured ? "Unpin featured" : "Pin as featured"}
                              aria-label={post.isFeatured ? "Unpin featured" : "Pin as featured"}
                            >
                              <Sparkles className={cx("h-3.5 w-3.5", post.isFeatured && "fill-[#F59E0B]")} />
                            </button>
                          </div>
                        </td>

                        <td className={cx(tdClass, "py-3.5 text-right")}>
                          <div className="inline-flex items-center justify-end gap-0.5">
                            <IconButton icon={Edit} label="Edit guide" size="sm" onClick={() => handleEditPost(post)} />
                            <a
                              href={`/blog/${post.slug}`}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#71717A] transition-colors hover:bg-[#F4F4F5] hover:text-[#09090B]"
                              title="View live guide"
                              aria-label="View live guide"
                            >
                              <Eye className="h-4 w-4" />
                            </a>
                            <IconButton
                              icon={Trash2}
                              label="Delete guide"
                              size="sm"
                              onClick={() => handleDeletePost(post.id)}
                              className="hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                            />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </PageContainer>

      {/* Full-Screen WordPress Visual Block Editor Modal */}
      {isEditorOpen && editingPost && (
        <WordPressEditor
          post={editingPost}
          onSave={handleSaveFromEditor}
          saveError={saveError}
          onClose={() => setIsEditorOpen(false)}
        />
      )}
    </div>
  );
}
