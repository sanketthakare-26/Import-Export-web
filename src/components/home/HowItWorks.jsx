import { ClipboardList, Search, UserCheck, UsersRound } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import SectionHeading, { Section } from '../ui/SectionHeading'
import ScrollReveal from '../ui/ScrollReveal'

const stepIcons = {
  explore: Search,
  register: UserCheck,
  select: ClipboardList,
  connect: UsersRound,
}

export default function HowItWorks() {
  const { t } = useLanguage()
  const steps = ['explore', 'register', 'select', 'connect']

  return (
    <Section bg="tint" id="how-it-works">
      <ScrollReveal>
        <SectionHeading eyebrow={t('how.eyebrow')} title={t('how.title')} subtitle={t('how.subtitle')} />
      </ScrollReveal>

      <div className="relative mt-14">
        <ScrollReveal
          variant="reveal-line"
          duration={950}
          className="absolute left-0 right-0 top-9 hidden h-0.5 bg-gradient-to-r from-forest-200 via-gold-300 to-forest-200 lg:block"
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((key, index) => {
            const Icon = stepIcons[key]
            return (
              <ScrollReveal key={key} delay={index * 110}>
                <div className="group relative flex flex-col items-center text-center">
                  <div className="relative z-10 flex h-[72px] w-[72px] items-center justify-center rounded-full border-4 border-[#F3F6F0] bg-forest-800 text-gold-300 shadow-card transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-7 w-7" strokeWidth={1.9} />
                  </div>
                  <span className="mt-4 rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-forest-800">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-forest-900">
                    {t(`how.steps.${key}.title`)}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                    {t(`how.steps.${key}.description`)}
                  </p>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
