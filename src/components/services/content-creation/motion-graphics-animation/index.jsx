import Hero from './Hero'
import FormatComparison from './FormatComparison'
import Offerings from './Offerings'
import ApproachComparison from './ApproachComparison'
import Deliverables from './Deliverables'
import Process from './Process'
import WhyChoose from './WhyChoose'
import Pricing from './Pricing'
import Commitment from './Commitment'
import FAQ from './FAQ'
import CTA from './CTA'
import VideoPortfolioPreview from '../../../projects/VideoPortfolioPreview'

export default function ContentCreationMotionGraphicsService({ service }) {
  return (
    <main className="service-page min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Hero service={service} />
      <FormatComparison service={service} />
      <Offerings service={service} />
      <ApproachComparison service={service} />
      <Deliverables service={service} />
      <Process service={service} />
      <WhyChoose service={service} />
      <VideoPortfolioPreview
        category="short"
        limit={4}
        title="Selected Motion Graphics & Animation Work"
        description="Explore Framecipher's motion graphics, kinetic typography, commercial animations, and animated brand visuals produced in-house."
        buttonText="View Our Motion Graphics Portfolio"
        buttonHref="/projects#short-video-work"
      />
      <Pricing service={service} />
      <Commitment service={service} />
      <FAQ service={service} />
      <CTA service={service} />
    </main>
  )
}

export {
  Hero,
  FormatComparison,
  Offerings,
  ApproachComparison,
  Deliverables,
  Process,
  WhyChoose,
  Pricing,
  Commitment,
  FAQ,
  CTA,
}
