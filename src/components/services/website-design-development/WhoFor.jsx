import React from 'react'
import { Rocket, Briefcase, ShoppingBag, Building2, Code2, Globe2 } from 'lucide-react'

const businessNeeds = [
  {
    icon: Rocket,
    tag: '01',
    title: 'Startups',
    desc: 'Websites for new businesses that need to establish credibility, explain their offering, and create room for future growth.',
  },
  {
    icon: Briefcase,
    tag: '02',
    title: 'Small & Service Businesses',
    desc: 'Professional websites designed to explain services clearly, build trust, and generate calls, inquiries, or consultation requests.',
  },
  {
    icon: ShoppingBag,
    tag: '03',
    title: 'eCommerce Businesses',
    desc: 'Online stores designed around products, checkout, payments, inventory, and the overall customer journey.',
  },
  {
    icon: Building2,
    tag: '04',
    title: 'Corporate & Established Businesses',
    desc: 'Structured websites for established brands that need a stronger digital presence, scalable content, and clear information architecture.',
  },
  {
    icon: Code2,
    tag: '05',
    title: 'SaaS & Web Applications',
    desc: 'Custom websites and web applications for businesses that require user accounts, dashboards, integrations, or workflows beyond standard CMS functionality.',
  },
  {
    icon: Globe2,
    tag: '06',
    title: 'Institutions & Non-Profits',
    desc: 'Accessible, trust-focused digital portals designed for clear public information, community engagement, and organizational credibility.',
  },
]

export default function WhoFor() {
  return (
    <section className="relative isolate border-t border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Canonical 2-Column Section Header */}
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            {/* H2 Complete Solid White Rule (Directive 3) */}
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
              Solutions for Different Business Needs.
            </h2>
          </div>
          <p className="max-w-md text-base font-normal leading-relaxed text-zinc-300">
            From venture-backed startups to established corporate leaders, we adapt the technology stack and architecture to your operational realities.
          </p>
        </div>

        {/* Nuxt-Grade Module Cards Grid (Independent 3-Column Grid with gap-6) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {businessNeeds.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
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
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold text-white tracking-tight group-hover:text-purple-400 transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between font-mono text-xs text-zinc-400">
                  <span>Architecture</span>
                  <span className="text-purple-400 font-semibold">Tailored Stack</span>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
