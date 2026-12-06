import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { requireAdmin } from "@/lib/admin/requireAdmin";
import { BLOG_CATEGORIES } from "@/lib/blog/getBlogPosts";
import {
  getPublicCategories,
  getPublicPostCategories,
  saveCategoryToServer,
  PUBLIC_BLOG_CATEGORIES_TAG,
} from "@/lib/blog/serverBlogStorage";

export const dynamic = "force-dynamic";

/**
 * GET /api/categories
 * Returns dynamic list of all blog categories:
 * Merging BLOG_CATEGORIES + categories stored in Firestore + categories used in published posts.
 * Always ensures "All Articles" is the first category.
 */
export async function GET() {
  try {
    const [dbCategories, postCategories] = await Promise.all([
      getPublicCategories().catch(() => []),
      getPublicPostCategories().catch(() => []),
    ]);

    const uniqueOther = Array.from(
      new Set(
        [
          ...BLOG_CATEGORIES.filter((c) => c !== "All Articles"),
          ...dbCategories,
          ...postCategories,
        ]
          .map((c) => c.trim())
          .filter(Boolean)
      )
    );

    const merged = ["All Articles", ...uniqueOther];

    return NextResponse.json(merged, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=1800",
      },
    });
  } catch (error) {
    console.error("GET /api/categories error:", error);
    return NextResponse.json([...BLOG_CATEGORIES], {
      status: 503,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  }
}

/**
 * POST /api/categories
 * Adds a new category to Firestore (requires verified administrator session).
 */
export async function POST(req: Request) {
  const guard = await requireAdmin(req);
  if (!guard.ok) return guard.response;

  try {
    const contentLength = Number(req.headers.get("content-length") || "0");
    if (contentLength > 4096) {
      return NextResponse.json(
        { success: false, error: "Payload too large." },
        { status: 413, headers: { "Cache-Control": "private, no-store" } }
      );
    }

    let body: any = null;
    try {
      body = await req.json();
    } catch {
      try {
        const text = await req.text();
        body = text ? JSON.parse(text) : null;
      } catch {}
    }

    const name = typeof body?.name === "string" ? body.name.trim() : "";
    if (!name || name.length > 80) {
      return NextResponse.json(
        { success: false, error: "Category name must be between 1 and 80 characters." },
        { status: 400, headers: { "Cache-Control": "private, no-store" } }
      );
    }

    const result = await saveCategoryToServer(name);

    if (result.success) {
      try {
        revalidateTag(PUBLIC_BLOG_CATEGORIES_TAG, { expire: 0 });
        revalidatePath("/blog");
        revalidatePath("/blog/[slug]", "page");
        revalidatePath("/blog/category/[category]", "page");
        revalidatePath("/category-sitemap.xml");
      } catch (error) {
        console.error("Category cache invalidation failed:", error);
      }
    }

    return NextResponse.json(result, {
      status: result.success ? 200 : 500,
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (error: any) {
    console.error("POST /api/categories error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to save category." },
      { status: 500, headers: { "Cache-Control": "private, no-store" } }
    );
  }
}
