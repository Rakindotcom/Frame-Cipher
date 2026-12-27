'use client'

import React from 'react'
import {
  EyeOff,
  Layers,
  RefreshCw,
  TrendingUp,
  ArrowRight,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const reasons = [
  {
    title: 'Vanity Metrics Can Hide Real Problems',
    icon: EyeOff,
    paragraphs: [
      'Follower growth alone does not explain audience quality, engagement, traffic, leads, or revenue.',
      'A useful report puts individual metrics into the context of the actual business objective.',
    ],
  },
  {
    title: 'Each Platform Measures Performance Differently',
    icon: Layers,
    paragraphs: [
      'Facebook, Instagram, LinkedIn, TikTok, and YouTube have different audiences, formats, metrics, and reporting structures.',
      'Cross-platform analysis needs context rather than simply adding every number together.',
    ],
  },
  {
    title: 'Content Needs a Feedback Loop',
    icon: RefreshCw,
    paragraphs: [
      'Without performance feedback, your content calendar can continue producing the same formats and topics without understanding whether they are helping.',
      'Analytics creates a feedback loop between:',
    ],
    loop: ['Performance', 'Learning', 'Planning', 'Content', 'Performance'],
  },
  {
    title: 'Business Outcomes Matter Beyond Social Metrics',
    icon: TrendingUp,
    paragraphs: [
      'Reach and engagement can matter.',
      'But depending on the business, website traffic, qualified inquiries, purchases, bookings, or other business actions may matter more.',
      'The reporting framework should reflect that difference.',
    ],
  },
]

export default function WhyMatters() {
  return (
    <section
      id="why-matters"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Why Your Business Needs More Than Platform Dashboards
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              Native analytics dashboards are useful sources of data. But businesses often need more than a collection of platform-specific numbers.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="outline">
              See How Reporting Can Improve Your Next Content Cycle
            </PosterButton>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {reasons.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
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

                  <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <div className="mt-3 space-y-2.5 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {item.loop && (
                    <ol className="mt-4 flex flex-wrap items-center gap-1.5 sm:gap-2">
                      {item.loop.map((step, sIdx) => (
                        <li key={`${step}-${sIdx}`} className="flex items-center gap-1.5 sm:gap-2">
                          <span className="rounded-lg border border-white/[0.08] bg-[#09090B] px-2.5 py-1 font-mono text-xs text-zinc-200">
                            {step}
                          </span>
                          {sIdx < item.loop.length - 1 && (
                            <ArrowRight
                              className="h-3.5 w-3.5 text-purple-500 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </li>
                      ))}
                    </ol>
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
