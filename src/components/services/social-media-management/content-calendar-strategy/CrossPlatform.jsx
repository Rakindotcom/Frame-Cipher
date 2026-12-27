'use client'

import React from 'react'
import { Megaphone, Layers, Repeat2, Check } from 'lucide-react'

const repurposingChecks = [
  'Which content should be reused',
  'Which content should be rewritten',
  'Which assets need a new format',
  'Which platforms need a different angle',
  'Which source materials can support future content',
]

export default function CrossPlatform() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            One Core Idea, Multiple Platform-Native Formats
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Cross-platform planning does not mean copying one post onto every social network. The better approach is to identify the central idea first, then determine how that idea should be communicated on each platform.
          </p>
        </div>

        {/* 3-Column Modality B Grid */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {/* Shared Campaign Message */}
          <article className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between">
                <Megaphone
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
              </div>

              <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                Shared Campaign Message
              </h3>

              <div className="mt-3 space-y-3 text-sm font-normal leading-relaxed text-zinc-300">
                <p>
                  We identify the core message behind a campaign, product launch, announcement, educational topic, or brand initiative.
                </p>
                <p>
                  This creates consistency across the campaign while allowing each platform to communicate the message in its own format.
                </p>
                <p>
                  For example, a product launch may have one central value proposition but use different supporting messages across Instagram, LinkedIn, TikTok, Facebook, and YouTube.
                </p>
              </div>
            </div>
          </article>

          {/* Platform-Specific Execution */}
          <article className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between">
                <Layers
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
              </div>

              <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                Platform-Specific Execution
              </h3>

              <div className="mt-3 space-y-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                <p>Each platform can have a different role within the same campaign.</p>
                <ul className="space-y-2 border-t border-white/[0.06] pt-3">
                  {[
                    'A LinkedIn post may focus on industry insight.',
                    'An Instagram Reel may demonstrate the product visually.',
                    'A TikTok video may use a shorter educational or demonstration format.',
                    'A YouTube video may provide a deeper explanation.',
                    'A Facebook post may support the campaign with broader community-focused communication.',
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200">
                      <Check
                        className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{line}</span>
                    </li>
                  ))}
                </ul>
                <p className="border-t border-white/[0.06] pt-3">
                  The campaign stays connected without forcing every platform to behave the same way.
                </p>
              </div>
            </div>
          </article>

          {/* Repurposing Without Duplicate Posting */}
          <article className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between">
                <Repeat2
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">03</span>
              </div>

              <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                Repurposing Without Duplicate Posting
              </h3>

              <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                Repurposing means adapting useful ideas and assets for new contexts. It does not mean publishing identical content everywhere. Our planning identifies:
              </p>

              <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                {repurposingChecks.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200">
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                This creates a more efficient content workflow without sacrificing platform relevance.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
