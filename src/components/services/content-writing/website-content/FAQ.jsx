'use client'

import React from 'react'
import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const websiteContentFaqs = [
  {
    question: 'What is website content writing?',
    answer:
      "Website content writing is the process of creating the written content used across a business website, including homepage, About, service, product, landing, location, and other important pages.\n\nThe content is written to explain the business, communicate value, build appropriate trust, support the visitor's decision-making process, and guide them toward relevant actions.",
  },
  {
    question: 'What pages do you write?',
    answer:
      'Our core website content services include: Homepage, About page, Service pages, Product and category pages, Landing pages, Pricing pages, Location pages, FAQ pages, Portfolio and case study pages, Team and founder bios, and other supporting website pages. The exact scope depends on the project.',
  },
  {
    question: 'How is website content writing different from SEO blog writing?',
    answer:
      'Website content focuses primarily on the core pages that explain your business, services, products, positioning, and customer journey.\n\nSEO blog content is generally designed around search-driven informational or commercial topics and can support broader organic visibility and topical coverage.\n\nBoth can be search-aware, but their page purposes are different.',
  },
  {
    question: 'Can you rewrite only our homepage?',
    answer:
      'Yes.\n\nYou do not need to order a complete website rewrite if only one page needs improvement.\n\nWe can work on individual pages such as your homepage, About page, service page, pricing page, or another agreed page.',
  },
  {
    question: 'Can you rewrite our entire website?',
    answer:
      'Yes.\n\nFor larger projects, we can plan the website page by page and establish a consistent messaging and voice framework before drafting the full set of content.',
  },
  {
    question: 'Can you write website content for a new business?',
    answer:
      'Yes.\n\nFor a new website, we can help establish the core messaging, value proposition, page hierarchy, brand voice, and website copy from the beginning.',
  },
  {
    question: 'Can you match our existing brand voice?',
    answer:
      'Yes.\n\nWe review existing brand materials and communication where available, then use those references to develop or refine the voice for the website.\n\nClient feedback during revision also helps ensure the final copy feels appropriate to the business.',
  },
  {
    question: 'Can website content be SEO-friendly?',
    answer:
      "Yes.\n\nWebsite content can be written with search visibility in mind through clear page structure, relevant terminology, appropriate headings, useful internal links, and other SEO fundamentals.\n\nThe priority remains useful content that serves the page's audience and purpose rather than forcing keywords into the copy.",
  },
  {
    question: 'Do you provide SEO titles and meta descriptions?',
    answer:
      'They can be included depending on the selected project scope.\n\nWe can provide SEO-aware title and meta description recommendations alongside the page content when required.',
  },
  {
    question: 'Do you provide internal-link recommendations?',
    answer:
      'Yes, where included in the project scope.\n\nWe can identify relevant pages that should be connected and recommend natural, descriptive anchor text.',
  },
  {
    question: 'Can you write content in Bangla?',
    answer:
      'Yes.\n\nWe can support English, Bangla, or bilingual website content depending on the project and target audience.',
  },
  {
    question: 'Can you write website content for international audiences?',
    answer:
      "Yes.\n\nFramecipher supports businesses targeting Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE.\n\nThe content can be adapted to the intended market rather than directly translating one market's copy into another.",
  },
  {
    question: 'Will new website content require a redesign?',
    answer:
      'Not necessarily.\n\nGood copy can often be implemented into an existing website structure.\n\nHowever, if the current page layout or information architecture makes the content difficult to use effectively, we can identify that during the project and recommend an appropriate solution.',
  },
  {
    question: 'How many revisions are included?',
    answer:
      'The revision scope depends on the selected package.\n\nWe define the revision process before the project begins so both sides understand what is included.',
  },
  {
    question: 'Do you guarantee more leads or conversions?',
    answer:
      'No.\n\nWe can create clearer, more persuasive, audience-focused website content, but conversion performance also depends on factors such as design, offer, pricing, traffic, UX, competition, and market demand.',
  },
  {
    question: 'Can you update existing website content instead of rewriting it?',
    answer:
      'Yes.\n\nIf the existing copy has a good foundation, a targeted refresh may be more appropriate than a complete rewrite.\n\nWe can assess the existing pages and recommend the appropriate approach.',
  },
  {
    question: 'Can you provide a website content sample?',
    answer:
      'Yes, where an appropriate sample is available.\n\nYou can also discuss your website, target audience, and content requirements with our team to determine what type of writing project would be appropriate.',
  },
]

export default function FAQ() {
  return (
    <UnifiedFAQSection
      id="faq"
      title="Frequently Asked Questions"
      faqs={websiteContentFaqs}
    />
  )
}
