'use client'

import { MessageSquare, ClipboardList, Clapperboard, Sliders, Send } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const phaseIcons = [MessageSquare, ClipboardList, Clapperboard, Sliders, Send]

const processPhases = [
  {
    "num": "01",
    "title": "Stream Brief and Platform Scope",
    "desc": "We confirm the programme rundown, platforms, expected audience and graphics so the broadcast is scoped before gear is booked."
  },
  {
    "num": "02",
    "title": "Tech Check and Rehearsal",
    "desc": "We test venue or studio internet, audio feeds and remote guests, then rehearse speakers, slides and transitions."
  },
  {
    "num": "03",
    "title": "Live Broadcast and Direction",
    "desc": "A director switches cameras live while the audio engineer mixes and the operator monitors stream health and backup lines."
  },
  {
    "num": "04",
    "title": "Recording Backup and Highlight Edit",
    "desc": "The full master is secured on-site and the highlight recap is cut from the switched feed with your revision notes."
  },
  {
    "num": "05",
    "title": "Delivery and On-Demand Masters",
    "desc": "You receive the full recording, highlight recap and upload-ready on-demand files by cloud drive within the agreed window."
  }
]

export default function Process() {
  return (
    <section id="process" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Workflow & Delivery"
          title="Our 5-Stage Live Streaming Process"
          index="04"
        >
          Tested before air and backed up during, so a venue surprise never becomes an audience problem.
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
