import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { requireAdmin } from "@/lib/admin/requireAdmin";
import {
  getServerBlogPosts,
  getPublicBlogSummaries,
  getPublicBlogSummariesPage,
  getPublicBlogPostBySlug,
  saveServerBlogPost,
  saveAllServerBlogPosts,
  deleteServerBlogPost,
  PUBLIC_BLOG_POSTS_TAG,
  blogPostTag,
} from "@/lib/blog/serverBlogStorage";

export const dynamic = "force-dynamic";

function revalidateBlog(slug?: string, previousSlug?: string) {
  try {
    revalidateTag(PUBLIC_BLOG_POSTS_TAG, { expire: 0 });
    if (slug) {
      revalidateTag(blogPostTag(slug), { expire: 0 });
      revalidatePath(`/blog/${slug}`);
    }
    if (previousSlug && previousSlug !== slug) {
      revalidateTag(blogPostTag(previousSlug), { expire: 0 });
      revalidatePath(`/blog/${previousSlug}`);
    }
    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath("/blog/[slug]", "page");
    revalidatePath("/blog/category/[category]", "page");
    revalidatePath("/authors");
    revalidatePath("/authors/[slug]", "page");
    revalidatePath("/post-sitemap.xml");
    revalidatePath("/category-sitemap.xml");
  } catch (error) {
    console.error("Blog cache invalidation failed:", error);
  }
}

/**
 * `GET /api/blog` is readable without a session (proxy.ts allows it) and is
 * consumed by the public blog components, so it must never return drafts,
 * private posts, or a post password. The CMS asks for `?scope=all`, which
 * requires a valid admin session.
 */
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    if (searchParams.get("scope") === "all") {
      const guard = await requireAdmin(req);
      if (!guard.ok) return guard.response;
      const posts = await getServerBlogPosts();
      return NextResponse.json(posts, {
        headers: {
          "Cache-Control": "private, no-store",
          "CDN-Cache-Control": "private, no-store",
          Vary: "Cookie, Authorization",
        },
      });
    }

    const slug = searchParams.get("slug")?.trim();
    if (slug) {
      const post = await getPublicBlogPostBySlug(slug);
      if (!post) {
        return NextResponse.json(
          { error: "Post not found." },
          { status: 404, headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } }
        );
      }
      return NextResponse.json(post, {
        headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=1800" },
      });
    }

    const pageParam = searchParams.get("page");
    const limitParam = searchParams.get("limit");
    const categoryParam = searchParams.get("category") || undefined;
    const searchParam = searchParams.get("q") || undefined;

    if (pageParam || categoryParam || searchParam) {
      const result = await getPublicBlogSummariesPage({
        page: pageParam ? Number(pageParam) : 1,
        pageSize: limitParam ? Number(limitParam) : 12,
        category: categoryParam,
        search: searchParam,
      });
      return NextResponse.json(result, {
        headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=1800" },
      });
    }

    const summaries = await getPublicBlogSummaries();
    const maxItems = limitParam
      ? Math.max(1, Math.min(100, Number(limitParam) || 12))
      : 100;
    const limited = summaries.slice(0, maxItems);
    return NextResponse.json(limited, {
      headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=1800" },
    });
  } catch (error) {
    console.error("API GET /api/blog error:", error);
    return NextResponse.json([], {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }
}

export async function POST(req: Request) {
  const guard = await requireAdmin(req);
  if (!guard.ok) return guard.response;

  try {
    let body: any = null;
    try {
      body = await req.json();
    } catch {
      try {
        const text = await req.text();
        body = text ? JSON.parse(text) : null;
      } catch {}
    }

    if (Array.isArray(body?.posts)) {
      if (body.posts.length > 500) {
        return NextResponse.json(
          { success: false, error: "Batch save supports at most 500 posts per request." },
          { status: 400, headers: { "Cache-Control": "private, no-store" } }
        );
      }
      const res = await saveAllServerBlogPosts(body.posts);
      if (res.success) revalidateBlog();
      return NextResponse.json(res, {
        status: res.success ? 200 : 500,
        headers: { "Cache-Control": "private, no-store" },
      });
    }

    const post = body?.post || body;
    if (!post || typeof post.title !== "string" || !post.title.trim() || typeof post.slug !== "string" || !post.slug.trim()) {
      return NextResponse.json(
        { success: false, error: "Title and slug are required." },
        { status: 400, headers: { "Cache-Control": "private, no-store" } }
      );
    }

    const res = await saveServerBlogPost(post);
    if (res.success) revalidateBlog(post.slug, typeof body?.previousSlug === "string" ? body.previousSlug : undefined);
    return NextResponse.json(res, {
      status: res.success ? 200 : 500,
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (error: any) {
    console.error("API POST /api/blog error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to save post." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  const guard = await requireAdmin(req);
  if (!guard.ok) return guard.response;

  try {
    const { searchParams } = new URL(req.url);
    let id = searchParams.get("id");
    if (!id) {
      try {
        const body = await req.json();
        id = body?.id || body?.slug;
      } catch {}
    }

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Post ID or slug is required for deletion." },
        { status: 400 }
      );
    }

    const res = await deleteServerBlogPost(id);
    if (res.success) revalidateBlog(id);
    return NextResponse.json(res, {
      status: res.success ? 200 : 500,
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (error: any) {
    console.error("API DELETE /api/blog error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to delete post." },
      { status: 500 }
    );
  }
}

