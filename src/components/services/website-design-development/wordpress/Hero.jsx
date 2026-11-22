'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight, Users, Layers, Workflow } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import { Ambient3DCanvas } from '../../../ui/ambient-3d-canvas'
import { CodeTypingBg, CODE_TOKENS as T } from '../../../ui/code-typing-bg'

// Ambient typing snippet mirrors this page's actual engineering (custom types, enqueue pipeline)
const WP_LINES = [
  [['<?php', T.punct]],
  [
    ['add_action', T.fn],
    ['(', T.punct],
    [`'wp_enqueue_scripts'`, T.str],
    [', ', T.punct],
    ['function () {', T.kw],
  ],
  [
    ['  wp_enqueue_style', T.fn],
    ['(', T.punct],
    [`'fc-theme'`, T.str],
    [');', T.punct],
  ],
  [
    ['  wp_enqueue_script', T.fn],
    ['(', T.punct],
    [`'fc-core'`, T.str],
    [');', T.punct],
  ],
  [['});', T.punct]],
  [],
  [
    ['register_post_type', T.fn],
    ['(', T.punct],
    [`'projects'`, T.str],
    [', [', T.punct],
  ],
  [
    [`  'public'`, T.fn],
    ['  => ', T.punct],
    ['true', T.kw],
    [',', T.punct],
  ],
  [
    [`  'rewrite'`, T.fn],
    ['  => [', T.punct],
    [`'slug'`, T.fn],
    [' => ', T.punct],
    [`'work'`, T.str],
    ['],', T.punct],
  ],
  [[']);', T.punct]],
  [],
  [['// v6.7+ engine — hardened, SEO-ready, editor-friendly', T.comment]],
]

