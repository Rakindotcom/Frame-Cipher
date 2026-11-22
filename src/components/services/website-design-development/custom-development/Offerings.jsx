'use client'

import React from 'react'
import {
  Compass,
  LayoutGrid,
  Layers,
  Code,
  Network,
  ShieldCheck,
  Gauge,
  CircleCheck,
  LifeBuoy,
  Check,
} from 'lucide-react'

const coreServices = [
  {
    tag: '01',
    icon: Compass,
    title: 'Technical Discovery & Architecture',
    subtitle: 'Every custom project starts with understanding what the system actually needs to do.',
    description: 'We review your business model, users, workflows, existing software, data, integrations, performance requirements, and future plans before defining the technical direction.',
    bullets: [
      'Platform-fit assessment',
      'System architecture planning',
      'Data model planning',
      'API and integration mapping',
      'Authentication requirements',
      'User roles and permissions',
      'Hosting and deployment planning',
      'Technical scope and milestones',
    ],
  },
  {
    tag: '02',
    icon: LayoutGrid,
    title: 'UI/UX Design for Custom Applications',
    subtitle: 'Custom applications need interfaces built around tasks, not templates.',
    description: 'We design user experiences around real workflows, user roles, content, actions, and business requirements.',
    bullets: [
      'User flow mapping',
      'Wireframes',
      'Custom interface design',
      'Responsive layouts',
      'Reusable components',
      'Design systems',
      'Accessibility considerations',
      'Developer-ready design handoff',
    ],
  },
  {
    tag: '03',
    icon: Layers,
    title: 'Next.js App Router & Modern Architecture',
    subtitle: 'For new projects, we use modern Next.js architecture where it fits the application requirements.',
    description: 'We choose the architecture based on how your application handles content, data, users, and interactions.',
    bullets: [
      'App Router',
      'Server Components',
      'Client Components',
      'Server Actions',
      'Static rendering',
      'Dynamic rendering',
      'Caching and revalidation',
      'Structured route architecture',
      'Server-side data fetching',
      'Streaming where appropriate',
    ],
  },
  {
    tag: '04',
    icon: Code,
    title: 'Full-Stack Next.js Development',
    subtitle: 'We develop the frontend and application logic as a connected system.',
    description: "This approach keeps the application's frontend, backend, data, and business logic aligned.",
    bullets: [
      'Next.js and React frontend development',
      'Custom interfaces',
      'Backend business logic',
      'Database-connected functionality',
      'API development',
      'Forms and workflows',
      'Admin interfaces',
      'Customer dashboards',
      'Custom calculations',
      'Business rules',
      'Third-party integrations',
    ],
  },
  {
    tag: '05',
    icon: Network,
    title: 'API & Backend Development',
    subtitle: 'Custom applications often need their own APIs and backend logic.',
    description: 'Where an external platform already provides the required API, we integrate with it instead of rebuilding functionality unnecessarily.',
    bullets: [
      'REST APIs',
      'API-driven application features',
      'Database-backed functionality',
      'Custom business logic',
      'Webhooks',
      'External system integrations',
      'Data validation',
      'Application workflows',
    ],
  },
  {
    tag: '06',
    icon: ShieldCheck,
    title: 'Authentication & User Management',
    subtitle: 'Applications with multiple user types need clear access rules and secure account workflows.',
    description: 'Authentication and authorization are designed around the actual users and responsibilities within your application.',
    bullets: [
      'Registration and login',
      'Password recovery',
      'User profiles',
      'Role-based access',
      'Permission systems',
      'Protected application areas',
      'Customer accounts',
      'Admin access',
      'Team or organization-based access',
    ],
  },
  {
    tag: '07',
    icon: Gauge,
    title: 'Performance, Security & Scalability',
    subtitle: 'Performance and security are considered during architecture rather than left until the end.',
    description: 'The right architecture depends on expected traffic, data volume, application complexity, and business requirements.',
    bullets: [
      'Appropriate rendering strategies',
      'Image and asset optimization',
      'JavaScript and bundle optimization',
      'Caching strategies',
      'API performance considerations',
      'Secure authentication',
      'Input validation',
      'Access control',
      'Database optimization',
      'Infrastructure planning',
    ],
  },
  {
    tag: '08',
    icon: CircleCheck,
    title: 'Testing & Quality Assurance',
    subtitle: 'Custom software needs structured testing before launch.',
    description: 'Testing is introduced throughout development instead of being treated only as a final launch task.',
    bullets: [
      'Functional testing',
      'Component testing',
      'Integration testing',
      'API testing',
      'End-to-end testing',
      'Cross-browser testing',
      'Responsive testing',
      'Performance testing',
      'Regression testing',
      'Accessibility checks',
    ],
  },
  {
    tag: '09',
    icon: LifeBuoy,
    title: 'Ongoing Custom Development',
    subtitle: 'Your product may continue to change after launch.',
    description: 'Ongoing development is scoped around your product roadmap and changing business requirements.',
    bullets: [
      'New features',
      'New integrations',
      'Workflow improvements',
      'Performance optimization',
      'Dependency updates',
      'Security improvements',
      'Bug fixes',
      'UI refinements',
      'Application enhancements',
    ],
  },
]

export default function Offerings() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Our Custom / Next.js Development Services.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            We build custom Next.js websites and applications around your business requirements, technical needs, users, content, integrations, and long-term plans.
          </p>
        </div>

        {/* 9 Modality B Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {coreServices.map((service, index) => {
            const Icon = service.icon
            return (
              <article
                key={index}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {service.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-200">
                    {service.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                    {service.description}
                  </p>

                  <div className="mt-6 border-t border-white/[0.08] pt-6">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-purple-600 mb-3">
                      What We Deliver
                    </p>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-300 font-normal">
                      {service.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                          <span className="leading-snug">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
