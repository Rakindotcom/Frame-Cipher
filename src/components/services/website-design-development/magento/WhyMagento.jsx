'use client'

import React from 'react'
import { Boxes, Building, Globe, Cpu, Layers, SlidersHorizontal } from 'lucide-react'

const whyMagentoWorks = [
  {
    tag: '01',
    icon: Boxes,
    title: 'Large & Structured Catalogs',
    desc: 'Magento provides extensive control over products, categories, attributes, pricing structures, and catalog organization for businesses managing complex product ranges.',
  },
  {
    tag: '02',
    icon: Building,
    title: 'B2B Commerce',
    desc: 'For businesses with company accounts, customer-specific pricing, shared catalogs, quote workflows, or other wholesale requirements, Adobe Commerce B2B provides dedicated capabilities.',
  },
  {
    tag: '03',
    icon: Globe,
    title: 'Multi-Store & Multi-Region Operations',
    desc: 'Magento can support multiple websites, stores, and store views within a broader commerce architecture for different brands, regions, customer segments, or localized storefronts.',
  },
  {
    tag: '04',
    icon: Cpu,
    title: 'Complex Integrations',
    desc: 'Magento can operate as the ecommerce layer connecting product, inventory, customer, fulfillment, payment, ERP, CRM, PIM, and other business systems.',
  },
  {
    tag: '05',
    icon: Layers,
    title: 'Multiple Inventory Sources',
    desc: 'Magento inventory architectures can support multiple stock sources and fulfillment locations when the business operates across warehouses, stores, or other inventory locations.',
  },
  {
    tag: '06',
    icon: SlidersHorizontal,
    title: 'Custom Ecommerce Workflows',
    desc: 'When standard storefront functionality does not meet requirements, Magento can be extended through modules, APIs, integrations, custom frontend development, and supported extensions.',
  },
]

export default function WhyMagento() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Why Magento Works for Complex Ecommerce.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Magento becomes more valuable when ecommerce requirements extend beyond a simple product catalog and standard checkout.
          </p>
        </div>

        {/* 6 Modality B Advantage Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyMagentoWorks.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm font-normal leading-relaxed text-zinc-300">
                    {item.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
