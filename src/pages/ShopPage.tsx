import { Search, X } from 'lucide-react'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { categories, getCategory, isCategorySlug } from '@/data/categories'
import { products } from '@/data/products'
import type { Product, SortOption } from '@/types'
import { cn } from '@/utils'
import { EmptyState } from '@/components/common/EmptyState'
import { PageHeader } from '@/components/common/PageHeader'
import { searchProducts } from '@/components/layout/SearchOverlay'
import { ProductGrid } from '@/components/products/ProductGrid'

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
]

const sorters: Record<SortOption, (a: Product, b: Product) => number> = {
  featured: (a, b) => Number(b.isBestSeller) - Number(a.isBestSeller),
  newest: (a, b) => b.addedAt.localeCompare(a.addedAt),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
}

function isSortOption(value: string | null): value is SortOption {
  return sortOptions.some((option) => option.value === value)
}

export function ShopPage() {
  const [params, setParams] = useSearchParams()
  const categoryParam = params.get('category')
  const category = isCategorySlug(categoryParam) ? categoryParam : null
  const sortParam = params.get('sort')
  const sort: SortOption = isSortOption(sortParam) ? sortParam : 'featured'
  const query = params.get('q')?.trim() ?? ''
  const bestOnly = params.get('best') === '1'

  const update = (key: string, value: string | null) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const visible = useMemo(() => {
    let list = query ? searchProducts(query) : products
    if (category) list = list.filter((product) => product.categories.includes(category))
    if (bestOnly) list = list.filter((product) => product.isBestSeller)
    return [...list].sort(sorters[sort])
  }, [query, category, bestOnly, sort])

  const activeCategory = getCategory(category)
  const title = activeCategory?.name ?? (bestOnly ? 'Best Sellers' : 'Shop All')

  return (
    <>
      <PageHeader
        eyebrow="The Boutique"
        title={title}
        description={activeCategory?.description ?? 'Premium virgin human hair, curated for a flawless natural finish.'}
        crumbs={[{ label: 'Shop', to: activeCategory || bestOnly ? '/shop' : undefined }, ...(activeCategory || bestOnly ? [{ label: title }] : [])]}
      />

      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-10 md:px-8 md:py-14">
        <div className="flex flex-col gap-6 border-b border-brand-deep/10 pb-6">
          <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
            <ul className="flex w-max gap-2" aria-label="Filter by category">
              <li>
                <FilterChip active={!category} onClick={() => update('category', null)}>
                  All
                </FilterChip>
              </li>
              {categories.map((item) => (
                <li key={item.slug}>
                  <FilterChip active={category === item.slug} onClick={() => update('category', item.slug)}>
                    {item.name}
                  </FilterChip>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-sm text-brand-deep/70">
              <p role="status">
                {visible.length} {visible.length === 1 ? 'product' : 'products'}
              </p>
              {query && (
                <button
                  type="button"
                  onClick={() => update('q', null)}
                  className="flex items-center gap-1.5 border border-brand-deep/15 bg-paper px-3 py-1.5 text-xs"
                >
                  <Search size={12} aria-hidden="true" /> &ldquo;{query}&rdquo;
                  <X size={12} aria-label="Clear search" />
                </button>
              )}
              {bestOnly && (
                <button
                  type="button"
                  onClick={() => update('best', null)}
                  className="flex items-center gap-1.5 border border-brand-deep/15 bg-paper px-3 py-1.5 text-xs"
                >
                  Best Sellers <X size={12} aria-label="Clear best sellers filter" />
                </button>
              )}
            </div>
            <label className="flex items-center gap-3 text-sm">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep/60">Sort</span>
              <select
                value={sort}
                onChange={(event) => update('sort', event.target.value)}
                className="h-11 border border-brand-deep/20 bg-paper px-3 pr-8 text-sm focus:border-brand focus:outline-none"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {visible.length > 0 ? (
          <ProductGrid key={`${category}-${sort}-${query}-${bestOnly}`} products={visible} />
        ) : (
          <EmptyState
            icon={Search}
            title="No matches found"
            text="Try a different texture or clear your filters to see the full collection."
            actionLabel="Clear Filters"
            actionTo="/shop"
          />
        )}
      </div>
    </>
  )
}

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'h-10 whitespace-nowrap border px-4 text-xs font-medium uppercase tracking-[0.15em] transition-colors',
        active ? 'border-brand bg-brand text-ivory' : 'border-brand-deep/15 bg-paper hover:border-brand-deep',
      )}
    >
      {children}
    </button>
  )
}
