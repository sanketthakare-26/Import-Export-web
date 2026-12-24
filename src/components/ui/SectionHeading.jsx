import Container from './Container'

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center', action, className = '' }) {
  const centered = align === 'center'
  return (
    <div className={`${centered ? 'text-center' : 'text-left md:flex md:items-end md:justify-between'} ${className}`}>
      <div className={centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && (
          <span className={`eyebrow mb-4 ${centered ? 'justify-center' : ''}`}>
            {eyebrow}
          </span>
        )}
        <h2 className="text-3xl font-semibold leading-[1.14] text-forest-900 sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h2>
        {subtitle && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{subtitle}</p>}
      </div>
      {action && <div className={centered ? 'mt-6' : 'mt-6 md:mt-0'}>{action}</div>}
    </div>
  )
}

export function Section({ children, className = '', id, bg = 'default' }) {
  const bgClass = bg === 'tint' ? 'bg-[#F4F5EE]' : bg === 'dark' ? 'bg-forest-900 text-white' : 'bg-cream'
  return (
    <section id={id} className={`section-pad ${bgClass} ${className}`}>
      <Container>{children}</Container>
    </section>
  )
}
