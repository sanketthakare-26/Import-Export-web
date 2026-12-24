import { Link } from 'react-router-dom'
import { CheckCircle2, Sprout } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'

export default function AuthShell({ title, subtitle, children }) {
  const { t } = useLanguage()

  return (
    <div className="min-h-[calc(100vh-74px)] bg-[#F3F6F0] py-10 sm:py-16">
      <div className="container-page">
        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-card-hover lg:grid-cols-12">
          <div className="relative hidden flex-col justify-between overflow-hidden bg-forest-900 p-10 text-white lg:col-span-5 lg:flex">
            <img
              src="/images/editorial/hero-farm.jpg"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-forest-950/85 to-forest-900/90" />
            <div className="relative flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-forest-800 text-gold-300">
                <Sprout className="h-5 w-5" />
              </span>
              <span className="font-display text-base font-extrabold">{t('common.appName')}</span>
            </div>
            <div className="relative">
              <h2 className="font-display text-2xl font-extrabold leading-snug">{t('hero.cardTitle')}</h2>
              <p className="mt-3 text-sm text-white/75">{t('hero.cardSubtitle')}</p>
              <div className="mt-7 space-y-3">
                {['why.items.direct.title', 'why.items.transparent.title', 'why.items.enquiry.title'].map((key) => (
                  <p key={key} className="flex items-center gap-2 text-xs font-semibold text-white/90">
                    <CheckCircle2 className="h-4 w-4 text-gold-300" /> {t(key)}
                  </p>
                ))}
              </div>
            </div>
            <Link to="/" className="relative text-xs font-semibold text-gold-300 hover:underline">
              ← {t('nav.home')}
            </Link>
          </div>

          <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
            <h1 className="font-display text-2xl font-extrabold text-forest-900 sm:text-3xl">{title}</h1>
            <p className="mt-2 text-sm text-muted">{subtitle}</p>
            <div className="mt-8">{children}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
