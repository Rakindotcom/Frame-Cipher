import PosterButton from '@/components/home/PosterButton'

export default function CTA() {
  return (
    <section
      id="cta"
      className="scroll-mt-24 bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="rounded-2xl border border-white/[0.1] bg-[#121214] p-7 sm:p-10 md:p-14">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
              Start Your Video Production Project
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              Have an idea for a corporate video, brand film, product video, commercial, or social campaign? Tell us what you want to create, where the video will be used, who it needs to reach, and what you want it to achieve. We&apos;ll help define the creative direction, production scope, deliverables, timeline, and next steps.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <PosterButton href="/contact" variant="primary" className="h-[52px]">
              Get a Free Video Production Consultation
            </PosterButton>
            <PosterButton href="/projects#video-work" variant="outline" className="h-[52px]">
              View Our Video Portfolio
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
