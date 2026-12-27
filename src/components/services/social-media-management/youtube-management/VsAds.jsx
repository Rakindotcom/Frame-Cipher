'use client'

import React from 'react'
import { Video, Megaphone, GitMerge, Check } from 'lucide-react'

const organicPoints = [
  'Content strategy',
  'Video production',
  'YouTube SEO',
  'Titles and thumbnails',
  'Publishing',
  'Audience engagement',
  'Analytics',
  'Long-term content development',
]

const paidPoints = [
  'Faster audience reach',
  'Product promotion',
  'Lead generation',
  'Remarketing',
  'Campaign-specific traffic',
  'Brand awareness',
]

export default function VsAds() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Organic YouTube vs YouTube Ads
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Organic YouTube management and YouTube advertising serve different purposes.
          </p>
        </div>

        {/* 2-Column Comparison Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Organic YouTube Management */}
          <article className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between">
                <Video
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
              </div>

              <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                Organic YouTube Management
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                Organic management focuses on building the channel and its content library through:
              </p>

              <ul className="mt-5 grid gap-y-2.5 gap-x-4 border-t border-white/[0.06] pt-5 sm:grid-cols-2">
                {organicPoints.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
                  >
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                The objective is to create useful content that can continue generating discovery and audience value over time.
              </p>
            </div>
          </article>

          {/* YouTube Ads Management */}
          <article className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between">
                <Megaphone
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
              </div>

              <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                YouTube Ads Management
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                YouTube Ads use paid media to place advertising in front of selected audiences through Google&apos;s advertising ecosystem. Paid campaigns can be useful when the goal involves:
              </p>

              <ul className="mt-5 grid gap-y-2.5 gap-x-4 border-t border-white/[0.06] pt-5 sm:grid-cols-2">
                {paidPoints.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
                  >
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                YouTube Ads require a separate paid-media strategy, campaign structure, targeting, creative, tracking, and budget management.
              </p>
            </div>
          </article>
        </div>

        {/* How Organic and Paid Can Work Together */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-5">
            <GitMerge className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
            <span className="font-mono text-xs text-zinc-500 tabular-nums">03</span>
          </div>

          <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
            How Organic and Paid Can Work Together
          </h3>
          <div className="mt-3 max-w-4xl space-y-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
            <p>
              Organic content and paid campaigns can complement each other. For example, a business may use paid campaigns to promote a product or offer while continuing to build organic educational content that supports long-term discovery and trust.
            </p>
            <p>
              We can coordinate both strategies when they are included in the agreed scope.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
