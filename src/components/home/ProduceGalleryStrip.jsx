import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import { products } from '../../data/products'
import { getCategory } from '../../data/categories'
import Container from '../ui/Container'
import ScrollReveal from '../ui/ScrollReveal'

export default function ProduceGalleryStrip() {
  const { language } = useLanguage()
  const marqueeItems = [...products, ...products]

  return (
    <section className="overflow-hidden border-y border-forest-900/10 bg-[#F4F6EF] py-12 sm:py-16">
      <Container>
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">FRESH HARVEST SHOWCASE</span>
              <h2 className="mt-3 font-display text-2xl font-semibold text-forest-900 sm:text-3xl">
                Vegetables, Fruits, Grains &amp; Spices
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-forest-800 transition-colors hover:text-gold-500"
            >
              Browse all {products.length} commodities <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </ScrollReveal>
      </Container>

      <div className="relative mt-8">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#F4F6EF] to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#F4F6EF] to-transparent sm:w-24" />

        <div className="animate-marquee gap-5 px-4">
          {marqueeItems.map((product, index) => {
            const category = getCategory(product.category)
            const name = product.name[language] || product.name.en
            const catName = category ? category.name[language] : product.category
            return (
              <Link
                key={`${product.id}-${index}`}
                to={`/products/${product.id}`}
                className="group relative w-56 shrink-0 overflow-hidden rounded-2xl border border-forest-900/10 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold-400 hover:shadow-card-hover sm:w-64"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-forest-50">
                  <img
                    src={product.image}
                    alt={name}
                    decoding="async"
                    className="h-full w-full object-cover brightness-105 transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="badge absolute left-3 top-3 bg-white/95 text-forest-900 shadow-sm">
                    {catName}
                  </span>
                </div>
                <div className="p-3.5">
                  <h3 className="truncate font-display text-base font-semibold text-forest-900 transition-colors group-hover:text-forest-600">
                    {name}
                  </h3>
                  <p className="mt-0.5 truncate text-xs text-muted">
                    {product.location[language] || product.location.en}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
