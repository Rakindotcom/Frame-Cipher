'use client'

import React from 'react'
import PosterButton from '../../../home/PosterButton'

export default function CTA({ service }) {
  const primaryCta = service?.primaryCta || 'Get Your On-Page SEO Consultation'

  return (
    <section className="relative isolate overflow-hidden bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] sm:p-10 md:p-16 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          {/* Pure Solid-White H2 beside oversized directional arrow (Zero Kickers, Zero Italics) */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[1.02] tracking-[-0.03em] text-white">
              Start Optimizing Your Pages.
            </h2>
            <span
              aria-hidden="true"
              className="hidden lg:block select-none font-heading text-7xl xl:text-8xl font-medium leading-none tracking-tight text-white/20 shrink-0 transition-transform duration-300 group-hover:translate-x-3"
            >
              &rarr;
            </span>
          </div>

          <div className="mt-10 grid gap-8 border-t border-white/[0.08] pt-8 lg:grid-cols-[1fr_0.65fr] lg:items-end lg:gap-12">
            <div className="space-y-4 max-w-2xl text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              <p>
                Your pages should do more than contain the right keywords. They should clearly answer the searcher&apos;s need, communicate the value of your business, connect naturally with the rest of your website, and give visitors a clear next step.
              </p>
              <p className="text-zinc-400">
                Framecipher can review your existing pages, identify the most important on-page opportunities, and build an optimization plan around search intent, content quality, page structure, and business goals.
              </p>
            </div>
            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
              <PosterButton href="/contact" className="w-full justify-center whitespace-nowrap">
                {primaryCta} &rarr;
              </PosterButton>
              <PosterButton href="/services/seo" variant="outline" className="w-full justify-center whitespace-nowrap">
                Talk to the Framecipher SEO Team &rarr;
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
