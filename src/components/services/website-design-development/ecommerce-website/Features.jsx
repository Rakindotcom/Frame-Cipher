import { Layers, Search, ShoppingCart, UserCheck, Boxes, Percent, Star, BarChart3 } from 'lucide-react'

const storeFeatures = [
  {
    title: 'Product Catalog & Variations',
    icon: Layers,
    desc: 'Organize products into clear categories with images, pricing, descriptions, attributes, variants, stock status, and related products. The structure is planned around how customers browse and search your catalog.',
  },
  {
    title: 'Product Search & Filtering',
    icon: Search,
    desc: 'Help shoppers find the right products quickly with relevant search, categories, filters, sorting, and navigation based on your catalog.',
  },
  {
    title: 'Shopping Cart & Checkout',
    icon: ShoppingCart,
    desc: 'Build a clear path from product selection to purchase with cart management, shipping options, coupons, order summaries, and a checkout experience designed to reduce unnecessary friction.',
  },
  {
    title: 'Customer Accounts & Order Tracking',
    icon: UserCheck,
    desc: 'Where required, customers can create accounts, view order history, manage details, and track order progress through the selected ecommerce platform.',
  },
  {
    title: 'Inventory & Order Management',
    icon: Boxes,
    desc: 'Configure product stock, variants, low-stock handling, order processing, and administrative workflows around how your business manages inventory and fulfillment.',
  },
  {
    title: 'Promotions & Discounts',
    icon: Percent,
    desc: 'Support promotional pricing, coupon codes, sale campaigns, discount rules, and other ecommerce offers based on the platform and business requirements.',
  },
  {
    title: 'Reviews & Product Content',
    icon: Star,
    desc: 'Product reviews, ratings, FAQs, related products, and other content elements can help shoppers make more confident purchase decisions.',
  },
  {
    title: 'Analytics & Ecommerce Reporting',
    icon: BarChart3,
    desc: 'Connect your store with suitable analytics and reporting tools so you can monitor traffic, product performance, customer behavior, and conversion activity.',
  },
]

export default function Features() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            E-commerce Features &amp; Store Functionality.
          </h2>

          <p className="text-base text-zinc-300 sm:text-lg font-normal leading-relaxed">
            A successful online store needs more than an attractive storefront. It needs the features that help customers shop easily and your team manage products, orders, payments, and day-to-day operations.
          </p>
        </div>

        {/* Nuxt Modality B: 4-Column Module Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {storeFeatures.map((feat, index) => {
            const Icon = feat.icon
            return (
              <div
                key={feat.title}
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
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold tracking-tight text-white">
                    {feat.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-zinc-300 font-normal">
                    {feat.desc}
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
