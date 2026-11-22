import { Briefcase, Scale, Rocket, Building2, MapPin, Code2 } from 'lucide-react'

const industries = [
  {
    title: 'Service Businesses',
    icon: Briefcase,
    tag: '01',
    desc: 'Websites built to explain services clearly, establish credibility, and generate calls, inquiries, consultations, or quote requests.',
  },
  {
    title: 'Professional Firms',
    icon: Scale,
    tag: '02',
    desc: 'Structured websites for consultants, agencies, legal firms, financial businesses, and other professional services that depend on trust and expertise.',
  },
  {
    title: 'Startups & SMEs',
    icon: Rocket,
    tag: '03',
    desc: 'Scalable websites that help growing businesses establish a professional presence while leaving room for new services, content, and functionality.',
  },
  {
    title: 'Corporate & Established Businesses',
    icon: Building2,
    tag: '04',
    desc: 'Larger websites with clearer information architecture, structured service sections, multiple audiences, and scalable content management.',
  },
  {
    title: 'Local Businesses',
    icon: MapPin,
    tag: '05',
    desc: 'Websites designed around location, services, contact information, maps, calls, and other actions that help local customers reach the business.',
  },
  {
    title: 'SaaS & Technology Businesses',
    icon: Code2,
    tag: '06',
    desc: 'Websites that explain complex products clearly while supporting demos, sign-ups, lead generation, integrations, and future product growth.',
  },
]

export default function Solutions() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          {/* H2 Complete Solid White Rule (Directive 3) */}
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Business Website Solutions for Different Industries.
          </h2>
          <p className="text-base text-zinc-300 sm:text-lg font-normal leading-relaxed">
            Different businesses need different website structures, content, functionality, and conversion paths. We adapt the website around how your customers research, compare, and contact your business.
          </p>
        </div>

        {/* Nuxt-Grade Module Cards Grid (Independent 3-Column Grid with gap-6) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind) => {
            const Icon = ind.icon
            return (
              <article
                key={ind.tag}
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
                      {ind.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold text-white tracking-tight">
                    {ind.title}
                  </h3>

                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                    {ind.desc}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-white/[0.06] font-mono text-xs text-zinc-400 flex items-center justify-between">
                  <span>Journey Architecture</span>
                  <span className="text-purple-400 font-semibold">Tailored</span>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
