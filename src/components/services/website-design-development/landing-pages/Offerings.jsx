import Link from 'next/link'
import { Check, Target, Palette, Code2, Cpu, ArrowRight } from 'lucide-react'

const coreServices = [
  {
    title: 'Campaign Strategy & Offer Structure',
    tag: '01',
    icon: Target,
    description: 'Every landing page starts with a clear goal, one action, one audience, one message.',
    bullets: [
      'Goal Definition: Identifying the single action the page needs to drive (signup, purchase, booking, download).',
      'Traffic Source Alignment: Matching page messaging to where visitors are coming from ads, email, or social.',
      'Offer Clarity: Structuring the value proposition so it\'s understood in seconds, not paragraphs.',
      'Competitor Review: Identifying what similar campaign pages are doing well or poorly.',
    ],
    link: '/contact',
  },
  {
    title: 'Conversion-Focused Design',
    tag: '02',
    icon: Palette,
    description: 'Design stripped of distractions and built around one path to action.',
    bullets: [
      'Distraction-Free Layout: No navigation menu, no competing links pulling visitors away.',
      'Above-the-Fold Clarity: Headline, offer, and call-to-action visible without scrolling.',
      'Trust Element Placement: Testimonials, guarantees, or social proof positioned where hesitation happens.',
      'Mobile-First Design: Built for the device most campaign traffic actually arrives on.',
    ],
    link: '/services/website-design-development/ui-ux-design',
  },
  {
    title: 'Development & Tracking Setup',
    tag: '03',
    icon: Code2,
    description: 'The technical build that makes sure every visitor and conversion is measurable.',
    bullets: [
      'Fast, Lightweight Development: Clean code built for speed critical for paid traffic pages.',
      'Form & CTA Integration: Connecting lead capture directly to your CRM or email platform.',
      'Conversion Tracking Setup: Pixel and analytics integration so every campaign result is measurable.',
      'A/B Test-Ready Structure: Built so headline, offer, or layout variants can be tested without a rebuild.',
    ],
    link: '/contact',
  },
  {
    title: 'Performance & Speed Optimization',
    tag: '04',
    icon: Cpu,
    description: 'Speed that keeps paid traffic from bouncing before the page even loads.',
    bullets: [
      'Load Speed Optimization: Fast load times, since paid traffic is the least patient traffic you\'ll get.',
      'Mobile Responsiveness: Full functionality across every screen size and connection speed.',
      'Minimal Third-Party Bloat: Avoiding unnecessary scripts that slow the page down.',
      'Cross-Browser Testing: Consistent performance regardless of how the visitor arrives.',
    ],
    link: '/contact',
  },
]

export default function Offerings() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Our Landing Page Development Services.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300 font-normal">
            We offer end-to-end landing page development tailored to your campaign goal and traffic source.
          </p>
        </div>

        {/* Nuxt Modality B: 4-Column Module Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreServices.map((service) => {
            const Icon = service.icon
            return (
              <article
                key={service.tag}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-8 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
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

                  <h3 className="mt-5 font-heading text-lg md:text-xl font-semibold tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-xs md:text-sm leading-relaxed text-zinc-300 font-normal">
                    {service.description}
                  </p>

                  <div className="mt-6 border-t border-white/[0.06] pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-[1.1px] text-zinc-400 block mb-2 font-semibold">
                      What We Do
                    </span>
                    <ul className="space-y-2.5 text-xs md:text-sm text-zinc-300">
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
        </div>
      </div>
    </section>
  )
}
