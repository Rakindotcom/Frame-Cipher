import Link from 'next/link'
import Image from 'next/image'
import {
  ChevronRight,
  Video,
  Palette,
  Users,
} from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const COORDINATION_PILLARS = [
  {
    icon: Video,
    num: '01',
    title: 'Video & Photography Alignment',
    description:
      'Your video should feel like the same brand as your photography — sharing color direction, lighting discipline, and visual tone.',
  },
  {
    icon: Palette,
    num: '02',
    title: 'Social, Campaign & Website Harmony',
    description:
      'Your social graphics match your website, and your campaign visuals follow the same visual system as your broader identity.',
  },
  {
    icon: Users,
    num: '03',
    title: 'One In-House Creative Team',
    description:
      'Framecipher handles video, photography, motion graphics, branding, and design under one coordinated team instead of fragmented freelancers.',
  },
]

export default function Hero({ service }) {
  const title = service?.h1 || 'Content Creation Services in Bangladesh'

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
            <span className="shrink-0 font-medium text-purple-600">Content Creation</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            {/* Left Column */}
            <div>
              <h1 className="font-heading text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl md:text-6xl xl:text-[4.25rem]">
                <span className="block text-white">{title.replace(/\s+in Bangladesh$/i, '')}</span>
                <span className="block text-purple-600">in Bangladesh.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
                Your brand needs more than a content plan. It needs content that actually gets made. Framecipher provides Content Creation Services for businesses that need professional video, photography, motion graphics, branding, and design produced under one coordinated creative team.
              </p>

              <p className="mt-4 max-w-2xl text-sm font-normal leading-relaxed text-zinc-400 md:text-base">
                We create content for businesses in Bangladesh and international clients across the US, UK, Australia, Canada, and UAE. Every project is planned around your brand, audience, platform, and production requirements.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <PosterButton href="/projects" variant="primary" className="h-[52px]">
                  See Our Portfolio
                </PosterButton>
                <PosterButton href="/contact" variant="outline" className="h-[52px]">
                  Get a Free Production Consultation
                </PosterButton>
              </div>
            </div>

            {/* Right Column: Pure Editorial Content Creation Hero Image */}
            <figure className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="relative aspect-[3/2] w-full">
                <Image
                  src="/images/services/content-creation-hero.webp"
                  alt="Content creator filming a brand video on a tripod-mounted camera with a laptop in natural studio lighting"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
              <figcaption className="sr-only">
                Frame Cipher content creation production — creator recording video content on a professional camera setup.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
              Content Creation Built for Your Brand, Platforms &amp; Business Goals
            </h2>
            <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              Content creation is the production of the visual and creative assets your business uses across digital channels, campaigns, websites, ecommerce, advertising, and social media. That can mean a product photoshoot, a brand video, a series of Reels, motion graphics, social media designs, or a complete set of campaign assets.
            </p>
            <p className="text-sm font-normal leading-relaxed text-zinc-400 md:text-base">
              The important part is coordination. Framecipher handles these production needs through one in-house creative team instead of sending every format to a different freelancer.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {COORDINATION_PILLARS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.num}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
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
                  <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:flex-row sm:items-center">
            <p className="max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              Ready to unify your video, photography, motion graphics, and brand design under one creative team?
            </p>
            <PosterButton href="/contact" variant="primary" className="shrink-0">
              Discuss Your Content Needs
            </PosterButton>
          </div>
        </div>
      </section>
    </div>
  )
}
