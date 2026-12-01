'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: "Single Graphic",
    price: "৳1,000",
    unit: "per graphic",
    badge: "Tier 01",
    popular: false,
    bestFor: "Occasional or standalone design needs",
    summary: "One platform-formatted feed or Story graphic designed around your content and brand cues.",
    whatsIncluded: [
      "1 custom platform-formatted feed or Story graphic",
      "Layout crafted around your supplied copy",
      "Strict safe-zone & crop compliance check",
      "Brand font, color, and motif alignment",
      "High-resolution WebP / PNG / JPG export",
      "One round of revisions included"
    ]
  },
  {
    name: "Carousel Package",
    price: "৳4,000",
    unit: "per carousel",
    badge: "Most Popular",
    popular: true,
    bestFor: "Educational, promotional, or storytelling",
    summary: "Full multi-slide carousel sequence engineered to earn the swipe from hook to conversion CTA.",
    whatsIncluded: [
      "Full carousel sequence design (up to 8 slides)",
      "High-CTR opening hook & swipe prompt",
      "Visual continuity & seamless slide progression",
      "Dedicated closing slide with decisive CTA",
      "Square (1:1) or portrait (4:5) vertical exports",
      "One round of revisions included"
    ]
  },
  {
    name: "Template System",
    price: "৳12,000",
    unit: "one-time",
    badge: "System Tier",
    popular: false,
    bestFor: "Teams managing recurring content internally",
    summary: "Modular, editable master template suite built for fast internal weekly social production.",
    whatsIncluded: [
      "3 to 5 reusable, editable master templates",
      "Covers quotes, educational tips, and promos",
      "Delivered in Figma or Canva editable format",
      "Locked background branding & editable text fields",
      "Font, color, and spacing guidelines handoff",
      "One round of revisions included"
    ]
  },
  {
    name: "Monthly Graphics Retainer",
    price: "৳20,000",
    unit: "per month",
    badge: "Retainer Tier",
    popular: false,
    bestFor: "Businesses needing regular creative support",
    summary: "Dedicated ongoing monthly production capacity with structured turnaround schedules.",
    whatsIncluded: [
      "Ongoing graphic production at agreed monthly volume",
      "Flexible mix of feed posts, Stories & carousels",
      "Dedicated turnaround queue & delivery schedule",
      "Cross-platform aspect ratio resizing included",
      "Direct designer collaboration channel",
      "Continuous brand consistency governance"
    ]
  }
]

export default function Pricing() {
  const resolvedPackages = packages
  return (
    <UnifiedPricingSection
      title="Social Media Graphics Pricing in Bangladesh"
      description="Pricing depends on graphic volume, format, content complexity, platform adaptations, template requirements, and production frequency."
      packages={resolvedPackages}
    />
  )
}
