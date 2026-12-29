'use client'

import React from 'react'
import {
  Check,
  Briefcase,
  Cpu,
  Award,
  ShoppingBag,
  Wrench,
  TrendingUp,
} from 'lucide-react'

const caseStudyTypes = [
  {
    num: '01',
    icon: Briefcase,
    title: 'B2B Service Case Studies',
    description:
      'Show how your professional service helped another business solve a specific problem or achieve a measurable result. These can work well for agencies, consultants, professional service providers, and other B2B businesses.',
  },
  {
    num: '02',
    icon: Cpu,
    title: 'SaaS & Technology Case Studies',
    description:
      'Explain how a software product or technology solution was adopted, implemented, and used to achieve a business outcome. We can simplify technical information without removing the details that matter to technical or business buyers.',
  },
  {
    num: '03',
    icon: Award,
    title: 'Product & Customer Success Stories',
    description:
      'Show how a customer used your product to address a specific need and what changed after adoption. These stories can support product pages, sales conversations, campaigns, and customer marketing.',
  },
  {
    num: '04',
    icon: ShoppingBag,
    title: 'Ecommerce & Growth Case Studies',
    description:
      "Document measurable changes related to ecommerce performance, marketing, conversion, customer acquisition, operations, or revenue. The narrative stays focused on the customer's actual situation and available evidence.",
  },
  {
    num: '05',
    icon: Wrench,
    title: 'Technical & Implementation Case Studies',
    description:
      'Useful for businesses selling complex solutions where prospects need to understand how the implementation actually worked.',
    lead: 'These case studies can cover:',
    items: [
      'Implementation challenges',
      'Integration work',
      'Technical decisions',
      'Process changes',
      'Performance improvements',
      'Adoption',
      'Operational outcomes',
    ],
  },
  {
    num: '06',
    icon: TrendingUp,
    title: 'ROI & Business Transformation Case Studies',
    description:
      'For higher-consideration purchases, prospects often need to understand business impact. These case studies focus on measurable outcomes such as efficiency, cost savings, revenue contribution, productivity, growth, or other relevant performance indicators.',
  },
]

export default function TypesOfCaseStudies() {
  return (
    <section
      id="types"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Types of Case Studies We Write
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Different businesses need different kinds of proof. Our case study writing can
            be structured around the type of customer, solution, or outcome you need to
            communicate.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caseStudyTypes.map((type) => {
            const Icon = type.icon
            return (
              <article
                key={type.num}
                className="group relative flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {type.num}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
                  {type.title}
                </h3>

                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                  {type.description}
                </p>

                {type.items && (
                  <div className="mt-5 border-t border-white/[0.06] pt-4">
                    <p className="text-xs font-medium text-white mb-2.5">
                      {type.lead}
                    </p>
                    <ul className="space-y-2">
                      {type.items.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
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
