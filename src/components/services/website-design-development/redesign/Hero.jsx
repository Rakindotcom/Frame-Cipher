'use client'

import React from 'react'
import Link from 'next/link'
import { Check, ChevronRight, ShieldCheck, Users, Layers, Workflow } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import { Ambient3DCanvas } from '../../../ui/ambient-3d-canvas'
import { BlueprintBg } from '../../../ui/blueprint-bg'

const readinessFactors = [
  'The design feels outdated and no longer represents your brand or market position.',
  'Mobile visitors struggle with navigation, layouts, forms, or important actions.',
  'Pages load slowly, especially on mobile devices or content-heavy sections.',
  'Visitors don\'t know what to do next, even when your website receives traffic.',
  'Important pages no longer perform as well as they once did in search.',
  'Your content structure has become difficult to navigate as the website has grown.',
  'Your CMS or platform limits what you need to build, manage, or integrate.',
  'Your website has accumulated technical problems from years of updates, plugins, themes, or custom code.',
  'Your business has changed, but the website still reflects an older offer, audience, or positioning.',
  'Analytics show friction in important user journeys, forms, product pages, or checkout flows.',
]

const keepingAssets = [
  {
    title: 'SEO Equity',
    description: 'We identify pages that already receive organic traffic, rank for valuable searches, or attract backlinks so they can be protected during the redesign.',
  },
  {
    title: 'Existing URLs',
    description: 'We review which URLs should remain unchanged and which genuinely need to be replaced, consolidated, or redirected.',
  },
  {
    title: 'Valuable Content',
    description: 'Not every old page is outdated just because the design is outdated. We identify content that still supports rankings, conversions, customer journeys, or topical authority.',
  },
  {
    title: 'Analytics & Conversion Data',
    description: 'Existing analytics can reveal which pages, forms, products, and user journeys are already contributing to leads, sales, or engagement.',
  },
  {
    title: 'Information Architecture',
    description: 'We review the current navigation, categories, page hierarchy, and relationships between important pages before deciding what needs to change.',
  },
  {
    title: 'Existing Integrations',
    description: 'CRM systems, analytics platforms, payment gateways, booking tools, marketing systems, forms, APIs, and other integrations may need to remain functional after the redesign.',
  },
]

