import { Compass, Sliders, Mic, Film, Check } from 'lucide-react'

const retentionPillars = [
  {
    icon: Compass,
    title: 'Strong Openings & Clear Structure',
    description:
      'The opening should establish what the video is about and why the viewer should continue. We structure introductions around the subject instead of adding unnecessary production sequences before the main content.',
  },
  {
    icon: Sliders,
    title: 'Purposeful Pacing & Visual Variation',
    description:
      'Long-form videos need room for information, but unnecessary pauses and repetition can make them harder to watch. We balance natural delivery with purposeful editing and use visual changes where they support the content.',
  },
  {
    icon: Mic,
    title: 'Clean Audio, Lighting & Framing',
    description:
      'Viewers spend much longer with long-form content, so production consistency matters across every minute of runtime.',
    checks: [
      'Speaker framing',
      'Camera angles',
      'Lighting',
      'Microphone placement',
      'Background',
      'Audio levels',
      'Location conditions',
    ],
  },
  {
    icon: Film,
    title: 'B-Roll, Graphics & Supporting Visuals',
    description:
      'Supporting visuals can make an explanation easier to understand while adding variation to longer sections. Depending on the project, these may include product footage, screen recordings, text, graphics, diagrams, images, or motion elements.',
  },
]

export default function RetentionStrategy() {
  return (
    <section
      id="retention-strategy"
      className="scroll-mt-24 border-t border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            YouTube Videos Built for Long-Form Retention
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            Long-form retention is not about making every edit faster. It is about keeping the content clear, relevant, and visually engaging.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {retentionPillars.map((pillar, idx) => {
            const Icon = pillar.icon
            return (
              <article
                key={pillar.title}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs font-medium tabular-nums text-zinc-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                  {pillar.description}
                </p>
                {pillar.checks && (
                  <ul className="mt-5 grid gap-2.5 border-t border-white/[0.06] pt-4 sm:grid-cols-2">
                    {pillar.checks.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-zinc-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                        <span>{item}</span>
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
