import Container from './Container'

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center', action, className = '' }) {
  const centered = align === 'center'
  return (
    <div className={`${centered ? 'text-center' : 'text-left md:flex md:items-end md:justify-between'} ${className}`}>
      <div className={centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && (
          <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-forest-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-forest-700">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-300" />
            {eyebrow}
          </span>
        )}
        <h2 className="text-3xl font-extrabold leading-tight text-forest-900 sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h2>
        {subtitle && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{subtitle}</p>}
      </div>
      {action && <div className={centered ? 'mt-6' : 'mt-6 md:mt-0'}>{action}</div>}
    </div>
  )
}

export function Section({ children, className = '', id, bg = 'default' }) {
  const bgClass = bg === 'tint' ? 'bg-[#F3F6F0]' : bg === 'dark' ? 'bg-forest-900 text-white' : 'bg-cream'
  return (
    <section id={id} className={`section-pad ${bgClass} ${className}`}>
      <Container>{children}</Container>
    </section>
  )
}
