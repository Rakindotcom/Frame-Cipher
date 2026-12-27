'use client'

import React from 'react'
import { Repeat2, BarChart3, ShieldCheck, TrendingUp, Check } from 'lucide-react'

const reasons = [
  {
    icon: Repeat2,
    title: 'Build a Repeatable Content System',
    paragraphs: [
      'Without a system, TikTok can become: Idea → Post → Wait → Repeat.',
      'We replace that with: Research → Plan → Create → Publish → Measure → Improve.',
      'This creates a repeatable workflow for developing and managing content. It also gives every content cycle a clear purpose.',
    ],
  },
  {
    icon: BarChart3,
    title: 'Learn From Audience Response',
    paragraphs: ['Every content cycle can provide useful information. You can learn:'],
    points: [
      'Which topics attract attention',
      'Which formats encourage interaction',
      'Which hooks retain viewers',
      'Which products receive interest',
      'Which questions keep appearing',
      'Which messages fail to connect',
    ],
    closing:
      'We use those observations to refine future content. The objective is not to assume what your audience wants. It is to create, measure, learn, and improve based on evidence.',
  },
  {
    icon: ShieldCheck,
    title: 'Reduce Reliance on Viral Hits',
    paragraphs: [
      'Viral content can create attention, but a business cannot build its entire marketing strategy around unpredictable spikes. We build a broader content system that can include:',
    ],
    points: [
      'Educational content',
      'Entertaining content',
      'Product content',
      'Community content',
      'Brand-building content',
      'Founder content',
      'Customer-focused content',
    ],
    closing:
      'This gives your account multiple ways to create value instead of depending on one successful video.',
  },
  {
    icon: TrendingUp,
    title: 'Improve Content Over Time',
    paragraphs: [
      'Your first month should not look exactly like your sixth month. As performance data accumulates, we can identify stronger:',
    ],
    points: [
      'Topics',
      'Hooks',
      'Formats',
      'Storytelling approaches',
      'Editing styles',
      'Creative angles',
      'Calls to action',
    ],
    closing: 'We then use those patterns to improve future content.',
  },
]

export default function WhyMatters() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Why Consistent TikTok Management Matters
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            One successful video does not create a complete TikTok strategy. Consistent management gives your business a structured way to publish, learn, improve, and build a recognizable presence over time.
          </p>
        </div>

        {/* 2x2 Modality B Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {reasons.map((item, index) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <div className="mt-3 space-y-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>

                  {item.points && item.points.length > 0 && (
                    <ul className="mt-4 grid gap-x-4 gap-y-2 border-t border-white/[0.06] pt-4 sm:grid-cols-2">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs sm:text-sm font-normal text-zinc-200"
                        >
                          <Check
                            className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.closing && (
                    <p className="mt-4 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                      {item.closing}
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
