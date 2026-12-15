import { Heart } from 'lucide-react'
import { useShop } from '@/context/ShopContext'
import { getProductById } from '@/data/products'
import type { Product } from '@/types'
import { EmptyState } from '@/components/common/EmptyState'
import { PageHeader } from '@/components/common/PageHeader'
import { ProductGrid } from '@/components/products/ProductGrid'

export function WishlistPage() {
  const { wishlist } = useShop()
  const items = wishlist.map(getProductById).filter((product): product is Product => Boolean(product))

  return (
    <>
      <PageHeader
        title="Your Wishlist"
        description={items.length > 0 ? `${items.length} saved ${items.length === 1 ? 'piece' : 'pieces'}` : undefined}
        crumbs={[{ label: 'Wishlist' }]}
      />
      <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-8 md:py-16">
        {items.length === 0 ? (
          <EmptyState icon={Heart} title="Nothing saved yet" text="Tap the heart on any piece to keep it here for later." />
        ) : (
          <ProductGrid products={items} />
        )}
      </div>
    </>
  )
}
