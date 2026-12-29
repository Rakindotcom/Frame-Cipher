/**
 * imageSeoCatalog.js
 * Single-source-of-truth Image SEO metadata (alt, caption, description)
 * for Frame Cipher's organized public/images/ library.
 * Used for accessible alt attributes, editorial captions, and Schema.org ImageObject JSON-LD.
 */

export const IMAGE_SEO_CATALOG = [
  // Founders (/images/founders/)
  {
    src: '/images/founders/rakin-al-shahriar.webp',
    category: 'founders',
    alt: 'Rakin Al Shahriar — Co-Founder and Managing Director at Frame Cipher Dhaka',
    caption: 'Rakin Al Shahriar, Co-Founder of Frame Cipher',
    description:
      'Portrait of Rakin Al Shahriar, Co-Founder leading creative direction, media production, and brand growth strategy at Frame Cipher in Dhaka, Bangladesh.',
  },
  {
    src: '/images/founders/mahedi-hasan-perves.webp',
    category: 'founders',
    alt: 'Mahedi Hasan Perves — Co-Founder and Growth & Web Engineering Lead at Frame Cipher',
    caption: 'Mahedi Hasan Perves, Co-Founder of Frame Cipher',
    description:
      'Portrait of Mahedi Hasan Perves, Co-Founder specializing in full-stack web engineering, technical SEO, and performance marketing systems at Frame Cipher.',
  },
  {
    src: '/images/founders/nahid-bin-zaman.webp',
    category: 'founders',
    alt: 'Nahid Bin Zaman — Co-Founder and Operations & Media Strategy Lead at Frame Cipher',
    caption: 'Nahid Bin Zaman, Co-Founder of Frame Cipher',
    description:
      'Portrait of Nahid Bin Zaman, Co-Founder overseeing studio operations, video production systems, and client delivery at Frame Cipher.',
  },

  // Dhaka Production Studio (/images/studio/)
  {
    src: '/images/studio/studio-01-camera.jpg',
    category: 'studio',
    alt: '4K cinema camera rig and studio lighting setup inside Frame Cipher Studio Dhaka',
    caption: 'Cinema camera rig inside Frame Cipher Studio, Matikata ECB Chattar, Dhaka',
    description:
      'Multi-camera 4K production rig with diffused key lighting prepared for commercial video shoots and executive interviews at Frame Cipher Studio in Dhaka.',
  },
  {
    src: '/images/studio/studio-01-set.jpg',
    category: 'studio',
    alt: 'Commercial video production set with acoustic treatment and backdrops at Frame Cipher Studio',
    caption: 'Modular commercial video and product shoot set at Frame Cipher Studio',
    description:
      'Configurable commercial production floor featuring acoustic wall panels, studio modifiers, and custom backdrops for brand films and product shoots.',
  },
  {
    src: '/images/studio/studio-02-podcast.jpg',
    category: 'studio',
    alt: 'Multi-microphone acoustic podcast recording table at Frame Cipher Studio Dhaka',
    caption: 'Sound-treated multi-mic podcast recording suite in Dhaka',
    description:
      'Broadcast-grade multi-microphone podcast studio setup with acoustic isolation and multi-angle 4K video capture at Frame Cipher Studio Dhaka.',
  },
  {
    src: '/images/studio/studio-02-recording.jpg',
    category: 'studio',
    alt: 'Live video podcast and creator interview recording session at Frame Cipher Studio',
    caption: 'Active video podcast and interview production session',
    description:
      'Live multi-camera podcast recording session demonstrating real-time audio monitoring and studio lighting control at Frame Cipher Studio.',
  },
  {
    src: '/images/studio/studio-02-wide.jpg',
    category: 'studio',
    alt: 'Wide-angle view of Frame Cipher Studio floor, lighting grid, and production space in Dhaka',
    caption: 'Wide studio view showing lighting grid and recording bay',
    description:
      'Wide architectural view of Frame Cipher Studio in Matikata ECB Chattar, Dhaka, equipped for podcasting, commercial video, and product photography.',
  },

  // Flagship Website Portfolio Shots (/images/website-shots/)
  {
    src: '/images/website-shots/jarixo.com.webp',
    category: 'websites',
    alt: 'Jarixo wellness e-commerce Shopify website designed and optimized by Frame Cipher',
    caption: 'Jarixo — Shopify wellness storefront and topical SEO build',
    description:
      'Full-width homepage showcase of Jarixo, a wellness e-commerce storefront engineered for conversion rate optimization and structured product discovery.',
  },
  {
    src: '/images/website-shots/dermaghor.com.webp',
    category: 'websites',
    alt: 'Derma Ghor skincare e-commerce web application built by Frame Cipher',
    caption: 'Derma Ghor — Skincare e-commerce storefront',
    description:
      'Modern skincare e-commerce website interface designed for Derma Ghor with fast mobile checkout and clear product hierarchy.',
  },
  {
    src: '/images/website-shots/rezaul-hossain.webp',
    category: 'websites',
    alt: 'Rezaul Hossain executive personal brand portfolio website built by Frame Cipher',
    caption: 'Rezaul Hossain — Executive portfolio website',
    description:
      'Custom personal brand and executive portfolio website engineered for Rezaul Hossain with editorial typography and fast load performance.',
  },
  {
    src: '/images/website-shots/celero-bd.webp',
    category: 'websites',
    alt: 'Celero Bangladesh corporate website and digital storefront designed by Frame Cipher',
    caption: 'Celero — Corporate web platform',
    description:
      'Corporate website and brand presentation platform built for Celero Bangladesh featuring responsive layouts and clean navigation.',
  },
  {
    src: '/images/website-shots/stitchbd.webp',
    category: 'websites',
    alt: 'StitchBD apparel manufacturing and fashion website designed by Frame Cipher',
    caption: 'StitchBD — Apparel & sourcing showcase website',
    description:
      'B2B apparel and manufacturing web presence built for StitchBD highlighting production capabilities and global buyer trust.',
  },
  {
    src: '/images/website-shots/dont-validate-labels.webp',
    category: 'websites',
    alt: 'Dont Validate Labels creative brand website built by Frame Cipher',
    caption: 'Dont Validate Labels — Contemporary brand website',
    description:
      'Editorial brand website crafted for Dont Validate Labels with bold visual identity and responsive storefront architecture.',
  },

  // Growth & Case Study Proof (/images/case-studies/ & /images/growth-work/)
  {
    src: '/images/case-studies/ferdoush-saleheen/proof-youtube-analytics.webp',
    category: 'case-studies',
    alt: 'Dr. Ferdoush Saleheen YouTube Studio analytics showing 108,887 views and 15.3K watch hours in 28 days',
    caption: 'YouTube Studio 28-day channel growth for Dr. Ferdoush Saleheen',
    description:
      'Verified YouTube Studio analytics dashboard capturing 108,887 views and 15.3K watch hours over 28 days under Frame Cipher video production and packaging.',
  },
  {
    src: '/images/growth-work/paid-ads/sumons-aroma.webp',
    category: 'case-studies',
    alt: "Sumon's Aroma Meta Ads Manager dashboard showing profitable e-commerce ROAS",
    caption: "Sumon's Aroma — Meta Ads Manager campaign performance",
    description:
      "Meta Ads Manager reporting snapshot for Sumon's Aroma demonstrating structured campaign scaling and measurable return on ad spend.",
  },
  {
    src: '/images/growth-work/border-locksmiths/border-locksmiths-1.webp',
    category: 'case-studies',
    alt: 'Border Locksmiths Google Search Console organic click and impression growth chart',
    caption: 'Border Locksmiths — Local SEO Google Search Console growth',
    description:
      'Google Search Console performance graph illustrating sustained organic search click and impression growth for Border Locksmiths.',
  },
  {
    src: '/images/growth-work/phone-fashion-fix/image-10.png',
    category: 'case-studies',
    alt: 'Phone Fashion Fix six-month Google Search Console SEO growth chart',
    caption: 'Phone Fashion Fix — 6-month organic search growth',
    description:
      'Six-month Google Search Console trend showing compounding non-brand organic traffic growth after technical SEO and content execution.',
  },

  // Service Hero Visuals (/images/services/)
  {
    src: '/images/services/content-creation-hero.webp',
    category: 'services',
    alt: 'Content creator filming a brand video on a tripod-mounted camera with a laptop in natural studio lighting',
    caption: 'Frame Cipher Content Creation — video and creator production setup',
    description:
      'Editorial photograph of a content creator filming on a tripod-mounted DSLR camera with a laptop, representing Frame Cipher content creation services in Bangladesh.',
  },
  {
    src: '/images/services/content-writing-hero.webp',
    category: 'services',
    alt: 'Editorial content strategist crafting SEO articles and brand copy at Frame Cipher',
    caption: 'Frame Cipher Content Writing & Editorial Strategy workspace',
    description:
      'Editorial desk scene representing Frame Cipher SEO blog writing, website copywriting, and conversion content production services.',
  },
  {
    src: '/images/services/landing-page-copy-hero.webp',
    category: 'services',
    alt: 'High-converting e-commerce landing page UI and copywriting hierarchy showcase',
    caption: 'Conversion-focused landing page copywriting layout',
    description:
      'Visual showcase of a structured e-commerce landing page illustrating headline clarity, benefit-led copy, social proof, and call-to-action hierarchy.',
  },
  {
    src: '/images/services/enterprise-dashboard-realistic.jpg',
    category: 'services',
    alt: 'Enterprise custom software analytics and operations dashboard built by Frame Cipher',
    caption: 'Enterprise software dashboard interface',
    description:
      'Realistic enterprise web application dashboard demonstrating real-time KPI visualization, operational controls, and dark-mode UI engineering.',
  },
  {
    src: '/images/services/saas-dashboard-realistic.jpg',
    category: 'services',
    alt: 'Modern SaaS web application analytics dashboard designed and developed by Frame Cipher',
    caption: 'SaaS product interface and metrics dashboard',
    description:
      'Multi-tenant SaaS dashboard interface built with clean data tables, conversion charts, and responsive component architecture.',
  },

  // Clients (/images/clients/)
  {
    src: '/images/clients/eastern-it.webp',
    category: 'clients',
    alt: 'Eastern IT — Frame Cipher client logo',
    caption: 'Eastern IT, client partner of Frame Cipher',
    description: 'Official brand logo of Eastern IT, featured among Frame Cipher client partners.',
  },
  {
    src: '/images/clients/thrive-clothing.webp',
    category: 'clients',
    alt: 'Thrive Clothing — Frame Cipher client logo',
    caption: 'Thrive Clothing, e-commerce client of Frame Cipher',
    description: 'Official brand logo of Thrive Clothing, an apparel e-commerce client served by Frame Cipher.',
  },
  {
    src: '/images/clients/derma-ghor.webp',
    category: 'clients',
    alt: 'Derma Ghor — Frame Cipher client logo',
    caption: 'Derma Ghor, skincare e-commerce client of Frame Cipher',
    description: 'Official brand logo of Derma Ghor, a skincare e-commerce brand partnered with Frame Cipher.',
  },
  {
    src: '/images/clients/pixc-retouch.webp',
    category: 'clients',
    alt: 'Pixc Retouch — Frame Cipher client logo',
    caption: 'Pixc Retouch, photo retouching client of Frame Cipher',
    description: 'Official brand logo of Pixc Retouch, featured among Frame Cipher client partners.',
  },
  {
    src: '/images/clients/phone-fashion.webp',
    category: 'clients',
    alt: 'Phone Fashion — Frame Cipher client logo',
    caption: 'Phone Fashion, e-commerce client of Frame Cipher',
    description: 'Official brand logo of Phone Fashion, featured among Frame Cipher client partners.',
  },
  {
    src: '/images/clients/ibp-education.webp',
    category: 'clients',
    alt: 'IBP Education Limited — Frame Cipher client logo',
    caption: 'IBP Education Limited, education consultancy client of Frame Cipher',
    description: 'Official brand logo of IBP Education Limited, an education consultancy partner served by Frame Cipher.',
  },
  {
    src: '/images/clients/rpl-consultancy.webp',
    category: 'clients',
    alt: 'RPL Consultancy — Frame Cipher client logo',
    caption: 'RPL Consultancy, overseas education and visa consultancy client of Frame Cipher',
    description: 'Official brand logo of RPL Consultancy, a visa and education consultancy client served by Frame Cipher.',
  },
]

export function getImagesByCategory(category) {
  return IMAGE_SEO_CATALOG.filter((item) => item.category === category)
}

export function getImageSeoBySrc(src) {
  return IMAGE_SEO_CATALOG.find((item) => item.src === src) || null
}
