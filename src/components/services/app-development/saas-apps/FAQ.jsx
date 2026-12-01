'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const defaultFaqs = [
  {
    question: 'What is the difference between a custom web application and a SaaS product?',
    answer:
      'A custom web app usually serves one company or workflow. A SaaS product is multi-tenant: multiple customer organizations access it with isolated data, tiered subscriptions, automated billing, self-service onboarding, and granular role permissions.',
  },
  {
    question: 'How do you handle multi-tenant data isolation?',
    answer:
      'Depending on your compliance and scale requirements, we implement logical isolation using tenant IDs with row-level security (RLS), schema-per-tenant, or fully separate database instances for enterprise tiers.',
  },
  {
    question: 'Which payment gateways do you support for SaaS subscription billing?',
    answer:
      'We integrate Stripe (Billing, Invoicing, Customer Portal), Paddle, and LemonSqueezy for global subscriptions, as well as bKash, Nagad, and local cards for Bangladesh-focused SaaS products.',
  },
  {
    question: 'Can you build both web and mobile apps for our SaaS product?',
    answer:
      'Yes. We build responsive Next.js/React web platforms alongside cross-platform (Flutter/React Native) or native mobile apps that share the same backend APIs, authentication, and data models.',
  },
  {
    question: 'How long does it take to launch a SaaS MVP?',
    answer:
      'A focused SaaS MVP typically takes 10 to 14 weeks from initial discovery through architecture, design, development, billing integration, and production deployment.',
  },
  {
    question: 'Do you help with cloud infrastructure and scaling?',
    answer:
      'Yes. We architect infrastructure on AWS, Google Cloud, or DigitalOcean using Docker containers, managed databases, Redis caching, CI/CD pipelines, and automated backups.',
  },
  {
    question: 'Who owns the source code and cloud infrastructure?',
    answer:
      'You have 100% intellectual property ownership. All source code, Git repositories, cloud accounts, database credentials, and documentation are handed over to you.',
  },
  {
    question: 'Do you provide ongoing support after the SaaS launches?',
    answer:
      'Yes. We offer dedicated SLA maintenance packages covering bug fixes, dependency updates, infrastructure monitoring, billing support, and continuous feature development.',
  },
]

export default function FAQ({ service }) {
  const resolvedFaqs = service?.faqs?.length ? service.faqs : defaultFaqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions"
      faqs={resolvedFaqs}
    />
  )
}
