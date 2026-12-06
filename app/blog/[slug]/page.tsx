import React, { cache } from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllCanonicalPosts, getPostBySlug, getMergedPostsFromStorage } from "@/lib/blog/getBlogPosts";
import { BlogPostClientView } from "@/components/blog/BlogPostClientView";
import { buildBlogMetadata } from "@/lib/seo/metadata";
import { getPublicAuthors } from "@/lib/authors/serverAuthorStorage";
import {
  getPublicBlogPostBySlug,
  getPublicBlogSummaries,
  getPublicCategories,
  normalizeSlugKey,
  type BlogPostSummary,
} from "@/lib/blog/publicBlogStorage";
import type { DetailedBlogPost } from "@/lib/blog/canonicalPosts";

async function authorProfileFor(authorName: string) {
  if (!authorName) return undefined;
  const raw = authorName.trim();
  const lower = raw.toLowerCase();
  const derivedSlug = lower
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const allAuthors = await getPublicAuthors();
  return (
    allAuthors.find(
      (a) =>
        a.name?.toLowerCase().trim() === lower ||
        a.slug?.toLowerCase().trim() === lower ||
        a.id?.toLowerCase().trim() === lower ||
        a.slug?.toLowerCase().trim() === derivedSlug ||
        a.id?.toLowerCase().trim() === derivedSlug
    ) ||
    allAuthors.find(
      (a) =>
        (a.name && lower.includes(a.name.toLowerCase().trim())) ||
        (a.name && a.name.toLowerCase().trim().includes(lower))
    )
  );
}

// ISR: individual articles are cached per slug and revalidated on publish/edit/delete
// without invoking serverless functions on every visitor or crawler hit.
export const dynamicParams = true;
export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const summaries = await getPublicBlogSummaries();
    // Prerender the 20 most recent articles at build time; older & newly published
    // articles generate on-demand via ISR and cache at the CDN edge.
    return summaries
      .filter((p) => typeof p.slug === "string" && p.slug.trim())
      .slice(0, 20)
      .map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

const getSinglePostData = cache(async (slug: string): Promise<DetailedBlogPost | null> => {
  const targetSlug = normalizeSlugKey(slug);
  const remotePost = await getPublicBlogPostBySlug(slug).catch(() => null);
  if (remotePost) {
    const [merged] = getMergedPostsFromStorage([remotePost]);
    if (merged) return merged;
  }

  return (
    getPostBySlug(slug) ||
    getAllCanonicalPosts().find((item) => normalizeSlugKey(item.slug) === targetSlug) ||
    null
  );
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getSinglePostData(slug);

  if (!post) {
    return {
      title: "Strategic Blueprint | FrameCipher Blog",
      description: "Actionable growth marketing frameworks and enterprise front-end strategic perspectives.",
    };
  }

  return buildBlogMetadata(post);
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, summaries, dbCategories] = await Promise.all([
    getSinglePostData(slug),
    getPublicBlogSummaries().catch((): BlogPostSummary[] => []),
    getPublicCategories().catch((): string[] => []),
  ]);

  if (!post) notFound();

  const authorProfile = await authorProfileFor(post.author);
  const postPreviews = summaries.map((item) => ({
    slug: item.slug,
    title: item.title,
    category: item.category,
    categories: item.categories,
    excerpt: item.excerpt,
    featuredImage: item.featuredImage,
    publishDate: item.publishDate,
    readTime: item.readTime || "5 min read",
  }));

  return (
    <BlogPostClientView
      initialPost={post}
      allPosts={postPreviews}
      authorProfile={authorProfile}
      initialCategories={dbCategories}
    />
  );
}
