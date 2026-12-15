import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Search, X } from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useShop } from '@/context/ShopContext'
import { categories } from '@/data/categories'
import { products } from '@/data/products'
import { useEscapeKey, useLockBody } from '@/hooks/useLockBody'
import { formatPrice } from '@/utils'

export function searchProducts(query: string) {
  const term = query.trim().toLowerCase()
  if (!term) return []
  return products.filter((product) =>
    [product.name, product.texture, product.origin, ...product.categories].some((field) =>
      field.toLowerCase().includes(term),
    ),
  )
}

export function SearchOverlay() {
  const { isSearchOpen, setSearchOpen } = useShop()
  const close = useCallback(() => setSearchOpen(false), [setSearchOpen])
  useLockBody(isSearchOpen)
  useEscapeKey(isSearchOpen, close)

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          className="fixed inset-0 z-[60] bg-brand-deep/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
            className="max-h-dvh overflow-y-auto bg-ivory"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <SearchPanel onClose={close} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function SearchPanel({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const results = useMemo(() => searchProducts(query).slice(0, 6), [query])

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 px-5 py-6 md:px-8 md:py-10">
      <form
        role="search"
        className="flex items-center gap-3 border-b border-brand-deep/30 pb-3"
        onSubmit={(event) => {
          event.preventDefault()
          navigate(`/shop?q=${encodeURIComponent(query.trim())}`)
          onClose()
        }}
      >
        <Search size={22} aria-hidden="true" className="shrink-0 text-brand" />
        <label htmlFor="site-search" className="sr-only">
          Search for wigs, bundles and textures
        </label>
        <input
          id="site-search"
          autoFocus
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search wigs, bundles, textures..."
          className="min-w-0 flex-1 bg-transparent font-serif text-2xl placeholder:text-brand-deep/40 focus:outline-none md:text-4xl"
        />
        <button type="button" onClick={onClose} aria-label="Close search" className="flex size-10 shrink-0 items-center justify-center">
          <X size={22} aria-hidden="true" />
        </button>
      </form>

      {query.trim() === '' ? (
        <div className="flex flex-col gap-4">
          <p className="eyebrow text-brand-deep/60">Popular searches</p>
          <ul className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  to={`/shop?category=${category.slug}`}
                  onClick={onClose}
                  className="block border border-brand-deep/15 bg-paper px-4 py-2 text-sm transition-colors hover:border-brand hover:text-brand"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : results.length === 0 ? (
        <p className="text-brand-deep/70" role="status">
          No results for &ldquo;{query}&rdquo;. Try &ldquo;body wave&rdquo; or &ldquo;lace front&rdquo;.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          <p className="eyebrow text-brand-deep/60" role="status">
            {results.length} {results.length === 1 ? 'result' : 'results'}
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {results.map((product) => (
              <li key={product.id}>
                <Link to={`/product/${product.slug}`} onClick={onClose} className="group flex items-center gap-4">
                  <img src={product.image} alt="" className="aspect-[4/5] w-16 object-cover" />
                  <span className="flex flex-col gap-1">
                    <span className="font-serif text-lg leading-tight group-hover:text-brand">{product.name}</span>
                    <span className="text-sm text-brand-deep/60">{formatPrice(product.price)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="submit"
            onClick={() => {
              navigate(`/shop?q=${encodeURIComponent(query.trim())}`)
              onClose()
            }}
            className="flex items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.2em] text-brand"
          >
            See all results <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}
