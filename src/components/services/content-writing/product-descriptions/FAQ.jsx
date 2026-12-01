'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const fallbackFaqs = [
  {
    q: 'What is Product Description Writing?',
    a: 'Product Description Writing is the process of creating product-page copy that explains what a product is, highlights relevant benefits and features, answers buyer questions, and supports the purchase decision.',
  },
  {
    q: 'Will you just rewrite our manufacturer’s description?',
    a: 'No. Manufacturer information can be used as a factual source, but we do not simply replace words with synonyms. We research the product and create original buyer-focused messaging around the verified information.',
  },
  {
    q: 'Does duplicate product content cause a Google penalty?',
    a: 'Not automatically. Similar product descriptions do not by themselves mean that Google will apply a penalty. The bigger concern is whether your product page offers enough useful, original, and relevant information to compete with other pages using similar source material.',
  },
  {
    q: 'Can you write product descriptions for a large ecommerce catalog?',
    a: 'Yes. For larger catalogs, we can establish a consistent content structure, prioritize important products, and deliver the work in agreed batches.',
  },
  {
    q: 'Do you write Amazon product descriptions?',
    a: 'Yes. We can write or adapt product listing copy for Amazon, subject to the platform’s current content requirements and the agreed project scope.',
  },
  {
    q: 'Can you write Shopify and WooCommerce product descriptions?',
    a: 'Yes. We write product copy for Shopify, WooCommerce, custom ecommerce websites, and other online stores.',
  },
  {
    q: 'Can you write product descriptions for Daraz?',
    a: 'Yes. We can adapt product copy for Daraz and other marketplaces based on their applicable listing structure and requirements.',
  },
  {
    q: 'Do you provide product title and bullet-point writing?',
    a: 'Yes. Product titles, short summaries, bullets, and other product-page copy can be included depending on the selected scope.',
  },
  {
    q: 'Can you optimize existing product descriptions?',
    a: 'Yes. We can review existing descriptions and recommend a full rewrite, targeted improvement, or content refresh based on their condition.',
  },
  {
    q: 'Do you provide SEO keyword research?',
    a: 'Yes, when SEO optimization is included in the project scope. Research can cover product-specific keywords, long-tail queries, and buyer search intent.',
  },
  {
    q: 'Do you write product descriptions in Bangla?',
    a: 'Yes. We can provide Bangla and Bangla-English product copy for businesses targeting Bangladeshi shoppers.',
  },
  {
    q: 'Do you need product samples?',
    a: 'Not always. Product samples can help for some physical products, but detailed specifications, documentation, images, and other reliable product information may be sufficient. If we cannot verify an important claim, we will ask for the required information rather than invent it.',
  },
  {
    q: 'How many words should a product description have?',
    a: 'There is no universal word count that works for every product. The appropriate length depends on product complexity, buyer awareness, price, purchase risk, platform requirements, and the amount of information needed to make a confident decision.',
  },
  {
    q: 'Can you write descriptions for product variants and bundles?',
    a: 'Yes. We can create variant-specific messaging where meaningful differences exist and write bundle descriptions around the combined use case.',
  },
  {
    q: 'Do you guarantee higher sales or rankings?',
    a: 'No. Product copy can support better product understanding, search visibility, and purchase decisions, but sales and rankings depend on many factors beyond copywriting alone.',
  },
  {
    q: 'Do you work with businesses outside Bangladesh?',
    a: 'Yes. Framecipher works with businesses in Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE.',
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
