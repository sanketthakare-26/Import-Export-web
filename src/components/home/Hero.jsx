import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import Container from '../ui/Container'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative isolate overflow-hidden bg-forest-950">
      <img
        src="/images/editorial/hero-farm.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/95 via-forest-950/75 to-forest-900/35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950/65 via-transparent to-forest-950/15" />

      <Container className="relative py-20 sm:py-28 lg:py-36">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="animate-fadeUp lg:col-span-7">
            <span className="eyebrow eyebrow-light">{t('hero.eyebrow')}</span>

            <h1 className="mt-7 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-5xl lg:text-[4rem]">
              {t('hero.headline')}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/95 sm:text-lg">
              {t('hero.subheading')}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link to="/products" className="btn-gold px-7 py-3.5 text-sm sm:text-base">
                {t('hero.exploreProducts')} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/register?role=exporter"
                className="btn border border-white/40 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white hover:text-forest-900 sm:text-base"
              >
                {t('hero.becomeExporter')}
              </Link>
            </div>

            <div className="mt-11 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-white/25 pt-6 text-xs font-semibold uppercase tracking-[0.08em] text-white/90">
              <span>{t('product.verifiedSupplier')}</span>
              <span>{t('hero.statLabel')}</span>
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="border-t-2 border-gold-300 bg-cream p-7 text-forest-900 shadow-card-hover">
              <div className="flex items-center justify-between">
                <span className="badge bg-forest-50 text-forest-700">{t('common.demoBadge')}</span>
                <span className="price-figure font-display text-3xl font-semibold text-gold-500">{t('hero.statValue')}</span>
              </div>
              <h2 className="mt-6 font-display text-2xl font-semibold leading-snug">{t('hero.cardTitle')}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t('hero.cardSubtitle')}</p>
              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-forest-900/10 pt-4 text-center">
                {['1006', '0713', '0910'].map((hs) => (
                  <div key={hs} className="rounded-md bg-forest-50 py-2.5">
                    <p className="text-[11px] font-bold tracking-[0.06em] text-forest-800">HS {hs}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>

      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-cream to-transparent" />
    </section>
  )
}
