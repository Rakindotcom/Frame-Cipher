'use client'

import { MessageSquare, ClipboardList, Clapperboard, Sliders, Send } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const phaseIcons = [MessageSquare, ClipboardList, Clapperboard, Sliders, Send]

const processPhases = [
  {
    "num": "01",
    "title": "Consultation & Shot List",
    "desc": "We confirm the product count, angles per product, backgrounds, styling needs and marketplace specs."
  },
  {
    "num": "02",
    "title": "Styling & Lighting Setup",
    "desc": "We prepare tabletop scenes, backdrops and reflection-controlled lighting before your products are unboxed."
  },
  {
    "num": "03",
    "title": "Studio Shoot & Capture",
    "desc": "We shoot at the ECB Chattar studio with macro detail coverage and live review on a calibrated monitor."
  },
  {
    "num": "04",
    "title": "Retouching & Client Review",
    "desc": "Retouchers clean, colour-correct and clip each image, then apply your structured revision notes."
  },
  {
    "num": "05",
    "title": "Final Delivery",
    "desc": "You receive retouched masters, PNG cuts and marketplace-ratio exports by cloud drive."
  }
]

export default function Process() {
  return (
    <section id="process" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Workflow & Delivery"
          title="Our 5-Stage Product Photography Process"
          index="04"
        >
          One team owns the outcome from shot list to export, so styling and retouching both serve where the images will run.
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
