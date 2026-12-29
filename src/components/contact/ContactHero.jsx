import Link from 'next/link'
import { contact } from '../../data/agency'
import { ChevronRight, MessageSquare, Mail, MapPin, ArrowUpRight } from 'lucide-react'

export default function ContactHero() {
  const quickChannels = [
    {
      icon: MessageSquare,
      label: 'WhatsApp Direct',
      value: contact.phone,
      hint: 'Fastest for quick briefs & studio slots',
      href: contact.whatsapp,
      external: true,
    },
    {
      icon: Mail,
      label: 'Email Our Team',
      value: contact.email,
      hint: 'Reply within 1 business day',
      href: `mailto:${contact.email}`,
      external: false,
    },
    {
      icon: MapPin,
      label: 'Dhaka Studio & HQ',
      value: 'Matikata ECB Chattar, Dhaka',
      hint: '6th Floor, Eurasia Building',
      href: contact.officeMapsUrl,
      external: true,
    },
  ]

  return (
    <section className="relative isolate overflow-hidden border-b border-white/[0.08] bg-[#09090B] px-4 pb-14 pt-28 sm:px-6 md:px-8 md:pb-20 md:pt-36">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[440px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.14),transparent_70%)] blur-[90px]"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-7xl">
        {/* Breadcrumb */}
        <div className="mb-8 border-b border-white/10 pb-5">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[1.1px] text-zinc-400"
          >
            <Link href="/" className="transition-colors duration-200 hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-zinc-600" />
            <span className="font-semibold text-purple-400">Contact</span>
          </nav>
        </div>

        <div className="max-w-3xl">
          <h1 className="font-heading text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            <span className="block text-white">Bring us the problem.</span>
            <span className="block text-purple-600">We build the solution.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
            Share what you are building — whether it is a high-converting website, SEO and paid media, studio video production, or a complete 360 growth system.
          </p>
        </div>

        {/* 3-Column Instant Channel Strip */}
        <div className="mt-10 grid gap-3.5 sm:grid-cols-3">
          {quickChannels.map((item) => {
            const Icon = item.icon
            return (
              <a
                key={item.label}
                href={item.href}
                {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex items-start justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#121214] p-5 transition-colors duration-200 hover:border-purple-600/50 hover:bg-[#18181B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                    <Icon className="h-4 w-4 shrink-0 text-purple-600" strokeWidth={1.75} />
                    <span>{item.label}</span>
                  </div>
                  <p className="mt-2 truncate font-heading text-base font-medium text-white">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">{item.hint}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-colors duration-200 group-hover:text-white" />
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
