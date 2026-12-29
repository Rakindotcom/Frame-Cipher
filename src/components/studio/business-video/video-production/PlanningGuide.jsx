'use client'

import { Compass, MapPin, Layers, ShieldCheck, Clock } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const guideIcons = [Compass, MapPin, Layers, ShieldCheck, Clock]

const guideBlocks = [
  {
    title: 'What Full-Service Video Production Covers',
    body: [
      'Full-service means one team owns the outcome from brief to export: audience definition, script and shot list, filming, lighting, broadcast audio, editing, colour grading, sound design and platform-specific masters. At FrameCipher Studio this happens in one building at Matikata ECB Chattar, so the crew that lights your interview works in the same place as the editor who grades it.',
      'That matters because handoffs are where productions go wrong. Footage shot without an audio and grading plan often needs a second vendor to rescue it. We agree purpose, audience, format and deliverables in writing before the shoot, so filming and editing both serve where the video will run: YouTube, Meta ads, a website hero or an investor deck.',
    ],
  },
  {
    title: 'Studio Shooting or Location Shooting',
    body: [
      'A studio day removes venue hire, portable lighting, sound treatment and weather or traffic contingency from the budget. Whether it costs less than a location shoot depends on the script, so we itemise both options for you to compare.',
      'Inside the ECB Chattar stage, acoustic isolation, the overhead softbox grid and backup power are already in place. The multi-camera rig records a wide master and tight angles at once, which shortens the time your speakers spend in front of the lens.',
      'For factory, plant or multi-location work, we quote field production separately, with crew, gear and travel days itemised. A studio interview plus one field b-roll day is often a practical middle option, and we will price it alongside a full field shoot.',
    ],
  },
  {
    title: 'Which Tier to Choose',
    list: [
      'Studio Day Essential: you have a finished script and need one polished asset fast, such as a founder introduction, testimonial, course lesson or product announcement. It is capture plus a clean edit, not creative development.',
      'Signature Commercial: the video must persuade through paid social, website conversion or a launch. Concept, multi-camera coverage, grade and cutdowns are what separate it from a recording.',
      'Flagship Brand Film: you need multi-location storytelling, casting, motion graphics or broadcast deliverables.',
    ],
  },
  {
    title: 'Dhaka Realities We Plan Around',
    list: [
      'Noise: the sound-isolated room and close-pattern broadcast microphones keep out horns, construction and traffic.',
      'Power: building generator plus IPS backup keeps recording running through load-shedding and protects your files.',
      'Access: the studio is at Matikata ECB Chattar, reachable from Mirpur DOHS, Banani and Airport Road, with parking beside Eurasia Building.',
    ],
  },
  {
    title: 'Timelines, Revisions and After Delivery',
    body: [
      'Studio Day Essential delivers in 3 to 5 business days. Signature Commercial and Flagship timelines are set in your written quote. Review runs through a timestamped cloud link with the revision rounds listed in your package, followed by grade, sound finish and platform masters.',
      'Express 48-hour delivery is available at a 30% priority fee, and raw captures are available within 24 hours. Masters are archived for 60 days with free re-exports to new aspect ratios. Plan vertical cutdowns and subtitled versions at the brief stage, because adding them later means re-editing.',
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
          How full-service production works, when the studio beats location, which tier fits, and what happens after delivery.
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
