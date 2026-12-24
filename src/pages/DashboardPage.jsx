import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Edit3, Inbox, Lock, PackagePlus, Plus, Trash2 } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { categories, getCategory } from '../data/categories'
import { formatPrice } from '../data/products'
import Container from '../components/ui/Container'

const emptyForm = {
  name: '',
  category: 'grains',
  location: '',
  price: '',
  quantity: '',
  grade: '',
  packaging: '',
  description: '',
  image: '',
  availability: 'in-stock',
}

export default function DashboardPage() {
  const { language, t } = useLanguage()
  const { user, isAuthenticated } = useAuth()
  const { customProducts, enquiries, addProduct, updateProduct, deleteProduct } = useData()
  const [tab, setTab] = useState('listings')
  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [toast, setToast] = useState('')

  if (!isAuthenticated) {
    return (
      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-forest-800 text-gold-300 shadow-card">
          <Lock className="h-7 w-7" />
        </span>
        <h1 className="mt-6 font-display text-2xl font-extrabold text-forest-900 sm:text-3xl">
          {t('enquiry.loginRequiredTitle')}
        </h1>
        <p className="mt-3 max-w-md text-sm text-muted">{t('enquiry.loginRequiredMessage')}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/login?redirect=/dashboard" className="btn-primary">
            {t('auth.loginButton')}
          </Link>
          <Link to="/register?redirect=/dashboard" className="btn-outline">
            {t('auth.registerButton')}
          </Link>
        </div>
      </Container>
    )
  }

  const canManage = user?.role === 'exporter'

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const openCreate = () => {
    setEditingId(null)
    setForm(emptyForm)
    setErrors({})
    setFormOpen(true)
  }

  const openEdit = (product) => {
    setEditingId(product.id)
    setForm({
      name: product.name[language] || product.name.en,
      category: product.category,
      location: product.location[language] || product.location.en,
      price: String(product.price),
      quantity: String(product.quantity),
      grade: product.grade?.[language] || product.grade?.en || '',
      packaging: product.packaging?.[language] || product.packaging?.en || '',
      description: product.description?.[language] || product.description?.en || '',
      image: product.image || '',
      availability: product.availability || 'in-stock',
    })
    setErrors({})
    setFormOpen(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = t('dashboard.form.validation.nameRequired')
    if (!form.category) next.category = t('dashboard.form.validation.categoryRequired')
    if (!form.location.trim()) next.location = t('dashboard.form.validation.locationRequired')
    if (!form.price || Number(form.price) <= 0) next.price = t('dashboard.form.validation.priceInvalid')
    if (!form.quantity || Number(form.quantity) <= 0) next.quantity = t('dashboard.form.validation.quantityInvalid')
    if (!form.description.trim()) next.description = t('dashboard.form.validation.descriptionRequired')
    setErrors(next)
    if (Object.keys(next).length > 0) return

    const localized = (value) => ({ en: value, hi: value, mr: value })
    const payload = {
      name: localized(form.name.trim()),
      category: form.category,
      location: localized(form.location.trim()),
      price: Number(form.price),
      currency: 'INR',
      unit: 'MT',
      quantity: Number(form.quantity),
      moq: 5,
      grade: localized(form.grade.trim() || t('common.premium')),
      packaging: localized(form.packaging.trim() || t('product.notSpecified')),
      description: localized(form.description.trim()),
      availability: form.availability,
      image: form.image.trim() || '/images/editorial/editorial-harvest.jpg',
      harvestSeason: localized(t('product.notSpecified')),
      exporter: { name: user.company || user.name, location: form.location.trim(), since: String(new Date().getFullYear()) },
    }

    if (editingId) updateProduct(editingId, payload)
    else addProduct(payload)
    setFormOpen(false)
    setToast(t('dashboard.saved'))
    setTimeout(() => setToast(''), 3500)
  }

  const handleDelete = (id) => {
    deleteProduct(id)
    setToast(t('dashboard.deleted'))
    setTimeout(() => setToast(''), 3500)
  }

  return (
    <>
      <section className="bg-forest-900 py-12 text-white sm:py-14">
        <Container>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-gold-300">
            {t('dashboard.eyebrow')}
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">{t('dashboard.title')}</h1>
          <p className="mt-2 text-sm text-white/75">{t('dashboard.subtitle')}</p>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        {toast && (
          <div className="mb-6 rounded-2xl border border-forest-200 bg-forest-50 px-5 py-3 text-sm font-semibold text-forest-800">
            {toast}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-forest-800/10 pb-5">
          <div className="flex gap-2">
            {[
              ['listings', t('dashboard.tabs.listings')],
              ['enquiries', t('dashboard.tabs.enquiries')],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                  tab === key ? 'bg-forest-800 text-white' : 'text-forest-800 hover:bg-forest-50'
                }`}
              >
                {label}
                {key === 'enquiries' && enquiries.length > 0 && (
                  <span className="ml-2 rounded-full bg-gold-300 px-2 py-0.5 text-[11px] text-forest-950">
                    {enquiries.length}
                  </span>
                )}
              </button>
            ))}
          </div>
          {tab === 'listings' && canManage && (
            <button type="button" onClick={openCreate} className="btn-primary">
              <Plus className="h-4 w-4" /> {t('dashboard.addListing')}
            </button>
          )}
        </div>

        {tab === 'listings' ? (
          !canManage ? (
            <div className="mt-8 rounded-3xl border border-forest-800/8 bg-white p-8 text-center shadow-soft">
              <PackagePlus className="mx-auto h-10 w-10 text-forest-500" />
              <p className="mt-4 text-sm font-semibold text-forest-900">{t('dashboard.roleNote')}</p>
              <Link to="/register?role=exporter" className="btn-primary mt-5">
                {t('dashboard.switchAccount')} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : formOpen ? (
            <div className="mt-8 max-w-3xl rounded-3xl border border-forest-800/8 bg-white p-7 shadow-card sm:p-9">
              <h2 className="font-display text-xl font-bold text-forest-900">
                {editingId ? t('dashboard.editListing') : t('dashboard.addListing')}
              </h2>
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="dash-name" className="mb-1.5 block text-xs font-bold text-forest-900">
                      {t('dashboard.form.name')} *
                    </label>
                    <input id="dash-name" value={form.name} onChange={(e) => setField('name', e.target.value)} className="input-field" />
                    {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="dash-category" className="mb-1.5 block text-xs font-bold text-forest-900">
                      {t('dashboard.form.category')} *
                    </label>
                    <select
                      id="dash-category"
                      value={form.category}
                      onChange={(e) => setField('category', e.target.value)}
                      className="input-field"
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>{cat.name[language]}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="dash-location" className="mb-1.5 block text-xs font-bold text-forest-900">
                      {t('dashboard.form.location')} *
                    </label>
                    <input id="dash-location" value={form.location} onChange={(e) => setField('location', e.target.value)} className="input-field" />
                    {errors.location && <p className="mt-1.5 text-xs text-red-600">{errors.location}</p>}
                  </div>
                  <div>
                    <label htmlFor="dash-availability" className="mb-1.5 block text-xs font-bold text-forest-900">
                      {t('dashboard.form.availability')}
                    </label>
                    <select
                      id="dash-availability"
                      value={form.availability}
                      onChange={(e) => setField('availability', e.target.value)}
                      className="input-field"
                    >
                      <option value="in-stock">{t('catalogue.availabilityInStock')}</option>
                      <option value="limited">{t('catalogue.availabilityLimited')}</option>
                    </select>
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="dash-price" className="mb-1.5 block text-xs font-bold text-forest-900">
                      {t('dashboard.form.price')} *
                    </label>
                    <input id="dash-price" type="number" min="0" value={form.price} onChange={(e) => setField('price', e.target.value)} className="input-field" />
                    {errors.price && <p className="mt-1.5 text-xs text-red-600">{errors.price}</p>}
                  </div>
                  <div>
                    <label htmlFor="dash-quantity" className="mb-1.5 block text-xs font-bold text-forest-900">
                      {t('dashboard.form.quantity')} *
                    </label>
                    <input id="dash-quantity" type="number" min="0" value={form.quantity} onChange={(e) => setField('quantity', e.target.value)} className="input-field" />
                    {errors.quantity && <p className="mt-1.5 text-xs text-red-600">{errors.quantity}</p>}
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="dash-grade" className="mb-1.5 block text-xs font-bold text-forest-900">
                      {t('dashboard.form.grade')}
                    </label>
                    <input id="dash-grade" value={form.grade} onChange={(e) => setField('grade', e.target.value)} className="input-field" />
                  </div>
                  <div>
                    <label htmlFor="dash-packaging" className="mb-1.5 block text-xs font-bold text-forest-900">
                      {t('dashboard.form.packaging')}
                    </label>
                    <input id="dash-packaging" value={form.packaging} onChange={(e) => setField('packaging', e.target.value)} className="input-field" />
                  </div>
                </div>
                <div>
                  <label htmlFor="dash-image" className="mb-1.5 block text-xs font-bold text-forest-900">
                    {t('dashboard.form.image')}
                  </label>
                  <input id="dash-image" type="url" value={form.image} onChange={(e) => setField('image', e.target.value)} className="input-field" />
                </div>
                <div>
                  <label htmlFor="dash-description" className="mb-1.5 block text-xs font-bold text-forest-900">
                    {t('dashboard.form.description')} *
                  </label>
                  <textarea
                    id="dash-description"
                    rows={4}
                    value={form.description}
                    onChange={(e) => setField('description', e.target.value)}
                    className="input-field resize-none"
                  />
                  {errors.description && <p className="mt-1.5 text-xs text-red-600">{errors.description}</p>}
                </div>
                <div className="flex flex-wrap gap-3">
                  <button type="submit" className="btn-primary">{t('dashboard.form.saveListing')}</button>
                  <button type="button" onClick={() => setFormOpen(false)} className="btn-outline">
                    {t('dashboard.form.cancel')}
                  </button>
                </div>
              </form>
            </div>
          ) : customProducts.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-forest-800/8 bg-white p-10 text-center shadow-soft">
              <PackagePlus className="mx-auto h-12 w-12 text-forest-500" />
              <p className="mt-4 text-base font-semibold text-forest-900">{t('dashboard.noListings')}</p>
              <button type="button" onClick={openCreate} className="btn-primary mt-6">
                <Plus className="h-4 w-4" /> {t('dashboard.noListingsCta')}
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {customProducts.map((product) => (
                <div key={product.id} className="overflow-hidden rounded-3xl border border-forest-800/8 bg-white shadow-soft">
                  <img
                    src={product.image}
                    alt={product.name[language] || product.name.en}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="p-5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-forest-500">
                      {getCategory(product.category)?.name[language]}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-forest-900">
                      {product.name[language] || product.name.en}
                    </h3>
                    <p className="mt-2 text-sm font-extrabold text-forest-800">
                      {formatPrice(product.price, product.currency || 'INR')} / MT
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {product.location[language] || product.location.en} · {product.quantity} MT
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-forest-800/8 pt-4">
                      <Link to={`/products/${product.id}`} className="btn-ghost text-xs">
                        {t('common.viewDetails')}
                      </Link>
                      <button type="button" onClick={() => openEdit(product)} className="btn-ghost text-xs text-forest-700">
                        <Edit3 className="h-3.5 w-3.5" /> {t('common.edit')}
                      </button>
                      <button type="button" onClick={() => handleDelete(product.id)} className="btn-ghost text-xs text-red-600">
                        <Trash2 className="h-3.5 w-3.5" /> {t('common.delete')}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : enquiries.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-forest-800/8 bg-white p-10 text-center shadow-soft">
            <Inbox className="mx-auto h-12 w-12 text-forest-500" />
            <p className="mt-4 text-base font-semibold text-forest-900">{t('dashboard.noEnquiries')}</p>
            <Link to="/products" className="btn-primary mt-6">
              {t('common.exploreProducts')} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {enquiries.map((q) => (
              <div key={q.id} className="rounded-3xl border border-forest-800/8 bg-white p-6 shadow-soft">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-forest-500">
                      {t('dashboard.enquiryFrom')}: <span className="text-forest-900">{q.buyerName}</span> ({q.buyerCountry})
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-forest-900">
                      {t('dashboard.forProduct')}: {q.productName}
                    </h3>
                  </div>
                  <span className="badge bg-forest-50 text-forest-700">{q.quantity} MT</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{q.message}</p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted">
                  <span>{t('enquiry.destinationLabel')}: <strong className="text-ink">{q.destination}</strong></span>
                  {q.targetPrice && <span>{t('enquiry.targetPriceLabel')}: <strong className="text-ink">{formatPrice(q.targetPrice, 'INR')}</strong></span>}
                  <a href={`mailto:${q.buyerEmail}`} className="font-semibold text-forest-700 hover:underline">
                    {q.buyerEmail}
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </Container