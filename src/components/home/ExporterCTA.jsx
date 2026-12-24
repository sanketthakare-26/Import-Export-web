import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import Container from '../ui/Container'

export default function ExporterCTA() {
  const { t } = useLanguage()

  return (
    <section className="section-pad bg-cream">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-forest-800 px-7 py-12 text-white shadow-card-hover sm:px-12 sm:py-16 lg:px-16">
          <img
            src="/images/editorial/editorial-export.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-900 via-forest-900/95 to-forest-800/70" />
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold-300/10 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-300/40 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-gold-300">
                {t('exporterCta.eyebrow')}
              </span>
              <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                {t('exporterCta.title')}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
                {t('exporterCta.subtitle')}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to="/register?role=exporter" className="btn-gold px-7 py-3.5 text-sm sm:text-base">
                  {t('exporterCta.cta')} <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="text-xs text-white/65">{t('exporterCta.note')}</span>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              {['bullet1', 'bullet2', 'bullet3'].map((key) => (
                <div
                  key={key}
                  className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-sm"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-300" />
                  <span className="text-sm font-semibold text-white">{t(`exporterCta.${key}`)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
