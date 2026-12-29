import Hero from './Hero'
import Overview from './Overview'
import Offerings from './Offerings'
import ContentJobs from './ContentJobs'
import SeoWriting from './SeoWriting'
import VsCopywriting from './VsCopywriting'
import WhatGoodContentDoes from './WhatGoodContentDoes'
import WhoFor from './WhoFor'
import Process from './Process'
import WhyChoose from './WhyChoose'
import Pricing from './Pricing'
import Timeline from './Timeline'
import QualityStandard from './QualityStandard'
import ServiceAreas from './ServiceAreas'
import FAQ from './FAQ'
import CTA from './CTA'
import { TypeMarquee } from '../../Kinetic'
import WritingPortfolioPreview from '../../projects/WritingPortfolioPreview'
import { featuredContentWritingSamples } from '../../../data/writingWork'
import ServiceSubServices from '../ServiceSubServices'

const marqueeItems = [
  'SEO & Blog Writing',
  'Website Content',
  'Landing Page Copy',
  'Product Descriptions',
  'Sales Copywriting',
  'Email Copywriting',
  'Case Studies',
  'Rewriting & Refresh',
  'Content Strategy',
]

export default function ContentWritingService({ service }) {
  return (
    <main className="service-page bg-[#09090B] text-[#FAFAFA] min-h-screen">
      <Hero />
      <TypeMarquee items={marqueeItems} slow />
      <WritingPortfolioPreview
        type="content"
        items={featuredContentWritingSamples}
        title="Content writing portfolio."
        description="Selected SEO blogs, website copy, landing pages, product copy, sales ads, and content strategies delivered for real clients."
        archiveHref="/projects#writing-work"
        archiveLabel="Browse All Writing Samples"
      />
      <Overview />
      <ServiceSubServices service={service} />
      <Offerings />
      <ContentJobs />
      <SeoWriting />
      <VsCopywriting />
      <WhatGoodContentDoes />
      <WhoFor />
      <Process />
      <WhyChoose />
      <Pricing />
      <Timeline />
      <QualityStandard />
      <ServiceAreas />
      <FAQ service={service} />
      <CTA />
    </main>
  )
}

export { Hero, Overview, Offerings, Process, WhyChoose, Pricing, FAQ, CTA }
