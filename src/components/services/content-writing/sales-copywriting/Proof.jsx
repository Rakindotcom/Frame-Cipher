'use client'

import React from 'react'
import { Award, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const proofItems = [
  'Sales page samples',
  'Before-and-after messaging',
  'Proposal examples',
  'Pitch deck excerpts',
  'VSL script samples',
  'Offer-positioning examples',
  'Client testimonials',
  'Case studies',
  'Verified performance results',
]

export default function Proof() {
  return (
    <section
      id="proof"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Sales Copywriting Samples &amp; Client Proof
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              Strong sales copy is easier to evaluate when you can see the actual work.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <PosterButton href="/projects" variant="primary">
                View Sales Copy Samples
              </PosterButton>
              <PosterButton href="/contact" variant="outline">
                Talk About Your Project
              </PosterButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <Award className="h-7 w-7 text-purple-600" strokeWidth={1.9} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">Verified Work</span>
              </div>
              <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                Where permission allows, samples can include:
              </h3>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 border-t border-white/[0.06] pt-5">
                {proofItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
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
