'use client'

import React from 'react'
import {
  MessageCircle,
  Inbox,
  ShieldCheck,
  Mic,
  Search,
  HeartHandshake,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const reasons = [
  {
    icon: MessageCircle,
    title: 'Turn Questions Into Conversations',
    body: 'A customer asking about price, availability, delivery, features, or services is already showing interest. A useful response can move that interaction forward.',
  },
  {
    icon: Inbox,
    title: 'Reduce Missed Customer Inquiries',
    body: 'Comments and DMs can contain genuine buying questions. Without a defined response process, important conversations can easily be missed.',
  },
  {
    icon: ShieldCheck,
    title: 'Handle Public Feedback Professionally',
    body: 'Public complaints are visible to more than the original customer. A calm, relevant response shows that the business is paying attention without turning every disagreement into a public argument.',
  },
  {
    icon: Mic,
    title: 'Protect Consistent Brand Voice',
    body: 'Different people can easily respond in different ways. Clear response guidelines help maintain a recognizable tone across platforms and conversations.',
  },
  {
    icon: Search,
    title: 'Identify Recurring Customer Issues',
    body: 'Repeated questions can reveal gaps in product information, content, website copy, or customer service. Community management can turn those interactions into useful business insight.',
  },
  {
    icon: HeartHandshake,
    title: 'Build Stronger Customer Relationships',
    body: 'People do not only interact with brands through published content. They interact through questions, feedback, complaints, recommendations, and everyday conversations. Consistent responses help make those interactions feel intentional rather than neglected.',
  },
]

export default function WhyMatters() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header + CTA */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Why Community Management Matters for Your Business
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              A social account can look active while still feeling unresponsive. Consistent community management helps close that gap.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="primary">
              Get Your Community Audit
            </PosterButton>
          </div>
        </div>

        {/* 6 Reasons Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
