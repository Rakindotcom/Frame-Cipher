'use client'

import React from 'react'
import {
  Search,
  Compass,
  PenTool,
  MessageSquare,
  ShieldCheck,
  Send,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const phases = [
  {
    title: 'Discovery & Content Audit',
    icon: Search,
    intro: 'We start by understanding the business and the website.',
    listHeading: 'Depending on the project, we review:',
    items: [
      'Existing website content',
      'Business goals',
      'Products and services',
      'Target audience',
      'Competitors',
      'Brand materials',
      'Existing messaging',
      'Page requirements',
    ],
    closing: 'For an existing website, this can help identify what should be retained, rewritten, removed, or expanded.',
  },
  {
    title: 'Messaging & Page Strategy',
    icon: Compass,
    intro: 'We establish the core message and determine the purpose of each page.',
    listHeading: 'This may include:',
    items: [
      'Value proposition',
      'Positioning',
      'Voice and tone',
      'Key differentiators',
      'Page hierarchy',
      'Content priorities',
      'CTA direction',
    ],
  },
  {
    title: 'Page-by-Page Writing',
    icon: PenTool,
    intro: 'Each page is written according to its specific role. We avoid copying the same structure across every page simply to make production faster.',
  },
  {
    title: 'Review & Revision',
    icon: MessageSquare,
    intro: 'The draft is reviewed against the agreed scope and your feedback is incorporated within the revision process. Your business knowledge is important here because internal expertise can help identify details that external research alone may not provide.',
  },
  {
    title: 'Cross-Page Quality Review',
    icon: ShieldCheck,
    intro: 'For multi-page projects, we review the pages together.',
    listHeading: 'We check for:',
    items: [
      'Repeated messaging',
      'Conflicting terminology',
      'Inconsistent tone',
      'Missing information',
      'Weak transitions',
      'Duplicate sections',
      'Inconsistent CTAs',
    ],
  },
  {
    title: 'Final Delivery & Implementation Support',
    icon: Send,
    intro: 'Final content is delivered in an agreed format and can be prepared for implementation by your website team. Where included in the scope, we can also provide implementation notes or CMS publishing support.',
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
              Our Website Content Writing Process
            </h2>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="outline">
              Start Your Website Content Project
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

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {phase.intro}
                  </p>

                  {phase.items && (
                    <div className="mt-4">
                      <p className="font-mono text-xs text-zinc-400">{phase.listHeading}</p>
                      <ul className="mt-2.5 space-y-1.5 border-t border-white/[0.06] pt-3">
                        {phase.items.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200">
                            <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                            <span className="leading-snug">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {phase.closing && (
                    <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs sm:text-sm text-zinc-300">
                      {phase.closing}
                    </p>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
