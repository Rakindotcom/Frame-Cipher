'use client'

import React from 'react'
import { Search, Users, CalendarDays, Clapperboard, Send, LineChart, Check } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Account & Business Audit',
    body: 'We review your existing TikTok presence and understand your business before creating the strategy.',
    listLabel: 'The audit can cover:',
    bullets: [
      'Current profile',
      'Existing content',
      'Content performance',
      'Audience',
      'Brand positioning',
      'Brand voice',
      'Competitors',
      'Content gaps',
      'Business goals',
      'Conversion paths',
    ],
    closing:
      'We also determine whether your existing account has useful content, audience data, or performance history that can inform the new strategy.',
  },
  {
    number: '02',
    icon: Users,
    title: 'Audience & Competitor Research',
    body: 'We identify who you want to reach and examine how similar businesses communicate with that audience.',
    listLabel: 'Research may include:',
    bullets: [
      'Audience interests',
      'Customer questions',
      'Competitor content',
      'Content formats',
      'Market opportunities',
      'Topic gaps',
      'Creative patterns',
      'Search topics',
      'Competitor content gaps',
    ],
    closing:
      'The goal is to identify opportunities rather than simply copy competitor content.',
  },
  {
    number: '03',
    icon: CalendarDays,
    title: 'Strategy & Content Planning',
    body: 'We turn research into a practical content system.',
    listLabel: 'This stage can define:',
    bullets: [
      'Content pillars',
      'Brand voice',
      'Content formats',
      'Creative direction',
      'Posting frequency',
      'Topics',
      'Video concepts',
      'Search opportunities',
      'Calls to action',
      'Testing priorities',
      'Reporting metrics',
    ],
    closing: 'We also establish the first content cycle and approval workflow.',
  },
  {
    number: '04',
    icon: Clapperboard,
    title: 'Production & Approval',
    body: 'We develop the agreed content and prepare it for publishing.',
    listLabel: 'Depending on the scope, this can include:',
    bullets: [
      'Scripting',
      'Hooks',
      'Editing',
      'Captions',
      'On-screen text',
      'Graphics',
      'Short-form video production',
      'Creator/UGC coordination',
    ],
    closing:
      'Content follows the agreed review and approval process before publishing. The number of revision rounds, approval deadlines, and publishing responsibilities are defined in the service scope.',
  },
  {
    number: '05',
    icon: Send,
    title: 'Publishing & Community Management',
    body: 'Once content is approved, we publish according to the agreed schedule.',
    closing:
      'We also manage community interactions within the agreed scope and identify useful audience feedback or content opportunities. Where relevant, we coordinate timely trend-based publishing without allowing trends to replace the planned content strategy.',
  },
  {
    number: '06',
    icon: LineChart,
    title: 'Reporting & Optimization',
    body: 'Performance data is reviewed regularly.',
    listLabel: 'We identify:',
    bullets: [
      'Strong content',
      'Weak content',
      'Topic patterns',
      'Hook performance',
      'Retention patterns',
      'Completion trends',
      'Audience responses',
      'Format opportunities',
      'Creative improvements',
      'Business actions',
      'Next-cycle priorities',
    ],
    secondaryLabel: 'We can test variables such as:',
    secondaryBullets: [
      'Hooks',
      'Topics',
      'Formats',
      'Storytelling approaches',
      'Editing styles',
      'Creative angles',
      'Calls to action',
    ],
    closing:
      'Stronger patterns are developed further. Weaker approaches are adjusted or removed from future content cycles.',
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            How Our TikTok Management Process Works
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            We use a structured process so strategy, production, publishing, community management, and optimization stay connected.
          </p>
        </div>

        {/* 6-Step Modality B Process Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <article
                key={step.number}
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
                      Phase {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {step.body}
                  </p>

                  {step.bullets && step.bullets.length > 0 && (
                    <div className="mt-5 border-t border-white/[0.06] pt-4">
                      {step.listLabel && (
                        <p className="mb-3 font-mono text-xs text-zinc-400">{step.listLabel}</p>
                      )}
                      <ul className="space-y-2">
                        {step.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-zinc-200"
                          >
                            <Check
                              className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                              strokeWidth={2.5}
                              aria-hidden="true"
                            />
                            <span className="leading-snug">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {step.secondaryBullets && step.secondaryBullets.length > 0 && (
                    <div className="mt-5 border-t border-white/[0.06] pt-4">
                      {step.secondaryLabel && (
                        <p className="mb-3 font-mono text-xs text-zinc-400">
                          {step.secondaryLabel}
                        </p>
                      )}
                      <ul className="space-y-2">
                        {step.secondaryBullets.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-zinc-200"
                          >
                            <Check
                              className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                              strokeWidth={2.5}
                              aria-hidden="true"
                            />
                            <span className="leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {step.closing && (
                    <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                      {step.closing}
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
