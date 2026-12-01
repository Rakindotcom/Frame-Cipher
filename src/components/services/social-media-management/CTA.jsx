'use client'

import React from 'react'
import { ArrowRight } from 'lucide-react'
import PosterButton from '../../home/PosterButton'

export default function CTA() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-8 sm:p-12 lg:p-16 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/50 before:to-transparent">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.02] tracking-tight text-white">
                  Ready to improve your social presence?
                </h2>
                <ArrowRight
                  className="hidden sm:block h-10 w-10 shrink-0 text-zinc-600 transition-transform duration-300 group-hover:translate-x-2 group-hover:text-white"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>
              <p className="max-w-2xl text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
                Get a free social audit and see what is working, what is missing, and where your social presence can improve. Framecipher manages content, publishing, community engagement, and reporting across the platforms that matter to your business, with one in-house team managing your social presence from planning to reporting.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3.5">
              <PosterButton href="/contact" variant="primary" className="w-full justify-center whitespace-nowrap">
                Get Your Free Social Audit &rarr;
              </PosterButton>
              <PosterButton href="/contact" variant="outline" className="w-full justify-center whitespace-nowrap">
                Talk to Our Social Team &rarr;
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
