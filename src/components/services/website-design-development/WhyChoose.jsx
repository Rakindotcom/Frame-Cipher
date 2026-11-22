import React from 'react'
import { Check, AlertCircle } from 'lucide-react'
import PosterButton from '../../home/PosterButton'

const weakSiteCosts = [
  {
    title: 'Lost Visitors',
    desc: 'A slow or confusing website loses visitors before they see your offer, and the gap widens the longer it is left unaddressed.',
  },
  {
    title: 'Mobile-First Risk',
    desc: 'A large share of Bangladeshi traffic is mobile-first; a site not built for that loses customers before they scroll past the homepage.',
  },
  {
    title: 'Maintenance Blind Spot',
    desc: 'Treating a website as a one-time project instead of infrastructure leads to skipped updates, security patches, and periodic review.',
  },
  {
    title: 'Deferred Cost',
    desc: 'Skipping maintenance rarely saves money; it usually costs more later when a small fix becomes an emergency rebuild.',
  },
]

const advantages = [
  {
    title: 'One In-House Team',
    desc: 'Your design, development, and content work under one team. This helps keep the project consistent and reduces communication gaps.',
  },
  {
    title: 'Business-First Planning',
    desc: 'We start with your business goals, audience, content needs, and budget. Our recommendations focus on what your business needs rather than pushing one platform.',
  },
  {
    title: 'Flexible Platform Choices',
    desc: 'We work with WordPress, Shopify, Webflow, Wix, Magento, and custom Next.js development, recommending the right fit for your requirements.',
  },
  {
    title: 'Clear Project Communication',
    desc: 'You review the project at defined stages before we move forward. We discuss scope, timeline, and quotation before development begins.',
  },
  {
    title: 'Design & Marketing Considerations',
    desc: 'We consider content structure, SEO-friendly foundations, and future marketing needs so your website is ready to grow with your business.',
  },
]

export default function WhyChoose() {
  return (
    <section className="relative isolate border-t border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Canonical 2-Column Section Header */}
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            {/* H2 Complete Solid White Rule (Directive 3) */}
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
              Why Your Website Matters for Business Growth.
            </h2>
          </div>
          <p className="max-w-md text-base font-normal leading-relaxed text-zinc-300">
            A slow or confusing website actively loses visitors before they see your offer. We build digital assets that establish enduring credibility and drive measurable revenue.
          </p>
        </div>

        {/* 2-Column Comparative Ledger Architecture */}
        <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch">
          {/* Left: The Compounding Cost of Weak Websites */}
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 hover:border-white/[0.16] hover:bg-[#121214] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-rose-500/30 before:to-transparent">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-4 mb-6">
                <span className="font-mono text-xs uppercase tracking-wider text-rose-400 font-semibold">
                  Risk Assessment
                </span>
                <span className="font-mono text-xs text-zinc-500">
                  4 Common Pitfalls
                </span>
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-white">
                The Compounding Cost of Weak Websites
              </h3>

              <div className="mt-8 space-y-4">
                {weakSiteCosts.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-4 rounded-xl border border-white/[0.06] bg-[#151518] p-5 transition-all duration-200 hover:border-white/[0.12]"
                  >
                    <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" strokeWidth={2} />
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-xs uppercase text-rose-400 font-semibold tabular-nums">
                          0{idx + 1}
                        </span>
                        <h4 className="font-heading text-base font-medium text-white">
                          {item.title}
                        </h4>
                      </div>
                      <p className="mt-1.5 text-sm font-normal leading-relaxed text-zinc-300">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.08]">
              <PosterButton href="/contact" variant="accent">
                Book a Strategy Session
              </PosterButton>
            </div>
          </div>

          {/* Right: The Frame Cipher Standard */}
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 hover:border-purple-600/40 hover:bg-[#121214] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-4 mb-6">
                <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
                  Engineered Standard
                </span>
                <span className="font-mono text-xs text-zinc-500">
                  5 Built-In Advantages
                </span>
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-white">
                Why Choose Frame Cipher for Website Development
              </h3>

              <div className="mt-8 space-y-4">
                {advantages.map((item, index) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/[0.06] bg-[#151518] p-5 transition-all duration-200 hover:border-white/[0.12]"
                  >
                    <div className="flex items-start gap-3">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-xs text-purple-600 font-semibold tabular-nums">
                            0{index + 1}
                          </span>
                          <h4 className="font-heading text-base font-medium text-white">
                            {item.title}
                          </h4>
                        </div>
                        <p className="mt-1.5 text-sm font-normal leading-relaxed text-zinc-300">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.08]">
              <PosterButton href="/contact" variant="outline">
                Discuss Your Requirements
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
