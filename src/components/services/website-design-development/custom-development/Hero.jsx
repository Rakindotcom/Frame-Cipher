'use client'

import React from 'react'
import Link from 'next/link'
import { Check, ChevronRight, Users, Layers, Workflow } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import { Ambient3DCanvas } from '../../../ui/ambient-3d-canvas'

const customFitReasons = [
  'Unique business workflows',
  'Custom data structures',
  'Advanced integrations',
  'Authentication and user roles',
  'Customer dashboards or portals',
  'SaaS functionality',
  'Headless ecommerce',
  'Application-specific performance requirements',
  'Custom APIs and backend logic',
  'A product that will continue evolving over time',
]

export default function Hero() {
  return (
    <div className="relative isolate bg-[#09090B] text-white">
      {/* Top Header & Breadcrumbs Clearance */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] pt-28 pb-16 px-4 sm:px-6 md:px-8">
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
            <span className="shrink-0 text-purple-400">Custom &amp; Next.js</span>
          </nav>

          {/* Master 12-Column Grid */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column (6-col) */}
            <div className="space-y-6 lg:col-span-6 xl:col-span-6">
              {/* H1 Heading: Two-color display, strictly NO italics */}
              <h1 className="font-heading text-4xl sm:text-6xl lg:text-6xl xl:text-7xl font-medium leading-[0.94] tracking-tight text-white break-normal hyphens-none">
                Best Custom / Next.js Development{' '}
                <span className="text-purple-600">Service in Bangladesh.</span>
              </h1>

              {/* Description */}
              <p className="max-w-2xl text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
                Framecipher builds custom websites and web applications on Next.js/React.js for businesses with performance, integration, or scalability needs that pre-built platforms genuinely can&apos;t accommodate. Whether you&apos;re a growing company in Dhaka or a scaling business across the US, UK, Australia, Canada, or UAE, our custom development services deliver a platform built specifically around what your product actually needs, not what a template allows.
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
              <div className="relative w-full max-w-[500px]">
                <Ambient3DCanvas
                  mode="constellation"
                  className="w-full aspect-square max-h-[500px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STRATEGIC VALUE BANNER / WHY CHOOSE CUSTOM DEVELOPMENT */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-16 sm:px-6 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 lg:items-start">
            {/* Left 7 Columns */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
                Why Choose Custom / Next.js Development?
              </h2>

              {/* Strategic Architecture Progression Strip */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-white/[0.08] py-4 font-mono text-xs uppercase tracking-wider text-zinc-200">
                <span>Unique Requirements</span>
                <span className="text-purple-600 font-semibold" aria-hidden="true">&rarr;</span>
                <span>Full-Stack Architecture</span>
                <span className="text-purple-600 font-semibold" aria-hidden="true">&rarr;</span>
                <span>Integrations &amp; Data</span>
                <span className="text-purple-600 font-semibold" aria-hidden="true">&rarr;</span>
                <span>Scalable Product</span>
              </div>

              {/* 3-Row Delivery Continuum - Modality B Cards */}
              <div className="space-y-4 pt-2">
                <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
                  <div className="flex items-center justify-between">
                    <Users className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    Who We Build For
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    Growing companies and products with performance, integration, or scalability needs that pre-built platforms genuinely can&apos;t accommodate.
                  </p>
                </div>
                <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
                  <div className="flex items-center justify-between">
                    <Layers className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    What We Build
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    Custom websites, web applications, SaaS products, headless ecommerce, dashboards, and portals on Next.js/React with full source ownership.
                  </p>
                </div>
                <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
                  <div className="flex items-center justify-between">
                    <Workflow className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">03</span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    How We Deliver
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    Every project starts with a platform-fit assessment, then frontend, backend, data, and performance are built around what your product needs.
                  </p>
                </div>
              </div>

              {/* Honest Assessment Banner */}
              <div className="relative overflow-hidden flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:flex-row sm:items-center sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
                <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300 max-w-xl">
                  Not sure whether you need custom development or a pre-built platform? We&apos;ll tell you honestly which one makes sense.
                </p>
                <PosterButton href="/contact" variant="outline" className="shrink-0">
                  Get an Honest Assessment
                </PosterButton>
              </div>
            </div>

            {/* Right 5 Columns: Reasons Checklist Card */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-purple-600">
                  Strategic Assessment
                </span>
                <h3 className="mt-2 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                  Custom development can make sense when you need:
                </h3>
                <ul className="mt-6 space-y-3.5">
                  {customFitReasons.map((reason, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                      <span className="text-xs sm:text-sm text-zinc-200 font-normal leading-relaxed">{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
