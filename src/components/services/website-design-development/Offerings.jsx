import React from 'react'
import Link from 'next/link'
import {
  Briefcase,
  ShoppingBag,
  Zap,
  Layout,
  Palette,
  Boxes,
  Sparkles,
  Store,
  Code2,
  RefreshCw,
  ShieldCheck,
  Layers,
  ArrowRight,
} from 'lucide-react'

const subServices = [
  {
    title: 'Business Website Development',
    slug: '/services/website-design-development/business-website',
    tag: '01',
    icon: Briefcase,
    description: 'A structured, conversion-focused website for service businesses, professional firms, and local companies that need to establish credibility and generate inquiries. Includes homepage, service pages, about/contact pages, and a content structure built around what your customers actually search for.',
  },
  {
    title: 'Ecommerce Website Development',
    slug: '/services/website-design-development/ecommerce-website',
    tag: '02',
    icon: ShoppingBag,
    description: 'A store built to handle product catalogs, payment processing, and order management on Shopify, WooCommerce, Magento, or custom infrastructure. For Bangladeshi merchants, this includes reviewing bKash and Nagad checkout compatibility as part of the build.',
  },
  {
    title: 'Landing Page Development',
    slug: '/services/website-design-development/landing-pages',
    tag: '03',
    icon: Zap,
    description: 'A single-purpose, high-conversion page built for a specific campaign, product launch, or ad traffic source. Stripped of navigation distractions and built around one clear action not a scaled-down version of your main site.',
  },
  {
    title: 'WordPress Development',
    slug: '/services/website-design-development/wordpress',
    tag: '04',
    icon: Layout,
    description: 'Custom WordPress builds and theme development for businesses that want ongoing content control without depending on a developer for every update. Including plugin selection, speed optimization, and security hardening.',
  },
  {
    title: 'Wix Development',
    slug: '/services/website-design-development/wix',
    tag: '05',
    icon: Palette,
    description: 'Wix builds for businesses that want a fast, cost-effective launch with straightforward self-editing afterward. Best suited for smaller sites without complex custom functionality requirements.',
  },
  {
    title: 'Magento Development',
    slug: '/services/website-design-development/magento',
    tag: '06',
    icon: Boxes,
    description: 'Magento builds for larger product catalogs and businesses with complex inventory, multi-currency, or B2B pricing needs. Recommended for enterprise catalog scale.',
  },
  {
    title: 'Webflow Development',
    slug: '/services/website-design-development/webflow',
    tag: '07',
    icon: Sparkles,
    description: 'Visually flexible, code-clean builds for design-forward businesses that want more creative control than WordPress templates typically allow, without needing a fully custom framework.',
  },
  {
    title: 'Shopify Development',
    slug: '/services/website-design-development/shopify',
    tag: '08',
    icon: Store,
    description: "Store builds and theme customization on Shopify's infrastructure are a strong fit for merchants who want reliable uptime and simplified backend management over full custom control.",
  },
  {
    title: 'Custom / Next.js Development',
    slug: '/services/website-design-development/custom-development',
    tag: '09',
    icon: Code2,
    description: "Fully custom-coded websites and web applications for businesses with specific performance, integration, or scalability needs that pre-built platforms can't accommodate.",
  },
  {
    title: 'Website Redesign',
    slug: '/services/website-design-development/redesign',
    tag: '10',
    icon: RefreshCw,
    description: "Rebuilding an existing site that's underperforming outdated design, poor mobile experience, slow load times, or a structure that's stopped matching how the business operates.",
  },
  {
    title: 'Website Maintenance',
    slug: '/services/website-design-development/maintenance',
    tag: '11',
    icon: ShieldCheck,
    description: 'Ongoing updates, security monitoring, backups, and technical fixes after launch. Maintenance keeps the site running securely and smoothly.',
  },
  {
    title: 'UI/UX Design',
    slug: '/services/website-design-development/ui-ux-design',
    tag: '12',
    icon: Layers,
    description: 'Interface and experience design wireframes, user flow mapping, and visual design done before or alongside development so the site is planned around how real users navigate.',
  },
]

export default function Offerings() {
  return (
    <section id="sub-services" className="relative isolate border-t border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Canonical 2-Column Section Header */}
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            {/* H2 Complete Solid White Rule (Directive 3) */}
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
              Website Design &amp; Development Services.
            </h2>
          </div>
          <p className="max-w-md text-base font-normal leading-relaxed text-zinc-300">
            Website design and development covers everything needed to plan, design, build, and launch a functional website for businesses that need a new site, a platform migration, or a full redesign.
          </p>
        </div>

        {/* Nuxt-Grade Module Cards Grid (Independent 3-Column Grid with gap-6) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {subServices.map((sub) => {
            const Icon = sub.icon
            return (
              <article
                key={sub.slug}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-all duration-300 hover:border-purple-600/40 hover:bg-[#121214] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent before:opacity-0 hover:before:opacity-100"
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
                      {sub.tag}
                    </span>
                  </div>

                  {/* Title with full card hit area */}
                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold text-white tracking-tight group-hover:text-purple-400 transition-colors">
                    <Link
                      href={sub.slug}
                      className="after:absolute after:inset-0 after:content-[''] focus:outline-none"
                    >
                      {sub.title}
                    </Link>
                  </h3>

                  {/* Substantive Description */}
                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                    {sub.description}
                  </p>
                </div>

                {/* Card Action Footer */}
                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="font-mono text-xs text-zinc-400">
                    Explore Details
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-purple-400 font-semibold transition-transform duration-200 group-hover:translate-x-1">
                    <span>View Scope</span>
                    <ArrowRight className="h-3.5 w-3.5 text-purple-600" />
                  </span>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
