import Link from 'next/link'
import { Share2, LayoutGrid, Compass, ArrowRight } from 'lucide-react'

const roles = [
  {
    icon: Share2,
    num: '01',
    title: 'Social Media Graphics',
    description:
      'Focuses specifically on social-platform creative, including feed graphics, Stories, carousels, promotional content, campaign visuals, templates, covers, and platform-specific adaptations.',
    highlighted: true,
  },
  {
    icon: LayoutGrid,
    num: '02',
    title: 'Graphic Design',
    description:
      'Covers broader business and marketing communication such as presentations, company profiles, brochures, packaging, print materials, and digital collateral.',
    cta: 'Explore Graphic Design Services',
    href: '/services/content-creation/graphic-design',
  },
  {
    icon: Compass,
    num: '03',
    title: 'Social Media Management',
    description:
      'Covers the ongoing management of social channels, including content planning, publishing, platform management, community management, and reporting. If you need social graphics without full account management, this service works independently.',
    cta: 'Explore Social Media Management',
    href: '/services/social-media-management',
  },
]

export default function ServiceComparison() {
  return (
    <section
      id="service-comparison"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            Social Media Graphics vs. Graphic Design vs. Social Media Management
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            These services are connected, but they serve different production needs.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {roles.map((role) => {
            const Icon = role.icon
            return (
              <article
                key={role.num}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-7 transition-colors duration-200 hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
                  role.highlighted
                    ? 'border-purple-600/50 bg-[#121214]'
                    : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      {role.num}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {role.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {role.description}
                  </p>
                </div>

                {role.cta && role.href && (
                  <div className="mt-6 pt-2">
                    <Link
                      href={role.href}
                      className="inline-flex min-h-[44px] w-full items-center justify-between rounded-full border border-white/[0.14] bg-white/[0.03] px-5 text-sm font-medium text-white transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600"
                    >
                      <span>{role.cta}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
