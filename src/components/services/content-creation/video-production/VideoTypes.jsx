import Link from 'next/link'
import {
  Building2,
  Film,
  Megaphone,
  ShoppingBag,
  Smartphone,
  PlayCircle,
  Mic,
  Clapperboard,
  GraduationCap,
  Check,
  ArrowRight,
} from 'lucide-react'

const videoTypes = [
  {
    icon: Building2,
    num: '01',
    title: 'Corporate & Company Profile Videos',
    description:
      'Communicate who your company is, what you do, and what makes your organization relevant by combining interviews, workplace footage, team visuals, and supporting B-roll.',
    bullets: [
      'Company websites, sales presentations & proposals',
      'Corporate communications, recruitment & investor decks',
      'Events and business development',
    ],
  },
  {
    icon: Film,
    num: '02',
    title: 'Brand Films',
    description:
      'Communicate the larger story behind your business — your positioning, values, customer experience, origin story, or campaign message — through a stronger visual narrative.',
    bullets: [
      'Origin stories & brand positioning narratives',
      'Customer experience & campaign anthems',
      'High-craft visual storytelling',
    ],
  },
  {
    icon: Megaphone,
    num: '03',
    title: 'Commercial, TVC & OVC Videos',
    description:
      'Commercial video production built around a specific promotional or campaign objective, including TVC, OVC, digital commercials, and advertising-focused films.',
    bullets: [
      'Product launches, promotional & seasonal campaigns',
      'Service awareness & brand advertising',
      'Digital marketing & lead generation',
    ],
  },
  {
    icon: ShoppingBag,
    num: '04',
    title: 'Product & Promotional Videos',
    description:
      'Make features, benefits, and use cases easier to understand visually — focused on the product itself, a presenter, customer use cases, or a combination.',
    bullets: [
      'Product demonstrations, feature & launch videos',
      'Ecommerce product content & how-to demos',
      'Product comparison content',
    ],
  },
  {
    icon: Smartphone,
    num: '05',
    title: 'Social Media Videos',
    description:
      'Social-first videos and shorter cut-downs from larger productions designed to communicate quickly while keeping your brand recognizable.',
    bullets: [
      'Vertical videos, promotional clips & product clips',
      'Interview clips, founder videos & educational shorts',
      'Campaign content & branded short videos',
    ],
    linkHref: '/services/content-creation/short-form-video',
    linkLabel: 'Explore Short-Form Video Production',
  },
  {
    icon: PlayCircle,
    num: '06',
    title: 'YouTube & Long-Form Videos',
    description:
      'Structured long-form videos shaped around your audience and viewing platform with strong pacing, narrative continuity, and audio clarity.',
    bullets: [
      'Business YouTube videos & educational content',
      'Interview-led videos & branded episodes',
      'Company stories & long-form promotional content',
    ],
    linkHref: '/services/content-creation/youtube-videos',
    linkLabel: 'Explore YouTube Video Production',
  },
  {
    icon: Mic,
    num: '07',
    title: 'Interview & Testimonial Videos',
    description:
      'Real people bring context and credibility to a business story, complete with interview direction, B-roll, clean audio recording, graphics, and captions.',
    bullets: [
      'Customer testimonials & case studies',
      'Founder stories, executive & expert interviews',
      'Employee stories & corporate communications',
    ],
  },
  {
    icon: Clapperboard,
    num: '08',
    title: 'Documentary-Style Videos',
    description:
      'When the story itself is central to the project — combining interviews, observational footage, locations, archival material, B-roll, narration, music, and graphics.',
    bullets: [
      'Observational & location-driven storytelling',
      'Archival integration & narration pacing',
      'Deep narrative brand & impact documentaries',
    ],
  },
  {
    icon: GraduationCap,
    num: '09',
    title: 'Training & Internal Communication Videos',
    description:
      'Explain processes, train teams, onboard employees, and communicate important information consistently in a format your team can reuse.',
    bullets: [
      'Employee onboarding & SOP walkthroughs',
      'Process training & instructional modules',
      'Internal leadership & company updates',
    ],
  },
]

export default function VideoTypes() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-3">
          <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
            Types of Video We Produce
          </h2>
          <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
            Different business objectives require different video formats.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {videoTypes.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.num}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-4">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-zinc-200">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          strokeWidth={2.5}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {item.linkHref && (
                  <div className="mt-6 pt-2">
                    <Link
                      href={item.linkHref}
                      className="inline-flex min-h-[44px] w-full items-center justify-between rounded-full border border-white/[0.14] bg-white/[0.03] px-4 text-xs font-medium text-white transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600"
                    >
                      <span>{item.linkLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    </Link>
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
