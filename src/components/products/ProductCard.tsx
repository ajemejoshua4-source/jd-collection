import { Eye, Heart } from 'lucide-react'
import { Link } from 'react-router'
import { useShop } from '@/context/ShopContext'
import type { Product } from '@/types'
import { cn } from '@/utils'
import { PriceTag } from '@/components/ui/PriceTag'
import { Stars } from '@/components/ui/Stars'

const badgeStyles: Record<NonNullable<Product['badge']>, string> = {
  'Best Seller': 'bg-brand-deep text-ivory',
  New: 'bg-paper text-brand-deep',
  Sale: 'bg-gold text-brand-deep',
  Limited: 'bg-brand text-ivory',
}

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView } = useShop()
  const saved = isWishlisted(product.id)
  const href = `/product/${product.slug}`

  return (
    <article className="group flex flex-col gap-4">
      <div className="relative overflow-hidden bg-paper">
        <Link to={href} className="block aspect-[4/5]" tabIndex={-1} aria-hidden="true">
          <img
            src={product.image}
            alt=""
            loading="lazy"
            className="size-full object-cover transition-transform duration-[1200ms] ease-luxe group-hover:scale-105"
          />
        </Link>

        {product.badge && (
          <span
            className={cn(
              'absolute left-3 top-3 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]',
              badgeStyles[product.badge],
            )}
          >
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full bg-paper/90 text-brand-deep transition-colors hover:bg-paper"
        >
          <Heart size={18} aria-hidden="true" className={cn('transition-colors', saved && 'fill-brand text-brand')} />
        </button>

        <div className="absolute inset-x-0 bottom-0 flex translate-y-0 gap-px transition-transform duration-500 ease-luxe lg:translate-y-full lg:group-focus-within:translate-y-0 lg:group-hover:translate-y-0">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="flex h-11 flex-1 items-center justify-center gap-2 bg-paper/95 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-deep transition-colors hover:bg-ivory"
            aria-label={`Quick view ${product.name}`}
          >
            <Eye size={15} aria-hidden="true" />
            <span className="hidden sm:inline">Quick View</span>
          </button>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="flex h-11 flex-[1.4] items-center justify-center bg-brand text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-brand-deep"
            aria-label={`Add ${product.name}, ${product.lengths[0]} inch, to bag`}
          >
            Add to Bag
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <p className="text-[11px] uppercase tracking-[0.2em] text-brand-deep/55">{product.texture}</p>
        <h3 className="font-serif text-xl leading-tight md:text-[1.35rem]">
          <Link to={href} className="transition-colors hover:text-brand">
            {product.name}
          </Link>
        </h3>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} />
          <div className="flex items-center gap-1.5">
            <Stars rating={product.rating} size={12} />
            <span className="text-xs text-brand-deep/55">({product.reviewCount})</span>
          </div>
        </div>
      </div>
    </article>
  )
}
