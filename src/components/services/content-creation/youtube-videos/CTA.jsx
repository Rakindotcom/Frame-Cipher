import PosterButton from '@/components/home/PosterButton'

export default function CTA() {
  return (
    <section
      id="cta"
      className="scroll-mt-24 border-t border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="rounded-2xl border border-white/[0.1] bg-[#121214] p-7 sm:p-10 md:p-14">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
              Start Your YouTube Video Production Project
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              Have a YouTube video, recurring series, interview, product demonstration, or founder content in mind?
            </p>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-400 md:text-base">
              Tell us what you want to create, who it is for, and what you need from the production team. Framecipher can help scope the format, production requirements, timeline, and deliverables.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <PosterButton href="/contact" variant="primary" className="h-[52px]">
              Get a Free YouTube Video Production Consultation
            </PosterButton>
            <PosterButton href="/projects#long-video-work" variant="outline" className="h-[52px]">
              View Our YouTube Video Portfolio
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
