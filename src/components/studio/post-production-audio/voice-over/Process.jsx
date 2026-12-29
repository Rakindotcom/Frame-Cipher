'use client'

import { MessageSquare, ClipboardList, Clapperboard, Sliders, Send } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const phaseIcons = [MessageSquare, ClipboardList, Clapperboard, Sliders, Send]

const processPhases = [
  {
    "num": "01",
    "title": "Script & Casting Brief",
    "desc": "You send the final script with tone references. We confirm word count, language, talent options and whether the read must time to picture."
  },
  {
    "num": "02",
    "title": "Booth Session & Direction",
    "desc": "We record in the isolated vocal booth with an engineer present. You direct in person or live over Zoom until the performance lands."
  },
  {
    "num": "03",
    "title": "Edit, Process & Master",
    "desc": "Takes are comped, de-breathed, de-essed, EQ-matched and loudness-normalised into 24-bit 48kHz broadcast masters."
  },
  {
    "num": "04",
    "title": "Client Review & Pickups",
    "desc": "You review masters against script and picture. Pickup lines and pronunciation corrections are re-recorded in the same booth setup."
  },
  {
    "num": "05",
    "title": "Delivery & Rights",
    "desc": "You receive WAV and MP3 masters: or a synced video track, with usage-rights documentation, archived for 60 days."
  }
]

export default function Process() {
  return (
    <section id="process" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Workflow & Delivery"
          title="Our 5-Stage Voice Over Process"
          index="04"
        >
          From final script to broadcast master: one team owns casting, session, processing and rights paperwork.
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
