'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: 'Bulk Catalog Photography',
    price: '৳1,000/product',
    tag: 'High Volume',
    description: 'Consistent studio setup, product photography, basic retouching, and volume delivery.',
    suitableFor: 'Large ecommerce catalogs',
    features: [
      'Consistent studio lighting & framing across SKUs',
      'Clean white-background catalog photography',
      'Basic color correction & background cleanup',
      'Organized product-by-product volume export',
    ],
  },
  {
    name: 'Studio Product Photography',
    price: '৳1,500/product',
    tag: 'Standard Listing',
    description: 'Studio setup, 1 primary product image, basic retouching, and standard export.',
    suitableFor: 'Ecommerce & marketplace listings',
    features: [
      'Controlled studio lighting & product staging',
      '1 primary hero product image per SKU',
      'Exposure, color correction & dust cleanup',
      'Marketplace-ready export format',
    ],
  },
  {
    name: 'Full Product Photography',
    price: '৳4,000/product',
    tag: 'Most Popular',
    isPopular: true,
    description: 'Hero, detail & multiple-angle shots, professional retouching, and platform-ready formatting.',
    suitableFor: 'Flagship & high-priority products',
    features: [
      'Hero, detail/macro & multiple-angle coverage',
      'Professional retouching, edge & shadow polish',
      'Formatted for Amazon, Daraz, Shopify & social',
      'Organized product-level delivery archive',
    ],
  },
  {
    name: 'Lifestyle Product Photography',
    price: '৳15,000/session',
    tag: 'Styled Session',
    description: 'Creative direction, styled setup, props/styling, and up to 15 edited images.',
    suitableFor: 'Brand campaigns & product-in-use visuals',
    features: [
      'Creative concept & environmental scene direction',
      'Props, styling & product-in-use compositions',
      'Up to 15 professionally color-graded & retouched images',
      'Multi-format crops for web, ads & social channels',
    ],
  },
]

export default function Pricing() {
  return (
    <UnifiedPricingSection
      title="Product Photography Pricing in Bangladesh"
      description="Product photography pricing depends on the number of products, images required per product, photography style, product complexity, styling, location, models, props, and post-production requirements. Starting references are confirmed against your exact shot list."
      packages={packages}
    />
  )
}
