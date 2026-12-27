'use client'

import React from 'react'
import { Target, Check } from 'lucide-react'

const channelGoals = [
  'Brand awareness and discovery',
  'Educational content and thought leadership',
  'Product and service education',
  'Website traffic',
  'Lead generation',
  'Ecommerce discovery',
  'Customer education',
  'Audience building',
  'Expert positioning',
  'Long-term content discovery',
]

export default function Overview() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              YouTube Management Built Around Your Business Goals
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              A YouTube channel needs more than regular uploads.
            </p>
            <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
              The right strategy connects your business objectives with topics your audience actually wants to watch. That means deciding what to publish, who it is for, how each video should be packaged, and what action viewers should take next.
            </p>
            <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
              Our YouTube management approach brings strategy, content, optimization, publishing, and reporting into one workflow. We focus on building a sustainable content system rather than chasing individual viral videos.
            </p>
          </div>

          {/* Right Goals Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-5">
                <Target className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">10 Objectives</span>
              </div>

              <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                Depending on your goals, your channel can support:
              </h3>

              <ul className="mt-5 grid gap-y-3 gap-x-6 sm:grid-cols-2">
                {channelGoals.map((item) => (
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
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
