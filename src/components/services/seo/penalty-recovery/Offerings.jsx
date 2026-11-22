'use client'

import React from 'react'
import {
  Search,
  ShieldAlert,
  Link2Off,
  FileText,
  Cpu,
  TrendingUp,
  FileCheck,
  Activity,
  Check,
  Download,
  Star,
} from 'lucide-react'

const offerings = [
  {
    title: 'Penalty Diagnosis & Investigation',
    icon: Search,
    body: 'We begin with evidence.',
    lead: 'Our investigation can include:',
    points: [
      'Search Console data',
      'Analytics data where available',
      'Manual-action and security reports',
      'Traffic patterns',
      'Ranking changes',
      'Affected URL groups',
      'Technical changes',
      'Backlink history',
      'Content changes',
      'Relevant Google update timing',
    ],
    closing: 'The goal is a defensible diagnosis before remediation begins.',
    speed: '3-5d Diagnostic',
    tag: 'Forensics',
    score: 'Defensible',
  },
  {
    title: 'Manual Action Remediation',
    icon: ShieldAlert,
    body: 'When Google has issued a manual action, the remediation needs to address the specific violation described in Search Console.',
    lead: 'Depending on the issue, this may involve:',
    points: [
      'Content removal or improvement',
      'Link remediation',
      'Technical corrections',
      'Structured-data changes',
      'Spam cleanup',
      'Other violation-specific work',
    ],
    closing:
      'Google’s current manual-action guidance provides issue-specific remediation steps and requires the problem to be addressed before a review request.',
    speed: '1-3w Fixes',
    tag: 'Manual Action',
    score: 'Policy Fixed',
  },
  {
    title: 'Unnatural Link Remediation & Disavow',
    icon: Link2Off,
    body: 'We investigate backlinks for patterns that may violate Google’s link spam policies, document problematic links, and pursue removal where appropriate.',
    closing:
      'Disavow is treated as an advanced tool, not a routine cleanup step. Google says most sites do not need to use it and recommends removal efforts first when dealing with a genuine unnatural-link issue.',
    speed: 'Link Audit',
    tag: 'Cleanup',
    score: 'Disavow Safe',
  },
  {
    title: 'Content Quality & People-First Recovery',
    icon: FileText,
    body: 'For quality-related ranking declines, we review whether important pages provide original, useful, complete, and relevant information for the people searching for it. We assess content depth, topical coverage, intent alignment, originality, page usefulness, first-hand value where relevant, and the overall quality of the publishing experience.',
    closing:
      'We also consider E-E-A-T-related qualities without treating E-E-A-T as a single ranking score.',
    speed: 'Overhaul',
    tag: 'Content',
    score: 'E-E-A-T Depth',
  },
  {
    title: 'Technical SEO & Migration Recovery',
    icon: Cpu,
    body: 'We investigate technical changes that could have caused lost visibility.',
    lead: 'This can include:',
    points: [
      'Indexing and crawlability',
      'No index directives',
      'Canonical implementation',
      'Redirects',
      'URL changes',
      'XML sitemaps',
      'Internal linking',
      'HTTP status issues',
      'Rendering problems',
      'Migration configuration',
      'Accidental site-wide changes',
    ],
    closing:
      'The objective is to restore clear, consistent signals that allow search engines to discover, crawl, and understand the intended pages.',
    speed: 'Tech Audit',
    tag: 'Crawl/Index',
    score: 'Clean Signals',
  },
  {
    title: 'Google Core & Spam Update Recovery',
    icon: TrendingUp,
    body: 'When the evidence points toward an update-related ranking decline rather than a manual action, recovery requires broader improvement rather than reconsideration.',
    closing:
      'We analyze the pages and queries most affected, identify quality and relevance gaps, compare competing results, and prioritize changes that improve the site’s usefulness and search alignment.',
    speed: 'Roadmap',
    tag: 'Core Recovery',
    score: 'Intent Aligned',
  },
  {
    title: 'Reconsideration Request Support',
    icon: FileCheck,
    body: 'For manual actions, we prepare the reconsideration process after the underlying issues have been addressed.',
    closing:
      'Google recommends that a reconsideration request explain the exact problem, the steps taken to fix it, and the outcome of the remediation. We help prepare the request, organize supporting documentation, and make sure it accurately reflects the work completed.',
    speed: 'Documentation',
    tag: 'Review Prep',
    score: 'Ready GSC',
  },
  {
    title: 'Post-Recovery Monitoring & Prevention',
    icon: Activity,
    body: 'Recovery is not complete simply because rankings begin to improve.',
    closing:
      'We monitor important visibility indicators, track the pages and queries involved in the original loss, document changes, and look for signs that the original problem could return. Where appropriate, we also recommend preventive technical, content, and SEO controls.',
    speed: 'Radar',
    tag: 'Monitoring',
    score: 'Protected',
  },
]

export default function Offerings() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Our Google Penalty Recovery Services.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Penalty recovery is only effective when it targets the actual cause. Our services cover the full arc from diagnosis to remediation, reconsideration, and ongoing monitoring.
          </p>
        </div>

        {/* 8 Offerings Grid */}
        <div className="space-y-6 sm:space-y-8">
          {offerings.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="group relative rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
              >
                {/* Left Column (5 cols) */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Module 0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>
                </div>

                {/* Right Column (7 cols) */}
                <div className="lg:col-span-7 space-y-4 flex flex-col justify-between">
                  <div>
                    {item.lead && (
                      <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                        {item.lead}
                      </p>
                    )}

                    {item.points && item.points.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {item.points.map((point, pIdx) => (
                          <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200">
                            <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                            <span className="leading-snug">{point}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Modality B Telemetry Footer (§21.8 & §22.2) */}
                  <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                    <div className="flex items-center gap-2 sm:gap-3 font-mono text-[11px] text-zinc-400 overflow-hidden">
                      <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                        <span>{item.speed}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                        <span>{item.tag}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                        <span>{item.score}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-1 font-mono text-[10px] text-purple-600 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20 shrink-0">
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
