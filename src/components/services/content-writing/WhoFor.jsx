'use client'

import React from 'react'
import {
  ShoppingBag,
  Briefcase,
  Building2,
  Cpu,
  TrendingUp,
  Users,
  Globe,
} from 'lucide-react'

const audiences = [
  {
    title: 'Ecommerce & Product Brands',
    icon: ShoppingBag,
    paragraphs: [
      'Product descriptions, category content, buying guides, product education, landing pages, and supporting SEO content.',
    ],
  },
  {
    title: 'Service Businesses',
    icon: Briefcase,
    paragraphs: [
      'Homepage copy, service pages, location pages where appropriate, FAQs, landing pages, educational blogs, and conversion-focused website content.',
    ],
  },
  {
    title: 'B2B & Professional Services',
    icon: Building2,
    paragraphs: [
      'Thought leadership, service pages, case studies, industry articles, lead-generation pages, email content, and sales-support material.',
    ],
  },
  {
    title: 'SaaS & Technology',
    icon: Cpu,
    paragraphs: [
      'Product pages, feature explanations, comparison content, knowledge content, use-case pages, technical blogs, and customer-focused educational material.',
    ],
  },
  {
    title: 'Startups & Growing Businesses',
    icon: TrendingUp,
    paragraphs: [
      'Website copy, positioning-focused messaging, launch content, SEO articles, landing pages, case studies, and ongoing content support.',
    ],
  },
  {
    title: 'In-House Marketing Teams',
    icon: Users,
    paragraphs: [
      'We can work as an extension of an existing marketing team, handling selected content types, monthly production, specialist writing, or overflow requirements.',
    ],
  },
  {
    title: 'International Businesses',
    icon: Globe,
    paragraphs: [
      'Content can be adapted for international audiences rather than simply changing spelling or replacing a few local references.',
      'Audience expectations, terminology, examples, offers, and market context should be considered during the brief.',
    ],
  },
]

export default function WhoFor() {
  return (
    <section
      id="who-for"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Content Writing for Different Business Needs
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {audiences.map((item, idx) => {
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

                  <div className="mt-3 space-y-2.5 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.paragraphs.map((p) => (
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
