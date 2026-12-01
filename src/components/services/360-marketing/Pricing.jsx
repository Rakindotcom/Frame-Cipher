'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const tiers = [
  {
    name: 'Growth Foundation Sprint',
    eyebrow: 'One-Time / 30-Day Turnaround',
    badge: 'Diagnostic & Build',
    description:
      'Ideal for brands needing a complete strategic diagnostic, tracking repair, offer restructuring, and initial high-converting asset setup before scaling paid budgets.',
    features: [
      'Comprehensive 360-degree marketing & ad audit',
      'Meta Conversions API (CAPI) & GA4 server-side setup',
      '1 Custom high-converting Next.js landing page build',
      'Core brand positioning, offer & messaging blueprint',
      '5 Scripted short-form video reels or commercial ad creatives',
      'Full 90-day multi-channel roadmap for your team',
    ],
    cta: 'Book a Foundation Sprint',
    popular: false,
  },
  {
    name: 'Full 360 Growth Retainer',
    eyebrow: 'Ongoing Growth Partnership',
    badge: 'Most Popular',
    description:
      'Our flagship end-to-end marketing department replacement. We handle all creative production, paid ads, SEO, landing pages, and CRM optimization every single month.',
    features: [
      'Complete creative media: 12-16 video reels & motion ads monthly',
      'Full-funnel paid ad management across Meta, Google & YouTube',
      'Ongoing technical SEO, local search & keyword clustering',
      'Monthly dedicated landing page builds & continuous CRO testing',
      'WhatsApp & email lifecycle marketing automations',
      'Bi-weekly strategic executive growth calls + dedicated Slack channel',
      '24/7 Live Looker Studio business intelligence dashboard',
    ],
    cta: 'Apply for 360 Retainer',
    popular: true,
  },
  {
    name: 'Enterprise Market Transformation',
    eyebrow: 'Custom Scope / High Volume',
    badge: 'Enterprise',
    description:
      'For established enterprise brands, international exporters, and high-volume operations requiring dedicated video crews, custom app architecture, and multi-region media buying.',
    features: [
      'Dedicated on-site cinema video production & studio shoots',
      'Multi-million budget media buying across Bangladesh, UK, USA & UAE',
      'Custom software/mobile app integrations & advanced BI pipeline',
      'Account-Based Marketing (ABM) for high-ticket enterprise contracts',
      'Dedicated senior strategist, art director & technical lead',
      'Custom SLAs and priority on-demand engineering support',
    ],
    cta: 'Request Enterprise Brief',
    popular: false,
  },
]

export default function Pricing() {
  const resolvedPackages = tiers
  return (
    <UnifiedPricingSection
      title="Predictable, Transparent Collaboration Tiers."
      description="No surprise bills, no bloated markups, and no hourly nickel-and-diming. Choose the partnership model that matches your growth ambitions."
      packages={resolvedPackages}
    />
  )
}
