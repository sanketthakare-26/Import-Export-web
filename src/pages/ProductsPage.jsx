import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { useData } from '../context/DataContext'
import { getLocations } from '../data/products'
import { getCategory } from '../data/categories'
import Container from '../components/ui/Container'
import ProductCard from '../components/ui/ProductCard'
import FilterSidebar from '../components/catalogue/FilterSidebar'

export default function ProductsPage() {
  const { t, language } = useLanguage()
  const { products } = useData()
  const [params, setParams] = useSearchParams()
  const [mobileFilters, setMobileFilters] = useState(false)

  const filters = {
    q: params.get('q') || '',
    category: params.get('category') || '',
    location: params.get('location') || '',
    minPrice: params.get('min') || '',
    maxPrice: params.get('max') || '',
    availability: params.get('availability') || '',
  }
  const sort = params.get('sort') || 'featured'

  const updateParams = (updates) => {
    const next = new URLSearchParams(params)
    Object.entries(updates).forEach(([key, value]) => {
      if (value) next.set(key, value)
      else next.delete(key)
    })
    setParams(next, { replace: true })
  }

  const handleFilterChange = (nextFilters) => {
    updateParams({
      category: nextFilters.category,
      location: nextFilters.location,
      min: nextFilters.minPrice,
      max: nextFilters.maxPrice,
      availability: nextFilters.availability,
    })
  }

  const clearFilters = () => {
    setParams(new URLSearchParams(), { replace: true })
  }

  const hasFilters = Boolean(
    filters.q || filters.category || filters.location || filters.minPrice || filters.maxPrice || filters.availability,
  )

  const locations = useMemo(() => getLocations(), [products])

  const filtered = useMemo(() => {
    const query = filters.q.trim().toLowerCase()
    const min = filters.minPrice ? Number(filters.minPrice) : -Infinity
    const max = filters.maxPrice ? Number(filters.maxPrice) : Infinity

    const result = products.filter((p) => {
      if (query) {
        const haystack = [
          p.name.en, p.name.hi, p.name.mr,
          p.location.en, p.location.hi, p.location.mr,
          getCategory(p.category)?.name[language] || '',
          p.grade[language] || '',
        ]
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(query)) return false
      }
      if (filters.category && p.category !== filters.category) return false
      if (filters.location && p.location.en !== filters.location) return false
      if (p.price < min || p.price > max) return false
      if (filters.availability && p.availability !== filters.availability) return false
      return true
    })

    const sorted = [...result]
    if (sort === 'price-low') sorted.sort((a, b) => a.price - b.price)
    else if (sort === 'price-high') sorted.sort((a, b) => b.price - a.price)
    else if (sort === 'name') sorted.sort((a, b) => (a.name[language] || a.name.en).localeCompare(b.name[language] || b.name.en, language))
    else sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || a.name.en.localeCompare(b.name.en))
    return sorted
  }, [products, filters, sort, language])

  return (
    <>
      <section className="bg-forest-900 py-12 text-white sm:py-16">
        <Container>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-gold-300">
            {t('catalogue.eyebrow')}
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            {t('catalogue.title')}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/75 sm:text-base">{t('catalogue.subtitle')}</p>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={filters.q}
              onChange={(e) => updateParams({ q: e.target.value })}
              placeholder={t('catalogue.searchPlaceholder')}
              aria-label={t('catalogue.searchPlaceholder')}
              className="input-field pl-11"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => updateParams({ sort: e.target.value === 'featured' ? '' : e.target.value })}
            aria-label={t('catalogue.sortBy')}
            className="input-field md:w-60"
          >
            <option value="featured">{t('catalogue.sortFeatured')}</option>
            <option value="price-low">{t('catalogue.sortPriceLow')}</option>
            <option value="price-high">{t('catalogue.sortPriceHigh')}</option>
            <option value="name">{t('catalogue.sortName')}</option>
          </select>
          <button
            type="button"
            onClick={() => setMobileFilters((v) => !v)}
            className="btn-outline lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            {mobileFilters ? t('catalogue.hideFilters') : t('catalogue.mobileFilters')}
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[270px_1fr]">
          <aside className={`${mobileFilters ? 'block' : 'hidden'} lg:block`}>
            <FilterSidebar
              filters={filters}
              onChange={handleFilterChange}
              onClear={clearFilters}
              locations={locations}
              showClear={hasFilters}
              className="lg:sticky lg:top-24"
            />
          </aside>

          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold text-forest-900">
                {t('catalogue.showing')} <strong>{filtered.length}</strong> {t('catalogue.of')}{' '}
                {products.length} {t('catalogue.resultsCount')}
              </p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1 text-xs font-bold text-forest-700 hover:text-forest-950"
                >
                  <X className="h-3.5 w-3.5" /> {t('catalogue.clearFilters')}
                </button>
              )}
            </div>

            {filtered.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-forest-800/10 bg-white px-6 py-16 text-center shadow-soft">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-50 text-forest-600">
                  <Search className="h-6 w-6" />
                </span>
                <h2 className="mt-5 font-display text-xl font-bold text-forest-900">
                  {t('catalogue.noResultsTitle')}
                </h2>
                <p className="mt-2 text-sm text-muted">{t('catalogue.noResultsDesc')}</p>
                <button type="button" onClick={clearFilters} className="btn-primary mt-6">
                  {t('catalogue.clearFilters')}
                </button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </>
  )
}
