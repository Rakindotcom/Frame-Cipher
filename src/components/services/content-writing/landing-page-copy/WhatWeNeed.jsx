'use client'

import React from 'react'
import {
  Briefcase,
  Users,
  Link2,
  ShieldCheck,
  BookOpen,
  Check,
} from 'lucide-react'

const inputs = [
  {
    title: 'Offer & Business Information',
    icon: Briefcase,
    intro: 'Useful inputs include:',
    items: [
      'Product or service details',
      'Pricing or offer structure',
      'Key differentiators',
      'Process',
      'Policies',
      'Guarantees',
      'Delivery information',
    ],
  },
  {
    title: 'Audience & Market',
    icon: Users,
    intro: 'We need to understand:',
    items: [
      'Target audience',
      'Location',
      'Industry',
      'Buyer type',
      'Main customer problems',
      'Relevant market differences',
    ],
  },
  {
    title: 'Traffic Source',
    icon: Link2,
    intro: 'Where possible, provide the campaign or traffic source:',
    items: [
      'Google Ads',
      'Meta Ads',
      'LinkedIn Ads',
      'TikTok Ads',
      'Email',
      'Organic search',
      'Referral',
      'Other campaign sources',
    ],
  },
  {
    title: 'Proof & Trust Assets',
    icon: ShieldCheck,
    intro: 'Useful evidence can include:',
    items: [
      'Testimonials',
      'Reviews',
      'Case studies',
      'Certifications',
      'Awards',
      'Client logos',
      'Product data',
      'Demonstrations',
      'Results that can be publicly verified',
    ],
  },
  {
    title: 'Brand Guidelines & Existing Materials',
    icon: BookOpen,
    intro: 'We can work from:',
    items: [
      'Brand guidelines',
      'Existing website copy',
      'Sales materials',
      'Brochures',
      'Product documentation',
      'Previous campaign copy',
      'Brand voice references',
    ],
  },
]

export default function WhatWeNeed() {
  return (
    <section
      id="what-we-need"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What We Need From You
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            The quality of the final copy depends partly on the information available at the start.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {inputs.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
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
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-zinc-300">{item.intro}</p>

                  <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                    {item.items.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                        <span className="leading-snug">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
