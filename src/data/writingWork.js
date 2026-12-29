/**
 * Canonical Writing Portfolio Database for Frame Cipher.
 *
 * Real delivered samples from two client archives:
 *  - Video script samples (Google Sheets index)      -> videoScriptSamples
 *  - Content writing samples (Perves Drive archive)  -> contentWritingSamples
 *
 * Every entry links to a publicly viewable Google Doc so visitors can read the
 * actual work rather than a marketing summary.
 */

const doc = (id) => `https://docs.google.com/document/d/${id}/edit`

export const WRITING_ARCHIVE = {
  videoScripts:
    'https://docs.google.com/spreadsheets/d/1f9-75aR1mWrcEVkKP5CU7JtdQiEbAsIKRlXdybyU5Y4/edit',
  contentWriting:
    'https://drive.google.com/drive/folders/16GbMEgPjttm-DMNeI55fINNl-kYjIdDP',
}

/**
 * Video / motion / ad script samples.
 * category: Product Video | Brand Film | Motion & Ads | Documentary & YouTube |
 *           Shorts | Voiceover | Real Estate
 */
export const videoScriptSamples = [
  {
    title: 'SEO Video Gen + Ecommerce Script',
    category: 'Motion & Ads',
    client: 'E-commerce growth campaign',
    url: doc('1hAILmm8u80BVCFjIcHIsL_JY4BTUF81_7qor0fEntrk'),
  },
  {
    title: 'Facebook Ads & SEO Motion Video Script',
    category: 'Motion & Ads',
    client: 'Paid social + search',
    url: doc('17sRPCBJNnnHdVF769XLJVAMcTeP45TXPU4zK1Biwt2Y'),
  },
  {
    title: 'Motion Video Scripts',
    category: 'Motion & Ads',
    client: 'Website & editing service',
    url: doc('1d24Y3r-W_KiKBnXEAcFNF49pNJiy_jRngP_Q64qH4A0'),
  },
  {
    title: 'Motion Video Script: Video Editing Service',
    category: 'Motion & Ads',
    client: 'Video editing service',
    url: doc('1zQEuORlBC3IbScgP0GsqqmcHLq--E8955Fw9-f5OJY8'),
  },
  {
    title: 'Video Editing Motion Graphics Script',
    category: 'Motion & Ads',
    client: 'Motion graphics service',
    url: doc('1GEXXzZ2mYgwLr3fWcHc0pP4v3W_UFXytRYvA2GSefD4'),
  },
  {
    title: 'Medivila Product Video Script 1',
    category: 'Product Video',
    client: 'Medivila',
    url: doc('1WwB-OxKPQEunObmqZsLrqZDIvSQg1Fp9oV76wofwjxc'),
  },
  {
    title: 'Medivila Product Video Script 2',
    category: 'Product Video',
    client: 'Medivila',
    url: doc('1BJZvNkn8G0TF62PpJBXna4UhI1rlO9M6_SxUXFwVCf8'),
  },
  {
    title: 'Jarixo Massager Video Script',
    category: 'Product Video',
    client: 'Jarixo',
    url: doc('174QWhk13sDn1qctBZU7PEcyoy3csk-EnJsIu2gWGR2U'),
  },
  {
    title: "Jarixo Massager's Video Script 2",
    category: 'Product Video',
    client: 'Jarixo',
    url: doc('194JQ7r5KV975dI-xBzcuPYZTc1Z_J9MHUpU1aKoXQBQ'),
  },
  {
    title: 'Baby Bouncer Video Script',
    category: 'Product Video',
    client: 'Baby & kids retail',
    url: doc('1Je89AlZrdoyiQgNcdG5u3bf_85X8yfc4cwT4sRbuGus'),
  },
  {
    title: 'Baby Potty Seat Video Script',
    category: 'Product Video',
    client: 'Baby & kids retail',
    url: doc('1jAT9iNbBgfl0hHe5ASVjGqj1Gt_yASvgCUxG3kIT9EY'),
  },
  {
    title: 'Massage Gun & Deep Tissue Massage Gun Video Script',
    category: 'Product Video',
    client: 'Wellness product',
    url: doc('1d_rNgM6Cr6j-WmWYOciuRfAtFjY59NYgb0vASw77QRA'),
  },
  {
    title: 'Montessori Educational Target Sports Video Script',
    category: 'Product Video',
    client: 'Educational toys',
    url: doc('1dXJwS1_rtI16mkd-ux70NECj7D57dKXm8TbRoCPbk44'),
  },
  {
    title: 'Tent Play House Small & Large Video Script',
    category: 'Product Video',
    client: 'Kids toys',
    url: doc('1sbeMqw3QCj5ZUlMGYgfU1kcIg_AnV4yQOWPlhsvRYUo'),
  },
  {
    title: 'নড়াইল সুইটস: Video Script (1 min)',
    category: 'Brand Film',
    client: 'নড়াইল সুইটস',
    url: doc('15vVzF0XjSdvjqP6G81TSzEqg-FJzEDem52NWGEQRK9k'),
  },
  {
    title: 'Happy Tours & Travels Video Script',
    category: 'Brand Film',
    client: 'Happy Tours & Travels',
    url: doc('1A66MXAp8SFvNd-UkyUYHvxGEAHMwq0JurS4akX7YDmk'),
  },
  {
    title: 'Serbia Campaign Video Script: Happy Tours & Travels',
    category: 'Brand Film',
    client: 'Happy Tours & Travels',
    url: doc('1DgilUqCPwWogQT7xv-AYT84CcMldos136rwu1KTlFYE'),
  },
  {
    title: 'Health Visa Video Script: Green Way Visa & Travels',
    category: 'Brand Film',
    client: 'Green Way Visa & Travels',
    url: doc('1K5wchP1liElzr-vfQgrzx93tiIe7YBqNgehVX0vg-G4'),
  },
  {
    title: 'Local Boys Video Script',
    category: 'Brand Film',
    client: 'Local Boys',
    url: doc('1Uio4lS9YY5ZGIg8BHrglsmAHAaA1wUFXe8YLKIQDdio'),
  },
  {
    title: 'RMS Direction Documentary YouTube Video Scripts',
    category: 'Documentary & YouTube',
    client: 'RMS Direction',
    url: doc('1vc2W12_42wOMJGDqrKN-2ca-u8bB-_CCqCxFjF3EREc'),
  },
  {
    title: 'RMS Direction Shorts Video Scripts',
    category: 'Shorts',
    client: 'RMS Direction',
    url: doc('1XO6MAcSQRcz4Ni-7q48wwY5Mt2jWTgRfHnMhTtfRSA8'),
  },
  {
    title: 'Server Side Tracking Explainer Video Script',
    category: 'Motion & Ads',
    client: 'Analytics / tracking setup',
    url: doc('1WH-MIguzsu-QF7a7yBxS4y3djZMFo-gZ1GzkNXDT0TY'),
  },
  {
    title: 'Property Video Script: Elegant Properties',
    category: 'Real Estate',
    client: 'Elegant Properties',
    url: doc('1VwmM6SnQzYpHdGpEBaEEYd5fwPsIgTMpBBdOkQ4GqYA'),
  },
  {
    title: 'Property Video Script: Elegant Properties (Part 2)',
    category: 'Real Estate',
    client: 'Elegant Properties',
    url: doc('1EmMpMISPxf4emJr4LjgOVQpsd4_5fdOeF5Ks-PeyRhM'),
  },
  {
    title: 'Voice-Over Script: Graphic Design Promo',
    category: 'Voiceover',
    client: 'Riha WebTech',
    url: doc('1wdkffbC0LThxsJJhqiEyPNJuoaPer3b5IIs7iO1iYTQ'),
  },
]

