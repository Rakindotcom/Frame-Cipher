'use client'

import React from 'react'
import {
  Briefcase,
  ShoppingBag,
  Building2,
  Cpu,
  TrendingUp,
  Landmark,
  Globe,
  Check,
} from 'lucide-react'

const audiences = [
  {
    title: 'Service Businesses',
    icon: Briefcase,
    paragraphs: [
      'We write website content that explains services, communicates value, addresses customer concerns, and guides visitors toward inquiries, consultations, bookings, or quotes.',
    ],
  },
  {
    title: 'Ecommerce & Product Brands',
    icon: ShoppingBag,
    paragraphs: [
      'Website content can support category pages, product education, brand positioning, buying guidance, and other parts of the customer journey.',
    ],
  },
  {
    title: 'B2B & Professional Services',
    icon: Building2,
    paragraphs: [
      'B2B websites often need more than a list of services.',
      'Content may need to explain expertise, processes, outcomes, industries served, differentiators, and the business case for working together.',
    ],
  },
  {
    title: 'SaaS & Technology Companies',
    icon: Cpu,
    paragraphs: [
      'Technology businesses often need help explaining complex products without overwhelming the visitor.',
    ],
    listHeading: 'We can structure content around:',
    items: [
      'Product value',
      'Use cases',
      'Features and benefits',
      'Industries',
      'Integrations',
      'Processes',
      'Common questions',
      'Conversion paths',
    ],
  },
  {
    title: 'Startups & Growing Businesses',
    icon: TrendingUp,
    paragraphs: [
      'Startups often change their positioning as their product, audience, and market develop.',
      'Website content can be structured to communicate the current offer clearly while creating a foundation for future expansion.',
    ],
  },
  {
    title: 'Established & Corporate Websites',
    icon: Landmark,
    paragraphs: [
      'Larger websites often need consistency across multiple services, departments, products, teams, and markets.',
      'We can support structured content projects where cross-page messaging and terminology need to remain consistent.',
    ],
  },
  {
    title: 'International Businesses',
    icon: Globe,
    paragraphs: [
      'We support businesses targeting international audiences and adapt website content to the intended market, audience, terminology, and communication expectations.',
    ],
  },
]

export default function WhoFor() {
  return (
    <section
      id="who-for"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Website Content for Different Business Types
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {audiences.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <div className="mt-3 space-y-2.5 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {item.items && (
                    <div className="mt-4">
                      <p className="font-mono text-xs text-zinc-400">{item.listHeading}</p>
                      <ul className="mt-2.5 grid grid-cols-2 gap-1.5 border-t border-white/[0.06] pt-3">
                        {item.items.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-1.5 text-xs text-zinc-200">
                            <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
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
