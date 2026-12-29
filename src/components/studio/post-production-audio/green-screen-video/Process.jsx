'use client'

import { MessageSquare, ClipboardList, Clapperboard, Sliders, Send } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const phaseIcons = [MessageSquare, ClipboardList, Clapperboard, Sliders, Send]

const processPhases = [
  {
    "num": "01",
    "title": "Concept & Background Brief",
    "desc": "You share the script and the worlds behind the presenter: virtual sets, slides or 3D environments. We confirm set design and compositing scope."
  },
  {
    "num": "02",
    "title": "Wardrobe & Lighting Check",
    "desc": "We screen wardrobe against spill risks, block presenter positions at correct wall distance, and balance the grid for zero-hot-spot green."
  },
  {
    "num": "03",
    "title": "In-Studio Keying Shoot",
    "desc": "We shoot on the chroma wall with live hardware key preview on monitors, teleprompter support and clean broadcast audio."
  },
  {
    "num": "04",
    "title": "Composite & Client Review",
    "desc": "Our artists key with spill suppression, track virtual sets, match lighting and colour, then take your timestamped review notes."
  },
  {
    "num": "05",
    "title": "Masters & Delivery",
    "desc": "You receive raw keyable footage, transparent ProRes files and finished composites in multi-ratio masters, archived for 60 days."
  }
]

export default function Process() {
  return (
    <section id="process" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Workflow & Delivery"
          title="Our 5-Stage Green Screen Process"
          index="04"
        >
          From background brief to virtual-set master: one team owns lighting, shoot and key so edges stay crisp.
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
