import {
  ShoppingCart,
  Package,
  Store,
  ShoppingBag,
  Sparkles,
  Factory,
  Users,
} from 'lucide-react'

const audiences = [
  {
    icon: ShoppingCart,
    title: 'Ecommerce Brands',
    description: 'For businesses selling through their own websites or online stores.',
  },
  {
    icon: Package,
    title: 'Amazon & Marketplace Sellers',
    description: 'For businesses that need marketplace-ready product imagery and consistent listing coverage.',
  },
  {
    icon: Store,
    title: 'Daraz & Local Ecommerce Sellers',
    description: 'For Bangladesh-based sellers building or improving product catalogs.',
  },
  {
    icon: ShoppingBag,
    title: 'Fashion & Apparel Brands',
    description: 'For clothing, accessories, footwear, and fashion collections requiring product and lifestyle imagery.',
  },
  {
    icon: Sparkles,
    title: 'Beauty & Consumer Product Brands',
    description: 'For cosmetics, skincare, personal care, packaged products, and consumer categories.',
  },
  {
    icon: Factory,
    title: 'Manufacturers & Export Businesses',
    description: 'For companies needing professional product imagery for catalogs, websites, buyers, distributors, or marketing.',
  },
  {
    icon: Users,
    title: 'Agencies & Marketing Teams',
    description: 'For teams needing a reliable photography partner for campaigns, launches, catalogs, or ongoing production.',
  },
]

export default function TargetAudience() {
  return (
    <section
      id="who-it-is-for"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            Who Our Product Photography Service Is For
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            Suitable for businesses that need professional product visuals for selling, marketing, or presenting physical products.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((item, idx) => {
            const Icon = item.icon
            const isLastFull = idx === audiences.length - 1
            return (
              <article
                key={item.title}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
                  isLastFull ? 'sm:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs tabular-nums text-zinc-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 max-w-3xl text-sm font-normal leading-relaxed text-zinc-300">
                  {item.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
