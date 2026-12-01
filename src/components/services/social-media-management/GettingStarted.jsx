'use client'

import React from 'react'
import {
  PhoneCall,
  Search,
  Compass,
  ShieldCheck,
  Rocket,
  TrendingUp,
} from 'lucide-react'

const startSteps = [
  {
    number: '01',
    title: 'Book Your Free Consultation',
    icon: PhoneCall,
    body: 'Contact Framecipher by phone, WhatsApp, email, or our website form to discuss your business and social media requirements.',
  },
  {
    number: '02',
    title: 'Receive a Free Social Audit',
    icon: Search,
    body: 'We review your existing profiles, content, platform mix, and engagement to identify key opportunities and gaps.',
  },
  {
    number: '03',
    title: 'Get a Custom Content Strategy',
    icon: Compass,
    body: 'We recommend the right platform mix, content approach, content pillars, and publishing structure based on your goals.',
  },
  {
    number: '04',
    title: 'Approve the Plan',
    icon: ShieldCheck,
    body: 'You review the proposed strategy and content direction before publishing begins. No surprises or unapproved live posts.',
  },
  {
    number: '05',
    title: 'Content Creation & Posting Begins',
    icon: Rocket,
    body: 'Our in-house team creates, schedules, publishes, and manages your approved social content across the agreed platforms.',
  },
  {
    number: '06',
    title: 'Monthly Reporting & Optimization',
    icon: TrendingUp,
    body: 'You receive regular performance reporting, insights, and recommendations so the strategy can evolve based on what is actually working.',
  },
]

export default function GettingStarted() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What Happens After You Contact Us?
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Getting started is straightforward, and nothing is published before you approve the direction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {startSteps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs uppercase tracking-[0.14em] tabular-nums text-zinc-500 whitespace-nowrap">
                      STEP {step.number}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                    {step.body}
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
