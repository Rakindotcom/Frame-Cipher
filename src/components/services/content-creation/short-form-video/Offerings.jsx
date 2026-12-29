import {
  Zap,
  FileText,
  Smartphone,
  Scissors,
  Type,
  Send,
  Check,
} from 'lucide-react'

const offerings = [
  {
    icon: Zap,
    num: '01',
    title: 'Concept & Hook Development',
    description:
      'A hook does not always need to be loud or dramatic — it needs to give the viewer a clear reason to continue watching.',
    bullets: [
      'Content concepts, hook development & opening lines',
      'Creative angles, story ideas & series concepts',
      'Visual references, platform considerations & multiple variations',
    ],
  },
  {
    icon: FileText,
    num: '02',
    title: 'Script & Content Structure',
    description:
      'Some short-form videos need a complete script, while founder-led Reels often work better with concise talking points or guided questions.',
    bullets: [
      'Short-form scripts, talking points & voiceover scripts',
      'Interview questions, scene structures & shot lists',
      'Product demo sequences, on-screen messaging & CTAs',
    ],
  },
  {
    icon: Smartphone,
    num: '03',
    title: 'Vertical Video Production',
    description:
      'We plan filming around the 9:16 vertical frame from the beginning — at your office, studio, retail environment, or approved location.',
    bullets: [
      'Talking-head, founder videos & guided interviews',
      'Product demonstrations, product shots & detail footage',
      'Workplace, lifestyle scenes, directed scenes & B-roll',
    ],
  },
  {
    icon: Scissors,
    num: '04',
    title: 'Short-Form Video Editing',
    description:
      'We choose editing techniques according to the content and brand rather than applying the same generic template to every video.',
    bullets: [
      'Fast-paced cuts, jump cuts & story pacing refinement',
      'B-roll integration, transitions, color correction & grading',
      'Sound effects, music integration & platform-specific cuts',
    ],
  },
  {
    icon: Type,
    num: '05',
    title: 'Captions, Graphics & Sound',
    description:
      'Visual and audio elements designed around mobile readability and consistent brand presentation.',
    bullets: [
      'Branded captions, subtitles, titles & lower thirds',
      'On-screen text & motion graphics',
      'Audio cleanup, sound effects, music & voiceover integration',
    ],
  },
  {
    icon: Send,
    num: '06',
    title: 'Platform-Ready Delivery',
    description:
      'Where required, we adapt the same production into tailored cuts, durations, or placements rather than delivering one generic file everywhere.',
    bullets: [
      'Instagram Reels, TikTok videos & YouTube Shorts',
      'Facebook Reels & paid social ad placements',
      'Website or landing-page vertical/square versions',
    ],
  },
]

export default function Offerings() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-3">
          <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
            What Our Short-Form Video Production Service Includes
          </h2>
          <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
            Our Short-Form Video Production Service covers the complete workflow from creative planning to final delivery.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {offerings.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.num}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">{item.num}</span>
                </div>
                <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">{item.description}</p>
                <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-4">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                        strokeWidth={2.5}
                      />
                      <span>{b}</span>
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
