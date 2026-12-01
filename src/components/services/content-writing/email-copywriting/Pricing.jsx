'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: 'Single Campaign',
    price: '৳6,000',
    for: 'One-time campaigns',
    scope:
      'One promotional or announcement email, subject line, preview text, CTA, and one revision round',
    timeline: 'About 2 to 3 business days',
    cta: 'Request a Campaign Quote',
  },
  {
    name: 'Welcome Sequence',
    price: '৳15,000',
    for: 'New subscriber or customer onboarding',
    scope: '3 to 5 emails, sequence strategy, subject lines, preview text and one revision round',
    timeline: 'About 5 to 7 business days',
    cta: 'Request a Welcome Sequence Quote',
  },
  {
    name: 'Nurture Sequence',
    price: '৳20,000',
    for: 'Lead nurture and lifecycle communication',
    scope: '5 to 8 emails, sequence strategy, subject lines, CTAs and one revision round',
    timeline: 'About 7 to 10 business days',
    cta: 'Request a Nurture Quote',
  },
  {
    name: 'Ongoing Email Support',
    price: '৳25,000/month',
    for: 'Businesses running an active email program',
    scope: 'Multiple agreed campaigns or sequences, copy variants and ongoing refinement',
    timeline: 'Ongoing monthly scope',
    tag: 'Monthly',
    cta: 'Discuss Ongoing Support',
  },
]

export default function Pricing() {
  const resolvedPackages = packages
  return (
    <UnifiedPricingSection
      title="Email Copywriting Pricing"
      description="Pricing depends on the number of emails, sequence length, research requirements, campaign complexity, and revision scope."
      packages={resolvedPackages}
    />
  )
}
