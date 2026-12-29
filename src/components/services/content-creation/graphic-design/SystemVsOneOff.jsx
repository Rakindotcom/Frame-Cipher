import { FileText, Layers, Check } from 'lucide-react'

const oneOffItems = [
  'One brochure or company profile',
  'One presentation or pitch deck',
  'One business card set or event material',
  'One product label, promotional banner, or sales sheet',
]

const systemItems = [
  'Multiple product variants & packaging SKUs',
  'Monthly marketing materials & campaign creative sets',
  'Recurring presentations & multiple sales documents',
  'Large catalogues & internal business documents',
]

const reusableRules = [
  'Typography & heading hierarchy',
  'Color usage & image treatment',
  'Icon styles, layout structures & page grids',
  'Information blocks, charts & data visualization',
  'Cover, section & product presentation layouts',
]

export default function SystemVsOneOff() {
  return (
    <section
      id="system-vs-one-off"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            Design Systems vs. One-Off Graphic Design
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            A one-off design solves an immediate requirement. A design system becomes more valuable when the same business needs new materials repeatedly. We recommend the approach based on your actual requirements rather than automatically pushing every project toward a retainer.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between">
              <FileText
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs tabular-nums text-zinc-500">01</span>
            </div>
            <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
              When a One-Off Design Makes Sense
            </h3>
            <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
              {oneOffItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="group relative overflow-hidden rounded-2xl border border-purple-600/40 bg-[#121214] p-7 transition-colors duration-200 hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between">
              <Layers
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs tabular-nums text-zinc-500">02</span>
            </div>
            <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
              When a Design System Makes More Sense
            </h3>
            <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
              {systemItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
          <h3 className="font-heading text-xl font-medium tracking-tight text-white">
            Reusable System Rules We Can Establish
          </h3>
          <ul className="mt-5 grid gap-3 border-t border-white/[0.06] pt-5 sm:grid-cols-2 lg:grid-cols-3">
            {reusableRules.map((rule) => (
              <li key={rule} className="flex items-start gap-2.5 text-sm text-zinc-200">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
