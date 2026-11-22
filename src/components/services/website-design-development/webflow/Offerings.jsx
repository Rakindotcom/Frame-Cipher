'use client'

import React from 'react'
import {
  Database,
  Sparkles,
  Layers,
  Code,
  ArrowRightLeft,
  Globe,
  ShoppingBag,
  Gauge,
  LifeBuoy,
  Check,
} from 'lucide-react'

const coreServices = [
  {
    tag: '01',
    icon: Database,
    title: 'Webflow CMS & Component Architecture',
    subtitle: 'Every Webflow build starts with a content model that makes future updates easier rather than more fragile.',
    description: 'We structure the CMS and reusable components around how your team will actually create, manage, and reuse content after launch.',
    bullets: [
      'CMS Collection architecture',
      'Collection field planning',
      'Reference and multi-reference relationships',
      'Dynamic CMS templates',
      'Reusable components',
      'Component properties and reusable sections',
      'CMS-driven landing pages',
      'Dynamic filtering and sorting where required',
      'Structured content for blogs, case studies, services, teams, locations, and events',
      'Editor-friendly field naming and content organization',
    ],
  },
  {
    tag: '02',
    icon: Sparkles,
    title: 'Custom Design & Interactions',
    subtitle: "We use Webflow's visual development environment to create interfaces that match the approved design while remaining practical to maintain.",
    description: 'Webflow interactions are powerful, but animation should support the user experience rather than become the reason a page feels slow or distracting.',
    bullets: [
      'Pixel-accurate Webflow development',
      'Responsive layouts across breakpoints',
      'Custom interactions and animations',
      'Scroll-based effects',
      'Micro-interactions',
      'Hover and transition states',
      'Reusable components and style systems',
      'CMS-connected visual layouts',
      'Mobile interaction optimization',
    ],
  },
  {
    tag: '03',
    icon: Layers,
    title: 'Figma to Webflow Development',
    subtitle: 'When the visual design already exists in Figma, we translate the approved design into a responsive Webflow implementation rather than rebuilding the design as a generic template.',
    description: 'Our Figma-to-Webflow workflow bridges pixel precision with robust responsive code:',
    bullets: [
      'Design and layout review',
      'Webflow-ready component planning',
      'Responsive breakpoint mapping',
      'Typography and spacing implementation',
      'Reusable component development',
      'CMS binding',
      'Interaction implementation',
      'Form and integration setup',
      'Cross-device testing',
      'Final visual comparison against the approved design',
    ],
  },
  {
    tag: '04',
    icon: Code,
    title: 'Webflow Apps, APIs & Integrations',
    subtitle: 'Webflow can handle many website requirements natively, while apps, integrations, APIs, and custom code can extend the platform when a project needs additional functionality.',
    description: 'Custom code is used only when it solves a genuine requirement to keep the project maintainable.',
    bullets: [
      'Webflow Apps',
      'CRM integrations',
      'Marketing automation',
      'Form integrations',
      'Booking systems',
      'Analytics and tracking',
      'Chat and support tools',
      'Custom JavaScript',
      'API connections',
      'External content feeds',
      'Custom widgets',
      'Automation workflows',
      'Third-party business tools',
    ],
  },
  {
    tag: '05',
    icon: ArrowRightLeft,
    title: 'Webflow Migration & Replatforming',
    subtitle: 'Moving an existing website to Webflow requires more than rebuilding the visual design.',
    description: 'We plan migrations around the content, URLs, SEO signals, functionality, and publishing workflow that need to survive the move.',
    supportedSources: 'We can support migrations from WordPress, Wix, Squarespace, HubSpot and other CMS platforms, Custom websites, Legacy Webflow builds, and other supported website environments.',
    bullets: [
      'Full URL inventory',
      'Page and content migration',
      'CMS restructuring',
      'Metadata migration',
      'Image and media migration',
      '301 redirect mapping',
      'Internal-link review',
      'Sitemap and robots configuration',
      'Canonical review',
      'Analytics and tracking setup',
      'Form and integration migration',
      'Pre-launch QA',
      'Post-launch indexing and redirect monitoring',
    ],
  },
  {
    tag: '06',
    icon: Globe,
    title: 'Webflow Localization & Multilingual Websites',
    subtitle: 'Webflow can support websites serving different languages or regional audiences through localized content and publishing workflows.',
    description: 'We structure localization around the actual markets and languages a business needs rather than simply duplicating every page.',
    bullets: [
      'Multiple locales',
      'Localized CMS content',
      'Localized static pages',
      'Locale-specific URLs',
      'Localized SEO titles and descriptions',
      'Localized Open Graph settings',
      'Localized components',
      'Language selectors',
      'Regional content variations',
      'International SEO structure',
    ],
  },
  {
    tag: '07',
    icon: ShoppingBag,
    title: 'Webflow Ecommerce Development',
    subtitle: 'For brands that need a design-focused storefront with a suitable product catalog, we can build ecommerce experiences within Webflow.',
    description: 'Depending on the project, our Webflow ecommerce setup includes:',
    bullets: [
      'Product catalog setup',
      'Product templates',
      'Category and collection structures',
      'Ecommerce CMS content',
      'Product presentation',
      'Cart and checkout setup',
      'Product SEO',
      'Responsive shopping experiences',
      'Analytics and tracking',
      'Third-party ecommerce integrations',
    ],
  },
  {
    tag: '08',
    icon: Gauge,
    title: 'Performance & SEO Setup',
    subtitle: 'Making sure a visually rich site still loads efficiently and provides a strong technical foundation for search.',
    description: 'Design-heavy sites can become slow when animations, images, fonts, and third-party scripts are not managed carefully.',
    bullets: [
      'Image compression and optimization',
      'Lazy loading where appropriate',
      'Asset optimization',
      'Clean page structure',
      'Meta titles and descriptions',
      'Heading hierarchy',
      'Image alt text',
      'Sitemap configuration',
      'Redirect planning',
      'Canonical configuration where applicable',
      'Internal linking',
      'Mobile performance checks',
      'Accessibility considerations',
      'Core Web Vitals-focused optimization',
    ],
  },
  {
    tag: '09',
    icon: LifeBuoy,
    title: 'Ongoing Support & Maintenance',
    subtitle: "A Webflow site's work does not end at launch. CMS content grows, design requirements change, and connected services occasionally need attention.",
    description: 'We keep your Webflow ecosystem pristine, secure, and technologically up-to-date:',
    bullets: [
      'CMS content support',
      'New collection development',
      'Component improvements',
      'Design refinements',
      'Interaction updates',
      'Integration troubleshooting',
      'Custom-code updates',
      'SEO updates',
      'Performance reviews',
      'Accessibility improvements',
      'Ongoing content support',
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
            Our Webflow Development Services.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            We provide end-to-end Webflow development for businesses that need design precision, structured content, and a manageable publishing workflow.
          </p>
        </div>

        {/* 9 Modality B Core Service Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {coreServices.map((service, index) => {
            const Icon = service.icon
            return (
              <article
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
                  <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-200">
                    {service.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                    {service.description}
                  </p>

                  {service.supportedSources && (
                    <p className="mt-3 text-xs font-normal leading-relaxed text-zinc-400">
                      {service.supportedSources}
                    </p>
                  )}

                  <div className="mt-6 border-t border-white/[0.08] pt-5">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-purple-600 mb-3">
                      What We Do
                    </p>
                    <ul className="space-y-2.5 text-xs sm:text-sm font-normal text-zinc-300">
                      {service.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                          <span>{bullet}</span>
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
