'use client'

import Link from 'next/link'
import { Video, Mic, Camera, Clapperboard, Sliders, Sparkles } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const typeIcons = [Video, Mic, Camera, Clapperboard, Sliders, Sparkles]

const serviceTypes = [
  {
    title: 'Audio-Only Podcast Recording',
    desc: 'Multi-mic broadcast audio for Spotify and Apple Podcasts, mastered to loudness standards.',
    anchor: 'podcast recording studio in Dhaka',
    href: '/studio/podcast/',
  },
  {
    title: '4K Video Podcast Recording',
    desc: 'Three-camera YouTube-ready recording with ceiling grid lighting and live switching.',
    anchor: 'video podcast recording in Dhaka',
    href: '/studio/podcast/',
  },
  {
    title: 'Founder and Executive Interviews',
    desc: 'Thought-leadership conversations with teleprompter and client monitoring.',
    anchor: 'corporate video production in Dhaka',
    href: '/studio/corporate-video-production/',
  },
  {
    title: 'Voice-Over and Audiobook Recording',
    desc: 'Isolated vocal capture with an engineer for narration and audiobook chapters.',
    anchor: 'voice-over recording studio in Dhaka',
    href: '/studio/voice-over/',
  },
  {
    title: 'Live Podcast and Talk Formats',
    desc: 'Multi-camera talk recordings with encoder access for live or simulive publishing.',
    anchor: 'live streaming services in Dhaka',
    href: '/studio/live-streaming/',
  },
  {
    title: 'Vertical Clip Cutdowns',
    desc: 'Hook-driven 9:16 reels cut from each episode for Reels, Shorts and TikTok.',
    anchor: 'video editing and post-production in Dhaka',
    href: '/studio/video-editing/',
  },
]

export default function TypesOfService() {
  return (
    <section id="service-types" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Formats & Use Cases"
          title="Podcast Formats We Record in Dhaka"
          index="02"
        >
          One acoustic stage, six recording lanes, each scoped around where the episode will actually publish.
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
