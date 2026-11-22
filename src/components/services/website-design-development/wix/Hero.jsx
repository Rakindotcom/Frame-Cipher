'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight, Users, Layers, Workflow } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import { Ambient3DCanvas } from '../../../ui/ambient-3d-canvas'
import { CodeTypingBg, CODE_TOKENS as T } from '../../../ui/code-typing-bg'

// Ambient typing snippet shows real Velo (Wix's JS runtime) code.
const WIX_LINES = [
  [
    ['$w', T.fn],
    ['.onReady', T.fn],
    ['(', T.punct],
    ['function ', T.kw],
    ['() {', T.punct],
  ],
  [
    ['  $w', T.fn],
    ['(', T.punct],
    [`'#ctaButton'`, T.str],
    [')', T.punct],
    ['.onClick', T.fn],
    ['(', T.punct],
    ['() => {', T.kw],
  ],
  [
    ['    wixLocation', T.id],
    ['.to', T.fn],
    ['(', T.punct],
    [`'/contact'`, T.str],
    [');', T.punct],
  ],
  [['  });', T.punct]],
  [['});', T.punct]],
  [],
  [
    ['wixData', T.id],
    ['.query', T.fn],
    ['(', T.punct],
    [`'Leads'`, T.str],
    [')', T.punct],
  ],
  [
    ['  .eq', T.fn],
    ['(', T.punct],
    [`'source'`, T.str],
    [', ', T.punct],
    [`'homepage'`, T.str],
    [')', T.punct],
  ],
  [
    ['  .find', T.fn],
    ['();', T.punct],
  ],
  [],
  [['// editor-speed builds with native CMS', T.comment]],
]

const wixAdvantages = [
  {
    tag: '01',
    title: 'Fast Website Launch',
    description: 'Wix can reduce the technical setup involved in launching a website. That makes it practical for businesses working toward a short launch window.',
  },
  {
    tag: '02',
    title: 'Easy Content Management',
    description: 'Your team can manage many day-to-day content changes through the Wix dashboard without editing source code.',
  },
  {
    tag: '03',
    title: 'Professional Design Flexibility',
    description: 'Wix provides design tools for branded websites, while Wix Studio offers more advanced responsive control for custom builds.',
  },
  {
    tag: '04',
    title: 'Built-In Business Features',
    description: 'Wix supports capabilities such as forms, bookings, ecommerce, CMS content, and other business functions within the same ecosystem.',
  },
  {
    tag: '05',
    title: 'Room for Custom Development',
    description: 'When built-in features are not enough, Wix Studio and its developer tools can support custom code, APIs, CMS-driven functionality, and external integrations.',
  },
  {
    tag: '06',
    title: 'A Platform That Should Match the Project',
    description: 'Wix is not the right answer for every website. We recommend it when its capabilities match your business requirements and suggest another platform when they do not.',
  },
]

