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
  { id: 'intro', number: '01', title: 'Introduction' },
  { id: 'collect', number: '02', title: 'Information We Collect' },
  { id: 'cookies', number: '03', title: 'Cookies & Consent' },
  { id: 'tools', number: '04', title: 'Calculators & Tools' },
  { id: 'usage', number: '05', title: 'How We Use Information' },
  { id: 'sharing', number: '06', title: 'Sharing & Disclosure' },
  { id: 'security', number: '07', title: 'Data Security & Retention' },
  { id: 'rights', number: '08', title: 'Your Privacy Rights' },
  { id: 'links', number: '09', title: 'Third-Party Links' },
  { id: 'changes', number: '10', title: 'Changes to This Policy' },
  { id: 'contact', number: '11', title: 'Contact Us' },
]

export default function PrivacyContent() {
  return (
    <section className="px-4 py-14 text-white sm:px-6 md:px-8 md:py-20">
      <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[280px_1fr] lg:gap-10">
        {/* Sticky Document Index Sidebar */}
        <aside className="sticky top-28 hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 lg:block">
          <div className="mb-4 flex items-center gap-2.5 border-b border-white/[0.08] pb-3.5">
            <FileText className="h-4 w-4 text-purple-600" strokeWidth={1.75} />
            <h2 className="font-heading text-sm font-medium text-white">Policy Index</h2>
          </div>

          <nav aria-label="Privacy policy table of contents">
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
              Questions about your data or deletion requests?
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
          <LegalSection id="intro" number="01" title="Introduction">
            <p>
              Frame Cipher (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) respects your privacy and is committed to safeguarding personal information shared with us through{' '}
              <a href={siteUrl}>{siteUrl.replace(/^https?:\/\//, '')}</a>, our project brief forms, studio booking inquiries, and interactive web tools.
            </p>
            <p>
              This Privacy Policy explains what data we collect, why we collect it, how cookies work on our site, and how you can access, update, or delete your information at any time.
            </p>
          </LegalSection>

          <LegalSection id="collect" number="02" title="Information We Collect">
            <SubHeading>Contact &amp; Project Brief Submissions</SubHeading>
            <p>When you submit a contact or studio inquiry form, we collect only the details you provide:</p>
            <Checklist
              items={[
                'Your full name and company or brand name',
                'Email address and phone / WhatsApp number',
                'Selected service category, estimated budget range, and preferred timeline',
                'Project overview, goals, and message content',
                'Submission timestamp for response tracking',
              ]}
            />

            <SubHeading>Website Analytics &amp; Technical Data</SubHeading>
            <p>
              With your cookie consent, we use privacy-configured analytics (including Google Analytics and Firebase Analytics) to understand website performance and improve content:
            </p>
            <Checklist
              items={[
                'Device type, screen size, and browser version',
                'Anonymized IP address and approximate country or city location',
                'Pages visited, session duration, and navigation paths',
                'Referring websites or campaign UTM parameters',
              ]}
            />
          </LegalSection>

          <LegalSection id="cookies" number="03" title="Cookies &amp; Consent Preferences">
            <p>
              We use cookies and local browser storage to keep the website functioning reliably and, only when permitted, to measure site performance:
            </p>
            <Checklist
              items={[
                'Essential cookies: Required for core navigation, security, admin authentication, and remembering your cookie consent choice.',
                'Analytics cookies: Optional cookies that help us measure traffic patterns and improve pages; you can accept or decline them from our cookie banner at any time.',
                'No third-party data broker tracking: We do not sell cookie profiles or behavioral data to external data brokers.',
              ]}
            />
            <p>
              You can also clear or block cookies directly through your browser settings at any time.
            </p>
          </LegalSection>

          <LegalSection id="tools" number="04" title="Interactive Calculators &amp; Free Tools">
            <p>
              Our advertising budget and ROAS calculators (available at{' '}
              <Link href="/calculators">/calculators</Link> and{' '}
              <Link href="/tools/ads-calculator">/tools/ads-calculator</Link>) perform all mathematical calculations directly in your browser.
            </p>
            <Checklist
              items={[
                'Numbers you enter into calculator fields (budgets, margins, AOV, CPC, CTR, CVR) are processed locally on your device.',
                'Downloadable PDF reports are generated client-side in your browser and are not stored on our servers.',
                'We only receive your contact details if you explicitly submit a contact brief or consultation request.',
              ]}
            />
          </LegalSection>

          <LegalSection id="usage" number="05" title="How We Use Your Information">
            <p>We use collected information strictly for legitimate business communication and service improvement:</p>
            <Checklist
              items={[
                'Review and respond to your project briefs, studio bookings, and consultation requests',
                'Prepare accurate project scopes, timelines, and service proposals',
                'Improve website speed, usability, and educational content',
                'Detect spam, prevent abuse, and maintain platform security',
              ]}
            />
          </LegalSection>

          <LegalSection id="sharing" number="06" title="Information Sharing &amp; Disclosure">
            <p>
              We never sell, rent, or trade your personal information. We only share limited data when necessary with:
            </p>
            <Checklist
              items={[
                'Infrastructure and analytics providers that power our website (such as Vercel, Firebase, and Google Analytics) under their respective data protection terms',
                'Authorized legal or regulatory authorities when strictly required by applicable law',
                'Professional advisors (legal or accounting) bound by confidentiality obligations',
              ]}
            />
          </LegalSection>

          <LegalSection id="security" number="07" title="Data Security &amp; Retention">
            <p>
              We apply administrative, technical, and transport-layer security safeguards (HTTPS/TLS encryption, access-controlled cloud databases, and role-based admin authentication) to protect submitted inquiries.
            </p>
            <p>
              We retain contact inquiries only for as long as needed to respond to your request, manage an active client relationship, or satisfy legal recordkeeping obligations. While we follow industry security practices, no internet transmission can be guaranteed 100% immune from risk.
            </p>
          </LegalSection>

          <LegalSection id="rights" number="08" title="Your Privacy Rights">
            <p>Depending on your location, you have the right to:</p>
            <Checklist
              items={[
                'Request a copy of the personal information we hold about you',
                'Request correction of inaccurate or incomplete details',
                'Request permanent deletion of your contact inquiry records',
                'Opt out of non-essential analytics cookies or follow-up communications',
                'Withdraw previously given consent at any time',
              ]}
            />
            <p>
              To exercise any of these rights, email us at{' '}
              <a href={`mailto:${contact.email}`}>{contact.email}</a> and we will respond within 5 business days.
            </p>
          </LegalSection>

          <LegalSection id="links" number="09" title="Third-Party Websites">
            <p>
              Our website includes links to external platforms (such as client portfolio websites, YouTube, LinkedIn, WhatsApp, and Google Maps). We are not responsible for the privacy practices or content of third-party websites and encourage you to review their policies separately.
            </p>
          </LegalSection>

          <LegalSection id="changes" number="10" title="Changes to This Policy">
            <p>
              We may revise this Privacy Policy as our services, tools, or legal obligations evolve. Any updates will be published on this page with a revised &quot;Last updated&quot; date. Continued use of the website after updates constitutes acceptance of the revised policy.
            </p>
          </LegalSection>

          <LegalSection id="contact" number="11" title="Contact Us">
            <p>If you have questions about this Privacy Policy or how we handle your data, contact us directly:</p>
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
