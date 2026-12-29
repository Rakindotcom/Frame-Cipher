'use client'

import { MessageSquare, ClipboardList, Clapperboard, Sliders, Send } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const phaseIcons = [MessageSquare, ClipboardList, Clapperboard, Sliders, Send]

const processPhases = [
  {
    "num": "01",
    "title": "File Handoff & Verification",
    "desc": "You send drives or cloud links with references and the platform goal. We checksum clips, flag gaps and confirm a fixed scope before cutting."
  },
  {
    "num": "02",
    "title": "Assembly & Retention Pass",
    "desc": "Editors build the story spine, cut dead air, sync cameras and audio, and restructure weak openings into hook-first sequences."
  },
  {
    "num": "03",
    "title": "Client Review & Revisions",
    "desc": "You review timestamped cloud links with frame-accurate comments. Two structured rounds keep feedback decisive and on schedule."
  },
  {
    "num": "04",
    "title": "Grade, Sound & Captions",
    "desc": "Locked cuts get colour grading, dialogue levelling, licensed music, kinetic captions and graphics in Bangla or English."
  },
  {
    "num": "05",
    "title": "Masters & Delivery",
    "desc": "You receive the 16:9 master, vertical cutdowns and caption files by cloud drive, archived for 60 days with free re-exports."
  }
]

export default function Process() {
  return (
    <section id="process" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Workflow & Delivery"
          title="Our 5-Stage Video Editing Process"
          index="04"
        >
          From drive handoff to finished video: one team owns every stage so external footage cuts like it was shot in-house.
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
