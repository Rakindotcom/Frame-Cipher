'use client'

import React from 'react'
import { Target, Check } from 'lucide-react'
import PosterButton from '../../home/PosterButton'

const contentRoles = [
  'A blog post may need to answer a search query.',
  'A service page may need to explain your offer and build trust.',
  'A product description may need to remove buying uncertainty.',
  'A landing page may need to move a visitor toward one specific action.',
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
              Content Writing Built Around What Your Business Needs to Achieve
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              <p className="text-white font-medium">
                Good writing is not just about correct grammar or filling a page with words.
              </p>
              <p>
                That is why Framecipher treats content as a business tool rather than generic filler.
              </p>
              <p className="text-zinc-300">
                We write for businesses in Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE. Each project is shaped around its audience, purpose, brand voice, and publishing environment.
              </p>
            </div>

            <div className="pt-2">
              <PosterButton href="/contact" variant="primary">
                Discuss Your Content Needs
              </PosterButton>
            </div>
          </div>

          {/* Right Column: Purpose-Built Writing Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <Target className="h-7 w-7 text-purple-600" strokeWidth={1.9} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">Purpose-Driven</span>
              </div>

              <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                Every piece of writing has a specific job
              </h3>

              <ul className="mt-6 space-y-3.5 border-t border-white/[0.06] pt-6">
                {contentRoles.map((role) => (
                  <li
                    key={role}
                    className="flex items-start gap-2.5 text-sm sm:text-base font-normal text-zinc-200"
                  >
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-1"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{role}</span>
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
