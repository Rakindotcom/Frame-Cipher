import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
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
        "Cache-Control": "no-store, no-cache, must-revalidate",
      },
    });
  } catch (error) {
    console.error("GET /api/categories error:", error);
    return NextResponse.json([...BLOG_CATEGORIES], {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  }
}

/**
 * POST /api/categories
 * Adds a new category to Firestore.
 */
export async function POST(req: Request) {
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

    const name = typeof body?.name === "string" ? body.name.trim() : "";
    if (!name) {
      return NextResponse.json(
        { success: false, error: "Category name is required." },
        { status: 400 }
      );
    }

    const result = await saveCategoryToServer(name);

    if (result.success) {
      try {
        revalidateTag(PUBLIC_BLOG_CATEGORIES_TAG, { expire: 0 });
        revalidatePath("/blog");
        revalidatePath("/blog/[slug]", "page");
        revalidatePath("/blog/category/[category]", "page");
      } catch (error) {
        console.error("Category cache invalidation failed:", error);
      }
    }

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("POST /api/categories error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to save category." },
      { status: 500 }
    );
  }
}
