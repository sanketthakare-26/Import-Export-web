import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Handshake, Lightbulb, Sparkles } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import Container from '../components/ui/Container'

const valueIcons = {
  transparency: BadgeCheck,
  trust: Handshake,
  partnership: Sparkles,
  simplicity: Lightbulb,
}

export default function AboutPage() {
  const { t } = useLanguage()

  return (
    <>
      <section className="bg-forest-900 py-14 text-white sm:py-20">
        <Container>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-gold-300">
            {t('about.eyebrow')}
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            {t('about.title')}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/75">{t('about.subtitle')}</p>
        </Container>
      </section>

      <Container className="py-14 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-forest-800/8 bg-white shadow-card">
              <img
                src="/images/editorial/hero-farm.jpg"
                alt={t('about.imageCaption')}
                className="aspect-[4/3] w-full object-cover"
              />
              <p className="px-5 py-3 text-xs text-muted">{t('about.imageCaption')}</p>
            </div>
          </div>
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-3xl border border-forest-800/8 bg-white p-7 shadow-soft">
              <span className="badge bg-forest-50 text-forest-700">{t('about.missionTitle')}</span>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{t('about.missionText')}</p>
            </div>
            <div className="rounded-3xl border border-forest-800/8 bg-white p-7 shadow-soft">
              <span className="badge bg-gold-100 text-forest-900">{t('about.visionTitle')}</span>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{t('about.visionText')}</p>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-center font-display text-3xl font-extrabold text-forest-900">{t('about.valuesTitle')}</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(valueIcons).map(([key, Icon]) => (
              <div key={key} className="rounded-3xl border border-forest-800/8 bg-white p-6 shadow-soft">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-800 text-gold-300">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-forest-900">{t(`about.values.${key}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t(`about.values.${key}.description`)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-3xl bg-forest-800 px-8 py-10 text-center text-white sm:px-12">
          <h2 className="font-display text-2xl font-extrabold sm:text-3xl">{t('about.ctaTitle')}</h2>
          <Link to="/products" className="btn-gold mt-6 inline-flex">
            {t('about.ctaButton')} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </>
  )
}
