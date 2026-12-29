'use client'

import Link from 'next/link'
import { Video, Mic, Camera, Clapperboard, Sliders, Sparkles } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const typeIcons = [Video, Mic, Camera, Clapperboard, Sliders, Sparkles]

const serviceTypes = [
  {
    title: 'Booking and Payment Questions',
    desc: 'Advances, invoices, rescheduling and how dates get locked.',
    anchor: 'studio pricing in Dhaka',
    href: '/studio/pricing/',
  },
  {
    title: 'Room and Kit Questions',
    desc: 'Acoustics, grid, cameras, backdrops and power backup specs.',
    anchor: 'studio equipment and facilities in Dhaka',
    href: '/studio/equipment-and-facilities/',
  },
  {
    title: 'Access and Location Questions',
    desc: 'Directions, parking, elevator access and walkthrough visits.',
    anchor: 'contact FrameCipher Studio in Dhaka',
    href: '/studio/contact/',
  },
  {
    title: 'Review and Revision Questions',
    desc: 'Cloud review links, structured rounds and approval structure.',
    anchor: 'video production process in Dhaka',
    href: '/studio/process/',
  },
  {
    title: 'Delivery and Format Questions',
    desc: 'Masters, cutdowns, subtitles, raw files and archiving windows.',
    anchor: 'video editing and post-production in Dhaka',
    href: '/studio/video-editing/',
  },
  {
    title: 'Work and Reference Questions',
    desc: 'Budget bands, grading comparisons and industry-matched reels.',
    anchor: 'studio portfolio in Dhaka',
    href: '/studio/portfolio/',
  },
]

export default function TypesOfService() {
  return (
    <section id="service-types" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Question Topics"
          title="Six Topics This Page Answers"
          index="02"
        >
          Jump to the topic you need, each linked to the page where it runs deepest.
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
