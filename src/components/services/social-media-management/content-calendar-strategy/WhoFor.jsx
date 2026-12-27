'use client'

import React from 'react'
import {
  Layers,
  ShoppingBag,
  Briefcase,
  Building2,
  Rocket,
  Users,
  Globe,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const audiences = [
  {
    icon: Layers,
    title: 'Multi-Platform Businesses',
    body: 'Businesses managing multiple social platforms that need one coordinated planning system instead of separate content schedules.',
  },
  {
    icon: ShoppingBag,
    title: 'Ecommerce & Product Brands',
    body: 'Ecommerce businesses can use coordinated content planning for product launches, promotions, product education, seasonal campaigns, customer questions, and product-focused storytelling.',
  },
  {
    icon: Briefcase,
    title: 'Service Businesses',
    body: 'Service businesses can plan educational content, expertise-led posts, case studies, social proof, offers, FAQs, and lead-generation content around their customer journey.',
  },
  {
    icon: Building2,
    title: 'B2B & Professional Brands',
    body: 'B2B companies and professional service businesses can coordinate thought leadership, industry insights, case studies, educational content, company updates, and lead-generation campaigns.',
  },
  {
    icon: Rocket,
    title: 'Startups & Growing Businesses',
    body: 'Growing businesses often need a repeatable content system before social activity becomes difficult to manage. A structured calendar can give the team clearer priorities, responsibilities, deadlines, and campaign visibility.',
  },
  {
    icon: Users,
    title: 'In-House Marketing Teams',
    body: 'Internal marketing teams can use our Setup option to establish a professional content framework and then manage execution themselves. We can also work alongside internal teams when ongoing planning and coordination are required.',
  },
  {
    icon: Globe,
    title: 'International Businesses',
    body: 'Businesses targeting multiple countries can use coordinated planning to adapt content for different markets while maintaining consistent brand positioning.',
  },
]

export default function WhoFor() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header + CTA */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Who Our Content Calendar &amp; Strategy Service Is For
            </h2>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="primary">
              Discuss Your Content Planning Needs
            </PosterButton>
          </div>
        </div>

        {/* Modality B Audience Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((item, index) => {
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
