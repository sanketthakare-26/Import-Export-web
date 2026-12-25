import { useEffect, useRef, useState } from 'react'
import { Globe2, Layers, PackageCheck, Users } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import { products } from '../../data/products'
import { categories } from '../../data/categories'
import { Section } from '../ui/SectionHeading'
import ScrollReveal from '../ui/ScrollReveal'

function AnimatedNumber({ target, suffix = '', active }) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!active) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(target)
      return
    }

    const duration = 900
    const start = performance.now()
    let frame = 0

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(target * eased))
      if (progress < 1) {
        frame = window.requestAnimationFrame(step)
      }
    }

    frame = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(frame)
  }, [active, target])

  return (
    <>
      {display.toLocaleString()}
      {suffix}
    </>
  )
}

export default function TrustStats() {
  const { t } = useLanguage()
  const cardRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = cardRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(node)
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const stats = [
    { icon: Users, value: 2400, suffix: '+', label: t('stats.registeredFarmers') },
    { icon: PackageCheck, value: products.length, suffix: '', label: t('stats.listedProducts') },
    { icon: Globe2, value: 28, suffix: '', label: t('stats.countriesReached') },
    { icon: Layers, value: categories.length, suffix: '', label: t('stats.agriculturalCategories') },
  ]

  return (
    <Section className="-mt-10 relative z-10 pb-14 sm:pb-16" bg="default">
      <ScrollReveal>
        <div
          ref={cardRef}
          className="rounded-3xl border border-forest-800/10 border-t-4 border-t-gold-300 bg-white/95 p-6 shadow-card-hover backdrop-blur-sm sm:p-9"
        >
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <span className="badge bg-amber-50 text-amber-800">{t('common.demoBadge')} · {t('stats.demoNotice')}</span>
          </div>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map(({ icon: Icon, value, suffix, label }, index) => (
              <div
                key={label}
                className={`flex flex-col items-center text-center ${index > 0 ? 'lg:border-l lg:border-forest-800/10' : ''}`}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-50 text-forest-700 transition-transform duration-300 hover:scale-110">
                  <Icon className="h-6 w-6" strokeWidth={1.9} />
                </span>
                <p className="price-figure mt-4 font-display text-3xl font-semibold text-forest-900 sm:text-4xl">
                  <AnimatedNumber target={value} suffix={suffix} active={inView} />
                </p>
                <p className="mt-1.5 text-xs font-semibold text-muted sm:text-sm">{label}</p>
              </div>
            ))}
          </div>
          <p className="mt-7 text-center text-xs text-muted">{t('stats.footnote')}</p>
        </div>
      </ScrollReveal>
    </Section>
  )
}
