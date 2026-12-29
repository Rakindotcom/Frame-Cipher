'use client'

import Link from 'next/link'
import { Video, Mic, Camera, Clapperboard, Sliders, Sparkles } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const typeIcons = [Video, Mic, Camera, Clapperboard, Sliders, Sparkles]

const serviceTypes = [
  {
    title: 'Room-Only Hourly Hire',
    desc: 'Bring your own crew and gear to a pre-rigged isolated stage with grid and power backup.',
    anchor: 'studio space rental in Dhaka',
    href: '/studio/rental/',
  },
  {
    title: 'Operated Sessions',
    desc: 'Stage plus our camera, lights and operator for interviews, podcasts and talking-head shoots.',
    anchor: 'video production services in Dhaka',
    href: '/studio/video-production/',
  },
  {
    title: 'Podcast and Interview Blocks',
    desc: 'Broadcast mics, backdrop styling and monitoring for recorded conversations.',
    anchor: 'podcast recording studio in Dhaka',
    href: '/studio/podcast/',
  },
  {
    title: 'Product and Catalogue Shoots',
    desc: 'Tabletop staging, seamless paper and macro-ready lighting for product crews.',
    anchor: 'product photography and video in Dhaka',
    href: '/studio/product-photography/',
  },
  {
    title: 'Green Screen and Chroma Sessions',
    desc: 'Key-ready green screen configuration with even wash lighting for composites.',
    anchor: 'green screen studio in Dhaka',
    href: '/studio/green-screen-video/',
  },
  {
    title: 'Live Stream and Hybrid Events',
    desc: 'Encoder access, fibre internet and monitoring for live or simulive broadcasts.',
    anchor: 'live streaming services in Dhaka',
    href: '/studio/live-streaming/',
  },
]

export default function TypesOfService() {
  return (
    <section id="service-types" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Formats & Use Cases"
          title="Stage Hire We Offer in Dhaka"
          index="02"
        >
          One equipped stage, six hire lanes, each scoped around what your crew brings and what we provide.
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
