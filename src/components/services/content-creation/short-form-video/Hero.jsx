import Link from 'next/link'
import Image from 'next/image'
import { ChevronRight, Smartphone, Zap, Scissors, Send } from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const FORMAT_PILLARS = [
  {
    icon: Smartphone,
    num: '01',
    title: 'Vertical-First 9:16 Production',
    description:
      'Every shot, product frame, and on-screen caption is composed specifically for mobile vertical screens from the start.',
  },
  {
    icon: Zap,
    num: '02',
    title: 'Hook-Led Concepts',
    description:
      'Clear opening statements, visual demonstrations, and structured talking points give viewers an immediate reason to keep watching.',
  },
  {
    icon: Scissors,
    num: '03',
    title: 'Mobile-Focused Editing',
    description:
      'Tight pacing, readable captions, clean audio, and visual variety keep momentum high without making every video feel identical.',
  },
  {
    icon: Send,
    num: '04',
    title: 'Platform-Ready Delivery',
    description:
      'Delivered in platform-native formats for Instagram Reels, TikTok, YouTube Shorts, Facebook Reels, and paid social placements.',
  },
]

const VERTICAL_FRAMES = [
  {
    src: '/images/video-thumbnails/short-01.webp',
    alt: 'Frame Cipher vertical short-form Reel production frame 1',
  },
  {
    src: '/images/video-thumbnails/short-02.webp',
    alt: 'Frame Cipher vertical executive founder short-form video frame 2',
  },
  {
    src: '/images/video-thumbnails/short-03.webp',
    alt: 'Frame Cipher vertical studio short-form content frame 3',
  },
]

export default function Hero({ service }) {
  const title = service?.h1 || 'Short-Form Video Production Service in Bangladesh'

  return (
    <div className="bg-[#09090B] text-white">
      {/* Main Hero */}
      <section className="relative isolate overflow-hidden border-b border-white/[0.08] bg-[#09090B] px-4 pb-16 pt-28 sm:px-6 md:px-8 md:pb-24 md:pt-36">
        <div
          className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[480px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.16),transparent_70%)] blur-[90px]"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-7xl">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none py-1 font-mono text-[11px] sm:text-xs text-zinc-400"
          >
            <Link href="/" className="shrink-0 transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
            <Link href="/services" className="shrink-0 transition-colors hover:text-white">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
            <Link
              href="/services/content-creation"
              className="shrink-0 transition-colors hover:text-white"
            >
              Content Creation
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
            <span className="shrink-0 font-medium text-purple-600">Short-Form Video</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            {/* Left Column */}
            <div>
              <h1 className="font-heading text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl md:text-6xl xl:text-[4.25rem]">
                <span className="block text-white">{title.replace(/\s+in Bangladesh$/i, '')}</span>
                <span className="block text-purple-600">in Bangladesh.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
                Short-form video has to communicate quickly. Framecipher produces Reels, TikTok videos, and YouTube Shorts with vertical-first production, clear hooks, platform-aware editing, and deliverables built around how your audience watches them.
              </p>

              <p className="mt-4 max-w-2xl text-sm font-normal leading-relaxed text-zinc-400 md:text-base">
                We handle production from concept and content structure through filming, editing, review, and final delivery — one in-house creative team keeping the process connected from first idea to finished short.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <PosterButton href="/contact" variant="primary" className="h-[52px]">
                  Get a Free Short-Form Video Consultation
                </PosterButton>
                <PosterButton href="/projects#short-video-work" variant="outline" className="h-[52px]">
                  View Our Short-Form Video Portfolio
                </PosterButton>
              </div>
            </div>

            {/* Right Column: Clean 3-Up 9:16 Vertical Reels Visual */}
            <div className="rounded-2xl border border-white/[0.1] bg-[#121214] p-4 sm:p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="grid grid-cols-3 gap-3">
                {VERTICAL_FRAMES.map((frame, idx) => (
                  <div
                    key={frame.src}
                    className={`relative aspect-[9/16] overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B] ${
                      idx === 1 ? 'ring-1 ring-purple-600/50' : ''
                    }`}
                  >
                    <Image
                      src={frame.src}
                      alt={frame.alt}
                      fill
                      priority={idx === 1}
                      sizes="(max-width: 1024px) 33vw, 200px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vertical Format Section */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
              Short-Form Video Built for the Vertical Format
            </h2>
            <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              Short-form video is not simply a long video made shorter. The opening needs to communicate quickly, the composition needs to work in a vertical frame, and captions, sound, graphics, and visual changes need to support the message rather than distract from it.
            </p>
            <p className="text-sm font-normal leading-relaxed text-zinc-400 md:text-base">
              A product video may need to demonstrate a feature quickly; a founder video may depend on a strong opening statement; an educational Reel may need clear on-screen structure; a paid social creative may require multiple hook variations. The format should serve the audience, brand, platform, and objective.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FORMAT_PILLARS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.num}
                  className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-purple-600/40"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
