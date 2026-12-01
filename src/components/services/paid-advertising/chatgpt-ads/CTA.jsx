'use client'

import React from 'react'
import { PhoneCall } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

export default function CTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] sm:p-10 md:p-16 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          {/* Pure Solid-White H2 beside oversized directional arrow (Zero Kickers, Zero Italics) */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[1.02] tracking-[-0.03em] text-white">
              Start Your ChatGPT Ads Campaign.
            </h2>
            <span
              aria-hidden="true"
              className="hidden lg:block select-none font-heading text-7xl xl:text-8xl font-medium leading-none tracking-tight text-white/20 shrink-0 transition-transform duration-300 group-hover:translate-x-3"
            >
              &rarr;
            </span>
          </div>

          <div className="mt-10 grid gap-8 border-t border-white/[0.08] pt-8 lg:grid-cols-[1fr_0.65fr] lg:items-end lg:gap-12">
            <div className="max-w-2xl">
              <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
                ChatGPT is creating a new environment where people research, compare, evaluate, and make decisions through conversation. That creates a new advertising opportunity for businesses prepared to approach the channel with clear strategy, reliable measurement, and realistic expectations. Framecipher can help you assess campaign readiness, build the campaign structure, develop relevant creative, implement measurement, launch the campaign, and optimize from real performance data. Whether you are a Bangladesh-based business targeting an eligible international market or an eligible international advertiser looking for specialist campaign management, we build the campaign around your business objective rather than forcing your business into a generic advertising template.
              </p>
            </div>

            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
              <PosterButton href="/contact" variant="primary" className="w-full justify-center whitespace-nowrap">
                Request a Consultation &rarr;
              </PosterButton>
              <PosterButton href="tel:+8801768146650" variant="outline" className="w-full justify-center whitespace-nowrap">
                <PhoneCall className="h-4 w-4 mr-1.5 text-purple-600 shrink-0" aria-hidden="true" />
                Direct Call (+880 1768-146650)
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
