'use client'

import React from 'react'
import { Search, Users, CalendarDays, PenTool, Send, LineChart, Check } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Account Audit & Business Discovery',
    body: 'We start by understanding your business and reviewing your existing Instagram account.',
    listLabel: 'The audit can cover:',
    bullets: [
      'Profile structure',
      'Profile SEO',
      'Content performance',
      'Reels',
      'Feed',
      'Stories',
      'Visual identity',
      'Engagement patterns',
      'Audience',
      'Competitors',
      'Content gaps',
      'Business objectives',
      'Existing content assets',
    ],
    closing: 'We then identify the priorities for your management program.',
  },
  {
    number: '02',
    icon: Users,
    title: 'Audience & Competitor Research',
    body: "We research the audience you want to reach and the businesses competing for that audience's attention.",
    listLabel: 'This helps us identify:',
    bullets: [
      'Common customer questions',
      'Content opportunities',
      'Competitor patterns',
      'Market trends',
      'Content gaps',
      'Relevant topics',
      'Potential differentiators',
      'Audience objections',
      'Content formats worth testing',
    ],
  },
  {
    number: '03',
    icon: CalendarDays,
    title: 'Strategy & Content Planning',
    body: 'We develop the Instagram strategy and monthly content calendar based on the research.',
    listLabel: 'The plan can define:',
    bullets: [
      'Content pillars',
      'Content objectives',
      'Formats',
      'Reels topics',
      'Feed content',
      'Stories',
      'Campaigns',
      'CTAs',
      'Publishing cadence',
      'Production requirements',
      'Approval workflow',
    ],
    closing:
      'Before production begins, we also establish your preferred brand voice, messaging style, visual direction, terminology, and approval requirements.',
  },
  {
    number: '04',
    icon: PenTool,
    title: 'Content Creation & Approval',
    body: 'Our team creates the agreed content and prepares it for your review.',
    listLabel: 'Depending on scope, this can include:',
    bullets: [
      'Reels',
      'Feed posts',
      'Carousels',
      'Stories',
      'Captions',
      'Hooks',
      'Scripts',
      'Graphics',
      'Short-form video editing',
    ],
    closing: 'Content is reviewed and approved according to the agreed workflow before publishing.',
  },
  {
    number: '05',
    icon: Send,
    title: 'Publishing & Community Management',
    body: 'Approved content is scheduled or published according to the content calendar.',
    listLabel: 'At the same time, our team manages the agreed community activities, including:',
    bullets: [
      'Comments',
      'DMs',
      'Story interactions',
      'Basic customer questions',
      'Inquiry escalation',
      'Community moderation',
    ],
  },
  {
    number: '06',
    icon: LineChart,
    title: 'Reporting & Ongoing Optimization',
    body: 'We review account and content performance regularly.',
    listLabel: 'The findings help us decide:',
    bullets: [
      'Which formats deserve more attention',
      'Which topics perform well',
      'Which hooks should be tested',
      'Which content needs improvement',
      'Which audience responses matter',
      'Which content should be repeated',
      'What should change in the next content cycle',
    ],
    closing: 'This creates an ongoing management system instead of a fixed content plan that never changes.',
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            How Our Instagram Management Process Works
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Our Instagram management process connects research, strategy, content production, publishing, community management, and optimization.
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

                  <div className="mt-5 border-t border-white/[0.06] pt-4">
                    <p className="mb-3 font-mono text-xs text-zinc-400">{step.listLabel}</p>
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
