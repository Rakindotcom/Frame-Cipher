'use client'

import Link from 'next/link'
import { Video, Building2, Clapperboard, Camera, Mic, Sparkles } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const typeIcons = [Building2, Mic, Clapperboard, Camera, Video, Sparkles]

const videoTypes = [
  {
    title: 'Corporate and Brand Video',
    desc: 'Company profiles, leadership messages and brand stories.',
    anchor: 'corporate video production in Dhaka',
    href: '/studio/corporate-video-production/',
  },
  {
    title: 'Founder Interviews and Testimonials',
    desc: 'Multi-camera interviews with teleprompter and live monitoring.',
    anchor: null,
    href: '/studio/corporate-video-production/',
  },
  {
    title: 'Commercial and Ad Video',
    desc: 'Paid social, website and launch films with vertical cutdowns.',
    anchor: 'commercial video production in Dhaka',
    href: '/studio/commercial-video-production/',
  },
  {
    title: 'Product and E-commerce Video',
    desc: 'Product spotlights and catalogue reels.',
    anchor: 'product photography and video in Dhaka',
    href: '/studio/product-photography/',
  },
  {
    title: 'Educational and YouTube Video',
    desc: 'Courses, tutorials and masterclasses.',
    anchor: 'podcast and video recording studio in Dhaka',
    href: '/studio/podcast/',
  },
  {
    title: 'Social and Short-Form Video',
    desc: '9:16 clips for Reels, Shorts and TikTok.',
    anchor: 'video editing and post-production in Dhaka',
    href: '/studio/video-editing/',
  },
]

export default function TypesOfVideo() {
  return (
    <section id="video-types" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Formats & Use Cases"
          title="Types of Video We Produce in Dhaka"
          index="02"
        >
          One controlled stage, six production lanes, each scoped around where the video will actually run.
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
