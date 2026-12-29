import PosterButton from '../home/PosterButton'

export default function AboutCTA() {
  return (
    <section className="relative isolate border-t border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] p-7 sm:p-10 md:p-16 transition-colors duration-200 hover:border-white/[0.2] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/50 before:to-transparent shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <h2 className="max-w-4xl font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.05] tracking-tight text-white">
              Want one team to plan and execute the next move?
            </h2>
            <span
              aria-hidden="true"
              className="hidden lg:block select-none font-heading text-7xl xl:text-8xl font-medium leading-none tracking-tight text-white/20 shrink-0"
            >
              &rarr;
            </span>
          </div>

          <div className="mt-10 grid gap-8 border-t border-white/[0.08] pt-8 lg:grid-cols-[1fr_0.65fr] lg:items-end lg:gap-12">
            <p className="max-w-2xl text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              Bring the problem, the offer, or the messy middle. We will help shape the next useful system for the business.
            </p>
            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
              <PosterButton href="/contact">
                Book a strategy call
              </PosterButton>
              <PosterButton href="/contact" variant="outline">
                Send a brief
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
