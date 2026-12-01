'use client'

import React from 'react'
import {
  HelpCircle,
  EyeOff,
  Layout,
  CopyX,
  History,
  Compass,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const problems = [
  {
    num: '01',
    icon: HelpCircle,
    title: 'Search Intent Mismatch',
    para1: 'A page can target the correct keyword and still satisfy the wrong intent.',
    para2:
      'For example, a user searching for “ecommerce website development” may be looking for a service provider rather than a general explanation of ecommerce.',
    para3:
      'If the page only provides educational information, it may not meet the commercial intent behind the query. We analyze the existing search results and page purpose to determine what type of content the query requires.',
  },
  {
    num: '02',
    icon: EyeOff,
    title: 'Weak Search Snippets',
    para1: 'A strong page can lose clicks if its search-result presentation is unclear or unhelpful.',
    para2:
      "Title tags and meta descriptions should communicate the page's purpose and value accurately.",
    para3:
      'We optimize these elements around relevance and click potential without making misleading claims or stuffing keywords.',
  },
  {
    num: '03',
    icon: Layout,
    title: 'Unclear Page Structure',
    para1: 'Long blocks of content make it harder for visitors to find what they need.',
    para2:
      'Clear headings, short sections, descriptive links, useful formatting, and logical information order make important content easier to understand.',
    para3:
      'A well-structured page also gives search engines clearer signals about the relationships between major topics and sections.',
  },
  {
    num: '04',
    icon: CopyX,
    title: 'Competing Pages and Cannibalization',
    para1: 'Large websites often accumulate multiple pages targeting similar keywords.',
    para2: 'This can create uncertainty about which page should serve a particular search intent.',
    para3:
      'We identify overlapping pages and recommend appropriate actions, which may include differentiation, consolidation, internal-link changes, content restructuring, or redirects when justified.',
  },
  {
    num: '05',
    icon: History,
    title: 'Outdated or Incomplete Content',
    para1: 'Search intent and competitive content can change over time.',
    para2:
      'A page that once covered a topic thoroughly may become less useful as competitors add new information, products, examples, or features.',
    para3:
      'Regular content reviews help identify important gaps and determine whether updates are actually necessary.',
  },
]

export default function Problems() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Intro (100% Solid White H2, Zero Kickers) */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Why On-Page SEO Matters for Organic Growth.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            A page can have good technical infrastructure and still struggle to perform if its content does not match what users expect. On-page SEO connects the search query with the actual page experience.
          </p>
        </div>

        {/* 6 Cards Grid (Modality B: Bare Deep Purple Icons + Sequence Indices) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {problems.map((prob) => {
            const Icon = prob.icon
            return (
              <article
                key={prob.num}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      {prob.num}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                    {prob.title}
                  </h3>

                  <div className="mt-3 space-y-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                    <p>{prob.para1}</p>
                    <p>{prob.para2}</p>
                    <p className="text-zinc-400">{prob.para3}</p>
                  </div>
                </div>
              </article>
            )
          })}

          {/* 6th Action Card to complete 3x2 grid balance */}
          <article className="group relative flex flex-col justify-between rounded-2xl border border-purple-600/40 bg-[#121214] p-7 transition-colors duration-200 hover:border-purple-600/60 hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/50 before:to-transparent">
            <div>
              <div className="flex items-center justify-between">
                <Compass
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                  06
                </span>
              </div>
              <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                Think a page could rank better?
              </h3>
              <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                We compare what your page offers against what the query actually needs, then recommend the content and structural changes that matter most.
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-white/[0.06]">
              <PosterButton href="/contact" className="w-full justify-center whitespace-nowrap">
                Start an On-Page Review &rarr;
              </PosterButton>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
