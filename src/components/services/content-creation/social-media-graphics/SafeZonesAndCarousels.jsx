import {
  ShieldCheck,
  Crop,
  Smartphone,
  LayoutGrid,
  Zap,
  ArrowRight,
  Layers,
  CheckCircle2,
} from 'lucide-react'

const safeZonePoints = [
  {
    icon: ShieldCheck,
    title: 'Safe Zones Protect Important Content',
    description:
      'Vertical content includes platform interface elements around the frame. Important text, logos, product information, and CTAs are given enough breathing room from UI zones.',
  },
  {
    icon: Crop,
    title: 'Crops Can Change What People Notice First',
    description:
      'Feed previews and placements may crop edges differently. Critical information never depends on sitting right against the outer edge of the design.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Viewing Changes Scale',
    description:
      'Most social content is viewed on small mobile screens, so typography, spacing, contrast, and information density are engineered for immediate readability.',
  },
  {
    icon: LayoutGrid,
    title: 'Different Formats Need Different Composition',
    description:
      'A square feed design and a vertical Story are not the same canvas. We adapt hierarchy and positioning so each format communicates properly.',
  },
]

const carouselPoints = [
  {
    icon: Zap,
    title: 'The First Slide Has to Earn the Swipe',
    description:
      'The opening slide establishes a clear visual hierarchy and a compelling reason to continue through the sequence.',
  },
  {
    icon: ArrowRight,
    title: 'The Middle Slides Need Progression',
    description:
      'Each slide contributes something new — examples, steps, comparisons, or visuals that move the message forward.',
  },
  {
    icon: Layers,
    title: 'Visual Continuity Keeps the Sequence Connected',
    description:
      'Typography, spacing, imagery, color, and layout patterns unify every slide into one coherent piece of content.',
  },
  {
    icon: CheckCircle2,
    title: 'The Final Slide Completes the Message',
    description:
      'Reinforces the key takeaway, introduces a clear CTA, or directs the viewer toward the next step.',
  },
]

export default function SafeZonesAndCarousels() {
  return (
    <section
      id="safe-zones-carousels"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-20">
        {/* Designing for Crops, Safe Zones & Mobile Viewing */}
        <div>
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              Designing for Crops, Safe Zones &amp; Mobile Viewing
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              A social graphic can look correct in the design workspace and still become difficult to use after publishing. Platform display behavior shapes our design from the beginning.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {safeZonePoints.map((item, idx) => {
              const Icon = item.icon
              return (
                <article
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-lg font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>

        {/* Carousels Are Sequences, Not Stacks of Slides */}
        <div>
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              Carousels Are Sequences, Not Stacks of Slides
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              A carousel has a different design problem from a single post — especially for educational content, product explainers, case studies, service breakdowns, and campaign storytelling.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {carouselPoints.map((item, idx) => {
              const Icon = item.icon
              return (
                <article
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-lg font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
