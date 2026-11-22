'use client'

import React from 'react'
import { Cpu, LayoutGrid, Network, Database, Gauge, ShieldCheck } from 'lucide-react'

const stackAreas = [
  {
    tag: '01',
    icon: Cpu,
    title: 'Commerce Platform',
    desc: 'Magento Open Source or Adobe Commerce based on catalog complexity, B2B requirements, integrations, and operational needs.',
  },
  {
    tag: '02',
    icon: LayoutGrid,
    title: 'Storefront',
    desc: 'Magento storefront development, custom themes, responsive interfaces, and Hyvä where it fits the project architecture.',
  },
  {
    tag: '03',
    icon: Network,
    title: 'APIs & Integrations',
    desc: 'REST APIs, GraphQL, webhooks, and supported integration methods for connecting Magento with business systems. Adobe Commerce documents GraphQL as an important technology for modern headless implementations.',
  },
  {
    tag: '04',
    icon: Database,
    title: 'Catalog & Data',
    desc: 'Product attributes, categories, configurable products, customer groups, pricing rules, inventory structures, and structured product data.',
  },
  {
    tag: '05',
    icon: Gauge,
    title: 'Performance & Infrastructure',
    desc: 'Caching, indexing, server resources, database optimization, CDN configuration, monitoring, and performance testing based on the expected workload.',
  },
  {
    tag: '06',
    icon: ShieldCheck,
    title: 'Security & Deployment',
    desc: 'Staging environments, access controls, backups, patch testing, version management, and controlled production deployment.',
  },
]

export default function TechStack() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Magento Technology Stack.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Magento development works best when the ecommerce application, storefront, integrations, data, and infrastructure are considered as one system.
          </p>
        </div>

        {/* 6 Modality B Tech Stack Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stackAreas.map((area, idx) => {
            const Icon = area.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {area.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {area.desc}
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
