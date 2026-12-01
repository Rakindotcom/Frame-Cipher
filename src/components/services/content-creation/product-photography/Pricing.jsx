'use client'

import UnifiedPricingSection from '@/components/shared/UnifiedPricingSection'

const packages = [
  {
    name: "Studio Product Photography",
    price: "৳1,500",
    unit: "per product",
    badge: "Tier 01",
    popular: false,
    bestFor: "Ecommerce & marketplace listings",
    summary: "Essential pure white or neutral studio isolation for catalog listings and marketplace compliance.",
    whatsIncluded: [
      "Controlled studio lighting & isolation",
      "1 primary hero product image",
      "Pure white background (RGB 255,255,255)",
      "True color calibration & basic retouching",
      "Minor dust & artifact cleanup",
      "Marketplace export (Amazon, Daraz, Shopify)"
    ]
  },
  {
    name: "Full Product Photography",
    price: "৳4,000",
    unit: "per product",
    badge: "Most Popular",
    popular: true,
    bestFor: "Flagship & high-priority products",
    summary: "Comprehensive multi-angle and macro inspection package designed for high-converting PDPs.",
    whatsIncluded: [
      "Hero primary image on pure white/neutral",
      "Multi-angle coverage (front, side, rear, top)",
      "High-magnification macro texture shots",
      "Scale-reference & packaging close-ups",
      "High-end retouching & natural drop shadow",
      "Multi-crop packages (web, mobile, social)"
    ]
  },
  {
    name: "Lifestyle Photography",
    price: "৳15,000",
    unit: "per session",
    badge: "Creative Tier",
    popular: false,
    bestFor: "Brand campaigns & product-in-use",
    summary: "Dedicated staged photoshoot capturing products in contextual, realistic, and styled environments.",
    whatsIncluded: [
      "Creative concept & art direction",
      "Half-day dedicated studio/location session",
      "Set styling, staging & props sourcing",
      "Up to 15 fully retouched lifestyle images",
      "Model/talent coordination where scoped",
      "Campaign aspect ratios (16:9, 1:1, 4:5, 9:16)"
    ]
  },
  {
    name: "Bulk Catalog Photography",
    price: "৳1,000",
    unit: "per product",
    badge: "Volume Tier",
    popular: false,
    bestFor: "Large catalogs (50+ products)",
    summary: "Standardized high-volume studio capture for retailers scaling complete product catalogs.",
    whatsIncluded: [
      "Volume rate for 50+ product SKU batches",
      "Consistent calibrated lighting grid & camera",
      "Clean white-background photography",
      "Standardized batch retouching & color",
      "SKU-indexed folders for rapid CMS upload",
      "Staged progressive delivery milestones"
    ]
  }
]

export default function Pricing() {
  const resolvedPackages = packages
  return (
    <UnifiedPricingSection
      title="Product Photography Pricing in Bangladesh"
      description="Product photography pricing depends on the number of products, images required per product, photography style, product complexity, styling, location, models, props, and post-production requirements."
      packages={resolvedPackages}
    />
  )
}
