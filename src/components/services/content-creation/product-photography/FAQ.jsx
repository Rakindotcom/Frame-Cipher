'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const defaultFaqs = [
  {
    question: 'What types of products do you photograph?',
    answer:
      "We can photograph a wide range of consumer and commercial products, including ecommerce products, fashion and apparel, accessories, beauty products, packaged goods, lifestyle products, and other physical products. The required setup depends on the product's size, material, shape, and intended use.",
  },
  {
    question: 'Do you offer white-background product photography?',
    answer:
      'Yes. We provide studio and white-background photography for ecommerce stores, catalogs, and marketplace listings.',
  },
  {
    question: 'Do you provide lifestyle product photography?',
    answer:
      'Yes. Lifestyle photography can be produced in a studio, styled environment, or suitable location depending on the product and creative direction.',
  },
  {
    question: 'Can you photograph products for Amazon and Daraz?',
    answer:
      'Yes. We can plan product photography around Amazon, Daraz, and other marketplace requirements. Platform requirements can change, so current specifications are checked during project planning.',
  },
  {
    question: 'Can one shoot cover multiple platforms?',
    answer:
      'Yes. When planned properly, one photography session can produce assets for an ecommerce website, marketplace listings, social media, and advertising. The shot list and framing should account for the required formats before production.',
  },
  {
    question: 'Do you provide product retouching?',
    answer:
      'Yes. Retouching and color correction can include background cleanup, exposure adjustment, color correction, dust removal, edge cleanup, and consistent treatment across a product set.',
  },
  {
    question: 'Can you handle large product catalogs?',
    answer:
      'Yes. Larger catalogs can be planned as batch productions. We establish a consistent shot list, lighting approach, framing standard, and editing style before scaling across the catalog.',
  },
  {
    question: 'Do I need to provide models or props?',
    answer:
      'It depends on the project. Studio product photography may require no models or props. Lifestyle photography may require models, props, locations, or styling, which can be included in the project scope when needed.',
  },
  {
    question: 'Can you photograph products sent to your studio?',
    answer:
      'Yes, where the product category and production requirements are suitable. Product shipping, receiving, storage, and return arrangements should be confirmed before the project begins.',
  },
  {
    question: 'How long does product photography take?',
    answer:
      'Small studio shoots can often be completed within a few business days. Larger catalogs, lifestyle shoots, and more complex productions usually require additional planning and post-production time.',
  },
  {
    question: 'How much does product photography cost?',
    answer:
      'Pricing depends on the number of products, images per product, photography style, styling, location, and editing requirements. Framecipher product photography starts from approximately ৳1,000–৳1,500 per product for selected studio packages, while lifestyle and more comprehensive shoots are priced separately.',
  },
  {
    question: 'Do you work with international clients?',
    answer:
      'Yes. Framecipher works with businesses in Bangladesh and international markets, including the United States, United Kingdom, Australia, and Canada, subject to product logistics and production requirements.',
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
