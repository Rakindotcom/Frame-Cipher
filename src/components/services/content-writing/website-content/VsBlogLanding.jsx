'use client'

import React from 'react'
import {
  Globe,
  Search,
  MousePointerClick,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const contentTypes = [
  {
    type: 'Website Content',
    icon: Globe,
    purpose: 'Explain the business, services, products, positioning, and next steps',
  },
  {
    type: 'SEO Blog Content',
    icon: Search,
    purpose: 'Answer search-driven questions and build useful topical coverage',
    href: '/services/content-writing/seo-blog-writing',
    cta: 'Explore SEO & Blog Writing',
  },
  {
    type: 'Landing Page Copy',
    icon: MousePointerClick,
    purpose: 'Focus visitors on one specific campaign, offer, or action',
    href: '/services/content-writing/landing-page-copy',
    cta: 'Explore Landing Page Copy',
  },
  {
    type: 'Product Content',
    icon: ShoppingBag,
    purpose: 'Explain a specific product and support purchase decisions',
  },
  {
    type: 'Sales Copy',
    icon: TrendingUp,
    purpose: 'Persuade an audience toward a defined commercial action',
  },
]

export default function VsBlogLanding() {
  return (
    <section
      id="vs-blog-landing"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Website Content vs. Blog Content vs. Landing Page Copy
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Different pages serve different purposes. Website content is generally more evergreen than blog content and is closely connected to the core structure of the business website.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {contentTypes.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.type}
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
                    {item.type}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.purpose}
                  </p>
                </div>

                {item.href && (
                  <div className="mt-6 border-t border-white/[0.06] pt-4">
                    <PosterButton href={item.href} variant="outline">
                      {item.cta}
                    </PosterButton>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
