'use client'

import React from 'react'
import {
  Search,
  Layout,
  PenTool,
  ShieldCheck,
  Send,
  RefreshCw,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const phases = [
  {
    title: 'Catalog & Product Audit',
    icon: Search,
    desc: 'We review the catalog, existing descriptions, product information, and project requirements. For larger catalogs, we can identify priority products based on factors such as business importance, content quality, product demand, and duplication concerns.',
  },
  {
    title: 'Research & Content Structure',
    icon: Layout,
    desc: 'We research the product and buyer context, then establish the information structure needed for the specific product or category.',
  },
  {
    title: 'Drafting & Optimization',
    icon: PenTool,
    desc: 'We write the product copy around verified information, buyer needs, platform requirements, and the agreed SEO scope.',
  },
  {
    title: 'Quality Review',
    icon: ShieldCheck,
    desc: 'The content is reviewed for:',
    items: [
      'Accuracy',
      'Readability',
      'Brand consistency',
      'Originality',
      'Product differentiation',
      'SEO implementation',
      'Platform formatting',
    ],
  },
  {
    title: 'Client Review & Delivery',
    icon: Send,
    desc: 'You review the agreed batch and provide feedback. We make the included revision and deliver the final copy in the agreed format.',
  },
  {
    title: 'Ongoing Catalog Support',
    icon: RefreshCw,
    desc: 'For growing ecommerce stores, we can continue supporting new products, catalog updates, and product-copy refreshes.',
  },
]

export default function Process() {
  return (
    <section
      id="process"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Our Product Description Writing Process
            </h2>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="outline">
              Start a Product Copy Project
            </PosterButton>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {phases.map((phase, idx) => {
            const Icon = phase.icon
            return (
              <article
                key={phase.title}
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
                    {phase.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {phase.desc}
                  </p>

                  {phase.items && (
                    <ul className="mt-4 grid grid-cols-2 gap-1.5 border-t border-white/[0.06] pt-3">
                      {phase.items.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-1.5 text-xs text-zinc-200">
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
