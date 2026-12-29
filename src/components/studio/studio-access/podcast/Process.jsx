'use client'

import { MessageSquare, ClipboardList, Clapperboard, Sliders, Send } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const phaseIcons = [MessageSquare, ClipboardList, Clapperboard, Sliders, Send]

const processPhases = [
  {
    "num": "01",
    "title": "Consultation & Format Brief",
    "desc": "We confirm the episode format, speaker count, branding, audio-only versus 4K video and where the episode will publish."
  },
  {
    "num": "02",
    "title": "Setup & Sound Check",
    "desc": "We calibrate mic placement, gain staging, lighting temperature and camera framelines before you arrive."
  },
  {
    "num": "03",
    "title": "Studio Recording Session",
    "desc": "We record at the ECB Chattar studio with an engineer monitoring levels live to prevent clipping and plosives."
  },
  {
    "num": "04",
    "title": "Post-Production & Client Review",
    "desc": "Editors switch angles, balance speech, remove filler and stumbles, and apply your structured revision notes."
  },
  {
    "num": "05",
    "title": "Final Delivery",
    "desc": "You receive the 4K master, mastered audio, vertical clips and subtitles by cloud drive."
  }
]

export default function Process() {
  return (
    <section id="process" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Workflow & Delivery"
          title="Our 5-Stage Podcast Production Process"
          index="04"
        >
          One team owns the outcome from brief to publish, so recording and editing both serve where the episode will run.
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
