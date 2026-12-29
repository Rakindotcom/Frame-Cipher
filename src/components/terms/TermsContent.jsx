import React from 'react'
import Link from 'next/link'
import { FileText, ArrowRight, Check, Mail, Globe, MapPin } from 'lucide-react'
import { contact, siteUrl } from '../../data/agency'

function LegalSection({ id, number, title, children }) {
  return (
    <section
      id={id}
      className="scroll-mt-28 rounded-2xl border border-white/[0.08] bg-[#121214] p-5 sm:p-7 transition-colors duration-200 hover:border-white/[0.14]"
    >
      <div className="mb-4 flex flex-wrap items-center gap-2.5 border-b border-white/[0.08] pb-3.5">
        <span className="font-mono text-xs font-semibold text-purple-600 tabular-nums">
          {number}
        </span>
        <h2 className="font-heading text-lg font-medium leading-snug tracking-tight text-white sm:text-xl">
          {title}
        </h2>
      </div>
      <div className="space-y-3.5 text-sm leading-relaxed text-zinc-300 sm:text-[15px] [&_a]:font-medium [&_a]:text-white [&_a]:underline [&_a]:decoration-purple-600/60 [&_a]:underline-offset-4 hover:[&_a]:text-purple-400">
        {children}
      </div>
    </section>
  )
}

function SubHeading({ children }) {
  return (
    <h3 className="pt-1.5 font-heading text-base font-medium leading-snug tracking-tight text-white">
      {children}
    </h3>
  )
}

