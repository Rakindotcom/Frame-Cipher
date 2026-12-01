'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: 'Logo Animation / Brand Sting',
    price: '৳8,000+',
    period: 'starting',
    bestFor: 'Brand and video identity, intro/outro stings',
    scope: 'Short branded reveal, intro, or outro',
    popular: false,
    deliverables: [
      'Short branded reveal, intro, or outro',
      'Custom motion design based on vector logo',
      'Transparent alpha channel export (ProRes 4444)',
      'Web-ready MP4 exports (16:9 & square)',
      'Sound effects and sonic branding integration',
      'Included revisions'
    ]
  },
  {
    name: 'Social Motion Creative',
    price: '৳15,000+',
    period: 'starting',
    bestFor: 'Social and campaign content, paid ads',
    scope: 'Short motion graphic with text, graphics, and sound',
    popular: false,
    deliverables: [
      'Short motion graphic (15 to 30s) with text & sound',
      'Kinetic typography and graphic motion',
      'Vertical (9:16) and feed (1:1) formatted cuts',
      'Royalty-free background music and audio sync',
      'Clear call to action integration',
      'Included revisions'
    ]
  },
  {
    name: 'Explainer Animation',
    price: '৳30,000+*',
    period: 'starting',
    bestFor: 'Products, services, SaaS & internal processes',
    scope: 'Script, storyboard, visual design, animation and sound',
    popular: true,
    deliverables: [
      'Full scriptwriting, storyboard & style frames',
      'Custom visual design & 2D motion graphics',
      'Professional voice-over coordination',
      'Sound design, sound effects & licensed music',
      '16:9 master plus social cutdown options',
      'Structured milestone revision rounds'
    ]
  },
  {
    name: 'Data / Infographic Animation',
    price: '৳15,000+',
    period: 'starting',
    bestFor: 'Reports, presentations and campaigns',
    scope: 'Animated charts, statistics or visual comparisons',
    popular: false,
    deliverables: [
      'Animated charts, statistics, or visual comparisons',
      'Custom branded visual hierarchy and layouts',
      'Sequential data reveals for easy comprehension',
      'High-resolution exports for presentations and web',
      'Clean audio cues and motion effects',
      'Included revisions'
    ]
  },
  {
    name: '3D Product Animation',
    price: '৳40,000+*',
    period: 'starting',
    bestFor: 'Product visualization, hardware, technical mechanisms',
    scope: '3D modeling, animation and rendering based on complexity',
    popular: false,
    deliverables: [
      '3D modeling, texturing, and photorealistic lighting',
      '360-degree product rotations and camera sweeps',
      'Internal feature exploded views and walkthroughs',
      'High-resolution 4K render exports',
      'Cinema-grade sound design and mixing',
      'Milestone review checkpoints'
    ]
  }
]

export default function Pricing() {
  const resolvedPackages = packages
  return (
    <UnifiedPricingSection
      title="Motion Graphics & Animation Pricing in Bangladesh"
      description="Animation pricing depends on duration, visual complexity, animation style, number of scenes, illustration or 3D requirements, sound, voice-over, revisions, and final formats."
      packages={resolvedPackages}
    />
  )
}
