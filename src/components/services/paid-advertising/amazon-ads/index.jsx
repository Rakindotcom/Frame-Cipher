'use client'

import React from 'react'
import Hero from './Hero'
import Overview from './Overview'
import WhenWrong from './WhenWrong'
import Solutions from './Solutions'
import Includes from './Includes'
import Economics from './Economics'
import Attribution from './Attribution'
import WhoFor from './WhoFor'
import WhenNotRight from './WhenNotRight'
import WhyChoose from './WhyChoose'
import Process from './Process'
import Pricing from './Pricing'
import ServiceCalculatorBanner from '../ServiceCalculatorBanner'
import RelatedAdsPlatforms from '../RelatedAdsPlatforms'
import Markets from './Markets'
import Timeline from './Timeline'
import Guarantee from './Guarantee'
import FAQ from './FAQ'
import CTA from './CTA'
import { TypeMarquee } from '../../../Kinetic'

const marqueeItems = [
  'Sponsored Products',
  'Sponsored Brands',
  'Display Ads & DSP',
  'ACOS, TACOS & Profitability',
  'Keyword & ASIN Targeting',
  'Amazon Attribution',
  'Brand Stores Where Eligible',
  'Buy Box & Retail Readiness',
]

export default function PaidAdvertisingAmazonAdsService({ service }) {
  return (
    <main className="service-page bg-[#09090B] text-white min-h-screen">
      <Hero />
      <div className="border-b border-white/[0.08] bg-[#09090B] py-4">
        <TypeMarquee items={marqueeItems} slow />
      </div>
      <Overview />
      <WhenWrong />
      <Solutions />
      <Includes />
      <Economics />
      <Attribution />
      <WhoFor />
      <WhenNotRight />
      <WhyChoose />
      <Process />
      <Pricing />
      <ServiceCalculatorBanner platform="amazon" />
      <RelatedAdsPlatforms service={service} />
      <Markets />
      <Timeline />
      <Guarantee />
      <FAQ service={service} />
      <CTA />
    </main>
  )
}

export { Hero, Overview, Process, Pricing, FAQ, CTA }
