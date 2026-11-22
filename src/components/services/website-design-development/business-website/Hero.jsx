import Link from 'next/link'
import { Users, Layers, Workflow } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import { Ambient3DCanvas } from '../../../ui/ambient-3d-canvas'

export default function Hero() {
  return (
    <div className="relative isolate bg-[#09090B] text-white">
      {/* Background Ambient Glow & Blueprint Grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-purple-600/[0.07] blur-[140px]" />
        <div className="fc-grid-pattern absolute inset-0 opacity-15" />
      </div>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-24 border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
          {/* Editorial Breadcrumb Navigation (Directive 9 & 18 Clean Navigation) */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none py-1 font-mono text-[11px] sm:text-xs text-zinc-400"
          >
            <Link href="/" className="shrink-0 hover:text-white transition-colors duration-200">
              Home
            </Link>
            <span className="shrink-0 text-zinc-600">/</span>
            <Link href="/services" className="shrink-0 hover:text-white transition-colors duration-200">
              Services
            </Link>
            <span className="shrink-0 text-zinc-600">/</span>
            <Link href="/services/website-design-development" className="shrink-0 hover:text-white transition-colors duration-200">
              <span className="sm:hidden">Web Design &amp; Dev</span>
              <span className="hidden sm:inline">Website Design &amp; Development</span>
            </Link>
            <span className="shrink-0 text-zinc-600">/</span>
            <span className="shrink-0 text-purple-400">Business Website</span>
          </nav>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Heading & Content */}
            <div className="lg:col-span-6 space-y-6">
              {/* H1 Two-Color Display: Line 1 Pure White #FFFFFF, Line 2 Deep Purple #9333EA (Directive 3) */}
              <h1 className="font-heading text-4xl sm:text-6xl lg:text-6xl xl:text-7xl font-medium leading-[0.96] tracking-tight break-normal hyphens-none">
                <span className="text-white block">Business Website Development</span>
                <span className="text-purple-600 block mt-1 sm:mt-2">Services in Bangladesh.</span>
              </h1>

              {/* Lead Paragraph */}
              <p className="max-w-3xl text-base sm:text-lg md:text-xl leading-relaxed text-zinc-300">
                Framecipher builds business websites for SMEs, startups, and corporate brands that need a site that actually generates leads, not a digital brochure. Whether you&apos;re a growing business in Dhaka or an international company across the US, UK, Australia, Canada, or UAE, our development services deliver a site built to work as part of your sales process.
              </p>

              {/* Symmetrical 52px Button Pair */}
              <div className="pt-3 flex flex-wrap items-center gap-4">
                <PosterButton href="/contact" variant="accent">
                  Get Free Consultation
                </PosterButton>
                <PosterButton href="#pricing" variant="outline">
                  View Packages &amp; Pricing
                </PosterButton>
              </div>

              {/* Meta Proof Note */}
              <div className="pt-2 flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-600" />
                <span>Built around your sales process</span>
                <span className="text-zinc-700">|</span>
                <span>Zero vendor lock-in</span>
                <span className="text-zinc-700">|</span>
                <span>Direct CRM integration</span>
              </div>
            </div>

            {/* Right Column: 3D Ambient Visual */}
            <div className="flex justify-center lg:col-span-6 w-full mt-6 lg:mt-0">
              <div className="w-full max-w-full sm:max-w-[540px]">
                <Ambient3DCanvas mode="corporate-matrix" className="w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* A BUSINESS WEBSITE BUILT AROUND YOUR SALES PROCESS */}
      <section className="relative border-b border-white/[0.08] bg-[#09090B] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
          {/* Centered Section Header */}
          <div className="mb-14 max-w-3xl space-y-4">
            {/* H2 Complete Solid White Rule (Directive 3) */}
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
              A Business Website Built Around Your Sales Process.
            </h2>
            <div className="space-y-4 text-base md:text-lg leading-relaxed text-zinc-300 pt-2">
              <p>
                A business website should do more than present your company online. It should help potential customers understand your offer, build trust, and take the next step.
              </p>
              <p>
                That is why we start with how your business actually generates leads. We map your buyer journey, identify the information customers need before contacting you, and structure the website around those decisions.
              </p>
              <p>
                From page architecture and CTA placement to lead forms, CRM connections, and conversion tracking, every part of the build has a purpose.
              </p>
            </div>
          </div>

          {/* Nuxt-Grade Module Cards Grid (Independent 3-Card Grid with gap-6) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div>
                <div className="flex items-center justify-between">
                  <Users className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
                </div>
                <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold text-white tracking-tight">
                  Who We Build For
                </h3>
                <p className="mt-2.5 text-sm md:text-base leading-relaxed text-zinc-300">
                  SMEs, startups, and corporate brands that need a website that works as part of their sales process&mdash;not a digital brochure.
                </p>
              </div>
            </div>

            <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div>
                <div className="flex items-center justify-between">
                  <Layers className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
                </div>
                <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold text-white tracking-tight">
                  What We Build
                </h3>
                <p className="mt-2.5 text-sm md:text-base leading-relaxed text-zinc-300">
                  Lead-focused business websites with page architecture, CTA placement, lead capture, and CRM connections built around your buyers.
                </p>
              </div>
            </div>

            <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div>
                <div className="flex items-center justify-between">
                  <Workflow className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">03</span>
                </div>
                <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold text-white tracking-tight">
                  How We Deliver
                </h3>
                <p className="mt-2.5 text-sm md:text-base leading-relaxed text-zinc-300">
                  We map your buyer journey and decision path first, then build every page and form through one in-house team in Dhaka.
                </p>
              </div>
            </div>
          </div>

          {/* Assessment Callout Banner */}
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 flex flex-col items-center justify-between gap-6 md:flex-row before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <p className="text-sm font-medium leading-relaxed text-zinc-200 sm:text-base max-w-2xl">
              Not sure whether your website is actually generating leads? We&apos;ll audit it and tell you honestly what&apos;s working.
            </p>
            <PosterButton href="/contact" variant="accent" className="shrink-0">
              Get an Honest Assessment
            </PosterButton>
          </div>

          {/* APPROACH FLOW PIPELINE */}
          <div className="relative overflow-hidden mt-10 rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-9 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="mb-6 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-purple-600" />
              <span className="font-mono text-xs uppercase tracking-wider text-purple-400 font-semibold">
                Our Approach Connects
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium uppercase tracking-wider text-white md:gap-3 md:text-sm">
              <span className="rounded-xl border border-white/[0.08] bg-[#18181B] px-4 py-2.5">
                Business Goals
              </span>
              <span className="text-base text-purple-600 font-bold">&rarr;</span>
              <span className="rounded-xl border border-white/[0.08] bg-[#18181B] px-4 py-2.5">
                Buyer Journey
              </span>
              <span className="text-base text-purple-600 font-bold">&rarr;</span>
              <span className="rounded-xl border border-white/[0.08] bg-[#18181B] px-4 py-2.5">
                Website Structure
              </span>
              <span className="text-base text-purple-600 font-bold">&rarr;</span>
              <span className="rounded-xl border border-white/[0.08] bg-[#18181B] px-4 py-2.5">
                Lead Capture
              </span>
              <span className="text-base text-purple-600 font-bold">&rarr;</span>
              <span className="rounded-xl border border-white/[0.08] bg-[#18181B] px-4 py-2.5">
                CRM
              </span>
              <span className="text-base text-purple-600 font-bold">&rarr;</span>
              <span className="rounded-xl border border-purple-600/40 bg-purple-600/10 px-4 py-2.5 text-purple-400 font-semibold">
                Conversion Tracking
              </span>
            </div>

            <p className="mx-auto mt-6 max-w-2xl text-center text-sm font-medium text-zinc-300 md:text-base">
              The result is a website designed to work as part of your sales process, not as a standalone digital brochure.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
