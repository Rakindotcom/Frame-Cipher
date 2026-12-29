'use client'

import Link from 'next/link'
import { Video, Mic, Camera, Clapperboard, Sliders, Sparkles } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const typeIcons = [Video, Mic, Camera, Clapperboard, Sliders, Sparkles]

const serviceTypes = [
  {
    title: 'Quote Requests',
    desc: 'Briefs, references and deadlines converted into itemised 48-hour quotes.',
    anchor: 'studio pricing in Dhaka',
    href: '/studio/pricing/',
  },
  {
    title: 'Walkthrough Visits',
    desc: 'Free same or next-day inspections with test recordings at ECB Chattar.',
    anchor: 'studio equipment and facilities in Dhaka',
    href: '/studio/equipment-and-facilities/',
  },
  {
    title: 'Session Bookings',
    desc: 'Podcasts, catalogues and interviews locked with a 50% advance.',
    anchor: 'podcast recording studio in Dhaka',
    href: '/studio/podcast/',
  },
  {
    title: 'Stage Hire Bookings',
    desc: 'Room-only and operated hire for outside crews with call-time support.',
    anchor: 'studio space rental in Dhaka',
    href: '/studio/rental/',
  },
  {
    title: 'Production Scoping',
    desc: 'Full brief-to-delivery projects run through the 5-stage pipeline.',
    anchor: 'video production process in Dhaka',
    href: '/studio/process/',
  },
  {
    title: 'Answer Requests',
    desc: 'Technical, access and delivery questions answered the same day.',
    anchor: 'studio FAQ in Dhaka',
    href: '/studio/faq/',
  },
]

export default function TypesOfService() {
  return (
    <section id="service-types" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Contact Reasons"
          title="Six Reasons to Reach Out"
          index="02"
        >
          Whatever brings you here, there is a channel and a response promise attached.
        </SectionIntro>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {serviceTypes.map((type, idx) => {
            const Icon = typeIcons[idx % typeIcons.length]
            return (
            <Link
              key={idx}
              href={type.href}
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                  </span>
                </div>
              <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight text-white group-hover:text-purple-400 transition-colors duration-150">
                {type.title}
              </h3>
              <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">{type.desc}</p>
              </div>
              {type.anchor && (
                <span className="mt-6 border-t border-white/[0.06] pt-4 inline-flex items-center gap-1.5 text-xs font-medium text-purple-400 group-hover:text-white transition-colors duration-150">
                  {type.anchor} &rarr;
                </span>
              )}
            </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
