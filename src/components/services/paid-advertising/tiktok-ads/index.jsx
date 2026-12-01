'use client'

import React from 'react'
import Hero from './Hero'
import Overview from './Overview'
import Includes from './Includes'
import Formats from './Formats'
import CreativeTesting from './CreativeTesting'
import Tracking from './Tracking'
import WhoFor from './WhoFor'
import WhenNotRight from './WhenNotRight'
import Comparison from './Comparison'
import WhyChoose from './WhyChoose'
import Process from './Process'
import Pricing from './Pricing'
import Markets from './Markets'
import Timeline from './Timeline'
import Guarantee from './Guarantee'
import FAQ from './FAQ'
import CTA from './CTA'
import { TypeMarquee } from '../../../Kinetic'
import ServiceCalculatorBanner from '../ServiceCalculatorBanner'
import RelatedAdsPlatforms from '../RelatedAdsPlatforms'

const marqueeItems = [
  'Native Creative Testing',
  'Spark Ads & Creator Content',
  'Smart+ Automation',
  'TikTok Pixel & Events API',
  'TikTok Shop & GMV Max',
  'Audience Strategy & Retargeting',
  'Value-Based Bidding (VBB)',
]

export default function PaidAdvertisingTiktokAdsService({ service }) {
  return (
    <main className="service-page bg-[#09090B] text-white min-h-screen">
      <Hero />
      <div className="border-b border-white/[0.08] bg-[#09090B] py-4 font-mono text-xs text-zinc-400">
        <TypeMarquee items={marqueeItems} slow />
      </div>
      <Overview />
      <Includes />
      <Formats />
      <CreativeTesting />
      <Tracking />
      <WhoFor />
      <WhenNotRight />
      <Comparison />
      <WhyChoose />
      <Process />
      <Pricing />
      <ServiceCalculatorBanner platform="tiktok" />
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
