'use client'

import React from 'react'
import { Check } from 'lucide-react'
import { AutoLinks } from '../../../seo/AutoLinks'
import PosterButton from '../../../home/PosterButton'

const packages = [
  {
    name: 'Essential Care',
    price: '৳3,500/month',
    subtitle: 'Suitable for smaller websites that need regular technical upkeep and basic protection.',
    bestFor: 'Best for: Small business websites, portfolios, blogs and informational websites.',
    typicalCoverage: 'Updates, backups, security checks, uptime monitoring, minor fixes',
    scope: [
      'WordPress, theme, plugin or platform updates',
      'Monthly website backups',
      'Backup verification',
      'Uptime monitoring',
      'Basic security checks',
      'Minor bug fixes',
      'Broken-link checks',
      'Basic website health review',
      'Maintenance report',
    ],
    featured: false,
  },
  {
    name: 'Business Care',
    price: '৳7,500/month',
    subtitle: 'Designed for businesses that depend on their website for leads, inquiries, bookings, or regular customer interactions.',
    bestFor: 'Best for: Service businesses, corporate websites, growing companies and active content websites.',
    typicalCoverage: 'Everything in Essential + performance checks, content updates, integrations and technical support',
    scopePrefix: 'Includes everything in Essential Care, plus:',
    scope: [
      'More frequent updates and monitoring',
      'Performance checks',
      'Minor content and image updates',
      'Form and integration checks',
      'Minor functionality fixes',
      'Analytics and tracking checks',
      'Technical troubleshooting',
      'Priority support',
      'Monthly maintenance report',
    ],
    featured: true,
  },
  {
    name: 'Ecommerce Care',
    price: '৳15,000/month',
    subtitle: 'Ecommerce websites need more attention because technical problems can affect products, checkout, payments, orders, and revenue.',
    bestFor: 'Best for: WooCommerce, Shopify, Magento and other active ecommerce stores.',
    typicalCoverage: 'Store updates, checkout checks, payment monitoring, product support and performance monitoring',
    scope: [
      'Product and category updates',
      'Checkout testing',
      'Payment gateway checks',
      'Order-flow monitoring',
      'Inventory-related checks',
      'Shipping integration checks',
      'Coupon and promotion functionality',
      'Plugin, app or extension updates',
      'Store performance monitoring',
      'Security and compatibility checks',
      'Minor product/content updates',
      'Priority technical support',
      'Monthly maintenance report',
    ],
    featured: false,
  },
  {
    name: 'Custom / Priority Care',
    price: 'From ৳25,000/month',
    subtitle: 'For websites and applications that require a more specialized maintenance setup.',
    bestFor: 'Best for: Custom applications, high-traffic or business-critical websites.',
    typicalCoverage: 'Custom monitoring, priority support, technical maintenance and incident response',
    scopePrefix: 'Potential coverage includes:',
    scope: [
      'Custom application maintenance',
      'Dependency and framework updates',
      'API monitoring',
      'Advanced performance optimization',
      'Security improvements',
      'Deployment support',
      'Bug fixing',
      'Priority incident response',
      'Custom integrations',
      'Ongoing development support',
    ],
    featured: false,
  },
]

const auditReviewItems = [
  'Security and update status',
  'Existing backups',
  'Website performance',
  'Platform and dependencies',
  'Important integrations',
  'Forms, checkout or other critical functions',
  'Known technical issues',
  'Maintenance requirements',
]

const timelineTableRows = [
  {
    stage: 'Initial Website Review',
    timeline: '1 to 2 business days',
    whatWeDo: 'Review the website, platform, security status, backups, performance, integrations, and existing technical issues.',
  },
  {
    stage: 'Maintenance Setup',
    timeline: '1 to 2 business days',
    whatWeDo: 'Confirm the maintenance scope, backup process, monitoring, access requirements, support level, and reporting setup.',
  },
  {
    stage: 'Initial Fixes & Updates',
    timeline: '2 to 5 business days*',
    whatWeDo: 'Apply important updates, resolve existing minor issues, verify backups, and address priority technical problems.',
  },
  {
    stage: 'Ongoing Maintenance',
    timeline: 'Weekly / Monthly',
    whatWeDo: 'Perform updates, security checks, backups, monitoring, performance checks, minor fixes, and other tasks included in your plan.',
  },
  {
    stage: 'Monthly Review & Report',
    timeline: 'Every month',
    whatWeDo: 'Review website health, completed maintenance tasks, issues found, and recommended actions for the next maintenance cycle.',
  },
]

