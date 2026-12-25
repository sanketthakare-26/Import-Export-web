import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ProductCard from '../ui/ProductCard'
import SectionHeading, { Section } from '../ui/SectionHeading'
import ScrollReveal from '../ui/ScrollReveal'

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
      <ScrollReveal>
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
      </ScrollReveal>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((product, index) => (
          <ScrollReveal key={product.id} delay={index * 70}>
            <ProductCard product={product} />
          </ScrollReveal>
        ))}
      </div>
    </Section>
  )
}
