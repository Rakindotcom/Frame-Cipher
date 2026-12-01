'use client'

import React from 'react'
import { Check, Building, Briefcase, Globe, Cpu, UserCheck } from 'lucide-react'

const audiences = [
  {
    title: 'B2B SaaS & Technology Companies',
    icon: Cpu,
    body: [
      'LinkedIn can support SaaS and technology companies targeting specific business types, professional roles, technical stakeholders, and decision-makers.',
    ],
    bullets: [
      'Demo requests',
      'Enterprise enquiries',
      'Product education',
      'Webinar registrations',
      'Content downloads',
      'Account-based campaigns',
    ],
  },
  {
    title: 'Professional Services',
    icon: Briefcase,
    body: [
      'Consulting firms, agencies, technology providers, financial services, legal businesses, and other professional services can use LinkedIn to reach relevant professional audiences.',
    ],
    bullets: [
      'Business problems',
      'Expertise',
      'Thought leadership',
      'Industry-specific content',
      'Consultation offers',
      'High-value enquiries',
    ],
  },
  {
    title: 'Enterprise & Account-Based Sales',
    icon: Building,
    body: [
      'Businesses selling to a defined list of high-value companies can use LinkedIn to reach multiple stakeholders within those organizations.',
    ],
    bullets: [
      'Named-account targeting',
      'Job functions',
      'Seniority',
      'Industry',
      'Company size',
      'Retargeting',
      'Sales outreach',
    ],
    tail: 'The objective is to support an account-level sales strategy rather than generate disconnected individual leads.',
  },
  {
    title: 'B2B Lead Generation Businesses',
    icon: UserCheck,
    body: [
      'LinkedIn can support businesses that need a consistent flow of professional leads for their sales teams.',
    ],
    bullets: [
      'Business services',
      'Software',
      'Consulting',
      'Agencies',
      'Training',
      'Technology',
      'Enterprise solutions',
    ],
    tail: 'The right strategy depends on customer value, audience availability, sales cycle, qualification process, and sales capacity.',
  },
  {
    title: 'Businesses Selling to International B2B Markets',
    icon: Globe,
    body: [
      'LinkedIn can be useful for businesses expanding into international markets where professional audiences can be clearly defined.',
    ],
    bullets: [
      'Country',
      'Industry',
      'Company type',
      'Job function',
      'Seniority',
      'Buying behavior',
      'Local competition',
      'Sales cycle',
      'Market-specific offers',
    ],
  },
]

export default function WhoFor() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Who LinkedIn Ads Management Is For.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            The right ICP, campaign format, and measurement approach depends on the B2B sales process behind the account.
          </p>
        </div>

        {/* 3-Column Modality B Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {audiences.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>

                  <div className="space-y-2 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  {item.bullets?.length > 0 && (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 border-t border-white/[0.06] pt-3">
                      {item.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                          <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                          <span className="leading-snug">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
