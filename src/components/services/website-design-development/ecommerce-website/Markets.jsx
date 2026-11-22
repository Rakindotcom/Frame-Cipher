import { Check, MapPin, Globe } from 'lucide-react'

const bangladeshEcommercePoints = [
  'bKash, Nagad, and other supported local payment methods',
  'Cash on Delivery workflows',
  'Courier and delivery integrations',
  'WhatsApp and direct-call communication',
  'Bangla-English product and store content',
  'Google Maps and local business information',
  'Mobile-first shopping experiences',
  'Bangladesh-focused ecommerce SEO',
]

const internationalEcommercePoints = [
  'International payment methods',
  'Currencies and multi-language support',
  'Delivery requirements per market',
  'Market-specific shopping behavior',
]

export default function Markets() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            E-commerce Website Development for the Bangladesh Market.
          </h2>

          <p className="text-base text-zinc-300 sm:text-lg font-normal leading-relaxed">
            Bangladeshi ecommerce businesses often need to account for local payment methods, delivery expectations, mobile-first shopping, and direct customer communication.
          </p>
        </div>

        {/* 2-Column Nuxt-Grade Module Architecture */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 1: Domestic Commerce */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between">
                <MapPin
                  className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  01
                </span>
              </div>

              <h3 className="mt-5 font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white">
                Where relevant, we can support:
              </h3>

              <ul className="mt-6 space-y-3 text-sm text-zinc-300 sm:text-base">
                {bangladeshEcommercePoints.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-3">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span className="leading-snug">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 2: Global Commerce */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between">
                <Globe
                  className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  02
                </span>
              </div>

              <h3 className="mt-5 font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white">
                Serving Global Merchants
              </h3>

              <p className="mt-3 text-sm text-zinc-300 sm:text-base leading-relaxed font-normal">
                For merchants targeting customers outside Bangladesh, we can also consider:
              </p>

              <ul className="mt-4 space-y-3 text-sm text-zinc-300 sm:text-base">
                {internationalEcommercePoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span className="leading-snug">{pt}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm text-zinc-400 border-t border-white/[0.06] pt-4 leading-relaxed sm:text-base">
                Your store should be built around the market you actually sell into, not around a generic ecommerce template.
              </p>
            </div>

            <div className="mt-8 border-t border-white/[0.06] pt-4 font-mono text-xs text-zinc-500">
              <span>Global reach: US, UK, Australia, Canada, UAE &amp; Cross-border commerce</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
