import { cn, formatPrice } from '@/utils'

interface PriceTagProps {
  price: number
  compareAtPrice?: number
  className?: string
  size?: 'sm' | 'lg'
}

export function PriceTag({ price, compareAtPrice, className, size = 'sm' }: PriceTagProps) {
  const onSale = compareAtPrice !== undefined && compareAtPrice > price
  return (
    <p className={cn('flex items-baseline gap-2', className)}>
      <span className={cn('font-medium', size === 'lg' ? 'text-2xl' : 'text-sm', onSale ? 'text-brand' : 'text-brand-deep')}>
        {onSale && <span className="sr-only">Sale price </span>}
        {formatPrice(price)}
      </span>
      {onSale && (
        <span className={cn('text-brand-deep/50 line-through', size === 'lg' ? 'text-base' : 'text-xs')}>
          <span className="sr-only">Original price </span>
          {formatPrice(compareAtPrice)}
        </span>
      )}
    </p>
  )
}
