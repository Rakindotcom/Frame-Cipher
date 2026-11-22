'use client'

import React from 'react'
import {
  Layers,
  Compass,
  Briefcase,
  LayoutGrid,
  Zap,
  Boxes,
  Cpu,
  RefreshCw,
  Gauge,
  ShieldCheck,
  LifeBuoy,
  Check,
} from 'lucide-react'

const coreServices = [
  {
    tag: '01',
    icon: Layers,
    title: 'Magento 2 & Adobe Commerce Development',
    description: 'We build Magento-based ecommerce solutions around the level of functionality your business actually requires. Magento Open Source can be suitable for businesses that need a customizable ecommerce platform, while Adobe Commerce offers additional capabilities for more advanced commerce and B2B requirements.',
    items: [
      'Magento Open Source deployment and tailoring',
      'Adobe Commerce enterprise architecture',
      'Adobe Commerce B2B company accounts and shared catalogs',
      'Negotiable quotes, purchase orders, and requisition lists',
      'Custom company pricing and approval workflows',
    ],
  },
  {
    tag: '02',
    icon: Compass,
    title: 'Catalog & Store Architecture',
    description: 'Every Magento project starts with an architecture built around the way your business manages products, customers, stores, and orders.',
    items: [
      'Category and catalog structure planning',
      'Product attribute and configuration planning',
      'Large catalog architecture',
      'Multi-website and multi-store setup',
      'Store views for localized content',
      'Customer group structures',
      'Pricing and catalog rules',
      'Inventory workflow planning',
      'Search and filtering architecture',
      'Product data organization',
    ],
  },
  {
    tag: '03',
    icon: Briefcase,
    title: 'B2B Magento Development',
    description: 'B2B ecommerce often requires a different buying experience from a standard consumer store. We plan Magento-based B2B experiences around the way your wholesale buyers purchase.',
    items: [
      'Company customer accounts',
      'Customer-specific pricing and tiered pricing',
      'Shared catalogs and custom catalogs',
      'Quote requests and negotiated pricing workflows',
      'Purchase order processes',
      'Quick ordering and requisition lists',
      'Multiple buyers and purchasing roles',
      'B2B-specific payment and shipping requirements',
    ],
  },
  {
    tag: '04',
    icon: LayoutGrid,
    title: 'Theme & UI/UX Design',
    description: 'A large catalog is only useful when customers can find and compare products easily. We design Magento storefronts around usability, product discovery, mobile browsing, and conversion.',
    items: [
      'Custom Magento storefront design',
      'Brand-focused layouts and responsive mobile-first interfaces',
      'Product page design and catalog navigation',
      'Layered navigation and filtering',
      'Search experience optimization',
      'Conversion-focused checkout',
      'B2B buying interfaces',
      'Calls to action and lead-capture areas',
      'CMS and promotional content layouts',
    ],
  },
  {
    tag: '05',
    icon: Zap,
    title: 'Hyvä Theme Development',
    description: 'For Magento 2 or Adobe Commerce stores that need a modern frontend architecture, we can evaluate Hyvä as part of the storefront strategy. Built with Tailwind CSS and Alpine.js, it reduces frontend complexity.',
    items: [
      'Custom Hyvä storefronts',
      'Brand-focused theme development',
      'Responsive product and category pages',
      'Navigation and filtering components',
      'CMS-driven content templates',
      'Checkout customization where supported',
      'Extension compatibility review',
      'Existing-theme migration planning',
      'Frontend performance optimization',
    ],
  },
  {
    tag: '06',
    icon: Boxes,
    title: 'Headless Magento & PWA Development',
    description: 'Some ecommerce businesses need to separate the customer-facing storefront from the Magento commerce backend, communicating through supported APIs and commerce services.',
    items: [
      'Custom React-based storefronts',
      'Vue-based storefronts',
      'Progressive Web Applications (PWA)',
      'GraphQL-based commerce experiences',
      'Custom frontend components',
      'API-driven product experiences',
      'Headless integrations',
      'Mobile-focused shopping experiences',
    ],
  },
  {
    tag: '07',
    icon: Cpu,
    title: 'Development & System Integration',
    description: 'Your Magento store often needs to exchange data with the systems that already run your business. We keep product, customer, inventory, pricing, and order data synchronized.',
    items: [
      'Custom Magento modules',
      'ERP systems (SAP, NetSuite, Dynamics)',
      'CRM platforms and PIM systems',
      'OMS and fulfillment systems',
      'Inventory systems and multi-warehouse sync',
      'Payment gateways (bKash, Nagad, Stripe, PayPal)',
      'Shipping platforms and carrier APIs',
      'Marketing platforms and analytics systems',
      'REST and GraphQL APIs',
    ],
  },
  {
    tag: '08',
    icon: RefreshCw,
    title: 'Magento Migration & Upgrade Services',
    description: 'An existing ecommerce store should not have to start from zero simply because the platform or Magento version needs to change. We plan migration around data and functionality you need to preserve.',
    items: [
      'Magento 1 to Magento 2 migration',
      'Magento version upgrades',
      'Magento Open Source to Adobe Commerce',
      'Shopify to Magento / WooCommerce to Magento',
      'Product and category migration',
      'Customer and order data migration',
      'Media and content migration',
      'URL and redirect mapping',
      'Metadata and SEO migration',
      'Extension and custom-code review',
      'Staging and launch testing',
    ],
  },
  {
    tag: '09',
    icon: Gauge,
    title: 'Performance & Scalability',
    description: 'Magento gives businesses extensive control over catalogs and ecommerce logic. That flexibility means the architecture and infrastructure must match the workload.',
    items: [
      'Caching configuration (Varnish & Redis)',
      'Catalog and indexing optimization',
      'Database optimization and query indexing',
      'Search performance review',
      'Image and frontend optimization',
      'Server and hosting resource planning',
      'Core Web Vitals checks',
      'Load and stress testing',
      'Performance monitoring & high-traffic readiness',
    ],
  },
  {
    tag: '10',
    icon: ShieldCheck,
    title: 'Magento Security & Compliance',
    description: 'Security is an ongoing part of Magento ownership, particularly for stores handling customer accounts, payment workflows, business pricing, and operational data.',
    items: [
      'Security patch planning and patch installation',
      'Extension and module security reviews',
      'Access and permission controls',
      'Secure configuration reviews',
      'Backup and disaster recovery planning',
      'Vulnerability checks',
      'Staging-based patch testing',
      'Secure deployment practices',
      'Integration monitoring',
    ],
  },
  {
    tag: '11',
    icon: LifeBuoy,
    title: 'Ongoing Support & Maintenance',
    description: 'A Magento project does not end when the store goes live. Ongoing maintenance keeps the store stable, secure, and compatible over time.',
    items: [
      'Magento security updates',
      'Performance monitoring',
      'Technical troubleshooting',
      'Extension compatibility checks',
      'Integration monitoring',
      'Content and layout updates',
      'Minor development changes',
      'Backup and recovery support',
      'SEO-related technical updates',
      'Ongoing performance improvements',
    ],
  },
]

export default function Offerings() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Our Magento Development Services.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            We provide end-to-end Magento development for businesses that need a scalable ecommerce architecture, deeper customization, or more complex operational workflows.
          </p>
        </div>

        {/* 12 Modality B Core Service Cards (Symmetrical 4x3 Grid) */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coreServices.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {service.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {service.description}
                  </p>
                  <ul className="mt-6 space-y-2 border-t border-white/[0.08] pt-5 text-xs sm:text-sm font-normal text-zinc-300">
                    {service.items.map((item, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}

          {/* 12th Slot: Enterprise PIM & Multi-Warehouse Fulfillment Callout Card */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between">
                <Boxes className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  12
                </span>
              </div>
              <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                Enterprise PIM &amp; Multi-Warehouse Logistics
              </h3>
              <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                Have distributed warehouses, complex B2B supply chains, or external product information systems? We engineer unified enterprise inventory and catalog pipelines.
              </p>
              <ul className="mt-6 space-y-2 border-t border-white/[0.08] pt-5 text-xs sm:text-sm font-normal text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span>Akeneo &amp; inRiver PIM bi-directional connectors</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span>Multi-source inventory (MSI) real-time routing</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span>Automated drop-shipping &amp; warehouse allocation</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
