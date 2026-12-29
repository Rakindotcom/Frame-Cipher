import Link from 'next/link'
import Image from 'next/image'
import { ChevronRight, Building2, Megaphone, PlayCircle } from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const FORMAT_ALIGNMENT = [
  {
    icon: Building2,
    num: '01',
    title: 'Corporate & Brand Films',
    description:
      'A corporate profile video needs a structured narrative and authority, while a brand film depends on visual storytelling and positioning.',
  },
  {
    icon: Megaphone,
    num: '02',
    title: 'Commercial & Product Videos',
    description:
      'A product advertisement requires clear feature demonstrations, while a paid social video needs immediate pacing and a sharp opening hook.',
  },
  {
    icon: PlayCircle,
    num: '03',
    title: 'YouTube & Long-Form Content',
    description:
      'Long-form video needs structured pacing, clear audio quality, and visual continuity so viewers stay engaged through the entire episode.',
  },
]

export default function Hero({ service }) {
  const title = service?.h1 || 'Video Production Service in Bangladesh'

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
            <span className="shrink-0 font-medium text-purple-600">Video Production</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            {/* Left Column */}
            <div>
              <h1 className="font-heading text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl md:text-6xl xl:text-[4.25rem]">
                <span className="block text-white">{title.replace(/\s+in Bangladesh$/i, '')}</span>
                <span className="block text-purple-600">in Bangladesh.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
                From concept to final export, Framecipher handles video production through one in-house creative team. We plan, film, edit, and deliver corporate videos, brand films, product videos, commercial content, and social media videos built around your audience and goals.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <PosterButton href="/contact" variant="primary" className="h-[52px]">
                  Get a Free Video Production Consultation
                </PosterButton>
                <PosterButton href="/projects#video-work" variant="outline" className="h-[52px]">
                  View Our Video Portfolio
                </PosterButton>
              </div>
            </div>

            {/* Right Column: Pure Editorial Studio Cinema Rig Visual */}
            <figure className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="relative aspect-[3/2] w-full">
                <Image
                  src="/images/studio/studio-01-camera.jpg"
                  alt="4K cinema camera rig and studio lighting setup inside Frame Cipher Studio Dhaka"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
              <figcaption className="sr-only">
                Frame Cipher in-house 4K cinema camera rig and studio lighting production setup in Dhaka.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Objective-Led Production Section */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
              Video Production Built Around Your Goal
            </h2>
            <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              A video can look professional and still fail to communicate the right message. That is why we start with the purpose behind the video, not just the production itself.
            </p>
            <p className="text-sm font-normal leading-relaxed text-zinc-400 md:text-base">
              Before filming begins, we consider your audience, message, platform, visual direction, required deliverables, and the action you want viewers to take. The format should serve the objective — that principle guides our production decisions from the first brief to the final export.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {FORMAT_ALIGNMENT.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.num}
                  className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-purple-600/40"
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
        </div>
      </section>
    </div>
  )
}
