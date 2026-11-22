import { FileText, Database, BarChart3, PhoneCall, Calendar, MessageSquare, MapPin, Mail } from 'lucide-react'

const featuresList = [
  {
    title: 'Lead Capture Forms',
    icon: FileText,
    tag: '01',
    desc: 'Contact, inquiry, quote, and consultation forms designed to collect the information your sales team needs.',
  },
  {
    title: 'CRM Integration',
    icon: Database,
    tag: '02',
    desc: 'Where supported, website leads can be connected to your existing CRM so inquiries can move into your sales workflow without manual copying.',
  },
  {
    title: 'Analytics & Conversion Tracking',
    icon: BarChart3,
    tag: '03',
    desc: 'We can configure analytics and relevant conversion events so you can understand where visitors come from and which actions they take.',
  },
  {
    title: 'WhatsApp & Call Integration',
    icon: PhoneCall,
    tag: '04',
    desc: 'For businesses that rely on direct communication, we can add WhatsApp, click-to-call, and other contact options where appropriate.',
  },
  {
    title: 'Booking & Appointment Tools',
    icon: Calendar,
    tag: '05',
    desc: 'Service businesses can connect booking or scheduling tools to make it easier for visitors to request appointments or consultations.',
  },
  {
    title: 'Live Chat & Communication Tools',
    icon: MessageSquare,
    tag: '06',
    desc: 'We can integrate suitable chat and communication tools based on your business workflow and technical requirements.',
  },
  {
    title: 'Maps & Location Features',
    icon: MapPin,
    tag: '07',
    desc: 'Location-based businesses can include Google Maps, service areas, directions, and other relevant local contact information.',
  },
  {
    title: 'Marketing Integrations',
    icon: Mail,
    tag: '08',
    desc: 'Email platforms, newsletter tools, remarketing systems, and other marketing integrations can be included when they support the project goals.',
  },
]

export default function Features() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          {/* H2 Complete Solid White Rule (Directive 3) */}
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Business Website Features &amp; Integrations.
          </h2>
          <p className="text-base text-zinc-300 sm:text-lg font-normal leading-relaxed">
            A business website often needs more than pages and contact information. We can connect the website to the tools your team uses to manage leads, communication, bookings, and marketing.
          </p>
        </div>

        {/* Nuxt-Grade Module Cards Grid (Independent 4-Column Grid with gap-6) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuresList.map((feature) => {
            const Icon = feature.icon
            return (
              <article
                key={feature.tag}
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
                      {feature.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold text-white tracking-tight">
                    {feature.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm font-normal leading-relaxed text-zinc-300">
                    {feature.desc}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-white/[0.06] font-mono text-[10px] text-zinc-400 uppercase tracking-wider flex items-center justify-between">
                  <span>API Integration</span>
                  <span className="text-purple-400 font-semibold">Supported</span>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
