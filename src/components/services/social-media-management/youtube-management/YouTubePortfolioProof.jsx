import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, PlayCircle, TrendingUp, Clock, Check } from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const YOUTUBE_METRICS = [
  { label: '28-Day Views', value: '108,887', icon: PlayCircle },
  { label: '28-Day Watch Hours', value: '15.3K hrs', icon: Clock },
  { label: 'Breakout Distribution', value: '1M+ views', icon: TrendingUp },
]

const PROOF_IMAGES = [
  {
    src: '/images/case-studies/ferdoush-saleheen/proof-youtube-analytics.webp',
    alt: 'Dr. Ferdoush Saleheen YouTube Studio analytics showing 108,887 views and 15.3K watch hours in 28 days',
    caption: 'YouTube Studio 28-Day Analytics — 108,887 Views & 15.3K Watch Hours',
  },
  {
    src: '/images/case-studies/ferdoush-saleheen/proof-youtube-thumbnails.webp',
    alt: 'High-CTR YouTube thumbnails and long-form episode catalog produced by Frame Cipher for Dr. Ferdoush Saleheen',
    caption: 'High-CTR Thumbnail Packaging & Long-Form Video Catalog',
  },
]

const DELIVERED_WORK = [
  'Channel positioning, episode structure, and retention-focused editing',
  'CTR-tested thumbnail design and search-aligned title architecture',
  'Long-form YouTube episodes paired with vertical Shorts distribution',
  'Consistent publishing cadence and YouTube Studio analytics reviews',
]

export default function YouTubePortfolioProof() {
  return (
    <section
      id="youtube-portfolio"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl space-y-3">
            <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
              YouTube Management Portfolio &amp; Channel Proof
            </h2>
            <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              Real channel growth from our YouTube production, packaging, thumbnail optimization, and publishing management system.
            </p>
          </div>
          <PosterButton href="/case-studies/dr-ferdoush-saleheen" variant="outline" className="h-[48px] shrink-0">
            Read Full Case Study
          </PosterButton>
        </div>

        {/* Featured Case Study Card */}
        <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-10">
          <div className="flex flex-col gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h3 className="font-heading text-2xl font-medium tracking-tight text-white sm:text-3xl">
                Dr. Ferdoush Saleheen — Executive YouTube Channel Growth
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                End-to-end YouTube channel management combining studio filming, long-form pacing, high-CTR thumbnail packaging, SEO title architecture, and Shorts repurposing.
              </p>
            </div>

            {/* 3 Verified Proof Metrics */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 shrink-0">
              {YOUTUBE_METRICS.map((m) => {
                const Icon = m.icon
                return (
                  <div
                    key={m.label}
                    className="rounded-xl border border-white/[0.08] bg-[#18181B] px-4 py-3.5"
                  >
                    <Icon className="h-4 w-4 text-purple-600" strokeWidth={1.75} />
                    <div className="mt-2 font-heading text-lg font-semibold text-white tabular-nums sm:text-xl">
                      {m.value}
                    </div>
                    <div className="mt-0.5 text-[11px] text-zinc-400">{m.label}</div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Verified Analytics & Thumbnail Screenshots */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {PROOF_IMAGES.map((img) => (
              <figure
                key={img.src}
                className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#18181B]"
              >
                <div className="relative aspect-[16/10] w-full bg-[#09090B]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="border-t border-white/[0.08] px-4 py-3 text-xs font-medium text-zinc-300">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* What We Executed + Link */}
          <div className="mt-8 flex flex-col gap-6 border-t border-white/[0.08] pt-6 lg:flex-row lg:items-center lg:justify-between">
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {DELIVERED_WORK.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/case-studies/dr-ferdoush-saleheen"
              className="group inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-purple-600 px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-purple-700"
            >
              <span>Inspect Analytics Proof</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
