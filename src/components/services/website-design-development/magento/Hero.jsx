'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight, Users, Layers, Workflow } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import { Ambient3DCanvas } from '../../../ui/ambient-3d-canvas'
import { CodeTypingBg, CODE_TOKENS as T } from '../../../ui/code-typing-bg'

// Ambient typing snippet shows Magento layout XML engineering.
const MAGENTO_LINES = [
  [
    ['<referenceContainer ', T.kw],
    ['name', T.fn],
    ['=', T.punct],
    [`"content"`, T.str],
    ['>', T.kw],
  ],
  [
    ['  <block ', T.kw],
    ['name', T.fn],
    ['=', T.punct],
    [`"category.products"`, T.str],
  ],
  [
    ['         template', T.fn],
    ['=', T.punct],
    [`"Magento_Catalog::list.phtml"`, T.str],
    ['/>', T.kw],
  ],
  [['</referenceContainer>', T.kw]],
  [],
  [
    ['<type ', T.kw],
    ['name', T.fn],
    ['=', T.punct],
    [`"Magento\\Framework\\App"`, T.str],
    ['>', T.kw],
  ],
  [
    ['  <plugin ', T.kw],
    ['name', T.fn],
    ['=', T.punct],
    [`"fcRouteWarming"`, T.str],
    ['/>', T.kw],
  ],
  [['</type>', T.kw]],
  [],
  [['// multi-store, B2B pricing - layout XML driven', T.comment]],
]

