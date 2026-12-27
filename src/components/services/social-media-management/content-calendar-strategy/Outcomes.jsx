'use client'

import React from 'react'
import {
  ShieldCheck,
  CalendarDays,
  Repeat2,
  Layers,
  MousePointerClick,
  Globe,
  Check,
} from 'lucide-react'

const outcomes = [
  {
    icon: ShieldCheck,
    title: 'Consistent Brand Messaging',
    body: 'Keep important messages, positioning, offers, and campaign information aligned across the platforms your business uses.',
  },
  {
    icon: CalendarDays,
    title: 'Better Campaign Coordination',
    body: 'Plan the supporting content around launches, promotions, events, seasonal opportunities, and other important business dates.',
  },
  {
    icon: Repeat2,
    title: 'More Efficient Content Production',
    body: 'Identify repurposing opportunities early so one strong source asset can support multiple relevant content pieces.',
  },
  {
    icon: Layers,
    title: 'Stronger Content Coverage',
    body: 'Create a more balanced mix of educational, promotional, trust-building, proof-based, community, and product or service content where appropriate.',
  },
  {
    icon: MousePointerClick,
    title: 'Clearer Calls to Action',
    body: 'Give content a relevant next step based on its purpose. Depending on the content, that may include:',
    points: [
      'Reading a resource',
      'Visiting a website',
      'Viewing a product',
      'Requesting a consultation',
      'Watching another video',
      'Sending an enquiry',
      'Making a purchase',
      'Engaging with the brand',
    ],
  },
  {
    icon: Globe,
    title: 'Better Cross-Platform Visibility',
    body: 'Coordinate related content across multiple platforms so audiences have more opportunities to discover your brand, campaigns, products, and expertise.',
  },
]

export default function Outcomes() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What a Strategic Content Calendar Can Help Your Business Achieve
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            A well-structured content calendar is not a guarantee of specific business results. Its role is to create a stronger planning and execution system that supports your wider marketing objectives.
          </p>
        </div>

        {/* Modality B Outcomes Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {outcomes.map((item, index) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>

                  {item.points && item.points.length > 0 && (
                    <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-white/[0.06] pt-4">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs sm:text-sm font-normal text-zinc-200"
                        >
                          <Check
                            className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
