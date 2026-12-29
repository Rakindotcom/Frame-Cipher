import { brandsServed, countriesServed } from '../../data/siteMetrics'

const clientLogos = [
  { name: 'Sonali Bioplastics', logo: '/images/clients/client-01.webp', industry: 'Bioplastics' },
  { name: 'Spenta', logo: '/images/clients/client-02.webp', industry: 'Immersive Tech' },
  { name: 'Hotel Ashrafee', logo: '/images/clients/client-03.webp', industry: 'Hospitality' },
  { name: 'ALFIS Limited', logo: '/images/clients/client-04.webp', industry: 'Garments Accessories' },
  { name: 'UDRIK', logo: '/images/clients/client-05.webp', industry: 'Product Design' },
  { name: 'Freedom Flotilla Coalition', logo: '/images/clients/client-06.webp', industry: 'Humanitarian Coalition' },
  { name: 'Bangladesh Flotilla', logo: '/images/clients/client-07.webp', industry: 'Humanitarian Advocacy' },
  { name: 'ERL', logo: '/images/clients/client-08.webp', industry: 'Real Estate' },
  { name: 'Coach Kamrul Hasan Network', logo: '/images/clients/client-09.webp', industry: 'Coaching & Leadership' },
  { name: 'UB', logo: '/images/clients/client-10.webp', industry: 'E-Commerce' },
  { name: 'Muhsin Mashkur', logo: '/images/clients/client-11.webp', industry: 'Arabic & Islamic Education' },
  { name: 'SABCCI', logo: '/images/clients/client-12.webp', industry: 'Chamber of Commerce' },
  { name: 'Thrive Clothing', logo: '/images/clients/thrive-clothing.webp', industry: 'Fashion E-Commerce' },
  { name: 'Derma Ghor', logo: '/images/clients/derma-ghor.webp', industry: 'Skincare & Wellness' },
  { name: 'Pixc Retouch', logo: '/images/clients/pixc-retouch.webp', industry: 'Photo Retouching & Post-Production' },
  { name: 'Phone Fashion', logo: '/images/clients/phone-fashion.webp', industry: 'Mobile & Accessories E-Commerce' },
  { name: 'IBP Education Limited', logo: '/images/clients/ibp-education.webp', industry: 'Education Consultancy' },
  { name: 'RPL Consultancy', logo: '/images/clients/rpl-consultancy.webp', industry: 'Education & Visa Consultancy' },
]

// Duplicate for continuous seamless marquee loop
const marqueeList = [...clientLogos, ...clientLogos, ...clientLogos]

export default function AboutClients() {
  return (
    <section className="relative isolate border-t border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.08] tracking-tight text-white">
              Trusted by Brands Across {countriesServed}+ Countries.
            </h2>
          </div>
          <div className="max-w-md space-y-3">
            <p className="font-sans text-base font-normal leading-relaxed text-zinc-200">
              From category-defining Bangladeshi startups to multinational enterprises in the US, UK, and UAE, we engineer digital systems that scale revenue and market equity.
            </p>
            <p className="font-sans text-xs font-medium text-zinc-400 tabular-nums">
              {brandsServed}+ Brands &bull; {countriesServed}+ Countries &bull; Zero Outsourcing
            </p>
          </div>
        </div>

        {/* Auto-scrolling logo marquee on crisp white surface so dark & light logos stay legible */}
        <div className="overflow-hidden rounded-2xl bg-white py-6 sm:rounded-3xl md:py-8">
          <div className="kinetic-marquee-track kinetic-marquee-track-slow hover:[animation-play-state:paused]" aria-hidden="true">
            {marqueeList.map((client, index) => (
              <div
                key={`${client.name}-${index}`}
                className="group mx-4 flex h-16 w-32 shrink-0 items-center justify-center sm:mx-6 sm:h-20 sm:w-44 md:mx-8 md:h-24 md:w-52"
              >
                <img
                  src={client.logo}
                  alt={`${client.name} — Frame Cipher client logo`}
                  className="max-h-10 sm:max-h-12 md:max-h-14 w-auto max-w-[85%] object-contain opacity-100 transition-transform duration-200 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
