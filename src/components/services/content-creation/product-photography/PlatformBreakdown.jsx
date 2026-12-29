import { Package, Store, ShoppingCart, Megaphone, Check } from 'lucide-react'

const platforms = [
  {
    icon: Package,
    title: 'Amazon Product Photography',
    description:
      "Planned around Amazon's pure white-background main image requirements and category specifications from the start, alongside secondary angles, detail shots, and product-in-use variants.",
    items: [
      'Pure white-background main product images',
      'Additional product angles & detail images',
      'Product-in-use photography & color/finish details',
      'Marketplace-ready exports checked against category rules',
    ],
  },
  {
    icon: Store,
    title: 'Daraz Product Photography',
    description:
      'Planned around accurate product depiction and current Daraz Seller Center image guidelines so listings stay clean and compliant.',
    items: [
      'Clear product presentation & consistent angles',
      'Appropriate backgrounds & accurate representation',
      'Product variations & marketplace-ready final files',
    ],
  },
  {
    icon: ShoppingCart,
    title: 'Shopify & Ecommerce Store Photography',
    description:
      'Brand-led product photography designed for flexible independent ecommerce stores and product pages.',
    items: [
      'White-background, lifestyle & detail shots',
      'Collection imagery & product variation sets',
      'Campaign photography & social/advertising crops',
    ],
  },
  {
    icon: Megaphone,
    title: 'Social Media & Advertising Photography',
    description:
      'Compositions planned around Facebook, Instagram, paid ads, launches, website banners, and seasonal campaigns — framed for every required aspect ratio during the shoot.',
    items: [
      'Facebook, Instagram & social media campaigns',
      'Paid advertising creatives & product launches',
      'Website banners, landing pages & seasonal campaigns',
    ],
  },
]

export default function PlatformBreakdown() {
  return (
    <section
      id="platforms"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            Product Photography for Amazon, Daraz, Shopify &amp; Social Media
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            Different platforms have different requirements and different visual contexts. Where a single shoot needs to serve multiple channels, we plan framing and shot lists with those final formats in mind.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {platforms.map((platform, idx) => {
            const Icon = platform.icon
            return (
              <article
                key={platform.title}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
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
                  {platform.title}
                </h3>
                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                  {platform.description}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
                  {platform.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
