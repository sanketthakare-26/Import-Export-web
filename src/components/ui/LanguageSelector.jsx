import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Globe2 } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'

export default function LanguageSelector({ dark = false }) {
  const { language, setLanguage, languages, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const active = languages.find((l) => l.code === language) || languages[0]

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t('nav.language')}
        aria-expanded={open}
        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-bold uppercase tracking-[0.08em] transition ${
          dark
            ? 'border border-white/20 text-white hover:bg-white/10'
            : 'border border-forest-900/15 text-forest-900 hover:border-forest-900'
        }`}
      >
        <Globe2 className="h-4 w-4" />
        <span>{active.short}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-40 overflow-hidden rounded-lg border border-forest-900/15 bg-white py-1.5 shadow-card">
          {languages.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => {
                setLanguage(l.code)
                setOpen(false)
              }}
              className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition hover:bg-forest-50 ${
                l.code === language ? 'font-bold text-forest-800' : 'text-ink'
              }`}
            >
              <span>{l.native}</span>
              {l.code === language && <Check className="h-4 w-4 text-forest-500" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
