import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import { useAuth } from '../../context/AuthContext'
import Container from '../ui/Container'

const HERO_IMAGES = [
  { src: '/images/editorial/editorial-harvest.jpg', label: 'Golden Wheat Harvest', tag: 'Direct Origin' },
  { src: '/images/products/fresh-mangoes.jpg', label: 'Fresh Alphonso Mangoes', tag: 'Fresh Fruits' },
  { src: '/images/products/fresh-onions.jpg', label: 'Farm-Fresh Red Onions', tag: 'Fresh Vegetables' },
  { src: '/images/products/basmati-rice.jpg', label: '1121 Basmati Rice', tag: 'Grains & Rice' },
  { src: '/images/products/pomegranates.jpg', label: 'Bhagwa Pomegranates', tag: 'Fresh Fruits' },
  { src: '/images/products/turmeric.jpg', label: 'Salem Turmeric & Spices', tag: 'Spices' },
  { src: '/images/editorial/editorial-quality.jpg', label: 'Quality-Graded Commodities', tag: 'Verified Lots' },
  { src: '/images/editorial/editorial-export.jpg', label: 'Global Port Export', tag: 'Worldwide' },
]

const QUICK_CATEGORIES = [
  {
    title: 'Vegetables',
    image: '/images/products/fresh-onions.jpg',
    to: '/products?category=fresh-vegetables',
  },
  {
    title: 'Fruits',
    image: '/images/products/fresh-mangoes.jpg',
    to: '/products?category=fresh-fruits',
  },
  {
    title: 'Grains',
    image: '/images/products/basmati-rice.jpg',
    to: '/products?category=grains',
  },
]

const SLIDE_INTERVAL_MS = 2000

export default function Hero() {
  const { t } = useLanguage()
  const { isAuthenticated } = useAuth()
  const [activeSlide, setActiveSlide] = useState(0)
  const [scrollY, setScrollY] = useState(0)
  const importerTarget = isAuthenticated ? '/importer-onboarding' : '/login?redirect=%2Fimporter-onboarding'

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_IMAGES.length)
    }, SLIDE_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        setScrollY(Math.min(window.scrollY, 520))
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  const currentImage = HERO_IMAGES[activeSlide]

  return (
    <section className="relative isolate overflow-hidden bg-forest-950">
      {/* 2-second auto-scrolling produce & farm image track with high visibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 overflow-hidden will-change-transform"
        style={{ transform: `translate3d(0, ${scrollY * 0.16}px, 0)` }}
      >
        <div
          className="flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${activeSlide * 100}%)` }}
        >
          {HERO_IMAGES.map((image, index) => (
            <div key={image.src} className="relative h-full w-full shrink-0 overflow-hidden">
              <img
                src={image.src}
                alt=""
                className={`h-full w-full object-cover object-center brightness-105 contrast-105 transition-transform duration-[2000ms] ease-out ${
                  index === activeSlide ? 'scale-105' : 'scale-100'
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Lighter directional scrim so background produce & farm images stay bright and visible */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/85 via-forest-950/50 to-forest-950/15" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950/55 via-transparent to-transparent" />

      <Container className="relative py-20 sm:py-24 lg:py-32">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="animate-fadeUp lg:col-span-7">
            <span className="eyebrow eyebrow-light drop-shadow-sm">{t('hero.eyebrow')}</span>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-white drop-shadow-sm sm:text-5xl lg:text-[4rem]">
              {t('hero.headline')}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/95 drop-shadow-sm sm:text-lg">
              {t('hero.subheading')}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/products" className="btn-gold px-7 py-3.5 text-sm shadow-lg sm:text-base">
                {t('hero.exploreProducts')} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={importerTarget}
                className="btn border border-white/50 bg-forest-950/35 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white hover:text-forest-900 sm:text-base"
              >
                {t('hero.becomeImporter')}
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/25 pt-5">
              <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-xs font-semibold uppercase tracking-[0.08em] text-white/95">
                <span>{t('product.verifiedSupplier')}</span>
                <span>{t('hero.statLabel')}</span>
              </div>

              <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero showcase slides">
                {HERO_IMAGES.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    role="tab"
                    aria-selected={index === activeSlide}
                    aria-label={image.label}
                    onClick={() => setActiveSlide(index)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      index === activeSlide
                        ? 'w-7 bg-gold-300'
                        : 'w-2 bg-white/45 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right-side visual Produce Gallery Card */}
          <div className="animate-fadeUp hidden lg:col-span-5 lg:block" style={{ animationDelay: '120ms' }}>
            <div className="overflow-hidden rounded-3xl border border-white/20 bg-cream/95 p-5 text-forest-900 shadow-card-hover backdrop-blur-md">
              {/* Live synced preview image */}
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-forest-100">
                <img
                  src={currentImage.src}
                  alt={currentImage.label}
                  className="h-full w-full object-cover transition-all duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-forest-950/80 via-forest-950/35 to-transparent px-4 pb-3 pt-8 text-white">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-300">
                      {currentImage.tag}
                    </span>
                    <p className="font-display text-base font-semibold leading-tight">{currentImage.label}</p>
                  </div>
                  <span className="price-figure rounded-full bg-gold-300 px-2.5 py-1 text-xs font-bold text-forest-950">
                    {t('hero.statValue')}
                  </span>
                </div>
              </div>

              {/* Quick visual thumbnails: Vegetables, Fruits, Grains */}
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {QUICK_CATEGORIES.map((item) => (
                  <Link
                    key={item.title}
                    to={item.to}
                    className="group relative overflow-hidden rounded-xl border border-forest-900/10 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-400 hover:shadow-card"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="flex items-center justify-between px-2.5 py-2">
                      <span className="text-xs font-bold text-forest-900">{item.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-forest-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-forest-900/10 pt-3.5">
                <p className="text-xs font-medium text-muted">{t('hero.cardTitle')}</p>
                <div className="flex gap-1.5">
                  {['1006', '0713', '0910'].map((hs) => (
                    <span
                      key={hs}
                      className="rounded bg-forest-50 px-2 py-0.5 text-[10px] font-bold tracking-[0.05em] text-forest-800"
                    >
                      HS {hs}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>

      <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-cream to-transparent" />
    </section>
  )
}
