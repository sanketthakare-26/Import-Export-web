import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Lock, Send } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { formatPrice } from '../data/products'
import Container from '../components/ui/Container'
import NotFoundPage from './NotFoundPage'

export default function EnquiryPage() {
  const { id } = useParams()
  const { language, t } = useLanguage()
  const { isAuthenticated, user } = useAuth()
  const { getProductById, addEnquiry } = useData()
  const navigate = useNavigate()

  const product = getProductById(id)
  const [form, setForm] = useState({ quantity: '', targetPrice: '', destination: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  if (!product) return <NotFoundPage />

  if (!isAuthenticated) {
    return (
      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-forest-800 text-gold-300 shadow-card">
          <Lock className="h-7 w-7" />
        </span>
        <h1 className="mt-6 font-display text-2xl font-semibold text-forest-900 sm:text-3xl">
          {t('enquiry.loginRequiredTitle')}
        </h1>
        <p className="mt-3 max-w-md text-sm text-muted">{t('enquiry.loginRequiredMessage')}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to={`/login?redirect=${encodeURIComponent(`/enquiry/${id}`)}`} className="btn-primary">
            {t('enquiry.loginButton')}
          </Link>
          <Link to={`/register?redirect=${encodeURIComponent(`/enquiry/${id}`)}`} className="btn-outline">
            {t('enquiry.registerButton')}
          </Link>
        </div>
      </Container>
    )
  }

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.quantity.trim()) next.quantity = t('enquiry.validation.quantityRequired')
    else if (Number(form.quantity) <= 0 || Number.isNaN(Number(form.quantity)))
      next.quantity = t('enquiry.validation.quantityInvalid')
    if (!form.destination.trim()) next.destination = t('enquiry.validation.destinationRequired')
    if (!form.message.trim()) next.message = t('enquiry.validation.messageRequired')
    else if (form.message.trim().length < 10) next.message = t('enquiry.validation.messageShort')
    setErrors(next)
    if (Object.keys(next).length > 0) return

    addEnquiry({
      productId: product.id,
      productName: product.name[language] || product.name.en,
      buyerName: user.name,
      buyerEmail: user.email,
      buyerCountry: user.country,
      quantity: Number(form.quantity),
      targetPrice: form.targetPrice ? Number(form.targetPrice) : null,
      destination: form.destination.trim(),
      message: form.message.trim(),
    })
    setSent(true)
  }

  return (
    <Container className="py-10 sm:py-14">
      <Link
        to={`/products/${product.id}`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 hover:text-forest-950"
      >
        <ArrowLeft className="h-4 w-4" /> {t('product.backToCatalogue')}
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="rounded-3xl border border-forest-800/10 bg-white p-7 shadow-card sm:p-9">
            {sent ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-14 w-14 text-forest-600" />
                <h1 className="mt-5 font-display text-2xl font-semibold text-forest-900">
                  {t('enquiry.successTitle')}
                </h1>
                <p className="mx-auto mt-3 max-w-lg text-sm text-muted">{t('enquiry.successMessage')}</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Link to={`/products/${product.id}`} className="btn-outline">
                    {t('enquiry.backToProduct')}
                  </Link>
                  <button type="button" onClick={() => navigate('/dashboard')} className="btn-primary">
                    {t('enquiry.viewDashboard')}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <span className="badge bg-forest-50 text-forest-700">{t('common.demoBadge')}</span>
                <h1 className="mt-4 font-display text-2xl font-semibold text-forest-900 sm:text-3xl">
                  {t('enquiry.title')}
                </h1>
                <p className="mt-2 text-sm text-muted">{t('enquiry.subtitle')}</p>

                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enq-quantity" className="mb-1.5 block text-xs font-bold text-forest-900">
                        {t('enquiry.quantityLabel')} *
                      </label>
                      <input
                        id="enq-quantity"
                        type="number"
                        min="0"
                        step="any"
                        value={form.quantity}
                        onChange={(e) => setField('quantity', e.target.value)}
                        placeholder={t('enquiry.quantityPlaceholder')}
                        className="input-field"
                      />
                      {errors.quantity && <p className="mt-1.5 text-xs text-red-600">{errors.quantity}</p>}
                    </div>
                    <div>
                      <label htmlFor="enq-price" className="mb-1.5 block text-xs font-bold text-forest-900">
                        {t('enquiry.targetPriceLabel')}
                      </label>
                      <input
                        id="enq-price"
                        type="number"
                        min="0"
                        step="any"
                        value={form.targetPrice}
                        onChange={(e) => setField('targetPrice', e.target.value)}
                        placeholder={t('enquiry.targetPricePlaceholder')}
                        className="input-field"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="enq-destination" className="mb-1.5 block text-xs font-bold text-forest-900">
                      {t('enquiry.destinationLabel')} *
                    </label>
                    <input
                      id="enq-destination"
                      value={form.destination}
                      onChange={(e) => setField('destination', e.target.value)}
                      placeholder={t('enquiry.destinationPlaceholder')}
                      className="input-field"
                    />
                    {errors.destination && <p className="mt-1.5 text-xs text-red-600">{errors.destination}</p>}
                  </div>
                  <div>
                    <label htmlFor="enq-message" className="mb-1.5 block text-xs font-bold text-forest-900">
                      {t('enquiry.messageLabel')} *
                    </label>
                    <textarea
                      id="enq-message"
                      rows={6}
                      value={form.message}
                      onChange={(e) => setField('message', e.target.value)}
                      placeholder={t('enquiry.messagePlaceholder')}
                      className="input-field resize-none"
                    />
                    {errors.message && <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>}
                  </div>
                  <button type="submit" className="btn-gold px-8 py-3.5">
                    {t('enquiry.submit')} <Send className="h-4 w-4" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="overflow-hidden rounded-3xl border border-forest-800/10 bg-white shadow-soft lg:sticky lg:top-24">
            <img
              src={product.image}
              alt={product.name[language] || product.name.en}
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-forest-500">
                {t('enquiry.productLabel')}
              </p>
              <h2 className="mt-1 font-display text-lg font-bold text-forest-900">
                {product.name[language] || product.name.en}
              </h2>
              <p className="price-figure mt-3 font-sans text-xl font-bold text-forest-900">
                {formatPrice(product.price, product.currency || 'INR')}
                <span className="ml-1 text-xs font-normal text-muted">/ MT</span>
              </p>
              <div className="mt-4 space-y-2 border-t border-forest-800/10 pt-4 text-xs text-muted">
                <p>{t('product.availableQuantity')}: <strong className="text-ink">{product.quantity} MT</strong></p>
                <p>{t('product.exporter')}: <strong className="text-ink">{product.exporter?.name}</strong></p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </Container>
  )
}
