'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const fallbackFaqs = [
  {
    question: 'How do I know if I have a Google manual action?',
    answer: 'Open the Manual Actions report in Google Search Console. If Google has issued a manual action, the report will show the issue and affected areas. Manual actions are different from ordinary ranking declines and update-related traffic changes.',
  },
  {
    question: 'Is a Google core update traffic drop the same as a penalty?',
    answer: 'No. A drop following a core update does not automatically mean Google issued a manual action or “penalty.” Core updates change Google’s ranking systems broadly, so recovery requires analyzing affected pages, queries, content quality, technical conditions, and competitive search results.',
  },
  {
    question: 'What if my traffic dropped but there is no manual action?',
    answer: 'That is common enough that diagnosis matters. The decline could relate to a Google update, technical change, migration, indexing issue, seasonal demand, security problem, search-demand shift, or stronger competitors. Google’s traffic-drop troubleshooting guidance specifically recommends checking several of these possibilities.',
  },
  {
    question: 'Can you recover a manual action?',
    answer: 'We can diagnose the manual action, implement the relevant remediation, document the changes, and prepare the reconsideration request. Google makes the final decision after reviewing the request and the site’s current condition.',
  },
  {
    question: 'Do I need to disavow all bad backlinks?',
    answer: 'No. Google says most sites do not need the disavow tool. It recommends using it cautiously in specific situations, particularly where there is a considerable number of spammy or artificial links associated with a manual action or likely manual action and removal is not practical.',
  },
  {
    question: 'Can you recover an unnatural-links manual action?',
    answer: 'Yes, we can investigate the link profile, identify relevant artificial or manipulative links, support removal efforts, prepare documentation, and use disavow only where appropriate. Google specifically recommends trying to remove violating links before relying on disavow.',
  },
  {
    question: 'Can you recover a thin-content or spam-related manual action?',
    answer: 'We can investigate the affected content, identify the specific violation, and implement the necessary remediation. The exact work depends on what Google identified and how broadly the issue affects the site.',
  },
  {
    question: 'What happens after a reconsideration request is submitted?',
    answer: 'Google reviews the request and the current condition of the site. Reconsideration reviews can take several days or weeks, and Google recommends waiting for the current review to finish rather than repeatedly submitting new requests.',
  },
  {
    question: 'Can a hacked website lose Google visibility?',
    answer: 'Yes. Hacked sites can contain malware, phishing, spam, or other harmful content that creates security and search problems. Google has a separate Security Issues report for these situations, and security recovery follows a different review process from standard manual actions.',
  },
  {
    question: 'How long does Google penalty recovery take?',
    answer: 'There is no single recovery timeframe. The preparation period depends on the cause and scope of the problem. Manual actions also require Google’s own review after remediation, while algorithmic recovery depends on broader improvements and subsequent reassessment.',
  },
  {
    question: 'Can you guarantee my rankings will return?',
    answer: 'No. We can guarantee a documented diagnostic and remediation process within the agreed scope, but Google controls its ranking systems and manual-action decisions. We therefore do not promise a specific ranking position, traffic level, or recovery date.',
  },
  {
    question: 'Do you support businesses outside Bangladesh?',
    answer: 'Yes. Framecipher provides recovery support for businesses and publishers in Bangladesh as well as international markets, including the US, UK, Australia, Canada, and UAE.',
  },
]

export default function FAQ({ service }) {
  const resolvedFaqs = service?.faqs?.length ? service.faqs : fallbackFaqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions"
      faqs={resolvedFaqs}
    />
  )
}
