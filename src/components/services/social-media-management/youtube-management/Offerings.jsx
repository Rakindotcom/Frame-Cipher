'use client'

import React from 'react'
import {
  Compass,
  PenTool,
  Search,
  Image as ImageIcon,
  Film,
  Clapperboard,
  Palette,
  ListVideo,
  Upload,
  MessageSquare,
  Repeat2,
  BarChart3,
  MousePointerClick,
  Check,
} from 'lucide-react'

const offerings = [
  {
    icon: Compass,
    title: 'YouTube Channel Strategy & Positioning',
    intro:
      'We establish a clear direction for your channel based on your business, audience, market, competitors, and content opportunities.',
    listLabel: 'This can include:',
    bullets: [
      'Channel positioning',
      'Audience research',
      'Content pillars',
      'Topic selection',
      'Competitor research',
      'Content formats',
      'Publishing cadence',
      'Channel goals',
      'Content priorities',
      'Calls to action',
    ],
    closing:
      'The objective is to make your channel easier to understand for both viewers and your internal team.',
  },
  {
    icon: PenTool,
    title: 'Content Ideation & Scripting',
    intro:
      "Strong YouTube channels begin with strong content ideas. We research topics around your audience's questions, interests, problems, products, services, and search behavior.",
    listLabel: 'Depending on your package, we can support:',
    bullets: [
      'Video topic research',
      'Content briefs',
      'Video concepts',
      'Hooks and introductions',
      'Video outlines',
      'Script development',
      'Educational content',
      'Product-focused content',
      'FAQ-based content',
      'Expert-led content',
      'Content series',
    ],
    closing:
      'Each idea should have a clear reason to exist rather than simply filling an upload calendar.',
  },
  {
    icon: Search,
    title: 'YouTube Video SEO & Metadata Optimization',
    intro:
      'YouTube SEO helps your videos become easier to discover when people search for relevant topics.',
    listLabel: 'We optimize important elements such as:',
    bullets: [
      'Video titles',
      'Descriptions',
      'Primary search topics',
      'Relevant keywords',
      'Video structure',
      'Chapters where appropriate',
      'Metadata',
      'Playlists',
      'Related content',
      'Internal channel connections',
    ],
    closing:
      "YouTube Search considers relevance, engagement, and quality when determining search results. Relevance can include how the title, description, tags, and video content relate to a viewer's search. We therefore optimize for people first, while making the video's topic and value clear to YouTube.",
  },
  {
    icon: ImageIcon,
    title: 'Thumbnail & Title Strategy',
    intro:
      'A great video can struggle if viewers do not understand why they should watch it. We develop titles and thumbnails as part of the same packaging strategy.',
    listLabel: 'Our approach considers:',
    bullets: [
      'Viewer intent',
      'Search intent',
      'Topic relevance',
      'Curiosity',
      'Clarity',
      'Brand consistency',
      'Thumbnail readability',
      'Mobile viewing',
      'Expected viewer experience',
    ],
    closing:
      "We also use performance data to identify opportunities for improving existing packaging. CTR is useful for understanding how effectively a video's packaging encourages viewers to choose it, but it should be evaluated alongside impressions, traffic sources, retention, and other performance signals.",
  },
  {
    icon: Film,
    title: 'Long-Form Video Production & Editing',
    intro:
      'Long-form videos can give your business more room to educate, demonstrate expertise, explain products, answer complex questions, and build viewer trust.',
    listLabel: 'Depending on the agreed scope, we can support:',
    bullets: [
      'Video editing',
      'Story structure',
      'Pacing',
      'Intro development',
      'B-roll integration',
      'Screen recordings',
      'Motion graphics',
      'Captions',
      'Audio cleanup',
      'Visual transitions',
      'Branding',
      'End screens',
      'Calls to action',
    ],
    closing:
      'Video length is determined by the content and audience rather than an arbitrary target. YouTube itself notes that there is no universal ideal video length.',
  },
  {
    icon: Clapperboard,
    title: 'YouTube Shorts Strategy & Production',
    intro:
      'Shorts can create additional discovery opportunities and provide another way to communicate your brand.',
    listLabel: 'We can develop Shorts around:',
    bullets: [
      'Original short-form concepts',
      'Repurposed long-form content',
      'Educational tips',
      'Product highlights',
      'FAQs',
      'Quick demonstrations',
      'Expert insights',
      'Behind-the-scenes content',
      'Trend-aware formats where relevant',
    ],
    closing:
      'Shorts and long-form content can support the same broader channel strategy while serving different viewing behaviors.',
  },
  {
    icon: Palette,
    title: 'Channel Branding & Optimization',
    intro: 'Your channel should communicate who you are before someone watches a video.',
    listLabel: 'We help organize key channel elements such as:',
    bullets: [
      'Channel name and positioning',
      'Channel description',
      'Profile image',
      'Banner direction',
      'Visual consistency',
      'Featured content',
      'Homepage organization',
      'Content sections',
      'Playlist structure',
      'Brand messaging',
    ],
    closing:
      'The goal is to create a channel experience that feels consistent, professional, and relevant to your audience.',
  },
  {
    icon: ListVideo,
    title: 'Playlist, End Screen & Channel Organization',
    intro: 'A well-organized channel makes it easier for viewers to find related content.',
    listLabel: 'We can structure:',
    bullets: [
      'Topic-based playlists',
      'Series playlists',
      'Educational collections',
      'Product-related collections',
      'End-screen connections',
      'Related-video pathways',
      'Channel homepage sections',
    ],
    closing: 'These elements help create clearer paths between relevant pieces of content.',
  },
  {
    icon: Upload,
    title: 'Publishing & Upload Management',
    intro: 'Consistent publishing requires more than pressing the upload button.',
    listLabel: 'We can manage the publishing workflow, including:',
    bullets: [
      'Upload scheduling',
      'Titles',
      'Descriptions',
      'Thumbnails',
      'Playlists',
      'Chapters where applicable',
      'Visibility settings',
      'End screens',
      'Cards where appropriate',
      'Publishing checks',
      'Content calendar management',
    ],
    closing: 'Every upload follows an agreed workflow so content is reviewed before it goes live.',
  },
  {
    icon: MessageSquare,
    title: 'Community Management & Engagement',
    intro: 'YouTube is also a community platform.',
    listLabel: 'Depending on your package, we can help manage:',
    bullets: [
      'Comment monitoring',
      'Comment responses',
      'Audience questions',
      'Community feedback',
      'Engagement opportunities',
      'Frequently asked questions',
      'Content ideas from viewer conversations',
    ],
    closing:
      'Comments are also useful qualitative feedback. They can reveal questions, objections, and topics your audience wants you to address.',
  },
  {
    icon: Repeat2,
    title: 'Content Repurposing',
    intro: 'One strong piece of content can often support multiple content formats.',
    listLabel: 'We can repurpose suitable long-form content into:',
    bullets: [
      'YouTube Shorts',
      'Short educational clips',
      'Social media videos',
      'Quote-based content',
      'FAQ content',
      'Promotional snippets',
      'Other platform-ready formats',
    ],
    closing:
      'Repurposing helps extend the value of your original production without treating every platform as if it has the same audience behavior.',
  },
  {
    icon: BarChart3,
    title: 'Performance Tracking & Analytics',
    intro:
      'We monitor channel and video performance to understand what is working and where improvements may be needed.',
    listLabel: 'Depending on the reporting scope, we can track:',
    bullets: [
      'Views',
      'Impressions',
      'CTR',
      'Average view duration',
      'Audience retention',
      'Watch time',
      'Traffic sources',
      'Audience behavior',
      'Top-performing topics',
      'Underperforming content',
      'Subscriber changes',
      'Content format performance',
    ],
    closing:
      'YouTube Analytics groups important content-performance signals around appeal, engagement, and satisfaction. The goal is not simply to report numbers. We use the data to improve future content decisions.',
  },
  {
    icon: MousePointerClick,
    title: 'YouTube Conversion & CTA Strategy',
    intro: 'YouTube can support business outcomes beyond views and subscribers.',
    listLabel: 'We structure relevant calls to action around your objective, such as:',
    bullets: [
      'Visit your website',
      'Request a consultation',
      'Contact your business',
      'Explore a product',
      'Visit an online store',
      'Download a resource',
      'Book a service',
      'Watch another related video',
    ],
    closing:
      "The CTA should fit the viewer's stage and the purpose of the video rather than interrupting the content unnecessarily.",
  },
]

export default function Offerings() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What Our YouTube Management Service Includes
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Our YouTube management service can cover the full content lifecycle, from channel strategy and ideation to production, optimization, publishing, and performance analysis.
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

                  {item.closing && (
                    <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                      {item.closing}
                    </p>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
