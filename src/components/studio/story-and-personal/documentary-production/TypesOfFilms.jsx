'use client'

import Link from 'next/link'
import { SectionIntro } from '../../../Kinetic'

const filmTypes = [
  {
    title: 'NGO and Impact Films',
    desc: 'Donor reporting stories with character arcs and subtitled versions.',
    anchor: 'corporate video production in Dhaka',
    href: '/studio/corporate-video-production/',
  },
  {
    title: 'CSR and Sustainability Films',
    desc: 'Compliance, welfare and sustainability narratives for annual reporting.',
    anchor: 'commercial video production in Dhaka',
    href: '/studio/commercial-video-production/',
  },
  {
    title: 'Heritage and Family Legacies',
    desc: 'Multi-generation stories with archive restoration and chapters.',
    anchor: 'family legacy films in Dhaka',
    href: '/studio/family-video-productions/',
  },
  {
    title: 'Interview-Led Profiles',
    desc: 'Founder and changemaker portraits with cinematic b-roll.',
    anchor: 'video production in Dhaka',
    href: '/studio/video-production/',
  },
  {
    title: 'Narration and Voice Versions',
    desc: 'Multilingual narration tracked and mastered for every cut.',
    anchor: 'voice-over recording studio in Dhaka',
    href: '/studio/voice-over/',
  },
  {
    title: 'Festival Finishing and Grade',
    desc: 'DCP, broadcast and web masters with full sound design.',
    anchor: 'video editing and post-production in Dhaka',
    href: '/studio/video-editing/',
  },
]

export default function TypesOfFilms() {
  return (
    <section id="film-types" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Formats & Use Cases"
          title="Types of Documentary Films We Produce"
          index="02"
        >
          One research-led pipeline, six story lanes, each finished for its real audience.
        </SectionIntro>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filmTypes.map((type, idx) => (
            <Link
              key={idx}
              href={type.href}
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
            >
              <span className="font-mono text-xs font-bold text-zinc-300">
                TYPE {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
              </span>
              <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight text-white group-hover:text-purple-400 transition-colors duration-150">
                {type.title}
              </h3>
              <p className="mt-2 text-sm font-normal leading-relaxed text-zinc-300">{type.desc}</p>
              {type.anchor && (
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-purple-400 group-hover:text-white transition-colors duration-150">
                  {type.anchor} &rarr;
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
