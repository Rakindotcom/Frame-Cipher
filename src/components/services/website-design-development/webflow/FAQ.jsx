'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    question: "How is Webflow different from WordPress or Wix?",
    answer: "Webflow gives strong visual design control while providing structured CMS functionality and a managed hosting environment. WordPress offers a broader plugin ecosystem and deeper extensibility, while Wix focuses more on simple website management and built-in business tools.\n\nWe recommend the platform based on the actual project requirements."
  },
  {
    question: "Can you convert a Figma design into Webflow?",
    answer: "Yes. We can translate approved Figma designs into responsive Webflow pages, reusable components, CMS structures, interactions, and responsive layouts while keeping the implementation maintainable after launch."
  },
  {
    question: "Can my marketing team manage the Webflow CMS?",
    answer: "Yes. We design CMS Collections and fields around your team's publishing workflow and provide the agreed training and handover guidance after launch."
  },
  {
    question: "Can you migrate my WordPress website to Webflow?",
    answer: "Yes. Migration can include content, CMS restructuring, metadata, images, URLs, redirects, forms, analytics, and other agreed functionality. We also review the SEO structure before launch."
  },
  {
    question: "Will my SEO rankings be affected by a Webflow migration?",
    answer: "A migration can affect search visibility when URLs, redirects, metadata, internal links, canonical signals, or other SEO elements are changed incorrectly.\n\nWe plan migration around these elements and test them before and after launch."
  },
  {
    question: "Can you build multilingual Webflow websites?",
    answer: "Yes. Webflow supports localization for supported projects, including localized pages, CMS content, components, URLs, and SEO settings."
  },
  {
    question: "Can you integrate Webflow with our CRM or other business tools?",
    answer: "Yes. We can connect Webflow with supported CRM, marketing, booking, analytics, automation, and other external systems using native integrations, apps, APIs, embeds, or custom code where appropriate."
  },
  {
    question: "Do you use custom JavaScript in Webflow?",
    answer: "Only when it solves a genuine requirement that cannot be handled appropriately through native Webflow functionality, integrations, or apps.\n\nWhere custom code is used, we aim to keep it documented and maintainable."
  },
  {
    question: "Can you build Webflow ecommerce websites?",
    answer: "Yes. Webflow can work for design-focused ecommerce projects with suitable catalog and operational requirements.\n\nFor larger catalogs, complex inventory, or advanced ecommerce workflows, we may recommend Shopify, WooCommerce, Magento, or another platform."
  },
  {
    question: "Will custom animations slow down my site?",
    answer: "They can when they are implemented without considering device capability, asset weight, and page complexity.\n\nWe test interaction-heavy pages across devices and optimize assets, implementation, and animation behavior as part of QA."
  },
  {
    question: "Do you work with brands outside Bangladesh?",
    answer: "Yes. We build Webflow websites for brands across Bangladesh as well as internationally, including the US, UK, Australia, Canada, and UAE."
  },
  {
    question: "Will I own my Webflow website after launch?",
    answer: "The ownership, account access, assets, licenses, custom code, and documentation transferred at project close depend on the project agreement.\n\nWe provide the agreed access and handover materials defined in the engagement."
  }
]

export default function FAQ({ service }) {
  const resolvedFaqs = service?.faqs?.length ? service.faqs : faqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions"
      faqs={resolvedFaqs}
    />
  )
}
