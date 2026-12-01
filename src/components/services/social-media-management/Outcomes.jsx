'use client'

import React from 'react'
import {
  Eye,
  MessageSquare,
  ShieldCheck,
  MousePointerClick,
  Target,
  Users,
} from 'lucide-react'

const outcomes = [
  {
    title: 'Brand Awareness',
    icon: Eye,
    body: 'Consistent, recognizable content helps your business stay visible to relevant audiences over time across targeted discovery feeds.',
  },
  {
    title: 'Audience Engagement',
    icon: MessageSquare,
    body: 'Useful and platform-appropriate content encourages conversations, reactions, shares, saves, replies, and other meaningful interactions.',
  },
  {
    title: 'Customer Trust',
    icon: ShieldCheck,
    body: 'Active profiles, useful information, visible customer interactions, and consistent communication help potential customers evaluate your business with confidence.',
  },
  {
    title: 'Website Traffic',
    icon: MousePointerClick,
    body: 'Relevant social content directs interested audiences to your website, product pages, landing pages, blog content, or other useful conversion resources.',
  },
  {
    title: 'Leads & Inquiries',
    icon: Target,
    body: 'Social profiles support customer inquiries through comments, direct messages, profile links, calls to action, and structured conversion paths aligned with your broader sales system.',
  },
  {
    title: 'Community & Retention',
    icon: Users,
    body: 'Ongoing interaction helps businesses maintain relationships with existing audiences and gives customers more opportunities to stay connected with the brand.',
  },
]

export default function Outcomes() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What Social Media Management Can Help Achieve.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Social media management is not only about follower counts. A well-managed presence supports several parts of your broader marketing and acquisition system.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {outcomes.map((outcome, index) => {
            const Icon = outcome.icon
            return (
              <article
                key={outcome.title}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs tabular-nums text-zinc-500 whitespace-nowrap">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                    {outcome.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                    {outcome.body}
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
