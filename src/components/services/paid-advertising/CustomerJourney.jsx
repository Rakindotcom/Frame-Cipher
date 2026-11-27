'use client'

import React from 'react'
import { Check, Compass, RefreshCw, Target, Users } from 'lucide-react'

const journeyStages = [
  {
    step: '01',
    icon: Compass,
    stageName: 'UPPER FUNNEL',
    title: 'Demand Generation',
    body: 'Some businesses need to create interest before customers begin searching for the solution. Paid social, video, discovery, and other upper-funnel campaigns can introduce the product, service, problem, or value proposition to relevant audiences. The objective is to build qualified attention that can support later conversion activity.',
  },
  {
    step: '02',
    icon: RefreshCw,
    stageName: 'MID FUNNEL',
    title: 'Consideration & Retargeting',
    body: 'People who already know your brand may need more information before they are ready to act. Consideration campaigns can focus on product benefits, proof, comparisons, use cases, offers, testimonials, or other information that helps move the customer forward. Retargeting can then reconnect with people who have already interacted with the business but have not yet converted.',
  },
  {
    step: '03',
    icon: Target,
    stageName: 'LOWER FUNNEL',
    title: 'Lead & Sales Conversion',
    body: 'Conversion campaigns focus on the action that creates measurable business value. Campaign structure, landing pages, tracking, and optimization should all support that specific conversion event.',
    bullets: [
      'A product purchase',
      'Lead submission',
      'Consultation request',
      'Phone call',
      'Appointment',
      'Booking',
      'Application',
      'Trial or software sign-up',
    ],
  },
  {
    step: '04',
    icon: Users,
    stageName: 'POST CONVERSION',
    title: 'Customer Retention',
    body: 'Paid advertising can also support existing customers when the economics and platform capabilities make sense. Retention should be evaluated alongside acquisition so the advertising strategy considers customer lifetime value, not only first-time conversion.',
    bullets: [
      'Repeat purchases',
      'New products',
      'Cross-sells',
      'Upsells',
      'Seasonal offers',
      'Customer-specific promotions',
    ],
  },
]

export default function CustomerJourney() {
  return (
    <section className="border-t border-b border-white/[0.08] bg-[#09090B] py-20 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Paid Advertising Across the Customer Journey.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
            Paid advertising does not have to serve the same purpose at every stage of the customer journey. The channel, message, audience, offer, and measurement approach can all change as the customer moves closer to conversion.
          </p>
        </div>

        {/* Modality 2: Architectural Divided Column Band */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#121214] overflow-hidden grid grid-cols-1 divide-y divide-white/[0.08] md:grid-cols-2 md:divide-y-0 md:divide-x lg:grid-cols-4">
          {journeyStages.map((stage) => {
            const Icon = stage.icon
            return (
              <div
                key={stage.step}
                className="group relative flex flex-col justify-between p-6 transition-colors duration-300 hover:bg-[#18181B] sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Phase {stage.step}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-medium text-white transition-colors duration-200 group-hover:text-purple-400">
                    {stage.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-300 font-normal">
                    {stage.body}
                  </p>

                  {stage.bullets && (
                    <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-4">
                      {stage.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2 text-xs text-zinc-300">
                          <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                          <span className="leading-snug">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-8 border-t border-white/[0.06] pt-3 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-purple-400 font-bold">
                    {stage.stageName}
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">
                    Stage {stage.step}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
