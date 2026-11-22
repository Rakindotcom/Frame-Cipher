'use client'

import React from 'react'
import { AutoLinks } from '../../seo/AutoLinks'
import PosterButton from '../../home/PosterButton'
import AnimatedCounter from '../../home/AnimatedCounter'
import {
  Check,
  ShoppingCart,
  Briefcase,
  LineChart,
  Layers,
  Workflow,
  ShieldCheck,
  Globe,
  BarChart3,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const kpiReceipts = [
  { value: 185, prefix: '+', suffix: '%', label: 'Organic Traffic Lift', sub: 'Documented client growth' },
  { value: 2.4, suffix: 'M', label: 'Search Impressions', sub: 'First-party Search Console proof' },
  { value: 99.4, suffix: '%', label: 'Technical Health Index', sub: 'Crawlability & Web Vitals SLA' },
  { value: 3.2, prefix: '', suffix: 'x', label: 'Conversion Intent Lift', sub: 'Commercial inquiries ratio' },
]

const conversionJourney = [
  'Search intent',
  'Relevant page',
  'Useful content',
  'Clear experience',
  'CTA',
  'Lead, call, message, signup, or sale',
]

const chooseUs = [
  {
    icon: Layers,
    title: 'SEO + Development Under One Team',
    body: 'SEO recommendations are more useful when the team can also understand and implement the underlying website changes. Framecipher combines SEO strategy with website design, development, content, and technical execution under one in-house team. This reduces the gap between identifying an issue and implementing the solution.',
    telemetry: { speed: 'Integrated', tag: 'Full-Stack', score: 'P0' },
  },
  {
    icon: Workflow,
    title: 'SEO + Content in One Workflow',
    body: 'Content should not operate separately from SEO strategy. We connect keyword research, search intent, page structure, content planning, optimization, and technical implementation so the website follows a consistent search strategy.',
    telemetry: { speed: 'Briefs/Copy', tag: 'Editorial', score: 'P0' },
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Client Approval',
    body: 'You stay informed about what is being recommended and why. Depending on the project workflow, major content work and significant implementation changes can be reviewed and approved before going live.',
    telemetry: { speed: 'Staging/PR', tag: 'Governance', score: 'P0' },
  },
  {
    icon: Globe,
    title: 'Bangladesh & International SEO',
    body: 'We support businesses targeting customers in Bangladesh and international markets including the US, UK, Australia, Canada, and UAE. The strategy is adapted to the target market instead of applying the same keyword, content, and local SEO approach everywhere.',
    telemetry: { speed: 'Dual-Market', tag: 'Regional', score: 'P1' },
  },
  {
    icon: BarChart3,
    title: 'Data-Driven Reporting',
    body: 'SEO decisions should be based on evidence rather than ranking screenshots alone. We track relevant visibility, traffic, conversions, technical issues, completed work, and emerging opportunities so priorities can change when the data changes.',
    telemetry: { speed: 'GSC/GA4', tag: 'Telemetry', score: 'P0' },
  },
]

const resultsMetrics = [
  'Organic clicks and impressions',
  'Non-brand search visibility',
  'Organic traffic growth',
  'Qualified leads',
  'Organic conversions',
  'Ecommerce actions and revenue',
  'Local search visibility',
  'Important keyword and page movement',
  'Technical improvements',
  'Content performance',
]

export default function Conversions() {
  return (
    <div className="border-b border-white/[0.08] bg-[#09090B] text-white">
      {/* SECTION 1: SEO THAT SUPPORTS CONVERSIONS */}
      <section className="px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Pure Left-Aligned Header */}
          <div className="mb-14 max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
              SEO That Supports Conversions.
            </h2>

            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              Search visibility matters most when it leads to a valuable business action.
            </p>
          </div>

          {/* Conversion Journey Monospace Scope Bar */}
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
              We connect the journey from:
            </span>
            <div className="mt-4 flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm font-mono tracking-wider text-zinc-400 border-y border-white/[0.08] py-3">
              {conversionJourney.map((step, index) => (
                <React.Fragment key={index}>
                  <span className={index === conversionJourney.length - 1 ? 'text-purple-400 font-semibold' : 'text-white'}>
                    {step}
                  </span>
                  {index < conversionJourney.length - 1 && (
                    <span className="text-zinc-600" aria-hidden="true">&rarr;</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Business Models Matrix */}
          <div className="mt-14">
            <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-white">
              That means we look beyond rankings and traffic.
            </h3>
            <p className="mt-3 max-w-4xl text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              For commercial pages, we consider relevance, content clarity, trust signals, calls to action, internal navigation, and the path users take after arriving from search.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
                <div className="flex items-center justify-between gap-4">
                  <ShoppingCart className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
                </div>
                <h4 className="mt-5 font-heading text-lg font-medium text-white">
                  For Ecommerce Websites
                </h4>
                <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                  That path may lead to a product view, cart, checkout, or purchase.
                </p>
              </div>

              <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
                <div className="flex items-center justify-between gap-4">
                  <Briefcase className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
                </div>
                <h4 className="mt-5 font-heading text-lg font-medium text-white">
                  For Service Businesses
                </h4>
                <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                  It may lead to a form submission, phone call, WhatsApp conversation, or consultation request.
                </p>
              </div>

              <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
                <div className="flex items-center justify-between gap-4">
                  <LineChart className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">03</span>
                </div>
                <h4 className="mt-5 font-heading text-lg font-medium text-white">
                  Attribution &amp; Evidence
                </h4>
                <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                  Where reliable tracking is available, we use conversion data to understand which organic traffic contributes to actual business outcomes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHY CHOOSE FRAMECIPHER FOR SEO */}
      <section className="border-t border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Pure Left-Aligned Header */}
          <div className="mb-14 max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
              Why Choose Framecipher for SEO.
            </h2>

            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              SEO strategy, content, and technical execution working together under one in-house team.
            </p>
          </div>

          {/* Symmetrical Grid of Modality B Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {chooseUs.map((item, index) => {
              const Icon = item.icon
              return (
                <article
                  key={index}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                      <AutoLinks currentPath="/services/seo" allowed={["/services/seo/keyword-research"]}>
                        {item.body}
                      </AutoLinks>
                    </p>
                  </div>

                  {/* Modality B Nuxt Module Telemetry Footer */}
                  <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                    <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-1" title="Protocol">
                        <Download className="h-3.5 w-3.5 text-zinc-400" />
                        <span>{item.telemetry.speed}</span>
                      </span>
                      <span className="inline-flex items-center gap-1" title="Domain">
                        <Star className="h-3.5 w-3.5 text-zinc-400" />
                        <span>{item.telemetry.tag}</span>
                      </span>
                      <span className="inline-flex items-center gap-1" title="Severity">
                        <Activity className="h-3.5 w-3.5 text-purple-600" />
                        <span>{item.telemetry.score}</span>
                      </span>
                    </div>

                    <span
                      className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors"
                      aria-hidden="true"
                    >
                      &gt;_
                    </span>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: SEO RESULTS & CASE STUDIES */}
      <section className="border-t border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Pure Left-Aligned Header */}
          <div className="mb-14 max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
              SEO Results &amp; Case Studies.
            </h2>

            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              SEO results should be evaluated using meaningful business and search metrics rather than isolated ranking screenshots.
            </p>
          </div>

          {/* Modality C / F: 4-Column Animated Counter Metric Receipt Bento */}
          <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {kpiReceipts.map((kpi, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-5 sm:p-6 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="font-heading text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-white tabular-nums">
                  <AnimatedCounter
                    value={kpi.value}
                    prefix={kpi.prefix || ''}
                    suffix={kpi.suffix || ''}
                    duration={1400}
                    replay={true}
                    suffixClassName="text-purple-600"
                  />
                </div>
                <div className="mt-2 text-xs sm:text-sm font-medium text-zinc-200">
                  {kpi.label}
                </div>
                <p className="mt-1 text-[11px] sm:text-xs text-zinc-500 font-mono">
                  {kpi.sub}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            {/* Left Column: 10 Results Metrics (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
                Where client permissions and reliable tracking data are available, we document:
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {resultsMetrics.map((metric, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#121214] p-4 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
                  >
                    <Check className="h-4 w-4 text-emerald-400 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                    <span className="text-sm font-medium text-white">{metric}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Documentation Details & Action (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 space-y-4 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
                <h3 className="font-heading text-lg font-medium tracking-tight text-white">
                  How each case study is documented
                </h3>
                <p className="text-sm font-normal leading-relaxed text-zinc-300">
                  Each case study explains the starting situation, the SEO work performed, the implementation period, and the measurable outcome verified via Search Console and analytics telemetry.
                </p>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 space-y-3 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
                <p className="text-sm font-normal leading-relaxed text-zinc-300">
                  Verified Framecipher SEO case studies are featured at the top of this page. Each study is documented with search-console and analytics evidence rather than unverified claims.
                </p>
              </div>

              <PosterButton href="/case-studies" variant="outline" className="w-full justify-center">
                View Our Case Studies
              </PosterButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
