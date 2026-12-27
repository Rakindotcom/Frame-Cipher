import Link from "next/link";
import { Metadata } from "next";
import { getPublicAuthors } from "@/lib/authors/serverAuthorStorage";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import PosterButton from "@/components/home/PosterButton";
import { ChevronRight, ArrowRight } from "lucide-react";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Authors | FrameCipher",
  description:
    "Meet the strategists and contributors behind FrameCipher's Webflow builds, B2B growth systems and technical SEO insights.",
  alternates: {
    canonical: "/authors",
  },
  openGraph: {
    type: "website",
    url: "/authors",
    siteName: "FrameCipher",
    title: "Authors | FrameCipher",
    description:
      "Meet the strategists and contributors behind FrameCipher's Webflow builds, B2B growth systems and technical SEO insights.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "FrameCipher authors",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Authors | FrameCipher",
    description:
      "Meet the strategists and contributors behind FrameCipher's Webflow builds, B2B growth systems and technical SEO insights.",
  },
};

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

const authorMarqueeItems = [
  "Executive Thought Leadership",
  "Structured Person Schema",
  "Engineering & Webflow Systems",
  "Algorithmic Paid Advertising",
  "Topical SEO Architecture",
  "Verified B2B Contributors",
  "Authority Content Engines",
  "Senior Practice Leaders",
];

const baseMarquee = [...authorMarqueeItems, ...authorMarqueeItems];
const repeatedMarquee = [...baseMarquee, ...baseMarquee];

export default async function AuthorsIndexPage() {
  const authors = await getPublicAuthors();

  return (
    <main className="author-page authors-page min-h-screen bg-[#09090B] text-[#FAFAFA] overflow-x-hidden [overflow-anchor:none]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Authors", url: "/authors" },
        ]}
      />

      {/* Hero Section (Design System v3.0.0: Clean Breadcrumb + Two-Color H1, No Kickers/Italics) */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] pt-28 pb-16 px-4 sm:px-6 md:px-8 md:pt-36 md:pb-24">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb navigation" className="mb-6 flex items-center gap-2 font-mono text-xs text-zinc-400">
            <Link href="/" className="hover:text-white transition-colors duration-200">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600" aria-hidden="true" />
            <span className="text-purple-400">Authors</span>
          </nav>

          <div className="space-y-6 max-w-4xl">
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.03] tracking-tight text-white">
              Author profiles &amp;{" "}
              <span className="text-purple-600">strategists.</span>
            </h1>

            <p className="max-w-3xl text-base font-normal leading-relaxed text-zinc-300 sm:text-lg md:text-xl">
              Every strategy, build, and insight on this site is signed by a real human.
              Profiles carry structured <span className="text-white font-medium">Person schema</span> so search engines
              recognize exactly who wrote and stands behind the work.
            </p>

            <div className="pt-2">
              <PosterButton href="/blog" variant="primary">
                Explore All Insights
              </PosterButton>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Marquee Ticker */}
      <section className="kinetic-marquee relative isolate overflow-hidden border-b border-white/[0.08] bg-[#09090B] py-8 text-white">
        <p className="sr-only">Authors and editorial credentials ticker</p>
        <div className="kinetic-marquee-track kinetic-marquee-track-slow hover:[animation-play-state:paused]" aria-hidden="true">
          {repeatedMarquee.map((item, index) => (
            <div key={`${item}-${index}`} className="flex shrink-0 items-center gap-8 px-6">
              <span className="font-heading text-2xl sm:text-4xl md:text-5xl font-medium leading-none tracking-tight text-white">
                {item}
              </span>
              <span className="h-2 w-2 shrink-0 rounded-full bg-purple-600" />
            </div>
          ))}
        </div>
      </section>

      {/* Authors Grid (Modality B Dark Surface Cards) */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 flex flex-col gap-2 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-white">
              All Published Contributors
            </h2>
            <span className="font-mono text-xs text-zinc-400 tabular-nums">
              {authors.length} {authors.length === 1 ? "Author" : "Authors"}
            </span>
          </div>

          {authors.length === 0 ? (
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-10 text-center text-zinc-400 text-sm">
              No published authors yet.
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {authors.map((author) => {
                const hasImage = Boolean(author.image?.url);
                return (
                  <article
                    key={author.id}
                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
                  >
                    <div>
                      <div className="flex items-center gap-4">
                        <Link href={`/authors/${author.slug}`} className="shrink-0 block">
                          {hasImage ? (
                            <div className="w-16 h-16 rounded-xl overflow-hidden border border-white/[0.08] bg-[#18181B] flex items-center justify-center">
                              <img
                                src={author.image.url}
                                alt={author.image.alt || author.name}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                            </div>
                          ) : (
                            <div className="w-16 h-16 rounded-xl bg-purple-600 text-white flex items-center justify-center font-heading font-medium text-lg">
                              {initialsOf(author.name)}
                            </div>
                          )}
                        </Link>
                        <div className="min-w-0 flex-1">
                          <Link href={`/authors/${author.slug}`} className="block">
                            <h3 className="font-heading font-medium text-white text-lg leading-tight truncate group-hover:text-purple-300 transition-colors duration-200">
                              {author.name}
                            </h3>
                          </Link>
                          <p className="font-mono text-xs text-zinc-400 mt-1 truncate">
                            {author.jobTitle}
                          </p>
                          <p className="font-mono text-xs font-medium text-purple-400 mt-0.5 truncate">
                            {author.worksFor}
                          </p>
                        </div>
                      </div>

                      <p className="mt-5 text-sm font-normal text-zinc-300 leading-relaxed line-clamp-3 text-justify">
                        {author.shortBio || author.bio}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-white/[0.08] pt-4 flex items-center justify-end">
                      <Link
                        href={`/authors/${author.slug}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.03] px-4 py-2 text-xs font-medium text-white transition-colors duration-200 group-hover:border-purple-600 group-hover:bg-purple-600"
                      >
                        <span>View Profile</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Master CTA Section (HomeCTA Design System v3.0.0) */}
      <section className="relative isolate border-t border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] sm:p-10 md:p-16 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-frame-accent/60 before:to-transparent">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-semibold leading-[1.02] tracking-tight text-white">
                Need strategic advisory
                <br className="hidden sm:inline" /> from our senior practitioners?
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
                Our authors and team leads actively work on live client systems, B2B search dominance,
                and high-converting technical platforms. Schedule a direct consultation.
              </p>
              <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
                <PosterButton href="/contact" variant="primary" className="w-full justify-center">
                  Book a Consultation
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
