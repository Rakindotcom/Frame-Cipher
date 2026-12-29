import { Printer, Monitor, Check } from 'lucide-react'

const printSpecs = [
  'CMYK color setup & appropriate image resolution',
  'Bleed, trim areas & safe margins',
  'Correct page dimensions & printer-specific specs',
  'Packaging dielines & print-ready PDF files',
  'Correct font handling & export settings',
]

const digitalSpecs = [
  'RGB color & screen-appropriate typography',
  'Specific pixel dimensions & multiple aspect ratios',
  'Optimized image sizes & web-friendly exports',
  'Platform-specific formats tailored to each placement',
]

export default function ProductionStandards() {
  return (
    <section
      id="production-standards"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            Print &amp; Digital Graphic Design Require Different Production Standards
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            Print and digital assets can share the same visual identity, but their production requirements are different. We prepare each version for its intended environment instead of simply resizing one design into every format.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between">
              <Printer
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs tabular-nums text-zinc-500">01</span>
            </div>
            <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
              Print Design
            </h3>
            <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
              Prepared according to agreed press, paper, and manufacturer production specifications.
            </p>
            <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
              {printSpecs.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between">
              <Monitor
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs tabular-nums text-zinc-500">02</span>
            </div>
            <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
              Digital Design
            </h3>
            <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
              Engineered for sharp display clarity across websites, presentations, ad networks, and social placements.
            </p>
            <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
              {digitalSpecs.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}
