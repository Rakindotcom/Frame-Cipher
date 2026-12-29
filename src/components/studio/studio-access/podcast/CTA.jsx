'use client'

import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { PosterButton } from '../../../Kinetic'

const contactRows = [
  { icon: MapPin, label: 'Address', value: '6th Floor, Eurasia Building, Khan Polli Jame Masjid, Matikata ECB Chattar, Dhaka 1206, Bangladesh' },
  { icon: Phone, label: 'Phone and WhatsApp', value: '+880 1768-146650', href: 'https://wa.me/8801768146650' },
  { icon: Mail, label: 'Email', value: 'teamframecipher@gmail.com', href: 'mailto:teamframecipher@gmail.com' },
  { icon: Clock, label: 'Hours', value: 'Open 24 hours (sessions by advance reservation)' },
]

export default function CTA() {
  return (
    <section id="cta" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-32 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-2xl border border-white/[0.1] bg-[#121214] p-8 md:p-14 lg:p-16">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.05] tracking-tight text-white">
              Book Podcast Recording With FrameCipher Studio
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base md:text-xl font-normal leading-relaxed text-zinc-200">
              Tell us your show format, speaker count and where the episode will publish. We guide you through
              session setup, recording schedule and deliverable specs.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <PosterButton href="#booking">
                Book a Session &rarr;
              </PosterButton>
              <PosterButton href="/projects#video-work" variant="outline">
                View Studio Portfolio &rarr;
              </PosterButton>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 text-left">
              {contactRows.map((row, i) => {
                const Icon = row.icon
                const content = (
                  <>
                    <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                      <Icon className="h-4 w-4 text-purple-600" />
                      {row.label}
                    </span>
                    <p className="mt-2 text-sm font-medium text-white">{row.value}</p>
                  </>
                )
                return (
                  <div key={i} className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5">
                    {row.href ? (
                      <a href={row.href} target={row.href.startsWith('http') ? '_blank' : undefined} rel={row.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="block hover:opacity-80 transition-opacity">
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
