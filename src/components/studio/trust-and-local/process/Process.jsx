'use client'

import { MessageSquare, ClipboardList, Clapperboard, Sliders, Send } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const phaseIcons = [MessageSquare, ClipboardList, Clapperboard, Sliders, Send]

const processPhases = [
  {
    "num": "01",
    "title": "Consultation & Creative Brief",
    "desc": "We clarify the format, audience, talking points, references and where the content will publish."
  },
  {
    "num": "02",
    "title": "Pre-Production & Technical Scope",
    "desc": "We finalise the shot list, participant schedule, lighting, audio needs and deliverable specs in writing."
  },
  {
    "num": "03",
    "title": "Studio Production & Capture",
    "desc": "We shoot at the ECB Chattar studio with calibrated lighting, live audio monitoring and 4K cameras."
  },
  {
    "num": "04",
    "title": "Post-Production & Client Review",
    "desc": "Editors assemble the cut, grade in DaVinci Resolve, clean the dialogue and apply your structured revision notes."
  },
  {
    "num": "05",
    "title": "Final Delivery",
    "desc": "You receive the finished masters, vertical cuts and subtitle files by cloud drive, archived for 60 days."
  }
]

export default function Process() {
  return (
    <section id="process" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Workflow & Delivery"
          title="Our 5-Stage Production Process"
          index="04"
        >
          One team owns the outcome from brief to export, so filming and editing both serve where the content will run.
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
