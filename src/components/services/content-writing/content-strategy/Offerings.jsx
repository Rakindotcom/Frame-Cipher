'use client'

import React from 'react'
import {
  Check,
  Search,
  Users,
  Target,
  GitCompare,
  Network,
  ListOrdered,
  FileText,
  Calendar,
  Share2,
  BarChart3,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const offerings = [
  {
    num: '01',
    icon: Search,
    title: 'Content Audit & Performance Assessment',
    intro:
      'Before recommending new content, we examine what you already have. We review your existing content library to identify what is working, what needs improvement, and where your biggest opportunities are.',
    lead: 'What we assess:',
    items: [
      'Existing content inventory',
      'Organic visibility and performance',
      'Content quality and relevance',
      'Outdated or declining content',
      'Content gaps',
      'Topic overlap and cannibalization',
      'Pages worth refreshing',
      'Pages worth consolidating or retiring',
      'Opportunities to strengthen existing assets',
    ],
    closing:
      'The goal is not to publish more simply because more content is possible. The goal is to determine what deserves attention first.',
  },
  {
    num: '02',
    icon: Users,
    title: 'Audience, ICP & Buyer Journey Research',
    intro:
      'Content works better when it reflects the people you actually want to reach. We define the audiences, customer segments, problems, questions, objections, and buying stages your content needs to address.',
    lead: 'Our research can map content to:',
    items: [
      'Ideal customer profiles',
      'Audience segments',
      'Customer problems and priorities',
      'Search and information needs',
      'Common questions',
      'Buying objections',
      'Awareness stage',
      'Consideration stage',
      'Decision stage',
      'Post-purchase education',
    ],
    closing:
      'This helps your content answer the right questions at the right point in the customer journey.',
  },
  {
    num: '03',
    icon: Target,
    title: 'Keyword & Search Intent Research',
    intro:
      'SEO can be part of a broader content strategy when organic search is an important acquisition channel. We identify meaningful search opportunities and connect them to the right content purpose.',
    lead: 'This includes:',
    items: [
      'Keyword themes',
      'Search intent',
      'Topic relationships',
      'Commercial opportunities',
      'Informational opportunities',
      'Long-tail questions',
      'Supporting queries',
      'Search-demand patterns',
      'Keyword-to-content mapping',
    ],
    closing:
      'We do not build the strategy around keyword volume alone. A topic needs to make sense for your audience and your business before it earns a place on the roadmap.',
  },
  {
    num: '04',
    icon: GitCompare,
    title: 'Competitive Content Gap Analysis',
    intro:
      'Your competitors can reveal opportunities, but copying their content is not a strategy.',
    lead: 'We analyze the competitive content landscape to understand:',
    items: [
      'Topics competitors cover',
      'Important topics they overlook',
      'Search-intent gaps',
      'Content-depth gaps',
      'Format opportunities',
      'Commercial content gaps',
      'Buyer-journey gaps',
      'Areas where stronger expertise can differentiate your content',
    ],
    closing:
      'This helps us find opportunities that are relevant to your business rather than simply producing another version of what already exists.',
  },
  {
    num: '05',
    icon: Network,
    title: 'Content Pillar & Topic Cluster Architecture',
    intro:
      'We organize content around connected themes instead of isolated topics.',
    lead: 'This can include:',
    items: [
      'Core content pillars',
      'Supporting topic clusters',
      'Subtopics',
      'Search-intent relationships',
      'Pillar and supporting-page roles',
      'Internal-linking opportunities',
      'Content hierarchy',
      'Commercial destination pages',
    ],
    closing:
      'The goal is to create a structure where individual pieces support a larger subject area. That gives your content program a clearer direction as it grows.',
  },
  {
    num: '06',
    icon: ListOrdered,
    title: 'Content Prioritization & Roadmap',
    intro: 'Not every topic deserves to be created immediately.',
    lead: 'We prioritize opportunities based on factors such as:',
    items: [
      'Business value',
      'Audience relevance',
      'Search opportunity',
      'Competitive difficulty',
      'Buyer-journey importance',
      'Existing content strength',
      'Production effort',
      'Available resources',
    ],
    closing:
      'The result is a prioritized roadmap that helps your team understand what to create first, what can wait, and what should not be produced at all.',
  },
  {
    num: '07',
    icon: FileText,
    title: 'Content Brief Development',
    intro:
      'A good strategy should make execution easier. For priority content, we can develop production-ready briefs that define the purpose and direction of each piece.',
    lead: 'Depending on the project, briefs can include:',
    items: [
      'Target topic',
      'Primary search intent',
      'Audience',
      'Buyer-journey stage',
      'Primary keyword',
      'Supporting topics',
      'Important questions',
      'Entities and concepts',
      'Recommended structure',
      'Internal-link opportunities',
      'CTA direction',
      'E-E-A-T considerations',
      'Content format',
    ],
    closing:
      'This gives writers, editors, subject-matter experts, and stakeholders a clear direction before drafting begins.',
  },
  {
    num: '08',
    icon: Calendar,
    title: 'Editorial Calendar Development',
    intro:
      'Once the strategy is clear, we turn it into an executable publishing plan.',
    lead: 'Your editorial calendar can define:',
    items: [
      'Content topic',
      'Content type',
      'Priority',
      'Target audience',
      'Funnel stage',
      'Publishing date',
      'Responsible team member',
      'Campaign or seasonal alignment',
      'Refresh opportunities',
      'Repurposing opportunities',
    ],
    closing:
      'We build calendars around realistic production capacity. A sustainable schedule is more useful than an ambitious calendar that becomes impossible to maintain.',
  },
  {
    num: '09',
    icon: Share2,
    title: 'Content Distribution & Repurposing Planning',
    intro:
      'Creating content is only one part of the system. We identify where important content can support other channels and business activities.',
    lead: 'Depending on your goals, one core asset may support:',
    items: [
      'Website content',
      'Blog content',
      'Email campaigns',
      'Social content',
      'Sales materials',
      'Case studies',
      'Lead-generation assets',
      'Presentations',
      'Customer education',
      'Other supporting content',
    ],
    closing:
      'The strategy determines which ideas deserve broader distribution and which should remain focused on their primary purpose.',
  },
  {
    num: '10',
    icon: BarChart3,
    title: 'Performance Measurement & Strategy Refinement',
    intro:
      'Content strategy should evolve as evidence accumulates. We establish a measurement framework around the goals of the engagement.',
    lead: 'Depending on the strategy, this can include:',
    items: [
      'Organic visibility',
      'Search impressions',
      'Clicks',
      'Rankings',
      'Content engagement',
      'Leads',
      'Assisted conversions',
      'Content-assisted opportunities',
      'Cluster performance',
      'Content decay',
      'Priority completion',
      'Conversion contribution',
    ],
    closing:
      'Performance findings then inform future priorities. The strategy is not treated as a document that becomes irrelevant after the calendar is delivered.',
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
            What Our Content Strategy Service Includes
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {offerings.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.num}
                className="group relative flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {item.num}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                  {item.intro}
                </p>

                <div className="mt-5 border-t border-white/[0.06] pt-5 flex-1">
                  <p className="text-xs font-medium text-white mb-3">
                    {item.lead}
                  </p>
                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {item.items.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm font-normal text-zinc-200"
                      >
                        <Check
                          className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                  {item.closing}
                </p>
              </article>
            )
          })}
        </div>

        <div className="mt-10">
          <PosterButton href="/contact" variant="primary">
            Explore Content Audit Services
          </PosterButton>
        </div>
      </div>
    </section>
  )
}