/**
 * Content writing samples (blogs, website copy, product copy, ad/social copy,
 * landing pages and content strategy).
 * category: Blog & Guides | Service & Website Content | Product & E-commerce Copy |
 *           Ad & Social Copy | Landing Page Copy | Content Strategy
 */
export const contentWritingSamples = [
  // Blog & guides
  {
    title: 'How to Remove Wrinkles from Clothes in Photoshop: Step-by-Step Guide',
    category: 'Blog & Guides',
    client: 'PixcRetouch',
    url: doc('1vUoiQU41y_J9A0xL0VCfj0-ZMJArDhtTtxFlMeVT864'),
  },
  {
    title: 'Best Background Colors for E-commerce Product Photos',
    category: 'Blog & Guides',
    client: 'PixcRetouch',
    url: doc('1OvXvzUQC0E2-a8NyvIDgq6r9Byus7dyIyPCqQ4vwr9k'),
  },
  {
    title: 'How to Fix Blurry and Out-of-Focus Photos in Photoshop',
    category: 'Blog & Guides',
    client: 'PixcRetouch',
    url: doc('17wFrkuXeiva2jEkGtAwGJIf8R1wzeileGKPwdYImJQs'),
  },
  {
    title: 'Color Correction and Color Grading in Photoshop: Complete Guide',
    category: 'Blog & Guides',
    client: 'PixcRetouch',
    url: doc('1eI1MvzqXL0HI-DGFR7wesG3aUQC6Te288VCA0q45aFE'),
  },
  {
    title: 'How to Replace Skies in Real Estate Photos',
    category: 'Blog & Guides',
    client: 'PixcRetouch',
    url: doc('1mbkPD5vS6IXc__DCNzKUZ0OK6_6bwjEKDDkFvlc20yA'),
  },
  {
    title: 'Top 10 Newborn Retouching Mistakes & How to Avoid Them',
    category: 'Blog & Guides',
    client: 'PixcRetouch',
    url: doc('1bNHVA_OvXtyKlAKN5DU4c1Ifg2c5aiweoBzN68YgDcs'),
  },
  {
    title: 'Visual Search Engine Optimization: E-commerce Visual SEO Guide',
    category: 'Blog & Guides',
    client: 'PixcRetouch',
    url: doc('1z_2trPSYtoXyjHYApDRD6R_LERRLRbbotPbujA0f-Es'),
  },
  {
    title: 'Best Email Hosting for Small Business',
    category: 'Blog & Guides',
    client: 'Riha WebTech',
    url: doc('1V-ON_uSpS7c_191C3rDlaKoXt27lu5RagUgYkM6G3-M'),
  },
  {
    title: 'E-E-A-T vs. LLMs: The New Battle for Authority in the Age of AI',
    category: 'Blog & Guides',
    client: 'Riha WebTech',
    url: doc('1BoyjwdZDrA2ItXO8uL9YGUmbZEfdr6kTQhKSN4CMcCI'),
  },
  {
    title: 'How to Add Schema Markup to WordPress Without a Plugin',
    category: 'Blog & Guides',
    client: 'Riha WebTech',
    url: doc('1_aQaX2HX-HInA7T5tDi5y5X1ACJwO9RKubYBUovPw3g'),
  },
  {
    title: 'How to Install WordPress on Hostinger: Step-by-Step Guide',
    category: 'Blog & Guides',
    client: 'Riha WebTech',
    url: doc('1v8MvrwxtEyJsPmKIoV-zTyD2cv2BGy6FlXJ8RQ5_l2I'),
  },

  // Service & website content
  {
    title: 'PixcRetouch Home Page Copy',
    category: 'Service & Website Content',
    client: 'PixcRetouch',
    url: doc('1142tV082xF51uCmyRDjKyaBRjM_WkAIMwo1h9GE8xcI'),
  },
  {
    title: 'On-Page SEO Service Content',
    category: 'Service & Website Content',
    client: 'Riha WebTech',
    url: doc('1KGoSD9Cj7HAHgzvnUjccBAcf6U2VVWKH6UwhDkj93KA'),
  },
  {
    title: 'Smart Phone Repair Service Page Copy',
    category: 'Service & Website Content',
    client: 'Phone Fashion Fix',
    url: doc('1ixIBa_XnO67CIaS_gUpqM9NjeaKQVjED0EfIkN36n3U'),
  },
  {
    title: 'Ecommerce Photo Editing Services: Product Copy',
    category: 'Service & Website Content',
    client: 'PixcRetouch',
    url: doc('10LmByxDD4ph-R-dcW_cKORbh55_GglBGGYpKLzEw1_w'),
  },
  {
    title: 'AI Photo Re-editing Services: Product Copy',
    category: 'Service & Website Content',
    client: 'PixcRetouch',
    url: doc('1xE1CNPuCZ7xXdpnUoK1RuRnXWWrusex1iG6NE3cb6fM'),
  },
  {
    title: 'Hat & Bag Photo Editing Service Copy',
    category: 'Service & Website Content',
    client: 'PixcRetouch',
    url: doc('1Lnhfje9RvqGjnypvp0n_uvOKYSQ6AGfflCu_IZHTqfI'),
  },
  {
    title: 'Eyeglass Photo Editing Service Copy',
    category: 'Service & Website Content',
    client: 'PixcRetouch',
    url: doc('1J1TrKPmKq0lUkzwRqc-yRROFH86BEYAMG4GcuAuQGm0'),
  },

  // Product & e-commerce copy
  {
    title: 'Medical Equipment Product Ad Copy',
    category: 'Product & E-commerce Copy',
    client: 'Medivila',
    url: doc('1ryLKM2Hp_A9R-4my08iIKafzs9_Q1YEO1J_SiHOgy04'),
  },
  {
    title: 'Massage Gun & Wellness Product Copy',
    category: 'Product & E-commerce Copy',
    client: 'Medivila',
    url: doc('1GQ433_KBy6UDs59J4pLAgKfeMaie_eiaUX-Ni8SwCes'),
  },
  {
    title: 'Baby Bouncer Multi-Format Product Copy',
    category: 'Product & E-commerce Copy',
    client: 'Baby & Kids Retail',
    url: doc('1Bc1Mc4fH0SZUgmqHdoldcJTorrGmwkXTJ37ZiufgzcY'),
  },
  {
    title: 'Pharmacity Healthcare Product Copy',
    category: 'Product & E-commerce Copy',
    client: 'Pharmacity',
    url: doc('1RFZeDyMbbV0KYWo_wq89TO3di2fkSu76OZhA_jqdovA'),
  },
  {
    title: 'Baby Potty Seat Product Ad Copy',
    category: 'Product & E-commerce Copy',
    client: 'Baby & Kids Retail',
    url: doc('1SNMcAEpLnyo7AJHTr0vtgR063IiKqNZjXYRnJJzZCKE'),
  },

  // Ad & social copy
  {
    title: 'Beauty Brand Targeted Ads Copy Design',
    category: 'Ad & Social Copy',
    client: 'Riha WebTech',
    url: '/writing-samples/beauty-brand-targeted-ads-copy-design',
  },
  {
    title: 'SEO Packages, Visual & Link Building Ad Copy',
    category: 'Ad & Social Copy',
    client: 'Riha WebTech',
    url: doc('1048vmm3se1MgWR1kclTB-gkX7F3UUtgufAdxkRM99kA'),
  },
  {
    title: 'Server-Side Tracking Social Ad Copy',
    category: 'Ad & Social Copy',
    client: 'Analytics & Tracking',
    url: doc('19gcQyJZ5Ioa9_Et69OdFm69N39JbDVUfiOYu9FEeSHU'),
  },
  {
    title: 'Globally Targeted Graphic Design Promotion Copy',
    category: 'Ad & Social Copy',
    client: 'Global Design Campaign',
    url: doc('1b3mquF_2cJAOq0mB91wPtE3y5-uhteknUZGyHSF_A7c'),
  },
  {
    title: 'Packaging & Design Package Ad Copy',
    category: 'Ad & Social Copy',
    client: 'Brand & Packaging',
    url: doc('1cx8EXdFp5A_xtHKHRacTfKZqBQF9BtOfaczkcgcGrXg'),
  },
  {
    title: 'Video Editing Service Social Ad Copy',
    category: 'Ad & Social Copy',
    client: 'Riha WebTech',
    url: doc('1JPA5fxEcZhTfeXpTk4lq41JhSbIE_NuXhbe6bgOjZbM'),
  },
  {
    title: 'Digital Marketing & Facebook Growth Ad Copy',
    category: 'Ad & Social Copy',
    client: 'Riha WebTech',
    url: doc('1WUfRzhLkh2ZPey3W3AHvmq2UzlhIeHNPhC5gR6P09tQ'),
  },
  {
    title: 'Riha WebTech Social Media Ad Copy',
    category: 'Ad & Social Copy',
    client: 'Riha WebTech',
    url: doc('1SYr7l4SV8YvLwhTfq5mjZPXOQSj3UM-ux4PI98Da3Oo'),
  },
  {
    title: 'Visa & Travel Agency Brand Taglines',
    category: 'Ad & Social Copy',
    client: 'Visa & Travel Agency',
    url: doc('1SoLJ3Vi75pDMvx7Uwj7rrbH-NSK5m-2YXOfRh_Pfjmk'),
  },
  {
    title: 'Happy Tours & Travels Campaign Ad Copy',
    category: 'Ad & Social Copy',
    client: 'Happy Tours & Travels',
    url: doc('11lqtZzjDbz7Zl5DpnlbKx6Q6wlyP24kLwBU-R5wvYzY'),
  },
  {
    title: 'TikTok Ads Copy',
    category: 'Ad & Social Copy',
    client: 'Riha WebTech',
    url: doc('1ql3N7R6VcYHoFXuzF3xelxg31i5MPJWIQ7i6ZAIr7Ns'),
  },

  // Landing page copy
  {
    title: 'Jarixo Product Page Layout Guide',
    category: 'Landing Page Copy',
    client: 'Jarixo',
    url: doc('119EsHkJTCmfZYgzJ0AfP-hO3Yv5R5NxfAbQ1QueA3qw'),
  },
  {
    title: 'Product Page SEO & CRO Copy',
    category: 'Landing Page Copy',
    client: 'Jarixo',
    url: doc('1asjcCffIUBxxwMqDI6zNDDAT6EbdEZ_HkSM1C90Wkrk'),
  },

  // Content strategy
  {
    title: 'Tuition Finder: Complete Content Planning & Funnel Map',
    category: 'Content Strategy',
    client: 'Tuition Finder',
    url: '/writing-samples/tuition-finder-complete-content-planning-funnel-map',
  },
  {
    title: 'Tuition Finder: Full SEO & Content Strategy Report',
    category: 'Content Strategy',
    client: 'Tuition Finder',
    url: '/writing-samples/tuition-finder-full-seo-content-strategy-report',
  },
  {
    title: 'Jarixo: Complete Ecommerce Topical Map',
    category: 'Content Strategy',
    client: 'Jarixo',
    url: '/writing-samples/jarixo-complete-ecommerce-topical-map',
  },
  {
    title: 'Jarixo: Production-Ready Content Briefs',
    category: 'Content Strategy',
    client: 'Jarixo',
    url: '/writing-samples/jarixo-production-ready-content-briefs',
  },
  {
    title: 'Jarixo: Ecommerce Product Content Briefs',
    category: 'Content Strategy',
    client: 'Jarixo',
    url: '/writing-samples/jarixo-ecommerce-product-content-briefs',
  },
  {
    title: 'Jarixo: Keyword & Search Intent Research',
    category: 'Content Strategy',
    client: 'Jarixo',
    url: '/writing-samples/jarixo-keyword-search-intent-research',
  },
  {
    title: 'Jarixo: Editorial & Content Guidelines',
    category: 'Content Strategy',
    client: 'Jarixo',
    url: '/writing-samples/jarixo-editorial-content-guidelines',
  },
  {
    title: 'Framecipher: Website Service Page Content Architecture',
    category: 'Content Strategy',
    client: 'Framecipher',
    url: '/writing-samples/framecipher-website-service-page-content-architecture',
  },
  {
    title: 'Framecipher: Internal Linking Architecture Guide',
    category: 'Content Strategy',
    client: 'Framecipher',
    url: '/writing-samples/framecipher-internal-linking-architecture-guide',
  },
  {
    title: 'Monthly Blog Content Plan',
    category: 'Content Strategy',
    client: 'PixcRetouch',
    url: doc('1TQc11SAe6YLigtVUqH-_VIp-wPdjAgyXzPFx73a1rls'),
  },
]

