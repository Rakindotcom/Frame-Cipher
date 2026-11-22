import { Check, MapPin, Globe } from 'lucide-react'

const bangladeshMarketPoints = [
  'Bangla-English content requirements',
  'Mobile-first browsing behavior',
  'WhatsApp and direct-call communication',
  'Local business locations and Google Maps',
  'bKash and Nagad considerations for suitable eCommerce projects',
  'Local service-area information',
  'Bangladesh-focused content and SEO requirements',
]

const internationalBusinessPoints = [
  'Target market and audience expectations',
  'Language and content requirements',
  'Platform requirements per market',
  'Business workflow and conversion path',
]

export default function Markets() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          {/* H2 Complete Solid White Rule (Directive 3) */}
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Business Websites for the Bangladesh Market.
          </h2>
          <p className="text-base text-zinc-300 sm:text-lg font-normal leading-relaxed">
            A website for a Bangladeshi business may need different communication, contact, and conversion considerations than a website built for another market.
          </p>
        </div>

        {/* Nuxt-Grade Module Cards Grid (Independent 2-Column Grid with gap-6) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Domestic Focus */}
          <article className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 sm:p-10 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-4 mb-6">
                <MapPin className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  01 &middot; Domestic Focus
                </span>
              </div>

              <h3 className="font-heading text-xl sm:text-2xl font-semibold text-white tracking-tight">
                Where relevant, we can account for:
              </h3>

              <ul className="mt-6 space-y-3 text-sm sm:text-base text-zinc-300">
                {bangladeshMarketPoints.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} />
                    <span className="leading-snug">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-white/[0.06] pt-4 font-mono text-xs text-zinc-400">
              Optimized for domestic conversion, speed, and mobile responsiveness
            </div>
          </article>

          {/* International Standards */}
          <article className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 sm:p-10 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-4 mb-6">
                <Globe className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  02 &middot; International Standards
                </span>
              </div>

              <h3 className="font-heading text-xl sm:text-2xl font-semibold text-white tracking-tight">
                Serving Global Clients
              </h3>

              <p className="mt-3 text-sm sm:text-base text-zinc-400 font-normal">
                In those projects, we consider:
              </p>

              <ul className="mt-4 space-y-3 text-sm sm:text-base text-zinc-300">
                {internationalBusinessPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} />
                    <span className="leading-snug">{pt}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-t border-white/[0.06] pt-4 text-sm leading-relaxed text-zinc-400 font-normal">
                The goal is not to build a &ldquo;Bangladesh version&rdquo; or an &ldquo;international version&rdquo; by default. The website structure should match the market your business actually serves.
              </p>
            </div>

            <div className="mt-8 border-t border-white/[0.06] pt-4 font-mono text-xs text-zinc-400">
              Served clients across: US, UK, Australia, Canada, UAE &amp; Bangladesh
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
