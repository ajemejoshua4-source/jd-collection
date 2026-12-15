import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import type { Product } from '@/types'
import { ProductGrid } from '@/components/products/ProductGrid'
import { SectionHeading } from '@/components/ui/SectionHeading'

interface ProductShowcaseProps {
  eyebrow: string
  title: string
  products: Product[]
  viewAllHref: string
}

export function ProductShowcase({ eyebrow, title, products, viewAllHref }: ProductShowcaseProps) {
  return (
    <section className="mx-auto flex max-w-[1440px] flex-col gap-12 px-5 py-20 md:px-8 md:py-24">
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        align="left"
        action={
          <Link
            to={viewAllHref}
            className="group flex items-center gap-2 border-b border-brand-deep/30 pb-1 text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:border-brand hover:text-brand"
          >
            View All
            <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </Link>
        }
      />
      <ProductGrid products={products} />
    </section>
  )
}
