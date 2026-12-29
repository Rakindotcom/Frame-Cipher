'use client'

import { MessageSquare, ClipboardList, Clapperboard, Sliders, Send } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const phaseIcons = [MessageSquare, ClipboardList, Clapperboard, Sliders, Send]

const processPhases = [
  {
    "num": "01",
    "title": "Find Your Answer Below",
    "desc": "Browse the 11 detailed answers covering booking, kit, access, reviews and delivery."
  },
  {
    "num": "02",
    "title": "Ask Anything Unanswered",
    "desc": "Message WhatsApp at +880 1768-146650 and get a same-day reply from the production team."
  },
  {
    "num": "03",
    "title": "Get a Written Quote",
    "desc": "Answers convert into an itemised quote within 48 hours of a completed brief."
  },
  {
    "num": "04",
    "title": "Verify With a Visit",
    "desc": "Walk through the ECB Chattar stage free by appointment with test recordings."
  },
  {
    "num": "05",
    "title": "Book With Certainty",
    "desc": "A 50% advance locks the dates and production runs on everything answered above."
  }
]

export default function Process() {
  return (
    <section id="process" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Workflow & Delivery"
          title="How to Get Answers and Book"
          index="04"
        >
          From question to locked booking in five steps, so answers turn into action.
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
