'use client'

import { Compass, MapPin, Layers, ShieldCheck, Clock } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const guideIcons = [Compass, MapPin, Layers, ShieldCheck, Clock]

const guideBlocks = [
  {
    title: 'What Family and Legacy Films Cover',
    body: [
      'A family film means one team owns the memory end to end: a story consultation, gentle interview sessions, milestone event coverage, photograph and VHS restoration, chaptered editing, then an heirloom USB box and a private cloud vault. At FrameCipher Studio the interviewer, restorer and editor work under one roof, so your family’s story never passes through strangers’ hands.',
      'That matters because these films answer to the toughest audience: your own grandchildren. We design questions that draw out narrative, not facts: childhood streets, first earnings, wedding-day details, hardships overcome, advice for the future: prompts that unlock stories nobody ever asked about in quite this way.',
    ],
  },
  {
    title: 'Home Sessions or Studio Sessions',
    body: [
      'Elders speak most freely in familiar surroundings. Our team brings portable softbox lighting, acoustic blankets and quiet audio gear to your family residence anywhere in Dhaka, and sessions run at the elder’s pace with breaks whenever needed.',
      'The ECB Chattar studio suits milestone interviews needing controlled light and absolute quiet, plus anniversary event coverage edited alongside the interviews. Many families combine both: event day on location, legacy interviews in-studio.',
      'Camera-shy elders and children are met with conversation, not interrogation. Our director chats casually and lets stories unfold: patience and respect are contractual, not aspirational.',
    ],
  },
  {
    title: 'Which Tier to Choose',
    list: [
      'Milestone Film: one anniversary or birthday with a gentle interview, event coverage and 30 restored photographs in a 15-minute keepsake.',
      'Legacy Documentary: an elder’s full life story across 2 to 3 unhurried sessions with 100 restorations, chapters and a trailer cut.',
      'Heritage Archive: the complete multi-generation record: up to 5 members, business and property chapters, bilingual narration and a 5-year searchable vault.',
    ],
  },
  {
    title: 'Dhaka Realities We Plan Around',
    list: [
      'Comfort: session length follows the elder’s energy, with home acoustics treated by blankets and close-pattern mics against horns and traffic.',
      'Power: battery-backed kits and IPS-protected ingest keep interviews and archive transfers safe through load-shedding.',
      'Scheduling: family availability across siblings and generations decides session order: we plan around Dhaka traffic and prayer times.',
    ],
  },
  {
    title: 'Timelines, Revisions and After Delivery',
    body: [
      'Films deliver in 5 to 10 working days after the final session. Review runs through a private family link with the revision rounds in your package, followed by restoration finishing, grading and USB mastering.',
      'Raw interview archives are available within 24 hours on request. Masters live in a private cloud vault with multi-year access, and extra USB box sets for siblings are ৳3,500: plan copies at the brief stage so every household receives one.',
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
          How family films work, where sessions happen, which tier fits, and what happens after delivery.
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
