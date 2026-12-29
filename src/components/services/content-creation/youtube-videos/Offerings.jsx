import {
  FileText,
  Camera,
  Scissors,
  Image as ImageIcon,
  Layers,
  Check,
} from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const modules = [
  {
    icon: FileText,
    title: 'Pre-Production & Scripting',
    description:
      'We help turn an idea into a production-ready plan. Planning before filming helps ensure the shoot captures what the final edit actually needs.',
    items: [
      'Content outline',
      'Scriptwriting',
      'Talking points',
      'Interview questions',
      'Shot lists',
      'Location planning',
      'Production schedule',
      'Presenter preparation',
    ],
  },
  {
    icon: Camera,
    title: 'Filming & Direction',
    description:
      'We handle filming according to the format and production requirements. Filming can take place at your business location, an approved external location, or a suitable studio setup.',
    items: [
      'Camera setup',
      'Multi-camera coverage',
      'Lighting',
      'Audio recording',
      'Presenter direction',
      'Interview direction',
      'Product footage',
      'B-roll & additional takes',
    ],
  },
  {
    icon: Scissors,
    title: 'Editing & Post-Production',
    description:
      "The edit turns the raw footage into the finished YouTube experience. The edit is structured around the video's purpose rather than simply following the order in which footage was recorded.",
    items: [
      'Long-form & dialogue editing',
      'B-roll integration',
      'Graphics, lower-thirds & motion elements',
      'Screen recordings',
      'Color correction & color grading',
      'Audio mixing',
      'Captions or subtitles',
      'Final quality control',
    ],
  },
  {
    icon: ImageIcon,
    title: 'Thumbnail & Cover Asset Production',
    description:
      'We can produce the thumbnail asset alongside the video. This is production of the actual visual asset; broader YouTube channel strategy and thumbnail testing fall under YouTube Management.',
    items: [
      'Thumbnail concept',
      'Thumbnail photography',
      'Image selection',
      'Graphic design',
      'Text treatment & brand styling',
      'Multiple creative directions where required',
    ],
  },
  {
    icon: Layers,
    title: 'Multi-Format Production',
    description:
      'A YouTube production can also create supporting assets where the project requires them.',
    items: [
      'YouTube Shorts',
      'Instagram Reels',
      'TikTok cutdowns',
      'Promotional clips',
      'Additional video versions',
      'Supporting thumbnail assets',
    ],
  },
]

export default function Offerings() {
  return (
    <section
      id="offerings"
      className="scroll-mt-24 border-t border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              What Our YouTube Video Production Service Includes
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              Every stage of production is planned around the final viewing experience, from scripting and camera setup through editing and thumbnail delivery.
            </p>
          </div>
          <PosterButton href="/contact" variant="primary" className="min-h-[48px] shrink-0">
            Request a YouTube Video Production Quote
          </PosterButton>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod, idx) => {
            const Icon = mod.icon
            const isWide = idx === 4
            return (
              <article
                key={mod.title}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs font-medium tabular-nums text-zinc-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                  {mod.title}
                </h3>
                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                  {mod.description}
                </p>
                <ul
                  className={`mt-5 space-y-2.5 border-t border-white/[0.06] pt-4 ${
                    isWide ? 'grid sm:grid-cols-2 sm:gap-x-6 sm:space-y-0 sm:gap-y-2.5' : ''
                  }`}
                >
                  {mod.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-zinc-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
