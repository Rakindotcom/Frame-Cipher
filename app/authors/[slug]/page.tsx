import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublicAuthors, getPublicAuthorBySlug } from "@/lib/authors/serverAuthorStorage";
import { getPublicBlogSummaries } from "@/lib/blog/publicBlogStorage";
import { BASE_URL } from "@/lib/seo/site";
import { withBrandSuffix, clampMetaDescription } from "@/lib/seo/metadata";
import { getMergedPostsFromStorage, isLegacyDemoPost } from "@/lib/blog/getBlogPosts";
import { JsonLd } from "@/components/seo/JsonLd";
import { generatePageSchema } from "@/lib/seo/schema";
import PosterButton from "@/components/home/PosterButton";
import {
  Mail,
  Globe,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  Check,
  BookOpen,
  Award,
  Clock,
} from "lucide-react";
import { SOCIAL_LABELS, SocialIcon } from "@/components/icons/SocialIcon";

export const dynamicParams = true;
export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const authors = await getPublicAuthors();
    return authors
      .filter((a) => typeof a.slug === "string" && a.slug.trim())
      .map((a) => ({ slug: a.slug }));
  } catch {
    return [];
  }
}

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const author = await getPublicAuthorBySlug(slug);

  if (!author) {
    return {
      title: "Author Not Found | FrameCipher",
      description: "The requested author profile could not be found.",
    };
  }

  const ogImage = author.image?.url;
  const authorTitle = withBrandSuffix(
    author.seoTitle || `${author.name}: ${author.jobTitle}`
  );
  const authorDescription = clampMetaDescription(
    author.metaDescription ||
      author.shortBio ||
      `Author profile for ${author.name} at FrameCipher.`
  );
  const metadata: Metadata = {
    title: authorTitle,
    description: authorDescription,
    alternates: {
      canonical: `${BASE_URL}/authors/${author.slug}`,
    },
    openGraph: {
      title: authorTitle,
      description: authorDescription,
      url: `${BASE_URL}/authors/${author.slug}`,
      type: "profile",
      images: ogImage
        ? [
            {
              url: ogImage,
              alt: author.image?.alt || author.name,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary",
      title: authorTitle,
      description: authorDescription,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },
  };

  return metadata;
}

export default async function AuthorProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const author = await getPublicAuthorBySlug(slug);

  if (!author || (author.status && author.status !== "published")) {
    notFound();
  }

  const authorSlug = author.slug || slug;
  const canonicalUrl = `${BASE_URL}/authors/${authorSlug}`;
  const authorSchema = generatePageSchema({
    pageType: "author",
    data: {
      author,
      canonicalUrl,
      title: `${author.name} | Frame Cipher`,
      description: author.shortBio || author.bio,
    },
  });

  const hasImage = Boolean(author.image?.url);
  const socials = Object.entries(author.socialLinks || {}).filter(
    ([, value]) => value && value.trim().length > 0
  );

  const rawPosts = await getPublicBlogSummaries().catch(() => []);
  const allPosts = getMergedPostsFromStorage(rawPosts as any);
  const targetAuthorName = (author.name || "").toLowerCase().trim();
  const targetAuthorSlug = (author.slug || "").toLowerCase().trim();
  const targetAuthorId = (author.id || "").toLowerCase().trim();

  const articles = allPosts.filter((post) => {
    if (isLegacyDemoPost(post) || (post.status && post.status !== "published")) return false;
    const postAuthor = (post.author || "").toLowerCase().trim();
    if (!postAuthor) return false;
    const postAuthorSlug = postAuthor.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return (
      postAuthor === targetAuthorName ||
      postAuthor === targetAuthorSlug ||
      postAuthor === targetAuthorId ||
      postAuthorSlug === targetAuthorSlug ||
      (targetAuthorName.length > 3 && targetAuthorName.includes(postAuthor)) ||
      (postAuthor.length > 3 && postAuthor.includes(targetAuthorName))
    );
  });

  const bioParagraphs = (author.bio || author.shortBio || "Detailed professional background coming soon.")
    .split(/\n\s*\n/)
    .filter(Boolean);

  const firstName = author.name.split(" ")[0];

  return (
    <main className="author-page min-h-screen bg-[#09090B] text-[#FAFAFA] overflow-x-hidden [overflow-anchor:none]">
      {/* Author JSON-LD structured data */}
      <JsonLd data={authorSchema} />

      {/* Profile Header & Identity Hero */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] pt-28 pb-16 px-4 sm:px-6 md:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Breadcrumb & Back Link */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
            <nav aria-label="Breadcrumb navigation" className="flex items-center gap-2 font-mono text-xs text-zinc-400 flex-wrap">
              <Link href="/" className="hover:text-white transition-colors duration-200">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-zinc-600" aria-hidden="true" />
              <Link href="/authors" className="hover:text-white transition-colors duration-200">
                Authors
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-zinc-600" aria-hidden="true" />
              <span className="text-purple-400">{author.name}</span>
            </nav>

            <Link
              href="/authors"
              className="group inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.03] px-4 py-2 text-xs font-medium text-white transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600 shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden="true" />
              <span>All Authors</span>
            </Link>
          </div>

          {/* Author Master Profile Card */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 md:p-12">
            <div className="flex flex-col md:flex-row md:items-start gap-8 md:gap-12">
              {/* Avatar */}
              <div className="shrink-0">
                {hasImage ? (
                  <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden border border-white/[0.08] bg-[#18181B] flex items-center justify-center">
                    <img
                      src={author.image!.url}
                      alt={author.image!.alt || author.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-purple-600 text-white flex items-center justify-center font-heading font-semibold text-4xl sm:text-5xl">
                    {initialsOf(author.name)}
                  </div>
                )}
              </div>

              {/* Identity & Metadata */}
              <div className="min-w-0 flex-1">
                <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white leading-[1.03]">
                  {author.name}
                </h1>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-3 font-mono text-sm">
                  <span className="text-zinc-200">
                    {author.jobTitle}
                  </span>
                  <span className="text-zinc-600">&bull;</span>
                  <span className="text-purple-400 font-medium">
                    {author.worksFor}
                  </span>
                </div>

                <p className="mt-5 max-w-3xl text-base font-normal leading-relaxed text-zinc-300 sm:text-lg text-justify">
                  {author.shortBio || author.bio || "Strategist and practice contributor at FrameCipher."}
                </p>

                {/* Social Channels & Contact Links */}
                {(socials.length > 0 || author.website || author.email) && (
                  <div className="flex flex-wrap items-center gap-2.5 mt-6">
                    {socials.map(([key, value]) => (
                      <a
                        key={key}
                        href={value}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 px-4 py-2 rounded-full border border-white/[0.12] bg-white/[0.03] text-zinc-200 hover:text-white hover:border-purple-600 hover:bg-purple-600/15 text-xs font-medium transition-colors duration-200"
                        aria-label={key}
                      >
                        <SocialIcon name={key} className="h-3.5 w-3.5 text-purple-600" />
                        <span>{SOCIAL_LABELS[key] || key}</span>
                      </a>
                    ))}
                    {author.website && (
                      <a
                        href={author.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 px-4 py-2 rounded-full border border-white/[0.12] bg-white/[0.03] text-zinc-200 hover:text-white hover:border-purple-600 hover:bg-purple-600/15 text-xs font-medium transition-colors duration-200"
                      >
                        <Globe className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                        <span>Website</span>
                      </a>
                    )}
                    {author.email && (
                      <a
                        href={`mailto:${author.email}`}
                        className="inline-flex min-h-[40px] items-center gap-2 px-4 py-2 rounded-full border border-white/[0.12] bg-white/[0.03] text-zinc-200 hover:text-white hover:border-purple-600 hover:bg-purple-600/15 text-xs font-medium transition-colors duration-200"
                      >
                        <Mail className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                        <span>Email</span>
                      </a>
                    )}
                  </div>
                )}

                {/* Symmetrical CTA Buttons */}
                <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row gap-4">
                  <PosterButton href="/contact" variant="primary">
                    Work with {firstName}
                  </PosterButton>
                  <PosterButton href="/authors" variant="outline">
                    Explore All Authors
                  </PosterButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About & Domain Expertise */}
      <section className="relative isolate py-16 md:py-24 px-4 sm:px-6 md:px-8 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
            {/* Background Dossier */}
            <article className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 transition-colors duration-200 hover:border-white/[0.16]">
              <div className="flex items-center justify-between mb-6">
                <BookOpen className="h-7 w-7 text-purple-600" strokeWidth={1.9} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
              </div>
              <h2 className="font-heading font-medium tracking-tight text-white text-2xl sm:text-3xl mb-5">
                About &amp; Operating Thesis
              </h2>
              <div className="space-y-4">
                {bioParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base font-normal leading-relaxed text-zinc-300 text-justify"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>

            {/* Core Competencies & Expertise (Vertical Checklist — Zero Box-in-Box Chips) */}
            <article className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 transition-colors duration-200 hover:border-white/[0.16] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <Award className="h-7 w-7 text-purple-600" strokeWidth={1.9} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
                </div>
                <h2 className="font-heading font-medium tracking-tight text-white text-2xl sm:text-3xl mb-5">
                  Domain Expertise
                </h2>
                {Array.isArray(author.tags) && author.tags.length > 0 ? (
                  <ul className="space-y-2.5 border-t border-white/[0.06] pt-5">
                    {author.tags.map((tag) => (
                      <li
                        key={tag}
                        className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
                      >
                        <Check
                          className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{tag}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-zinc-400">
                    Strategy, digital growth systems, and technical execution.
                  </p>
                )}
              </div>

              <div className="mt-8 pt-5 border-t border-white/[0.08]">
                <p className="font-mono text-xs text-zinc-400">
                  Affiliated with <span className="text-white font-medium">{author.worksFor}</span>
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Published Articles by Author */}
      {articles.length > 0 && (
        <section className="relative isolate py-16 md:py-24 px-4 sm:px-6 md:px-8 border-b border-white/[0.08]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 border-b border-white/[0.08] pb-4">
              <h2 className="font-heading font-medium tracking-tight text-white text-3xl md:text-4xl">
                Published Articles
              </h2>
              <Link
                href="/blog"
                className="group inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300 hover:text-white transition-colors duration-200 shrink-0"
              >
                <span>All Articles</span>
                <ChevronRight className="h-3.5 w-3.5 text-purple-600 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((post) => (
                <article
                  key={post.id}
                  className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono tabular-nums">
                      <span className="text-purple-400 truncate">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-zinc-400 shrink-0">
                        <Clock className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                        <span>{post.readTime}</span>
                      </span>
                    </div>

                    <Link href={`/blog/${post.slug}`} prefetch={false} className="block">
                      <h3 className="mt-3 font-heading font-medium text-white text-xl leading-snug line-clamp-3">
                        {post.title}
                      </h3>
                    </Link>

                    <p className="mt-3 text-sm font-normal text-zinc-300 leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/[0.08] pt-4 flex items-center justify-end">
                    <Link
                      href={`/blog/${post.slug}`}
                      prefetch={false}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.03] px-4 py-2 text-xs font-medium text-white transition-colors duration-200 group-hover:border-purple-600 group-hover:bg-purple-600"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Master CTA Section (HomeCTA Design System v3.0.0) */}
      <section className="relative isolate border-t border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] sm:p-10 md:p-16 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-frame-accent/60 before:to-transparent">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-semibold leading-[1.02] tracking-tight text-white">
                Work directly with
                <br className="hidden sm:inline" /> {author.name}.
              </h2>
              <span
                aria-hidden="true"
                className="hidden lg:block select-none font-heading text-7xl xl:text-8xl font-medium leading-none tracking-tight text-white/20 shrink-0 transition-transform duration-300 group-hover:translate-x-3"
              >
                &rarr;
              </span>
            </div>

            <div className="mt-10 grid gap-8 border-t border-white/[0.08] pt-8 lg:grid-cols-[1fr_0.65fr] lg:items-end lg:gap-12">
              <p className="max-w-2xl text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
                {author.worksFor} builds high-converting systems, technical Webflow platforms, and organic search
                engines. Schedule a direct strategic assessment for your brand.
              </p>
              <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
                <PosterButton href="/contact" variant="primary" className="w-full justify-center">
                  Start a Project with {firstName}
                </PosterButton>
                <PosterButton href="/contact" variant="outline" className="w-full justify-center">
                  Send a Brief
                </PosterButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
