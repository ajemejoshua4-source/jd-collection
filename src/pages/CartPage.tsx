import { ShoppingBag, X } from 'lucide-react'
import { Link } from 'react-router'
import { useShop } from '@/context/ShopContext'
import { getProductById } from '@/data/products'
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING, formatPrice, priceForLength } from '@/utils'
import { EmptyState } from '@/components/common/EmptyState'
import { PageHeader } from '@/components/common/PageHeader'
import { QuantityControl } from '@/components/ui/QuantityControl'

export function CartPage() {
  const { cart, cartSubtotal, updateQuantity, removeFromCart } = useShop()
  const lines = cart.flatMap((item) => {
    const product = getProductById(item.productId)
    return product ? [{ ...item, product, unit: priceForLength(product, item.length).price }] : []
  })
  const shipping = cartSubtotal >= FREE_SHIPPING_THRESHOLD || cartSubtotal === 0 ? 0 : STANDARD_SHIPPING
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal)
  const progress = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100)

  return (
    <>
      <PageHeader title="Shopping Bag" crumbs={[{ label: 'Shopping Bag' }]} />
      <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-8 md:py-16">
        {lines.length === 0 ? (
          <EmptyState icon={ShoppingBag} title="Your bag is empty" text="Discover our collections and find your signature look." />
        ) : (
          <div className="grid gap-12 lg:grid-cols-12">
            <section aria-label="Items in your bag" className="lg:col-span-8">
              <ul className="flex flex-col divide-y divide-brand-deep/10 border-y border-brand-deep/10">
                {lines.map((line) => (
                  <li key={`${line.productId}-${line.length}`} className="flex gap-4 py-6 md:gap-6">
                    <Link to={`/product/${line.product.slug}`} className="w-24 shrink-0 md:w-32">
                      <img src={line.product.image} alt={line.product.name} className="aspect-[4/5] w-full object-cover" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col gap-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-col gap-1">
                          <h2 className="font-serif text-xl leading-tight md:text-2xl">
                            <Link to={`/product/${line.product.slug}`} className="hover:text-brand">{line.product.name}</Link>
                          </h2>
                          <p className="text-sm text-brand-deep/60">{line.length}&quot; &middot; {line.product.texture}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(line.productId, line.length)}
                          aria-label={`Remove ${line.product.name} from bag`}
                          className="-mr-2 -mt-2 flex size-10 shrink-0 items-center justify-center text-brand-deep/60 hover:text-brand"
                        >
                          <X size={18} aria-hidden="true" />
                        </button>
                      </div>
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                        <QuantityControl
                          value={line.quantity}
                          onChange={(quantity) => updateQuantity(line.productId, line.length, quantity)}
                          label={`Quantity for ${line.product.name}`}
                        />
                        <p className="font-medium">{formatPrice(line.unit * line.quantity)}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <Link to="/shop" className="mt-6 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brand underline-offset-4 hover:underline">
                Continue Shopping
              </Link>
            </section>

            <aside aria-label="Order summary" className="lg:col-span-4">
              <div className="flex flex-col gap-6 bg-paper p-6 md:p-8 lg:sticky lg:top-28">
                <h2 className="text-3xl">Summary</h2>
                <div className="flex flex-col gap-2">
                  <p className="text-sm text-brand-deep/75">
                    {remaining > 0 ? <>You&apos;re {formatPrice(remaining)} away from free delivery.</> : 'You qualify for free UK delivery.'}
                  </p>
                  <div className="h-1 bg-brand-deep/10" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} aria-label="Progress to free delivery">
                    <div className="h-full bg-brand transition-all duration-500" style={{ width: `${progress}%` }} />
                  </div>
                </div>
                <dl className="flex flex-col gap-3 border-y border-brand-deep/10 py-5 text-sm">
                  <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(cartSubtotal)}</dd></div>
                  <div className="flex justify-between"><dt>Delivery</dt><dd>{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd></div>
                </dl>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em]">Total</span>
                  <span className="font-serif text-3xl">{formatPrice(cartSubtotal + shipping)}</span>
                </div>
                <button type="button" disabled className="btn btn-primary w-full">
                  Checkout Coming Soon
                </button>
                <p className="text-center text-xs leading-relaxed text-brand-deep/55">
                  Payments are not enabled in this preview. No orders will be placed.
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </>
  )
}