export default function Hero() {
  return (
    <div className="relative isolate bg-[#09090B] text-white">
      {/* Background Ambient Glow & Blueprint Grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-purple-600/[0.08] blur-[140px]" />
        <div className="fc-grid-pattern absolute inset-0 opacity-15" />

        {/* Ambient WordPress Code Terminal (types itself out, loops) */}
        <div className="hidden md:block absolute -right-24 top-1/4 h-[380px] w-[360px] lg:h-[420px] lg:w-[440px] opacity-40 lg:opacity-60 pointer-events-none select-none [mask-image:radial-gradient(ellipse_70%_65%_at_45%_50%,#000_35%,transparent_100%)]">
          <CodeTypingBg lines={WP_LINES} />
        </div>
      </div>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-24 border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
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
            <span className="shrink-0 text-purple-400">WordPress</span>
          </nav>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Heading & Content (6 cols on desktop) */}
            <div className="lg:col-span-6 xl:col-span-6 space-y-6">
              {/* Display Heading H1: Two-Color Line Split */}
              <h1 className="font-heading text-4xl sm:text-6xl lg:text-6xl xl:text-7xl font-medium leading-[0.94] tracking-tight text-white break-normal hyphens-none">
                <span className="block text-white">Professional WordPress Development</span>
                <span className="block text-purple-600">Service in Bangladesh.</span>
              </h1>

              {/* Lead Paragraph */}
              <div className="max-w-3xl space-y-4 text-base sm:text-lg md:text-xl leading-relaxed text-zinc-300">
                <p>
                  Build a WordPress website that gives your business control without sacrificing speed, security, or flexibility. Frame Cipher combines custom WordPress development, SEO-ready architecture, performance optimization, and content management through one in-house team.
                </p>
                <p>
                  From business websites and WooCommerce stores to custom WordPress functionality, we build around what your website needs to do&mdash;not around a pre-built theme.
                </p>
              </div>

              {/* Symmetrical 52px Button Pair */}
              <div className="pt-3 flex flex-col sm:flex-row sm:items-center gap-4">
                <PosterButton href="/contact">
                  Start Your WordPress Project
                </PosterButton>
                <PosterButton href="#pricing" variant="outline">
                  View Pricing &amp; Plans
                </PosterButton>
              </div>

              {/* Meta Proof Note */}
              <div className="pt-2 flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-500">
                <span className="h-1 w-1 rounded-full bg-purple-600" />
                <span>Custom Gutenberg &amp; ACF Pro</span>
                <span className="text-zinc-700">|</span>
                <span>WooCommerce Integration</span>
                <span className="text-zinc-700">|</span>
                <span>Zero Theme Bloat</span>
              </div>
            </div>

            {/* Right Column: 3D Ambient Visual (Strict 6 cols) */}
            <div className="flex justify-center lg:col-span-6 xl:col-span-6 w-full mt-6 lg:mt-0">
              <div className="w-full max-w-full sm:max-w-[540px]">
                <Ambient3DCanvas mode="modular-grid" className="w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ARCHITECTURE / CONTROL PIPELINE SECTION */}
      <section className="border-b border-white/[0.08] bg-[#09090B] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
          {/* Left-Aligned Header Block */}
          <div className="mb-14 max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
              WordPress Development Built Around Your Business Needs.
            </h2>

            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-zinc-300">
              <p>
                WordPress is flexible enough to power a simple business website, a large content platform, a WooCommerce store, or a custom business system. The right development approach depends on what your website needs to do, not simply on the fact that it runs on WordPress.
              </p>
              <p>
                We start by understanding your content, audience, workflows, functionality, and long-term goals. From theme architecture and plugin selection to performance, security, SEO, and editorial control, each part of the build is planned around the actual purpose of your website.
              </p>
            </div>
          </div>

          {/* APPROACH FLOW PIPELINE */}
          <div className="border-y border-white/[0.08] py-8 text-center">
            <p className="font-mono text-[11px] uppercase tracking-widest text-purple-600 font-semibold mb-4">
              Our Approach Connects
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs md:text-sm font-mono text-zinc-200">
              <span>Business Goals</span>
              <span className="text-purple-600 font-semibold" aria-hidden="true">&rarr;</span>
              <span>Content Structure</span>
              <span className="text-purple-600 font-semibold" aria-hidden="true">&rarr;</span>
              <span>WordPress Architecture</span>
              <span className="text-purple-600 font-semibold" aria-hidden="true">&rarr;</span>
              <span>Functionality</span>
              <span className="text-purple-600 font-semibold" aria-hidden="true">&rarr;</span>
              <span>SEO &amp; Performance</span>
              <span className="text-purple-600 font-semibold" aria-hidden="true">&rarr;</span>
              <span className="text-white font-semibold">Editorial Control</span>
            </div>
            <p className="mt-4 text-sm md:text-base text-zinc-300 max-w-3xl mx-auto leading-relaxed">
              The result is a WordPress website that your team can manage today and continue developing as your business grows.
            </p>
          </div>

          {/* 3-Column Architectural Band - Modality B Cards */}
          <div className="mt-12 grid gap-6 sm:grid-cols-3 text-left">
            <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="flex items-center justify-between">
                <Users className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
              </div>
              <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                Who We Build For
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 font-normal">
                Business websites, content publishers, WooCommerce sellers, and companies that want a site their team can manage in-house.
              </p>
            </div>
            <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="flex items-center justify-between">
                <Layers className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
              </div>
              <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                What We Build
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 font-normal">
                Custom WordPress themes, content platforms, WooCommerce stores, and custom functionality built around your workflows and goals.
              </p>
            </div>
            <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="flex items-center justify-between">
                <Workflow className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">03</span>
              </div>
              <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                How We Deliver
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 font-normal">
                Theme architecture, plugin selection, performance, security, and SEO through one in-house team with full editorial handover.
              </p>
            </div>
          </div>

          {/* Honest Assessment Banner */}
          <div className="mx-auto mt-12 flex max-w-4xl flex-col items-center justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:flex-row sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
              Not sure whether WordPress or a different platform fits your project? We&apos;ll tell you honestly which one makes sense.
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
