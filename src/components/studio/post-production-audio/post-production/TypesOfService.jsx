'use client'

import Link from 'next/link'
import { Video, Mic, Camera, Clapperboard, Sliders, Sparkles } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const typeIcons = [Video, Mic, Camera, Clapperboard, Sliders, Sparkles]

const serviceTypes = [
  {
    title: 'Narrative Assembly & Story Edit',
    desc: 'Structure, pacing and dead-air removal for interviews, courses and documentaries.',
    anchor: 'video editing and post-production in Dhaka',
    href: '/studio/video-editing/',
  },
  {
    title: 'Colour Grading & Finishing',
    desc: 'Shot-matched LOG grading in DaVinci Resolve on calibrated monitoring.',
    anchor: 'professional video editing and color grading in Dhaka',
    href: '/studio/video-editing/',
  },
  {
    title: 'Dialogue Cleanup & Sound Design',
    desc: 'De-noise, de-reverb and loudness-safe mixes for rooms that were never quiet.',
    anchor: 'voice over recording and sound studio in Dhaka',
    href: '/studio/voice-over/',
  },
  {
    title: 'Subtitling in Bangla & English',
    desc: 'SRT and VTT caption files timed to the locked cut for every platform.',
    anchor: null,
    href: '/studio/video-editing/',
  },
  {
    title: 'Green Screen Keying & Composites',
    desc: 'Spill-suppressed keys and virtual-set composites from our chroma stage.',
    anchor: 'green screen studio and chroma keying in Dhaka',
    href: '/studio/green-screen-video/',
  },
  {
    title: 'Podcast & Course Finishing',
    desc: 'Multi-episode conform, chaptering and loudness-normalised delivery.',
    anchor: 'podcast recording studio in Dhaka',
    href: '/studio/podcast/',
  },
]

export default function TypesOfService() {
  return (
    <section id="service-types" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Formats & Use Cases"
          title="Types of Post-Production We Finish in Dhaka"
          index="02"
        >
          One finishing suite, six pipelines, each scoped around where the finished video will actually run.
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
