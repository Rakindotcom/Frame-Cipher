import {
  Zap,
  Smartphone,
  Timer,
  Repeat,
  SlidersHorizontal,
  Sparkles,
  Clapperboard,
  Scissors,
  Check,
} from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const differences = [
  {
    num: '01',
    icon: Zap,
    title: 'Hook Before Context',
    description:
      'Short-form content has less time to establish context than longer video. The opening must communicate an immediate reason to continue, via a compelling question, provocative statement, striking visual, product result, or pain point.',
  },
  {
    num: '02',
    icon: Smartphone,
    title: 'Vertical-First Composition (9:16)',
    description:
      'Vertical video changes how subjects, products, typography, and backgrounds are composed. We frame specifically for mobile viewports from set, ensuring critical visual information never gets covered by platform UI overlays.',
  },
  {
    num: '03',
    icon: Timer,
    title: 'Pacing Built for Mobile Viewing',
    description:
      'Mobile feeds demand deliberate pacing without awkward pauses. We utilize pattern interrupts, audio cues, jump cuts, and B-roll inserts that hold viewer retention while keeping your message effortless to absorb.',
  },
  {
    num: '04',
    icon: Repeat,
    title: 'Content Designed for Iteration',
    description:
      'Rather than relying on one single gamble, short-form production thrives on testing multiple concepts, openings, and hooks from the same shoot. This reveals what creative execution genuinely drives the highest conversion.',
  },
  {
    num: '05',
    icon: SlidersHorizontal,
    title: 'Platform-Aware Creative',
    description:
      'While Reels, TikTok, and YouTube Shorts all use vertical frames, their audience expectations and creative conventions differ. We adapt sound, caption styling, and narrative pacing to feel native to each intended feed.',
  },
]

const productionPoints = [
  'Hook development, scriptwriting, and creative angle planning',
  'Pre-production planning, location setup, and vertical 9:16 filming',
  'Mobile-native editing, dynamic captions, sound design, and color grading',
  'Platform-ready exports for Reels, TikTok, YouTube Shorts, and paid social',
]

const editingOnlyPoints = [
  'Starts with raw clips, Zoom recordings, or podcasts you already filmed',
  'Turns existing footage into fast-paced vertical Reels, Shorts, and TikTok cuts',
  'Adds captions, B-roll, pacing trims, music, and visual polish',
  'Best suited for creators or brands that already record their own footage',
]

export default function WhyDifferent() {
  return (
    <section
      id="why-different"
      className="scroll-mt-24 border-t border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-20">
        <div>
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              Why Short-Form Video Production Is Different
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              Short-form video is not simply a horizontal video cropped down. It requires a dedicated creative discipline tailored to mobile viewing behavior and platform distribution.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {differences.map((item) => {
              const Icon = item.icon
              return (
                <article
                  key={item.num}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                      <span className="font-mono text-xs font-medium tabular-nums text-zinc-500">
                        {item.num}
                      </span>
                    </div>
                    <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                      {item.description}
                    </p>
                  </div>
                </article>
              )
            })}

            <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-purple-600/40 bg-[#121214] p-7 transition-colors duration-200 hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div>
                <div className="flex items-center justify-between">
                  <Sparkles className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs font-medium tabular-nums text-zinc-500">
                    06
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                  Need Hooks That Stop the Scroll?
                </h3>
                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                  We develop multiple hook variations for every concept so your team can test and scale the highest-converting angles from the same shoot.
                </p>
              </div>
              <div className="mt-6">
                <PosterButton href="/contact" variant="primary" className="w-full min-h-[44px]">
                  Plan a Hook Workshop
                </PosterButton>
              </div>
            </article>
          </div>
        </div>

        {/* Short-Form Video Production vs. Video Editing */}
        <div>
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
              Short-Form Video Production vs. Video Editing
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200">
              Short-form video production and editing solve different operational needs. Choose the workflow that matches whether you need original filming or post-production for existing footage.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="group relative overflow-hidden rounded-2xl border border-purple-600/40 bg-[#121214] p-7 transition-colors duration-200 hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="flex items-center justify-between">
                <Clapperboard className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs tabular-nums text-zinc-500">01</span>
              </div>
              <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                Complete Short-Form Video Production
              </h3>
              <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                Best for brands needing fresh, ongoing vertical content created from concept to final platform delivery.
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
                {productionPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="flex items-center justify-between">
                <Scissors className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs tabular-nums text-zinc-500">02</span>
              </div>
              <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                Short-Form Video Editing Only
              </h3>
              <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                Best for creators or teams that already capture their own footage and need structured mobile editing.
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
                {editingOnlyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
