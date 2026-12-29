import Link from 'next/link'
import { ChevronRight, Check, Heart, MessageCircle, Bookmark } from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const viewingPrinciples = [
  {
    label: 'Composition',
    detail: 'Important information needs enough space to remain clear at the intended viewing size.',
  },
  {
    label: 'Hierarchy',
    detail: 'The main message, supporting information, brand elements, and CTA are visually prioritized.',
  },
  {
    label: 'Crop behavior',
    detail: 'Critical content never depends on being visible only at the edge of a frame.',
  },
  {
    label: 'Safe zones',
    detail: 'Vertical formats leave room for platform interface elements and interactive controls.',
  },
  {
    label: 'Consistency',
    detail: 'Recurring posts belong to the same brand without making every graphic identical.',
  },
  {
    label: 'Adaptation',
    detail: 'Campaigns get dedicated compositions per platform rather than one design stretched into several sizes.',
  },
]

export default function Hero({ service }) {
  const title = service?.h1 || 'Social Media Graphics Service in Bangladesh'

  return (
    <div className="bg-[#09090B] text-white">
      {/* Main Hero */}
      <section className="relative isolate overflow-hidden border-b border-white/[0.08] bg-[#09090B] px-4 pb-16 pt-28 sm:px-6 md:px-8 md:pb-24 md:pt-36">
        <div
          className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[480px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(147,51,234,0.16),transparent_70%)] blur-[90px]"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-7xl">
          {/* Canonical Single-Line Breadcrumb */}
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
            <span className="shrink-0 font-medium text-purple-600">Social Media Graphics</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <h1 className="font-heading text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl md:text-6xl xl:text-[4.25rem]">
                <span className="block text-white">{title.replace(/\s+in Bangladesh$/i, '')}</span>
                <span className="block text-purple-600">in Bangladesh.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base font-medium leading-relaxed text-white md:text-lg">
                Social media graphics designed for the platform, not just the canvas.
              </p>

              <p className="mt-4 max-w-2xl text-base font-normal leading-relaxed text-zinc-200">
                Framecipher creates feed posts, Stories, carousels, campaign graphics, product visuals, and reusable templates built around your brand, content goals, platform formats, and real-world display constraints. We account for crops, safe zones, mobile readability, and multi-platform adaptation from the start, so your graphics stay clear and consistent when they actually go live.
              </p>

              <p className="mt-4 max-w-2xl text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
                From one-off creative needs to ongoing monthly production, our in-house team supports businesses in Bangladesh and international markets with social graphics that are ready to publish and built to work across the formats they need.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <PosterButton href="/contact" variant="primary" className="h-[52px]">
                  Get Free Consultation
                </PosterButton>
                <PosterButton href="/projects#graphics-work" variant="outline" className="h-[52px]">
                  View Social Media Graphics Work
                </PosterButton>
              </div>
            </div>

            {/* Right Pure Visual Multi-Format Social Canvas Artboard (Zero Text) */}
            <div className="lg:col-span-6" aria-hidden="true">
              <style>{`
                @keyframes fcSocialFloat {
                  0%, 100% { transform: translateY(0px); }
                  50% { transform: translateY(-6px); }
                }
              `}</style>

              <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] p-5 sm:p-6 shadow-2xl">
                <div className="grid grid-cols-12 items-stretch gap-4">
                  {/* Left: 4:5 Feed / Carousel Card */}
                  <div
                    className="col-span-7 flex flex-col justify-between rounded-xl border border-white/[0.1] bg-[#09090B] p-3.5"
                    style={{ animation: 'fcSocialFloat 5.5s ease-in-out infinite' }}
                  >
                    {/* Profile Header Silhouette */}
                    <div className="flex items-center justify-between pb-3">
                      <div className="flex items-center gap-2">
                        <span className="h-6 w-6 rounded-full bg-purple-600" />
                        <span className="h-2 w-16 rounded bg-white/50" />
                      </div>
                      <div className="flex gap-1">
                        <span className="h-1 w-1 rounded-full bg-zinc-500" />
                        <span className="h-1 w-1 rounded-full bg-zinc-500" />
                        <span className="h-1 w-1 rounded-full bg-zinc-500" />
                      </div>
                    </div>

                    {/* 4:5 Artwork Stage with Safe-Zone Frame */}
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-white/[0.08] bg-[#121214] p-4">
                      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(147,51,234,0.32),transparent_65%)]" />
                      <div className="relative flex h-full flex-col justify-between rounded-md border border-dashed border-purple-600/45 p-3">
                        <div className="flex items-center justify-between">
                          <span className="h-2 w-10 rounded-full bg-purple-600" />
                          <span className="h-4 w-4 rounded-full border border-emerald-400/70 bg-emerald-400/20" />
                        </div>

                        <div className="space-y-2">
                          <div className="h-3.5 w-4/5 rounded bg-white/85" />
                          <div className="h-3.5 w-3/5 rounded bg-purple-600/80" />
                          <div className="h-2 w-2/3 rounded bg-white/25" />
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <div className="h-10 rounded-md bg-white/[0.06] border border-white/[0.06]" />
                          <div className="h-10 rounded-md bg-purple-600/25 border border-purple-600/50" />
                          <div className="h-10 rounded-md bg-emerald-400/15 border border-emerald-400/35" />
                        </div>
                      </div>
                    </div>

                    {/* Social Action Row + Carousel Dots */}
                    <div className="mt-3 flex items-center justify-between text-zinc-400">
                      <div className="flex items-center gap-3">
                        <Heart className="h-4 w-4 text-purple-600" />
                        <MessageCircle className="h-4 w-4" />
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="h-1.5 w-4 rounded-full bg-purple-600" />
                        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                      </div>
                      <Bookmark className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Right: 9:16 Vertical Story Frame with Safe Zones */}
                  <div
                    className="col-span-5 flex flex-col justify-between rounded-xl border border-white/[0.1] bg-[#09090B] p-3"
                    style={{ animation: 'fcSocialFloat 6.2s ease-in-out infinite 0.6s' }}
                  >
                    {/* Story Progress Segments */}
                    <div className="grid grid-cols-3 gap-1 pb-2">
                      <span className="h-0.5 rounded-full bg-white" />
                      <span className="h-0.5 rounded-full bg-purple-600" />
                      <span className="h-0.5 rounded-full bg-white/20" />
                    </div>

                    {/* Central Safe-Zone Protected Content */}
                    <div className="relative my-2 flex flex-1 flex-col justify-between rounded-lg border border-dashed border-emerald-400/45 bg-[#121214] p-3">
                      <div className="h-20 rounded-md bg-gradient-to-br from-purple-600/60 via-purple-600/20 to-emerald-400/20" />
                      <div className="my-3 space-y-1.5">
                        <div className="h-2.5 w-4/5 rounded bg-white/80" />
                        <div className="h-2 w-3/5 rounded bg-white/25" />
                      </div>
                      <div className="h-7 w-full rounded-full bg-purple-600" />
                    </div>

                    {/* Bottom Story Reply Pill Silhouette */}
                    <div className="mt-2 flex items-center gap-2">
                      <span className="h-6 flex-1 rounded-full border border-white/15 bg-white/[0.03]" />
                      <Heart className="h-3.5 w-3.5 text-zinc-400" />
                    </div>
                  </div>
                </div>

                {/* Bottom Cohesive 3-Tile Profile Grid Preview */}
                <div className="mt-4 grid grid-cols-3 gap-2.5 border-t border-white/[0.08] pt-4">
                  <div className="aspect-[16/7] rounded-lg border border-white/[0.08] bg-[#09090B] p-2.5 flex items-center gap-2">
                    <span className="h-5 w-5 rounded-md bg-purple-600/80 shrink-0" />
                    <div className="flex-1 space-y-1">
                      <span className="block h-1.5 w-full rounded bg-white/60" />
                      <span className="block h-1 w-2/3 rounded bg-white/20" />
                    </div>
                  </div>
                  <div className="aspect-[16/7] rounded-lg border border-purple-600/40 bg-[#18181B] p-2.5 flex items-center gap-2">
                    <span className="h-5 w-5 rounded-full bg-emerald-400/75 shrink-0" />
                    <div className="flex-1 space-y-1">
                      <span className="block h-1.5 w-full rounded bg-white/60" />
                      <span className="block h-1 w-1/2 rounded bg-purple-600/70" />
                    </div>
                  </div>
                  <div className="aspect-[16/7] rounded-lg border border-white/[0.08] bg-[#09090B] p-2.5 flex items-center gap-2">
                    <span className="h-5 w-5 rotate-45 rounded-sm bg-white/75 shrink-0" />
                    <div className="flex-1 space-y-1">
                      <span className="block h-1.5 w-4/5 rounded bg-white/60" />
                      <span className="block h-1 w-2/3 rounded bg-white/20" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Graphics Built Around How People Actually See Them */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 md:p-12 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
                Social Media Graphics Built Around How People Actually See Them
              </h2>
              <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200">
                Social media design is not simply about fitting a design into the correct dimensions. The graphic has to communicate quickly while competing with surrounding content, interface elements, and limited attention on a mobile screen. The goal is to produce a graphic that still works when it is actually published.
              </p>
            </div>

            <ul className="mt-8 grid gap-4 border-t border-white/[0.06] pt-6 sm:grid-cols-2 lg:grid-cols-3">
              {viewingPrinciples.map((item) => (
                <li
                  key={item.label}
                  className="rounded-xl border border-white/[0.06] bg-[#18181B] p-5"
                >
                  <div className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-heading text-base font-medium text-white">
                        {item.label}
                      </span>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
