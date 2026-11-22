'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight, Users, Layers, Workflow } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import { Ambient3DCanvas } from '../../../ui/ambient-3d-canvas'
import { CodeTypingBg, CODE_TOKENS as T } from '../../../ui/code-typing-bg'

// Ambient typing snippet shows Webflow's clean emitted CSS system.
const WEBFLOW_LINES = [
  [
    ['.hero-section', T.fn],
    [' {', T.punct],
  ],
  [
    ['  display', T.fn],
    [': ', T.punct],
    ['grid', T.kw],
    [';', T.punct],
  ],
  [
    ['  grid-template-columns', T.fn],
    [': ', T.punct],
    ['1fr 1fr', T.num],
    [';', T.punct],
  ],
  [
    ['  gap', T.fn],
    [': ', T.punct],
    ['var(--spacing-lg)', T.str],
    [';', T.punct],
  ],
  [['}', T.punct]],
  [],
  [
    ['.fc-cms-card', T.id],
    [':hover', T.fn],
    [' {', T.punct],
  ],
  [
    ['  transform', T.fn],
    [': ', T.punct],
    ['translateY(-4px)', T.str],
    [';', T.punct],
  ],
  [['}', T.punct]],
  [],
  [
    ['@media', T.kw],
    [' (max-width: 47.9em) {', T.punct],
  ],
  [['  .hero-section { columns: 1fr; }', T.id]],
  [['}', T.punct]],
  [],
  [['// clean class system - dev-ready handoff', T.comment]],
]

export default function Hero() {
  return (
    <div className="relative isolate bg-[#09090B] text-white">
      {/* Background Ambient Glow & Blueprint Grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-purple-600/[0.08] blur-[140px]" />
        <div className="fc-grid-pattern absolute inset-0 opacity-15" />

        {/* Ambient Webflow CSS Terminal */}
        <div className="hidden lg:block absolute -right-20 top-28 h-[400px] w-[420px] opacity-40 pointer-events-none select-none [mask-image:radial-gradient(ellipse_70%_65%_at_50%_50%,#000_30%,transparent_100%)]">
          <CodeTypingBg lines={WEBFLOW_LINES} />
        </div>
      </div>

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
            <span className="shrink-0 text-purple-400">Webflow</span>
          </nav>

          {/* Master Display Headline & 3D Interactive Architecture Matrix */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Two-Color H1 Display, strictly no italics */}
            <div className="lg:col-span-6 xl:col-span-6 space-y-6">
              <h1 className="font-heading text-4xl sm:text-6xl lg:text-6xl xl:text-7xl font-medium leading-[0.94] tracking-tight text-white break-normal hyphens-none">
                Best Webflow Development Service in{' '}
                <span className="text-purple-600">Bangladesh.</span>
              </h1>

              <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300 max-w-3xl">
                Frame Cipher builds Webflow websites for design-forward brands, agencies, and marketing teams who want more creative control than a template platform allows, without the overhead of a fully custom framework. Whether you&apos;re launching in Dhaka or building a brand presence across the US, UK, Australia, Canada, or UAE, our Webflow development services deliver a site that looks exactly as designed and stays manageable after launch.
              </p>

              {/* Symmetrical 52px Button Pair */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
                <PosterButton href="/contact">
                  Start Your Webflow Project
                </PosterButton>
                <PosterButton href="#pricing" variant="outline">
                  View Pricing &amp; Plans
                </PosterButton>
              </div>

              {/* Technical Trust Meta Indicators */}
              <div className="pt-2 flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-400">
                <span className="h-1 w-1 rounded-full bg-purple-600" aria-hidden="true" />
                <span>Client-First Class Naming</span>
                <span className="text-zinc-700" aria-hidden="true">|</span>
                <span>Fastly Global Edge Hosting</span>
                <span className="text-zinc-700" aria-hidden="true">|</span>
                <span>Zero Plugin Dependency</span>
              </div>
            </div>

            {/* Right Column: 3D Ambient Visual */}
            <div className="flex justify-center lg:col-span-6 xl:col-span-6 w-full mt-8 lg:mt-0">
              <div className="w-full max-w-full sm:max-w-[540px]">
                <Ambient3DCanvas mode="bezier-wave" className="w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why We're the Right Webflow Development Team */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Section Heading: Solid White H2 */}
          <div className="max-w-3xl space-y-4 mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
              Why We&apos;re the Right Webflow Development Team.
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              <p>
                Webflow gives businesses strong visual control without requiring a traditional self-managed hosting stack, but a successful Webflow project depends on how the site is structured behind the design.
              </p>
              <p>
                Frame Cipher approaches Webflow development from both the design and technical side. We plan your CMS, components, responsive behavior, integrations, SEO structure, and publishing workflow before building the final pages.
              </p>
              <p>
                The goal is not simply to create a visually impressive website. It is to create a Webflow site that looks right, performs well, and remains manageable as your content grows.
              </p>
              <p>
                We also take a platform-neutral approach. Webflow is a strong fit for many design-led marketing websites, but when a project requires a different technical architecture, ecommerce platform, or backend system, we explain that before development begins.
              </p>
            </div>
          </div>

          {/* Strategic Scope Sequence */}
          <div className="mb-12 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-white/[0.08] py-5 font-mono text-xs uppercase tracking-wider text-zinc-200">
            <span>Design-Forward Builds</span>
            <span className="text-purple-600 font-semibold" aria-hidden="true">&bull;</span>
            <span>Structured CMS</span>
            <span className="text-purple-600 font-semibold" aria-hidden="true">&bull;</span>
            <span>Clean Development</span>
            <span className="text-purple-600 font-semibold" aria-hidden="true">&bull;</span>
            <span>Marketing-Team Friendly</span>
          </div>

          {/* 3-Column Continuum Band - Modality B Cards */}
          <div className="grid gap-6 sm:grid-cols-3 mb-12">
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div>
                <div className="flex items-center justify-between">
                  <Users className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
                </div>
                <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">Who We Build For</h3>
                <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                  Design-forward brands, agencies, and marketing teams that want creative control without the overhead of a fully custom framework.
                </p>
              </div>
            </div>
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div>
                <div className="flex items-center justify-between">
                  <Layers className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
                </div>
                <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">What We Build</h3>
                <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                  Marketing websites, dynamic CMS sites, portfolios, and content platforms structured around your design, SEO, and publishing needs.
                </p>
              </div>
            </div>
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div>
                <div className="flex items-center justify-between">
                  <Workflow className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">03</span>
                </div>
                <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">How We Deliver</h3>
                <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                  We plan CMS, components, responsive behavior, integrations, and publishing workflow before build, then launch a site your team can manage.
                </p>
              </div>
            </div>
          </div>

          {/* Honest Assessment Banner */}
          <div className="relative overflow-hidden flex flex-col items-start sm:items-center justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 sm:flex-row transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300 max-w-xl">
              Not sure whether Webflow or a different platform fits your project? We&apos;ll tell you honestly which one makes sense.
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
