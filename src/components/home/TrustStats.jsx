import { Globe2, Layers, PackageCheck, Users } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import { products } from '../../data/products'
import { categories } from '../../data/categories'
import { Section } from '../ui/SectionHeading'

export default function TrustStats() {
  const { t } = useLanguage()
  const stats = [
    { icon: Users, value: '2,400+', label: t('stats.registeredFarmers') },
    { icon: PackageCheck, value: String(products.length), label: t('stats.listedProducts') },
    { icon: Globe2, value: '28', label: t('stats.countriesReached') },
    { icon: Layers, value: String(categories.length), label: t('stats.agriculturalCategories') },
  ]

  return (
    <Section className="-mt-8 relative z-10 pb-14 sm:pb-16" bg="default">
      <div className="rounded-3xl border border-forest-800/10 bg-white p-6 shadow-card sm:p-9">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <span className="badge bg-amber-50 text-amber-800">{t('common.demoBadge')} · {t('stats.demoNotice')}</span>
        </div>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map(({ icon: Icon, value, label }, index) => (
            <div
              key={label}
              className={`flex flex-col items-center text-center ${index > 0 ? 'lg:border-l lg:border-forest-800/10' : ''}`}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-50 text-forest-700">
                <Icon className="h-6 w-6" strokeWidth={1.9} />
              </span>
              <p className="mt-4 font-display text-3xl font-extrabold text-forest-900 sm:text-4xl">{value}</p>
              <p className="mt-1.5 text-xs font-semibold text-muted sm:text-sm">{label}</p>
            </div>
          ))}
        </div>
        <p className="mt-7 text-center text-[11px] text-muted/80">{t('stats.footnote')}</p>
      </div>
    </Section>
  )
}
