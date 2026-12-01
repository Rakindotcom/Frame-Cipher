'use client'

import React from 'react'
import PosterButton from '../../home/PosterButton'
import { Check, ShieldCheck } from 'lucide-react'

const highlights = [
  'Audience & Voice Alignment',
  'Platform-Specific Formats',
  'Complete In-House Execution',
  'Pre-Publishing Sign-Off',
]

export default function Overview() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Social Media Management Built Around Your Brand &amp; Business Goals.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            A strong social presence needs more than regular posting. It needs a clear strategy, useful content, consistent execution, and active community management.
          </p>
        </div>

        {/* 2-Column Split: Editorial Prose vs. Audit Callout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:items-start border-t border-white/[0.08] pt-12">
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
            <p>
              Framecipher provides social media management for SMEs, startups, ecommerce businesses, local companies, B2B brands, established businesses, and personal brands. We align your social content with your brand voice, audience, business goals, and the platforms where your customers spend time.
            </p>
            <p>
              Every platform has different content formats, audience behavior, and engagement patterns. We plan and manage your presence accordingly instead of publishing the same content everywhere.
            </p>
            <p>
              Our in-house team handles strategy, content planning, creation, publishing, community management, and reporting. You stay involved through a clear review and approval process before content goes live.
            </p>

            {/* Structured List */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-zinc-200">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (5 cols): Audit Invitation Card */}
          <div className="group lg:col-span-5 relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 space-y-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
              <ShieldCheck className="h-7 w-7 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
                Free Social Media Audit
              </span>
            </div>

            <div className="space-y-2.5">
              <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                See What Is Working, What Is Missing
              </h3>
              <p className="text-sm font-normal leading-relaxed text-zinc-300">
                We review your existing profiles, content quality, audience engagement, and platform mix to identify where your social presence can improve before any commitment is made.
              </p>
            </div>

            <div className="pt-2">
              <PosterButton href="/contact" variant="primary" className="w-full justify-center whitespace-nowrap">
                Get Your Free Social Audit &rarr;
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
