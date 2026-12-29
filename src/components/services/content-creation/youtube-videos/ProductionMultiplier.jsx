import { PlayCircle, Smartphone, Share2, Film, Image as ImageIcon } from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const outputs = [
  {
    icon: PlayCircle,
    title: 'Main YouTube Video',
    description: 'The full long-form interview, presentation, or educational episode.',
  },
  {
    icon: Smartphone,
    title: 'YouTube Shorts',
    description: 'Selected moments adapted into vertical videos for discovery.',
  },
  {
    icon: Share2,
    title: 'Instagram Reels & TikTok Clips',
    description: 'Additional short-form versions tailored for social platforms.',
  },
  {
    icon: Film,
    title: 'Promotional Clips',
    description: 'Short excerpts that can promote the full video across channels.',
  },
  {
    icon: ImageIcon,
    title: 'Thumbnail Assets',
    description: 'Photography captured during the production for the final thumbnail.',
  },
]

export default function ProductionMultiplier() {
  return (
    <section
      id="one-shoot-multiple-assets"
      className="scroll-mt-24 border-t border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              One Shoot, Multiple YouTube &amp; Social Assets
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              A well-planned production session can create more than one finished asset. For example, a founder interview can produce your primary long-form video alongside vertical clips and thumbnail stills — making recurring content production more efficient while keeping the original long-form video as the primary asset.
            </p>
          </div>
          <PosterButton href="/contact" variant="primary" className="min-h-[48px] shrink-0">
            Plan a Multi-Video Production Session
          </PosterButton>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {outputs.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs tabular-nums text-zinc-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-lg font-medium tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                  {item.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
