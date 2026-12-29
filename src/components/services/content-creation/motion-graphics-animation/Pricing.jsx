'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: 'Logo Animation / Brand Sting',
    price: '৳8,000+',
    tag: 'Brand Identity',
    description: 'Short branded reveal, intro, or outro for videos and presentations.',
    suitableFor: 'Brand and video identity',
    features: [
      'Custom logo reveal, intro, or outro animation',
      'Aligned to your brand typography and color system',
      'Subtle sound sting and audio polish',
      'High-resolution MP4 + transparent-background export',
    ],
  },
  {
    name: 'Social Motion & Data Animation',
    price: '৳15,000+',
    tag: 'Social & Data',
    description: 'Short motion graphics, kinetic typography, or animated charts and infographics.',
    suitableFor: 'Social, campaign content, reports & presentations',
    features: [
      'Short motion graphic with text, graphics, and sound',
      'Animated charts, statistics, or visual comparisons',
      'Formatted for 9:16, 1:1, or 16:9 placements',
      'Agreed revision rounds before final delivery',
    ],
  },
  {
    name: 'Explainer Animation',
    price: '৳30,000+',
    tag: 'Most Popular',
    isPopular: true,
    description: 'Full 2D explainer, SaaS UI walkthrough, or process animation.',
    suitableFor: 'Products, services and processes',
    features: [
      'Script refinement, storyboard, and style frames',
      'Custom visual design, UI or 2D motion animation',
      'Voice-over coordination, SFX & music bed',
      'Master export + optional social cutdowns',
    ],
  },
  {
    name: '3D Product Animation',
    price: '৳40,000+',
    tag: '3D & Hybrid',
    description: '3D modeling, product visualization, and realistic rendering based on complexity.',
    suitableFor: 'Product visualization and technical demos',
    features: [
      '3D modeling, lighting, and material setup',
      'Camera walkthroughs and feature visualization',
      'Hybrid 2D/3D callouts where required',
      'Final high-resolution render exports',
    ],
  },
]

export default function Pricing() {
  return (
    <UnifiedPricingSection
      title="Motion Graphics & Animation Pricing in Bangladesh"
      description="Animation pricing depends on duration, visual complexity, animation style, number of scenes, illustration or 3D requirements, sound, voice-over, revisions, and final formats. Final pricing is confirmed after reviewing the script, duration, visual style, and delivery formats."
      packages={packages}
    />
  )
}
