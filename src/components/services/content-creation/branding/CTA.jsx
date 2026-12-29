import PosterButton from '@/components/home/PosterButton'

export default function CTA() {
  return (
    <section
      id="cta"
      className="scroll-mt-24 border-t border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] p-7 sm:p-10 md:p-14 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
              Start Your Branding Project
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              Your brand should give your business a clear direction for how it looks, how it sounds, and how it stays consistent as it grows.
            </p>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
              Whether you need a new brand identity, a system around an existing logo, or a strategic rebrand, we can scope the work around what your business actually needs.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <PosterButton href="/contact" variant="primary" className="h-[52px]">
              Get Free Consultation
            </PosterButton>
            <PosterButton href="/projects#graphics-work" variant="outline" className="h-[52px]">
              View Branding Portfolio
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
