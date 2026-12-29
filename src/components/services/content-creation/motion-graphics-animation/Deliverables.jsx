import { Sparkles, Smartphone, FolderCheck, Layers, Check } from 'lucide-react'

const deliverableGroups = [
  {
    icon: Sparkles,
    num: '01',
    title: 'Creative Deliverables',
    items: [
      'Creative concept & script refinement',
      'Storyboard & style frames',
      'Visual design & animation',
      'Character or illustration assets where required',
      'Voice-over coordination, sound effects & music',
      'Final rendered animation',
    ],
  },
  {
    icon: Smartphone,
    num: '02',
    title: 'Platform-Ready Deliverables',
    items: [
      '16:9 YouTube and website use',
      '9:16 Reels, Shorts, Stories, and TikTok',
      '1:1 social placements',
      'Presentation screens & digital advertising placements',
      'Shorter cutdowns or alternate versions scoped from the master',
    ],
  },
  {
    icon: FolderCheck,
    num: '03',
    title: 'File & Handover Options',
    items: [
      'High-resolution MP4 & web-ready exports',
      'Transparent-background assets where technically appropriate',
      'Subtitle versions where required & multiple aspect ratios',
      'Source/project files when included in the agreed scope',
    ],
  },
]

const multiFormatOutputs = [
  'Website explainer',
  'YouTube version',
  '9:16 social cut',
  '1:1 social version',
  'Paid advertising creative',
  'Short campaign cutdowns',
  'Presentation version',
  'Product feature clips',
  'Animated brand elements',
]

export default function Deliverables() {
  return (
    <section
      id="deliverables"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-20">
        {/* What We Deliver */}
        <div>
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              What We Deliver
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              Final deliverables depend on the project scope. Source files, third-party assets, music licensing, and editable project handover are defined clearly before production begins.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {deliverableGroups.map((group) => {
              const Icon = group.icon
              return (
                <article
                  key={group.num}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      {group.num}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {group.title}
                  </h3>
                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              )
            })}
          </div>
        </div>

        {/* One Animation, Multiple Formats & Uses */}
        <article className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 md:p-12 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <Layers className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
              <h2 className="mt-5 font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
                One Animation, Multiple Formats &amp; Uses
              </h2>
              <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200">
                A well-planned animation does not always need to become a single file for a single platform. From one master production, we can scope additional versions that help your business get more usable content from the same creative concept while keeping the visual identity consistent.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-6 sm:p-7">
                <h3 className="font-heading text-lg font-medium tracking-tight text-white">
                  Scoped Master-to-Channel Versions
                </h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {multiFormatOutputs.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