export default function Hero() {
  return (
    <div className="relative isolate bg-[#09090B] text-white">
      {/* Background Ambient Glow & Blueprint Grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-purple-600/[0.08] blur-[140px]" />
        <div className="fc-grid-pattern absolute inset-0 opacity-15" />

        {/* Ambient Wix Velo Terminal */}
        <div className="hidden lg:block absolute -right-20 top-28 h-[400px] w-[420px] opacity-40 pointer-events-none select-none [mask-image:radial-gradient(ellipse_70%_65%_at_50%_50%,#000_30%,transparent_100%)]">
          <CodeTypingBg lines={WIX_LINES} />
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
            <span className="shrink-0 text-purple-400">Wix</span>
          </nav>

          {/* Master Display Headline & 3D Interactive Architecture Matrix */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Two-Color H1 Display, strictly no italics */}
            <div className="lg:col-span-6 xl:col-span-6 space-y-6">
              <h1 className="font-heading text-4xl sm:text-6xl lg:text-6xl xl:text-7xl font-medium leading-[0.94] tracking-tight text-white break-normal hyphens-none">
                <span className="block text-white">Best Wix Development</span>
                <span className="block text-purple-600">Service in Bangladesh.</span>
              </h1>

              <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300 max-w-3xl">
                Frame Cipher builds Wix websites for small businesses, startups, and solo entrepreneurs who want a professional site online fast, without the cost or complexity of a fully custom build. Whether you&apos;re launching in Dhaka or reaching customers across the US, UK, Australia, Canada, or UAE, our Wix development services deliver a site that looks polished and stays easy for you to edit afterward.
              </p>

              {/* Symmetrical 52px Button Pair */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
                <PosterButton href="/contact">
                  Start Your Wix Project
                </PosterButton>
                <PosterButton href="#pricing" variant="outline">
                  View Pricing &amp; Plans
                </PosterButton>
              </div>

              {/* Technical Trust Meta Indicators */}
              <div className="pt-2 flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-500">
                <span className="h-1 w-1 rounded-full bg-purple-600" />
                <span>Wix &amp; Wix Studio Certified</span>
                <span className="text-zinc-700">|</span>
                <span>Velo &amp; Custom APIs</span>
                <span className="text-zinc-700">|</span>
                <span>Full Client Self-Editing</span>
              </div>
            </div>

            {/* Right Column: 3D Ambient Visual */}
            <div className="flex justify-center lg:col-span-6 xl:col-span-6 w-full mt-8 lg:mt-0">
              <div className="w-full max-w-full sm:max-w-[540px]">
                <Ambient3DCanvas mode="geo-drift" className="w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Wix for Your Business? */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Section Heading: Solid White H2 */}
          <div className="max-w-3xl space-y-4 mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
              Why Choose Wix for Your Business.
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              <p>
                Wix is a practical choice for businesses that want a professional website without managing a complex technical stack. It combines website design, content management, hosting, business tools, and ongoing editing in one platform.
              </p>
              <p>
                For small businesses, startups, professional services, and many growing brands, this can make launching and managing a website much simpler. Your team can update pages, images, services, blog content, forms, and other site elements without relying on a developer for every routine change.
              </p>
              <p>
                Wix also offers more advanced options when a standard website needs additional functionality. Wix Studio adds deeper responsive design controls, while custom development can extend the site through code, CMS functionality, APIs, and integrations.
              </p>
              <p>
                The right choice still depends on what your website needs to do. We assess your goals, content, workflows, integrations, ecommerce requirements, and long-term plans before recommending Wix.
              </p>
            </div>
          </div>

          {/* Approach Flow Pipeline Band */}
          <div className="mb-12 border-y border-white/[0.08] py-8 text-center">
            <p className="font-mono text-[11px] uppercase tracking-widest text-purple-600 font-semibold mb-4">
              Our Approach Connects
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs md:text-sm font-mono text-zinc-200">
              <span>Business Goals</span>
              <span className="text-purple-600 font-semibold" aria-hidden="true">&rarr;</span>
              <span>Content Management</span>
              <span className="text-purple-600 font-semibold" aria-hidden="true">&rarr;</span>
              <span>Design &amp; Hosting</span>
              <span className="text-purple-600 font-semibold" aria-hidden="true">&rarr;</span>
              <span>Business Tools</span>
              <span className="text-purple-600 font-semibold" aria-hidden="true">&rarr;</span>
              <span className="text-white font-semibold">Growth</span>
            </div>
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
                Small businesses, startups, solo entrepreneurs, and professional services that want a polished site online fast with easy self-editing.
              </p>
            </div>
            <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="flex items-center justify-between">
                <Layers className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
              </div>
              <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">What We Build</h3>
              <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                Branded business websites, portfolios, booking and service sites, forms, ecommerce, and CMS-driven pages in Wix &amp; Wix Studio.
              </p>
            </div>
            <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="flex items-center justify-between">
                <Workflow className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">03</span>
              </div>
              <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">How We Deliver</h3>
              <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                Design, build, custom code and integrations through one in-house team, with a dashboard your team can edit without a developer.
              </p>
            </div>
          </div>

          {/* Honest Assessment Banner */}
          <div className="mb-14 flex flex-col items-start sm:items-center justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 sm:flex-row transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300 max-w-xl">
              Not sure whether Wix or a different platform fits your business? We&apos;ll tell you honestly which one makes sense.
            </p>
            <PosterButton href="/contact" variant="outline" className="shrink-0">
              Get an Honest Assessment
            </PosterButton>
          </div>

          {/* 6 Advantage Cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {wixAdvantages.map((item, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">{item.tag}</span>
                  <h3 className="mt-4 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
