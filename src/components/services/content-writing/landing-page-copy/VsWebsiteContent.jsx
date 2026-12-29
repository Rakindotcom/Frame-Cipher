'use client'

import React from 'react'
import {
  MousePointerClick,
  Globe,
  Search,
  ShoppingBag,
  TrendingUp,
  Megaphone,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const types = [
  {
    type: 'Landing Page Copy',
    icon: MousePointerClick,
    purpose: 'Drive one primary conversion',
    focus: 'Offer, benefits, objections, proof, CTA',
  },
  {
    type: 'Website Content',
    icon: Globe,
    purpose: 'Explain and support the broader website',
    focus: 'Business, services, positioning, navigation',
    href: '/services/content-writing/website-content',
    cta: 'Website Content Writing',
  },
  {
    type: 'SEO Blog Content',
    icon: Search,
    purpose: 'Answer search-driven questions',
    focus: 'Search intent, education, topical coverage',
    href: '/services/content-writing/seo-blog-writing',
    cta: 'SEO & Blog Writing',
  },
  {
    type: 'Product Description',
    icon: ShoppingBag,
    purpose: 'Support a product decision',
    focus: 'Features, benefits, specifications, purchase',
  },
  {
    type: 'Sales Copy',
    icon: TrendingUp,
    purpose: 'Persuade toward a commercial action',
    focus: 'Argument, desire, objections, offer',
    href: '/services/content-writing/sales-copywriting',
    cta: 'Sales Copywriting',
  },
  {
    type: 'Ad Copy',
    icon: Megaphone,
    purpose: 'Earn the click or attention',
    focus: 'Hook, relevance, offer, action',
  },
]

export default function VsWebsiteContent() {
  return (
    <section
      id="vs-website-content"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What Makes Landing Page Copy Different From Website Content
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Landing page copy and website content can both explain a business, but they serve different jobs. Your landing page should not become a compressed homepage. Likewise, your homepage should not be forced to behave like a single-offer campaign page.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {types.map((item, idx) => {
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

                  <p className="mt-3 text-sm sm:text-base font-medium text-zinc-200">
                    {item.purpose}
                  </p>
                  <p className="mt-1.5 text-sm font-normal leading-relaxed text-zinc-400">
                    {item.focus}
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
