import { Target, Layout, MousePointer, ShieldCheck, Split, Zap } from 'lucide-react'

const conversionOptimizations = [
  {
    title: 'Message-to-Market Match',
    icon: Target,
    desc: 'The headline, offer, imagery, benefits, and CTA should reflect what visitors expected when they clicked the campaign.',
  },
  {
    title: 'Conversion-Focused Page Structure',
    icon: Layout,
    desc: 'We structure the page around the information visitors need before acting, including the value proposition, benefits, proof, objections, and final CTA.',
  },
  {
    title: 'CTA & Form Optimization',
    icon: MousePointer,
    desc: 'We consider CTA wording, placement, form length, required fields, and the amount of information requested based on the conversion goal.',
  },
  {
    title: 'Trust & Social Proof',
    icon: ShieldCheck,
    desc: 'Relevant testimonials, ratings, client logos, results, guarantees, or other proof can be used to reduce hesitation where genuine evidence is available.',
  },
  {
    title: 'A/B Testing Readiness',
    icon: Split,
    desc: 'Where included in the project, we can structure the page so headlines, offers, CTAs, sections, or design variations can be tested without rebuilding the entire page.',
  },
]

export default function ConversionOptimization() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Conversion Optimization for Landing Pages.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300 font-normal">
            A landing page should make the desired action easier, clearer, and more convincing. We consider the full conversion path rather than treating design as the finished product.
          </p>
        </div>

        {/* Nuxt Modality B: 3-Column Module Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {conversionOptimizations.map((opt, index) => {
            const Icon = opt.icon
            return (
              <div
                key={opt.title}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg md:text-xl font-semibold tracking-tight text-white">
                    {opt.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 font-normal">
                    {opt.desc}
                  </p>
                </div>
              </div>
            )
          })}

          {/* 6th Slot: Page Speed Velocity Card */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between">
                <Zap
                  className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  06
                </span>
              </div>

              <h3 className="mt-5 font-heading text-lg md:text-xl font-semibold tracking-tight text-white">
                Sub-Second Render Velocity
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 font-normal">
                Minified runtime dependencies and aggressive asset caching ensure high-intent mobile visitors never bounce due to laggy page loads.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
