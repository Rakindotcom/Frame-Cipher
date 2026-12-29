import { Check, Clapperboard, Compass } from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const longFormConsiderations = [
  'Clear openings and content structure',
  'Presenter framing and lighting',
  'Clean, consistent audio',
  'Purposeful pacing',
  'B-roll and supporting visuals',
  'Graphics and on-screen information',
  'Visual variation across longer sections',
  "A final edit built around the video's purpose",
]

const suitableForList = [
  'Need individual YouTube videos',
  'Want professional production without ongoing channel management',
  'Already manage their own YouTube channel',
  'Work with another team for channel strategy',
  'Need additional production capacity',
  'Want to produce a specific video or series',
]

export default function ManagementComparison() {
  return (
    <section
      id="long-form-approach"
      className="scroll-mt-24 border-t border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-16">
        {/* Part 1: Built for Long-Form Viewing */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 md:p-12 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
                YouTube Video Production Built for Long-Form Viewing
              </h2>
              <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200">
                A ten-minute or thirty-minute video gives production problems more time to become noticeable. Audio issues, repetitive visuals, weak pacing, and unnecessary sections can affect the viewing experience far more than they would in a short clip.
              </p>
              <p className="mt-4 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
                That is why we plan long-form production around the complete viewing experience. The goal is not to make every second feel fast. It is to make the video clear, watchable, and useful from beginning to end.
              </p>
              <div className="mt-7">
                <PosterButton href="/contact" variant="primary" className="min-h-[48px]">
                  Plan Your YouTube Video
                </PosterButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-6 sm:p-7">
                <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                  What Our Approach Considers
                </h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {longFormConsiderations.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: YouTube Video Production vs. YouTube Management */}
        <div>
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              YouTube Video Production vs. YouTube Management
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              YouTube Video Production and YouTube Management are connected, but they are not the same service. If you already work with Framecipher on YouTube Management, production is handled within that engagement where applicable. This page is for businesses that specifically need professional YouTube video production.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Production Card */}
            <article className="group relative overflow-hidden rounded-2xl border border-purple-600/40 bg-[#121214] p-7 sm:p-8 lg:col-span-7 transition-colors duration-200 hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="flex items-center justify-between">
                <Clapperboard className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs tabular-nums text-zinc-500">01</span>
              </div>
              <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white sm:text-2xl">
                YouTube Video Production
              </h3>
              <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
                Focuses on creating the actual video — from scripting, filming, lighting, and audio to long-form editing, graphics, and thumbnail asset production.
              </p>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <h4 className="font-heading text-base font-medium text-white">
                  This standalone service is suitable for businesses that:
                </h4>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {suitableForList.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Management Card */}
            <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 lg:col-span-5 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div>
                <div className="flex items-center justify-between">
                  <Compass className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs tabular-nums text-zinc-500">02</span>
                </div>
                <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white sm:text-2xl">
                  YouTube Management
                </h3>
                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
                  Focuses on the ongoing operation of a channel. It can include channel strategy, content planning, YouTube SEO, publishing, thumbnail strategy, optimization, and performance management.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.08] pt-6">
                <PosterButton href="/contact" variant="primary" className="w-full min-h-[44px]">
                  Discuss Your YouTube Production Needs
                </PosterButton>
                <PosterButton
                  href="/services/social-media-management/youtube-management"
                  variant="outline"
                  className="w-full min-h-[44px]"
                >
                  Explore YouTube Management
                </PosterButton>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
