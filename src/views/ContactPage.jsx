'use client'

import { ContactHero, ContactDirectLines, ContactBriefForm } from '../components/contact'
import GoogleMapEmbed from '../components/common/GoogleMapEmbed'
import { contact } from '../data/agency'

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#09090B] text-[#FAFAFA] overflow-x-hidden">
      <ContactHero />

      {/* Direct Channels & Brief Form Container */}
      <section
        id="brief-form"
        className="relative isolate scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-14 text-white sm:px-6 md:px-8 md:py-20"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          <ContactDirectLines />
          <ContactBriefForm />
        </div>
      </section>

      {/* Interactive Google Map Section */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-14 text-white sm:px-6 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-3xl">
            <h2 className="font-heading text-2xl font-medium leading-[1.1] tracking-tight text-white sm:text-3xl">
              Visit Our Dhaka Studio &amp; Headquarters
            </h2>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 sm:text-base">
              Located on the 6th floor of Eurasia Building at Matikata ECB Chattar, Dhaka — easily accessible from Mirpur DOHS, Banani, Gulshan, and Airport Road.
            </p>
          </div>

          <GoogleMapEmbed
            title="Frame Cipher Studio & Headquarters"
            description="6th Floor, Eurasia Building, Khan Polli Jame Masjid, Matikata ECB Chattar, Dhaka 1206"
            height="440px"
            mapQuery={contact.officeCoords}
            zoom={17}
            directionsUrl={contact.officeMapsUrl}
          />
        </div>
      </section>
    </main>
  )
}
