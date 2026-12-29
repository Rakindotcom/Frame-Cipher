import {
  Clapperboard,
  ShoppingBag,
  Zap,
  Smartphone,
  Scissors,
  Send,
  Check,
} from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const brandBatch = [
  'Main vertical Reels built around core messaging',
  'Short hook-led clips for organic discovery',
  'Product highlight cuts and demonstration angles',
  'Founder and expert talking-head clips',
  'Paid social vertical ad variations',
]

const productBatch = [
  'Core product demonstration video',
  'Focused feature highlight clips',
  'Platform-ready social Reels and TikToks',
  'Multiple paid ad hook variations',
  'Product page vertical demonstration cuts',
]

const deliverableGroups = [
  {
    icon: Zap,
    num: '01',
    title: 'Creative Deliverables',
    items: [
      'Content concepts & hook development',
      'Scripts or talking points & shot lists',
      'Creative direction & content variations',
    ],
  },
  {
    icon: Smartphone,
    num: '02',
    title: 'Production Deliverables',
    items: [
      'Vertical 9:16 filming & multiple takes',
      'Presenter, interview & product footage',
      'B-roll & on-location production',
    ],
  },
  {
    icon: Scissors,
    num: '03',
    title: 'Post-Production Deliverables',
    items: [
      'Short-form editing, color correction & grading',
      'Audio editing & music integration',
      'Captions, subtitles, motion graphics & text',
    ],
  },
  {
    icon: Send,
    num: '04',
    title: 'Final Deliverables',
    items: [
      'Instagram Reels, TikTok, Shorts & Facebook Reels',
      'Paid social versions & shorter cutdowns',
      'Raw footage, source files & voiceover when scoped',
    ],
  },
]

export default function ProductionMultiplier() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl space-y-20">
        {/* Batch Production Multiplier */}
        <div>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl space-y-3">
              <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
                One Shoot, Multiple Short-Form Assets
              </h2>
              <p className="text-base leading-relaxed text-zinc-200 md:text-lg">
                Batch production reduces repeated setup time and gives your brand more content from a single coordinated filming session.
              </p>
            </div>
            <PosterButton href="/contact" variant="primary" className="h-[48px] shrink-0">
              Plan a Multi-Video Production Session
            </PosterButton>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="flex items-center justify-between">
                <Clapperboard className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs tabular-nums text-zinc-500">01</span>
              </div>
              <h3 className="mt-6 font-heading text-xl font-medium text-white">
                Brand &amp; Founder Batch Session
              </h3>
              <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
                {brandBatch.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="flex items-center justify-between">
                <ShoppingBag className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs tabular-nums text-zinc-500">02</span>
              </div>
              <h3 className="mt-6 font-heading text-xl font-medium text-white">
                Product-Focused Batch Session
              </h3>
              <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
                {productBatch.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>

        {/* What You Receive */}
        <div>
          <div className="max-w-3xl space-y-3">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
              What You Receive
            </h2>
            <p className="text-base leading-relaxed text-zinc-200">
              Your exact deliverables depend on the project scope and are confirmed before production begins.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {deliverableGroups.map((group) => {
              const Icon = group.icon
              return (
                <article
                  key={group.num}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      {group.num}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-lg font-medium tracking-tight text-white">
                    {group.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5 border-t border-white/[0.06] pt-4">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
