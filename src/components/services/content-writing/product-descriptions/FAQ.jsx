'use client'

import React from 'react'
import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const productDescFaqs = [
  {
    question: 'What is Product Description Writing?',
    answer:
      'Product Description Writing is the process of creating product-page copy that explains what a product is, highlights relevant benefits and features, answers buyer questions, and supports the purchase decision.',
  },
  {
    question: "Will you just rewrite our manufacturer's description?",
    answer:
      'No. Manufacturer information can be used as a factual source, but we do not simply replace words with synonyms.\n\nWe research the product and create original buyer-focused messaging around the verified information.',
  },
  {
    question: 'Does duplicate product content cause a Google penalty?',
    answer:
      'Not automatically. Similar product descriptions do not by themselves mean that Google will apply a penalty.\n\nThe bigger concern is whether your product page offers enough useful, original, and relevant information to compete with other pages using similar source material.',
  },
  {
    question: 'Can you write product descriptions for a large ecommerce catalog?',
    answer:
      'Yes.\n\nFor larger catalogs, we can establish a consistent content structure, prioritize important products, and deliver the work in agreed batches.',
  },
  {
    question: 'Do you write Amazon product descriptions?',
    answer:
      "Yes. We can write or adapt product listing copy for Amazon, subject to the platform's current content requirements and the agreed project scope.",
  },
  {
    question: 'Can you write Shopify and WooCommerce product descriptions?',
    answer:
      'Yes. We write product copy for Shopify, WooCommerce, custom ecommerce websites, and other online stores.',
  },
  {
    question: 'Can you write product descriptions for Daraz?',
    answer:
      'Yes. We can adapt product copy for Daraz and other marketplaces based on their applicable listing structure and requirements.',
  },
  {
    question: 'Do you provide product title and bullet-point writing?',
    answer:
      'Yes. Product titles, short summaries, bullets, and other product-page copy can be included depending on the selected scope.',
  },
  {
    question: 'Can you optimize existing product descriptions?',
    answer:
      'Yes. We can review existing descriptions and recommend a full rewrite, targeted improvement, or content refresh based on their condition.',
  },
  {
    question: 'Do you provide SEO keyword research?',
    answer:
      'Yes, when SEO optimization is included in the project scope. Research can cover product-specific keywords, long-tail queries, and buyer search intent.',
  },
  {
    question: 'Do you write product descriptions in Bangla?',
    answer:
      'Yes. We can provide Bangla and Bangla-English product copy for businesses targeting Bangladeshi shoppers.',
  },
  {
    question: 'Do you need product samples?',
    answer:
      'Not always.\n\nProduct samples can help for some physical products, but detailed specifications, documentation, images, and other reliable product information may be sufficient.\n\nIf we cannot verify an important claim, we will ask for the required information rather than invent it.',
  },
  {
    question: 'How many words should a product description have?',
    answer:
      'There is no universal word count that works for every product.\n\nThe appropriate length depends on product complexity, buyer awareness, price, purchase risk, platform requirements, and the amount of information needed to make a confident decision.',
  },
  {
    question: 'Can you write descriptions for product variants and bundles?',
    answer:
      'Yes.\n\nWe can create variant-specific messaging where meaningful differences exist and write bundle descriptions around the combined use case.',
  },
  {
    question: 'Do you guarantee higher sales or rankings?',
    answer:
      'No.\n\nProduct copy can support better product understanding, search visibility, and purchase decisions, but sales and rankings depend on many factors beyond copywriting alone.',
  },
  {
    question: 'Do you work with businesses outside Bangladesh?',
    answer:
      'Yes. Framecipher works with businesses in Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE.',
  },
]

export default function FAQ() {
  return (
    <UnifiedFAQSection
      id="faq"
      title="Frequently Asked Questions"
      faqs={productDescFaqs}
    />
  )
}
