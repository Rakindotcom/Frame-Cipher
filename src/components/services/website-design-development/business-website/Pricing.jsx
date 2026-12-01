import { Check, Minus } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const packages = [
  {
    name: 'Launch Kit',
    for: 'New businesses needing a focused, conversion-ready foundational site',
    price: '৳45,000 ($499)',
    pages: 'Up to 5 pages',
    timeline: '~1 week',
    features: [
      'Strategy & Consultation',
      'Core Site Architecture',
      'UI/UX Design',
      'Responsive Development & Hosting Setup',
      'Basic Lead Capture Forms',
      'Speed & SEO Optimization',
      '3 Revision Cycles',
    ],
  },
  {
    name: 'Growth Build',
    for: 'Established SMEs needing CRM integration and deeper architecture',
    price: '৳90,000 ($999)',
    pages: 'Up to 15 pages',
    timeline: '~2 weeks',
    featured: true,
    features: [
      'Strategy & Consultation',
      'Advanced Site Architecture',
      'UI/UX Design',
      'Responsive Development & Hosting Setup',
      'Lead Capture & Routing',
      'Speed & SEO Optimization',
      '5 Revision Cycles',
      'CRM Integration',
      'Analytics & Conversion Tracking Setup',
      'Custom Functionality (as scoped)',
    ],
  },
  {
    name: 'Enterprise Tech Build',
    for: 'Corporate brands with complex stack integrations and custom requirements',
    price: '৳180,000+ ($1,999+) / Custom Quote',
    pages: 'Up to 40+ pages',
    timeline: '~4 to 8 weeks',
    features: [
      'Strategy & Consultation',
      'Enterprise Site Architecture',
      'UI/UX Design',
      'Responsive Development & Hosting Setup',
      'Advanced Lead Capture Forms',
      'Speed & SEO Optimization',
      '10 Revision Cycles',
      'CRM Integration (multi-system)',
      'Full Analytics & Event Tracking',
      'Full Custom Functionality & APIs',
    ],
  },
]

const comparisonMatrix = [
  { feature: 'Best for', launch: 'New businesses needing a focused, conversion-ready foundational site', growth: 'Established SMEs needing CRM integration and deeper architecture', enterprise: 'Corporate brands with complex stack integrations and custom requirements' },
  { feature: 'Starting Price', launch: '৳45,000 ($499)', growth: '৳90,000 ($999)', enterprise: '৳180,000+ ($1,999+) / Custom Quote' },
  { feature: 'Page Count', launch: 'Up to 5 pages', growth: 'Up to 15 pages', enterprise: 'Up to 40+ pages' },
  { feature: 'Delivery Time', launch: '~1 week', growth: '~2 weeks', enterprise: '~4 to 8 weeks' },
  { feature: 'Strategy & Consultation', launch: true, growth: true, enterprise: true },
  { feature: 'Core Site Architecture', launch: true, growth: 'Included (advanced)', enterprise: 'Included (advanced)' },
  { feature: 'UI/UX Design', launch: true, growth: true, enterprise: true },
  { feature: 'Responsive Development & Hosting Setup', launch: true, growth: true, enterprise: true },
  { feature: 'Basic Lead Capture Forms', launch: true, growth: true, enterprise: true },
  { feature: 'Speed & SEO Optimization', launch: true, growth: true, enterprise: true },
  { feature: 'Revisions', launch: '3', growth: '5', enterprise: '10' },
  { feature: 'CRM Integration', launch: false, growth: true, enterprise: 'Included (multi-system)' },
  { feature: 'Analytics & Conversion Tracking Setup', launch: false, growth: true, enterprise: true },
  { feature: 'Custom Functionality', launch: false, growth: 'Included (as scoped)', enterprise: 'Included (full custom)' },
]

