'use client'

import { MessageSquare, ClipboardList, Clapperboard, Sliders, Send } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const phaseIcons = [MessageSquare, ClipboardList, Clapperboard, Sliders, Send]

const processPhases = [
  {
    "num": "01",
    "title": "Offer & Placement Brief",
    "desc": "We clarify the offer, the audience, the placements and the cutdown set: TV, YouTube, Meta, TikTok and the durations each needs."
  },
  {
    "num": "02",
    "title": "Concept, Script & Storyboard",
    "desc": "We build hook-first scripts with opening alternatives, lock the storyboard, and scope casting, styling and art direction."
  },
  {
    "num": "03",
    "title": "Studio Production & Capture",
    "desc": "We shoot at the ECB Chattar studio with commercial lighting design, tabletop staging and 4K cameras, monitored live."
  },
  {
    "num": "04",
    "title": "Edit, Grade & Client Review",
    "desc": "Editors assemble the hero and cutdowns, grade in DaVinci Resolve, finish broadcast-compliant audio and apply your structured revision notes."
  },
  {
    "num": "05",
    "title": "Masters & Placement Delivery",
    "desc": "You receive the broadcast master, digital cutdowns, verticals and voiceover versions by cloud drive, ready for traffic."
  }
]

export default function Process() {
  return (
    <section id="process" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Workflow & Delivery"
          title="Our 5-Stage Commercial Video Process"
          index="04"
        >
          One team owns the outcome from concept to broadcast file, so filming and finishing both serve the placements.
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
