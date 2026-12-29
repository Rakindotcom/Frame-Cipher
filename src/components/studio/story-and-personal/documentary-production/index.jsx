import Hero from './Hero'
import AtGlance from './AtGlance'
import TypesOfFilms from './TypesOfFilms'
import Offerings from './Offerings'
import Process from './Process'
import Pricing from './Pricing'
import PlanningGuide from './PlanningGuide'
import FAQ from './FAQ'
import RelatedServices from './RelatedServices'
import StudioExtendedSections from '../../StudioExtendedSections'
import { getStudioExtended } from '../../../../data/studioExtended'
import CTA from './CTA'
import { TypeMarquee } from '../../../Kinetic'
import VideoPortfolioPreview from '../../../projects/VideoPortfolioPreview'
import WritingPortfolioPreview from '../../../projects/WritingPortfolioPreview'

import StudioBookingForm from '../../StudioBookingForm'

const marqueeItems = [
  "Acoustic Soundstage",
  "Cinema 4K Optics",
  "Ceiling Lighting Grid",
  "DaVinci Resolve Suite",
  "Multi-Ratio Architecture",
  "Matikata ECB Chattar",
  "In-House Production Team",
  "Fast Turnaround Delivery"
]

export default function DocumentaryProductionService({ service }) {
  return (
    <main className="service-page bg-[#09090B] text-white min-h-screen">
      <Hero service={service} />
      <TypeMarquee items={marqueeItems} slow />

      <VideoPortfolioPreview
        category="documentary"
        title="Documentary Film Portfolio"
        description="Brand documentaries and story-led films that capture heritage, operations, and human perspective."
        buttonText="Explore Film Work →"
        buttonHref="/projects#long-video-work"
      />

      <WritingPortfolioPreview
        type="video"
        category="Documentary & YouTube"
        title="Documentary Script Portfolio"
        description="Long-form documentary narratives written and structured for YouTube and story-led productions."
        archiveHref="/projects#writing-work"
        archiveLabel="Browse Script Archive"
      />

      <AtGlance />
      <TypesOfFilms />
      <Offerings service={service} />
      <Process service={service} />
      <Pricing service={service} />
      <PlanningGuide />
      <StudioExtendedSections data={getStudioExtended('documentary-production')} />
      <FAQ service={service} />
      <RelatedServices />
      <CTA service={service} />
      <div id="booking">
        <StudioBookingForm defaultService="Documentary & Milestone Story Production" />
      </div>
    </main>
  )
}

export {
  Hero,
  AtGlance,
  TypesOfFilms,
  Offerings,
  Process,
  Pricing,
  PlanningGuide,
  FAQ,
  RelatedServices,
  CTA
}
