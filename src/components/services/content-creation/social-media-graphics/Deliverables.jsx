import { FolderCheck, Check } from 'lucide-react'

const deliverables = [
  'Platform-ready PNG or JPG graphics',
  'Feed post designs & Story designs',
  'Sequenced carousel slides',
  'Product and service graphics',
  'Promotional and campaign variations',
  'Reel or video covers',
  'Platform-specific adaptations',
  'Organized final files ready to publish',
  'Reusable templates where included',
  'Editable files where included in the agreed scope',
]

export default function Deliverables() {
  return (
    <section
      id="deliverables"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 md:p-12 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <FolderCheck className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
              <h2 className="mt-5 font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
                What You Receive With Our Social Media Graphics Service
              </h2>
              <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200">
                The exact number of graphics, formats, revisions, and editable assets is defined clearly before production begins.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-6 sm:p-8">
                <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                  Scoped Handover Deliverables
                </h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {deliverables.map((item) => (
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
