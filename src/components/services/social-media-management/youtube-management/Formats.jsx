'use client'

import React from 'react'
import { Film, Clapperboard, GitMerge, Check } from 'lucide-react'

const longFormPoints = [
  'Tutorials',
  'Product education',
  'Expert commentary',
  'Case studies',
  'Reviews',
  'Demonstrations',
  'Interviews',
  'Educational series',
  'B2B content',
  'Detailed problem-solving content',
]

const shortsPoints = [
  'Quick tips',
  'Short explanations',
  'Product highlights',
  'Expert insights',
  'Frequently asked questions',
  'Repurposed moments',
  'Short demonstrations',
  'Content experiments',
]

export default function Formats() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Long-Form &amp; Shorts: One Channel, Two Content Formats
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Long-form videos and Shorts can play different roles within the same YouTube strategy. YouTube does not state that one format is universally preferred. Different formats serve different viewer behaviors, and individual viewers may respond differently to each.
          </p>
        </div>

        {/* 2-Column Format Comparison */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Long-Form Content */}
          <article className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between">
                <Film
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
              </div>

              <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                Long-Form Content
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                Long-form videos are useful when your audience needs more depth. They can support:
              </p>

              <ul className="mt-5 grid gap-y-2.5 gap-x-4 border-t border-white/[0.06] pt-5 sm:grid-cols-2">
                {longFormPoints.map((item) => (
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
                The focus is on delivering the right amount of information without adding unnecessary length.
              </p>
            </div>
          </article>

          {/* YouTube Shorts */}
          <article className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between">
                <Clapperboard
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
              </div>

              <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                YouTube Shorts
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                Shorts provide a faster content format for reaching viewers with concise ideas. They can be used for:
              </p>

              <ul className="mt-5 grid gap-y-2.5 gap-x-4 border-t border-white/[0.06] pt-5 sm:grid-cols-2">
                {shortsPoints.map((item) => (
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
                Shorts should have their own creative approach rather than simply becoming shortened versions of every long-form video.
              </p>
            </div>
          </article>
        </div>

        {/* Connecting Shorts and Long-Form */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-5">
            <GitMerge className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
            <span className="font-mono text-xs text-zinc-500 tabular-nums">03</span>
          </div>

          <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
            Connecting Shorts and Long-Form
          </h3>
          <div className="mt-3 max-w-4xl space-y-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
            <p>
              Shorts and long-form can work together when there is a clear content relationship. For example: Short &rarr; Long-Form Video &rarr; Related Playlist &rarr; Website or Business CTA.
            </p>
            <p>
              This creates multiple opportunities for viewers to discover your content while allowing interested viewers to explore deeper topics. YouTube also notes that viewer interests can connect across Shorts and long-form, although viewers do not automatically engage with every format.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
