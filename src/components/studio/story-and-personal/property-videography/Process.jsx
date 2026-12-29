'use client'

import { MessageSquare, ClipboardList, Clapperboard, Sliders, Send } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const phaseIcons = [MessageSquare, ClipboardList, Clapperboard, Sliders, Send]

const processPhases = [
  {
    "num": "01",
    "title": "Listing Brief and Access",
    "desc": "We confirm the property, target buyer, access windows, parking and management permissions before anything is scheduled."
  },
  {
    "num": "02",
    "title": "Staging and Light Planning",
    "desc": "You get a staging checklist and we schedule around the property orientation for the most flattering natural light."
  },
  {
    "num": "03",
    "title": "On-Site Shoot",
    "desc": "Gimbal walkthroughs, balanced interiors, detail callouts and drone aerials are captured in a single efficient visit."
  },
  {
    "num": "04",
    "title": "Edit, Grade and Review",
    "desc": "Editors assemble the tour, grade in DaVinci Resolve and cut vertical reels against your structured review notes."
  },
  {
    "num": "05",
    "title": "Listing-Ready Delivery",
    "desc": "You receive the tour, reels and stills by cloud drive in 3 to 4 business days, archived for 60 days."
  }
]

export default function Process() {
  return (
    <section id="process" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Workflow & Delivery"
          title="Our 5-Stage Property Videography Process"
          index="04"
        >
          Staged before the shoot and listing-ready days later: one team owns the tour.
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
