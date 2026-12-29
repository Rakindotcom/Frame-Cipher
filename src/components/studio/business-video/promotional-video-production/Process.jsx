'use client'

import { MessageSquare, ClipboardList, Clapperboard, Sliders, Send } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const phaseIcons = [MessageSquare, ClipboardList, Clapperboard, Sliders, Send]

const processPhases = [
  {
    "num": "01",
    "title": "Objective & Offer Alignment",
    "desc": "We define the single primary goal of the promotion: acquisition, signups, flash-sale urgency or a new SKU launch."
  },
  {
    "num": "02",
    "title": "Script Hooks & Storyboard",
    "desc": "We prepare rapid opening hooks, dialogue or voiceover copy, and styleboards matched to your brand identity."
  },
  {
    "num": "03",
    "title": "Studio or Field Production",
    "desc": "We film in our Dhaka soundstage or on location with 4K cinema optics, precision softbox lighting and calibrated product styling."
  },
  {
    "num": "04",
    "title": "Kinetic Edit & Colour Grade",
    "desc": "Editors craft fast-paced cuts, animate discount badges, clean the voiceover audio and grade in DaVinci Resolve for your review."
  },
  {
    "num": "05",
    "title": "Multi-Ratio Platform Delivery",
    "desc": "You receive finished masters in 16:9, 1:1 and 9:16 with Bangla and English subtitle variants, by cloud drive."
  }
]

export default function Process() {
  return (
    <section id="process" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Workflow & Delivery"
          title="Our 5-Stage Promotional Video Process"
          index="04"
        >
          One team owns the outcome from brief to export, so filming and editing both serve the response you need.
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
