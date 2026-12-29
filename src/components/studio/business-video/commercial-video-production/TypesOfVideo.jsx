'use client'

import Link from 'next/link'
import { Video, Building2, Clapperboard, Camera, Mic, Sparkles } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const typeIcons = [Building2, Mic, Clapperboard, Camera, Video, Sparkles]

const videoTypes = [
  {
    title: 'Digital OVCs for Paid Social',
    desc: 'Hook-first online commercials with 15s, 30s and 60s cutdowns plus verticals.',
    anchor: 'online video commercial production in Dhaka',
    href: '/studio/video-marketing/',
  },
  {
    title: 'Broadcast TVCs',
    desc: 'Television-compliant commercials with casting, styling and channel-ready masters.',
    anchor: null,
    href: '/studio/video-production/',
  },
  {
    title: 'Product and Launch Spots',
    desc: 'Tabletop and lifestyle staging with macro beauty shots for new SKUs.',
    anchor: 'product video production in Dhaka',
    href: '/studio/product-photography/',
  },
  {
    title: 'Brand Story Films',
    desc: 'Longer persuasion films for launches, sponsorships and brand platforms.',
    anchor: 'promotional video production in Dhaka',
    href: '/studio/promotional-video-production/',
  },
  {
    title: 'Social Cutdown Packs',
    desc: 'Retargeting bumpers and story cuts sized for every feed and placement.',
    anchor: 'social media video production in Dhaka',
    href: '/studio/social-media-video-production/',
  },
  {
    title: 'Corporate and B2B Films',
    desc: 'Capability and investor-facing films when the audience is a board, not a feed.',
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
          title="Types of Commercial Video We Produce"
          index="02"
        >
          One controlled stage, six commercial lanes, each scoped around the placement and the response it must earn.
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
