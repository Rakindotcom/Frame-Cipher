'use client'

import React from 'react'
import {
  Search,
  Compass,
  Network,
  Zap,
  Code2,
  FileCode,
  Repeat,
  Smartphone,
  ArrowRightLeft,
  Activity,
  Download,
  Star,
} from 'lucide-react'

const offerings = [
  {
    num: '01',
    icon: Search,
    title: 'Technical SEO Audit',
    paragraphs: [
      'We perform a structured review of the technical factors that may affect organic performance.',
      'Depending on the website, an audit can cover crawlability, indexation, redirects, canonicals, site architecture, performance, Core Web Vitals, structured data, JavaScript rendering, mobile usability, XML sitemaps, robots.txt, and other relevant areas.',
      'The result is a prioritized report that explains the issue, its potential impact, and the recommended action.',
    ],
    telemetry: { speed: 'Full Crawl', tag: 'Discovery', score: '100%' },
  },
  {
    num: '02',
    icon: Compass,
    title: 'Crawlability & Indexation',
    paragraphs: [
      'We help search engines discover and access the pages that matter.',
      'Our work can include XML sitemap optimization, robots.txt review, crawl-budget analysis, orphan-page discovery, broken-link fixes, status-code analysis, indexing directives, and Search Console investigation.',
      'Where server log access is available and useful, we can also analyze crawler activity to identify crawl patterns and wasted crawling.',
    ],
    telemetry: { speed: 'Logs/GSC', tag: 'Coverage', score: '100%' },
  },
  {
    num: '03',
    icon: Network,
    title: 'Site Architecture & Internal Linking',
    paragraphs: [
      'We review how pages are organized and connected across your website.',
      'This can include URL hierarchy, navigation, internal linking, category structures, crawl depth, orphan pages, and relationships between important pages.',
      'A stronger architecture can make important content easier for both users and search engines to discover.',
    ],
    telemetry: { speed: 'Topology', tag: 'PageRank', score: '99%' },
  },
  {
    num: '04',
    icon: Zap,
    title: 'Core Web Vitals & Technical Performance',
    paragraphs: [
      'We identify performance issues that affect important pages and user experience.',
      'Our work can include Core Web Vitals analysis, image optimization, resource loading, JavaScript and CSS issues, caching, server response time, mobile performance, and other technical factors.',
      'Where appropriate, we coordinate with developers to implement and validate performance improvements.',
    ],
    telemetry: { speed: '< 0.8s LCP', tag: 'CrUX', score: '100%' },
  },
  {
    num: '05',
    icon: Code2,
    title: 'JavaScript SEO & Rendering',
    paragraphs: [
      'JavaScript-heavy websites require additional technical checks because important content, links, or page elements may depend on rendering.',
      'We can review rendered content, JavaScript-generated links, client-side rendering, server-side rendering, dynamic pages, and indexability across React, Next.js, and other modern frameworks.',
    ],
    telemetry: { speed: 'SSR/SSG', tag: 'Hydration', score: '100%' },
  },
  {
    num: '06',
    icon: FileCode,
    title: 'Structured Data & Schema',
    paragraphs: [
      'Structured data gives search engines additional context about eligible content on a page.',
      'We implement and review relevant schema types such as Organization, LocalBusiness, Product, Article, Breadcrumb, and other supported structured data where appropriate.',
      'We also validate the implementation and check for errors, conflicts, or markup that does not accurately represent the visible page content.',
      'Structured data can support eligibility for certain enhanced search features, but it does not guarantee a rich result.',
    ],
    telemetry: { speed: 'JSON-LD', tag: 'Entities', score: '100%' },
  },
  {
    num: '07',
    icon: Repeat,
    title: 'Canonicalization, Redirects & Duplicate URLs',
    paragraphs: [
      'We manage technical signals that help search engines understand which URL should represent a piece of content.',
      'This can include canonical tags, 301 redirects, redirect chains, redirect loops, HTTP-to-HTTPS redirects, duplicate URLs, URL parameters, and other URL variations.',
      'We aim to preserve existing search equity while keeping the URL structure clear and maintainable.',
    ],
    telemetry: { speed: '301/Rel', tag: 'Signals', score: '100%' },
  },
  {
    num: '08',
    icon: Smartphone,
    title: 'Mobile & Technical Usability',
    paragraphs: [
      'Search engines need to access and evaluate websites effectively across mobile devices.',
      'We review mobile rendering, responsive behavior, page performance, navigation, content accessibility, layout issues, and other technical problems that can affect mobile users and search visibility.',
    ],
    telemetry: { speed: 'Mobile-1st', tag: 'Viewport', score: '99%' },
  },
  {
    num: '09',
    icon: ArrowRightLeft,
    title: 'SEO Migration & Redirect Management',
    paragraphs: [
      'Website redesigns, domain changes, CMS migrations, and major URL changes can create SEO risks if technical signals are not transferred correctly.',
      'We can support migrations with URL mapping, redirect planning, canonical updates, internal-link reviews, XML sitemaps, staging checks, pre-launch audits, and post-launch monitoring.',
    ],
    telemetry: { speed: 'Staging', tag: 'Mapping', score: '100%' },
  },
  {
    num: '10',
    icon: Activity,
    title: 'Ongoing Technical Monitoring',
    paragraphs: [
      'Technical SEO can change as websites grow and developers publish new updates.',
      'Ongoing monitoring can include crawl health, indexation, Core Web Vitals, Search Console issues, broken links, redirects, structured data, and technical regressions.',
      'This helps identify new problems before they become larger search visibility issues.',
    ],
    telemetry: { speed: 'Realtime', tag: 'Alerts', score: '99.9%' },
  },
]

export default function Offerings() {
  return (
    <section id="offerings" className="relative isolate bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white border-b border-white/[0.08]">
      <div className="mx-auto max-w-7xl">
        {/* Section Intro: Pure Unobstructed H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Our Technical SEO Services
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Our technical SEO services cover the infrastructure and technical signals that support search visibility. The exact scope depends on your website, platform, size, and existing technical condition.
          </p>
        </div>

        {/* 10 Services Grid (Modality B Nuxt Module Cards with Telemetry Footers) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {offerings.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.num}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 transition-[border-color,background-color] duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      SVC_{item.num}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <div className="mt-4 space-y-3 text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
                    {item.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className={pIdx > 0 ? 'text-zinc-400' : ''}>
                        {p}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Modality B Nuxt Module Telemetry Footer */}
                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1" title="Protocol">
                      <Download className="h-3.5 w-3.5 text-zinc-400" />
                      <span>{item.telemetry.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1" title="Focus">
                      <Star className="h-3.5 w-3.5 text-zinc-400" />
                      <span>{item.telemetry.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1" title="Readiness">
                      <Activity className="h-3.5 w-3.5 text-purple-600" />
                      <span>{item.telemetry.score}</span>
                    </span>
                  </div>

                  <span
                    className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors"
                    aria-hidden="true"
                  >
                    &gt;_
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
