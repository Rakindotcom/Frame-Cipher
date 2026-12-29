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
    desc: 'SEO blog content can support product discovery, customer education, buying research, category visibility, and the wider ecommerce content journey.',
  },
  {
    title: 'Service Businesses',
    icon: Briefcase,
    desc: 'We create educational and commercial content that can answer customer questions, demonstrate expertise, support service discovery, and guide readers toward relevant services.',
  },
  {
    title: 'B2B & Professional Services',
    icon: Building2,
    desc: 'Content can support thought leadership, problem education, service discovery, lead generation, and sales conversations.',
  },
  {
    title: 'SaaS & Technology Companies',
    icon: Cpu,
    desc: 'We can create educational articles, product-related content, use-case content, comparisons, technical explainers, and supporting topic coverage.',
  },
  {
    title: 'Startups & Growing Businesses',
    icon: TrendingUp,
    desc: 'SEO content can help establish a consistent publishing system around priority topics instead of producing disconnected articles without a clear direction.',
  },
  {
    title: 'In-House Marketing Teams',
    icon: Users,
    desc: 'We can work as an extension of your internal team, handling research, briefs, writing, editing, content refreshes, or ongoing article production.',
  },
  {
    title: 'International Businesses',
    icon: Globe,
    desc: 'We support businesses targeting international audiences and can adapt research, terminology, examples, and search considerations to the intended market.',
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
            Who Our SEO &amp; Blog Writing Service Is For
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

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.desc}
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
