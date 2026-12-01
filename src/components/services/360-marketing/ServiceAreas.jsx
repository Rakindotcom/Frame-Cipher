'use client'

import UnifiedServiceAreasSection from '@/components/shared/UnifiedServiceAreasSection'

const areas = [
  {
    region: 'Dhaka City Prime Hubs',
    scope: 'Gulshan, Banani, Uttara, Dhanmondi, Mohakhali, Mirpur, Motijheel, Bashundhara',
    description:
      'We understand the specific buying psychology, linguistic nuances, and consumer behavior of Dhaka shoppers, including cash-on-delivery preferences, WhatsApp inquiry urgency, and high-frequency Facebook browsing.',
  },
  {
    region: 'Nationwide Bangladesh Expansion',
    scope: 'Chittagong, Sylhet, Rajshahi, Khulna, Gazipur, Narayanganj & Greater Divisions',
    description:
      'Scaling consumer brands beyond the capital with localized regional targeting, courier tracking integrations, Bengali vernacular ad copy, and mobile-optimized checkout funnels.',
  },
  {
    region: 'NRB Diaspora & Cross-Border Export',
    scope: 'United Arab Emirates (Dubai), United Kingdom (London), USA, Canada, Australia',
    description:
      'Helping Bangladeshi manufacturers, real estate developers, and IT service exporters capture lucrative remittance capital and international clients with global payment gateways and compliant ad targeting.',
  },
]

export default function ServiceAreas() {
  return (
    <UnifiedServiceAreasSection
      title="Built for Bangladesh Realities & Global Ambition."
      description="Headquartered in Dhaka (Ecb Chattar, Matikata), Frame Cipher combines deep on-the-ground local market intelligence with global digital advertising standards."
      areas={areas}
    />
  )
}
