import { Search, Compass, Code2, CheckCircle2, Rocket } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Initial Consultation',
    description: 'We review your current site (if any), your sales process, and where leads are currently getting lost.',
  },
  {
    number: '02',
    icon: Compass,
    title: 'Strategy & Architecture Planning',
    description: 'We map your site structure around your actual buyer journey and define the scope before development starts.',
  },
  {
    number: '03',
    icon: Code2,
    title: 'Design & Development',
    description: 'UI/UX design comes first, with review checkpoints, followed by build and CRM/marketing-tool integration.',
  },
  {
    number: '04',
    icon: CheckCircle2,
    title: 'Quality Check & Testing',
    description: 'Speed, mobile responsiveness, form/CRM functionality, and cross-browser testing before anything goes live.',
  },
  {
    number: '05',
    icon: Rocket,
    title: 'Launch & Handoff',
    description: 'We go live, confirm lead capture is working correctly, and walk you through next-step guidance.',
  },
]

export default function Process() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          {/* H2 Complete Solid White Rule (Directive 3) */}
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Our Business Website Development Process.
          </h2>
          <p className="text-base text-zinc-300 sm:text-lg font-normal leading-relaxed">
            Our process is built around visibility at every stage, not a black-box handoff at the end.
          </p>
        </div>

        {/* Nuxt-Grade Module Cards Grid (Independent 5-Column Grid with gap-6) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <article
                key={step.number}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  {/* Top Row: Bare Deep Purple Lucide Icon & Monospace Step Phase */}
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg font-semibold tracking-tight text-white">
                    {step.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm font-normal leading-relaxed text-zinc-300">
                    {step.description}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-white/[0.06] font-mono text-[10px] uppercase tracking-wider text-purple-400 font-semibold">
                  Checkpoint Approved
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