export default function Hero() {
  return (
    <div className="relative isolate bg-[#09090B] text-white">
      {/* 1. TOP HEADER & BREADCRUMBS CLEARANCE */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] pt-28 pb-16 px-4 sm:px-6 md:px-8">
        {/* Ambient Morph Canvas in Background */}
        <div className="hidden lg:block absolute right-6 top-1/2 -translate-y-1/2 h-[420px] w-[460px] opacity-25 pointer-events-none select-none [mask-image:radial-gradient(ellipse_70%_65%_at_50%_50%,#000_40%,transparent_100%)]">
          <BlueprintBg mode="morph" className="h-full w-full" />
        </div>

        <div className="mx-auto max-w-7xl">
          {/* Breadcrumb Navigation Header Row */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
            <nav aria-label="Breadcrumb navigation" className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[1.1px] text-zinc-400 overflow-x-auto whitespace-nowrap scrollbar-none py-1">
              <Link href="/" className="shrink-0 hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3 w-3 text-zinc-600 shrink-0" />
              <Link href="/services" className="shrink-0 hover:text-white transition-colors">
                Services
              </Link>
              <ChevronRight className="h-3 w-3 text-zinc-600 shrink-0" />
              <Link href="/services/website-design-development" className="shrink-0 hover:text-white transition-colors">
                Website Design &amp; Development
              </Link>
              <ChevronRight className="h-3 w-3 text-zinc-600 shrink-0" />
              <span className="text-purple-400 shrink-0">Website Redesign</span>
            </nav>

            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-emerald-400 bg-[#121214] border border-emerald-500/20 rounded-full px-3.5 py-1">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>SEO Preservation &middot; Dhaka &amp; Global</span>
            </div>
          </div>

          {/* Master 12-Column Hero Grid */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column (7-col) */}
            <div className="space-y-6 lg:col-span-6 xl:col-span-6">
              {/* Eyebrow & Meta */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#121214] px-3.5 py-1 text-xs text-zinc-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-purple-600" />
                  <span className="font-mono text-[11px] uppercase tracking-[1.1px] text-purple-400">
                    [ 11 / WEBSITE REDESIGN ]
                  </span>
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Modern UX &amp; Speed / Zero SEO Loss
                </span>
              </div>

              {/* H1 Heading: Two-color display, strictly NO italics */}
              <h1 className="font-heading text-4xl sm:text-6xl lg:text-6xl xl:text-7xl font-medium leading-[0.94] tracking-tight text-white break-normal hyphens-none">
                Best Website Redesign{' '}
                <span className="text-zinc-500">Service in Bangladesh.</span>
              </h1>

              {/* Description */}
              <p className="max-w-2xl text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
                Framecipher redesigns websites for businesses, ecommerce stores, blogs, portfolios, and any other kind of site that&apos;s outdated, slow, or no longer performing, without losing the SEO rankings, content, or traffic already built up. Whether you&apos;re redesigning a business site, an online store, a content platform, or something else entirely in Dhaka or across the US, UK, Australia, Canada, or UAE, our redesign services fix what&apos;s actually broken instead of just applying a new coat of paint.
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

            {/* Right Column (5-col) - Interactive 3D Canvas */}
            <div className="relative flex justify-center lg:col-span-6 xl:col-span-6 w-full">
              <div className="relative w-full max-w-[540px]">
                <Ambient3DCanvas
                  mode="refraction-scan"
                  className="w-full aspect-square max-h-[500px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STRATEGIC ASSESSMENT: DOES YOUR WEBSITE ACTUALLY NEED A REDESIGN? */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Left-Aligned Header Block: Solid White H2 */}
          <div className="mb-14 max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
              Does Your Website Actually Need a Redesign?
            </h2>

            {/* 4-Step Process Pipeline */}
            <div className="pt-2 flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm font-mono uppercase tracking-wider text-white">
              <span className="rounded-full border border-white/[0.08] bg-[#18181B] px-4 py-2 text-zinc-200">Website Audit</span>
              <span className="text-purple-400 font-bold">&rarr;</span>
              <span className="rounded-full border border-white/[0.08] bg-[#18181B] px-4 py-2 text-zinc-200">SEO Equity Check</span>
              <span className="text-purple-400 font-bold">&rarr;</span>
              <span className="rounded-full border border-white/[0.08] bg-[#18181B] px-4 py-2 text-zinc-200">Performance Baseline</span>
              <span className="text-purple-400 font-bold">&rarr;</span>
              <span className="rounded-full border border-purple-500/40 bg-purple-950/20 px-3.5 py-2 text-purple-400">Focused Rebuild</span>
            </div>
          </div>

          {/* 3 Strategic Approach Cards: Modality B */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Users className="h-7 w-7 text-purple-600" strokeWidth={1.75} />
                  <span className="font-mono text-xs text-zinc-600 tabular-nums">01</span>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-purple-400">
                  Who We Redesign For
                </span>
                <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                  Businesses, ecommerce stores, blogs, portfolios, and content platforms whose site is outdated, slow, or no longer performing.
                </p>
              </div>
            </div>
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Layers className="h-7 w-7 text-purple-600" strokeWidth={1.75} />
                  <span className="font-mono text-xs text-zinc-600 tabular-nums">02</span>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-purple-400">
                  What We Fix
                </span>
                <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                  Structure, performance, UX, platform issues, and conversion paths&mdash;not just a new coat of paint on an old design.
                </p>
              </div>
            </div>
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Workflow className="h-7 w-7 text-purple-600" strokeWidth={1.75} />
                  <span className="font-mono text-xs text-zinc-600 tabular-nums">03</span>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-purple-400">
                  How We Protect You
                </span>
                <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                  We diagnose before rebuilding, preserve SEO equity, map 301 redirects, and launch with zero-downtime cutover.
                </p>
              </div>
            </div>
          </div>

          {/* Honest Assessment Callout */}
          <div className="relative overflow-hidden mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:flex-row md:items-center before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300 max-w-2xl">
              Not sure whether your website needs a redesign or just an update? We audit it and tell you honestly what fits.
            </p>
            <PosterButton href="/contact" variant="outline" className="shrink-0">
              Get an Honest Assessment
            </PosterButton>
          </div>

          {/* Readiness Checklist */}
          <div className="relative overflow-hidden mt-12 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-10 before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <h3 className="font-heading text-xl sm:text-2xl font-medium text-white mb-6">
              Your Website May Be Ready for a Redesign If:
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {readinessFactors.map((factor, idx) => (
                <div key={idx} className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#18181B] p-4">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span className="text-sm font-normal text-zinc-300 leading-snug">
                    {factor}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Not Every Website Needs a Full Rebuild */}
          <div className="relative overflow-hidden mt-8 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-10 before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <h3 className="mt-3 font-heading text-xl sm:text-2xl font-medium text-white">
              Not Every Website Needs a Full Rebuild
            </h3>
            <div className="mt-4 space-y-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300 max-w-4xl">
              <p>
                If your existing platform and structure are sound, a focused visual or UX refresh may solve the problem.
              </p>
              <p>
                If the underlying platform, codebase, architecture, or content structure is causing the problem, a deeper rebuild or migration may be the better option.
              </p>
              <p className="font-medium text-white">
                We determine that from the audit instead of assuming every client needs the largest possible redesign.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ASSET AUDIT: WHAT IS WORTH KEEPING BEFORE WE REDESIGN? */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Left-Aligned Header Block: Solid White H2 */}
          <div className="mb-14 max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
              What Is Worth Keeping Before We Redesign?
            </h2>

            <div className="space-y-3 text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              <p>
                A redesign should not mean throwing away everything your current website has built over the years.
              </p>
              <p>
                Before changing the structure, we identify the pages, content, URLs, rankings, backlinks, conversions, and integrations that already have value. The goal is to improve the website without unnecessarily destroying assets that are already working.
              </p>
            </div>
          </div>

          {/* 6 Keeping Asset Cards: Modality B */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {keepingAssets.map((asset, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 transition-colors duration-200 hover:border-white/[0.14] before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-purple-400 tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {asset.title}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm font-normal leading-relaxed text-zinc-400">
                    {asset.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Keep What Works Callout */}
          <div className="relative overflow-hidden mt-8 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <h3 className="font-heading text-lg sm:text-xl font-medium text-white">
              Keep What Works. Fix What Doesn&apos;t.
            </h3>
            <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-400">
              A redesign should improve the existing website, not automatically replace everything. We use the current website as evidence, identify what should stay, and focus the redesign effort where it can create meaningful improvement.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
