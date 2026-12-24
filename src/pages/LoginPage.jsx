import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { useAuth } from '../context/AuthContext'
import AuthShell from '../components/auth/AuthShell'

export default function LoginPage() {
  const { t } = useLanguage()
  const { login } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const redirect = params.get('redirect') || '/dashboard'

  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined, form: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.email.trim()) next.email = t('auth.validation.emailRequired')
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = t('auth.validation.emailInvalid')
    if (!form.password) next.password = t('auth.validation.passwordRequired')
    setErrors(next)
    if (Object.keys(next).length > 0) return

    const result = login(form.email, form.password)
    if (!result.ok) {
      setErrors({ form: t('auth.validation.invalidCredentials') })
      return
    }
    navigate(redirect, { replace: true })
  }

  return (
    <AuthShell title={t('auth.loginTitle')} subtitle={t('auth.loginSubtitle')}>
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {errors.form && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {errors.form}
          </div>
        )}
        <div>
          <label htmlFor="login-email" className="mb-1.5 block text-xs font-bold text-forest-900">
            {t('auth.email')} *
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setField('email', e.target.value)}
            placeholder={t('auth.emailPlaceholder')}
            className="input-field"
          />
          {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="login-password" className="mb-1.5 block text-xs font-bold text-forest-900">
            {t('auth.password')} *
          </label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={form.password}
            onChange={(e) => setField('password', e.target.value)}
            placeholder={t('auth.passwordPlaceholder')}
            className="input-field"
          />
          {errors.password && <p className="mt-1.5 text-xs text-red-600">{errors.password}</p>}
        </div>
        <button type="submit" className="btn-primary w-full py-3.5">
          {t('auth.loginButton')} <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      <p className="mt-6 text-sm text-muted">
        {t('auth.noAccount')}{' '}
        <Link to={`/register${params.get('redirect') ? `?redirect=${encodeURIComponent(redirect)}` : ''}`} className="font-bold text-forest-700 hover:underline">
          {t('auth.registerLink')}
        </Link>
      </p>
      <p className="mt-6 rounded-xl bg-amber-50 px-4 py-3 text-xs text-amber-800">{t('auth.demoNotice')}</p>
    </AuthShell>
  )
}
