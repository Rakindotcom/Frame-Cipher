'use client'

import React from 'react'
import Link from 'next/link'
import {
  ChevronRight,
  ShieldCheck,
  Lock,
  Database,
  Search,
  Sliders,
  Layers,
  Users,
  Wrench,
  Activity,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import { Ambient3DCanvas } from '../../../ui/ambient-3d-canvas'

const whyChoosePillars = [
  {
    icon: Lock,
    title: 'Security Stays Current',
    description: 'Regular updates and security checks help reduce exposure to known vulnerabilities and compatibility problems.',
  },
  {
    icon: Database,
    title: 'Backups Stay Recoverable',
    description: 'Backups are more useful when they are stored separately and periodically tested for restoration.',
  },
  {
    icon: Search,
    title: 'Problems Are Caught Earlier',
    description: 'Uptime, performance, forms, integrations, and other important website functions can be monitored before customers report an issue.',
  },
  {
    icon: Sliders,
    title: 'Routine Changes Stay Simple',
    description: 'Small content changes, product updates, image replacements, and minor fixes should not always require a new development project.',
  },
  {
    icon: Layers,
    title: 'Maintenance Matches the Website',
    description: 'A WordPress blog, WooCommerce store, Shopify site, and custom Next.js application have different technical needs. Your maintenance plan should reflect those differences.',
  },
  {
    icon: ShieldCheck,
    title: 'Disaster Recovery Is Planned',
    description: 'A clear recovery protocol ensures rapid restoration with minimal downtime if an unexpected outage, server crash, or breach occurs.',
  },
]

export default function Hero() {
  return (
    <div className="relative isolate bg-[#09090B] text-white">
      {/* 1. TOP HEADER & BREADCRUMBS CLEARANCE */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] pt-28 pb-16 px-4 sm:px-6 md:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Breadcrumb Navigation Header Row */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
            <nav aria-label="Breadcrumb navigation" className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[1.1px] text-zinc-400 overflow-x-auto whitespace-nowrap scrollbar-none py-1">
              <Link href="/" className="shrink-0 hover:text-white transition-colors duration-200">
                Home
              </Link>
              <ChevronRight className="h-3 w-3 text-zinc-600 shrink-0" aria-hidden="true" />
              <Link href="/services" className="shrink-0 hover:text-white transition-colors duration-200">
                Services
              </Link>
              <ChevronRight className="h-3 w-3 text-zinc-600 shrink-0" aria-hidden="true" />
              <Link href="/services/website-design-development" className="shrink-0 hover:text-white transition-colors duration-200">
                Website Design &amp; Development
              </Link>
              <ChevronRight className="h-3 w-3 text-zinc-600 shrink-0" aria-hidden="true" />
              <span className="text-purple-400 shrink-0">Website Maintenance</span>
            </nav>
          </div>

          {/* Master 12-Column Hero Grid */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column (6-col) */}
            <div className="space-y-6 lg:col-span-6 xl:col-span-6">
              {/* H1 Heading */}
              <h1 className="font-heading text-4xl sm:text-6xl lg:text-6xl xl:text-7xl font-medium leading-[0.94] tracking-tight text-white break-normal hyphens-none">
                Website Maintenance{' '}
                <span className="block text-purple-600">Service in Bangladesh.</span>
              </h1>

              {/* Description */}
              <p className="max-w-2xl text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
                We keep your website running smoothly with security updates, backups, monitoring, performance checks, bug fixes, and ongoing technical support. From WordPress and Shopify to custom Next.js websites, we provide reliable maintenance for businesses in Bangladesh and worldwide.
              </p>

              {/* Button Pair */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <PosterButton href="/contact" variant="primary">
                  Get Free Consultation
                </PosterButton>
                <PosterButton href="#pricing" variant="outline">
                  Request a Health Assessment
                </PosterButton>
              </div>
            </div>

            {/* Right Column (6-col) - Interactive 3D Canvas */}
            <div className="relative flex justify-center lg:col-span-6 xl:col-span-6 w-full">
              <div className="relative w-full max-w-[540px]">
                <Ambient3DCanvas
                  mode="orbital"
                  className="w-full aspect-square max-h-[500px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STRATEGIC ASSESSMENT: WHY CHOOSE WEBSITE MAINTENANCE? */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Left-Aligned Header Block */}
          <div className="mb-14 max-w-3xl space-y-4">
            <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
              Strategic Protection
            </span>

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
              Why Choose Website Maintenance?
            </h2>

            <div className="space-y-3 text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              <p>
                A website is not finished when it goes live. It continues to depend on software updates, security patches, backups, integrations, content changes, and ongoing monitoring.
              </p>
              <p>
                Without regular maintenance, small problems can become larger ones. An outdated plugin can create compatibility issues. A failed integration can stop leads or orders. An untested backup may not help when recovery is actually needed.
              </p>
              <p className="font-medium text-white">
                Professional website maintenance keeps those risks visible and manageable. The right maintenance plan should protect the website, monitor its health, handle routine changes, and provide a clear response when something goes wrong.
              </p>
            </div>

            {/* Monospace Scope Bar */}
            <div className="pt-4 flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm font-mono tracking-wider text-zinc-400 border-y border-white/[0.08] py-3">
              <span className="text-white">Updates &amp; Security</span>
              <span className="text-zinc-600" aria-hidden="true">&rarr;</span>
              <span className="text-white">Backups &amp; Monitoring</span>
              <span className="text-zinc-600" aria-hidden="true">&rarr;</span>
              <span className="text-white">Bug Fixes &amp; Changes</span>
              <span className="text-zinc-600" aria-hidden="true">&rarr;</span>
              <span className="text-purple-600 font-semibold">Incident Response</span>
            </div>
          </div>

          {/* 3 Strategic Approach Cards - Modality B */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
              <div>
                <div className="flex items-center justify-between">
                  <Users className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
                </div>
                <h3 className="mt-6 font-heading text-lg font-medium text-white">
                  Who We Maintain For
                </h3>
                <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                  Businesses running WordPress, WooCommerce, Shopify, Wix, Webflow, Magento, or custom Next.js websites in any market.
                </p>
              </div>
            </div>
            <div className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
              <div>
                <div className="flex items-center justify-between">
                  <Wrench className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
                </div>
                <h3 className="mt-6 font-heading text-lg font-medium text-white">
                  What We Cover
                </h3>
                <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                  Security updates, tested backups, uptime monitoring, performance checks, bug fixes, integrations, and routine content changes.
                </p>
              </div>
            </div>
            <div className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
              <div>
                <div className="flex items-center justify-between">
                  <Activity className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">03</span>
                </div>
                <h3 className="mt-6 font-heading text-lg font-medium text-white">
                  How We Work
                </h3>
                <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                  A plan matched to your stack&mdash;staging-tested patching, visible technical work, and a clear response when something goes wrong.
                </p>
              </div>
            </div>
          </div>

          {/* Assessment Callout Card - Modality B */}
          <div className="relative mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] md:flex-row md:items-center before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
            <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300 max-w-2xl">
              Not sure what your website actually needs to stay healthy? We&apos;ll audit it and tell you honestly what matters most.
            </p>
            <PosterButton href="/contact" variant="outline" className="shrink-0">
              Request a Health Assessment
            </PosterButton>
          </div>

          {/* 6 Pillars Grid - Modality B Cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoosePillars.map((pillar, idx) => {
              const Icon = pillar.icon
              return (
                <div
                  key={idx}
                  className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                      <span className="font-mono text-xs tabular-nums text-zinc-500">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-xs sm:text-sm font-normal leading-relaxed text-zinc-300">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
