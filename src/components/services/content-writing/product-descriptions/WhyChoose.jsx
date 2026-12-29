'use client'

import React from 'react'
import {
  Target,
  Users,
  Sparkles,
  Search,
  Database,
  Globe,
} from 'lucide-react'

const reasons = [
  {
    title: 'Strategy Before Writing',
    icon: Target,
    desc: "We do not start with a blank document and immediately rewrite the manufacturer's description. We first determine what the product needs to communicate and what the buyer needs to understand.",
  },
  {
    title: 'One In-House Team',
    icon: Users,
    desc: 'Content can work alongside your broader SEO, website, ecommerce, paid advertising, and design requirements when those services are part of the project.',
  },
  {
    title: 'Buyer-Focused Copy',
    icon: Sparkles,
    desc: 'Features matter, but shoppers also need to understand why those features matter to them. We translate relevant product information into clearer buyer-facing messaging.',
  },
  {
    title: 'SEO-Aware Without Keyword Stuffing',
    icon: Search,
    desc: 'We use search data to guide product copy without turning the description into a list of keywords.',
  },
  {
    title: 'Scalable Catalog Workflow',
    icon: Database,
    desc: 'A five-product store and a 1,000-SKU catalog need different workflows. We can build a consistent structure for larger catalogs while leaving enough flexibility for genuine product differences.',
  },
  {
    title: 'Bangladesh & International Market Understanding',
    icon: Globe,
    desc: 'We write for Bangladesh-based ecommerce businesses as well as international clients. Where relevant, product messaging can be adapted for different markets rather than directly translating one version everywhere.',
  },
]

export default function WhyChoose() {
  return (
    <section
      id="why-choose"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Why Choose Framecipher
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item, idx) => {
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
