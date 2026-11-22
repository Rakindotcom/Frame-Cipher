'use client'

import React from 'react'
import {
  Compass,
  FileText,
  Eye,
  Globe,
  Anchor,
  ShieldAlert,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const criteria = [
  {
    icon: Compass,
    title: 'Topical Relevance',
    body: 'The linking website should have a meaningful relationship with your industry, subject, audience, or a closely related topic. Relevance can come from the publication itself, the specific section, or the article where the link appears. The important question is whether the relationship makes sense to a real reader.',
    telemetry: { speed: 'Context', tag: 'Niche', score: 'P0' },
  },
  {
    icon: FileText,
    title: 'Editorial Context',
    body: 'We look at how a website publishes and links to content. A useful editorial environment typically has clear content standards, recognizable authorship, meaningful articles, and a reason for linking to external sources. A placement should look like part of a real publication, not an artificial page created to host a backlink.',
    telemetry: { speed: 'Editorial', tag: 'Journalism', score: 'P0' },
  },
  {
    icon: Eye,
    title: 'Real Audience & Organic Visibility',
    body: 'Third-party metrics can be useful for initial research, but they are not enough on their own. We consider organic visibility, search traffic patterns, content activity, audience relevance, geographic audience, existing editorial coverage, and referral potential to confirm a real audience exists.',
    telemetry: { speed: 'Verified', tag: 'First-Party', score: 'P0' },
  },
  {
    icon: Globe,
    title: 'Geographic Relevance',
    body: 'A backlink from a relevant publication in your target market may be more useful than a random link from another country. For a Bangladeshi business, this includes local publications, associations, and directories. For an international campaign, publisher selection adapts to the specific target market.',
    telemetry: { speed: 'Regional', tag: 'Market Fit', score: 'P1' },
  },
  {
    icon: Anchor,
    title: 'Natural Anchor & Destination Fit',
    body: 'The wording around a link should make sense in normal editorial language. We avoid forcing exact-match commercial keywords into every placement. We also map the link to the appropriate destination (homepage, service, product, research asset, or guide) that actually supports the subject.',
    telemetry: { speed: 'Natural', tag: 'Anchor Fit', score: 'P0' },
  },
  {
    icon: ShieldAlert,
    title: 'Spam & Manipulation Screening',
    body: 'Before pursuing a site, we screen for patterns that make the opportunity unsuitable: obvious link farms, excessive unrelated guest-posts, cheap sponsored articles, automated publishing, keyword-stuffed outbound anchors, and manipulative cross-linking networks identified in Google’s spam policies.',
    telemetry: { speed: 'Zero PBN', tag: 'Safety SLA', score: 'P0' },
  },
]

export default function Problems() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header: Pure Unobstructed H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            What Makes a Backlink Worth Pursuing?
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            A backlink is not valuable simply because the source website has a high third-party authority score. We evaluate the broader context before deciding whether a placement is worth pursuing.
          </p>
        </div>

        {/* 6 Modality B Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {criteria.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      EVAL_0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm text-zinc-300 font-normal leading-relaxed">
                    {item.body}
                  </p>
                </div>

                {/* Modality B Nuxt Module Telemetry Footer */}
                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1" title="Protocol">
                      <Download className="h-3.5 w-3.5 text-zinc-400" />
                      <span>{item.telemetry.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1" title="Domain">
                      <Star className="h-3.5 w-3.5 text-zinc-400" />
                      <span>{item.telemetry.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1" title="Severity">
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

        {/* Screening Banner */}
        <div className="relative mt-8 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="space-y-1">
            <span className="font-mono text-xs uppercase tracking-widest text-purple-400">
              Proactive Quality Screening
            </span>
            <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
              Our screening process is designed to avoid manipulative patterns rather than trying to scale them, safeguarding your domain against future algorithmic penalties.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
