'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    tier: 'Tier 01',
    name: 'Starter Video',
    price: '৳15,000',
    period: '/video',
    bestFor: 'Talking-head, presenter, simple educational videos',
    volume: '1 video',
    ctaText: 'Start a Video',
    popular: false,
    deliverables: [
      '1 Long-form YouTube video',
      'Outline & basic pre-production planning',
      'Basic outline scripting support',
      'Standard single-camera 4K setup',
      'Studio audio & broadcast lighting included',
      'Basic supporting B-roll capture',
      'Long-form retention editing & dialogue cuts',
      'Basic on-screen graphics & lower-thirds',
      '1 Custom high-CTR YouTube thumbnail',
      'Revisions included',
      'Short-form cutdowns optional'
    ]
  },
  {
    tier: 'Tier 02',
    name: 'Professional Video',
    price: '৳25,000',
    period: '/video',
    bestFor: 'Interviews, founder videos, documentary-style content',
    volume: '1 video',
    ctaText: 'Request a Quote',
    popular: true,
    deliverables: [
      '1 High-production YouTube video',
      'Detailed planning, visual treatment & shot list',
      'Full script or structured talking points',
      'Advanced / multi-camera 4K cinema setup',
      'Professional gaffer lighting & wireless audio',
      'Extended B-roll, lifestyle & workplace footage',
      'Advanced long-form edit with pacing refinement',
      'Custom motion graphics & lower-thirds',
      '1 High-impact thumbnail with dedicated shoot',
      'Revisions included',
      'Short-form cutdowns optional'
    ]
  },
  {
    tier: 'Tier 03',
    name: 'Monthly Production',
    price: '৳55,000',
    period: '/month',
    bestFor: 'Businesses producing consistent monthly YouTube content',
    volume: '4 videos/month',
    ctaText: 'Plan Monthly Production',
    popular: false,
    deliverables: [
      '4 Long-form YouTube videos per month',
      'Content calendar planning for batch production',
      'Scripts or structured outlines for each video',
      'Scheduled batch filming sessions',
      'Professional audio & cinema lighting included',
      'Comprehensive B-roll library integration',
      'Long-form editing for all 4 videos',
      'Custom graphics & branded templates',
      '4 High-CTR custom YouTube thumbnails',
      'Revisions included on all videos',
      'Short-form cutdowns available as add-on'
    ]
  }
]

export default function Pricing() {
  const resolvedPackages = packages
  return (
    <UnifiedPricingSection
      title="YouTube Video Production Pricing in Bangladesh"
      description="YouTube production pricing depends on format, runtime, filming days, locations, crew, equipment, scripting, and editing complexity. Recurring monthly production is structured around batch efficiency."
      packages={resolvedPackages}
    />
  )
}
