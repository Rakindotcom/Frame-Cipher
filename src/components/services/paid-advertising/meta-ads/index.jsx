'use client'

import React from 'react'
import Hero from './Hero'
import Overview from './Overview'
import Campaigns from './Campaigns'
import Includes from './Includes'
import ProblemsWeFix from './ProblemsWeFix'
import WhoFor from './WhoFor'
import Markets from './Markets'
import Process from './Process'
import Results from './Results'
import WhyChoose from './WhyChoose'
import Pricing from './Pricing'
import PerformanceCommitment from './PerformanceCommitment'
import Timeline from './Timeline'
import FAQ from './FAQ'
import CTA from './CTA'
import { TypeMarquee } from '../../../Kinetic'
import ServiceCalculatorBanner from '../ServiceCalculatorBanner'
import RelatedAdsPlatforms from '../RelatedAdsPlatforms'
import StrategyPlansSection from '../../../projects/StrategyPlansSection'
import PaidAdsProofGallery from '../../../projects/PaidAdsProofGallery'

const marqueeItems = [
  "Facebook & Instagram Ads",
  "Advantage+ Sales & Shopping",
  "Reels & Stories Creative Testing",
  "Conversions API (CAPI) Tracking",
  "High-Intent Lead Generation",
  "Catalog Dynamic Retargeting",
  "WhatsApp & Messenger Campaigns",
  "ROAS & Target CPA Scaling",
  "100% Client BM Ownership",
  "Dhaka & Global Media Delivery"
]

export default function PaidAdvertisingMetaAdsService({ service }) {
  return (
    <main className="min-h-screen bg-[#09090B] text-white selection:bg-purple-500/30 selection:text-white">
      <Hero />
      <div className="border-b border-white/[0.08] bg-[#09090B] py-4 font-mono text-xs text-zinc-400">
        <TypeMarquee items={marqueeItems} slow />
      </div>
      <Overview />
      <Campaigns />
      <Includes />
      <ProblemsWeFix />
      <WhoFor />
      <Markets />
      <Process />
      <Results />
      <StrategyPlansSection variant="section" />
      <PaidAdsProofGallery variant="section" />
      <WhyChoose />
      <Pricing />
      <ServiceCalculatorBanner platform="meta" />
      <RelatedAdsPlatforms service={service} />
      <PerformanceCommitment />
      <Timeline />
      <FAQ service={service} />
      <CTA />
    </main>
  )
}

export { Hero, Overview, Includes, Process, Pricing, FAQ, CTA }
