import Link from 'next/link'
import { Check, Compass, Palette, Code2, Cpu, ShieldCheck, Layers, ArrowRight } from 'lucide-react'

const coreServices = [
  {
    title: 'Strategy & Architecture',
    tag: '01',
    icon: Compass,
    description: 'Every business website starts with a plan built around your sales funnel, not a generic template sitemap.',
    bullets: [
      'Buyer Journey Mapping: Structuring pages around how customers actually decide.',
      'Site Architecture: Clear navigation built for conversion, not just aesthetics.',
      'Competitor Review: Identifying what\'s missing from sites you\'re up against.',
      'Content Planning: Defining what each page needs to say and do.',
    ],
    link: '/contact',
  },
  {
    title: 'UI/UX Design',
    tag: '02',
    icon: Palette,
    description: 'Design that looks professional while guiding visitors toward an inquiry, not just scrolling past.',
    bullets: [
      'Wireframing: Mapping layout and flow before visual design begins.',
      'Conversion-Focused Layout: CTAs and forms placed where decisions happen.',
      'Brand-Aligned Visuals: Design that matches how your business presents itself.',
      'Mobile-First Design: Built for the device most visitors actually use.',
    ],
    link: '/services/website-design-development/ui-ux-design',
  },
  {
    title: 'Development & CRM Integration',
    tag: '03',
    icon: Code2,
    description: 'The technical build that connects your website to the tools your sales team already uses.',
    bullets: [
      'Custom Development: Clean, maintainable code, not bloated page-builder output.',
      'CRM Integration: Connecting forms and lead capture to your existing systems.',
      'Analytics Setup: Tracking visitor behavior and conversion points from day one.',
      'Third-Party Integrations: Booking tools, live chat, or marketing platforms as needed.',
    ],
    link: '/contact',
  },
  {
    title: 'Technical Performance',
    tag: '04',
    icon: Cpu,
    description: 'Speed and stability that keep visitors on the page long enough to convert.',
    bullets: [
      'Speed Optimization: Fast load times across devices and connection speeds.',
      'Mobile Responsiveness: Full functionality on every screen size.',
      'Security Setup: SSL, secure hosting practices, and basic hardening.',
      'Clean Code Structure: Built to be maintained and extended, not rebuilt in a year.',
    ],
    link: '/contact',
  },
  {
    title: 'Ongoing Support & Maintenance',
    tag: '05',
    icon: ShieldCheck,
    description: 'A website\'s job isn\'t done at launch; it needs regular attention to stay secure, fast, and current as your business changes.',
    bullets: [
      'Security Monitoring & Updates: Keeping core software, plugins, and dependencies current and patched.',
      'Backup & Recovery: Regular backups so a recoverable version of the site always exists.',
      'Performance Checks: Monitoring speed and uptime, and fixing issues before visitors notice them.',
      'Content & Feature Updates: Small changes and additions handled without a full redevelopment project.',
    ],
    link: '/services/website-design-development/maintenance',
  },
]

export default function Offerings() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          {/* H2 Complete Solid White Rule (Directive 3) */}
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Our Business Website Development Services.
          </h2>
          <p className="text-base text-zinc-300 sm:text-lg font-normal leading-relaxed">
            We offer end-to-end website development tailored to how your business actually sells.
          </p>
        </div>

        {/* Nuxt-Grade Module Cards Grid (Independent 3-Column Grid with gap-6) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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

                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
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

          {/* 6th Slot: Custom Architecture Callout Card */}
          <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between">
                <Layers
                  className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-purple-400 font-semibold uppercase tracking-wider">
                  Custom
                </span>
              </div>

              <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold text-white tracking-tight">
                Have Custom Technical or Stack Requirements?
              </h3>

              <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                If your business requires custom API workflows, multi-tiered permission management, or specialized backend infrastructure, we build tailored technical architectures.
              </p>
            </div>

            <div className="mt-7 pt-4 border-t border-white/[0.06]">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] h-[44px] w-full items-center justify-between rounded-full border border-purple-600/40 bg-purple-600/10 px-5 text-[13px] font-medium text-white transition-all duration-200 hover:bg-purple-600/20"
              >
                <span>Request Custom Scoping</span>
                <ArrowRight className="h-3.5 w-3.5 text-purple-600 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