function Checklist({ items }) {
  return (
    <ul className="space-y-2.5 pt-1">
      {items.map((item, index) => (
        <li
          key={`${item.slice(0, 20)}-${index}`}
          className="flex items-start gap-3 text-sm leading-relaxed text-zinc-200 sm:text-base"
        >
          <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

const tableOfContents = [
  { id: 'agreement', number: '01', title: 'Agreement to Terms' },
  { id: 'services', number: '02', title: 'Services Description' },
  { id: 'use', number: '03', title: 'Permitted Website Use' },
  { id: 'calculators', number: '04', title: 'Free Tools & Calculators' },
  { id: 'submissions', number: '05', title: 'Project Inquiries' },
  { id: 'ip', number: '06', title: 'Intellectual Property' },
  { id: 'warranties', number: '07', title: 'Warranties & Disclaimers' },
  { id: 'liability', number: '08', title: 'Limitation of Liability' },
  { id: 'agreements', number: '09', title: 'Client Service Agreements' },
  { id: 'law', number: '10', title: 'Governing Law' },
  { id: 'changes', number: '11', title: 'Changes to Terms' },
  { id: 'contact', number: '12', title: 'Contact Information' },
]

export default function TermsContent() {
  return (
    <section className="px-4 py-14 text-white sm:px-6 md:px-8 md:py-20">
      <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[280px_1fr] lg:gap-10">
        {/* Sticky Document Index Sidebar */}
        <aside className="sticky top-28 hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 lg:block">
          <div className="mb-4 flex items-center gap-2.5 border-b border-white/[0.08] pb-3.5">
            <FileText className="h-4 w-4 text-purple-600" strokeWidth={1.75} />
            <h2 className="font-heading text-sm font-medium text-white">Document Index</h2>
          </div>

          <nav aria-label="Terms table of contents">
            <ol className="space-y-1">
              {tableOfContents.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="flex min-h-[38px] items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm text-zinc-400 transition-colors duration-200 hover:bg-white/[0.04] hover:text-white"
                  >
                    <span className="font-mono text-xs text-purple-600 tabular-nums">
                      {item.number}
                    </span>
                    <span className="truncate">{item.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-6 space-y-3 border-t border-white/[0.08] pt-5">
            <p className="text-xs leading-relaxed text-zinc-400">
              Need a custom enterprise MSA or NDA?
            </p>
            <Link
              href="/contact"
              className="inline-flex min-h-[42px] w-full items-center justify-between rounded-full border border-white/[0.12] bg-white/[0.03] px-4 text-xs font-medium text-white transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600"
            >
              <span>Contact our team</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </aside>

        {/* Legal Sections Column */}
        <div className="space-y-6">
          <LegalSection id="agreement" number="01" title="Agreement to Terms">
            <p>
              By accessing or using the Frame Cipher website (<a href={siteUrl}>{siteUrl.replace(/^https?:\/\//, '')}</a>), submitting an inquiry, or using our free tools, you agree to be bound by these Terms &amp; Conditions. If you do not agree with any part of these terms, please discontinue use of the site.
            </p>
          </LegalSection>

          <LegalSection id="services" number="02" title="Services Description">
            <p>Frame Cipher provides integrated digital, creative, and technical growth services including:</p>
            <Checklist
              items={[
                'Website design, full-stack web development, e-commerce storefronts, and custom software / mobile apps',
                'Search Engine Optimization (SEO), technical audits, content writing, and conversion copywriting',
                'Paid advertising management (Meta Ads, Google Ads, TikTok Ads, LinkedIn, Amazon, and emerging channels)',
                'Social media management, brand identity systems, and graphic design',
                'Commercial video production, podcast recording, event coverage, post-production, and Dhaka studio rental',
                '360 marketing retainers and growth consulting',
              ]}
            />
          </LegalSection>

          <LegalSection id="use" number="03" title="Permitted Use of Website">
            <SubHeading>Acceptable Conduct</SubHeading>
            <p>You agree to use this website solely for lawful business and informational purposes. You agree not to:</p>
            <Checklist
              items={[
                'Violate any applicable local, national, or international laws or regulations',
                'Infringe upon Frame Cipher or third-party intellectual property rights',
                'Transmit malware, harmful code, or attempt unauthorized access to servers or admin endpoints',
                'Submit false, fraudulent, or misleading contact or booking information',
                'Use automated bots or scrapers to harvest content, client data, or proprietary calculators without permission',
              ]}
            />
          </LegalSection>

          <LegalSection id="calculators" number="04" title="Free Tools &amp; Advertising Calculators">
            <p>
              Our interactive advertising budget, ROAS, and unit-economics calculators (at{' '}
              <Link href="/calculators">/calculators</Link> and{' '}
              <Link href="/tools/ads-calculator">/tools/ads-calculator</Link>) are provided free for educational and media-planning purposes.
            </p>
            <Checklist
              items={[
                'All default CPM, CPC, CTR, CVR, and FX rates are editable planning assumptions, not platform guarantees.',
                'Generated forecasts and PDF reports are mathematical projections based on the inputs provided and do not constitute financial, legal, or guaranteed ROI advice.',
                'Actual advertising performance depends on product-market fit, creative quality, offer strength, auction competition, and landing page experience.',
              ]}
            />
          </LegalSection>

          <LegalSection id="submissions" number="05" title="Contact Form &amp; Project Inquiries">
            <p>When you submit a project brief or studio booking inquiry:</p>
            <Checklist
              items={[
                'You confirm that the contact and project information provided is accurate',
                'You consent to us processing your inquiry as described in our Privacy Policy',
                'You agree to receive follow-up communications regarding your request',
                'Submitting an inquiry does not create a binding client-agency contract until a written agreement is executed',
                'Frame Cipher reserves the right to decline any project inquiry at its discretion',
              ]}
            />
          </LegalSection>

          <LegalSection id="ip" number="06" title="Intellectual Property">
            <SubHeading>Website Content</SubHeading>
            <p>
              All original content on this website — including copy, design systems, graphics, logos, studio photography, videos, and custom calculator code — is the property of Frame Cipher and protected under applicable copyright and intellectual property laws. Reproduction or redistribution without written consent is prohibited.
            </p>

            <SubHeading>Client Portfolio &amp; Deliverables</SubHeading>
            <p>
              Case studies, websites, ad dashboards, and creative samples showcased on this site represent work delivered for clients. Final intellectual property ownership for paid engagements is governed strictly by each client&apos;s executed Service Agreement.
            </p>
          </LegalSection>

          <LegalSection id="warranties" number="07" title="Disclaimers &amp; Warranties">
            <p>
              This website and its free tools are provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis. To the fullest extent permitted by law, we disclaim implied warranties regarding:
            </p>
            <Checklist
              items={[
                'Uninterrupted, error-free, or latency-free website availability',
                'Fitness of free planning estimates or articles for a specific commercial outcome',
                'Third-party platform policy, pricing, or algorithm changes (e.g. Meta, Google, TikTok, OpenAI)',
              ]}
            />
          </LegalSection>

          <LegalSection id="liability" number="08" title="Limitation of Liability">
            <p>
              To the maximum extent permitted by law, Frame Cipher shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of this website, reliance on free calculator estimates, temporary service interruptions, or third-party links.
            </p>
          </LegalSection>

          <LegalSection id="agreements" number="09" title="Client Service Agreements">
            <p>
              All paid engagements — including deliverables, milestone schedules, revision scopes, payment terms, confidentiality (NDA), and IP transfer — are governed by a separate, signed Service Agreement or Statement of Work (SOW). Where a signed client contract conflicts with these general website terms, the signed contract prevails.
            </p>
          </LegalSection>

          <LegalSection id="law" number="10" title="Governing Law">
            <p>
              These Terms &amp; Conditions are governed by and construed in accordance with the laws of Bangladesh, without regard to conflict-of-law principles. Any disputes arising under these website terms are subject to the jurisdiction of the courts of Dhaka, Bangladesh.
            </p>
          </LegalSection>

          <LegalSection id="changes" number="11" title="Changes to These Terms">
            <p>
              We may update these Terms &amp; Conditions periodically to reflect new services, tools, or legal requirements. Updates take effect when posted on this page with a revised &quot;Last updated&quot; date.
            </p>
          </LegalSection>

          <LegalSection id="contact" number="12" title="Contact Information">
            <p>For questions regarding these Terms &amp; Conditions or custom enterprise agreements, contact us at:</p>
            <div className="mt-4 grid gap-3 rounded-xl border border-white/[0.08] bg-[#18181B] p-5 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" />
                <div className="min-w-0">
                  <span className="block text-xs text-zinc-400">Email</span>
                  <a href={`mailto:${contact.email}`} className="mt-0.5 block truncate text-sm text-white">
                    {contact.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" />
                <div className="min-w-0">
                  <span className="block text-xs text-zinc-400">Website</span>
                  <a href={siteUrl} target="_blank" rel="noopener noreferrer" className="mt-0.5 block truncate text-sm text-white">
                    {siteUrl.replace(/^https?:\/\//, '')}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" />
                <div className="min-w-0">
                  <span className="block text-xs text-zinc-400">Office</span>
                  <span className="mt-0.5 block text-sm text-zinc-200">{contact.location}</span>
                </div>
              </div>
            </div>
          </LegalSection>
        </div>
      </div>
    </section>
  )
}
