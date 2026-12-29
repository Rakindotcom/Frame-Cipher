'use client'

import { MessageSquare, ClipboardList, Clapperboard, Sliders, Send } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const phaseIcons = [MessageSquare, ClipboardList, Clapperboard, Sliders, Send]

const processPhases = [
  {
    "num": "01",
    "title": "Story Meeting and Date Lock",
    "desc": "We learn your functions, venues and must-have moments, then lock dates with a 50% advance."
  },
  {
    "num": "02",
    "title": "Schedule and Ritual Mapping",
    "desc": "We map rituals, lighting windows, portrait slots and key family members across every event."
  },
  {
    "num": "03",
    "title": "Wedding-Day Capture",
    "desc": "Discreet multi-angle coverage of candid emotion, rituals and celebration without directing your family."
  },
  {
    "num": "04",
    "title": "Edit, Score and Grade",
    "desc": "Editors build the narrative, license the score and grade in DaVinci Resolve against your review notes."
  },
  {
    "num": "05",
    "title": "Teaser, Premiere and Archive",
    "desc": "The 60-second teaser ships in 7 days, the heirloom premiere follows in 3 to 4 weeks, archived for 60 days."
  }
]

export default function Process() {
  return (
    <section id="process" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Workflow & Delivery"
          title="Our 5-Stage Wedding Film Process"
          index="04"
        >
          Mapped before the dates and premiered for the family: one team owns the story.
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
