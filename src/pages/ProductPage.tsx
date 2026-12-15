import { ChevronDown, ChevronRight, Heart, RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { useShop } from '@/context/ShopContext'
import { getCategory } from '@/data/categories'
import { getProductBySlug, products } from '@/data/products'
import type { Product } from '@/types'
import { cn, priceForLength } from '@/utils'
import { LengthSelector } from '@/components/products/LengthSelector'
import { ProductGrid } from '@/components/products/ProductGrid'
import { PriceTag } from '@/components/ui/PriceTag'
import { QuantityControl } from '@/components/ui/QuantityControl'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Stars } from '@/components/ui/Stars'
import { NotFoundPage } from './NotFoundPage'

export function ProductPage() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)
  if (!product) return <NotFoundPage />
  return <ProductDetail key={product.id} product={product} />
}

function ProductDetail({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop()
  const [length, setLength] = useState(product.lengths[0])
  const [quantity, setQuantity] = useState(1)
  const saved = isWishlisted(product.id)
  const { price, compareAtPrice } = priceForLength(product, length)
  const category = getCategory(product.categories[0])
  const related = products
    .filter((item) => item.id !== product.id && item.categories.some((slug) => product.categories.includes(slug)))
    .slice(0, 4)

  return (
    <>
      <div className="mx-auto max-w-[1440px] px-5 pt-6 md:px-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-brand-deep/55">
            <li><Link to="/" className="hover:text-brand">Home</Link></li>
            <li className="flex items-center gap-1.5"><ChevronRight size={12} aria-hidden="true" /><Link to="/shop" className="hover:text-brand">Shop</Link></li>
            {category && (
              <li className="flex items-center gap-1.5"><ChevronRight size={12} aria-hidden="true" /><Link to={`/shop?category=${category.slug}`} className="hover:text-brand">{category.name}</Link></li>
            )}
            <li className="flex items-center gap-1.5"><ChevronRight size={12} aria-hidden="true" /><span aria-current="page" className="text-brand-deep">{product.name}</span></li>
          </ol>
        </nav>
      </div>

      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 py-8 md:px-8 lg:grid-cols-12 lg:gap-16 lg:py-12">
        <div className="lg:col-span-7">
          <div className="grid gap-3 lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] overflow-hidden bg-paper">
              <img src={product.image} alt={`${product.name} in ${product.texture} texture`} className="size-full object-cover" />
              {product.badge && (
                <span className="absolute left-4 top-4 bg-brand-deep px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory">
                  {product.badge}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-8 lg:col-span-5">
          <div className="flex flex-col gap-4">
            <p className="eyebrow text-brand">{product.origin} &middot; {product.texture}</p>
            <h1 className="text-balance text-4xl leading-[1.05] md:text-5xl">{product.name}</h1>
            <div className="flex items-center gap-2">
              <Stars rating={product.rating} />
              <span className="text-sm text-brand-deep/60">{product.rating.toFixed(1)} &middot; {product.reviewCount} reviews</span>
            </div>
            <PriceTag price={price} compareAtPrice={compareAtPrice} size="lg" />
          </div>

          <p className="leading-relaxed text-brand-deep/75">{product.description}</p>

          <dl className="grid grid-cols-2 gap-px bg-brand-deep/10 text-sm">
            {[
              ['Density', product.density],
              ['Lace', product.laceType ?? 'Not applicable'],
              ['Origin', product.origin],
              ['Texture', product.texture],
            ].map(([term, value]) => (
              <div key={term} className="flex flex-col gap-1 bg-ivory p-4">
                <dt className="text-[11px] uppercase tracking-[0.18em] text-brand-deep/55">{term}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>

          <LengthSelector lengths={product.lengths} value={length} onChange={setLength} />

          <div className="flex flex-col gap-3">
            <div className="flex gap-3">
              <QuantityControl value={quantity} onChange={setQuantity} label="Quantity" />
              <button type="button" className="btn btn-primary flex-1" onClick={() => addToCart(product, length, quantity)}>
                Add to Bag
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-pressed={saved}
                aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                className="flex size-12 shrink-0 items-center justify-center border border-brand-deep/20 bg-paper"
              >
                <Heart size={18} aria-hidden="true" className={cn(saved && 'fill-brand text-brand')} />
              </button>
            </div>
            <p className="text-xs text-brand-deep/55">Checkout is not available in this preview. No real orders are placed.</p>
          </div>

          <ul className="grid gap-3 border-y border-brand-deep/10 py-6 text-sm sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <li className="flex items-center gap-3"><Truck size={18} strokeWidth={1.5} aria-hidden="true" className="text-brand" /> Free UK delivery over £150</li>
            <li className="flex items-center gap-3"><RotateCcw size={18} strokeWidth={1.5} aria-hidden="true" className="text-brand" /> 14-day returns</li>
            <li className="flex items-center gap-3"><ShieldCheck size={18} strokeWidth={1.5} aria-hidden="true" className="text-brand" /> 100% virgin hair</li>
          </ul>

          <div className="flex flex-col">
            <Accordion title="Product Details" defaultOpen>
              <ul className="flex flex-col gap-2">
                {product.details.map((detail) => (
                  <li key={detail} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 size-1 shrink-0 rounded-full bg-gold" />{detail}</li>
                ))}
              </ul>
            </Accordion>
            <Accordion title="Care Guide">
              Co-wash weekly with sulphate-free shampoo, detangle gently from ends to roots and air dry where possible.
              Use a heat protectant below 180°C and store on a wig stand or in a silk bag.
            </Accordion>
            <Accordion title="Delivery & Returns">
              Standard UK delivery in 2–4 working days. Unworn pieces with the lace uncut can be returned within 14 days.
            </Accordion>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto flex max-w-[1440px] flex-col gap-12 px-5 py-20 md:px-8">
          <SectionHeading eyebrow="Complete The Look" title="You May Also Love" align="left" />
          <ProductGrid products={related} />
        </section>
      )}
    </>
  )
}

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-brand-deep/10">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-5 text-left text-xs font-semibold uppercase tracking-[0.2em]"
      >
        {title}
        <ChevronDown size={16} aria-hidden="true" className={cn('transition-transform duration-300', open && 'rotate-180')} />
      </button>
      {open && <div className="pb-6 text-sm leading-relaxed text-brand-deep/75">{children}</div>}
    </div>
  )
}
