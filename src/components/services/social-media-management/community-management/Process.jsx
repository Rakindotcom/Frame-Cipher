'use client'

import React from 'react'
import {
  Search,
  BookOpen,
  ShieldAlert,
  MessageSquare,
  Sparkles,
  BarChart3,
} from 'lucide-react'

const phases = [
  {
    title: 'Community Audit',
    icon: Search,
    paragraphs: [
      'We review your active platforms, recent interactions, common questions, existing response patterns, reviews, moderation issues, and escalation needs.',
    ],
  },
  {
    title: 'Brand Voice & Response Guidelines',
    icon: BookOpen,
    paragraphs: [
      'We establish practical guidance for tone, frequently asked questions, response boundaries, CTAs, and situations that require escalation.',
    ],
  },
  {
    title: 'Escalation & Moderation Setup',
    icon: ShieldAlert,
    paragraphs: [
      'We define which issues can be handled directly, which require approval, and which should be routed to your team.',
      'Moderation rules and platform-specific requirements are also considered.',
    ],
  },
  {
    title: 'Monitoring & Response',
    icon: MessageSquare,
    paragraphs: [
      'Once the workflow is approved, ongoing monitoring and response begin across the agreed platforms and coverage windows.',
    ],
  },
  {
    title: 'Proactive Engagement',
    icon: Sparkles,
    paragraphs: [
      'Where included, we participate in relevant conversations, encourage useful interactions, and identify opportunities for deeper community engagement.',
    ],
  },
  {
    title: 'Reporting & Optimization',
    icon: BarChart3,
    paragraphs: [
      'We review response activity, recurring questions, feedback themes, escalations, and other relevant metrics to improve the workflow over time.',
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
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            How Our Community Management Process Works
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            We build the response system before asking the team to start replying.
          </p>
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
