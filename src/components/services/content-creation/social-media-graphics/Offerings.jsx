import Link from 'next/link'
import {
  LayoutGrid,
  Smartphone,
  Layers,
  ShoppingBag,
  Megaphone,
  PlayCircle,
  Copy,
  Sliders,
  Check,
  ArrowRight,
} from 'lucide-react'

const services = [
  {
    icon: LayoutGrid,
    title: 'Feed Post & Grid Graphics',
    description:
      'Feed graphics designed to communicate quickly while remaining consistent with the broader visual identity of your profile.',
    items: [
      'Educational, informational & quote graphics',
      'Product, service & promotional posts',
      'Testimonials, social proof & announcements',
      'Branded recurring formats & grid-conscious systems',
    ],
  },
  {
    icon: Smartphone,
    title: 'Story & Vertical Graphics',
    description:
      'Tall, interface-aware vertical compositions where text, visual elements, and CTAs stay clear of surrounding platform controls.',
    items: [
      'Promotional, product & announcement Stories',
      'Story sequences, offers & campaign Stories',
      'Poll & interaction-ready layouts',
      'Recurring Story templates & vertical creatives',
    ],
  },
  {
    icon: Layers,
    title: 'Carousel Design',
    description:
      'Designed as a connected visual sequence where each slide plays a clear role from the opening hook to the closing CTA.',
    items: [
      'Concept, sequence planning & opening hook design',
      'Educational, product & case study carousels',
      'Storytelling sequences with visual continuity',
      'Closing slide & CTA design',
    ],
  },
  {
    icon: ShoppingBag,
    title: 'Product & Service Graphics',
    description:
      'Explain value clearly without turning every post into the same promotional layout — integrating original product photography where available.',
    items: [
      'Product showcase & service feature graphics',
      'Benefit, feature comparison & offer/pricing graphics',
      'Before-and-after layouts & launch announcements',
    ],
    links: [{ label: 'Explore Product Photography', href: '/services/content-creation/product-photography' }],
  },
  {
    icon: Megaphone,
    title: 'Promotional, Event & Campaign Graphics',
    description:
      'Connected multi-graphic campaign visual directions that keep launches and promotions cohesive without feeling repetitive.',
    items: [
      'Sales, seasonal & product launch campaigns',
      'Event, webinar & workshop announcements',
      'Countdown, limited-time offer & campaign variations',
    ],
  },
  {
    icon: PlayCircle,
    title: 'Reel, Video Cover & Thumbnail Graphics',
    description:
      'Static graphics around moving content that keep your video grid recognizable and clickable (video production scoped separately).',
    items: [
      'Reel covers & short-form video covers',
      'YouTube thumbnail graphics & video series covers',
      'Branded title graphics & recurring thumbnail systems',
    ],
    links: [
      { label: 'Explore Short-Form Video Production', href: '/services/content-creation/short-form-video' },
      { label: 'Explore YouTube Video Production', href: '/services/content-creation/youtube-videos' },
    ],
  },
  {
    icon: Copy,
    title: 'Platform Template Systems',
    description:
      'Reusable templates for recurring weekly formats, handed over to your internal team with basic usage guidance where included in scope.',
    items: [
      'Educational, tips, testimonial & product feature templates',
      'Promotional offer & announcement templates',
      'Editable Story & carousel template systems',
    ],
  },
  {
    icon: Sliders,
    title: 'Multi-Platform Adaptation',
    description:
      'When a different aspect ratio changes composition significantly, we rebuild the layout cleanly rather than stretching or cropping.',
    items: [
      'Platform-specific versions & aspect-ratio adaptation',
      'Feed-to-Story recomposition & carousel adaptations',
      'Campaign batch resizing, cover variations & organized exports',
    ],
  },
]

export default function Offerings() {
  return (
    <section
      id="offerings"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            What Our Social Media Graphics Services Include
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            Feed posts, Stories, sequenced carousels, campaign visuals, video covers, reusable templates, and multi-platform adaptations.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <article
                key={service.title}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {service.links && service.links.length > 0 && (
                  <div className="mt-6 flex flex-col gap-2.5 pt-2">
                    {service.links.map((lnk) => (
                      <Link
                        key={lnk.href}
                        href={lnk.href}
                        className="inline-flex min-h-[44px] w-full items-center justify-between rounded-full border border-white/[0.14] bg-white/[0.03] px-5 text-sm font-medium text-white transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600"
                      >
                        <span>{lnk.label}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                    ))}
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
