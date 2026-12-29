'use client'

import { MessageSquare, ClipboardList, Clapperboard, Sliders, Send } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const phaseIcons = [MessageSquare, ClipboardList, Clapperboard, Sliders, Send]

const processPhases = [
  {
    "num": "01",
    "title": "Enquiry & Availability Check",
    "desc": "We confirm the date, hours, crew size, backdrop and whether you need room-only or operated support."
  },
  {
    "num": "02",
    "title": "Booking Brief & Confirmation",
    "desc": "We lock the brief in writing with hours, rates, power needs and access instructions."
  },
  {
    "num": "03",
    "title": "Pre-Rig & Testing",
    "desc": "We rig the backdrop, test the grid, audio and internet before your call time at ECB Chattar."
  },
  {
    "num": "04",
    "title": "Shoot-Day Support",
    "desc": "An on-site assistant helps with lighting positions, backdrop changes, power and facilities throughout."
  },
  {
    "num": "05",
    "title": "Wrap & Handover",
    "desc": "We restore the stage, hand over any operated-session media and confirm overtime in writing."
  }
]

export default function Process() {
  return (
    <section id="process" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Workflow & Delivery"
          title="Our 5-Stage Studio Rental Process"
          index="04"
        >
          One facilities team owns the booking from enquiry to wrap, so the stage is shoot-ready on arrival.
        </SectionIntro>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {processPhases.map((phase, idx) => {
            const Icon = phaseIcons[idx % phaseIcons.length]
            return (
            <article
              key={phase.num}
              className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    Step {phase.num}
                  </span>
                </div>
                <h3 className="mt-2 font-heading text-xl font-semibold tracking-tight text-white">
                  {phase.title}
                </h3>
                <p className="mt-3 text-xs md:text-sm font-normal leading-relaxed text-zinc-300">
                  {phase.desc}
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
