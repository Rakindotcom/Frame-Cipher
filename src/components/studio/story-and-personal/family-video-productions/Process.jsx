'use client'

import { MessageSquare, ClipboardList, Clapperboard, Sliders, Send } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const phaseIcons = [MessageSquare, ClipboardList, Clapperboard, Sliders, Send]

const processPhases = [
  {
    "num": "01",
    "title": "Family Story Consultation",
    "desc": "We learn the milestones, elders and photographs involved, then design questions around real lives."
  },
  {
    "num": "02",
    "title": "Interview and Archive Gathering",
    "desc": "We schedule gentle sessions and collect photographs, VHS tapes and documents for digitisation."
  },
  {
    "num": "03",
    "title": "Gentle Capture Sessions",
    "desc": "Unhurried conversational interviews at home or in-studio, plus milestone event coverage where booked."
  },
  {
    "num": "04",
    "title": "Restoration and Edit",
    "desc": "Photographs are restored, interviews chaptered, and the film graded with a licensed score for family review."
  },
  {
    "num": "05",
    "title": "Heirloom Delivery and Vault",
    "desc": "You receive the USB box set and private cloud archive in 5 to 10 working days, vaulted for years."
  }
]

export default function Process() {
  return (
    <section id="process" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Workflow & Delivery"
          title="Our 5-Stage Family Film Process"
          index="04"
        >
          Never rushed and carefully kept: one team carries your memories through every stage.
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