function MatrixCell({ val, isHighlighted }) {
  if (val === true || val === 'Included' || val === 'Yes') {
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-950/40 text-emerald-400">
        <Check className="h-3 w-3 stroke-[2.5]" />
      </span>
    )
  }

  if (val === false || val === '—' || val === 'None' || val === 'No') {
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-600">
        <Minus className="h-3 w-3 stroke-[2]" />
      </span>
    )
  }

  if (typeof val === 'string' && val.startsWith('Included ')) {
    const detail = val.replace(/^Included\s*/, '')
    return (
      <div className="inline-flex items-center gap-2">
        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-950/40 text-emerald-400">
          <Check className="h-3 w-3 stroke-[2.5]" />
        </span>
        <span className={isHighlighted ? "text-xs font-medium text-white" : "text-xs text-zinc-300"}>
          {detail}
        </span>
      </div>
    )
  }

  return <span className={isHighlighted ? "text-white font-medium tabular-nums" : "text-zinc-300 tabular-nums"}>{val}</span>
}

export default function Pricing() {
  return (
    <section id="pricing" className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          {/* H2 Complete Solid White Rule (Directive 3) */}
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Business Website Development Pricing.
          </h2>
          <p className="text-base text-zinc-300 sm:text-lg font-normal leading-relaxed">
            Business website development is custom-quoted based on engagement level, from a foundational Launch Kit for new businesses to a comprehensive Enterprise Tech Build for established SMEs and corporate brands. Pricing typically depends on site complexity, CRM/tool integrations, custom functionality, and timeline.
          </p>
        </div>

        {/* 3 Nuxt-Grade Module Cards Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {packages.map((pkg) => (
            <article
              key={pkg.name}
              className={`group relative flex flex-col justify-between rounded-2xl border p-7 sm:p-8 transition-all duration-300 overflow-hidden ${
                pkg.featured
                  ? 'border-purple-600/60 bg-[#121214] shadow-[0_10px_35px_rgba(147,51,234,0.15)] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600 before:to-transparent'
                  : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent'
              }`}
            >
              <div>
                <h3 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-white tabular-nums whitespace-nowrap">
                  {pkg.name}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-zinc-400 font-normal">
                  {pkg.for}
                </p>

                <div className="mt-6 border-y border-white/[0.06] py-5">
                  <span className="font-mono text-xs uppercase tracking-wider text-purple-400 font-semibold">Starting Price</span>
                  <div className="mt-1 font-mono text-2xl font-medium text-white sm:text-3xl tabular-nums">
                    {pkg.price}
                  </div>
                  <div className="mt-3 flex justify-between border-t border-white/[0.06] pt-2 font-mono text-xs text-zinc-400 tabular-nums">
                    <span>Scope: {pkg.pages}</span>
                    <span>Timeline: {pkg.timeline}</span>
                  </div>
                </div>

                <ul className="mt-6 space-y-2.5 text-xs sm:text-sm text-zinc-300">
                  {pkg.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-white/[0.06] pt-6">
                <PosterButton
                  href="/contact"
                  variant={pkg.featured ? 'accent' : 'outline'}
                  className="w-full text-center"
                >
                  Choose {pkg.name}
                </PosterButton>
              </div>
            </article>
          ))}
        </div>

        {/* COMPARISON MATRIX (Modality G) */}
        <div className="mt-20">
          <div className="mb-8 max-w-3xl space-y-3">
            <span className="font-mono text-xs uppercase tracking-wider text-purple-400 font-semibold">
              Side-by-Side Breakdown
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-white tabular-nums whitespace-nowrap">
              Technical Architecture &amp; Platform Comparison.
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 font-normal">
              Compare features, revision allowances, and technical capabilities across all three engagement tiers.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214]">
            <div className="overflow-x-auto scrollbar-none">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-[#151518]/60 font-mono text-xs uppercase tracking-wider text-zinc-400">
                    <th className="py-4 px-6 font-semibold">Capability / Tier</th>
                    <th className="py-4 px-6 font-semibold">Launch Kit</th>
                    <th className="py-4 px-6 font-semibold text-purple-400">Growth Build</th>
                    <th className="py-4 px-6 font-semibold">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm text-zinc-300">
                  {comparisonMatrix.map((row, rIdx) => (
                    <tr key={rIdx} className="transition-colors hover:bg-white/[0.02]">
                      <td className="py-4 px-6 font-medium text-white">{row.feature}</td>
                      <td className="py-4 px-6"><MatrixCell val={row.launch} /></td>
                      <td className="py-4 px-6 bg-purple-950/10"><MatrixCell val={row.growth} isHighlighted /></td>
                      <td className="py-4 px-6"><MatrixCell val={row.enterprise} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
