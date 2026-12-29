import Link from 'next/link'
import { ArrowRight, FileText } from 'lucide-react'
import { STRATEGY_PLANS } from '@/data/strategyPlans'

export default function StrategyPlansSection({ variant = 'section' }) {
  const content = (
    <div className="min-w-0">
      <div className="flex min-w-0 flex-col gap-3 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0 max-w-2xl">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-purple-600 tabular-nums">/06</span>
            <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-white">
              Campaign &amp; Content Plans
            </h3>
          </div>
          <p className="mt-2 font-sans text-sm leading-relaxed text-zinc-400 md:text-base">
            Pre-launch Meta Ads Library audits, ad-set budgets, content pillars, and launch-ready
            Roman Bangla creative briefs.
          </p>
        </div>
        <p className="shrink-0 font-sans text-xs font-medium text-zinc-400 tabular-nums">
          {STRATEGY_PLANS.length} pre-launch blueprints
        </p>
      </div>

      <div className="mt-8 grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2">
        {STRATEGY_PLANS.map((plan, index) => (
          <article
            key={plan.slug}
            className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-colors duration-200 hover:border-purple-600/40 hover:bg-[#151518] md:p-7 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent hover:before:via-purple-600/50 before:to-transparent"
          >
            {/* Top row: bare Deep Purple icon + meta + index */}
            <div className="flex min-w-0 items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2.5">
                <FileText
                  className="h-5 w-5 shrink-0 text-purple-600"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="truncate font-sans text-xs font-medium text-zinc-400">
                  {plan.industry} &bull; {plan.docPages} pages &bull; {plan.date}
                </span>
              </div>
              <span className="shrink-0 font-mono text-[11px] text-zinc-500 tabular-nums">
                #{String(index + 1).padStart(2, '0')}
              </span>
            </div>

            {/* Client & Title */}
            <div className="mt-4 min-w-0">
              <h4 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                <Link
                  href={`/campaign-plans/${plan.slug}`}
                  className="transition-colors duration-200 hover:text-zinc-200 focus-visible:outline-none focus-visible:underline"
                >
                  {plan.client} &mdash; {plan.title}
                </Link>
              </h4>
              <p className="mt-2.5 line-clamp-3 font-sans text-sm leading-relaxed text-zinc-400">
                {plan.subtitle}
              </p>
            </div>

            {/* Key stats tray matching GrowthPortfolioSection MetricPair */}
            <dl className="mt-6 grid min-w-0 grid-cols-2 gap-3 rounded-xl border border-white/[0.08] bg-[#18181B] p-4">
              {plan.highlights.map((item) => (
                <div key={item.label} className="min-w-0 border-l-2 border-purple-600 pl-3 py-0.5">
                  <dt className="truncate font-sans text-[11px] text-zinc-400">
                    {item.label}
                  </dt>
                  <dd className="mt-1 truncate font-heading text-sm font-medium leading-snug tracking-tight text-white tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Full-width action pill button matching ProjectCard */}
            <div className="mt-auto pt-6">
              <div className="border-t border-white/[0.08] pt-4">
                <Link
                  href={`/campaign-plans/${plan.slug}`}
                  className="group/btn inline-flex min-h-[44px] h-[44px] w-full items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.03] px-5 font-sans text-[13px] font-medium text-white transition-colors duration-200 hover:border-purple-600/40 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600"
                >
                  <span>Read full blueprint</span>
                  <ArrowRight className="ml-2 h-4 w-4 text-purple-600 transition-transform duration-200 group-hover/btn:translate-x-1" />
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
