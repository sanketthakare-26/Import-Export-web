import { Quote } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import SectionHeading, { Section } from '../ui/SectionHeading'

export default function Testimonials() {
  const { t } = useLanguage()
  const keys = ['t1', 't2', 't3']

  return (
    <Section bg="tint">
      <SectionHeading
        eyebrow={t('testimonials.eyebrow')}
        title={t('testimonials.title')}
        subtitle={t('testimonials.subtitle')}
      />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {keys.map((key) => (
          <figure
            key={key}
            className="flex flex-col rounded-3xl border border-forest-800/8 bg-white p-7 shadow-soft transition-transform duration-300 hover:-translate-y-1"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gold-100 text-gold-500">
              <Quote className="h-5 w-5" />
            </span>
            <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-ink/85">
              “{t(`testimonials.items.${key}.quote`)}”
            </blockquote>
            <figcaption className="mt-6 border-t border-forest-800/8 pt-5">
              <p className="font-display text-sm font-bold text-forest-900">{t(`testimonials.items.${key}.name`)}</p>
              <p className="mt-0.5 text-xs text-muted">{t(`testimonials.items.${key}.role`)}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="mt-7 text-center text-xs font-medium text-amber-800">
        {t('testimonials.demoNotice')}
      </p>
    </Section>
  )
}
