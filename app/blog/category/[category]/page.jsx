import React, { cache } from "react";
import Link from "next/link";
import { ChevronRight, Clock, BookOpen, ArrowRight } from "lucide-react";
import {
  BLOG_CATEGORIES,
  blogCategorySlug,
  blogCategoryFromSlug,
  getAllCanonicalPosts,
  getMergedPostsFromStorage,
} from "@/lib/blog/getBlogPosts";
import { buildCategoryMetadata } from "@/lib/seo/metadata";
import { WordPressSidebar } from "@/components/blog/WordPressSidebar";
import PosterButton from "@/components/home/PosterButton";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { getPublicBlogSummaries, getPublicCategories } from "@/lib/blog/publicBlogStorage";

export const dynamicParams = true;
export const revalidate = 1800;

export async function generateStaticParams() {
  const dbCategories = await getPublicCategories().catch(() => []);
  const combined = Array.from(new Set([...BLOG_CATEGORIES, ...dbCategories]));
  return combined
    .filter((c) => c !== "All Articles")
    .map((cat) => ({
      category: blogCategorySlug(cat),
    }));
}

const resolveCategoryContext = cache(async (catSlug) => {
  let allPosts = getAllCanonicalPosts();
  let dbCategories = [];
  try {
    const [remotePosts, categories] = await Promise.all([
      getPublicBlogSummaries().catch(() => []),
      getPublicCategories().catch(() => []),
    ]);
    allPosts = getMergedPostsFromStorage(remotePosts);
    dbCategories = categories || [];
  } catch (error) {
    console.error("Category page could not load server blog posts:", error);
  }

  const postCategories = allPosts
    .flatMap((p) => [p.category, ...(p.categories || [])])
    .filter(Boolean);

  const dynamicCategories = Array.from(
    new Set([
      "All Articles",
      ...BLOG_CATEGORIES.filter((c) => c !== "All Articles"),
      ...dbCategories,
      ...postCategories,
    ])
  );

  const categoryName =
    dynamicCategories.find((c) => blogCategorySlug(c) === catSlug && c !== "All Articles") ||
    blogCategoryFromSlug(catSlug, dynamicCategories) ||
    catSlug.replace(/-/g, " ");

  const sidebarPreviews = allPosts.map(({
    slug, title, category, categories, featuredImage, publishDate, readTime,
  }) => ({
    slug, title, category, categories, featuredImage, publishDate, readTime,
  }));

  return { allPosts, sidebarPreviews, dynamicCategories, categoryName };
});

export async function generateMetadata({ params }) {
  const { category: catSlug } = await params;
  const { categoryName } = await resolveCategoryContext(catSlug);
  return buildCategoryMetadata(
    categoryName,
    `Strategic articles, operational playbooks, and technical breakdowns for ${categoryName}, published by the Frame Cipher growth team in Dhaka.`,
    `/blog/category/${catSlug}`
  );
}

export default async function CategoryPage({ params }) {
  const { category: catSlug } = await params;

  const { allPosts, sidebarPreviews, dynamicCategories, categoryName } = await resolveCategoryContext(catSlug);

  const categoryPosts = allPosts.filter(
    (p) =>
      p.status === "published" &&
      (blogCategorySlug(p.category) === catSlug ||
        (Array.isArray(p.categories) &&
          p.categories.some((c) => blogCategorySlug(c) === catSlug)))
  );

  return (
    <div className="min-h-screen bg-[#09090B] text-white font-sans relative overflow-x-hidden">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Blog", url: "/blog" },
          { name: categoryName, url: `/blog/category/${catSlug}` },
        ]}
      />

      {/* Header Banner (Design System v3.0.0: Clean Breadcrumb + Two-Color H1, No Italics) */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 pt-32 pb-16 text-white sm:px-6 md:px-8 md:pt-40 md:pb-24">
        <div className="max-w-7xl mx-auto space-y-5">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-xs text-zinc-400 flex-wrap">
            <Link href="/" className="hover:text-white transition-colors duration-200">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600" aria-hidden="true" />
            <Link href="/blog" className="hover:text-white transition-colors duration-200">
              Blog
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600" aria-hidden="true" />
            <span className="text-purple-400">{categoryName}</span>
          </nav>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.03] tracking-tight text-white">
            {categoryName}{" "}
            <span className="text-purple-600">Articles.</span>
          </h1>

          <p className="text-base sm:text-lg font-normal text-zinc-300 max-w-2xl leading-relaxed">
            Strategic articles, operational playbooks, and architecture breakdowns for {categoryName.toLowerCase()}.
          </p>
        </div>
      </section>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <main className="lg:col-span-8 space-y-8 min-w-0">
            {categoryPosts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {categoryPosts.map((post) => (
                  <article
                    key={post.slug}
                    className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] space-y-5"
                  >
                    {/* Pure Editorial Featured Image (Zero Overlay Badges) */}
                    <Link
                      href={`/blog/${post.slug}`}
                      prefetch={false}
                      className="block w-full h-48 rounded-xl overflow-hidden bg-[#09090B] border border-white/[0.08] relative aspect-video"
                    >
                      <img
                        src={post.featuredImage?.url || "/logo.png"}
                        alt={post.featuredImage?.alt || post.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </Link>

                    <div className="space-y-2.5 flex-1">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono text-zinc-400 tabular-nums">
                        <span className="text-purple-400 truncate">
                          {post.category}
                        </span>
                        <span className="inline-flex items-center gap-1 shrink-0">
                          <Clock className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                          <span>{post.readTime}</span>
                        </span>
                      </div>

                      <Link href={`/blog/${post.slug}`} prefetch={false} className="block">
                        <h2 className="font-heading text-xl font-medium tracking-tight text-white line-clamp-2 leading-snug">
                          {post.title}
                        </h2>
                      </Link>

                      <p className="text-sm font-normal text-zinc-300 leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                      <span className="text-xs text-zinc-400 font-mono truncate">
                        By {post.author.split(" ")[0]}
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        prefetch={false}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.03] px-4 py-2 text-xs font-medium text-white transition-colors duration-200 group-hover:border-purple-600 group-hover:bg-purple-600 shrink-0"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-8 sm:p-14 text-center space-y-5">
                <BookOpen className="h-10 w-10 text-purple-600 mx-auto" strokeWidth={1.75} aria-hidden="true" />
                <h2 className="font-heading text-xl font-medium tracking-tight text-white">
                  No articles published yet
                </h2>
                <p className="text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
                  Articles under {categoryName} are currently being prepared by our strategy team.
                </p>
                <div className="pt-2">
                  <PosterButton href="/blog" variant="primary">
                    View All Blog Articles
                  </PosterButton>
                </div>
              </div>
            )}
          </main>

          <div className="lg:col-span-4 sticky top-24">
            <WordPressSidebar
              categories={dynamicCategories}
              activeCategory={categoryName}
              recentPosts={sidebarPreviews}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
