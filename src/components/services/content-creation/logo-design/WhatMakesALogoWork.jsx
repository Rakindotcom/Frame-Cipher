import {
  Sparkles,
  Zap,
  Maximize2,
  Contrast,
  Eye,
  Compass,
  Check,
} from 'lucide-react'

const principles = [
  {
    icon: Sparkles,
    title: 'Distinctiveness',
    description:
      'A logo should have enough visual distinction to separate the business from other brands in the same category. We review relevant competitors and category conventions during discovery so the design direction is not developed in isolation.',
  },
  {
    icon: Zap,
    title: 'Simplicity & Memorability',
    description:
      'A logo often needs to communicate quickly. Unnecessary detail can make a mark harder to recognize, reproduce, and remember. We aim for a clear visual idea that remains useful across different applications.',
  },
  {
    icon: Maximize2,
    title: 'Scalability',
    description:
      'A logo should work at both large and small sizes. Where necessary, simplified icon or responsive versions can be developed for smaller applications.',
    checks: [
      'Website headers & social profile images',
      'Favicons & app icons',
      'Business cards & packaging',
      'Signage & presentation materials',
    ],
  },
  {
    icon: Contrast,
    title: 'Color & Monochrome Performance',
    description:
      'A logo should not depend entirely on color to remain recognizable. We prepare appropriate color, monochrome, and reversed versions so the mark can work across different backgrounds and production conditions.',
  },
  {
    icon: Eye,
    title: 'Standalone Recognition',
    description:
      'A logo should be able to function without relying on a tagline or explanatory text to make the mark usable. The supporting brand message can change over time; the logo needs to remain a practical identifier on its own.',
  },
  {
    icon: Compass,
    title: 'Competitive Distinction',
    description:
      'Being different is not enough if the mark still looks too similar to competitors. We consider category conventions and relevant competitor identities during the design process to help create a visual direction that is appropriate for the market without simply copying what is already common.',
  },
]

export default function WhatMakesALogoWork() {
  return (
    <section
      id="what-makes-a-logo-work"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            What Makes a Logo Work
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            A strong logo needs to function as an identifier, not simply as an attractive graphic.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {principles.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs tabular-nums text-zinc-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                  {item.description}
                </p>
                {item.checks && (
                  <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                    {item.checks.map((c) => (
                      <li key={c} className="flex items-start gap-2 text-sm text-zinc-200">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
