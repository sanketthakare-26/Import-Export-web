import { Link } from 'react-router-dom'
import { ArrowLeft, Sprout } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import Container from '../components/ui/Container'

export default function NotFoundPage() {
  const { t } = useLanguage()

  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-forest-800 text-gold-300 shadow-card">
        <Sprout className="h-8 w-8" />
      </span>
      <p className="mt-6 font-display text-6xl font-extrabold text-forest-200">404</p>
      <h1 className="mt-2 font-display text-2xl font-extrabold text-forest-900 sm:text-3xl">
        {t('notFound.title')}
      </h1>
      <p className="mt-3 max-w-md text-sm text-muted">{t('notFound.description')}</p>
      <Link to="/" className="btn-primary mt-7">
        <ArrowLeft className="h-4 w-4" /> {t('notFound.backHome')}
      </Link>
    </Container>
  )
}
