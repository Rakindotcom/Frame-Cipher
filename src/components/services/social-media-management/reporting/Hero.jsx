'use client'

import React from 'react'
import PosterButton from '../../../home/PosterButton'
import ReportingHeroVisual from './ReportingHeroVisual'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden border-b border-white/[0.08] bg-[#09090B] px-4 pt-28 pb-20 text-white sm:px-6 md:px-8 md:pt-36 md:pb-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Verbatim Copy + Single Primary CTA */}
          <div className="lg:col-span-6 space-y-6">
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.03] tracking-tight text-white">
              Monthly Reporting &amp; Analytics Service{' '}
              <span className="block text-purple-600">in Bangladesh</span>
            </h1>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              <p className="text-white font-medium">
                A rising follower count does not automatically mean your social media is working.
              </p>
              <p>
                Framecipher provides a Monthly Reporting &amp; Analytics Service in Bangladesh to help businesses understand what happened, why performance changed, what worked, what did not, and what should happen next.
              </p>
              <p>
                Instead of sending raw platform exports, we consolidate relevant data across your social channels and turn it into clear performance insights, business-focused analysis, and practical recommendations.
              </p>
              <p className="text-zinc-300">
                Based in Dhaka, we support businesses across Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE.
              </p>
            </div>

            <div className="pt-2">
              <PosterButton href="/contact" variant="primary">
                Get a Free Reporting Consultation
              </PosterButton>
            </div>
          </div>

          {/* Right Column: Realistic Sliding Reporting & Analytics Interface */}
          <div className="lg:col-span-6">
            <ReportingHeroVisual />
          </div>
        </div>
      </div>
    </section>
  )
}
