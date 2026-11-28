import React, { cache } from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllCanonicalPosts, getPostBySlug, getMergedPostsFromStorage } from "@/lib/blog/getBlogPosts";
import { BlogPostClientView } from "@/components/blog/BlogPostClientView";
import { buildBlogMetadata } from "@/lib/seo/metadata";
import { getPublicAuthors } from "@/lib/authors/serverAuthorStorage";
import { getPublicBlogPosts, getPublicCategories } from "@/lib/blog/serverBlogStorage";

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

export const dynamic = "force-dynamic";
export const dynamicParams = true;
export const revalidate = 0;

function normalizeSlug(s: string): string {
  try {
    return decodeURIComponent(s).trim().toLowerCase();
  } catch {
    return s.trim().toLowerCase();
  }
}

const getPostPageData = cache(async (slug: string) => {
  const targetSlug = normalizeSlug(slug);
  const posts = getMergedPostsFromStorage(await getPublicBlogPosts().catch(() => []));
  const post = posts.find(
    (item) => normalizeSlug(item.slug) === targetSlug || normalizeSlug(item.id || "") === targetSlug
  ) || getPostBySlug(slug) || getAllCanonicalPosts().find(
    (item) => normalizeSlug(item.slug) === targetSlug
  );
  return { post, posts };
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { post } = await getPostPageData(slug);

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
  const [{ post, posts }, dbCategories] = await Promise.all([
    getPostPageData(slug),
    getPublicCategories().catch(() => []),
  ]);

  if (!post) notFound();

  const authorProfile = await authorProfileFor(post.author);
  const postPreviews = posts.map(({
    slug, title, category, categories, excerpt, featuredImage, publishDate, readTime,
  }) => ({
    slug, title, category, categories, excerpt, featuredImage, publishDate, readTime,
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
