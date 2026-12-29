'use client'

import React from 'react'
import { Globe, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const objectives = [
  'Explain the offer clearly',
  'Communicate the value of the business',
  'Reflect the intended audience',
  'Differentiate the brand without unnecessary hype',
  'Address important questions and objections',
  'Build appropriate trust',
  'Guide visitors toward a relevant next step',
  'Maintain a consistent voice across the website',
  'Support search visibility where relevant',
]

export default function Overview() {
  return (
    <section
      id="overview"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Website Content Built to Explain, Build Trust, and Guide Action
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              <p className="text-white font-medium">
                Website content has a different job from a blog article.
              </p>
              <p>
                Visitors may arrive on your website from search, advertising, social media, referrals, email, or another page on your site. Your core website pages then need to help them quickly understand what your business offers and whether it is relevant to them.
              </p>
              <p className="text-zinc-300">
                The goal is not to make every page sound clever. The goal is to make every page useful, understandable, credible, and purposeful.
              </p>
            </div>

            <div className="pt-2">
              <PosterButton href="/contact" variant="primary">
                Discuss Your Website Content Needs
              </PosterButton>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <Globe className="h-7 w-7 text-purple-600" strokeWidth={1.9} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">9 Core Goals</span>
              </div>

              <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                Good website content should:
              </h3>

              <ul className="mt-6 space-y-3 border-t border-white/[0.06] pt-6">
                {objectives.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm sm:text-base font-normal text-zinc-200"
                  >
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-1"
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
