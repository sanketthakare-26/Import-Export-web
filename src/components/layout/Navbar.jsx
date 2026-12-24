import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown, LogOut, Menu, Sprout, User, X } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import { useAuth } from '../../context/AuthContext'
import LanguageSelector from '../ui/LanguageSelector'

export default function Navbar() {
  const { t } = useLanguage()
  const { user, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    setMobileOpen(false)
    setAccountOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { to: '/', label: t('nav.home'), end: true },
    { to: '/products', label: t('nav.products') },
    { to: '/categories', label: t('nav.categories') },
    { to: '/about', label: t('nav.about') },
    { to: '/contact', label: t('nav.contact') },
  ]

  const handleLogout = () => {
    logout()
    setAccountOpen(false)
    navigate('/')
  }

  const accountMenu = (
    <div className="relative">
      <button
        type="button"
        onClick={() => setAccountOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-md border border-forest-900/15 bg-white px-3 py-1.5 text-sm font-semibold text-forest-900 transition hover:border-forest-900"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-forest-800 text-xs font-bold text-white">
          {(user?.name || 'U').charAt(0).toUpperCase()}
        </span>
        <span className="hidden max-w-[110px] truncate sm:inline">{user?.name}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${accountOpen ? 'rotate-180' : ''}`} />
      </button>
      {accountOpen && (
        <div className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-lg border border-forest-900/15 bg-white py-2 shadow-card">
          <div className="border-b border-forest-800/10 px-4 py-2.5">
            <p className="truncate text-sm font-bold text-forest-900">{user?.name}</p>
            <p className="truncate text-xs text-muted">{user?.email}</p>
            <span className="mt-1.5 inline-block rounded-full bg-forest-50 px-2 py-0.5 text-[11px] font-semibold text-forest-700">
              {user?.role === 'exporter' ? t('auth.roleExporterShort') : t('auth.roleBuyerShort')}
            </span>
          </div>
          <Link
            to="/dashboard"
            className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-ink transition hover:bg-forest-50"
          >
            <User className="h-4 w-4 text-forest-500" /> {t('nav.myListings')}
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm font-medium text-red-700 transition hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" /> {t('nav.logout')}
          </button>
        </div>
      )}
    </div>
  )

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled ? 'border-b border-forest-800/10 bg-cream/95 shadow-soft backdrop-blur-lg' : 'bg-cream/90 backdrop-blur'
      }`}
    >
      <div className="container-page flex h-[74px] items-center justify-between gap-4">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label={t('common.appName')}>
          <span className="flex h-10 w-10 items-center justify-center rounded-md border border-forest-900 bg-forest-800 text-gold-300">
            <Sprout className="h-5 w-5" strokeWidth={2} />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold text-forest-900 sm:text-xl">
              {t('common.appName')}
            </span>
            <span className="hidden text-[9px] font-bold uppercase tracking-[0.2em] text-forest-600 sm:block">
              {t('common.tagline')}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `relative px-3.5 py-2 text-sm font-medium transition ${
                  isActive ? 'text-forest-900' : 'text-forest-900/75 hover:text-forest-900'
                } after:absolute after:inset-x-3.5 after:bottom-0 after:h-0.5 after:bg-gold-400 after:transition-opacity ${
                  isActive ? 'after:opacity-100' : 'after:opacity-0'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <LanguageSelector />
          {user ? (
            accountMenu
          ) : (
            <>
              <Link to="/login" className="btn px-4 py-2 text-sm text-forest-800 hover:bg-forest-50">
                {t('nav.login')}
              </Link>
              <Link to="/register" className="btn-primary px-5 py-2.5 text-sm">
                {t('nav.register')}
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSelector />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? t('nav.closeMenu') : t('nav.menu')}
            className="rounded-md border border-forest-900/15 bg-white p-2.5 text-forest-900"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-forest-800/10 bg-cream shadow-card lg:hidden">
          <div className="container-page flex flex-col gap-1 py-4">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isActive ? 'bg-forest-800 text-white' : 'text-forest-900 hover:bg-forest-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-forest-800/10 pt-4">
              {user ? (
                <>
                  <div className="px-2 text-xs text-muted">
                    {t('auth.welcomeMessage')} <strong className="text-forest-900">{user.name}</strong>
                  </div>
                  <Link to="/dashboard" className="btn-primary w-full">
                    {t('nav.myListings')}
                  </Link>
                  <button type="button" onClick={handleLogout} className="btn-outline w-full text-red-700">
                    <LogOut className="h-4 w-4" /> {t('nav.logout')}
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn-outline w-full">
                    {t('nav.login')}
                  </Link>
                  <Link to="/register" className="btn-primary w-full">
                    {t('nav.register')}
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
