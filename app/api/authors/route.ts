import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { requireAdmin } from "@/lib/admin/requireAdmin";
import {
  getServerAuthors,
  getPublicAuthors,
  saveServerAuthor,
  saveAllServerAuthors,
  deleteServerAuthor,
  PUBLIC_AUTHORS_TAG,
} from "@/lib/authors/serverAuthorStorage";

export const dynamic = "force-dynamic";

function revalidateAuthors() {
  try {
    revalidateTag(PUBLIC_AUTHORS_TAG, { expire: 0 });
    revalidatePath("/authors");
    revalidatePath("/authors/[slug]", "page");
    revalidatePath("/blog");
    revalidatePath("/blog/[slug]", "page");
    revalidatePath("/author-sitemap.xml");
  } catch (error) {
    console.error("Author cache invalidation failed:", error);
  }
}

/**
 * `GET /api/authors` is readable without a session (proxy.ts allows it) and is
 * consumed by public author pages, so it returns published profiles only. The
 * CMS asks for `?scope=all`, which requires a valid admin session.
 */
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    if (searchParams.get("scope") === "all") {
      const guard = await requireAdmin(req);
      if (!guard.ok) return guard.response;
      const authors = await getServerAuthors();
      return NextResponse.json(authors, {
        headers: {
          "Cache-Control": "private, no-store",
          "CDN-Cache-Control": "private, no-store",
          Vary: "Cookie, Authorization",
        },
      });
    }

    const authors = await getPublicAuthors();
    return NextResponse.json(authors, {
      headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=1800" },
    });
  } catch (error: any) {
    console.error("API GET /api/authors error:", error);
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

    if (Array.isArray(body?.authors)) {
      const res = await saveAllServerAuthors(body.authors);
      if (res.success) revalidateAuthors();
      return NextResponse.json(res, {
        status: res.success ? 200 : 500,
        headers: { "Cache-Control": "private, no-store" },
      });
    }

    const author = body?.author || body;
    if (!author || !author.name || !author.slug) {
      return NextResponse.json(
        { success: false, error: "Author name and slug are required." },
        { status: 400, headers: { "Cache-Control": "private, no-store" } }
      );
    }

    const res = await saveServerAuthor(author);
    if (res.success) revalidateAuthors();
    return NextResponse.json(res, {
      status: res.success ? 200 : 500,
      headers: { "Cache-Control": "private, no-store" },
    });

  } catch (error: any) {
    console.error("API POST /api/authors error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to save author." },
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
        { success: false, error: "Author ID or slug is required for deletion." },
        { status: 400 }
      );
    }

    const res = await deleteServerAuthor(id);
    if (res.success) revalidateAuthors();
    return NextResponse.json(res, {
      status: res.success ? 200 : 500,
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (error: any) {
    console.error("API DELETE /api/authors error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to delete author." },
      { status: 500 }
    );
  }
}

