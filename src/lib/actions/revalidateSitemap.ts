"use server";

import { revalidatePath, updateTag } from "next/cache";
import { headers } from "next/headers";
import { SESSION_COOKIE, readSessionValue } from "@/lib/admin/token";
import {
  PUBLIC_BLOG_POSTS_TAG,
  PUBLIC_BLOG_CATEGORIES_TAG,
  blogPostTag,
} from "@/lib/blog/publicBlogStorage";
import { PUBLIC_AUTHORS_TAG } from "@/lib/authors/serverAuthorStorage";

export async function revalidateSitemaps(
  kinds: Array<"post" | "author" | "category">,
  options?: { slug?: string; previousSlug?: string }
): Promise<void> {
  const headerList = await headers();
  const cookieHeader = headerList.get("cookie") || "";
  const match = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${SESSION_COOKIE}=`));

  const identity = await readSessionValue(match ? match.slice(SESSION_COOKIE.length + 1) : null);
  if (!identity) {
    throw new Error("Administrator authentication required.");
  }

  if (kinds.includes("post")) {
    updateTag(PUBLIC_BLOG_POSTS_TAG);
    if (options?.slug) {
      updateTag(blogPostTag(options.slug));
      revalidatePath(`/blog/${options.slug}`);
    }
    if (options?.previousSlug && options.previousSlug !== options.slug) {
      updateTag(blogPostTag(options.previousSlug));
      revalidatePath(`/blog/${options.previousSlug}`);
    }
    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath("/blog/[slug]", "page");
    revalidatePath("/blog/category/[category]", "page");
    revalidatePath("/authors");
    revalidatePath("/authors/[slug]", "page");
    revalidatePath("/post-sitemap.xml");
    revalidatePath("/category-sitemap.xml");
  }
  if (kinds.includes("author")) {
    updateTag(PUBLIC_AUTHORS_TAG);
    revalidatePath("/author-sitemap.xml");
    revalidatePath("/authors");
    revalidatePath("/authors/[slug]", "page");
    revalidatePath("/blog/[slug]", "page");
  }
  if (kinds.includes("category")) {
    updateTag(PUBLIC_BLOG_CATEGORIES_TAG);
    revalidatePath("/category-sitemap.xml");
    revalidatePath("/blog");
    revalidatePath("/blog/category/[category]", "page");
  }
}
