import { UserCheck, Briefcase, Store, Repeat, FileCode2, Building2 } from 'lucide-react'

const businessModels = [
  {
    title: 'B2C E-commerce',
    icon: UserCheck,
    desc: 'Direct-to-consumer stores designed around product discovery, fast checkout, promotions, customer accounts, and repeat purchases.',
  },
  {
    title: 'B2B E-commerce',
    icon: Briefcase,
    desc: 'Stores for businesses that may need account-based pricing, bulk orders, quote requests, approval workflows, or custom purchasing processes.',
  },
  {
    title: 'Multi-Vendor Marketplaces',
    icon: Store,
    desc: 'Platforms where multiple sellers manage products and customers purchase from different vendors through one marketplace.',
  },
  {
    title: 'Subscription Commerce',
    icon: Repeat,
    desc: 'Stores supporting recurring products, memberships, subscriptions, or scheduled purchases where the selected platform supports the required workflow.',
  },
  {
    title: 'Digital Products',
    icon: FileCode2,
    desc: 'Online stores for software, courses, downloadable products, memberships, licenses, and other non-physical products.',
  },
  {
    title: 'Omnichannel & Retail Businesses',
    icon: Building2,
    desc: 'Ecommerce websites that need to work alongside physical stores, POS systems, inventory systems, or other sales channels where supported.',
  },
]

export default function Models() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            E-commerce Solutions for Different Business Models.
          </h2>

          <p className="text-base text-zinc-300 sm:text-lg font-normal leading-relaxed">
            Not every online store works the same way. The right website structure depends on what you sell, who you sell to, and how customers purchase from you.
          </p>
        </div>

        {/* Nuxt Modality B: 3-Column Module Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {businessModels.map((model, index) => {
            const Icon = model.icon
            return (
              <div
                key={model.title}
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
                    {model.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 font-normal">
                    {model.desc}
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
