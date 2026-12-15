import type { Product } from '@/types'
import { cn } from '@/utils'
import { Reveal } from '@/components/ui/Reveal'
import { ProductCard } from './ProductCard'

export function ProductGrid({ products, className }: { products: Product[]; className?: string }) {
  return (
    <div className={cn('grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4 lg:gap-y-14', className)}>
      {products.map((product, index) => (
        <Reveal key={product.id} delay={(index % 4) * 0.08}>
          <ProductCard product={product} />
        </Reveal>
      ))}
    </div>
  )
}
