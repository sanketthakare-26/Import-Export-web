import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { useAuth } from '../context/AuthContext'
import AuthShell from '../components/auth/AuthShell'

export default function RegisterPage() {
  const { t } = useLanguage()
  const { register } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const redirect = params.get('redirect') || '/dashboard'
  const initialRole = params.get('role') === 'exporter' ? 'exporter' : 'buyer'

  const [form, setForm] = useState({
    name: '',
    phone: '',
    role: initialRole,
    country: '',
    company: '',
  })
  const [errors, setErrors] = useState({})

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined, form: undefined }))
  }

  const handlePhoneChange = (value) => {
    const digitsOnly = value.replace(/\D/g, '').slice(0, 10)
    setField('phone', digitsOnly)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = t('auth.validation.nameRequired')
    if (!form.phone.trim()) next.phone = t('auth.validation.phoneRequired')
    else if (!/^\d{10}$/.test(form.phone)) next.phone = t('auth.validation.phoneInvalid')
    if (!form.country.trim()) next.country = t('auth.validation.countryRequired')
    setErrors(next)
    if (Object.keys(next).length > 0) return

    const result = register(form)
    if (!result.ok) {
      setErrors({ form: t('auth.validation.phoneExists') })
      return
    }
    navigate(redirect, { replace: true })
  }

  return (
    <AuthShell title={t('auth.registerTitle')} subtitle={t('auth.registerSubtitle')}>
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {errors.form && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {errors.form}
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="reg-name" className="mb-1.5 block text-xs font-bold text-forest-900">
              {t('auth.name')} *
            </label>
            <input
              id="reg-name"
              value={form.name}
              onChange={(e) => setField('name', e.target.value)}
              placeholder={t('auth.namePlaceholder')}
              className="input-field"
            />
            {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="reg-phone" className="mb-1.5 block text-xs font-bold text-forest-900">
              {t('auth.phone')} *
            </label>
            <input
              id="reg-phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              maxLength={10}
              pattern="\d{10}"
              value={form.phone}
              onChange={(e) => handlePhoneChange(e.target.value)}
              placeholder={t('auth.phonePlaceholder')}
              className="input-field"
            />
            {errors.phone && <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="reg-country" className="mb-1.5 block text-xs font-bold text-forest-900">
              {t('auth.country')} *
            </label>
            <input
              id="reg-country"
              value={form.country}
              onChange={(e) => setField('country', e.target.value)}
              placeholder={t('auth.countryPlaceholder')}
              className="input-field"
            />
            {errors.country && <p className="mt-1.5 text-xs text-red-600">{errors.country}</p>}
          </div>
          <div>
            <label htmlFor="reg-company" className="mb-1.5 block text-xs font-bold text-forest-900">
              {t('auth.company')}
            </label>
            <input
              id="reg-company"
              value={form.company}
              onChange={(e) => setField('company', e.target.value)}
              placeholder={t('auth.companyPlaceholder')}
              className="input-field"
            />
          </div>
        </div>

        <button type="submit" className="btn-primary w-full py-3.5">
          {t('auth.registerButton')} <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      <p className="mt-6 text-sm text-muted">
        {t('auth.hasAccount')}{' '}
        <Link to={`/login${params.get('redirect') ? `?redirect=${encodeURIComponent(redirect)}` : ''}`} className="font-bold text-forest-700 hover:underline">
          {t('auth.loginLink')}
        </Link>
      </p>
      <p className="mt-6 rounded-xl bg-amber-50 px-4 py-3 text-xs text-amber-800">{t('auth.demoNotice')}</p>
    </AuthShell>
  )
}
