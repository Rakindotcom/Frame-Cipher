'use client'

import React from 'react'
import { Layers, ShoppingBag, Globe, Layout, Database, Code, Download, Star, Activity } from 'lucide-react'

const platforms = [
  {
    num: '01',
    icon: Layers,
    title: 'WordPress',
    para1:
      'We work with WordPress websites on crawlability, indexation, redirects, canonicalization, XML sitemaps, performance, structured data, internal linking, and technical configuration.',
    para2:
      'We can also investigate plugin conflicts, duplicate metadata, unnecessary URL variations, and other issues created by complex WordPress setups.',
    telemetry: { speed: 'PHP/CMS', tag: 'Core', score: '100%' },
  },
  {
    num: '02',
    icon: ShoppingBag,
    title: 'Shopify',
    para1:
      'Shopify technical SEO requires attention to products, collections, navigation, canonical signals, filters, indexation, structured data, and store architecture.',
    para2:
      'We focus on improving search visibility while keeping the ecommerce setup practical for your team to manage.',
    telemetry: { speed: 'Liquid/CDN', tag: 'Catalog', score: '99%' },
  },
  {
    num: '03',
    icon: Globe,
    title: 'Webflow',
    para1:
      'We can optimize Webflow websites across technical architecture, metadata, redirects, sitemaps, canonical signals, performance, CMS structures, and structured data.',
    telemetry: { speed: 'Cloud/Edge', tag: 'CMS', score: '100%' },
  },
  {
    num: '04',
    icon: Layout,
    title: 'Wix',
    para1:
      'We review Wix websites for crawlability, indexation, internal linking, metadata, site structure, redirects, performance, and other technical SEO factors supported by the platform.',
    telemetry: { speed: 'Hosted', tag: 'Config', score: '98%' },
  },
  {
    num: '05',
    icon: Database,
    title: 'Magento',
    para1:
      'Large Magento stores can create complex crawl and indexation challenges through catalogs, filters, layered navigation, parameter URLs, duplicate pages, and large numbers of product variations.',
    para2:
      'We can address these issues through better architecture, canonicalization, indexation controls, crawl management, structured data, and product/category optimization.',
    telemetry: { speed: 'Enterprise', tag: 'Filters', score: '100%' },
  },
  {
    num: '06',
    icon: Code,
    title: 'Custom Websites & Next.js',
    para1:
      'Custom websites allow greater technical control but also require SEO considerations during development.',
    para2:
      'We can work with custom and Next.js websites on rendering, metadata, canonical URLs, structured data, XML sitemaps, redirects, URL architecture, indexation, JavaScript SEO, and other technical requirements.',
    telemetry: { speed: 'React/SSR', tag: 'App Router', score: '100%' },
  },
]

export default function Platforms() {
  return (
    <section className="relative isolate bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white border-b border-white/[0.08]">
      <div className="mx-auto max-w-7xl">
        {/* Section Intro: Pure Unobstructed H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Technical SEO for Different Platforms
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Technical SEO requirements vary by CMS, framework, hosting environment, and development architecture. We adapt implementation to the platform rather than applying one technical checklist everywhere.
          </p>
        </div>

        {/* 6 Platforms Grid (Modality B Nuxt Module Cards with Telemetry Footers) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {platforms.map((p) => {
            const Icon = p.icon
            return (
              <div
                key={p.num}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-[border-color,background-color] duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      PLATFORM_0{p.num}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {p.title}
                  </h3>

                  <div className="mt-3 space-y-3 text-sm text-zinc-400 font-normal leading-relaxed">
                    <p>{p.para1}</p>
                    {p.para2 && (
                      <p className="border-l-2 border-white/[0.1] pl-3 text-zinc-300">
                        {p.para2}
                      </p>
                    )}
                  </div>
                </div>

                {/* Modality B Nuxt Module Telemetry Footer */}
                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1" title="Engine">
                      <Download className="h-3.5 w-3.5 text-zinc-400" />
                      <span>{p.telemetry.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1" title="Domain">
                      <Star className="h-3.5 w-3.5 text-zinc-400" />
                      <span>{p.telemetry.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1" title="Support SLA">
                      <Activity className="h-3.5 w-3.5 text-purple-600" />
                      <span>{p.telemetry.score}</span>
                    </span>
                  </div>

                  <span
                    className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors"
                    aria-hidden="true"
                  >
                    &gt;_
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
