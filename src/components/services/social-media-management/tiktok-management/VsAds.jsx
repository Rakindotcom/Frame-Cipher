'use client'

import React from 'react'
import { Clapperboard, Megaphone, GitMerge, Check } from 'lucide-react'

const organicPoints = [
  'Strategy',
  'Content creation',
  'Trend research',
  'TikTok SEO',
  'Publishing',
  'Community management',
  'Performance analysis',
  'Content testing',
  'Organic content optimization',
]

const paidPoints = [
  'Campaign strategy',
  'Audience targeting',
  'Ad creative',
  'Campaign setup',
  'Budget management',
  'Testing',
  'Conversion tracking',
  'Paid performance optimization',
]

export default function VsAds() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Organic TikTok vs TikTok Ads
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Organic management and paid advertising serve different functions. Keeping the distinction clear helps prevent confusion around scope, reporting, and expectations.
          </p>
        </div>

        {/* 2-Column Comparison Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Organic TikTok Management */}
          <article className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between">
                <Clapperboard
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
              </div>

              <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                Organic TikTok Management
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                Organic TikTok management focuses on building and managing the account through content and community activity. This includes:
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
                Media-buying budgets are not included in organic management unless specifically stated.
              </p>
            </div>
          </article>

          {/* TikTok Ads Management */}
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
                TikTok Ads Management
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                TikTok Ads Management focuses on paid campaigns and advertising objectives. Depending on the campaign, this may include:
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
                Advertising spend is separate from management fees.
              </p>
            </div>
          </article>
        </div>

        {/* How Organic and Paid Work Together */}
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
              Organic and paid strategies can support each other when they are planned properly. Organic content can provide creative ideas and audience-response data.
            </p>
            <p>
              Paid campaigns can then distribute selected creative to defined audiences and support specific campaign objectives. Paid campaign insights can also reveal audience interests that inform future organic content.
            </p>
            <p>
              The two channels should work together without treating organic performance as a guarantee of paid performance.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
