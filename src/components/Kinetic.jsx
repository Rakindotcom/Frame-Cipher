import Link from 'next/link'

export function PageHero({ title, children, actions = null, className = '', ambientVisual = null }) {
  const headlineScale =
    'font-heading text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.03] tracking-tight text-white [text-wrap:balance]'
  const hasCustomPadding = /(^|\s)(p[xty]?|md:p[xty]?)-/.test(className)
  const padding = hasCustomPadding ? '' : 'py-16 sm:py-20 md:py-24'

  let titleNode = title
  if (typeof title === 'string') {
    const match = title.match(/^(.*?)(\s+(?:in\s+Dhaka|in\s+Bangladesh))$/i)
    if (match) {
      titleNode = (
        <>
          {match[1]}
          <span className="block text-purple-600">{match[2].trim()}</span>
        </>
      )
    }
  }

  return (
    <section className={`relative isolate overflow-hidden border-b border-white/[0.08] bg-[#09090B] px-4 text-white sm:px-6 md:px-8 ${padding} ${className}`}>
      {/* Background radial ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(168,85,247,0.18),transparent)]"
        aria-hidden="true"
      />

      {/* Floating Ambient Visual */}
      {ambientVisual && (
        <div
          className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center lg:justify-end lg:pr-8 xl:pr-24 select-none overflow-hidden"
          aria-hidden="true"
        >
          {ambientVisual}
        </div>
      )}

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="flex w-full flex-col items-center text-center">
          {title && (
            <h1 className={`w-full max-w-4xl [overflow-wrap:anywhere] ${headlineScale}`}>
              {titleNode}
            </h1>
          )}
          <div className="mt-6 flex max-w-3xl flex-col items-center gap-8">
            {children && <div className="text-base font-normal leading-relaxed text-zinc-200 sm:text-lg">{children}</div>}
            {actions && <div className="flex flex-wrap justify-center gap-4">{actions}</div>}
          </div>
        </div>
      </div>
    </section>
  )
}

export function SectionLabel({ children, className = '' }) {
  return (
    <p className={`font-mono text-[11px] font-medium uppercase tracking-widest text-frame-accent ${className}`}>
      {children}
    </p>
  )
}

export function SectionIntro({ title, children = null, className = '', align = 'left' }) {
  const center = align === 'center'
  return (
    <div className={`mb-12 max-w-3xl ${center ? 'mx-auto text-center md:max-w-4xl' : ''} ${className}`}>
      <h2
        className={`font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white [text-wrap:balance] ${center ? 'mx-auto' : ''}`}
      >
        {title}
      </h2>
      {children && (
        <p className={`mt-4 max-w-3xl text-base sm:text-lg font-normal leading-relaxed text-zinc-200 ${center ? 'mx-auto' : ''}`}>
          {children}
        </p>
      )}
    </div>
  )
}

export function PosterButton({ href, children, variant = 'accent', className = '', onClick, type }) {
  const isFullWidth = className.includes('w-full')
  const isNowrap = className.includes('whitespace-nowrap')
  const widthClasses = isFullWidth ? 'w-full' : isNowrap ? 'w-auto max-w-full' : 'w-full sm:w-auto'
  const hPad = isNowrap ? 'px-4' : 'px-6 md:px-8'
  const base =
    `group sw-btn min-h-[52px] h-[52px] ${widthClasses} items-center justify-center ${hPad} text-center text-[15px] font-medium leading-none transition-colors duration-200`
  const variants = {
    accent: 'sw-btn-primary',
    outline: 'sw-btn-outline',
    dark: 'sw-btn-primary',
    luxury: 'sw-btn-primary',
  }
  const classes = `${base} ${variants[variant]} ${className}`
  let cleanChildren = children
  if (typeof children === 'string') {
    cleanChildren = children.replace(/\s*(?:&rarr;|→|â†’|->|\u2192)\s*$/u, '').trim()
  }
  const content = <><span className="min-w-0 truncate">{cleanChildren}</span><span aria-hidden="true" className="text-lg leading-none transition-transform duration-200 group-hover:translate-x-1">&rarr;</span></>

  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')
    if (isExternal) {
      return (
        <a href={href} className={classes}>
          {content}
        </a>
      )
    }

    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    )
  }

  return (
    <button type={type || 'button'} onClick={onClick} className={classes}>
      {content}
    </button>
  )
}

export function TypeMarquee({ items, reverse = false, slow = false }) {
  if (!items || items.length === 0) return null

  const count = items.length
  const multiplier = count >= 6 ? 1 : Math.ceil(6 / count)
  const base = Array(multiplier).fill(items).flat()
  const repeated = [...base, ...base]

  return (
    <section className="kinetic-marquee relative isolate overflow-hidden border-y border-white/[0.08] bg-[#09090B] py-8 text-white">
      <div
        className={`kinetic-marquee-track hover:[animation-play-state:paused] ${slow ? 'kinetic-marquee-track-slow' : ''} ${reverse ? 'kinetic-marquee-track-rtl' : ''}`}
        aria-hidden="true"
      >
        {repeated.map((item, index) => (
          <div key={`${item}-${index}`} className="flex shrink-0 items-center gap-8 px-6">
            <span className="font-heading text-2xl sm:text-4xl md:text-5xl font-medium leading-none tracking-tight text-white">
              {item}
            </span>
            <span className="text-zinc-500">&middot;</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export function InversionCard({ title, children, number, href }) {
  const titleClasses = [
    number ? 'mt-6' : 'mt-4',
    href ? '' : 'relative z-10',
    'font-heading text-xl font-medium leading-tight tracking-tight text-white transition-colors duration-300 group-hover:text-frame-accent sm:text-2xl',
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {number && (
        <p className="relative z-0 font-mono text-xs font-medium tracking-wider text-frame-accent tabular-nums" aria-hidden="true">
          {number}
        </p>
      )}
      <h3 className={titleClasses}>
        {href ? (
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {title}
          </Link>
        ) : (
          title
        )}
      </h3>
      {children && <div className="mt-4 text-sm sm:text-base font-normal leading-relaxed text-zinc-400 transition-colors duration-300 group-hover:text-zinc-200">{children}</div>}
    </>
  )

  const classes = `group min-h-72 border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-300 hover:border-white/[0.14] hover:bg-[#151518]${href ? ' relative' : ''}`

  return <article className={classes}>{content}</article>
}

export function CTASection({ title = 'Ready to build what comes next?', children = null, primaryText = 'Book a strategy call', secondaryText = 'Send a brief' }) {
  return (
    <section className="relative isolate border-t border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.14] sm:p-10 md:p-16">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[0.96] tracking-tight text-white">
              {title}
            </h2>
            <span
              aria-hidden="true"
              className="hidden lg:block select-none font-heading text-7xl xl:text-8xl font-medium leading-none tracking-tight text-white/20 shrink-0"
            >
              &rarr;
            </span>
          </div>

          <div className="mt-10 grid gap-8 border-t border-white/[0.08] pt-8 lg:grid-cols-[1fr_0.65fr] lg:items-end lg:gap-12">
            <p className="max-w-2xl text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              {children || 'Tell us what you are building, selling, launching, or fixing. We will shape the strategy, content, technology, and marketing path around it.'}
            </p>
            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
              <PosterButton href="/contact">{primaryText}</PosterButton>
              <PosterButton href="/contact" variant="outline">
                {secondaryText}
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
