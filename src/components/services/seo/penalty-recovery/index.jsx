'use client'

import React from 'react'
import Hero from './Hero'
import Overview from './Overview'
import WhenNeed from './WhenNeed'
import RootCause from './RootCause'
import Offerings from './Offerings'
import ManualActions from './ManualActions'
import AlgorithmicRecovery from './AlgorithmicRecovery'
import WhatYouGet from './WhatYouGet'
import Markets from './Markets'
import Process from './Process'
import WhyChoose from './WhyChoose'
import Pricing from './Pricing'
import Guarantee from './Guarantee'
import CaseStudies from './CaseStudies'
import FAQ from './FAQ'
import CTA from './CTA'

const marqueeItems = [
  'Google Penalty Recovery',
  'Evidence-First Diagnosis',
  'Dedicated In-House Team',
  'Core Algorithm Rebound',
  'Manual Action Clearance',
  'Empirical Disavow Hygiene',
  '100% Policy-Safe Remediation',
]

export default function SeoPenaltyRecoveryService({ service }) {
  return (
    <main className="service-page bg-[#09090B] text-white min-h-screen">
      <Hero service={service} />

      {/* Canonical Marquee Ticker Specification (§5.2) */}
      <div className="relative w-full overflow-hidden border-y border-white/[0.08] bg-[#09090B] py-5 sm:py-6 select-none">
        <p className="sr-only">Google Penalty Recovery capabilities and benchmarks</p>
        <div
          aria-hidden="true"
          className="flex w-max items-center kinetic-marquee-track kinetic-marquee-track-slow hover:[animation-play-state:paused]"
        >
          {[0, 1].map((copyIndex) => (
            <div key={copyIndex} className="flex shrink-0 items-center">
              {marqueeItems.map((phrase, pIdx) => (
                <div key={pIdx} className="flex items-center">
                  <span className="mx-6 text-2xl sm:text-4xl md:text-5xl font-medium uppercase tracking-tight text-white">
                    {phrase}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-purple-600" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Overview />
      <WhenNeed />
      <RootCause />
      <Offerings />
      <ManualActions />
      <AlgorithmicRecovery />
      <WhatYouGet />
      <Markets />
      <Process />
      <WhyChoose />
      <Pricing />
      <Guarantee />
      <CaseStudies />
      <FAQ service={service} />
      <CTA />
    </main>
  )
}

export {
  Hero,
  Overview,
  WhenNeed,
  RootCause,
  Offerings,
  ManualActions,
  AlgorithmicRecovery,
  WhatYouGet,
  Markets,
  Process,
  WhyChoose,
  Pricing,
  Guarantee,
  CaseStudies,
  FAQ,
  CTA,
}
