import { Link } from 'react-router-dom'
import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Sprout, Twitter } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import { categories } from '../../data/categories'

export default function Footer() {
  const { t, language } = useLanguage()
  const year = new Date().getFullYear()

  const socials = [
    { icon: Facebook, label: 'Facebook' },
    { icon: Instagram, label: 'Instagram' },
    { icon: Linkedin, label: 'LinkedIn' },
    { icon: Twitter, label: 'X / Twitter' },
  ]

  return (
    <footer className="bg-forest-950 text-white/85">
      <div className="container-page py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-forest-800 text-gold-300">
                <Sprout className="h-5 w-5" strokeWidth={2} />
              </span>
              <span className="font-display text-xl font-semibold text-white">{t('common.appName')}</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/90">{t('footer.description')}</p>
            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-300">{t('footer.socialTitle')}</p>
              <div className="mt-3 flex items-center gap-2">
                {socials.map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    title={`${label} — ${t('footer.socialNote')}`}
                    aria-label={`${label} — ${t('footer.socialNote')}`}
                    className="flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-md border border-white/15 bg-white/5 text-white/60"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                ))}
              </div>
              <p className="mt-2 text-xs text-white/80">{t('footer.socialNote')}</p>
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90">{t('footer.contactTitle')}</h3>
            <ul className="mt-5 space-y-3.5 text-sm text-white/90">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                <span>{t('footer.address')}</span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                <a href={`mailto:${t('footer.email')}`} className="hover:text-gold-300">
                  {t('footer.email')}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                <a href={`tel:${t('footer.phone').replace(/\s+/g, '')}`} className="hover:text-gold-300">
                  {t('footer.phone')}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                <span>{t('footer.hours')}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90">{t('footer.linksTitle')}</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/90">
              <li>
                <Link to="/" className="hover:text-gold-300">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-gold-300">
                  {t('nav.products')}
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-gold-300">
                  {t('nav.categories')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-gold-300">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold-300">
                  {t('nav.contact')}
                </Link>
              </li>
              <li>
                <Link to="/register?role=exporter" className="hover:text-gold-300">
                  {t('nav.becomeExporter')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90">{t('footer.categoriesTitle')}</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/90">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/products?category=${cat.id}`} className="hover:text-gold-300">
                    {cat.name[language]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-start justify-between gap-2 py-5 text-xs text-white/80 sm:flex-row sm:items-center">
          <p>
            © {year} {t('common.appName')}. {t('common.allRightsReserved')} {t('footer.legal')}
          </p>
          <div className="flex items-center gap-5">
            <span>{t('footer.privacy')}</span>
            <span>{t('footer.terms')}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
