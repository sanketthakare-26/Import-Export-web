import { Link } from 'react-router-dom'
import { ArrowRight, Award, ShieldCheck, Sprout } from 'lucide-react'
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
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/95 via-forest-950/80 to-forest-900/45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950/70 via-transparent to-forest-950/25" />

      <Container className="relative py-20 sm:py-28 lg:py-36">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="animate-fadeUp lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-300/40 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-gold-300 backdrop-blur-sm">
              <Sprout className="h-3.5 w-3.5" /> {t('hero.eyebrow')}
            </span>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.12] text-white sm:text-5xl lg:text-[3.75rem]">
              {t('hero.headline')}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {t('hero.subheading')}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link to="/products" className="btn-gold px-7 py-3.5 text-sm sm:text-base">
                {t('hero.exploreProducts')} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/register?role=exporter"
                className="btn border border-white/35 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 sm:text-base"
              >
                {t('hero.becomeExporter')}
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-medium text-white/70">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-gold-300" /> {t('product.verifiedSupplier')}
              </span>
              <span className="inline-flex items-center gap-2">
                <Award className="h-4 w-4 text-gold-300" /> {t('hero.statLabel')}
              </span>
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="animate-float rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-md">
              <div className="rounded-2xl bg-white/95 p-6 text-forest-900 shadow-card">
                <div className="flex items-center justify-between">
                  <span className="badge bg-forest-50 text-forest-700">
                    <Sprout className="h-3.5 w-3.5" /> {t('common.demoBadge')}
                  </span>
                  <span className="text-2xl font-extrabold text-gold-400">{t('hero.statValue')}</span>
                </div>
                <h2 className="mt-5 font-display text-xl font-extrabold leading-snug">{t('hero.cardTitle')}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t('hero.cardSubtitle')}</p>
                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-forest-800/10 pt-4 text-center">
                  {['1006', '0713', '0910'].map((hs) => (
                    <div key={hs} className="rounded-xl bg-forest-50 py-2.5">
                      <p className="text-xs font-bold text-forest-800">HS {hs}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>

      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-cream to-transparent" />
    </section>
  )
}
