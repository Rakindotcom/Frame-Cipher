'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  User,
  Building2,
  Mail,
  Phone,
  RotateCcw,
} from 'lucide-react'

const budgetRanges = [
  { value: 'Under $500 (or under ৳60,000)', label: 'Under $500', sub: 'Under ৳60K' },
  { value: '$500 to $1,500 (৳60,000 – ৳1.8L)', label: '$500 – $1.5K', sub: '৳60K – ৳1.8L' },
  { value: '$1,500 to $5,000 (৳1.8L – ৳6L)', label: '$1.5K – $5K', sub: '৳1.8L – ৳6L' },
  { value: '$5,000 to $10,000', label: '$5K – $10K', sub: 'Growth scale' },
  { value: '$10,000+', label: '$10K+', sub: 'Enterprise' },
  { value: 'Not sure yet', label: 'Flexible', sub: 'Help me scope' },
]

const timelines = [
  { value: 'ASAP', label: 'ASAP' },
  { value: 'This month', label: 'This month' },
  { value: '1 to 3 months', label: '1–3 months' },
  { value: '3 months+', label: '3+ months' },
  { value: 'Not sure yet', label: 'Flexible' },
]

const QUICK_CATEGORIES = [
  { id: '360 Growth & Strategy', label: '360 Growth' },
  { id: 'Website Design & Development', label: 'Website & Web App' },
  { id: 'Search Engine Optimization (SEO)', label: 'SEO' },
  { id: 'Paid Advertising & Media Buying', label: 'Paid Ads' },
  { id: 'Content Writing & Copywriting', label: 'Content Writing' },
  { id: 'Studio Video & Audio Production', label: 'Studio & Video' },
  { id: 'Mobile & Software Development', label: 'App & Software' },
]

export const contactServiceGroups = [
  {
    category: '360 Growth & Strategy',
    items: [
      '360 Growth Marketing Retainer',
      'Brand Strategy & Positioning',
      'Growth & Technical Marketing Audit',
    ],
  },
  {
    category: 'Website Design & Development',
    items: [
      'Business Website Development',
      'E-commerce Website (Shopify / WooCommerce)',
      'High-Converting Landing Page Design',
      'Custom Web App (Next.js / React / Full-Stack)',
      'UI/UX Design & Prototyping',
      'Website Redesign & Speed Optimization',
      'Website Maintenance & Retainer Support',
    ],
  },
  {
    category: 'Mobile & Software Development',
    items: [
      'Android & iOS Mobile App Development',
      'Cross-Platform App Development (Flutter / React Native)',
      'Custom Business Software & CRM Development',
      'SaaS Application & MVP Development',
      'API Development & Integration',
    ],
  },
  {
    category: 'Search Engine Optimization (SEO)',
    items: [
      'Complete SEO Strategy & Monthly Retainer',
      'Local SEO Dhaka & Google Maps Optimization',
      'Technical SEO Audit & Speed Fixes',
      'On-Page SEO & Keyword Architecture',
      'Link Building & High-Authority Digital PR',
      'E-commerce SEO (Shopify / Catalog)',
      'AI Search Optimization (AEO / GEO / Perplexity)',
      'Google Penalty Recovery Services',
    ],
  },
  {
    category: 'Paid Advertising & Media Buying',
    items: [
      'Meta Ads (Facebook & Instagram Advertising)',
      'Google Search, Display & Performance Max Ads',
      'YouTube Video Advertising',
      'TikTok Ads & Viral Campaigns',
      'LinkedIn B2B Lead Generation Ads',
      'Cross-Platform Retargeting & Tracking Setup',
      'Paid Ads Account & Performance Audit',
    ],
  },
  {
    category: 'Social Media Management',
    items: [
      'Full Social Media Management (FB, IG, LinkedIn)',
      'TikTok & Short-Form Video Channel Management',
      'YouTube Channel Management & Optimization',
      'Monthly Content Strategy & Editorial Calendar',
      'Community Management & Customer Engagement',
    ],
  },
  {
    category: 'Content Writing & Copywriting',
    items: [
      'SEO Blog Writing & Content Marketing',
      'High-Converting Website Copywriting',
      'Sales Copywriting & Landing Page Copy',
      'Ad Copywriting & Performance Creatives',
      'Email Marketing Campaigns & Newsletters',
    ],
  },
  {
    category: 'Content Creation & Creative Design',
    items: [
      'Brand Identity, Guidelines & Logo Design',
      'Graphic Design & Marketing Collaterals',
      'Short-Form Video (Reels / TikTok / Shorts)',
      'Motion Graphics & 2D/3D Animation',
      'Commercial Photography & Creative Direction',
    ],
  },
  {
    category: 'Studio Video & Audio Production',
    items: [
      'Corporate Video & Company Profile Shoots',
      'Commercial Video & TVC Production',
      'Promotional Video & Brand Films',
      'Multi-Camera Live Streaming Services',
      'Event Videography & Conference Coverage',
      'Podcast Recording Studio & Episode Production',
      'Commercial Product Photography Studio',
      'Professional Video Editing & Color Grading Suite',
      'Voice Over Recording & Sound Engineering Studio',
      'Green Screen Studio & Chroma Keying',
      'Studio Space Rental (Dhaka ECB Chattar)',
    ],
  },
  {
    category: 'Other / Custom Inquiries',
    items: ['Other / Custom Scope Discussion'],
  },
]

