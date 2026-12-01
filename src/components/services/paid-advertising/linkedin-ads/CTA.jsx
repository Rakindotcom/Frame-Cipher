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
              Start Your LinkedIn Ads Campaign.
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
                LinkedIn Ads should be connected to the business you are trying to win, not simply the number of professionals you can reach. The campaign should start with the right ICP, identify the relevant buying committee, communicate a credible reason to engage, capture useful conversion data, and connect those signals with the sales process. Whether you need B2B lead generation, account-based marketing, enterprise demand generation, professional audience targeting, or global customer acquisition, Framecipher can build and manage the LinkedIn advertising system around your actual business goals.
              </p>
            </div>

            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
              <PosterButton href="/contact" variant="primary" className="w-full justify-center whitespace-nowrap">
                Book a LinkedIn Ads Consultation &rarr;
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
