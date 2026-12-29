'use client'

import { Compass, MapPin, Layers, ShieldCheck, Clock } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const guideIcons = [Compass, MapPin, Layers, ShieldCheck, Clock]

const guideBlocks = [
  {
    title: 'What Corporate Video Production Covers',
    body: [
      'Corporate video means one team owns the message from brief to export: audience definition, script and talking points, teleprompter direction, studio and b-roll filming, broadcast audio, editing, colour grading, motion graphics and stakeholder-ready masters. At FrameCipher Studio this happens under one roof at Matikata ECB Chattar, so the crew that lights your executive works in the same place as the editor who grades the film.',
      'That matters because handoffs are where corporate films go wrong. Footage shot without a grading and versioning plan often needs a second vendor to rescue it. We agree audience, message, length and screen placements in writing before the shoot, so filming and editing both serve the boardroom, the website and LinkedIn alike.',
    ],
  },
  {
    title: 'Studio Shooting or Location Shooting',
    body: [
      'A studio day removes venue hire, portable lighting, sound treatment and weather or traffic contingency from the budget. For executive interviews and leadership messages, the studio is usually the simpler and more predictable option.',
      'Inside the ECB Chattar stage, acoustic isolation, the overhead softbox grid and backup power are already in place. The dual-camera rig records a wide master and a tight editorial angle at once, which shortens the time your leaders spend in front of the lens.',
      'For company profiles, we usually combine a controlled studio interview with one location b-roll day at your office or facility. Field days are quoted separately with crew, gear and travel itemised.',
    ],
  },
  {
    title: 'Which Tier to Choose',
    list: [
      'Executive Interview (৳48,000): one leader, one polished message, plus a LinkedIn highlight reel. Best when the script or talking points are ready.',
      'Company Profile Film (৳95,000): the complete capability story: studio interviews plus office and facility b-roll, motion graphics and investor-grade finish.',
      'Enterprise AV Suite (৳2,60,000 and up): multi-film suites for AGMs, investor decks and employer branding across several leaders, locations and languages.',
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
      'Company profile films deliver in 5 to 7 working days from the final shoot day. Review runs through a timestamped cloud link with the revision rounds listed in your package, followed by grade, sound finish and platform masters.',
      'Express 48-hour delivery is available at a 30% priority fee for board meetings and investor pitches, and raw captures are available within 24 hours. Masters are archived for 60 days with free re-exports to new aspect ratios. Plan subtitled and language versions at the brief stage, because adding them later means re-editing.',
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
          How corporate production works, when the studio beats location, which tier fits, and what happens after delivery.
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
