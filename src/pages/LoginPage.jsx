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

  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState({})

  const handlePhoneChange = (value) => {
    const digitsOnly = value.replace(/\D/g, '').slice(0, 10)
    setPhone(digitsOnly)
    setErrors({})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (!phone.trim()) next.phone = t('auth.validation.phoneRequired')
    else if (!/^\d{10}$/.test(phone)) next.phone = t('auth.validation.phoneInvalid')
    setErrors(next)
    if (Object.keys(next).length > 0) return

    const result = login(phone)
    if (!result.ok) {
      setErrors({ form: 'No account found with this 10-digit phone number. Please register below.' })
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
          <label htmlFor="login-phone" className="mb-1.5 block text-xs font-bold text-forest-900">
            {t('auth.phone')} *
          </label>
          <input
            id="login-phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            maxLength={10}
            pattern="\d{10}"
            value={phone}
            onChange={(e) => handlePhoneChange(e.target.value)}
            placeholder={t('auth.phonePlaceholder')}
            className="input-field"
          />
          {errors.phone && <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>}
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
