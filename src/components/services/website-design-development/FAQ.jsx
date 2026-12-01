'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const defaultFaqs = [
  {
    question: "What's the difference between a website redesign and a new build?",
    answer: "A redesign keeps your existing domain and often your content and SEO rankings while rebuilding the design and structure. A new build starts from scratch and makes sense when the current site's foundation, platform, structure, or content isn't worth preserving."
  },
  {
    question: "Which platform is right for my business: WordPress, Shopify, or custom development?",
    answer: "It depends on your needs: WordPress suits content-heavy sites needing ongoing control, Shopify suits straightforward e-commerce, and custom development suits businesses with specific performance or integration needs a template can't meet. We recommend based on your actual requirements, not a default platform."
  },
  {
    question: "Do you provide website maintenance after launch?",
    answer: "Yes, ongoing updates, security monitoring, and technical fixes are available as a separate maintenance service. This doesn't include content or SEO strategy work, which are handled under our marketing services."
  },
  {
    question: "How much does a website cost in Bangladesh?",
    answer: "Cost depends on platform, page count, custom functionality, and whether e-commerce or ongoing maintenance is included. A free consultation gives you a specific quote based on your actual requirements rather than a generic package price."
  },
  {
    question: "Do you build websites for international clients?",
    answer: "Yes, alongside Bangladeshi businesses, we work with clients in the US, UK, Australia, and Canada, adjusting for different market expectations and platform preferences as needed."
  },
  {
    question: "What happens if I need changes after the site is delivered?",
    answer: "Minor revisions during the build are handled through the review and approval process at each stage. Changes requested after launch fall under either a maintenance plan or a separate scope of work, depending on what's needed."
  }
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