export function slugifyWritingSample(title = '') {
  return String(title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export const CATEGORY_SERVICE_ROUTE = {
  'Blog & Guides': {
    href: '/services/content-writing/seo-blog-writing',
    label: 'SEO & Blog Writing',
  },
  'Service & Website Content': {
    href: '/services/content-writing/website-content',
    label: 'Website Content Writing',
  },
  'Product & E-commerce Copy': {
    href: '/services/content-writing/product-descriptions',
    label: 'Product Description Writing',
  },
  'Landing Page Copy': {
    href: '/services/content-writing/landing-page-copy',
    label: 'Landing Page Copywriting',
  },
  'Ad & Social Copy': {
    href: '/services/content-writing/sales-copywriting',
    label: 'Sales Copywriting',
  },
  'Content Strategy': {
    href: '/services/content-writing/content-strategy',
    label: 'Content Strategy',
  },
}

export const featuredContentWritingSamples = [
  contentWritingSamples.find((s) => s.title === 'E-E-A-T vs. LLMs: The New Battle for Authority in the Age of AI'),
  contentWritingSamples.find((s) => s.title === 'Best Email Hosting for Small Business'),
  contentWritingSamples.find((s) => s.title === 'PixcRetouch Home Page Copy'),
  contentWritingSamples.find((s) => s.title === 'On-Page SEO Service Content'),
  contentWritingSamples.find((s) => s.title === 'Product Page SEO & CRO Copy'),
  contentWritingSamples.find((s) => s.title === 'Medical Equipment Product Ad Copy'),
  contentWritingSamples.find((s) => s.title === 'Beauty Brand Targeted Ads Copy Design'),
  contentWritingSamples.find((s) => s.title === 'Tuition Finder: Complete Content Planning & Funnel Map'),
  contentWritingSamples.find((s) => s.title === 'Jarixo: Complete Ecommerce Topical Map'),
].filter(Boolean)

export function filterWritingSamples(samples, categories = null) {
  if (!categories || categories.length === 0) return samples
  return samples.filter((sample) => categories.includes(sample.category))
}
