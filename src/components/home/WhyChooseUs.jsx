import { BadgeCheck, Globe2, Handshake, MessageSquareText } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import SectionHeading, { Section } from '../ui/SectionHeading'
import ScrollReveal from '../ui/ScrollReveal'

const featureIcons = {
  direct: Handshake,
  transparent: BadgeCheck,
  global: Globe2,
  enquiry: MessageSquareText,
}

export default function WhyChooseUs() {
  const { t } = useLanguage()
  const keys = ['direct', 'transparent', 'global', 'enquiry']

  return (
    <Section>
      <ScrollReveal>
        <SectionHeading
          eyebrow={t('why.eyebrow')}
          title={t('why.title')}
          subtitle={t('why.subtitle')}
        />
      </ScrollReveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {keys.map((key, index) => {
          const Icon = featureIcons[key]
          return (
            <ScrollReveal key={key} delay={index * 85} className="h-full">
              <div
                className="group relative h-full overflow-hidden rounded-3xl border border-forest-800/10 bg-gradient-to-b from-white to-[#F2F5F8] p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-300/70 hover:shadow-card-hover"
              >
                <span className="absolute right-5 top-4 font-display text-4xl font-semibold text-forest-50">
                  0{index + 1}
                </span>
                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-800 text-gold-300 shadow-soft transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-6 w-6" strokeWidth={1.9} />
                </span>
                <h3 className="relative mt-6 font-display text-lg font-bold leading-snug text-forest-900">
                  {t(`why.items.${key}.title`)}
                </h3>
                <p className="relative mt-3 text-sm leading-relaxed text-muted">
                  {t(`why.items.${key}.description`)}
                </p>
                <div className="mt-6 h-1 w-10 rounded-full bg-gold-300 transition-all duration-300 group-hover:w-16" />
              </div>
            </ScrollReveal>
          )
        })}
      </div>
    </Section>
  )
}
