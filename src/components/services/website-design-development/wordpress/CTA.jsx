'use client'

import React from 'react'
import PosterButton from '../../../home/PosterButton'

export default function CTA() {
  return (
    <section className="relative isolate border-t border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] sm:p-10 md:p-16 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          {/* Heading beside oversized directional arrow (HomeCTA layout) */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
              Start Your WordPress <br />
              Project.
            </h2>
            <span
              aria-hidden="true"
              className="hidden lg:block select-none font-heading text-7xl xl:text-8xl font-medium leading-none tracking-tight text-white/20 shrink-0 transition-transform duration-200 group-hover:translate-x-3 group-hover:text-white/40"
            >
              &rarr;
            </span>
          </div>

          {/* Bottom split: left description, right vertical PosterButton stack */}
          <div className="mt-10 grid gap-8 border-t border-white/[0.08] pt-8 lg:grid-cols-[1fr_0.65fr] lg:items-end lg:gap-12">
            <p className="max-w-2xl text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              Have a new WordPress website, WooCommerce store, migration, redesign, or custom functionality in mind? Tell us about your business, website goals, content needs, preferred functionality, budget, and timeline. We&apos;ll review your requirements and recommend a practical WordPress approach for the project.
            </p>
            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
              <PosterButton href="/contact">
                Start Your WordPress Project
              </PosterButton>
              <PosterButton href="/contact" variant="outline">
                Talk to Our Build Team
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
