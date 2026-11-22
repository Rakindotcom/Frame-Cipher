import { FileSearch, Code, Link2, Filter, Compass, Image, ShoppingBag, ShieldAlert } from 'lucide-react'

const seoFoundations = [
  {
    title: 'Product & Category Architecture',
    icon: Compass,
    desc: 'We structure categories, subcategories, product pages, and internal links so shoppers and search engines can understand how products relate to each other.',
  },
  {
    title: 'Product Schema & Rich Results',
    icon: Code,
    desc: 'Relevant structured data can be implemented for product information such as price, availability, reviews, and other supported attributes.',
  },
  {
    title: 'Canonical URLs & Duplicate Content',
    icon: Link2,
    desc: 'Variant-heavy stores can generate multiple URLs for similar content. We consider canonicalization and URL handling where required to reduce unnecessary duplication.',
  },
  {
    title: 'Faceted Navigation',
    icon: Filter,
    desc: 'Filters and sorting can create large numbers of URL combinations. We consider indexation and crawl behavior when implementing ecommerce filtering.',
  },
  {
    title: 'Sitemap & Indexation',
    icon: FileSearch,
    desc: 'XML sitemaps, indexing controls, and important technical settings are reviewed as part of the website structure.',
  },
  {
    title: 'Image & Performance Optimization',
    icon: Image,
    desc: 'Product images are optimized where possible, while responsive layouts and performance considerations help create a faster shopping experience.',
  },
  {
    title: 'Product Feeds & Search Platforms',
    icon: ShoppingBag,
    desc: 'Where relevant, we can prepare ecommerce product data for tools such as Google Merchant Center based on your platform and project scope.',
  },
  {
    title: 'Redesign & SEO Preservation',
    icon: ShieldAlert,
    desc: 'When rebuilding an existing store, we review existing URLs, valuable product/category content, redirects, rankings, and other SEO assets before changing the structure.',
  },
]

export default function SeoReady() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            SEO-Ready E-commerce Website Development.
          </h2>

          <p className="text-base text-zinc-300 sm:text-lg font-normal leading-relaxed">
            Ecommerce SEO requires more than adding keywords to product descriptions. Product catalogs create unique technical challenges around categories, variants, filters, duplicate URLs, structured data, and indexation. We build the store with an SEO-ready foundation so future search and content campaigns have a stronger technical base.
          </p>
        </div>

        {/* Nuxt Modality B: 4-Column Module Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {seoFoundations.map((pillar, idx) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.title}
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
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold tracking-tight text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 font-normal">
                    {pillar.desc}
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
