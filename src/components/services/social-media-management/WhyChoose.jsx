'use client'

import React from 'react'
import {
  Users,
  Sliders,
  CheckCircle,
  Globe,
  BarChart3,
  ShieldCheck,
} from 'lucide-react'

const standards = [
  {
    title: 'One In-House Team',
    icon: Users,
    body: 'Your social media strategy, content, publishing, and community management are coordinated through one in-house team. This reduces the disconnect that can happen when different parts of your social presence are handled by unrelated freelancers or vendors.',
  },
  {
    title: 'Platform-Specific Strategy',
    icon: Sliders,
    body: "We do not treat every platform as the same. Content is planned around each platform's audience, format, communication style, and role within your marketing strategy.",
  },
  {
    title: 'Client Approval Before Publishing',
    icon: CheckCircle,
    body: 'You remain in control of your brand communication. Content is prepared for your review and approval before it is published, so you know what is going live under your brand name.',
  },
  {
    title: 'Bangladesh & International Experience',
    icon: Globe,
    body: 'We work with businesses in Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE. This allows us to account for differences in audience behavior, language, culture, market positioning, and platform usage. For Bangladeshi businesses, we can also develop Bangla-English content where it fits the audience and brand.',
  },
  {
    title: 'Transparent Reporting',
    icon: BarChart3,
    body: 'You receive clear performance reporting with context around what the numbers mean. Instead of focusing only on follower counts, we look at the metrics that matter to your selected platforms and business objectives.',
  },
  {
    title: 'No Vanity-Metric Promises',
    icon: ShieldCheck,
    body: 'We do not promise a specific follower count, engagement rate, or viral result. Platform algorithms, audience behavior, competition, content quality, offers, and market conditions all influence social performance. Our focus is consistent execution, useful content, active community management, measurement, and continuous improvement.',
  },
]

export default function WhyChoose() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Why Choose Framecipher for Social Media Management.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Content, publishing, community care, and reporting coordinated by one in-house team rather than passed between separate vendors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {standards.map((standard, index) => {
            const Icon = standard.icon
            return (
              <article
                key={standard.title}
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
                    {standard.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                    {standard.body}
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
