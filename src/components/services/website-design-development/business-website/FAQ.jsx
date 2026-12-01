'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const allBusinessFaqs = [
  {
    question: "What is included in a business website development project?",
    answer: "A typical project can include strategy and planning, sitemap development, UI/UX design, responsive development, content integration, lead capture forms, analytics, technical SEO foundations, testing, and launch support. Exact deliverables depend on the agreed scope."
  },
  {
    question: "What makes this different from a regular website design service?",
    answer: "A regular design service typically delivers a visually finished site. Business website development, as we scope it, includes site architecture built around your sales funnel and integration with your CRM. The site is built to function as part of your sales process."
  },
  {
    question: "How long does a business website build take?",
    answer: "Typically 4 to 8 weeks, depending on the complexity of the tech stack, custom features, and CRM integrations required."
  },
  {
    question: "Can I update the website myself after it is launched?",
    answer: "Yes, where the selected platform supports client-managed content. We can provide access and agreed handover guidance so your team can manage supported content without depending on a developer for every update."
  },
  {
    question: "Will my business website be SEO-ready?",
    answer: "We build important technical and structural SEO foundations into the development process, including clean URLs, page hierarchy, metadata, mobile usability, sitemap considerations, and other agreed technical elements. Ongoing SEO is a separate service unless included in the project scope."
  },
  {
    question: "Can you integrate our existing CRM?",
    answer: "We can integrate supported CRM and business tools where the platform, software, and available API or integration method allow it. We confirm compatibility before development begins."
  },
  {
    question: "Can you add WhatsApp, call, booking, or live chat features?",
    answer: "Yes, relevant communication and conversion tools can be integrated based on your business requirements, platform, and selected third-party services."
  },
  {
    question: "Do you provide website content?",
    answer: "Content planning and content integration can be included within the project scope. Full copywriting and ongoing content creation can also be discussed separately based on your requirements."
  },
  {
    question: "Who owns the website after development?",
    answer: "Ownership, access, source files, and handover terms are defined in the project agreement. We provide the agreed deliverables and access described in that agreement."
  },
  {
    question: "Can you redesign our existing website without damaging SEO?",
    answer: "Yes. For redesign projects, we review existing content, URLs, rankings, backlinks, and other relevant SEO assets before restructuring the website. Redirects and content preservation can be included where required."
  },
  {
    question: "What happens after the website launches?",
    answer: "We provide agreed handover guidance and can continue with maintenance, technical updates, performance checks, security work, and future improvements under a separate support scope."
  },
  {
    question: "Do you work with businesses outside Bangladesh?",
    answer: "Yes, alongside Bangladeshi businesses, we work with clients internationally, including the US, UK, Australia, Canada, and UAE."
  }
]

export default function FAQ({ service }) {
  const resolvedFaqs = service?.faqs?.length ? service.faqs : allBusinessFaqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions."
      subtitle="Common questions about our delivery process, technical standards, and engagement models."
      faqs={resolvedFaqs}
    />
  )
}
