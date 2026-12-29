'use client'

import React from 'react'
import {
  Search,
  KeyRound,
  FileText,
  PenTool,
  CheckCircle2,
  BarChart3,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const phases = [
  {
    title: 'Discovery & Content Audit',
    icon: Search,
    paragraphs: [
      'We review the business, audience, website, existing content, goals, and available information.',
      'For an established site, the audit can help identify existing opportunities before new topics are selected.',
    ],
  },
  {
    title: 'Keyword & Topic Research',
    icon: KeyRound,
    paragraphs: [
      'We identify relevant topics, keyword themes, questions, search intent, and content opportunities.',
    ],
  },
  {
    title: 'Brief & Content Planning',
    icon: FileText,
    paragraphs: [
      "The research becomes a practical brief covering the article's purpose, audience, structure, topics, internal links, CTA, and other requirements.",
    ],
  },
  {
    title: 'Writing & SEO Optimization',
    icon: PenTool,
    paragraphs: [
      'The article is drafted, edited, and optimized according to the agreed content and SEO scope.',
    ],
  },
  {
    title: 'Review & Revisions',
    icon: CheckCircle2,
    paragraphs: [
      'The draft is reviewed against the brief, and your feedback is incorporated within the agreed revision scope.',
    ],
  },
  {
    title: 'Publishing & Performance Review',
    icon: BarChart3,
    paragraphs: [
      'The final content is delivered ready for publication.',
      'Where ongoing tracking is included, Search Console, analytics, ranking data, and other available performance information can inform future content decisions.',
    ],
  },
]

export default function Process() {
  return (
    <section
      id="process"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              How Our SEO &amp; Blog Writing Process Works
            </h2>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="outline">
              Start Your SEO Content Project
            </PosterButton>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {phases.map((phase, idx) => {
            const Icon = phase.icon
            return (
              <article
                key={phase.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {phase.title}
                  </h3>

                  <div className="mt-3 space-y-2.5 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {phase.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
