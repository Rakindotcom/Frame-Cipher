'use client'

import { useState } from 'react'
import { MapPin, Navigation, ArrowUpRight, Phone, Clock } from 'lucide-react'
import { contact } from '../../data/agency'

export default function GoogleMapEmbed({
  title = 'Frame Cipher Studio & Headquarters',
  description = '6th Floor, Eurasia Building, Khan Polli Jame Masjid, Matikata ECB Chattar, Dhaka 1206',
  className = '',
  height = '440px',
  showDetails = true,
  mapQuery = contact.officeCoords || contact.studioCoords,
  zoom = 17,
  directionsUrl = contact.officeMapsUrl || contact.googleMapsUrl || 'https://maps.app.goo.gl/Ht7yUXyMw6V1fAcF6',
}) {
  const [mapType, setMapType] = useState('roadmap')
  const tParam = mapType === 'satellite' ? 'k' : ''
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=${tParam}&z=${zoom}&ie=UTF8&iwloc=B&output=embed`

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] shadow-[0_20px_50px_rgba(0,0,0,0.35)] ${className}`}
    >
      {/* Clean Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] bg-[#18181B] px-5 py-4 sm:px-6">
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#121214] text-purple-600">
            <MapPin className="h-5 w-5" strokeWidth={1.75} />
          </div>
          <div className="min-w-0">
            <h3 className="font-heading text-base font-medium leading-snug tracking-tight text-white sm:text-lg">
              {title}
            </h3>
            <p className="mt-0.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
              {description}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Map / Satellite Toggle */}
          <div
            role="group"
            aria-label="Map view mode"
            className="inline-flex rounded-full border border-white/[0.1] bg-[#121214] p-1"
          >
            <button
              type="button"
              onClick={() => setMapType('roadmap')}
              aria-pressed={mapType === 'roadmap'}
              className={`min-h-[34px] rounded-full px-3 text-xs font-medium transition-colors duration-200 cursor-pointer ${
                mapType === 'roadmap'
                  ? 'bg-purple-600 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Map
            </button>
            <button
              type="button"
              onClick={() => setMapType('satellite')}
              aria-pressed={mapType === 'satellite'}
              className={`min-h-[34px] rounded-full px-3 text-xs font-medium transition-colors duration-200 cursor-pointer ${
                mapType === 'satellite'
                  ? 'bg-purple-600 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Satellite
            </button>
          </div>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[42px] items-center gap-2 rounded-full bg-purple-600 px-4 text-xs font-semibold text-white transition-colors duration-200 hover:bg-purple-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          >
            <span>Open in Google Maps</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* Crisp Unobstructed Google Map Frame */}
      <div className="relative w-full bg-[#18181B]" style={{ height }}>
        <iframe
          src={mapSrc}
          title={title}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full"
        />
      </div>

      {/* Clean Details Footer */}
      {showDetails && (
        <div className="grid gap-4 border-t border-white/[0.08] bg-[#18181B] p-5 sm:grid-cols-3 sm:p-6">
          <div className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#121214] p-4">
            <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" strokeWidth={1.75} />
            <div>
              <p className="font-heading text-sm font-medium text-white">Transit &amp; Directions</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Off Mirpur DOHS to Banani flyover road at Matikata ECB Chattar, Dhaka.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#121214] p-4">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" strokeWidth={1.75} />
            <div>
              <p className="font-heading text-sm font-medium text-white">Studio &amp; Office Hours</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Open 24 Hours · In-person meetings &amp; studio sessions by advance booking.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#121214] p-4">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" strokeWidth={1.75} />
            <div>
              <p className="font-heading text-sm font-medium text-white">Hotline &amp; WhatsApp</p>
              <a
                href={contact.phoneHref || 'tel:+8801768146650'}
                className="mt-1 inline-block text-sm font-medium text-zinc-200 underline decoration-purple-600/60 underline-offset-4 transition-colors duration-200 hover:text-white"
              >
                {contact.phone || '+880 1768-146650'}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
