import Hero from './Hero'
import FacebookPortfolioProof from './FacebookPortfolioProof'
import Overview from './Overview'
import Offerings from './Offerings'
import Groups from './Groups'
import WhyMatters from './WhyMatters'
import WhoFor from './WhoFor'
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
  'Facebook Page Optimization',
  'Content Strategy & Creation',
  'Reels, Stories & Feed',
  'Messenger Workflows',
  'Comment & Review Care',
  'Page Moderation',
  'Monthly Reporting',
]

export default function SocialMediaManagementFacebookService({ service }) {
  return (
    <main className="service-page min-h-screen bg-[#09090B] text-[#FAFAFA] selection:bg-purple-600/30 selection:text-white">
      <Hero />
      <TypeMarquee items={marqueeItems} slow />
      <FacebookPortfolioProof />
      <Overview />
      <Offerings />
      <Groups />
      <WhyMatters />
      <WhoFor />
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
  FacebookPortfolioProof,
  Overview,
  Offerings,
  Groups,
  WhyMatters,
  WhoFor,
  Process,
  WhyChoose,
  Pricing,
  Timeline,
  Guarantee,
  ServiceAreas,
  FAQ,
  CTA,
}
