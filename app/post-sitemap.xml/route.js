import { NextResponse } from "next/server";
import { buildUrlset, publishedBlogEntries } from "../../src/lib/seo/sitemapData";

export const revalidate = 3600;

export async function GET() {
  try {
    const entries = await publishedBlogEntries({ throwOnError: true });
    const xml = buildUrlset(entries);
    return new NextResponse(xml, {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("Failed to generate post-sitemap.xml:", error);
    return new NextResponse("Sitemap temporarily unavailable", {
      status: 503,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }
}