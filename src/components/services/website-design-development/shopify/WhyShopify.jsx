'use client'

import React from 'react'
import { Server, Store, Boxes, Globe, Building, Code } from 'lucide-react'

const whyShopifyBenefits = [
  {
    icon: Server,
    title: 'Managed Ecommerce Infrastructure',
    desc: 'Shopify manages much of the underlying platform infrastructure, allowing merchants to focus more on products, customers, merchandising, and ecommerce operations.',
  },
  {
    icon: Store,
    title: 'Merchant-Friendly Store Management',
    desc: 'Online Store 2.0 gives merchants flexible sections, blocks, templates, and dynamic sources that make many routine storefront changes easier to manage without code.',
  },
  {
    icon: Boxes,
    title: 'Large App & Integration Ecosystem',
    desc: 'Shopify can connect with a wide range of business tools and can be extended through apps, APIs, app extensions, and custom development.',
  },
  {
    icon: Globe,
    title: 'International Selling',
    desc: 'Shopify Markets supports market-specific experiences involving currencies, languages, pricing, products, domains, and other regional settings.',
  },
  {
    icon: Building,
    title: 'B2B Ecommerce',
    desc: 'Shopify provides native B2B functionality for supported plans, including company structures, catalogs, pricing, payment terms, and wholesale workflows. Additional capabilities are available through Shopify Plus.',
  },
  {
    icon: Code,
    title: 'Room for Custom Development',
    desc: 'When native Shopify features or standard apps are not enough, stores can be extended through custom apps, APIs, Functions, theme extensions, and custom storefronts.',
  },
]

export default function WhyShopify() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Why Shopify Works for Modern Ecommerce.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Shopify is useful for businesses that want managed ecommerce infrastructure without taking responsibility for traditional server management, while still having room for customization through themes, apps, APIs, and supported development tools.
          </p>
        </div>

        {/* 6 Modality B Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyShopifyBenefits.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={idx}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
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
