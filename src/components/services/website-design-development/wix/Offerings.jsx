'use client'

import React from 'react'
import {
  Compass,
  Layout,
  Layers,
  Code2,
  Database,
  Cpu,
  ShoppingBag,
  Search,
  RefreshCw,
  ArrowRightLeft,
  ShieldCheck,
  Check,
} from 'lucide-react'
import { AutoLinks } from '../../../seo/AutoLinks'

const coreServices = [
  {
    tag: '01',
    icon: Compass,
    title: 'Site Strategy & Planning',
    description: "Every Wix project starts with a clear plan for what the website needs to achieve. We define the site's goals, target audience, key pages, calls to action, content requirements, and required functionality before development begins.",
    items: [
      'Business goals and primary conversion actions',
      'Sitemap and page structure',
      'Customer journey and navigation',
      'Content requirements',
      'Wix platform and editor selection',
      'Required apps, integrations, and custom functionality',
    ],
  },
  {
    tag: '02',
    icon: Layout,
    title: 'Custom Wix Website Design',
    description: 'We design Wix websites around your brand instead of leaving a template unchanged.',
    items: [
      'Custom page layouts',
      'Brand-focused typography and visual hierarchy',
      'Mobile and responsive layouts',
      'Conversion-focused calls to action',
      'Forms and lead-capture areas',
      'Booking and inquiry interfaces',
      'Content sections designed around your actual business',
    ],
  },
  {
    tag: '03',
    icon: Layers,
    title: 'Wix Studio Development',
    description: 'Wix Studio is designed for more advanced professional website development and responsive control. We use Wix Studio when a project needs greater design precision, responsive breakpoints, custom layouts, advanced interactions, or deeper development flexibility.',
    items: [
      'Advanced responsive layouts',
      'Custom breakpoints and responsive behavior',
      'Custom CSS where appropriate',
      'Reusable design components',
      'Advanced interactions and animations',
      'CMS-connected page structures',
      'Custom code and API-based functionality',
      'Client-friendly editing and handover',
    ],
  },
  {
    tag: '04',
    icon: Code2,
    title: 'Wix Velo Development & Custom Functionality',
    description: "When built-in Wix features are not enough, Velo and Wix's developer tools can extend the site's functionality. We use custom development when it solves a real business requirement rather than adding unnecessary complexity.",
    items: [
      'Custom forms and workflows',
      'Database-driven functionality',
      'Dynamic content',
      'Custom calculations and business logic',
      'Member-specific functionality',
      'API connections',
      'Third-party service integrations',
      'Custom interactions',
      'Backend functions',
      'Advanced booking or ecommerce flows',
    ],
  },
  {
    tag: '05',
    icon: Database,
    title: 'Wix CMS & Dynamic Website Development',
    description: 'Wix CMS can separate your content from the page design, making it easier to manage structured information as your website grows.',
    items: [
      'Service directories',
      'Portfolio projects',
      'Team profiles',
      'Property or listing websites',
      'Location pages',
      'Case studies',
      'Blog and editorial content',
      'Event or resource libraries',
      'Other structured business content',
    ],
  },
  {
    tag: '06',
    icon: Cpu,
    title: 'Wix Integrations & Business Automation',
    description: 'Your website often needs to work with more than Wix alone. We can configure supported apps, APIs, and third-party tools for your business workflows.',
    items: [
      'Lead capture and CRM',
      'Email marketing',
      'Booking systems',
      'Analytics and reporting',
      'Live chat',
      'Forms and notifications',
      'Payment services',
      'Marketing platforms',
      'Customer data workflows',
      'External APIs and business tools',
    ],
  },
  {
    tag: '07',
    icon: ShoppingBag,
    title: 'Wix Ecommerce Development',
    description: 'Wix can support ecommerce websites that need a streamlined storefront and manageable product operations.',
    items: [
      'Product catalogs',
      'Categories and collections',
      'Product variations',
      'Product pages',
      'Cart and checkout',
      'Payment setup',
      'Shipping rules',
      'Inventory management',
      'Promotions and discounts',
      'Order management',
      'Product SEO',
      'Analytics and conversion tracking',
    ],
  },
  {
    tag: '08',
    icon: Search,
    title: 'Wix SEO & Technical Performance Optimization',
    description: 'We build the SEO foundation into the website from the start rather than treating it as an afterthought.',
    items: [
      'SEO-friendly page structure',
      'Title tags and meta descriptions',
      'Heading hierarchy',
      'Image optimization',
      'Internal linking',
      'Sitemap and indexation checks',
      'Canonical and URL configuration where applicable',
      'Redirect planning',
      'Structured data where supported',
      'Mobile optimization',
      'Analytics and search measurement',
      'Performance-focused image and page configuration',
    ],
  },
  {
    tag: '09',
    icon: RefreshCw,
    title: 'Wix Website Redesign & Optimization',
    description: 'An existing Wix website may not need a complete replacement. We can redesign and improve an existing Wix website when the platform still fits the business.',
    items: [
      'Outdated visual design',
      'Poor mobile layouts',
      'Weak navigation',
      'Low-converting page structures',
      'Inconsistent branding',
      'Difficult content management',
      'Slow or heavy pages',
      'Weak SEO foundations',
      'Poor calls to action',
      'Existing Wix sites that need a Wix Studio rebuild',
    ],
  },
  {
    tag: '10',
    icon: ArrowRightLeft,
    title: 'Wix Migration & Website Rebuild',
    description: 'We can help businesses move an existing website to Wix when Wix is a better fit for their current needs.',
    items: [
      'WordPress to Wix',
      'Squarespace to Wix',
      'Webflow to Wix',
      'Existing Wix to Wix Studio',
      'Content and media migration',
      'Page structure recreation',
      'URL and redirect mapping',
      'Metadata migration',
      'Analytics setup',
      'SEO preservation checks',
      'Mobile and functionality testing',
    ],
  },
  {
    tag: '11',
    icon: ShieldCheck,
    title: 'Ongoing Wix Maintenance & Support',
    description: 'After launch, we can provide ongoing support for businesses that need help maintaining or improving their Wix website.',
    items: [
      'Content updates',
      'Layout fixes',
      'App and integration checks',
      'Performance reviews',
      'Troubleshooting',
      'Minor functionality changes',
      'SEO updates',
      'Ongoing website improvements',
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
            Our Wix Development Services.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            We build Wix websites around your business goals, content, customers, and day-to-day workflows. From a simple business website to a more advanced Wix Studio build, we choose the right level of functionality for the project.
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
                  <div className="mt-3 text-sm leading-relaxed text-zinc-300">
                    <AutoLinks currentPath="/services/website-design-development/wix" allowed={["/services/website-design-development/custom-development"]}>
                      {service.description}
                    </AutoLinks>
                  </div>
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

          {/* 12th Slot: Custom Velo & Enterprise Architecture Callout Card */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between">
                <Code2 className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  12
                </span>
              </div>
              <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                Custom Velo &amp; Enterprise Architecture
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Have bespoke API integrations, private databases, or multi-role business workflows? We engineer tailored technical architectures on Wix Studio.
              </p>
              <ul className="mt-6 space-y-2 border-t border-white/[0.08] pt-5 text-xs sm:text-sm font-normal text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span>Custom REST &amp; GraphQL API pipelines</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span>Complex multi-step quotation workflows</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span>Enterprise data warehousing connections</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
