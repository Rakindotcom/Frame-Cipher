'use client'

import Link from 'next/link'
import { Video, Building2, Clapperboard, Camera, Mic, Sparkles } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const typeIcons = [Building2, Mic, Clapperboard, Camera, Video, Sparkles]

const videoTypes = [
  {
    title: 'Product Launch Promos',
    desc: 'High-impact reveals with macro optics, turntable staging and kinetic editing.',
    anchor: 'product launch video production in Dhaka',
    href: '/studio/product-photography/',
  },
  {
    title: 'Seasonal and Flash Sale Videos',
    desc: 'Urgent offer videos for Eid, 11.11 and clearance campaigns with countdown graphics.',
    anchor: null,
    href: '/studio/video-marketing/',
  },
  {
    title: 'Commercial and Ad Spots',
    desc: 'Paid-placement commercials with hook-first scripting and cutdown sets.',
    anchor: 'commercial video production in Dhaka',
    href: '/studio/commercial-video-production/',
  },
  {
    title: 'Landing Page and Website Promos',
    desc: 'Under-60-second explainers that lift page conversion, subtitled for sound-off browsing.',
    anchor: 'promotional video agency in Dhaka',
    href: '/studio/video-production/',
  },
  {
    title: 'Service Teasers and Announcements',
    desc: 'Anticipation-building clips for summits, openings and launches with branded end-cards.',
    anchor: 'social media video production in Dhaka',
    href: '/studio/social-media-video-production/',
  },
  {
    title: 'Corporate and Brand Stories',
    desc: 'Trust-led company films when the goal is credibility rather than a fast sale.',
    anchor: 'corporate video production in Dhaka',
    href: '/studio/corporate-video-production/',
  },
]

export default function TypesOfVideo() {
  return (
    <section id="video-types" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Formats & Use Cases"
          title="Types of Promotional Video We Produce"
          index="02"
        >
          One controlled stage, six promo lanes, each scoped around the offer and the response it must earn.
        </SectionIntro>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videoTypes.map((type, idx) => {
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
