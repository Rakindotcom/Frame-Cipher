'use client'

import React from 'react'
import {
  Compass,
  LayoutGrid,
  Boxes,
  Cpu,
  Building,
  RefreshCw,
  Globe,
  Code,
  Sparkles,
  Gauge,
  LifeBuoy,
  Check,
  ShieldCheck,
} from 'lucide-react'
import { AutoLinks } from '../../../seo/AutoLinks'

const coreServices = [
  {
    tag: '01',
    icon: Compass,
    title: 'Store Strategy & Planning',
    subtitle: 'Every Shopify build starts with a clear plan for your catalog, brand, customer journey, and day-to-day store operations.',
    description: 'We identify which functionality should be handled natively, which requires an app, and which may need custom development.',
    bullets: [
      'Catalog structure planning',
      'Product and collection organization',
      'Navigation planning',
      'Customer journey mapping',
      'Platform-fit assessment',
      'Shopify plan review',
      'App stack planning',
      'Payment and shipping requirements',
      'Integration planning',
      'Competitor and market review',
      'Scope and timeline definition',
    ],
  },
  {
    tag: '02',
    icon: LayoutGrid,
    title: 'Custom Theme Development',
    subtitle: 'We design Shopify storefronts around your brand instead of simply changing the colors of a pre-built theme.',
    description: 'The goal is more than visual customization. Your theme should make products easier to understand, navigation easier to use, and the path to checkout easier to follow.',
    bullets: [
      'Custom Shopify theme development',
      'Liquid-based theme customization',
      'Product page design',
      'Collection page design',
      'Homepage and landing-page development',
      'Brand-focused typography and visual hierarchy',
      'Responsive and mobile-first layouts',
      'Product filtering and navigation',
      'Conversion-focused calls to action',
      'Promotional and campaign sections',
      'B2B storefront interfaces where required',
    ],
  },
  {
    tag: '03',
    icon: Boxes,
    title: 'Shopify Online Store 2.0 Development',
    subtitle: 'A custom Shopify theme should give your team flexibility after launch, not make you dependent on a developer for every content change.',
    description: "We build Shopify themes around Online Store 2.0 architecture so your team can manage more of the storefront through Shopify's editor while the underlying code remains structured and maintainable.",
    bullets: [
      'JSON-based page templates',
      'Reusable sections and blocks',
      'Custom section settings',
      'Flexible homepage and landing-page layouts',
      'App blocks and theme app extensions',
      'Custom product and collection templates',
      'Metafield-driven content',
      'Responsive storefront components',
      'Merchant-friendly editing controls',
    ],
  },
  {
    tag: '04',
    icon: Cpu,
    title: 'Shopify Apps, APIs & Custom App Development',
    subtitle: 'Shopify apps can extend a store quickly, but every additional app should have a clear purpose.',
    description: 'We first determine what Shopify supports natively, what should be handled through theme development, what requires an existing app, and what needs custom development.',
    bullets: [
      'Shopify app selection and configuration',
      'App stack planning and compatibility review',
      'Custom Shopify app development',
      'Shopify Admin API integrations',
      'Shopify Storefront API integrations',
      'Webhooks and automated workflows',
      'ERP and CRM integrations',
      'Inventory and fulfillment connections',
      'Marketing and analytics integrations',
      'Custom data synchronization',
      'Shopify Functions for supported commerce logic',
      'Theme app extensions and app blocks',
    ],
  },
  {
    tag: '05',
    icon: Building,
    title: 'Shopify Plus & B2B Development',
    subtitle: 'Shopify can support more than standard B2C ecommerce.',
    description: "For businesses selling wholesale or operating more complex commerce workflows, we build around Shopify's B2B capabilities and Shopify Plus where the project requires them.",
    bullets: [
      'Company accounts',
      'Company locations',
      'B2B catalogs',
      'Customer-specific pricing',
      'Volume pricing',
      'Quantity rules',
      'Payment terms',
      'Purchase orders',
      'Wholesale ordering',
      'Customer-specific product availability',
    ],
  },
  {
    tag: '06',
    icon: RefreshCw,
    title: 'Shopify Migration & Replatforming',
    subtitle: 'Moving to Shopify should involve more than copying products from one platform to another.',
    description: 'We plan migrations around the data, customer journeys, functionality, and search visibility that need to survive the move.',
    supportedSources: 'We support migrations from WooCommerce, Magento, BigCommerce, Wix, Squarespace, Custom ecommerce platforms, and Existing Shopify stores requiring a rebuild or restructuring.',
    bullets: [
      'Product and variant migration',
      'Collection and catalog mapping',
      'Customer data',
      'Order history',
      'Media and content',
      'URL and redirect mapping',
      'Metadata migration',
      'SEO preservation',
      'Analytics and tracking',
      'App replacement planning',
      'Third-party integration migration',
      'Staging and launch testing',
    ],
  },
  {
    tag: '07',
    icon: Globe,
    title: 'Multi-Market, Multi-Currency & Multi-Language Shopify',
    subtitle: 'Selling internationally requires more than translating product descriptions.',
    description: 'We can structure Shopify stores for multiple markets around the products, pricing, currencies, languages, domains, and customer experiences each market requires.',
    bullets: [
      'Shopify Markets configuration',
      'Country and market structure',
      'Multi-currency setup',
      'Multi-language storefronts',
      'Market-specific domains',
      'Localized navigation and content',
      'Market-specific product availability',
      'Regional shipping configuration',
      'International SEO structure',
      'Country and language selectors',
    ],
  },
  {
    tag: '08',
    icon: Code,
    title: 'Headless Shopify & Hydrogen Development',
    subtitle: 'Some Shopify projects need more frontend flexibility than a traditional theme can provide.',
    description: 'For those businesses, Shopify can remain the commerce backend while a separate frontend controls the customer experience.',
    bullets: [
      'Hydrogen storefronts',
      'React-based custom storefronts',
      'Shopify Storefront API',
      'Custom product and collection experiences',
      'API-driven commerce',
      'Custom navigation and merchandising',
      'Headless search and filtering',
      'Custom frontend integrations',
      'Performance-focused storefront architecture',
      'Merchant-friendly headless administration',
    ],
  },
  {
    tag: '09',
    icon: Sparkles,
    title: 'Advanced Shopify Commerce',
    subtitle: 'Some merchants need more than standard one-time purchases.',
    description: 'Depending on the business model, we configure or develop Shopify experiences around supported advanced purchase options:',
    bullets: [
      'Subscription commerce',
      'Subscribe-and-save models',
      'Pre-orders',
      'Recurring product purchases',
      'Advanced discounts',
      'Custom purchase workflows',
      'Customer-specific buying experiences',
    ],
  },
  {
    tag: '10',
    icon: Gauge,
    title: 'Performance & Conversion Optimization',
    subtitle: 'Speed and structure should support the path from product discovery to checkout.',
    description: 'A fast storefront helps visitors browse products more efficiently, while clear navigation and checkout reduce friction.',
    bullets: [
      'Theme code optimization',
      'Image optimization',
      'App load management',
      'Mobile performance improvements',
      'Product page optimization',
      'Collection page optimization',
      'Product schema and structured data',
      'On-page SEO setup',
      'Internal linking',
      'Cart and checkout analysis',
      'Conversion path review',
      'Analytics and conversion tracking',
    ],
  },
  {
    tag: '11',
    icon: LifeBuoy,
    title: 'Ongoing Support & Maintenance',
    subtitle: "A Shopify store's job is not finished when it goes live.",
    description: 'Themes change, apps update, products grow, integrations evolve, and merchants often need ongoing improvements.',
    bullets: [
      'Theme updates',
      'App compatibility checks',
      'Performance monitoring',
      'App stack reviews',
      'Catalog and feature updates',
      'Layout improvements',
      'Minor functionality changes',
      'SEO-related technical updates',
      'Analytics and tracking updates',
      'Troubleshooting',
      'Ongoing storefront improvements',
    ],
  },
  {
    tag: '12',
    icon: ShieldCheck,
    title: 'Custom Checkout & Payment Infrastructure',
    subtitle: 'Streamlined multi-gateway checkouts configured for maximum order completion.',
    description: 'We integrate secure global gateways, local wallets like bKash/Nagad for Bangladesh, automated fraud prevention, and post-purchase upsell mechanics.',
    bullets: [
      'Shopify Payments configuration',
      'Local payment gateways (bKash, Nagad, SSLCommerz)',
      'Global payment gateways (Stripe, PayPal, Klarna)',
      'Cash on delivery (COD) verification workflows',
      'One-page accelerated checkout',
      'Post-purchase upsells and cross-sells',
      'Automated abandoned checkout recovery',
      'Custom checkout branding and trust badges',
      'Tax and duty automation for cross-border sales',
      'Fraud analysis and order risk scoring',
    ],
  },
]

export default function Offerings() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Our Shopify Development Services.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            We provide end-to-end Shopify development for businesses that want a store that is easy to manage, technically sound, and ready to support long-term ecommerce growth.
          </p>
        </div>

        {/* 12 Modality B Service Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {coreServices.map((service, index) => {
            const Icon = service.icon
            return (
              <article
                key={index}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {service.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-200">
                    <AutoLinks currentPath="/services/website-design-development/shopify" allowed={["/services/content-writing/product-descriptions"]}>
                      {service.subtitle}
                    </AutoLinks>
                  </p>
                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                    <AutoLinks currentPath="/services/website-design-development/shopify" allowed={["/services/website-design-development/custom-development"]}>
                      {service.description}
                    </AutoLinks>
                  </p>

                  {service.supportedSources && (
                    <div className="mt-4 pt-4 border-t border-white/[0.06] text-xs font-normal leading-relaxed text-zinc-300">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-purple-600 block mb-1">Supported Platforms:</span>
                      {service.supportedSources}
                    </div>
                  )}

                  <div className="mt-6 border-t border-white/[0.08] pt-6">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-purple-600 mb-3">
                      What We Deliver
                    </p>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-300 font-normal">
                      {service.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                          <span className="leading-snug">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
