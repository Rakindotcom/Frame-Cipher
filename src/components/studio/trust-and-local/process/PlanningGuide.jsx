'use client'

import { Compass, MapPin, Layers, ShieldCheck, Clock } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const guideIcons = [Compass, MapPin, Layers, ShieldCheck, Clock]

const guideBlocks = [
  {
    title: 'Why Process Determines Quality',
    body: [
      'A great shoot is 80% preparation. The camera records what the preparation allows: aligned objectives, tested setups, scheduled participants and an edit plan that matches the publishing format. At FrameCipher Studio, briefing and scoping happen before scheduling, never after.',
      'Every delay we have post-mortemed traced to skipped briefing or unscoped feedback. The 5-stage workflow below structurally prevents both: written scope gates the shoot, and timestamped review gates the revisions.',
    ],
  },
  {
    title: 'Standard, Priority and Retainer Lanes',
    body: [
      'The Standard lane delivers in 5 to 10 working days with 2 structured revision rounds: the right default for interviews, profiles, catalogues and planned campaigns.',
      'The Priority lane compresses to 48 to 72 hours at a 30% fee with same-day scoping, standby crew and an overlapping shoot-and-edit pipeline. The Retainer lane reserves monthly studio and edit capacity for always-on brands at 10 to 20% effective savings versus spot booking.',
    ],
  },
  {
    title: 'Which Lane to Choose',
    list: [
      'Standard Lane: planned productions with normal stakeholder approvals and no hard news-cycle deadline.',
      'Priority Lane: board meetings, launches and news cycles where the date cannot move.',
      'Retainer Lane: weekly shows, monthly reels and quarterly campaigns that need standing capacity.',
    ],
  },
  {
    title: 'Dhaka Realities We Plan Around',
    list: [
      'Noise: sound-isolated capture and close-pattern microphones keep horns, construction and traffic out of the record.',
      'Power: building generator plus IPS backup keeps recording and editing running through load-shedding.',
      'Access: the studio is at Matikata ECB Chattar, reachable from Mirpur DOHS, Banani and Airport Road, with parking beside Eurasia Building.',
    ],
  },
  {
    title: 'Timelines, Revisions and After Delivery',
    body: [
      'Raw captures are guaranteed within 24 hours on every production. Review runs through a timestamped cloud link, followed by grade, sound finish and platform masters across 16:9, 1:1, 9:16 and 4:5 where scoped.',
      'Masters are archived for 60 days with free re-exports to new aspect ratios. Plan vertical cutdowns and subtitled versions at the brief stage, because adding them later means re-editing.',
    ],
  },
]

export default function PlanningGuide() {
  return (
    <section id="planning-guide" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Planning Guide"
          title="Quality, Budget and Delivery"
          index="06"
        >
          Why preparation decides outcomes, which lane fits your deadline, and what happens after delivery.
        </SectionIntro>

        <div className="grid gap-6 md:grid-cols-2">
          {guideBlocks.map((block, i) => {
            const Icon = guideIcons[i % guideIcons.length]
            return (
            <article key={i} className={`group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] ${i === 0 ? 'md:col-span-2' : ''}`}>
              <div className="flex items-center justify-between mb-5">
                <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">0{i + 1}</span>
              </div>
              <h3 className="font-heading text-xl font-semibold tracking-tight text-white">
                {block.title}
              </h3>
              {block.body && block.body.map((para, j) => (
                <p key={j} className="mt-4 text-sm font-normal leading-relaxed text-zinc-300">
                  {para}
                </p>
              ))}
              {block.list && (
                <ul className="mt-4 space-y-2.5">
                  {block.list.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm font-normal leading-relaxed text-zinc-300">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
