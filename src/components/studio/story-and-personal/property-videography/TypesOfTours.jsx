'use client'

import Link from 'next/link'
import { SectionIntro } from '../../../Kinetic'

const tourTypes = [
  {
    title: 'Apartment Walkthroughs',
    desc: 'Gimbal-flow tours that show layout, light and room connections.',
    anchor: 'video production in Dhaka',
    href: '/studio/video-production/',
  },
  {
    title: 'Luxury Villas and Penthouses',
    desc: 'Host-led presentation with aerials and twilight-grade finishing.',
    anchor: 'commercial video production in Dhaka',
    href: '/studio/commercial-video-production/',
  },
  {
    title: 'Commercial and Developer Showcases',
    desc: 'Multi-unit coverage with architectural narrative and graphics.',
    anchor: 'corporate video production in Dhaka',
    href: '/studio/corporate-video-production/',
  },
  {
    title: 'Agent-Hosted Tours',
    desc: 'Directed on-camera presentation with broadcast audio.',
    anchor: 'video editing and post-production in Dhaka',
    href: '/studio/video-editing/',
  },
  {
    title: 'Listing Stills and Portals',
    desc: 'Architectural still captures graded to match the film.',
    anchor: 'product photography studio in Dhaka',
    href: '/studio/product-photography/',
  },
  {
    title: 'Project Story Films',
    desc: 'Neighbourhood context and buyer narratives for launches.',
    anchor: 'documentary production in Bangladesh',
    href: '/studio/documentary-production/',
  },
]

export default function TypesOfTours() {
  return (
    <section id="tour-types" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Formats & Use Cases"
          title="Types of Property Tours We Film"
          index="02"
        >
          One architectural eye, six listing lanes, each cut for where buyers decide.
        </SectionIntro>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tourTypes.map((type, idx) => (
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