export default function Pricing() {
  return (
    <div id="pricing" className="bg-[#09090B] text-white scroll-mt-20">
      {/* SECTION 1: WEBSITE MAINTENANCE PRICING */}
      <section className="border-b border-white/[0.08] px-4 py-20 sm:px-6 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Left-Aligned Header */}
          <div className="mb-14 max-w-3xl space-y-4">
            <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
              Predictable Investment
            </span>

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
              Website Maintenance Pricing.
            </h2>

            <div className="space-y-3 text-base sm:text-lg leading-relaxed text-zinc-300">
              <p>
                Website maintenance pricing depends on your platform, website size, update frequency, security requirements, support needs, and how important the website is to your daily business operations.
              </p>
              <p>
                <AutoLinks currentPath="/services/website-design-development/maintenance" allowed={["/services/website-design-development/business-website"]}>
                  A simple business website may only need routine updates, backups, security checks, and minor fixes. An ecommerce store or custom application needs closer monitoring, more technical support, and faster response when critical functions fail.
                </AutoLinks>
              </p>
              <p className="font-medium text-white">
                Our maintenance plans are structured around the actual needs and risk level of your website.
              </p>
            </div>
          </div>

          {/* HIGH-LEVEL COMPARISON TABLE - Modality G */}
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
            <div className="overflow-x-auto scrollbar-none">
              <table className="w-full text-left min-w-[640px]">
                <thead className="border-b border-white/[0.08] bg-[#18181B]/50">
                  <tr>
                    <th className="p-5 md:p-6 font-mono text-xs uppercase tracking-wider text-zinc-400">Maintenance Plan</th>
                    <th className="p-5 md:p-6 font-mono text-xs uppercase tracking-wider text-zinc-400">Price</th>
                    <th className="p-5 md:p-6 font-mono text-xs uppercase tracking-wider text-zinc-400">Best For</th>
                    <th className="p-5 md:p-6 font-mono text-xs uppercase tracking-wider text-zinc-400">Typical Coverage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-sm md:text-base font-normal text-zinc-300">
                  <tr className="hover:bg-[#18181B]/60 transition-colors duration-200">
                    <td className="p-5 md:p-6 font-heading text-base font-medium text-white">Essential Care</td>
                    <td className="p-5 md:p-6 font-mono font-medium tabular-nums text-white whitespace-nowrap">৳3,500/month</td>
                    <td className="p-5 md:p-6 text-zinc-300">Small business websites, blogs &amp; portfolios</td>
                    <td className="p-5 md:p-6 text-sm text-zinc-400 leading-relaxed">Updates, backups, security checks, uptime monitoring, minor fixes</td>
                  </tr>
                  <tr className="bg-white/[0.01] hover:bg-[#18181B]/60 transition-colors duration-200">
                    <td className="p-5 md:p-6 font-heading text-base font-medium text-white flex items-center gap-2">
                      <span>Business Care</span>
                      <span className="rounded-full border border-purple-500/20 bg-purple-500/10 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-purple-600 font-semibold">Popular</span>
                    </td>
                    <td className="p-5 md:p-6 font-mono font-medium tabular-nums text-white whitespace-nowrap">৳7,500/month</td>
                    <td className="p-5 md:p-6 text-zinc-300">Active business and service websites</td>
                    <td className="p-5 md:p-6 text-sm text-zinc-400 leading-relaxed">Everything in Essential + performance checks, content updates, integrations and technical support</td>
                  </tr>
                  <tr className="hover:bg-[#18181B]/60 transition-colors duration-200">
                    <td className="p-5 md:p-6 font-heading text-base font-medium text-white">Ecommerce Care</td>
                    <td className="p-5 md:p-6 font-mono font-medium tabular-nums text-white whitespace-nowrap">৳15,000/month</td>
                    <td className="p-5 md:p-6 text-zinc-300">WooCommerce, Shopify &amp; Magento stores</td>
                    <td className="p-5 md:p-6 text-sm text-zinc-400 leading-relaxed">Store updates, checkout checks, payment monitoring, product support and performance monitoring</td>
                  </tr>
                  <tr className="hover:bg-[#18181B]/60 transition-colors duration-200">
                    <td className="p-5 md:p-6 font-heading text-base font-medium text-white">Custom / Priority Care</td>
                    <td className="p-5 md:p-6 font-mono font-medium tabular-nums text-white whitespace-nowrap">From ৳25,000/month</td>
                    <td className="p-5 md:p-6 text-zinc-300">Custom applications, high-traffic or business-critical websites</td>
                    <td className="p-5 md:p-6 text-sm text-zinc-400 leading-relaxed">Custom monitoring, priority support, technical maintenance and incident response</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* DETAILED PLAN CARDS - Modality B */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {packages.map((pkg, idx) => (
              <div
                key={idx}
                className={`relative flex flex-col justify-between rounded-2xl border p-8 transition-colors duration-200 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:to-transparent ${
                  pkg.featured
                    ? 'border-purple-600/50 bg-[#121214] hover:border-purple-500/50 hover:bg-[#18181B] before:via-purple-500/40'
                    : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16] hover:bg-[#18181B] before:via-purple-500/20'
                }`}
              >
                <div>
                  {pkg.featured && (
                    <span className="mb-4 inline-block rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-purple-600 font-semibold">
                      Most Popular
                    </span>
                  )}
                  <h3 className="font-heading text-xl md:text-2xl font-medium tracking-tight text-white">
                    {pkg.name}
                  </h3>
                  <p className="mt-4 font-mono text-2xl md:text-3xl font-medium tabular-nums text-white">
                    {pkg.price}
                  </p>
                  <p className="mt-2 text-xs font-normal text-zinc-400 leading-relaxed">
                    {pkg.subtitle}
                  </p>
                  <p className="mt-4 text-xs font-medium text-white border-t border-white/[0.08] pt-4">
                    {pkg.bestFor}
                  </p>

                  <div className="mt-6 border-t border-white/[0.08] pt-4">
                    <p className="font-mono text-xs uppercase tracking-wider text-white mb-3">
                      {pkg.scopePrefix || 'Includes:'}
                    </p>
                    <ul className="space-y-2.5 text-xs font-normal text-zinc-200">
                      {pkg.scope.map((item, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2.5">
                          <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-white/[0.08]">
                  <PosterButton
                    href="/contact"
                    variant={pkg.featured ? 'primary' : 'outline'}
                    className="w-full text-xs"
                  >
                    Select Plan
                  </PosterButton>
                </div>
              </div>
            ))}
          </div>

          {/* ONE-TIME WEBSITE HEALTH AUDIT - Modality B */}
          <div className="relative mt-12 rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-white">
                  One-Time Website Health Audit
                </h3>
              </div>
              <p className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-white">
                From ৳7,500
              </p>
            </div>

            <p className="mt-4 text-sm sm:text-base font-normal text-zinc-300 leading-relaxed max-w-4xl">
              If you are not ready for a monthly maintenance plan, we can first assess the current condition of your website.
            </p>

            <div className="mt-6">
              <p className="font-mono text-xs uppercase tracking-wider text-white mb-3">
                The audit can review:
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4 text-xs sm:text-sm font-normal text-zinc-200">
                {auditReviewItems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <PosterButton href="/contact" variant="primary">
                Request a Website Health Assessment
              </PosterButton>
            </div>
          </div>

          {/* SCOPE BOUNDARY SUMMARY - Modality B */}
          <div className="relative mt-12 rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
            <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-white">
              What&apos;s Included, and What&apos;s Not
            </h3>
            <p className="mt-4 text-sm sm:text-base font-normal text-zinc-300 leading-relaxed max-w-4xl">
              Maintenance plans cover routine website care, monitoring, minor updates, and technical support within the selected scope.
            </p>
            <p className="mt-4 font-mono text-xs uppercase tracking-wider text-zinc-400">
              Major work is normally quoted separately, including:
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs sm:text-sm font-normal text-zinc-400">
              {[
                'Full website redesigns',
                'New website development',
                'Major new features',
                'Platform migrations',
                'Complex integrations',
                'Large ecommerce changes',
                'Extensive content creation',
                'Full SEO campaigns',
                'Large content migrations',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-zinc-500 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 border-t border-white/[0.08] pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-white">Need ongoing support for your website?</p>
                <p className="text-xs text-zinc-400">We help you choose the right tier for your tech stack.</p>
              </div>
              <PosterButton href="/contact" variant="primary">
                Start Your Website Maintenance Plan
              </PosterButton>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: WEBSITE MAINTENANCE TIMELINE */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Left-Aligned Header */}
          <div className="mb-14 max-w-3xl space-y-4">
            <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
              Transparent Delivery
            </span>

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
              Website Maintenance Timeline.
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
              Website maintenance is an ongoing process rather than a one-time task. We first review your website, identify priority issues, and set up the maintenance scope. After that, we handle routine updates, monitoring, fixes, and reporting based on your selected plan.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
            <div className="overflow-x-auto scrollbar-none">
              <table className="w-full text-left min-w-[640px]">
                <thead className="border-b border-white/[0.08] bg-[#18181B]/50">
                  <tr>
                    <th className="p-5 md:p-6 font-mono text-xs uppercase tracking-wider text-zinc-400">Stage</th>
                    <th className="p-5 md:p-6 font-mono text-xs uppercase tracking-wider text-zinc-400">Timeline</th>
                    <th className="p-5 md:p-6 font-mono text-xs uppercase tracking-wider text-zinc-400">What We Do</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-sm md:text-base font-normal text-zinc-300">
                  {timelineTableRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#18181B]/60 transition-colors duration-200">
                      <td className="p-5 md:p-6 font-heading text-base font-medium text-white">{row.stage}</td>
                      <td className="p-5 md:p-6 font-mono font-medium tabular-nums text-white whitespace-nowrap">{row.timeline}</td>
                      <td className="p-5 md:p-6 text-sm text-zinc-400 leading-relaxed">{row.whatWeDo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
