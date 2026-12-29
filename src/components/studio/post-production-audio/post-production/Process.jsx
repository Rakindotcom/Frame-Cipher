'use client'

import { MessageSquare, ClipboardList, Clapperboard, Sliders, Send } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const phaseIcons = [MessageSquare, ClipboardList, Clapperboard, Sliders, Send]

const processPhases = [
  {
    "num": "01",
    "title": "File Handoff & Verification",
    "desc": "You send drives or cloud links with the brief. We checksum every file, flag missing clips and confirm resolution, frame rates and audio channels before billing a minute."
  },
  {
    "num": "02",
    "title": "Assembly & Story Structure",
    "desc": "Editors build the narrative spine, remove dead air, sync multi-camera angles and place scratch music so the story reads before any polish."
  },
  {
    "num": "03",
    "title": "Client Review & Revisions",
    "desc": "You review timestamped cloud links and leave frame-accurate notes. Two structured revision rounds keep feedback decisive without scope drift."
  },
  {
    "num": "04",
    "title": "Grade, Mix & Finish",
    "desc": "Locked cuts get shot-matched colour in DaVinci Resolve, restored dialogue, sound design, graphics and Bangla or English subtitles."
  },
  {
    "num": "05",
    "title": "Masters & Delivery",
    "desc": "You receive ProRes and MP4 masters, multi-ratio versions, stems and subtitle files by cloud drive, archived for 60 days."
  }
]

export default function Process() {
  return (
    <section id="process" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Workflow & Delivery"
          title="Our 5-Stage Post-Production Process"
          index="04"
        >
          From drive handoff to finished masters: one team owns every stage so nothing shot elsewhere gets lost in translation.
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
