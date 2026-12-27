'use client'

import React from 'react'
import {
  Compass,
  Building2,
  UserCheck,
  Search,
  Lightbulb,
  FileText,
  Users,
  MessageSquare,
  CalendarDays,
  BarChart3,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const offerings = [
  {
    icon: Compass,
    title: 'LinkedIn Strategy & Audience Research',
    intro:
      'Effective LinkedIn management starts with understanding your business, market, audience, and commercial goals. We research the people and organizations you want to reach and identify the topics, questions, expertise, and content angles that matter to them.',
    listLabel: 'Our strategy work can include:',
    bullets: [
      'Business and LinkedIn presence discovery',
      'Ideal customer profile research',
      'Target audience research',
      'Industry and market research',
      'Competitor content analysis',
      'Competitor positioning review',
      'Audience pain-point research',
      'Customer-question research',
      'Content gap analysis',
      'Content pillar development',
      'Content objectives',
      'Topic development',
      'Format selection',
      'Brand positioning',
      'Executive positioning',
      'Content opportunities',
      'Market-specific content planning',
    ],
    closing:
      'The result is a LinkedIn strategy built around your business and audience rather than a generic posting calendar.',
  },
  {
    icon: Building2,
    title: 'Company Page Management',
    intro:
      'Your LinkedIn Company Page provides an official professional presence for your organization. We can manage the page as a business communication, credibility, and content hub.',
    listLabel: 'Our company page management can include:',
    bullets: [
      'Company Page strategy',
      'Page optimization',
      'About section improvement',
      'Company description refinement',
      'Industry and business information',
      'Product and service positioning',
      'Showcase Page strategy where relevant',
      'Company updates',
      'Educational content',
      'Industry insights',
      'Company milestones',
      'Case-study content',
      'Customer-focused content',
      'Employer-brand content',
      'Recruitment-related content',
      'Event and announcement content',
      'Comment monitoring',
      'Page engagement',
      'Publishing and scheduling',
    ],
    closing:
      'We avoid turning your page into a stream of product announcements. The goal is to create useful, credible content that gives people a reason to understand and follow your business.',
  },
  {
    icon: UserCheck,
    title: 'Executive & Founder LinkedIn Management',
    intro:
      'Executive profiles can provide a more personal channel for expertise, professional perspective, and relationship building. Framecipher can support founders, CEOs, directors, consultants, subject-matter experts, and other executives with structured LinkedIn management.',
    listLabel: 'Our executive management can include:',
    bullets: [
      'Executive profile review',
      'Personal positioning',
      'Voice development',
      'Content pillar development',
      'Thought leadership planning',
      'Post writing',
      'Founder-led storytelling',
      'Industry commentary',
      'Case-study content',
      'Expertise-based content',
      'Professional experiences and lessons',
      'Content review and approval',
      'Publishing support',
      'Comment and engagement guidance',
      'Performance analysis',
    ],
    closing:
      "For ghostwritten content, we work from the executive's experience, opinions, expertise, and communication style. The objective is not to make every executive sound like a marketing department. It is to turn genuine expertise into useful LinkedIn content while keeping the executive's voice central.",
  },
  {
    icon: Search,
    title: 'LinkedIn Profile & Page SEO',
    intro:
      'Your LinkedIn profile and company page should make it easy for people to understand who you are, what you do, and who you serve. We optimize relevant profile and page elements for clarity, professional positioning, and discoverability.',
    listLabel: 'This can include:',
    bullets: [
      'Profile headline',
      'About section',
      'Company description',
      'Relevant keywords',
      'Industry information',
      'Services',
      'Experience sections',
      'Featured content',
      'Profile positioning',
      'Company Page information',
      'Showcase Pages where relevant',
      'Calls to action',
      'Website links',
      'Visual profile elements',
      'Content-topic alignment',
    ],
    closing:
      'LinkedIn search and discovery depend on context, relevance, profile information, content, relationships, and other platform factors. We therefore focus on meaningful optimization rather than keyword stuffing.',
  },
  {
    icon: Lightbulb,
    title: 'Thought Leadership Content Strategy',
    intro:
      'Strong LinkedIn thought leadership starts with genuine expertise. We identify the subjects where your executives and business have something useful to contribute and turn those insights into a structured content system.',
    listLabel: 'Our thought leadership strategy can include:',
    bullets: [
      'Industry insights',
      'Expert opinions',
      'Original perspectives',
      'Founder stories',
      'Professional lessons',
      'Case-study insights',
      'Customer problems',
      'Industry developments',
      'Educational content',
      'Data and research commentary',
      'Common misconceptions',
      'Behind-the-scenes expertise',
      'Business lessons',
      'Strategic viewpoints',
      'Practical frameworks',
    ],
    closing:
      'We avoid producing generic motivational content simply because it is common on LinkedIn. Your content should give the audience a reason to remember the person or business behind it.',
  },
  {
    icon: FileText,
    title: 'LinkedIn Posts, Carousels & Documents',
    intro: 'Different LinkedIn formats can support different communication goals.',
    listLabel: 'We can create and manage:',
    bullets: [
      'Text posts',
      'Founder-led posts',
      'Executive thought leadership',
      'Company updates',
      'Educational posts',
      'Industry commentary',
      'Case-study posts',
      'Story-driven posts',
      'Image posts',
      'LinkedIn Carousels',
      'Document posts',
      'Data-led content',
      'Frameworks',
      'Checklists',
      'Process explainers',
      'Customer-focused content',
      'Recruitment content',
      'Event-related content',
    ],
    secondaryLabel: 'Carousel and document content can be structured around:',
    secondaryBullets: [
      'Step-by-step guides',
      'Industry insights',
      'Frameworks',
      'Checklists',
      'Comparisons',
      'Case studies',
      'Research summaries',
      'Educational topics',
      'Practical business advice',
    ],
    closing:
      'The format follows the communication objective rather than forcing every topic into the same type of post.',
  },
  {
    icon: Users,
    title: 'Employee Advocacy & Internal Amplification',
    intro:
      "Your employees can help extend your organization's professional presence when participation is voluntary, relevant, and properly supported.",
    listLabel: 'We can help businesses structure employee advocacy around:',
    bullets: [
      'Employee advocacy planning',
      'Internal content distribution',
      'Share-ready content',
      'Employee participation guidelines',
      'Executive amplification',
      'Employee content ideas',
      'Engagement guidance',
      'Company-content sharing',
      'Internal communication workflows',
      'Advocacy performance tracking',
    ],
    closing:
      'LinkedIn itself recommends employee participation as one way to extend the reach of important Company Page content. We do not treat employees as automated distribution channels. The goal is to make participation simple while allowing employees to communicate naturally and add their own professional perspective where appropriate.',
  },
  {
    icon: MessageSquare,
    title: 'Community Engagement & Networking',
    intro:
      'LinkedIn management should not stop when a post is published. We can support ongoing engagement around your content and relevant industry conversations.',
    listLabel: 'Depending on your scope, this can include:',
    bullets: [
      'Comment monitoring',
      'Comment responses',
      'Page engagement',
      'Executive engagement guidance',
      'Strategic commenting',
      'Relevant industry conversations',
      'Professional relationship development',
      'Community participation',
      'Conversation monitoring',
      'Inquiry escalation',
      'Engagement guidelines',
    ],
    closing:
      'For executive profiles, we can also provide guidance on where personal participation is important. Sensitive, sales-critical, or relationship-specific conversations can be escalated to the appropriate person within your organization. We do not rely on spammy automation or indiscriminate connection activity.',
  },
  {
    icon: CalendarDays,
    title: 'LinkedIn Events, Newsletters & Additional Features',
    intro:
      'LinkedIn provides additional publishing and community features that may be useful depending on your business and account eligibility.',
    listLabel: 'Where relevant and available, we can support:',
    bullets: [
      'LinkedIn Events',
      'Event promotion content',
      'Event-related publishing',
      'LinkedIn Newsletter strategy',
      'Newsletter topic planning',
      'Newsletter content',
      'Professional announcements',
      'Showcase Pages',
      'Product-focused content',
      'Recruitment content',
      'Employer-brand content',
      'Additional LinkedIn publishing features',
    ],
    closing:
      'We assess whether a feature supports your actual business objective before adding it to the strategy. Using more LinkedIn features does not automatically create a better LinkedIn presence.',
  },
  {
    icon: BarChart3,
    title: 'Performance Tracking & Reporting',
    intro:
      'LinkedIn management should be measured against meaningful objectives rather than activity alone.',
    listLabel: 'We monitor relevant metrics such as:',
    bullets: [
      'Impressions',
      'Reach where available',
      'Engagement',
      'Reactions',
      'Comments',
      'Shares',
      'Saves where available',
      'Follower growth',
      'Page visits',
      'Profile views',
      'Connection growth',
      'Content performance',
      'Audience response',
      'Website clicks where available',
      'Lead or inquiry activity where reliable tracking exists',
    ],
    secondaryLabel: 'For B2B businesses, we can also align reporting with agreed business indicators such as:',
    secondaryBullets: [
      'Qualified inquiries',
      'Contact requests',
      'Website visits',
      'Content-assisted conversions',
      'Lead sources',
      'Relevant audience growth',
      'Sales conversations influenced by LinkedIn',
    ],
    closing:
      'We compare content performance by topic, format, audience response, and business objective to determine what should be repeated, improved, reduced, or tested.',
    ctaLabel: 'Request Your LinkedIn Management Quote',
  },
]

export default function Offerings() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What Our LinkedIn Management Service Includes
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Our LinkedIn Management Service covers the strategic, creative, operational, and analytical work required to build and maintain a professional LinkedIn presence.
          </p>
        </div>

        {/* 3-Column Modality B Capability Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offerings.map((item, index) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.intro}
                  </p>

                  <div className="mt-5 border-t border-white/[0.06] pt-4">
                    {item.listLabel && (
                      <p className="mb-3 font-mono text-xs text-zinc-400">{item.listLabel}</p>
                    )}
                    <ul className="space-y-2">
                      {item.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-zinc-200"
                        >
                          <Check
                            className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {item.secondaryBullets && item.secondaryBullets.length > 0 && (
                    <div className="mt-5 border-t border-white/[0.06] pt-4">
                      {item.secondaryLabel && (
                        <p className="mb-3 font-mono text-xs text-zinc-400">
                          {item.secondaryLabel}
                        </p>
                      )}
                      <ul className="space-y-2">
                        {item.secondaryBullets.map((asset, cIdx) => (
                          <li
                            key={cIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-zinc-200"
                          >
                            <Check
                              className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                              strokeWidth={2.5}
                              aria-hidden="true"
                            />
                            <span className="leading-snug">{asset}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.closing && (
                    <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                      {item.closing}
                    </p>
                  )}
                </div>

                {item.ctaLabel && (
                  <div className="mt-6 border-t border-white/[0.06] pt-5">
                    <PosterButton
                      href="/contact"
                      variant="primary"
                      className="w-full justify-center"
                    >
                      {item.ctaLabel}
                    </PosterButton>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
