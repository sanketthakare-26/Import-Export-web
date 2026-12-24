import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, Building2, UserRound } from 'lucide-react'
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
    email: '',
    password: '',
    confirmPassword: '',
    role: initialRole,
    country: '',
    company: '',
  })
  const [errors, setErrors] = useState({})

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined, form: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = t('auth.validation.nameRequired')
    if (!form.email.trim()) next.email = t('auth.validation.emailRequired')
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = t('auth.validation.emailInvalid')
    if (!form.password) next.password = t('auth.validation.passwordRequired')
    else if (form.password.length < 6) next.password = t('auth.validation.passwordShort')
    if (!form.confirmPassword) next.confirmPassword = t('auth.validation.confirmRequired')
    else if (form.password !== form.confirmPassword) next.confirmPassword = t('auth.validation.passwordMismatch')
    if (!form.country.trim()) next.country = t('auth.validation.countryRequired')
    setErrors(next)
    if (Object.keys(next).length > 0) return

    const result = register(form)
    if (!result.ok) {
      setErrors({ form: t('auth.validation.emailExists') })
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

        <div>
          <span className="mb-2 block text-xs font-bold text-forest-900">{t('auth.accountType')} *</span>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: 'buyer', label: t('auth.buyer'), icon: UserRound },
              { value: 'exporter', label: t('auth.exporter'), icon: Building2 },
            ].map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                type="button"
                onClick={() => setField('role', value)}
                className={`flex flex-col items-start gap-2 rounded-2xl border-2 p-4 text-left transition ${
                  form.role === value
                    ? 'border-forest-800 bg-forest-50 text-forest-900'
                    : 'border-forest-800/10 bg-white text-muted hover:border-forest-300'
                }`}
              >
                <Icon className="h-5 w-5 text-forest-600" />
                <span className="text-xs font-bold leading-snug">{label}</span>
              </button>
            ))}
          </div>
        </div>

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
            <label htmlFor="reg-email" className="mb-1.5 block text-xs font-bold text-forest-900">
              {t('auth.email')} *
            </label>
            <input
              id="reg-email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => setField('email', e.target.value)}
              placeholder={t('auth.emailPlaceholder')}
              className="input-field"
            />
            {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="reg-password" className="mb-1.5 block text-xs font-bold text-forest-900">
              {t('auth.password')} *
            </label>
            <input
              id="reg-password"
              type="password"
              autoComplete="new-password"
              value={form.password}
              onChange={(e) => setField('password', e.target.value)}
              placeholder={t('auth.passwordPlaceholder')}
              className="input-field"
            />
            {errors.password && <p className="mt-1.5 text-xs text-red-600">{errors.password}</p>}
          </div>
          <div>
            <label htmlFor="reg-confirm" className="mb-1.5 block text-xs font-bold text-forest-900">
              {t('auth.confirmPassword')} *
            </label>
            <input
              id="reg-confirm"
              type="password"
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={(e) => setField('confirmPassword', e.target.value)}
              placeholder={t('auth.confirmPasswordPlaceholder')}
              className="input-field"
            />
            {errors.confirmPassword && <p className="mt-1.5 text-xs text-red-600">{errors.confirmPassword}</p>}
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