export default function Hero() {
  return (
    <div className="relative isolate bg-[#09090B] text-white">
      {/* Background Ambient Glow & Blueprint Grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-purple-600/[0.08] blur-[140px]" />
        <div className="fc-grid-pattern absolute inset-0 opacity-15" />

        {/* Ambient Magento Layout Terminal */}
        <div className="hidden lg:block absolute -right-20 top-28 h-[400px] w-[420px] opacity-40 pointer-events-none select-none [mask-image:radial-gradient(ellipse_70%_65%_at_50%_50%,#000_30%,transparent_100%)]">
          <CodeTypingBg lines={MAGENTO_LINES} />
        </div>
      </div>

      {/* Top Header & Breadcrumbs Clearance */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] pt-28 pb-16 px-4 sm:px-6 md:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Editorial Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none py-1 font-mono text-[11px] sm:text-xs text-zinc-400"
          >
            <Link href="/" className="shrink-0 hover:text-white transition-colors duration-200">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-zinc-600 shrink-0" aria-hidden="true" />
            <Link href="/services" className="shrink-0 hover:text-white transition-colors duration-200">
              Services
            </Link>
            <ChevronRight className="h-3 w-3 text-zinc-600 shrink-0" aria-hidden="true" />
            <Link href="/services/website-design-development" className="shrink-0 hover:text-white transition-colors duration-200">
              <span className="sm:hidden">Web Design &amp; Dev</span>
              <span className="hidden sm:inline">Website Design &amp; Development</span>
            </Link>
            <ChevronRight className="h-3 w-3 text-zinc-600 shrink-0" aria-hidden="true" />
            <span className="shrink-0 text-purple-400">Magento</span>
          </nav>

          {/* Master Display Headline & 3D Interactive Architecture Matrix */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Two-Color H1 Display, strictly no italics */}
            <div className="lg:col-span-6 xl:col-span-6 space-y-6">
              <h1 className="font-heading text-4xl sm:text-6xl lg:text-6xl xl:text-7xl font-medium leading-[0.94] tracking-tight text-white break-normal hyphens-none">
                <span className="block text-white">Best Magento Development</span>
                <span className="block text-purple-600">Service in Bangladesh.</span>
              </h1>

              <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300 max-w-3xl">
                Frame Cipher builds Magento stores for merchants with large product catalogs, complex inventory, or B2B pricing needs that outgrow simpler ecommerce platforms. Whether you&apos;re scaling a store in Dhaka or managing multi-region operations across the US, UK, Australia, Canada, or UAE, our Magento development services deliver a platform built to handle real ecommerce complexity, not just a bigger product list.
              </p>

              {/* Symmetrical 52px Button Pair */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
                <PosterButton href="/contact">
                  Start Your Magento Project
                </PosterButton>
                <PosterButton href="#pricing" variant="outline">
                  View Pricing &amp; Plans
                </PosterButton>
              </div>

              {/* Technical Trust Meta Indicators */}
              <div className="pt-2 flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-500">
                <span className="h-1 w-1 rounded-full bg-purple-600" />
                <span>Magento 2 &amp; Adobe Commerce</span>
                <span className="text-zinc-700">|</span>
                <span>Hyvä Theme Architecture</span>
                <span className="text-zinc-700">|</span>
                <span>100K+ SKU Scaling</span>
              </div>
            </div>

            {/* Right Column: 3D Ambient Visual */}
            <div className="flex justify-center lg:col-span-6 xl:col-span-6 w-full mt-8 lg:mt-0">
              <div className="w-full max-w-full sm:max-w-[540px]">
                <Ambient3DCanvas mode="enterprise-mesh" className="w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why We're the Right Magento Development Team */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Section Heading: Solid White H2 */}
          <div className="max-w-3xl space-y-4 mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
              Why We&apos;re the Right Magento Development Team.
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              <p>
                Magento is not simply a platform for adding more products. It becomes valuable when ecommerce operations require more complex catalog structures, B2B pricing, multiple storefronts, custom workflows, or deep system integrations.
              </p>
              <p>
                Frame Cipher approaches Magento development from both the business and technical side. We first understand your products, customers, pricing model, fulfillment process, integrations, and growth plans before deciding how the store should be built.
              </p>
              <p>
                We also take a platform-neutral approach. When Magento is the right fit, we build around its strengths. When Shopify, WooCommerce, or another platform makes more practical sense, we explain that before development begins.
              </p>
            </div>
          </div>

          {/* Strategic Scope Sequence */}
          <div className="mb-12 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-white/[0.08] py-5 font-mono text-xs uppercase tracking-wider text-zinc-200">
            <span>Complex Ecommerce Architecture</span>
            <span className="text-purple-600 font-semibold" aria-hidden="true">&bull;</span>
            <span>B2B &amp; Multi-Store Ready</span>
            <span className="text-purple-600 font-semibold" aria-hidden="true">&bull;</span>
            <span className="text-white font-semibold">Platform-Neutral Recommendations</span>
          </div>

          {/* 3-Column Continuum Band - Modality B Cards */}
          <div className="grid gap-6 sm:grid-cols-3 mb-12">
            <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="flex items-center justify-between">
                <Users className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
              </div>
              <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">Who We Build For</h3>
              <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                Merchants with large catalogs, complex inventory, B2B pricing, or multi-region needs that outgrow simpler ecommerce platforms.
              </p>
            </div>
            <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="flex items-center justify-between">
                <Layers className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
              </div>
              <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">What We Build</h3>
              <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                Enterprise storefronts, B2B company accounts, ERP &amp; PIM integrations, and multi-store operations built on Adobe Commerce.
              </p>
            </div>
            <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="flex items-center justify-between">
                <Workflow className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">03</span>
              </div>
              <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">How We Deliver</h3>
              <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                We first understand products, customers, pricing, fulfillment, and integrations&mdash;then build a store that handles real ecommerce complexity.
              </p>
            </div>
          </div>

          {/* Honest Assessment Banner */}
          <div className="flex flex-col items-start sm:items-center justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 sm:flex-row transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300 max-w-xl">
              Not sure whether Magento or a different platform fits your store? We&apos;ll tell you honestly which one makes sense.
            </p>
            <PosterButton href="/contact" variant="outline" className="shrink-0">
              Get an Honest Assessment
            </PosterButton>
          </div>
        </div>
      </section>
    </div>
  )
}
