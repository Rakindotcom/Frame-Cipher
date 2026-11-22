'use client'

import React from 'react'
import PosterButton from '../../../home/PosterButton'

const whyChoosePillars = [
  {
    tag: '01',
    num: '01',
    title: 'One In-House Team',
    desc: 'Strategy, ecommerce planning, design, development, integrations, and launch support stay within one coordinated team rather than being divided across unrelated vendors.',
  },
  {
    tag: '02',
    num: '02',
    title: 'Platform-Neutral Recommendations',
    desc: 'We recommend Magento when the business requirements justify it. When Shopify, WooCommerce, or another platform is more appropriate, we explain that before development begins.',
  },
  {
    tag: '03',
    num: '03',
    title: 'Business-First Architecture',
    desc: 'We plan around your catalog, customers, pricing model, fulfillment process, integrations, and growth requirements instead of starting with a generic store template.',
  },
  {
    tag: '04',
    num: '04',
    title: 'Custom Magento Development',
    desc: 'We can extend the standard platform through custom modules, integrations, APIs, CMS structures, and supported frontend approaches where the project requires them.',
  },
  {
    tag: '05',
    num: '05',
    title: 'SEO-Ready Ecommerce Foundations',
    desc: 'We consider category structure, product architecture, URLs, internal linking, metadata, redirects, indexation, performance, and analytics as part of the website architecture.',
  },
  {
    tag: '06',
    num: '06',
    title: 'Transparent Review Checkpoints',
    desc: 'Architecture, design, development, and testing are reviewed at defined stages so major decisions are approved before the project moves forward.',
  },
  {
    tag: '07',
    num: '07',
    title: 'Practical Handover & Support',
    desc: 'We provide the agreed access, documentation, launch guidance, and post-launch support required to manage the store according to the project scope.',
  },
]

export default function WhyChoose() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Left Column (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-6">
            <h2 className="font-heading text-3xl sm:text-5xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
              Why Businesses Choose Frame Cipher for Magento Development.
            </h2>

            <p className="text-base font-normal leading-relaxed text-zinc-300">
              Magento development involves more than writing code. Catalog architecture, ecommerce strategy, integrations, frontend experience, SEO, infrastructure, performance, and maintenance all affect the final store.
            </p>

            {/* Ownership Stat Card */}
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 space-y-3 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <span className="font-mono text-3xl font-medium text-white sm:text-4xl tabular-nums">
                100%
              </span>
              <span className="block font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
                Full Source Code &amp; Database Ownership
              </span>
              <p className="text-xs sm:text-sm font-normal leading-relaxed text-zinc-400">
                You maintain complete access and ownership of your Magento code repository, database, server environment, domain, custom extensions, and product data from day one.
              </p>
            </div>

            <div className="pt-2">
              <PosterButton href="/contact">
                Start Your Magento Project
              </PosterButton>
            </div>
          </div>

          {/* Right Column: Divided Numbered Rows (7 cols) */}
          <div className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {whyChoosePillars.map((pillar) => (
              <div key={pillar.num} className="group py-8 transition-colors duration-200 hover:bg-white/[0.02]">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs font-semibold text-purple-600 tabular-nums">
                    {pillar.tag}
                  </span>
                  <div>
                    <h3 className="font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
