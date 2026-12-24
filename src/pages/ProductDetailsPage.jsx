import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Building2, CalendarDays, CheckCircle2, Globe2, MapPin, Package, ShieldCheck, Tag } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { getCategory } from '../data/categories'
import { COUNTRY, formatPrice, getProductGallery } from '../data/products'
import Container from '../components/ui/Container'
import ProductCard from '../components/ui/ProductCard'
import NotFoundPage from './NotFoundPage'

export default function ProductDetailsPage() {
  const { id } = useParams()
  const { language, t } = useLanguage()
  const { isAuthenticated } = useAuth()
  const { getProductById, products } = useData()
  const navigate = useNavigate()
  const [activeImage, setActiveImage] = useState(0)

  const product = getProductById(id)
  if (!product) return <NotFoundPage />

  const gallery = getProductGallery(product)
  const category = getCategory(product.category)
  const enquiryPath = `/enquiry/${product.id}`
  const related = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.featured))
    .slice(0, 3)

  const specs = [
    { icon: Globe2, label: t('product.originCountry'), value: (product.country || COUNTRY)[language] || COUNTRY.en },
    { icon: MapPin, label: t('product.originLocation'), value: (product.location[language] || product.location.en) },
    { icon: Package, label: t('product.availableQuantity'), value: `${product.quantity} MT` },
    { icon: Tag, label: t('product.minimumOrder'), value: product.moq ? `${product.moq} MT` : t('product.notSpecified') },
    { icon: ShieldCheck, label: t('product.grade'), value: (product.grade[language] || product.grade.en) },
    { icon: Package, label: t('product.packaging'), value: (product.packaging?.[language] || product.packaging?.en || t('product.notSpecified')) },
    { icon: CalendarDays, label: t('product.harvestSeason'), value: (product.harvestSeason?.[language] || product.harvestSeason?.en || t('product.notSpecified')) },
  ]

  const handleEnquiry = () => {
    navigate(isAuthenticated ? enquiryPath : `/login?redirect=${encodeURIComponent(enquiryPath)}`)
  }

  return (
    <>
      <div className="border-b border-forest-800/10 bg-white/70">
        <Container className="flex items-center justify-between py-4 text-sm">
          <Link to="/products" className="inline-flex items-center gap-1.5 font-semibold text-forest-700 hover:text-forest-950">
            <ArrowLeft className="h-4 w-4" /> {t('product.backToCatalogue')}
          </Link>
          <span className="badge bg-amber-50 text-amber-800">{t('common.demoBadge')}</span>
        </Container>
      </div>

      <Container className="py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-forest-800/10 bg-white shadow-card">
              <div className="aspect-[4/3] overflow-hidden bg-forest-50">
                <img
                  key={gallery[activeImage].src}
                  src={gallery[activeImage].src}
                  alt={(product.name[language] || product.name.en)}
                  className="h-full w-full animate-fadeUp object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-5 py-3.5 text-xs text-muted">
                <span>{(gallery[activeImage].caption[language] || gallery[activeImage].caption.en || product.name.en)}</span>
                <span className="font-semibold text-forest-700">{activeImage + 1} / {gallery.length}</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-3">
              {gallery.map((item, index) => (
                <button
                  key={item.src + index}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`${t('product.galleryLabel')} ${index + 1}`}
                  className={`aspect-[4/3] overflow-hidden rounded-2xl border-2 transition ${
                    activeImage === index ? 'border-forest-800 shadow-card' : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={item.src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="badge bg-forest-50 text-forest-700">
              {category ? category.name[language] : product.category}
            </span>
            <h1 className="mt-4 font-display text-3xl font-semibold leading-tight text-forest-900 sm:text-4xl">
              {product.name[language] || product.name.en}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span
                className={`badge ${
                  product.availability === 'limited' ? 'bg-amber-100 text-amber-900' : 'bg-forest-50 text-forest-800'
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${product.availability === 'limited' ? 'bg-amber-500' : 'bg-forest-400'}`} />
                {product.availability === 'limited' ? t('common.limitedStock') : t('common.inStock')}
              </span>
              <span className="text-sm text-muted">
                {t('product.availableQuantity')}: <strong className="text-ink">{product.quantity} MT</strong>
              </span>
            </div>

            <div className="mt-6 rounded-3xl border border-forest-800/10 bg-white p-6 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">{t('product.price')}</p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="price-figure font-sans text-3xl font-bold text-forest-900">
                  {formatPrice(product.price, product.currency || 'INR')}
                </span>
                <span className="text-sm text-muted">/ {product.unit || 'MT'}</span>
              </div>
              {product.moq && (
                <p className="mt-2 text-xs text-muted">
                  {t('product.minimumOrder')}: <strong className="text-forest-800">{product.moq} MT</strong>
                </p>
              )}

              <button type="button" onClick={handleEnquiry} className="btn-gold mt-5 w-full py-3.5 text-sm sm:text-base">
                {isAuthenticated ? t('product.enquiryCta') : t('product.loginToEnquire')}
                <ArrowRight className="h-4 w-4" />
              </button>
              {!isAuthenticated && (
                <p className="mt-3 text-center text-xs text-muted">{t('product.enquiryRedirectNotice')}</p>
              )}
            </div>

            <div className="mt-8">
              <h2 className="font-display text-lg font-bold text-forest-900">{t('product.description')}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {product.description?.[language] || product.description?.en}
              </p>
            </div>

            <div className="mt-8">
              <h2 className="font-display text-lg font-bold text-forest-900">{t('product.specifications')}</h2>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                {specs.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3 rounded-2xl border border-forest-800/10 bg-white p-4">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-forest-500" />
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">{label}</dt>
                      <dd className="mt-0.5 text-sm font-semibold text-forest-900">{value}</dd>
                    </div>
                  </div>
                ))}
                {product.hsCode && (
                  <div className="flex items-start gap-3 rounded-2xl border border-forest-800/10 bg-white p-4">
                    <Tag className="mt-0.5 h-4 w-4 shrink-0 text-forest-500" />
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">{t('product.hsCode')}</dt>
                      <dd className="mt-0.5 text-sm font-semibold text-forest-900">{product.hsCode}</dd>
                    </div>
                  </div>
                )}
                {product.moisture && (
                  <div className="flex items-start gap-3 rounded-2xl border border-forest-800/10 bg-white p-4">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-500" />
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">{t('product.moisture')}</dt>
                      <dd className="mt-0.5 text-sm font-semibold text-forest-900">{product.moisture}</dd>
                    </div>
                  </div>
                )}
              </dl>
            </div>

            <div className="mt-8 rounded-3xl border border-forest-800/10 bg-forest-50/70 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-forest-600">{t('product.exporter')}</p>
              <div className="mt-3 flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-forest-800 text-gold-300">
                  <Building2 className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-base font-bold text-forest-900">{product.exporter?.name}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {product.exporter?.location}, {(product.country || COUNTRY)[language] || COUNTRY.en}
                  </p>
                  {product.exporter?.since && (
                    <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-forest-700">
                      <ShieldCheck className="h-3.5 w-3.5" /> {t('product.memberSince')} {product.exporter.since}
                    </p>
                  )}
                </div>
              </div>
              <p className="mt-3 text-[11px] text-muted">{t('product.demoNote')}</p>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-forest-900 sm:text-3xl">
                  {t('product.relatedTitle')}
                </h2>
                <p className="mt-1.5 text-sm text-muted">{t('product.relatedSubtitle')}</p>
              </div>
              <Link to="/products" className="btn-outline">
                {t('featured.viewAll')} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </>
  )
}
