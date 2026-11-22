import { Check, Compass, Palette, Code2, Search, BarChart3, Rocket } from 'lucide-react'

const includedCategories = [
  {
    title: 'Strategy & Planning',
    tag: '01',
    icon: Compass,
    items: [
      'Business and audience discovery',
      'Buyer journey and conversion planning',
      'Sitemap and page structure',
      'Competitor and market review',
      'Content requirements and page planning',
    ],
  },
  {
    title: 'UI/UX Design',
    tag: '02',
    icon: Palette,
    items: [
      'Wireframes and page layouts',
      'Conversion-focused CTA placement',
      'Brand-aligned visual design',
      'Mobile-first responsive layouts',
      'Review and approval checkpoints',
    ],
  },
  {
    title: 'Website Development',
    tag: '03',
    icon: Code2,
    items: [
      'Responsive front-end development',
      'CMS or custom development based on requirements',
      'Contact and lead capture forms',
      'Content integration',
      'Essential third-party integrations',
    ],
  },
  {
    title: 'SEO-Ready Foundation',
    tag: '04',
    icon: Search,
    items: [
      'Clean URL structure',
      'Logical page and heading hierarchy',
      'Metadata implementation',
      'XML sitemap setup',
      'Image and media optimization',
      'Internal linking foundations',
      'Search engine-friendly technical structure',
    ],
  },
  {
    title: 'Tracking & Lead Management',
    tag: '05',
    icon: BarChart3,
    items: [
      'Analytics setup',
      'Conversion tracking where required',
      'Form and lead routing',
      'CRM integration based on compatibility',
      'Marketing and communication tool integration',
    ],
  },
  {
    title: 'Testing & Launch',
    tag: '06',
    icon: Rocket,
    items: [
      'Mobile and desktop testing',
      'Browser compatibility checks',
      'Form and integration testing',
      'Performance review',
      'Launch support',
      'Agreed handover guidance',
    ],
  },
]

export default function Included() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          {/* H2 Complete Solid White Rule (Directive 3) */}
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            What&apos;s Included in Our Development Service.
          </h2>
          <p className="text-base text-zinc-300 sm:text-lg font-normal leading-relaxed">
            Every business website project is scoped around your requirements, but our standard approach covers the core elements needed to launch a professional, usable, and lead-focused website.
          </p>
        </div>

        {/* Nuxt-Grade Module Cards Grid (Independent 3-Column Grid with gap-6) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {includedCategories.map((cat) => {
            const Icon = cat.icon
            return (
              <article
                key={cat.tag}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  {/* Top Row: Bare Deep Purple Lucide Icon & Monospace Sequence Index */}
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {cat.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold text-white tracking-tight">
                    {cat.title}
                  </h3>

                  <ul className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-5 text-xs sm:text-sm text-zinc-300">
                    {cat.items.map((item, iIdx) => (
                      <li key={iIdx} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-white/[0.06] font-mono text-xs text-zinc-400 flex items-center justify-between">
                  <span>Standard Inclusions</span>
                  <span className="text-purple-400 font-semibold">Scope Verified</span>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
