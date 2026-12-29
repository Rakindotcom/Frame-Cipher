'use client'

import React from 'react'
import { MessageSquare, FileCheck2, CalendarCheck, Clapperboard, CheckCheck } from 'lucide-react'

const steps = [
  { step: '01', title: 'Discuss your project', icon: MessageSquare, description: 'Tell us what to produce, who it is for and where it will publish. Share references or scripts.' },
  { step: '02', title: 'Define requirements', icon: FileCheck2, description: 'We confirm session length, participants, crew, equipment, lighting and editing scope.' },
  { step: '03', title: 'Confirm the booking', icon: CalendarCheck, description: 'Schedule, price and scope are agreed in writing, and the slot is reserved with preparation notes.' },
  { step: '04', title: 'Prepare and record', icon: Clapperboard, description: 'We set up and check sound and light before filming. You arrive with products, guests or notes.' },
  { step: '05', title: 'Edit and deliver', icon: CheckCheck, description: 'Cuts follow the agreed specs, feedback rounds are handled, and platform-ready masters, captions and cloud delivery follow.' },
]

export default function StudioProcess() {
  return (
    <section id="process" className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Studio Booking in Five Steps
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            To start, send three WhatsApp messages to +880 1768-146650: your date, your setup, and your goal. Receive an itemised quote within 48 hours.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((st) => {
            const Icon = st.icon
            return (
              <article
                key={st.step}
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
                      Step {st.step}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg font-semibold text-white leading-snug">
                    {st.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {st.description}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
