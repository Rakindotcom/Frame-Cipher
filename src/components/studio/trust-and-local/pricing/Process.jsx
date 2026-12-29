'use client'

import { MessageSquare, ClipboardList, Clapperboard, Sliders, Send } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const phaseIcons = [MessageSquare, ClipboardList, Clapperboard, Sliders, Send]

const processPhases = [
  {
    "num": "01",
    "title": "Send Brief and Deadline",
    "desc": "We collect the format, references, publishing destination and hard date over WhatsApp or the form."
  },
  {
    "num": "02",
    "title": "Scoping Questions",
    "desc": "We confirm crew, hours, locations, deliverables and approval structure the same day."
  },
  {
    "num": "03",
    "title": "Itemised Quote in 48 Hours",
    "desc": "You receive studio hours, crew roles, equipment and post lines itemised with the timeline."
  },
  {
    "num": "04",
    "title": "Advance Locks Dates",
    "desc": "A 50% advance confirms the calendar with a VAT-compliant invoice for your accounts."
  },
  {
    "num": "05",
    "title": "Balance on Sign-Off",
    "desc": "The balance is due only on final delivery approval, with masters and archives released."
  }
]

export default function Process() {
  return (
    <section id="process" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Workflow & Delivery"
          title="How Quoting and Booking Works"
          index="04"
        >
          From brief to invoice in five steps, so the price you approve is the price you pay.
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
