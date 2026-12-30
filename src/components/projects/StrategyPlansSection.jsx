import Link from 'next/link'
import { ArrowRight, FileText } from 'lucide-react'
import { STRATEGY_PLANS } from '@/data/strategyPlans'

export default function StrategyPlansSection({ variant = 'section' }) {
  const content = (
    <div className="min-w-0">
      <div className="flex min-w-0 flex-col gap-3 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0 max-w-2xl">
          <div className="flex items-baseline gap-3">
            <span className="font-sans text-xs font-semibold text-purple-600 tabular-nums">/06</span>
            <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-white">
              Campaign &amp; Content Plans
            </h3>
          </div>
          <p className="mt-2 font-sans text-sm leading-relaxed text-zinc-400 md:text-base">
            Full pre-launch Meta Ads strategy decks — competitor research, ad-set budgets,
            content pillars, and Roman Bangla ad copy ready before spending a dollar.
          </p>
        </div>
        <p className="shrink-0 font-sans text-xs font-medium text-zinc-400 tabular-nums">
          {STRATEGY_PLANS.length} blueprints
        </p>
      </div>

      <div className="mt-8 grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-2">
        {STRATEGY_PLANS.map((plan, index) => (
          <article
            key={plan.slug}
            className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 shadow-[0_12px_36px_rgba(0,0,0,0.35)] transition-colors duration-200 hover:border-purple-600/45 hover:bg-[#151518] sm:p-8 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent hover:before:via-purple-600/60 before:to-transparent"
          >
            {/* Clean top metadata row */}
            <div className="flex min-w-0 items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <FileText
                  className="h-5 w-5 shrink-0 text-purple-600"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="truncate font-sans text-xs font-medium text-zinc-400">
                  {plan.industry}
                </span>
              </div>
              <span className="shrink-0 font-sans text-xs font-medium text-zinc-500 tabular-nums">
                0{index + 1} · {plan.docPages}p
              </span>
            </div>

            {/* Client eyebrow + bold readable heading */}
            <div className="mt-6 min-w-0">
              <p className="font-sans text-sm font-medium text-purple-600">
                {plan.client}
              </p>
              <h4 className="mt-1 font-heading text-2xl sm:text-[1.75rem] font-medium leading-tight tracking-tight text-white">
                <Link
                  href={`/campaign-plans/${plan.slug}`}
                  className="transition-colors duration-200 hover:text-zinc-200 focus-visible:outline-none focus-visible:underline"
                >
                  {plan.title}
                </Link>
              </h4>
              <p className="mt-3 line-clamp-2 font-sans text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                {plan.subtitle}
              </p>
            </div>

            {/* Clean open hairline stats — zero box-in-box clutter */}
            <dl className="mt-7 grid min-w-0 grid-cols-2 gap-x-6 gap-y-5 border-t border-white/[0.08] pt-6">
              {plan.highlights.map((item) => (
                <div key={item.label} className="min-w-0">
                  <dt className="font-sans text-xs text-zinc-500">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-heading text-base font-medium leading-snug tracking-tight text-white tabular-nums sm:text-lg">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Footer pinned cleanly to bottom */}
            <div className="mt-auto pt-7">
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                <span className="font-sans text-xs text-zinc-500">
                  Pre-launch plan · {plan.date}
                </span>
                <Link
                  href={`/campaign-plans/${plan.slug}`}
                  className="group/btn inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-white px-5 font-sans text-xs font-semibold text-[#09090B] transition-colors duration-200 hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#121214]"
                >
                  <span>Read blueprint</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )

  if (variant === 'embedded') {
    return <div className="mt-16 min-w-0 border-t border-white/[0.08] pt-14">{content}</div>
  }

  return (
    <section
      id="campaign-plans"
      className="relative isolate scroll-mt-28 overflow-x-hidden border-b border-white/[0.08] bg-[#09090B] px-4 py-16 text-white md:px-8 md:py-24"
    >
      <div className="mx-auto min-w-0 max-w-7xl">{content}</div>
    </section>
  )
}
