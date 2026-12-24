import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { categories } from '../data/categories'
import { products } from '../data/products'
import Container from '../components/ui/Container'

export default function CategoriesPage() {
  const { t, language } = useLanguage()

  return (
    <>
      <section className="bg-forest-900 py-12 text-white sm:py-16">
        <Container>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-gold-300">
            {t('categoriesPage.eyebrow')}
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            {t('categoriesPage.title')}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/75 sm:text-base">{t('categoriesPage.subtitle')}</p>
        </Container>
      </section>

      <Container className="py-12 sm:py-16">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const count = products.filter((p) => p.category === cat.id).length
            return (
              <Link
                key={cat.id}
                to={`/products?category=${cat.id}`}
                className="group overflow-hidden rounded-3xl border border-forest-800/8 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="aspect-[16/9] overflow-hidden bg-forest-50">
                  <img
                    src={cat.image}
                    alt={cat.name[language]}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-xl font-bold text-forest-900">{cat.name[language]}</h2>
                    <span className="badge bg-forest-50 text-forest-700">
                      {count} {count === 1 ? t('categories.productCountOne') : t('categories.productsCount')}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{cat.short[language]}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-forest-700">
                    {t('categoriesPage.exploreProducts')}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </Container>
    </>
  )
}
