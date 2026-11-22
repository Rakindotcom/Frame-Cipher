'use client'

import React from 'react'
import {
  Store,
  Briefcase,
  Rocket,
  Building2,
  Palette,
  Calendar,
  Users,
  ShoppingBag,
  Database,
} from 'lucide-react'

const businessSolutions = [
  {
    number: '01',
    icon: Store,
    title: 'Small Business Websites',
    description: 'Professional websites for businesses that need a clear online presence, service information, lead capture, and easy content updates.',
  },
  {
    number: '02',
    icon: Briefcase,
    title: 'Service Business Websites',
    description: 'Websites for agencies, consultants, contractors, clinics, professionals, and other service providers that need strong service pages, inquiries, bookings, and calls to action.',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Startup Websites',
    description: 'Flexible websites for startups that need to launch quickly, explain their offer clearly, validate their positioning, and keep managing content as the business grows.',
  },
  {
    number: '04',
    icon: Building2,
    title: 'Corporate & Professional Websites',
    description: 'Structured websites for established businesses that need strong brand presentation, organized content, lead generation, company information, and internal review workflows.',
  },
  {
    number: '05',
    icon: Palette,
    title: 'Portfolio Websites',
    description: 'Visual websites for designers, photographers, architects, agencies, creators, and professionals who need to present projects through a consistent content structure.',
  },
  {
    number: '06',
    icon: Calendar,
    title: 'Booking & Appointment Websites',
    description: 'Websites that connect visitors with appointments, consultations, classes, or other scheduled services through supported Wix booking functionality.',
  },
  {
    number: '07',
    icon: Users,
    title: 'Membership Websites',
    description: 'Wix websites that require controlled member experiences, gated content, profiles, or member-focused interactions where the required functionality fits the platform.',
  },
  {
    number: '08',
    icon: ShoppingBag,
    title: 'Ecommerce Websites',
    description: 'Online stores for businesses that need product catalogs, checkout, payments, orders, and manageable store content within the Wix ecosystem.',
  },
  {
    number: '09',
    icon: Database,
    title: 'Dynamic CMS Websites',
    description: 'Content-driven websites that use structured collections and dynamic pages to publish larger sets of similar content without manually designing every page.',
  },
]

export default function Solutions() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Wix Solutions for Different Business Needs.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Wix can support different website models when the platform matches the business requirements. We tailor the structure, content, functionality, and editing experience around what each business needs.
          </p>
        </div>

        {/* 9 Modality B Solution Cards (Symmetrical 3x3 Matrix) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {businessSolutions.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm font-normal leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
