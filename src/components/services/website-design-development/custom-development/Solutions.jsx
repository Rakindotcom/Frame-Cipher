'use client'

import React from 'react'
import {
  Globe,
  AppWindow,
  LayoutDashboard,
  Briefcase,
  Users,
  ShoppingBag,
  FileText,
  Sparkles,
  Check,
} from 'lucide-react'

const solutionTypes = [
  {
    icon: Globe,
    title: 'Custom Business Websites',
    desc: 'Custom websites for companies that have outgrown conventional website builders or need more specialized functionality.',
    bullets: [
      'Custom content structures',
      'Advanced interactions',
      'API integrations',
      'Multilingual content',
      'Lead workflows',
      'Application-specific features',
    ],
  },
  {
    icon: AppWindow,
    title: 'SaaS Applications',
    desc: 'We build SaaS platforms around the workflows your customers and internal teams need.',
    bullets: [
      'User onboarding',
      'Authentication',
      'Subscription workflows',
      'Billing',
      'Dashboards',
      'User roles',
      'Admin controls',
      'Notifications',
      'Usage-based features',
      'API integrations',
    ],
  },
  {
    icon: LayoutDashboard,
    title: 'Dashboards & Customer Portals',
    desc: 'We build authenticated interfaces for customers, employees, partners, and administrators.',
    bullets: [
      'Customer portals',
      'Admin dashboards',
      'Partner portals',
      'Employee dashboards',
      'Reporting interfaces',
      'Account management',
      'Operational dashboards',
      'Data-driven application interfaces',
    ],
  },
  {
    icon: Briefcase,
    title: 'CRM & Internal Business Applications',
    desc: 'When existing software does not match the way your team operates, a custom application can be designed around your actual workflow.',
    bullets: [
      'Lead management',
      'Customer records',
      'Internal approvals',
      'Staff workflows',
      'Operational dashboards',
      'Reporting',
      'Custom roles',
      'External system integrations',
    ],
  },
  {
    icon: Users,
    title: 'Marketplaces & Multi-User Platforms',
    desc: 'For businesses that connect multiple user groups, supporting complex multi-sided workflows.',
    bullets: [
      'User registration',
      'Seller or partner onboarding',
      'Listings',
      'Customer accounts',
      'Transactions',
      'Dashboards',
      'Admin management',
      'Notifications',
      'Role-based access',
    ],
  },
  {
    icon: ShoppingBag,
    title: 'Headless Ecommerce',
    desc: 'A headless approach gives businesses more control over the storefront experience while keeping a commerce platform behind the scenes.',
    bullets: [
      'Headless Shopify',
      'Headless WooCommerce',
      'API-based product catalogs',
      'Custom storefronts',
      'Advanced product interfaces',
      'Custom filtering',
      'Content integrations',
      'Performance-focused ecommerce architecture',
    ],
  },
  {
    icon: FileText,
    title: 'Content & Publishing Platforms',
    desc: 'Powering content-heavy websites that need greater control over performance, design, and structured content.',
    bullets: [
      'Publishing platforms',
      'Editorial websites',
      'Knowledge bases',
      'Content libraries',
      'Resource platforms',
      'Large content-driven websites',
    ],
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Web Applications',
    desc: 'When AI is part of the product itself, a custom Next.js application provides the interface around AI workflows, user accounts, dashboards, APIs, and business logic.',
    bullets: [
      'AI-assisted workflows',
      'User-specific AI features',
      'Dashboard interfaces',
      'API-based AI functionality',
      'Usage tracking',
      'Account management',
      'Supporting business systems',
    ],
  },
]

export default function Solutions() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Next.js Solutions for Different Business Needs.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Next.js can power much more than a standard marketing website. We use it when a project needs greater control over functionality, data, integrations, performance, or user experience.
          </p>
        </div>

        {/* 8 Modality B Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {solutionTypes.map((sol, idx) => {
            const Icon = sol.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {sol.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {sol.desc}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-white/[0.08] pt-4 text-xs text-zinc-300 font-normal">
                    {sol.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                        <span className="leading-snug">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
