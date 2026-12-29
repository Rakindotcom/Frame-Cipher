import Hero from './Hero'
import Overview from './Overview'
import YouTubePortfolioProof from './YouTubePortfolioProof'
import VideoPortfolioPreview from '../../../projects/VideoPortfolioPreview'
import Offerings from './Offerings'
import Discoverability from './Discoverability'
import Formats from './Formats'
import LongTerm from './LongTerm'
import Outcomes from './Outcomes'
import WhoFor from './WhoFor'
import VsAds from './VsAds'
import Process from './Process'
import WhyChoose from './WhyChoose'
import Pricing from './Pricing'
import Timeline from './Timeline'
import Guarantee from './Guarantee'
import ServiceAreas from './ServiceAreas'
import FAQ from './FAQ'
import CTA from './CTA'
import { TypeMarquee } from '../../../Kinetic'

const marqueeItems = [
  'Channel Strategy',
  'Long-Form Production',
  'YouTube SEO',
  'Thumbnails & Titles',
  'YouTube Shorts',
  'Publishing',
  'Community Management',
  'Analytics',
]

export default function SocialMediaManagementYoutubeManagementService({ service }) {
  return (
    <main className="service-page min-h-screen bg-[#09090B] text-[#FAFAFA] selection:bg-purple-600/30 selection:text-white">
      <Hero />
      <TypeMarquee items={marqueeItems} slow />
      <Overview />
      <YouTubePortfolioProof />
      <VideoPortfolioPreview
        category="long-form"
        limit={4}
        title="YouTube & Long-Form Video Portfolio"
        description="Watch long-form episodes, executive interviews, and brand films produced and packaged for YouTube."
        buttonText="View Full Video Archive"
        buttonHref="/projects#video-work"
      />
      <Offerings />
      <Discoverability />
      <Formats />
      <LongTerm />
      <Outcomes />
      <WhoFor />
      <VsAds />
      <Process />
      <WhyChoose />
      <Pricing />
      <Timeline />
      <Guarantee />
      <ServiceAreas />
      <FAQ service={service} />
      <CTA />
    </main>
  )
}

export {
  Hero,
  Overview,
  Offerings,
  Discoverability,
  Formats,
  LongTerm,
  Outcomes,
  WhoFor,
  VsAds,
  Process,
  WhyChoose,
  Pricing,
  Timeline,
  Guarantee,
  ServiceAreas,
  FAQ,
  CTA,
}
