'use client'

import { MessageSquare, ClipboardList, Clapperboard, Sliders, Send } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const phaseIcons = [MessageSquare, ClipboardList, Clapperboard, Sliders, Send]

const processPhases = [
  {
    "num": "01",
    "title": "Tell Us Your Reference",
    "desc": "Send your industry, format and deadline over WhatsApp and we match full films, not trailers."
  },
  {
    "num": "02",
    "title": "Receive Band-Tagged Cases",
    "desc": "We share curated cases with budget bands, crew sheets and grading comparisons attached."
  },
  {
    "num": "03",
    "title": "Verify at the Studio",
    "desc": "Walk through the ECB Chattar stage to confirm the lighting, acoustics and monitoring behind the work."
  },
  {
    "num": "04",
    "title": "Scope Your Replication",
    "desc": "We convert the reference into your written scope with milestones, crew and deliverables itemised."
  },
  {
    "num": "05",
    "title": "Book and Produce",
    "desc": "A 50% advance locks the dates and the same in-house pipeline produces your project."
  }
]

export default function Process() {
  return (
    <section id="process" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Workflow & Delivery"
          title="How to Use Our Portfolio to Book"
          index="04"
        >
          From reference to replication in five steps, so the work you see becomes the scope you sign.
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
