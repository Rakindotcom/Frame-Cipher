'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const officialFaqs = [
  {
    question: 'What is technical SEO?',
    answer:
      'Technical SEO focuses on the website infrastructure that helps search engines crawl, render, understand, and index your pages. It covers areas such as site architecture, indexation, performance, structured data, redirects, canonicalization, and rendering.',
  },
  {
    question: 'Why does my website need a technical SEO audit?',
    answer:
      'A website can look normal to visitors while having technical problems that affect search engines. An audit can identify crawl, indexation, performance, architecture, structured-data, and other technical issues that may limit organic visibility.',
  },
  {
    question: 'Does technical SEO improve Google rankings?',
    answer:
      'Technical SEO can remove technical barriers that prevent search engines from properly accessing, understanding, or indexing important pages. However, rankings also depend on content, relevance, authority, competition, search demand, and other factors.',
  },
  {
    question: 'Can you fix technical SEO issues instead of only providing an audit?',
    answer:
      'Yes. We provide both technical audits and implementation services. The scope depends on the issues identified, your platform, and whether implementation is handled by Framecipher or your existing development team.',
  },
  {
    question: 'Do you provide JavaScript SEO for React and Next.js websites?',
    answer:
      'Yes. We can review JavaScript rendering, dynamically generated content, internal links, metadata, indexability, and other technical SEO requirements for React, Next.js, and other JavaScript-based websites.',
  },
  {
    question: 'Do you analyze server logs?',
    answer:
      'Where server log access is available and useful for the website, we can analyze crawler activity to identify crawl patterns, wasted crawling, status-code issues, and other technical signals.',
  },
  {
    question: 'Can you handle SEO during a website migration?',
    answer:
      'Yes. We can support URL mapping, redirect planning, canonical updates, sitemap changes, staging checks, internal-link reviews, and post-launch technical monitoring.',
  },
  {
    question: 'How do you verify technical SEO fixes?',
    answer:
      'We validate fixes using appropriate technical checks, crawling, Search Console data, structured-data testing, performance measurements, or other relevant evidence depending on the issue.',
  },
  {
    question: 'Do you provide ongoing technical SEO monitoring?',
    answer:
      'Yes. Ongoing monitoring can track crawlability, indexation, Core Web Vitals, Search Console issues, redirects, structured data, broken links, and technical regressions.',
  },
  {
    question: 'How much does technical SEO cost in Bangladesh?',
    answer:
      "Framecipher's starting reference prices range from ৳20,000 for a technical SEO audit to ৳80,000+ for an advanced technical overhaul, with ongoing monitoring starting at ৳15,000/month. Final pricing depends on the website and required scope.",
  },
]

export default function FAQ({ service }) {
  const resolvedFaqs = service?.faqs?.length ? service.faqs : officialFaqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions."
      subtitle="Common questions about technical SEO, delivery, validation, and engagement models."
      faqs={resolvedFaqs}
    />
  )
}
