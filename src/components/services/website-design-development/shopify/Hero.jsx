'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight, Users, Layers, Workflow } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import { Ambient3DCanvas } from '../../../ui/ambient-3d-canvas'
import { CodeTypingBg, CODE_TOKENS as T } from '../../../ui/code-typing-bg'

// Ambient typing snippet shows real Liquid storefront templating.
const SHOPIFY_LINES = [
  [
    ['{% for ', T.kw],
    ['product ', T.id],
    ['in ', T.kw],
    ['collection.products ', T.id],
    ['%}', T.kw],
  ],
  [
    ['  <article ', T.id],
    ['class', T.fn],
    ['=', T.punct],
    [`"fc-product-card"`, T.str],
    ['>', T.id],
  ],
  [
    ['    {{ ', T.id],
    ['product.title', T.fn],
    [' }} - {{ ', T.id],
    ['product.price | money', T.fn],
    [' }}', T.id],
  ],
  [
    ['  </article>', T.id],
  ],
  [['{% endfor %}', T.kw]],
  [],
  [
    [`{% render `, T.kw],
    [`'fc-upsell'`, T.str],
    [', cart: cart %}', T.id],
  ],
  [],
  [['// bKash & Nagad checkout integrated', T.comment]],
]

export default function Hero() {
  return (
    <div className="relative isolate bg-[#09090B] text-white">
      {/* Top Header & Breadcrumbs Clearance */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] pt-28 pb-16 px-4 sm:px-6 md:px-8">
        {/* Background Ambient Code Snippet */}
        <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 h-[480px] w-[500px] opacity-25 select-none [mask-image:radial-gradient(ellipse_70%_65%_at_65%_50%,#000_30%,transparent_100%)] hidden xl:block">
          <CodeTypingBg lines={SHOPIFY_LINES} />
        </div>

        <div className="mx-auto max-w-7xl">
          {/* Breadcrumb Navigation */}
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
            <span className="shrink-0 text-purple-400">Shopify Development</span>
          </nav>

          {/* Master 12-Column Grid */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column (6-col) */}
            <div className="space-y-6 lg:col-span-6 xl:col-span-6">
              {/* H1 Heading: Two-color display, strictly NO italics */}
              <h1 className="font-heading text-4xl sm:text-6xl lg:text-6xl xl:text-7xl font-medium leading-[0.94] tracking-tight text-white break-normal hyphens-none">
                Best Shopify Development{' '}
                <span className="text-purple-600">Service in Bangladesh.</span>
              </h1>

              {/* Description */}
              <p className="max-w-2xl text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
                Framecipher builds Shopify stores for merchants who want reliable uptime and simplified backend management without taking on full custom infrastructure. Whether you&apos;re launching a store in Dhaka or selling to customers across the US, UK, Australia, Canada, or UAE, our Shopify development services deliver a store built to convert visitors and stay easy for your team to run.
              </p>

              {/* Symmetrical 52px Button Pair */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <PosterButton href="/contact">
                  Get Free Consultation
                </PosterButton>
                <PosterButton href="#pricing" variant="outline">
                  View Pricing &amp; Plans
                </PosterButton>
              </div>
            </div>

            {/* Right Column (6-col) - Interactive 3D Canvas */}
            <div className="relative flex justify-center lg:col-span-6 xl:col-span-6 w-full">
              <div className="relative w-full max-w-[540px]">
                <Ambient3DCanvas
                  mode="speed-stream"
                  className="w-full aspect-square max-h-[500px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STRATEGIC VALUE BANNER / WHY WE'RE THE RIGHT TEAM */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-16 sm:px-6 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
              Why We&apos;re the Right Shopify Development Team.
            </h2>

            <div className="mt-6 space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              <p>
                Shopify removes much of the infrastructure burden from ecommerce, but the storefront built on top of it still determines how customers browse, trust, and buy.
              </p>
              <p>
                Framecipher focuses on building Shopify stores that are structured for real business use, not simply designed to look good in a portfolio.
              </p>
              <p>
                We plan your catalog, navigation, theme architecture, app stack, integrations, payment setup, and conversion flow before development begins.
              </p>
              <p>
                We also take a platform-neutral approach. Shopify can be a strong fit for businesses that want managed ecommerce infrastructure and easy store management. When WooCommerce, Magento, or another platform makes more practical sense, we explain that before development starts.
              </p>
            </div>
          </div>

          {/* Strategic Scope Sequence */}
          <div className="mt-10 mb-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-white/[0.08] py-5 font-mono text-xs uppercase tracking-wider text-zinc-200">
            <span>Managed Ecommerce Infrastructure</span>
            <span className="text-purple-600 font-semibold" aria-hidden="true">&bull;</span>
            <span>Custom Shopify Development</span>
            <span className="text-purple-600 font-semibold" aria-hidden="true">&bull;</span>
            <span>Disciplined App Architecture</span>
            <span className="text-purple-600 font-semibold" aria-hidden="true">&bull;</span>
            <span>Platform-Neutral Recommendations</span>
          </div>

          {/* 3-Column Continuum Band - Modality B Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div>
                <div className="flex items-center justify-between">
                  <Users className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
                </div>
                <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                  Who We Build For
                </h3>
                <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                  Merchants who want reliable uptime and simplified backend management without taking on full custom infrastructure.
                </p>
              </div>
            </div>
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div>
                <div className="flex items-center justify-between">
                  <Layers className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
                </div>
                <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                  What We Build
                </h3>
                <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                  Online Store 2.0 storefronts, app integrations, custom Shopify features, B2B, and global expansion through Shopify Markets.
                </p>
              </div>
            </div>
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div>
                <div className="flex items-center justify-between">
                  <Workflow className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">03</span>
                </div>
                <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                  How We Deliver
                </h3>
                <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                  We plan catalog, theme architecture, app stack, payments, and conversion flow before build, with a zero-bloat app policy.
                </p>
              </div>
            </div>
          </div>

          {/* Honest Assessment Banner */}
          <div className="mt-8 relative overflow-hidden flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:flex-row sm:items-center sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300 max-w-2xl">
              Not sure whether Shopify or a different platform fits your store? We&apos;ll tell you honestly which one makes sense.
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
