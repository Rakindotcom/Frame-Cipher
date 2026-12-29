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
              Start Your Short-Form Video Project
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              Need Reels, TikTok videos, YouTube Shorts, or a recurring batch of short-form content? Framecipher can help you define the concepts, plan the production, film the content, edit the final videos, and prepare the agreed platform-ready deliverables.
            </p>
            <p className="mt-4 text-sm font-normal leading-relaxed text-zinc-400 md:text-base">
              Tell us what you want to create, who you want to reach, where the content will be used, and how many videos you need. We&apos;ll help define the production scope, content approach, timeline, and next steps.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <PosterButton href="/contact" variant="primary" className="h-[52px]">
              Get a Free Short-Form Video Consultation
            </PosterButton>
            <PosterButton href="/projects#short-video-work" variant="outline" className="h-[52px]">
              View Our Short-Form Video Portfolio
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
