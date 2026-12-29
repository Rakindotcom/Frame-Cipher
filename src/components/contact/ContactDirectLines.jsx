import { contact } from '../../data/agency'
import { Mail, MessageSquare, MapPin, Clock, Globe, ArrowUpRight, Check } from 'lucide-react'

const NEXT_STEPS = [
  {
    num: '01',
    title: 'Brief Review',
    desc: 'Our engineering and growth leads review your scope, goals, and timeline within 1 business day.',
  },
  {
    num: '02',
    title: 'Focused Discovery Call',
    desc: 'A 20-minute session on Google Meet, WhatsApp, or at our Dhaka studio to align on priorities.',
  },
  {
    num: '03',
    title: 'Transparent Scope & Roadmap',
    desc: 'Clear deliverables, realistic timelines, and pricing with zero hidden fees or lock-in.',
  },
]

const GUARANTEES = [
  'Direct access to senior engineers & strategists',
  'NDA available before sharing sensitive briefs',
  'Flexible BDT & USD billing for local and global teams',
]

export default function ContactDirectLines() {
  const rows = [
    {
      icon: Mail,
      label: 'Email',
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: MessageSquare,
      label: 'WhatsApp / Phone',
      value: contact.phone,
      href: contact.whatsapp,
      external: true,
    },
    {
      icon: MapPin,
      label: 'Dhaka Studio & HQ',
      value: '6th Floor, Eurasia Building, Matikata ECB Chattar, Dhaka 1206',
      href: contact.officeMapsUrl,
      external: true,
    },
    {
      icon: Clock,
      label: 'Response SLA',
      value: contact.responseTime,
    },
    {
      icon: Globe,
      label: 'Time Zones',
      value: 'BST (UTC+6) · US, UK & UAE overlap',
    },
  ]

  return (
    <div className="space-y-6 lg:sticky lg:top-28">
      {/* Unified Contact Ledger */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7">
        <h2 className="font-heading text-xl font-medium tracking-tight text-white sm:text-2xl">
          Direct Access to Our Team
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          Prefer a direct conversation before filling out the brief? Reach our leadership team directly.
        </p>

        <div className="mt-5 divide-y divide-white/[0.06] border-t border-white/[0.06]">
          {rows.map((row) => {
            const Icon = row.icon
            const inner = (
              <div className="flex items-start justify-between gap-3 py-3.5">
                <div className="flex items-start gap-3 min-w-0">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" strokeWidth={1.75} />
                  <div className="min-w-0">
                    <span className="block text-xs text-zinc-400">{row.label}</span>
                    <span className="mt-0.5 block break-words text-sm font-medium text-white group-hover:text-purple-300 transition-colors duration-200">
                      {row.value}
                    </span>
                  </div>
                </div>
                {row.href && (
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-zinc-500 transition-colors duration-200 group-hover:text-white" />
                )}
              </div>
            )

            return row.href ? (
              <a
                key={row.label}
                href={row.href}
                className="group block"
                {...(row.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {inner}
              </a>
            ) : (
              <div key={row.label}>{inner}</div>
            )
          })}
        </div>
      </div>

      {/* 3-Step Process Timeline */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7">
        <h3 className="font-heading text-lg font-medium text-white">
          What Happens Next
        </h3>
        <ol className="mt-4 space-y-4">
          {NEXT_STEPS.map((step) => (
            <li key={step.num} className="flex items-start gap-3">
              <span className="mt-0.5 shrink-0 font-mono text-xs font-semibold text-purple-600 tabular-nums">
                {step.num}
              </span>
              <div>
                <div className="text-sm font-medium text-white">{step.title}</div>
                <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-4">
          {GUARANTEES.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-xs text-zinc-300">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" strokeWidth={2.5} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
