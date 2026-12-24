import { Link, useNavigate } from 'react-router-dom'
import { ArrowUpRight, MapPin, Package } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import { formatPrice } from '../../data/products'
import { getCategory } from '../../data/categories'
import { useAuth } from '../../context/AuthContext'

export default function ProductCard({ product }) {
  const { language, t } = useLanguage()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const category = getCategory(product.category)
  const stockKey = product.availability === 'limited' ? 'common.limitedStock' : 'common.inStock'

  const handleEnquiry = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const target = `/enquiry/${product.id}`
    navigate(isAuthenticated ? target : `/login?redirect=${encodeURIComponent(target)}`)
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-forest-900/10 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-forest-900/25 hover:shadow-card">
      <Link to={`/products/${product.id}`} className="relative block aspect-[4/3] overflow-hidden bg-forest-50">
        <img
          src={product.image}
          alt={product.name[language] || product.name.en}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-forest-950/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {product.featured && (
          <span className="absolute left-4 top-4 badge bg-gold-300 text-forest-950">
            {t('common.premium')}
          </span>
        )}
        <span
          className={`absolute right-4 top-4 badge backdrop-blur-sm ${
            product.availability === 'limited' ? 'bg-amber-100/95 text-amber-900' : 'bg-white/95 text-forest-800'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${product.availability === 'limited' ? 'bg-amber-500' : 'bg-forest-400'}`}
          />
          {t(stockKey)}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-forest-500">
            {category ? category.name[language] : product.category}
          </span>
        </div>

        <Link to={`/products/${product.id}`} className="mt-1.5 block">
          <h3 className="text-xl font-semibold leading-snug text-forest-900 transition-colors group-hover:text-forest-600">
            {product.name[language] || product.name.en}
          </h3>
        </Link>

        <div className="mt-3 space-y-1.5 text-xs text-muted">
          <p className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-forest-400" />
            <span>
              {product.location[language] || product.location.en},{' '}
              {(product.country || { en: 'India', hi: 'भारत', mr: 'भारत' })[language]}
            </span>
          </p>
          <p className="flex items-center gap-1.5">
            <Package className="h-3.5 w-3.5 shrink-0 text-forest-400" />
            <span>
              {t('product.availableQuantity')}: <strong className="font-semibold text-ink">{product.quantity} MT</strong>
            </span>
          </p>
        </div>

        <p className="mt-3 line-clamp-2 text-xs font-medium text-forest-700">
          {product.grade[language] || product.grade.en}
        </p>

        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between border-t border-forest-900/10 pt-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">{t('product.price')}</p>
              <p className="price-figure mt-0.5 font-sans text-xl font-bold text-forest-900">
                {formatPrice(product.price, product.currency)}
                <span className="ml-1 text-xs font-medium text-muted">/ MT</span>
              </p>
            </div>
            <button
              type="button"
              onClick={handleEnquiry}
              className="rounded-md border border-forest-900/15 p-2.5 text-forest-900 transition hover:border-forest-900 hover:bg-forest-900 hover:text-white"
              title={t('common.sendEnquiry')}
              aria-label={t('common.sendEnquiry')}
            >
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
          <Link
            to={`/products/${product.id}`}
            className="btn mt-3 w-full border border-forest-900/15 py-2.5 text-sm text-forest-900 hover:border-forest-900 hover:bg-forest-900 hover:text-white"
          >
            {t('common.viewDetails')}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  )
}
