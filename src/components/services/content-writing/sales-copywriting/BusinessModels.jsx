'use client'

import React from 'react'
import {
  Building2,
  ShoppingBag,
  Cpu,
  Award,
  Rocket,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const models = [
  {
    title: 'B2B & Professional Services',
    icon: Building2,
    intro: 'B2B buyers often need more information before committing. Sales copy can help explain the business problem, solution, commercial value, proof, implementation process, and next step.',
    listHeading: 'This can support:',
    items: [
      'Service firms',
      'Agencies',
      'Consultants',
      'Technology companies',
      'Professional services',
      'Enterprise solutions',
    ],
  },
  {
    title: 'Ecommerce & Product Offers',
    icon: ShoppingBag,
    intro: 'Ecommerce sales copy needs to communicate value quickly while supporting the product decision.',
    listHeading: 'Depending on the offer, this can include:',
    items: [
      'Product benefits',
      'Offer framing',
      'Promotional messaging',
      'Bundle positioning',
      'Buyer objections',
      'Trust messaging',
      'Sales-page copy',
      'Campaign-specific copy',
    ],
    closing: 'Product descriptions remain a separate specialist service when the requirement is catalog-scale product content.',
    href: '/services/content-writing/product-descriptions',
    cta: 'Explore Product Description Writing',
  },
  {
    title: 'SaaS & Digital Products',
    icon: Cpu,
    intro: 'Software and digital products can be difficult to explain without overwhelming the buyer.',
    listHeading: 'Sales copy can simplify:',
    items: [
      'The problem',
      'Product value',
      'Key capabilities',
      'Use cases',
      'Differentiation',
      'Pricing context',
      'Objections',
      'Demo or trial CTA',
    ],
    closing: 'The copy should explain what the product helps the buyer accomplish, not simply repeat a feature list.',
  },
  {
    title: 'High-Ticket & Considered Purchases',
    icon: Award,
    intro: 'Higher-consideration purchases often involve more questions, more risk, and more stakeholders. Sales copy can support the decision by giving prospects enough context to understand the offer before a call, consultation, proposal, or purchase.',
  },
  {
    title: 'Startups & New Offers',
    icon: Rocket,
    intro: 'New offers often have an additional messaging problem. The market may not immediately understand what the product is, who it is for, or why it exists.',
    listHeading: 'Sales copy can help establish:',
    items: [
      'The category or problem',
      'The target customer',
      'The value proposition',
      'The differentiation',
      'The offer',
      'The proof available',
      'The next step',
    ],
  },
]

export default function BusinessModels() {
  return (
    <section
      id="business-models"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Sales Copywriting for Different Business Models
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {models.map((item, idx) => {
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

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.intro}
                  </p>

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

                  {item.closing && (
                    <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs sm:text-sm text-zinc-300">
                      {item.closing}
                    </p>
                  )}
                </div>

                {item.href && (
                  <div className="mt-6 border-t border-white/[0.06] pt-4">
                    <PosterButton href={item.href} variant="outline">
                      {item.cta}
                    </PosterButton>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
