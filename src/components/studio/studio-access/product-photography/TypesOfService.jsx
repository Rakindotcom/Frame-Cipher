'use client'

import Link from 'next/link'
import { Video, Mic, Camera, Clapperboard, Sliders, Sparkles } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const typeIcons = [Video, Mic, Camera, Clapperboard, Sliders, Sparkles]

const serviceTypes = [
  {
    title: 'White-Background Catalogue Sets',
    desc: 'Pure-white marketplace stills with 3 retouched angles per product for Daraz and Shopify.',
    anchor: 'product photography and video in Dhaka',
    href: '/studio/product-photography/',
  },
  {
    title: 'Half-Day Volume Banks',
    desc: 'Styled batch shooting for around 10 products with macro detail and PNG cuts.',
    anchor: 'e-commerce catalogue photography in Dhaka',
    href: '/studio/product-photography/',
  },
  {
    title: 'Lifestyle and Campaign Scenes',
    desc: 'Styled tabletop and lifestyle scenes with hand and face models for ad visuals.',
    anchor: 'commercial video production in Dhaka',
    href: '/studio/commercial-video-production/',
  },
  {
    title: 'Product Video and Reels',
    desc: 'Short product spotlights and catalogue reels cut from the same styled setups.',
    anchor: 'product video production in Dhaka',
    href: '/studio/video-production/',
  },
  {
    title: 'Fashion and Apparel Stills',
    desc: 'Ghost-mannequin and styled flat-lay coverage for clothing catalogues.',
    anchor: 'studio space rental in Dhaka',
    href: '/studio/rental/',
  },
  {
    title: 'Retouching and Cutout Finishing',
    desc: 'Clipping paths, dust cleanup, colour correction and marketplace-ratio exports.',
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
          title="Product Photography We Shoot in Dhaka"
          index="02"
        >
          One styled stage, six shooting lanes, each scoped around where the images will actually run.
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
