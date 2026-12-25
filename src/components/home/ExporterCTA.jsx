import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import Container from '../ui/Container'
import ScrollReveal from '../ui/ScrollReveal'

export default function ExporterCTA() {
  const { t } = useLanguage()

  return (
    <section className="section-pad bg-cream">
      <Container>
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-forest-800 px-7 py-12 text-white shadow-card-hover sm:px-12 sm:py-16 lg:px-16">
            <img
              src="/images/editorial/editorial-export.jpg"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-900/85 to-forest-900/55" />
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold-300/10 blur-3xl" />

            <div className="relative grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="eyebrow eyebrow-light">{t('exporterCta.eyebrow')}</span>
                <h2 className="mt-5 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                  {t('exporterCta.title')}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/95">
                  {t('exporterCta.subtitle')}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link to="/contact" className="btn-gold px-7 py-3.5 text-sm sm:text-base">
                    {t('exporterCta.cta')} <ArrowRight className="h-4 w-4" />
                  </Link>
                  <span className="text-xs font-medium text-white/90">{t('exporterCta.note')}</span>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-5">
                {['bullet1', 'bullet2', 'bullet3'].map((key, index) => (
                  <ScrollReveal key={key} variant="slide-right" delay={140 + index * 90}>
                    <div
                      className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-sm transition-colors duration-300 hover:bg-white/15"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-300" />
                      <span className="text-sm font-semibold text-white">{t(`exporterCta.${key}`)}</span>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  )
}
