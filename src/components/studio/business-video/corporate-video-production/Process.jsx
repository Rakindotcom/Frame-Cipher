'use client'

import { MessageSquare, ClipboardList, Clapperboard, Sliders, Send } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const phaseIcons = [MessageSquare, ClipboardList, Clapperboard, Sliders, Send]

const processPhases = [
  {
    "num": "01",
    "title": "Message & Audience Brief",
    "desc": "We clarify who will watch, what they must understand or do afterwards, and where the film will screen: boardroom, website, LinkedIn or investor deck."
  },
  {
    "num": "02",
    "title": "Script, Teleprompter & Shot Plan",
    "desc": "We polish the script and talking points, set up the teleprompter, schedule participants and lock the interview questions and b-roll list."
  },
  {
    "num": "03",
    "title": "Studio & Location Capture",
    "desc": "We film interviews at the ECB Chattar studio with calibrated lighting and live audio monitoring, plus office and facility b-roll on location."
  },
  {
    "num": "04",
    "title": "Edit, Grade & Client Review",
    "desc": "Editors assemble the cut, grade in DaVinci Resolve, clean the dialogue, build motion graphics and apply your structured revision notes."
  },
  {
    "num": "05",
    "title": "Masters & Version Delivery",
    "desc": "You receive the master film, highlight reels, cutdowns and subtitle files by cloud drive, with a 60-day secure archive."
  }
]

export default function Process() {
  return (
    <section id="process" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Workflow & Delivery"
          title="Our 5-Stage Corporate Video Process"
          index="04"
        >
          One team owns the outcome from brief to export, so filming and editing both serve the stakeholders who will watch.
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
