'use client'

import Link from 'next/link'
import { Video, Building2, Clapperboard, Camera, Mic, Sparkles } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const typeIcons = [Building2, Mic, Clapperboard, Camera, Video, Sparkles]

const videoTypes = [
  {
    title: 'Funnel Strategy and Roadmaps',
    desc: 'Search-query content maps that assign every video a funnel stage and placement.',
    anchor: 'video marketing strategy in Dhaka',
    href: '/studio/video-production/',
  },
  {
    title: 'Awareness and Reach Films',
    desc: 'Hook-led shorts and explainers built to earn watch time and discovery.',
    anchor: null,
    href: '/studio/social-media-video-production/',
  },
  {
    title: 'Consideration and Explainer Video',
    desc: 'Demos, comparisons and testimonials that answer buyer objections.',
    anchor: 'explainer video production in Dhaka',
    href: '/studio/corporate-video-production/',
  },
  {
    title: 'Conversion Ads and OVCs',
    desc: 'Offer-led commercials with cutdowns for Meta, YouTube and TikTok.',
    anchor: 'commercial video production in Dhaka',
    href: '/studio/commercial-video-production/',
  },
  {
    title: 'YouTube SEO and Packaging',
    desc: 'Titles, descriptions, chapters and thumbnails that compound organic reach.',
    anchor: 'YouTube video production in Dhaka',
    href: '/studio/video-editing/',
  },
  {
    title: 'Landing Page and Retargeting Video',
    desc: 'Page embeds and viewer-to-lead sequences with CRO notes for your team.',
    anchor: 'promotional video production in Dhaka',
    href: '/studio/promotional-video-production/',
  },
]

export default function TypesOfVideo() {
  return (
    <section id="video-types" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Service Lanes"
          title="Video Marketing Lanes We Run"
          index="02"
        >
          One controlled stage, six growth lanes, each scoped around the funnel stage it must move.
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
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-semibold tracking-tight text-white group-hover:text-purple-400 transition-colors duration-150">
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
