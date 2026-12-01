'use client'

import React from 'react'
import Hero from './Hero'
import Overview from './Overview'
import CaseStudies from './CaseStudies'
import ServiceSubServices from '../ServiceSubServices'
import VideoPortfolioPreview from '../../projects/VideoPortfolioPreview'
import Offerings from './Offerings'
import Platforms from './Platforms'
import ContentStrategy from './ContentStrategy'
import CommunityCare from './CommunityCare'
import VsPaid from './VsPaid'
import Outcomes from './Outcomes'
import WhoFor from './WhoFor'
import WhyChoose from './WhyChoose'
import Process from './Process'
import Pricing from './Pricing'
import ServiceAreas from './ServiceAreas'
import Expectations from './Expectations'
import FAQ from './FAQ'
import GettingStarted from './GettingStarted'
import CTA from './CTA'
import { TypeMarquee } from '../../Kinetic'

const marqueeItems = [
  'Social Media Strategy',
  'Monthly Content Calendar',
  'Facebook & Instagram',
  'LinkedIn & TikTok',
  'YouTube & Shorts',
  'Community Management',
  'Reporting & Insights',
  'One In-House Team',
]

export default function SocialMediaManagementService({ service }) {
  return (
    <main className="service-page bg-[#09090B] text-white min-h-screen selection:bg-frame-accent selection:text-black">
      <Hero />
      <div className="border-b border-white/[0.08] bg-[#09090B] py-4">
        <TypeMarquee items={marqueeItems} slow />
      </div>
      <Overview />
      <ServiceSubServices service={service} />
      <CaseStudies />
      <VideoPortfolioPreview
        category="short"
        eyebrow="Social Content Work"
        title="Social Media Content Portfolio"
        description="Vertical reels, shorts, and platform-native edits produced consistently for brands, creators, and campaigns."
        buttonText="Explore Social Content"
        buttonHref="/projects#short-video-work"
      />
      <Offerings />
      <Platforms />
      <ContentStrategy />
      <CommunityCare />
      <VsPaid />
      <Outcomes />
      <WhoFor />
      <WhyChoose />
      <Process />
      <Pricing />
      <ServiceAreas />
      <Expectations />
      <FAQ service={service} />
      <GettingStarted />
      <CTA />
    </main>
  )
}

export { Hero, Offerings, Process, Pricing, FAQ, CTA }
