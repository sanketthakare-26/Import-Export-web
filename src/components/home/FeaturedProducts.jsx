import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ProductCard from '../ui/ProductCard'
import SectionHeading, { Section } from '../ui/SectionHeading'

export default function FeaturedProducts({
  eyebrow,
  title,
  subtitle,
  actionLabel,
  actionTo = '/products',
  items,
  bg = 'default',
}) {
  return (
    <Section bg={bg}>
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
        action={
          actionLabel && (
            <Link to={actionTo} className="btn-outline inline-flex">
              {actionLabel} <ArrowRight className="h-4 w-4" />
            </Link>
          )
        }
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </Section>
  )
}
