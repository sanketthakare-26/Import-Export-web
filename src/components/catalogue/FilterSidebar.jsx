import { RotateCcw, SlidersHorizontal } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import { categories } from '../../data/categories'

export default function FilterSidebar({
  filters,
  onChange,
  onClear,
  locations,
  showClear = false,
  className = '',
}) {
  const { t, language } = useLanguage()

  const setField = (key, value) => onChange({ ...filters, [key]: value })

  const radioClass = (active) =>
    `flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition ${
      active ? 'bg-forest-50 font-bold text-forest-800' : 'text-muted hover:bg-forest-50/60 hover:text-forest-900'
    }`

  return (
    <div className={`rounded-3xl border border-forest-800/10 bg-white p-6 shadow-soft ${className}`}>
      <div className="flex items-center justify-between border-b border-forest-800/10 pb-4">
        <h2 className="flex items-center gap-2 font-display text-base font-bold text-forest-900">
          <SlidersHorizontal className="h-4 w-4 text-forest-500" /> {t('catalogue.filters')}
        </h2>
        {showClear && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 text-xs font-semibold text-forest-600 hover:text-forest-900"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {t('catalogue.clearFilters')}
          </button>
        )}
      </div>

      <div className="mt-5">
        <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-forest-800">{t('catalogue.category')}</h3>
        <div className="mt-3 space-y-0.5">
          <label className={radioClass(!filters.category)}>
            <input
              type="radio"
              name="category"
              checked={!filters.category}
              onChange={() => setField('category', '')}
              className="accent-forest-800"
            />
            {t('catalogue.allCategories')}
          </label>
          {categories.map((cat) => (
            <label key={cat.id} className={radioClass(filters.category === cat.id)}>
              <input
                type="radio"
                name="category"
                checked={filters.category === cat.id}
                onChange={() => setField('category', cat.id)}
                className="accent-forest-800"
              />
              {cat.name[language]}
            </label>
          ))}
        </div>
      </div>

      <div className="mt-6 border-t border-forest-800/10 pt-5">
        <label htmlFor="filter-location" className="text-xs font-bold uppercase tracking-[0.12em] text-forest-800">
          {t('catalogue.location')}
        </label>
        <select
          id="filter-location"
          value={filters.location}
          onChange={(e) => setField('location', e.target.value)}
          className="input-field mt-3"
        >
          <option value="">{t('catalogue.allLocations')}</option>
          {locations.map((loc) => (
            <option key={loc.en} value={loc.en}>
              {loc[language] || loc.en}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6 border-t border-forest-800/10 pt-5">
        <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-forest-800">{t('catalogue.priceRange')}</h3>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <input
            type="number"
            min="0"
            value={filters.minPrice}
            onChange={(e) => setField('minPrice', e.target.value)}
            placeholder={t('catalogue.minPrice')}
            aria-label={t('catalogue.minPrice')}
            className="input-field px-3 py-2.5 text-xs"
          />
          <input
            type="number"
            min="0"
            value={filters.maxPrice}
            onChange={(e) => setField('maxPrice', e.target.value)}
            placeholder={t('catalogue.maxPrice')}
            aria-label={t('catalogue.maxPrice')}
            className="input-field px-3 py-2.5 text-xs"
          />
        </div>
        <p className="mt-2 text-[11px] text-muted/80">{t('catalogue.priceUnitNote')}</p>
      </div>

      <div className="mt-6 border-t border-forest-800/10 pt-5">
        <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-forest-800">{t('catalogue.availability')}</h3>
        <div className="mt-3 space-y-0.5">
          {[
            ['', t('catalogue.availabilityAll')],
            ['in-stock', t('catalogue.availabilityInStock')],
            ['limited', t('catalogue.availabilityLimited')],
          ].map(([value, label]) => (
            <label key={value || 'all'} className={radioClass(filters.availability === value)}>
              <input
                type="radio"
                name="availability"
                checked={filters.availability === value}
                onChange={() => setField('availability', value)}
                className="accent-forest-800"
              />
              {label}
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}
