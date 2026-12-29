'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: 'Starter Video',
    price: '৳15,000/video',
    tag: '1 Video',
    description: 'Talking-head, presenter, and simple educational YouTube videos.',
    suitableFor: 'Single videos · Talking-head, presenter & simple educational videos',
    ctaLabel: 'Start a Video',
    features: [
      'Outline & basic pre-production planning',
      'Basic outline scripting',
      'Standard filming setup with audio & lighting',
      'Basic B-roll & graphics',
      'Long-form edit with revisions included',
      '1 custom thumbnail included (short-form cutdowns optional)',
    ],
  },
  {
    name: 'Professional Video',
    price: '৳25,000/video',
    tag: '1 Video',
    isPopular: true,
    description: 'Interviews, founder videos, and documentary-style YouTube content.',
    suitableFor: 'Higher-production projects · Interviews, founder & documentary videos',
    ctaLabel: 'Request a Quote',
    features: [
      'Detailed pre-production planning & shot list',
      'Full script or structured talking points',
      'Advanced / multi-camera setup with audio & lighting',
      'Extended B-roll & custom graphics',
      'Advanced long-form edit with revisions included',
      '1 custom thumbnail included (short-form cutdowns optional)',
    ],
  },
  {
    name: 'Monthly Production',
    price: '৳55,000/month',
    tag: '4 Videos / Month',
    description: 'Businesses producing recurring YouTube content every month.',
    suitableFor: 'Recurring YouTube content · 4 videos/month',
    ctaLabel: 'Plan Monthly Production',
    features: [
      'Content planning for batch production (4 videos/month)',
      'Scripts or outlines for each video',
      'Batch filming where suitable with audio, lighting & B-roll',
      'Long-form editing for all 4 videos + custom graphics where required',
      '4 custom thumbnails & revisions included',
      'Short-form cutdowns available as add-on',
    ],
  },
]

export default function Pricing() {
  return (
    <UnifiedPricingSection
      title="YouTube Video Production Pricing in Bangladesh"
      description="YouTube production pricing depends on the format, runtime, filming days, locations, equipment, crew, scripting requirements, editing complexity, and number of deliverables."
      packages={packages}
    />
  )
}
