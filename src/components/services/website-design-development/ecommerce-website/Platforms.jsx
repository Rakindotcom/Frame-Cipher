import { ShoppingBag, Boxes, Store, Code2 } from 'lucide-react'

const platformsList = [
  {
    title: 'Shopify',
    icon: ShoppingBag,
    desc: 'A strong option for merchants who want managed ecommerce infrastructure, straightforward store administration, and a broad ecosystem of apps and integrations.',
  },
  {
    title: 'WooCommerce',
    icon: Boxes,
    desc: 'A flexible option for businesses that want greater control over their WordPress content environment, plugins, store functionality, and customization.',
  },
  {
    title: 'Magento',
    icon: Store,
    desc: 'Suitable for larger or more complex ecommerce operations that need advanced product structures, B2B functionality, inventory requirements, or custom workflows.',
  },
  {
    title: 'Custom E-commerce Development',
    icon: Code2,
    desc: 'Custom development can be appropriate when standard platforms cannot meet specific functionality, integration, performance, or scalability requirements.',
  },
]

export default function Platforms() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            E-commerce Platforms We Work With.
          </h2>

          <p className="text-base text-zinc-300 sm:text-lg font-normal leading-relaxed">
            The right ecommerce platform depends on your catalog, budget, internal management needs, integrations, and future growth plans.
          </p>
        </div>

        {/* Nuxt Modality B: 4-Column Module Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {platformsList.map((platform, index) => {
            const Icon = platform.icon
            return (
              <div
                key={platform.title}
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

                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold tracking-tight text-white">
                    {platform.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 font-normal">
                    {platform.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
