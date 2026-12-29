import { FolderCheck, Check } from 'lucide-react'

const deliverables = [
  'Professionally captured product images',
  'White-background images',
  'Lifestyle images where scoped',
  'Detail and macro shots',
  'Multiple product angles',
  'Color-corrected and retouched files',
  'Platform-ready crops and exports',
  'Organized final files & product-by-product folders',
  'Consistent treatment across product variations',
  'Final approved images ready for publishing',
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
                What You Receive With Your Product Photography
              </h2>
              <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200">
                Before production begins, we confirm the number of products, shot types, final image quantity, platforms, styling requirements, and delivery format so the scope is clear.
              </p>
              <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                Raw files, source files, advanced retouching, models, props, location costs, or specialized production requirements can be scoped separately when needed.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-6 sm:p-8">
                <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                  Standard Scoped Deliverables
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
