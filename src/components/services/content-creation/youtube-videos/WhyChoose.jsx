import {
  Users,
  Clapperboard,
  PlayCircle,
  Layers,
  Share2,
  Globe,
} from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const advantages = [
  {
    icon: Users,
    title: 'One In-House Creative Team',
    desc: 'Concept, filming, editing, design, and delivery stay connected through one in-house team.',
  },
  {
    icon: Clapperboard,
    title: 'Production Planned Around the Final Edit',
    desc: 'We plan the shoot with the finished video in mind. Required camera coverage, B-roll, audio, graphics, and supporting visuals are considered before filming begins.',
  },
  {
    icon: PlayCircle,
    title: 'YouTube-Focused Long-Form Workflow',
    desc: 'The production process is designed around YouTube content rather than treating YouTube as an afterthought for a generic corporate video.',
  },
  {
    icon: Layers,
    title: 'Batch Production Capability',
    desc: 'Businesses producing content regularly can plan multiple videos around one production session where the format allows it.',
  },
  {
    icon: Share2,
    title: 'Multi-Platform Content Capability',
    desc: 'The same production can support long-form YouTube content alongside Shorts, Reels, TikTok clips, and promotional assets.',
  },
  {
    icon: Globe,
    title: 'Bangladesh-Based, Built for International Audiences',
    desc: 'Framecipher is based in Bangladesh and works with businesses targeting both local and international audiences.',
  },
]

export default function WhyChoose() {
  return (
    <section
      id="why-choose"
      className="scroll-mt-24 border-t border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              Why Choose Framecipher for YouTube Video Production
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              In-house production discipline built specifically for long-form YouTube clarity, audio consistency, and repeatable output.
            </p>
          </div>
          <PosterButton href="/contact" variant="primary" className="min-h-[48px] shrink-0">
            Talk to Our YouTube Production Team
          </PosterButton>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs font-medium tabular-nums text-zinc-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                  {item.desc}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
