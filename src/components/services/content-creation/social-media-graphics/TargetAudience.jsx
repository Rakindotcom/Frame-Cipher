import { Users, Check } from 'lucide-react'

const audiences = [
  'Ecommerce brands',
  'Product-based businesses',
  'Service businesses',
  'Startups',
  'Personal brands',
  'Professional services',
  'B2B companies',
  'Retail businesses',
  'Restaurants and hospitality brands',
  'Education and training businesses',
  'Corporate and established brands',
  'Marketing teams needing additional design capacity',
]

export default function TargetAudience() {
  return (
    <section
      id="who-it-is-for"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 md:p-12 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <Users className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
          <div className="mt-5 max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
              Who Our Social Media Graphics Service Is For
            </h2>
            <p className="mt-3 text-base font-normal leading-relaxed text-zinc-200">
              Use the service for a single project, campaign, recurring monthly production, or a larger creative workflow.
            </p>
          </div>

          <ul className="mt-8 grid gap-3 border-t border-white/[0.06] pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((item) => (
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
    </section>
  )
}
