import Link from 'next/link'
import { Check, Compass, Palette, CreditCard, Cpu, ArrowRight, Sparkles } from 'lucide-react'

const coreServices = [
  {
    title: 'Store Strategy & Architecture',
    tag: '01',
    icon: Compass,
    description: 'Every store starts with a plan built around your catalog and buyer journey, not a generic template layout.',
    bullets: [
      'Catalog Structure Planning: Category and product hierarchy built for how customers actually browse.',
      'Buyer Journey Mapping: From product discovery to checkout, with friction points identified upfront.',
      'Competitor Review: Identifying what\'s missing from stores you\'re up against.',
      'Platform Selection: Recommending Shopify, WooCommerce, or Magento based on your catalog size and needs.',
    ],
    link: '/contact',
  },
  {
    title: 'Product & UI/UX Design',
    tag: '02',
    icon: Palette,
    description: 'Store design that looks professional while guiding shoppers toward checkout, not just browsing.',
    bullets: [
      'Product Page Design: Layouts built to convert clear pricing, imagery, and calls-to-action.',
      'Category Page Design: Structured for both browsing and search-friendly navigation.',
      'Conversion-Focused Checkout: Minimizing steps and friction at the point of purchase.',
      'Mobile-First Design: Built for the device most shoppers actually use to buy.',
    ],
    link: '/services/website-design-development/ui-ux-design',
  },
  {
    title: 'Development & Payment Integration',
    tag: '03',
    icon: CreditCard,
    description: 'The technical build that connects your store to the payment and logistics tools you actually need.',
    bullets: [
      'Platform Development: Shopify, WooCommerce, or Magento builds matched to your catalog complexity.',
      'Payment Gateway Integration: Including bKash and Nagad compatibility for Bangladeshi merchants, alongside international gateways.',
      'Inventory & Order Management Setup: Connecting your store to how you actually track stock and fulfill orders.',
      'Third-Party Integrations: Shipping calculators, review plugins, or marketing tools as needed.',
    ],
    link: '/contact',
  },
  {
    title: 'Technical Performance & Schema',
    tag: '04',
    icon: Cpu,
    description: 'Speed and structured data that keep shoppers on the page and help products surface in search.',
    bullets: [
      'Speed Optimization: Fast load times across large product catalogs.',
      'Product Schema Markup: Structured data for price, availability, and review rich results.',
      'Duplicate Content Fixes: Handling variant-heavy product pages correctly.',
      'Mobile Responsiveness: Full store functionality on every screen size.',
    ],
    link: '/contact',
  },
]

export default function Offerings() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Our E-commerce Website Development Services.
          </h2>

          <p className="text-base text-zinc-300 sm:text-lg font-normal leading-relaxed">
            We offer end-to-end store development tailored to your catalog size and platform.
          </p>
        </div>

        {/* Nuxt-Grade Module Cards Grid (Symmetrical 4-Column Grid with gap-6) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreServices.map((service) => {
            const Icon = service.icon
            return (
              <article
                key={service.tag}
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
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold text-white tracking-tight">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm font-normal leading-relaxed text-zinc-300">
                    {service.description}
                  </p>

                  <div className="mt-6 border-t border-white/[0.06] pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-[1.1px] text-zinc-400 block mb-2 font-semibold">
                      What We Do
                    </span>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-300">
                      {service.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                          <span className="leading-snug">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 pt-4 border-t border-white/[0.06]">
                  <Link
                    href={service.link}
                    className="inline-flex min-h-[44px] h-[44px] w-full items-center justify-between rounded-full border border-white/[0.14] bg-white/[0.03] px-5 text-[13px] font-medium text-white transition-all duration-200 group-hover:border-purple-600/40 group-hover:bg-purple-600/10"
                  >
                    <span>Explore Details</span>
                    <ArrowRight className="h-3.5 w-3.5 text-purple-600 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
