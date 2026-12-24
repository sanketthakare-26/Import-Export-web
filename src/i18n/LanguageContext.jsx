import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { languages, translations } from './translations'

const STORAGE_KEY = 'gat.language'
const LanguageContext = createContext(null)

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && translations[saved]) return saved
  } catch {
    // ignore storage errors
  }
  return 'en'
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = language
    document.title =
      language === 'hi'
        ? `${translations.hi.common.appName} — ${translations.hi.common.tagline}`
        : language === 'mr'
          ? `${translations.mr.common.appName} — ${translations.mr.common.tagline}`
          : `${translations.en.common.appName} — ${translations.en.common.tagline}`
    try {
      localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // ignore storage errors
    }
  }, [language])

  const setLanguage = useCallback((code) => {
    if (translations[code]) setLanguageState(code)
  }, [])

  const t = useCallback(
    (path, fallback = '') => {
      const keys = path.split('.')
      let value = translations[language]
      for (const key of keys) {
        if (value == null) return fallback
        value = value[key]
      }
      return typeof value === 'string' ? value : fallback
    },
    [language],
  )

  const value = useMemo(() => ({ language, setLanguage, t, languages }), [language, setLanguage, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
