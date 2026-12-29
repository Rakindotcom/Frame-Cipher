'use client'

import React from 'react'
import {
  Search,
  Globe,
  MousePointerClick,
  ShoppingBag,
  TrendingUp,
  Mail,
  Award,
  RefreshCw,
  Compass,
} from 'lucide-react'
import PosterButton from '../../home/PosterButton'

const offerings = [
  {
    title: 'SEO & Blog Writing',
    icon: Search,
    href: '/services/content-writing/seo-blog-writing',
    cta: 'Explore SEO & Blog Writing',
    paragraphs: [
      'SEO blog content built around search intent, useful information, and clear structure.',
      'We research the topic, target queries, competing content, relevant entities, and the questions your audience is trying to answer before drafting. Where relevant, we also consider internal linking, on-page SEO, featured-answer opportunities, and content updates.',
      'The goal is not to insert keywords into an article. The goal is to create useful content that deserves to be discovered and read.',
    ],
  },
  {
    title: 'Website Content Writing',
    icon: Globe,
    href: '/services/content-writing/website-content',
    cta: 'Explore Website Content Writing',
    paragraphs: [
      'Website copy for homepages, About pages, service pages, product pages, pricing pages, FAQ sections, and other important website content.',
      'We focus on clear messaging, brand positioning, audience needs, benefits, trust signals, objections, and the next action you want visitors to take.',
      'For new websites, content can be developed alongside design and development. For existing websites, we can rewrite pages that are unclear, outdated, thin, inconsistent, or no longer aligned with the business.',
    ],
  },
  {
    title: 'Landing Page Copywriting',
    icon: MousePointerClick,
    href: '/services/content-writing/landing-page-copy',
    cta: 'Explore Landing Page Copywriting',
    paragraphs: [
      'Landing page copy designed around one primary offer and one clear conversion goal.',
      "We develop headlines, subheadings, benefits, supporting proof, objections, FAQs, offer details, and calls to action based on the page's purpose.",
      'The copy can also be structured around the traffic source, such as Google Ads, Meta Ads, organic search, email campaigns, or direct traffic.',
    ],
  },
  {
    title: 'Product Description Writing',
    icon: ShoppingBag,
    href: '/services/content-writing/product-descriptions',
    cta: 'Explore Product Description Writing',
    paragraphs: [
      'Product descriptions that help shoppers understand what a product is, why it matters, and whether it fits their needs.',
      'We focus on benefits, use cases, differentiators, specifications that matter, buying questions, and consistent brand voice across the catalog.',
      'For larger ecommerce catalogs, we can establish a content structure and writing guidelines first, then apply them consistently across products.',
    ],
  },
  {
    title: 'Sales Copywriting',
    icon: TrendingUp,
    href: '/services/content-writing/sales-copywriting',
    cta: 'Explore Sales Copywriting',
    paragraphs: [
      'Persuasive copy for sales pages, proposals, comparison pages, promotional material, and other decision-stage content.',
      "We structure the message around the audience's needs, objections, benefits, proof, offer, and next action rather than simply listing features.",
      'Sales copy is designed to support the sales process. It does not replace product quality, offer strength, trust, or the rest of the customer journey.',
    ],
  },
  {
    title: 'Email Copywriting',
    icon: Mail,
    href: '/services/content-writing/email-copywriting',
    cta: 'Explore Email Copywriting',
    paragraphs: [
      'Email copy for individual campaigns and ongoing sequences.',
      'This can include subject lines, welcome emails, nurture sequences, promotional campaigns, re-engagement emails, product announcements, and follow-up messages.',
      'The writing is structured for the specific audience, offer, stage of the customer journey, and desired action.',
    ],
  },
  {
    title: 'Case Study Writing',
    icon: Award,
    href: '/services/content-writing/case-study-writing',
    cta: 'Explore Case Study Writing',
    paragraphs: [
      'Case studies that turn genuine client work into credible business stories.',
      'We structure the story around the original situation, challenge, approach, implementation, and outcome. Where verified data and client-approved quotes are available, they can be incorporated to make the story more specific and useful.',
      'A strong case study should show what changed and why the work mattered, not simply say that a client was satisfied.',
    ],
  },
  {
    title: 'Content Rewriting & Refresh',
    icon: RefreshCw,
    href: '/contact',
    cta: 'Request a Content Review',
    paragraphs: [
      'Existing content does not always need to be replaced.',
      'We can review and improve outdated, thin, unclear, repetitive, poorly structured, or underperforming content.',
      'Depending on the project, this may include restructuring sections, improving search intent alignment, updating information, strengthening clarity, improving internal linking opportunities, refining CTAs, or rewriting the page around a clearer purpose.',
    ],
  },
  {
    title: 'Content Strategy & Planning',
    icon: Compass,
    href: '/services/content-writing/content-strategy',
    cta: 'Discuss Your Content Strategy',
    paragraphs: [
      'Content strategy provides the planning layer behind ongoing writing.',
      'We can help determine what should be written, which topics deserve priority, what audience each piece serves, how content supports business goals, and how individual pieces fit together.',
      'This can include content audits, topic prioritization, keyword mapping, content calendars, content clusters, and editorial planning.',
    ],
  },
]

export default function Offerings() {
  return (
    <section
      id="offerings"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What Our Content Writing Services Include
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {offerings.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <div className="mt-3 space-y-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>

                <div className="mt-7 border-t border-white/[0.06] pt-5">
                  <PosterButton href={item.href} variant="outline">
                    {item.cta}
                  </PosterButton>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
