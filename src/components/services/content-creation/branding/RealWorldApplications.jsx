import {
  Globe,
  Share2,
  Megaphone,
  Presentation,
  Package,
  Mail,
  Check,
} from 'lucide-react'

const applications = [
  {
    icon: Globe,
    title: 'Website & Digital Products',
    items: [
      'Website visual direction, typography & color usage',
      'Image treatment, interface graphics & digital layouts',
      'Calls to action & supporting visual elements',
    ],
  },
  {
    icon: Share2,
    title: 'Social Media & Content',
    items: [
      'Social posts, Stories & Reels covers',
      'Campaign graphics, profile assets & content templates',
      'Consistent promotional creatives',
    ],
  },
  {
    icon: Megaphone,
    title: 'Advertising & Marketing',
    items: [
      'Digital advertisements & campaign creatives',
      'Promotional graphics & landing-page visuals',
      'Email marketing & sales materials',
    ],
  },
  {
    icon: Presentation,
    title: 'Presentations & Sales Materials',
    items: [
      'Pitch decks & company profiles',
      'Sales presentations, proposals & reports',
      'Internal presentations',
    ],
  },
  {
    icon: Package,
    title: 'Packaging & Print',
    items: [
      'Product packaging, labels, brochures & catalogues',
      'Business cards, letterheads & signage',
      'Printed promotional materials',
    ],
  },
  {
    icon: Mail,
    title: 'Internal & Customer Communication',
    items: [
      'Internal documents & training materials',
      'Customer notices & email communication',
      'Service documents & corporate communications',
    ],
  },
]

export default function RealWorldApplications() {
  return (
    <section
      id="applications"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            Branding Designed for Real-World Applications
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            A brand system needs to survive outside the brand presentation. The objective is simple: the brand should remain recognizable even when the format changes.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {applications.map((app, idx) => {
            const Icon = app.icon
            return (
              <article
                key={app.title}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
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
                <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                  {app.title}
                </h3>
                <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
                  {app.items.map((item) => (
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
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
