'use client'

import React from 'react'
import {
  Server,
  FileCode,
  FileText,
  Link2,
  BarChart2,
  LineChart,
  Cpu,
  Check,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const services = [
  {
    title: 'Technical SEO Audit',
    icon: Server,
    lead: 'We examine the technical foundation that allows search engines to crawl, understand, and index your website.',
    points: [
      'Crawlability & indexation',
      'Robots.txt & XML sitemaps',
      'Canonicalization & URL structure',
      'Redirects & 404 status codes',
      'Crawl depth & orphan pages',
      'Duplicate URLs & index bloat',
      'JavaScript rendering & hydration',
      'Mobile performance & Core Web Vitals',
      'Page speed & HTTPS configuration',
      'Structured data (Schema.org)',
    ],
    summary: 'We identify which issues affect important pages or templates and explain what should be fixed first.',
    telemetry: { speed: 'Deep Crawl', tag: 'Core Vitals', score: 'P01' },
  },
  {
    title: 'On-Page SEO Audit',
    icon: FileCode,
    lead: 'We review how effectively individual pages target and satisfy their intended search queries.',
    points: [
      'Title tags & meta descriptions',
      'H1-H6 semantic heading structure',
      'Search intent alignment',
      'Keyword targeting & density',
      'Image optimization & alt text',
      'Internal links & anchor text',
      'Page structure & content relevance',
      'Calls to action & conversion friction',
      'Structured data implementation',
    ],
    summary: 'We assess important pages in their competitive context rather than applying generic on-page checklists.',
    telemetry: { speed: 'Semantic SERP', tag: 'Intent Map', score: 'P01' },
  },
  {
    title: 'Content & Keyword Audit',
    icon: FileText,
    lead: 'Your content needs to target the right topics, keywords, and search intent.',
    points: [
      'Keyword-to-page mapping',
      'Search intent categorization',
      'Keyword cannibalization analysis',
      'Content gaps & thin/low-value pages',
      'Duplicate or overlapping topics',
      'Outdated content identification',
      'Topical coverage & content depth',
      'Supporting commercial vs info intent',
      'Competitor content gap analysis',
    ],
    summary: 'The goal is not simply to publish more—it is to make existing content strategically useful.',
    telemetry: { speed: 'Cluster Map', tag: 'Topical Debt', score: 'P02' },
  },
  {
    title: 'Backlink Profile Audit',
    icon: Link2,
    lead: 'We review your backlink profile in the context of relevance, authority, anchor text, and competitor strength.',
    points: [
      'Link quality & domain authority',
      'Contextual topical relevance',
      'Referring domains distribution',
      'Anchor text patterns & brand ratios',
      'Lost links & toxic pattern analysis',
      'Suspicious or manipulative links',
      'Competitor backlink opportunities',
      'Authority gaps & acquisition paths',
    ],
    summary: 'We distinguish between links that deserve attention and links unlikely to have meaningful impact.',
    telemetry: { speed: 'Anchor Forensic', tag: 'Toxic Filter', score: 'P01' },
  },
  {
    title: 'Competitor & SERP Analysis',
    icon: BarChart2,
    lead: 'Your rankings are always relative to the pages competing for the same search demand.',
    points: [
      'Organic competitors (local & global)',
      'Ranking URLs & keyword gaps',
      'Content gaps & SERP features',
      'Search intent patterns & ranking page types',
      'Competitor content depth & quality',
      'Competitor authority & backlink profiles',
      'Internal-link opportunities',
      'Commercial monetization differences',
    ],
    summary: 'Answers what the pages outranking you are doing differently in organic search.',
    telemetry: { speed: 'SERP Gaps', tag: 'Market Share', score: 'P02' },
  },
  {
    title: 'Analytics, Search Console & Conversion Audit',
    icon: LineChart,
    lead: 'Search visibility should be connected to user behavior and business outcomes.',
    points: [
      'Google Search Console performance',
      'Google Analytics (GA4) integration',
      'Organic landing page behavior',
      'Search query CTR anomalies',
      'Conversion events (leads, calls, sales)',
      'Ecommerce transaction tracking',
      'Conversion paths & funnel leaks',
      'Tracking gaps & data inaccuracies',
    ],
    summary: 'Identifies cases where rankings look healthy but business actions are not tracked or generated.',
    telemetry: { speed: 'GA4 + GSC', tag: 'Funnel Leak', score: 'P01' },
  },
  {
    title: 'AI Search & Visibility Audit',
    icon: Cpu,
    lead: 'Search behavior is expanding beyond traditional organic results into AI-driven answer engines.',
    points: [
      'AI Overview visibility considerations',
      'AI-search content coverage',
      'Question-based query modeling',
      'Entity clarity & Knowledge Graph signals',
      'Structured data & extractability',
      'E-E-A-T signals & author credentials',
      'Brand & topic co-occurrence citations',
      'Competitor visibility in AI answers',
    ],
    summary: 'Identifies whether your content and site structure provide strong signals for modern AI search.',
    telemetry: { speed: 'AEO / GEO', tag: 'Entity Graph', score: 'P01' },
  },
]

export default function Offerings() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Our SEO Audit Services.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Our SEO audit services combine automated data collection with manual analysis so that findings are evaluated in the context of your website and business.
          </p>
        </div>

        {/* 7 Services Grid - Modality B */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Pillar 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.lead}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4 text-xs text-zinc-300">
                    {item.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span className="leading-snug">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-4 space-y-3">
                  <p className="font-mono text-[11px] text-zinc-400 leading-relaxed">
                    <span className="text-purple-600 mr-1.5 font-bold">→</span>{item.summary}
                  </p>

                  {/* Modality B Nuxt Module Telemetry Footer (§21.8 & §22.2) */}
                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                    <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-400">
                      <span className="inline-flex items-center gap-1" title="Protocol">
                        <Download className="h-3 w-3 text-zinc-400" />
                        <span>{item.telemetry.speed}</span>
                      </span>
                      <span className="inline-flex items-center gap-1" title="Tag">
                        <Star className="h-3 w-3 text-zinc-400" />
                        <span>{item.telemetry.tag}</span>
                      </span>
                      <span className="inline-flex items-center gap-1" title="Priority">
                        <Activity className="h-3 w-3 text-purple-600" />
                        <span>{item.telemetry.score}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-1 font-mono text-[10px] text-purple-600 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20">
                      <span>&gt;_</span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