function IconField({ icon: Icon, label, name, value, onChange, type = 'text', required = false, placeholder = '' }) {
  return (
    <div className="w-full min-w-0">
      <label className="mb-2 block text-sm font-medium text-white" htmlFor={name}>
        {label} {required && <span className="text-purple-600">*</span>}
      </label>
      <div className="relative">
        <Icon
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
        />
        <input
          id={name}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder}
          className="min-h-[48px] h-12 w-full rounded-xl border border-white/[0.12] bg-[#18181B] pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 transition-colors duration-200 focus:border-purple-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-600/50"
        />
      </div>
    </div>
  )
}

export default function ContactBriefForm() {
  const [selectedCategory, setSelectedCategory] = useState(QUICK_CATEGORIES[0].id)
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    serviceNeeded: contactServiceGroups[0].items[0],
    budgetRange: 'Not sure yet',
    timeline: 'Not sure yet',
    details: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    })
  }

  const handleQuickCategory = (catId) => {
    setSelectedCategory(catId)
    const group = contactServiceGroups.find((g) => g.category === catId)
    if (group && group.items[0]) {
      setFormData((prev) => ({ ...prev, serviceNeeded: group.items[0] }))
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          service: formData.serviceNeeded,
          budget: formData.budgetRange,
          timeline: formData.timeline,
          details: formData.details,
        }),
      })
      if (!res.ok) {
        throw new Error('Could not record your brief.')
      }

      setSubmitStatus('success')
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        serviceNeeded: contactServiceGroups[0].items[0],
        budgetRange: 'Not sure yet',
        timeline: 'Not sure yet',
        details: '',
      })
    } catch (error) {
      console.error('Error submitting form:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="w-full min-w-0 max-w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] p-6 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
      <div className="mb-7 border-b border-white/[0.08] pb-6">
        <h2 className="font-heading text-2xl font-medium leading-[1.1] tracking-tight text-white sm:text-3xl">
          Start Your Project Brief
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">
          Pick your focus area, rough budget, and goals — takes less than 90 seconds.
        </p>
      </div>

      <div aria-live="polite">
        {submitStatus === 'success' && (
          <div className="mb-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              <div>
                <p className="font-heading text-base font-medium text-white">
                  Project brief received
                </p>
                <p className="mt-1 text-sm leading-relaxed text-emerald-200/90">
                  Thank you — our engineering and growth leads will review your brief and reply within 1 business day.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSubmitStatus(null)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-4 text-xs font-medium text-white transition-colors duration-200 hover:border-white/[0.28] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Send another brief</span>
            </button>
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
            <span>
              The form could not be submitted right now. Please message us directly on WhatsApp or email us instead.
            </span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-7">
        {/* Step 1: Service Focus */}
        <div className="space-y-3.5">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-purple-600 tabular-nums">01</span>
            <h3 className="font-heading text-base font-medium text-white">
              What are you looking to build or grow?
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {QUICK_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleQuickCategory(cat.id)}
                  className={`min-h-[40px] rounded-full border px-4 text-xs font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                    active
                      ? 'border-purple-600 bg-purple-600 text-white'
                      : 'border-white/[0.1] bg-[#18181B] text-zinc-300 hover:border-white/[0.22] hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>

          <div className="relative">
            <label htmlFor="serviceNeeded" className="sr-only">
              Specific Service Needed
            </label>
            <select
              id="serviceNeeded"
              name="serviceNeeded"
              value={formData.serviceNeeded}
              onChange={handleChange}
              className="min-h-[48px] h-12 w-full appearance-none truncate rounded-xl border border-white/[0.12] bg-[#18181B] px-4 pr-10 text-sm font-medium text-white transition-colors duration-200 focus:border-purple-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-600/50 cursor-pointer"
            >
              {contactServiceGroups.map((grp) => (
                <optgroup
                  key={grp.category}
                  label={grp.category}
                  className="bg-[#121214] text-xs font-semibold text-purple-400"
                >
                  {grp.items.map((item) => (
                    <option key={item} value={item} className="bg-[#18181B] py-1.5 font-normal text-white">
                      {item}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
            />
          </div>
        </div>

        {/* Step 2: Budget & Timeline Pills */}
        <div className="space-y-5 border-t border-white/[0.08] pt-6">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-purple-600 tabular-nums">02</span>
            <h3 className="font-heading text-base font-medium text-white">
              Budget &amp; Timeline
            </h3>
          </div>

          <div>
            <span className="mb-2.5 block text-xs font-medium text-zinc-400">
              Estimated budget range
            </span>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {budgetRanges.map((b) => {
                const active = formData.budgetRange === b.value
                return (
                  <button
                    key={b.value}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, budgetRange: b.value }))}
                    className={`min-h-[54px] rounded-xl border px-3.5 py-2.5 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                      active
                        ? 'border-purple-600 bg-purple-600/15 text-white'
                        : 'border-white/[0.08] bg-[#18181B] text-zinc-300 hover:border-white/[0.2]'
                    }`}
                  >
                    <span className="block font-heading text-sm font-medium text-white tabular-nums">
                      {b.label}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-zinc-400">{b.sub}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <span className="mb-2.5 block text-xs font-medium text-zinc-400">
              Target timeline
            </span>
            <div className="flex flex-wrap gap-2">
              {timelines.map((t) => {
                const active = formData.timeline === t.value
                return (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, timeline: t.value }))}
                    className={`min-h-[40px] rounded-full border px-4 text-xs font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                      active
                        ? 'border-purple-600 bg-purple-600 text-white'
                        : 'border-white/[0.08] bg-[#18181B] text-zinc-300 hover:border-white/[0.2] hover:text-white'
                    }`}
                  >
                    {t.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Step 3: Your Details & Brief */}
        <div className="space-y-5 border-t border-white/[0.08] pt-6">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-purple-600 tabular-nums">03</span>
            <h3 className="font-heading text-base font-medium text-white">
              Your Contact Details &amp; Goals
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <IconField
              icon={User}
              label="Your Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="e.g. Alex Rahman"
            />
            <IconField
              icon={Building2}
              label="Company / Brand"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="e.g. Apex Global"
            />
            <IconField
              icon={Mail}
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
            />
            <IconField
              icon={Phone}
              label="Phone / WhatsApp"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="+880 1700-000000"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white" htmlFor="details">
              Project Overview &amp; Objectives <span className="text-purple-600">*</span>
            </label>
            <textarea
              id="details"
              name="details"
              value={formData.details}
              onChange={handleChange}
              required
              rows={4}
              className="w-full resize-y rounded-xl border border-white/[0.12] bg-[#18181B] p-4 text-sm leading-relaxed text-white placeholder:text-zinc-500 transition-colors duration-200 focus:border-purple-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-600/50"
              placeholder="Share your website URL (if any), key goals, and what success looks like in the next 90 days."
            />
          </div>
        </div>

        {/* Submit */}
        <div className="space-y-3 pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-purple-600 px-8 text-sm font-semibold text-white transition-colors duration-200 hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#121214]"
          >
            <span>{isSubmitting ? 'Submitting Brief...' : 'Submit Project Brief'}</span>
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
          </button>

          <p className="text-center text-xs leading-relaxed text-zinc-400">
            By submitting, you agree to our{' '}
            <Link href="/privacy" className="text-zinc-200 underline decoration-purple-600/60 underline-offset-4 hover:text-white">
              Privacy Policy
            </Link>{' '}
            and{' '}
            <Link href="/terms" className="text-zinc-200 underline decoration-purple-600/60 underline-offset-4 hover:text-white">
              Terms &amp; Conditions
            </Link>
            . Zero spam, zero data selling.
          </p>
        </div>
      </form>
    </div>
  )
}
