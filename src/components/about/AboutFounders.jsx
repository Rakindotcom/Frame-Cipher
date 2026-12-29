import Image from 'next/image'
import { founders } from '../../data/founders'

export default function AboutFounders() {
  return (
    <section className="relative isolate border-t border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Intro */}
        <div className="mb-14 max-w-4xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.08] tracking-tight text-white">
            The operators building the multinational machine.
          </h2>
          <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
            Frame Cipher is founded and led by hands-on technical and creative operators who design, engineer, shoot, and scale directly alongside our global enterprise partners. From our Dhaka headquarters, our leadership ensures zero passive bureaucracy, strict adherence to global engineering standards, and direct executive accountability.
          </p>
        </div>

        {/* Founders Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {founders.map((founder) => (
            <article
              key={founder.name}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] transition-colors duration-200 hover:border-purple-600/40 hover:bg-[#151518] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent before:opacity-0 hover:before:opacity-100"
            >
              <div>
                {/* Pure Image Frame (Unobstructed Portrait) */}
                <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-white/[0.08] bg-[#18181B]">
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className={`transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
                      founder.name === 'Mahedi Hasan'
                        ? 'object-cover object-top bg-gradient-to-b from-zinc-900 to-black'
                        : 'object-cover object-top'
                    }`}
                  />
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <p className="min-w-0 font-sans text-xs font-medium leading-snug text-zinc-400">
                      {founder.role}
                    </p>
                    {founder.portfolio && (
                      <a
                        href={founder.portfolio}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/[0.12] bg-[#18181B] px-3.5 py-1 font-sans text-xs font-medium text-white transition-colors duration-200 hover:border-purple-600/50 hover:bg-purple-600/10"
                      >
                        <span>Portfolio</span>
                        <span aria-hidden="true">&rarr;</span>
                      </a>
                    )}
                  </div>
                  <h3 className="font-heading text-xl sm:text-2xl font-medium leading-tight text-white">
                    {founder.name}
                  </h3>
                  <p className="font-sans text-xs font-medium text-purple-600">
                    {founder.focus}
                  </p>
                  <p className="font-sans text-sm sm:text-base font-normal leading-relaxed text-zinc-300 pt-1">
                    {founder.bio}
                  </p>
                </div>
              </div>

              {/* Footer / Social links */}
              <div className="border-t border-white/[0.08] bg-[#18181B]/50 px-6 py-3.5 sm:px-7">
                <div className="flex items-center justify-between">
                  <span className="font-sans text-xs font-medium text-zinc-500">
                    Connect
                  </span>
                  <div className="flex items-center gap-2">
                    {founder.socials.map((social) => (
                      <a
                        key={social.platform}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${founder.name} on ${social.platform}`}
                        className="flex h-10 w-10 min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-white/[0.08] bg-[#18181B] text-zinc-400 transition-colors duration-200 hover:border-purple-600/50 hover:bg-purple-600/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 touch-manipulation"
                      >
                        {social.icon}
                        <span className="sr-only">{founder.name} on {social.platform}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
