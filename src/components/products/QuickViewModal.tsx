import { AnimatePresence, motion } from 'framer-motion'
import { Heart, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { useShop } from '@/context/ShopContext'
import { useEscapeKey, useLockBody } from '@/hooks/useLockBody'
import type { Product } from '@/types'
import { cn, priceForLength } from '@/utils'
import { PriceTag } from '@/components/ui/PriceTag'
import { QuantityControl } from '@/components/ui/QuantityControl'
import { Stars } from '@/components/ui/Stars'
import { LengthSelector } from './LengthSelector'

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView } = useShop()
  useLockBody(Boolean(quickViewProduct))
  useEscapeKey(Boolean(quickViewProduct), closeQuickView)

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-brand-deep/60 md:items-center md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeQuickView}
        >
          <QuickViewPanel key={quickViewProduct.id} product={quickViewProduct} onClose={closeQuickView} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function QuickViewPanel({ product, onClose }: { product: Product; onClose: () => void }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop()
  const [length, setLength] = useState(product.lengths[0])
  const [quantity, setQuantity] = useState(1)
  const closeRef = useRef<HTMLButtonElement>(null)
  const saved = isWishlisted(product.id)
  const { price, compareAtPrice } = priceForLength(product, length)

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      className="relative grid max-h-[92dvh] w-full max-w-4xl overflow-y-auto bg-ivory md:grid-cols-2"
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 40, opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      onClick={(event) => event.stopPropagation()}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="absolute right-3 top-3 z-10 flex size-10 items-center justify-center rounded-full bg-paper text-brand-deep"
        aria-label="Close quick view"
      >
        <X size={18} aria-hidden="true" />
      </button>

      <div className="aspect-[4/5] max-h-[45dvh] w-full bg-paper md:max-h-none">
        <img src={product.image} alt={`${product.name} in ${product.texture} texture`} className="size-full object-cover" />
      </div>

      <div className="flex flex-col gap-6 p-6 md:p-10">
        <div className="flex flex-col gap-3">
          <p className="eyebrow text-brand">{product.origin}</p>
          <h2 id="quick-view-title" className="text-3xl leading-tight md:text-4xl">
            {product.name}
          </h2>
          <div className="flex items-center gap-2">
            <Stars rating={product.rating} />
            <span className="text-xs text-brand-deep/60">{product.reviewCount} reviews</span>
          </div>
          <PriceTag price={price} compareAtPrice={compareAtPrice} size="lg" />
        </div>

        <p className="text-sm leading-relaxed text-brand-deep/75">{product.description}</p>

        <LengthSelector lengths={product.lengths} value={length} onChange={setLength} />

        <div className="flex gap-3">
          <QuantityControl value={quantity} onChange={setQuantity} label="Quantity" />
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-pressed={saved}
            aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
            className="flex size-12 items-center justify-center border border-brand-deep/20 bg-paper"
          >
            <Heart size={18} aria-hidden="true" className={cn(saved && 'fill-brand text-brand')} />
          </button>
        </div>

        <button
          type="button"
          className="btn btn-primary w-full"
          onClick={() => {
            addToCart(product, length, quantity)
            onClose()
          }}
        >
          Add to Bag
        </button>

        <Link
          to={`/product/${product.slug}`}
          onClick={onClose}
          className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-brand underline-offset-4 hover:underline"
        >
          View full details
        </Link>
      </div>
    </motion.div>
  )
}
