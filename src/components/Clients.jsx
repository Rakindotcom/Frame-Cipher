import AnimatedCounter from './home/AnimatedCounter'
import { brandsServed } from '../data/siteMetrics'

const clients = [
  { name: 'Sonali Bioplastics', logo: '/images/clients/client-01.webp' },
  { name: 'Spenta', logo: '/images/clients/client-02.webp' },
  { name: 'Hotel Ashrafee', logo: '/images/clients/client-03.webp' },
  { name: 'ALFIS Limited', logo: '/images/clients/client-04.webp' },
  { name: 'UDRIK', logo: '/images/clients/client-05.webp' },
  { name: 'Freedom Flotilla Coalition', logo: '/images/clients/client-06.webp' },
  { name: 'Bangladesh Flotilla', logo: '/images/clients/client-07.webp' },
  { name: 'ERL', logo: '/images/clients/client-08.webp' },
  { name: 'Coach Kamrul Hasan Network', logo: '/images/clients/client-09.webp' },
  { name: 'UB', logo: '/images/clients/client-10.webp' },
  { name: 'Muhsin Mashkur', logo: '/images/clients/client-11.webp' },
  { name: 'SABCCI', logo: '/images/clients/client-12.webp' },
  { name: 'Thrive Clothing', logo: '/images/clients/thrive-clothing.webp' },
  { name: 'Derma Ghor', logo: '/images/clients/derma-ghor.webp' },
  { name: 'Eastern IT', logo: '/images/clients/eastern-it.webp' },
  { name: 'Pixc Retouch', logo: '/images/clients/pixc-retouch.webp' },
  { name: 'Phone Fashion', logo: '/images/clients/phone-fashion.webp' },
  { name: 'IBP Education Limited', logo: '/images/clients/ibp-education.webp' },
  { name: 'RPL Consultancy', logo: '/images/clients/rpl-consultancy.webp' },
]

// Duplicate list for seamless 50% infinite loop
const baseClients = [...clients, ...clients]
const marqueeClients = [...baseClients, ...baseClients]

export default function Clients() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-16 text-white md:px-8 md:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        {/* Header & Meta */}
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-5xl font-semibold leading-[1.05] tracking-tight text-highlighted">
              Brands we have helped move forward
            </h2>
          </div>
          <p className="max-w-md text-base font-normal leading-relaxed text-white">
            From regional category leaders to global platforms, we deliver integrated growth, media, and digital infrastructure.
          </p>
        </div>

        {/* Auto-scrolling logo marquee */}
        <div className="overflow-hidden rounded-2xl bg-white py-6 sm:rounded-3xl md:py-8">
          <p className="sr-only">A continuous auto-scrolling showcase of client logos that Frame Cipher has worked with.</p>

          <div
            className="kinetic-marquee-track kinetic-marquee-track-slow hover:[animation-play-state:paused]"
            aria-hidden="true"
          >
            {marqueeClients.map((client, index) => (
              <div
                key={`${client.name}-${index}`}
                className="group mx-4 flex h-16 w-32 shrink-0 items-center justify-center sm:mx-6 sm:h-20 sm:w-44 md:mx-8 md:h-24 md:w-52"
              >
                <img
                  src={client.logo}
                  alt={`${client.name} — Frame Cipher client logo`}
                  title={`${client.name} — Client partner of Frame Cipher`}
                  className="max-h-10 sm:max-h-12 md:max-h-14 w-auto max-w-[85%] object-contain opacity-100 transition-all duration-300 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom meta bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[1.1px] text-muted">
          <span className="flex items-center gap-2 text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-600" />
            <AnimatedCounter value={brandsServed} suffix="+" duration={1400} suffixClassName="text-purple-600" /> Brands
          </span>
          <span className="hidden sm:inline-flex items-center gap-2 text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-600" />
            <AnimatedCounter value={100} suffix="%" duration={1600} suffixClassName="text-purple-600" /> Satisfied Clients
          </span>
          <span className="text-zinc-500">B2B · B2C · Personal Brand · E-Commerce</span>
        </div>
      </div>
    </section>
  )
}
