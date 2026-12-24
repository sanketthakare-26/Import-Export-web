import { Link } from 'react-router-dom'
import { ArrowUpRight, Apple, Carrot, Flame, Leaf, Sprout, Wheat } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import { categories } from '../../data/categories'
import { products } from '../../data/products'
import SectionHeading, { Section } from '../ui/SectionHeading'

const iconMap = { Wheat, Sprout, Flame, Apple, Carrot, Leaf }

export default function CategoryGrid() {
  const { t, language } = useLanguage()

  return (
    <Section bg="tint">
      <SectionHeading
        eyebrow={t('categories.eyebrow')}
        title={t('categories.title')}
        subtitle={t('categories.subtitle')}
        action={
          <Link to="/categories" className="btn-outline inline-flex">
            {t('categories.viewAll')} <ArrowUpRight className="h-4 w-4" />
          </Link>
        }
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => {
          const Icon = iconMap[cat.icon] || Sprout
          const count = products.filter((p) => p.category === cat.id).length
          return (
            <Link
              key={cat.id}
              to={`/products?category=${cat.id}`}
              className="group relative flex min-h-[215px] flex-col justify-between overflow-hidden rounded-3xl bg-forest-900 p-6 text-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
            >
              <img
                src={cat.image}
                alt=""
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover opacity-75 transition-all duration-700 group-hover:scale-105 group-hover:opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-900/45 to-forest-900/15" />

              <div className="relative flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-gold-300 backdrop-blur-sm">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="badge bg-white/15 text-white backdrop-blur-sm">
                  {count} {count === 1 ? t('categories.productCountOne') : t('categories.productsCount')}
                </span>
              </div>

              <div className="relative mt-8">
                <h3 className="font-display text-xl font-bold">{cat.name[language]}</h3>
                <p className="mt-1.5 text-xs font-medium text-white/95">{cat.short[language]}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-gold-300">
                  {t('categories.explore')} <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          )
        })}
      </div>
    </Section>
  )
}
