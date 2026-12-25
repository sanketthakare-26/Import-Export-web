import { useLanguage } from '../i18n/LanguageContext'
import { products } from '../data/products'
import Hero from '../components/home/Hero'
import TrustStats from '../components/home/TrustStats'
import ProduceGalleryStrip from '../components/home/ProduceGalleryStrip'
import FeaturedProducts from '../components/home/FeaturedProducts'
import CategoryGrid from '../components/home/CategoryGrid'
import WhyChooseUs from '../components/home/WhyChooseUs'
import HowItWorks from '../components/home/HowItWorks'
import ExporterCTA from '../components/home/ExporterCTA'
import Testimonials from '../components/home/Testimonials'

export default function HomePage() {
  const { t } = useLanguage()
  const featured = products.filter((p) => p.featured).slice(0, 6)
  const indian = products.slice(6, 12)

  return (
    <>
      <Hero />
      <TrustStats />
      <ProduceGalleryStrip />
      <FeaturedProducts
        eyebrow={t('featured.eyebrow')}
        title={t('featured.title')}
        subtitle={t('featured.subtitle')}
        actionLabel={t('featured.viewAll')}
        items={featured}
      />
      <CategoryGrid />
      <WhyChooseUs />
      <HowItWorks />
      <FeaturedProducts
        eyebrow={t('indianProducts.eyebrow')}
        title={t('indianProducts.title')}
        subtitle={t('indianProducts.subtitle')}
        actionLabel={t('indianProducts.viewCatalogue')}
        items={indian}
        bg="tint"
      />
      <ExporterCTA />
      <Testimonials />
    </>
  )
}
