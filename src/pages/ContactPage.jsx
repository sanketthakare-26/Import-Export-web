import { useState } from 'react'
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import Container from '../components/ui/Container'

export default function ContactPage() {
  const { t } = useLanguage()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = t('contact.validation.nameRequired')
    if (!form.email.trim()) next.email = t('contact.validation.emailRequired')
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = t('contact.validation.emailInvalid')
    if (!form.subject.trim()) next.subject = t('contact.validation.subjectRequired')
    if (!form.message.trim()) next.message = t('contact.validation.messageRequired')
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const details = [
    { icon: MapPin, label: t('contact.addressLabel'), value: t('footer.address') },
    { icon: Mail, label: t('contact.emailLabel'), value: t('footer.email') },
    { icon: Phone, label: t('contact.phoneLabel'), value: t('footer.phone') },
    { icon: Clock, label: t('contact.hoursLabel'), value: t('footer.hours') },
  ]

  return (
    <>
      <section className="bg-forest-900 py-12 text-white sm:py-16">
        <Container>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-gold-300">
            {t('contact.eyebrow')}
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl">{t('contact.title')}</h1>
          <p className="mt-3 max-w-2xl text-sm text-white/75 sm:text-base">{t('contact.subtitle')}</p>
        </Container>
      </section>

      <Container className="py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-forest-800/8 bg-white p-7 shadow-card sm:p-9">
              <h2 className="font-display text-xl font-bold text-forest-900">{t('contact.formTitle')}</h2>
              {sent ? (
                <div className="mt-8 rounded-2xl border border-forest-200 bg-forest-50 p-7 text-center">
                  <CheckCircle2 className="mx-auto h-11 w-11 text-forest-600" />
                  <h3 className="mt-4 font-display text-lg font-bold text-forest-900">{t('contact.successTitle')}</h3>
                  <p className="mt-2 text-sm text-muted">{t('contact.successMessage')}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm({ name: '', email: '', subject: '', message: '' })
                      setSent(false)
                    }}
                    className="btn-outline mt-5"
                  >
                    {t('contact.send')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-1.5 block text-xs font-bold text-forest-900">
                        {t('contact.name')} *
                      </label>
                      <input
                        id="contact-name"
                        value={form.name}
                        onChange={(e) => setField('name', e.target.value)}
                        className="input-field"
                      />
                      {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="mb-1.5 block text-xs font-bold text-forest-900">
                        {t('contact.email')} *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setField('email', e.target.value)}
                        className="input-field"
                      />
                      {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-bold text-forest-900">
                      {t('contact.subject')} *
                    </label>
                    <input
                      id="contact-subject"
                      value={form.subject}
                      onChange={(e) => setField('subject', e.target.value)}
                      placeholder={t('contact.subjectPlaceholder')}
                      className="input-field"
                    />
                    {errors.subject && <p className="mt-1.5 text-xs text-red-600">{errors.subject}</p>}
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="mb-1.5 block text-xs font-bold text-forest-900">
                      {t('contact.message')} *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setField('message', e.target.value)}
                      placeholder={t('contact.messagePlaceholder')}
                      className="input-field resize-none"
                    />
                    {errors.message && <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>}
                  </div>
                  <button type="submit" className="btn-primary w-full py-3.5 sm:w-auto">
                    {t('contact.send')} <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-forest-800 p-7 text-white shadow-card sm:p-9">
              <h2 className="font-display text-xl font-bold">{t('contact.detailsTitle')}</h2>
              <div className="mt-7 space-y-6">
                {details.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-gold-300">{label}</p>
                      <p className="mt-1 text-sm text-white/85">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </>
  )
}
