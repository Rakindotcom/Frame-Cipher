'use client'

import { Compass, MapPin, Layers, ShieldCheck, Clock } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const guideIcons = [Compass, MapPin, Layers, ShieldCheck, Clock]

const guideBlocks = [
  {
    title: 'How Scope-Based Quoting Works',
    body: [
      'Scope-based quoting means the price follows the work: studio hours, crew roles, equipment lines and post-production deliverables are each listed with quantities and rates. At FrameCipher Studio the quote arrives in writing within 48 hours of a completed brief: before any payment is accepted.',
      'This protects both sides. You see exactly what the cheaper competing quote omitted: crew roles, backup power, revision rounds, music licensing, subtitle languages, aspect-ratio versions, archiving: because our quote lists every one.',
    ],
  },
  {
    title: 'Reading the Five Rate Bands',
    body: [
      'Hourly hire from ৳2,000 covers room, operated and booth time for comparing facility costs. Sessions from ৳7,500 cover podcasts and catalogue sets with honest per-unit maths.',
      'Signature productions from ৳45,000 to ৳1,85,000 cover profiles, OVCs, wedding narratives and catalogue banks in fixed scopes. Flagship campaigns scoped past ৳5,00,000 cover TVCs, multi-film campaigns, documentaries and summits with dedicated producers.',
    ],
  },
  {
    title: 'Which Lane to Choose',
    list: [
      'Hourly and Session Hire: you need facility time and can compare our equipped middle against basic rooms.',
      'Signature Productions: most Dhaka brands buy here: fixed scopes with 2 revision rounds and itemised quotes.',
      'Flagship and Campaign: multi-film, multi-day and broadcast scopes needing producers and priority lanes.',
    ],
  },
  {
    title: 'Dhaka Realities We Plan Around',
    list: [
      'Comparability: ask every studio whether crew roles, backup power, revisions, licensing, subtitles, versions and archiving are included before comparing numbers.',
      'Power: building generator plus IPS backup is included in our hire, not added as a surprise line.',
      'Access: quotes, walkthroughs and consultations are free; you only pay when cameras roll.',
    ],
  },
  {
    title: 'Payment, Revisions and After Delivery',
    body: [
      'A 50% advance confirms dates with a VAT-compliant invoice; the balance is due only on final sign-off. Free rescheduling applies with 48-hour notice.',
      'Two structured revision rounds and a 60-day archive with free re-exports come standard. Express 48-hour delivery is available at a 30% priority fee.',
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
          How quoting works, what each band buys, which lane fits, and what happens after you approve.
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
