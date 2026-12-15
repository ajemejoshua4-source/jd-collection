import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Heart, ShoppingBag, User, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { categories } from '@/data/categories'
import { mainNav } from '@/data/navigation'
import { useEscapeKey, useLockBody } from '@/hooks/useLockBody'
import { cn } from '@/utils'

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [collectionsOpen, setCollectionsOpen] = useState(false)
  useLockBody(open)
  useEscapeKey(open, onClose)

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button type="button" aria-label="Close menu" className="absolute inset-0 bg-brand-deep/50" onClick={onClose} />
          <motion.nav
            aria-label="Mobile"
            className="relative flex h-full w-[86%] max-w-sm flex-col overflow-y-auto bg-ivory"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex h-16 items-center justify-between border-b border-brand-deep/10 px-5">
              <span className="eyebrow text-brand">Menu</span>
              <button type="button" onClick={onClose} aria-label="Close menu" className="-mr-2 flex size-10 items-center justify-center">
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            <ul className="flex flex-col px-5 py-4">
              {mainNav.map((item) =>
                item.label === 'Collections' ? (
                  <li key={item.to} className="border-b border-brand-deep/10">
                    <button
                      type="button"
                      onClick={() => setCollectionsOpen((value) => !value)}
                      aria-expanded={collectionsOpen}
                      className="flex w-full items-center justify-between py-4 font-serif text-2xl"
                    >
                      {item.label}
                      <ChevronDown size={18} aria-hidden="true" className={cn('transition-transform', collectionsOpen && 'rotate-180')} />
                    </button>
                    {collectionsOpen && (
                      <ul className="flex flex-col gap-1 pb-4 pl-1">
                        <li>
                          <Link to="/collections" onClick={onClose} className="block py-2 text-sm text-brand">
                            View all collections
                          </Link>
                        </li>
                        {categories.map((category) => (
                          <li key={category.slug}>
                            <Link to={`/shop?category=${category.slug}`} onClick={onClose} className="block py-2 text-sm text-brand-deep/80">
                              {category.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ) : (
                  <li key={item.to} className="border-b border-brand-deep/10">
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={onClose}
                      className={({ isActive }) => cn('block py-4 font-serif text-2xl', isActive && 'text-brand')}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>

            <div className="mt-auto flex flex-col gap-1 bg-paper px-5 py-6 text-sm">
              <Link to="/account" onClick={onClose} className="flex items-center gap-3 py-2.5">
                <User size={18} aria-hidden="true" /> Account
              </Link>
              <Link to="/wishlist" onClick={onClose} className="flex items-center gap-3 py-2.5">
                <Heart size={18} aria-hidden="true" /> Wishlist
              </Link>
              <Link to="/cart" onClick={onClose} className="flex items-center gap-3 py-2.5">
                <ShoppingBag size={18} aria-hidden="true" /> Shopping Bag
              </Link>
            </div>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
