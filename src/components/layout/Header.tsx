import { Heart, Menu, Search, ShoppingBag, User } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { useShop } from '@/context/ShopContext'
import { categories } from '@/data/categories'
import { mainNav } from '@/data/navigation'
import { cn } from '@/utils'
import { Wordmark } from '@/components/common/Wordmark'
import { MobileMenu } from './MobileMenu'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'relative py-2 text-xs font-medium uppercase tracking-[0.2em] transition-colors hover:text-brand',
    'after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-brand after:transition-transform after:duration-500',
    isActive ? 'text-brand after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100',
  )

function IconButton({ label, children, onClick }: { label: string; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex size-10 items-center justify-center text-brand-deep transition-colors hover:text-brand"
    >
      {children}
    </button>
  )
}

function CountBadge({ count }: { count: number }) {
  if (count === 0) return null
  return (
    <span className="absolute right-0.5 top-0.5 flex size-4 items-center justify-center rounded-full bg-brand text-[9px] font-semibold text-ivory">
      {count > 9 ? '9+' : count}
    </span>
  )
}

export function Header() {
  const { cartCount, wishlist, setSearchOpen } = useShop()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 border-b bg-ivory/95 backdrop-blur-sm transition-colors duration-300',
          scrolled ? 'border-brand-deep/10' : 'border-transparent',
        )}
      >
        <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-4 md:h-20 md:px-8">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="-ml-2 flex size-10 items-center justify-center lg:hidden"
            >
              <Menu size={22} aria-hidden="true" />
            </button>
            <span className="lg:hidden">
              <IconButton label="Search" onClick={() => setSearchOpen(true)}>
                <Search size={20} aria-hidden="true" />
              </IconButton>
            </span>

            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-8">
                {mainNav.map((item) =>
                  item.label === 'Collections' ? (
                    <li key={item.to} className="group relative">
                      <NavLink to={item.to} className={navLinkClass}>
                        {item.label}
                      </NavLink>
                      <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                        <ul className="flex w-64 flex-col border border-brand-deep/10 bg-paper py-3 shadow-[0_20px_40px_-20px_rgba(2,44,34,0.25)]">
                          {categories.map((category) => (
                            <li key={category.slug}>
                              <Link
                                to={`/shop?category=${category.slug}`}
                                className="block px-5 py-2.5 font-serif text-lg transition-colors hover:bg-ivory hover:text-brand"
                              >
                                {category.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ) : (
                    <li key={item.to}>
                      <NavLink to={item.to} end={item.to === '/'} className={navLinkClass}>
                        {item.label}
                      </NavLink>
                    </li>
                  ),
                )}
              </ul>
            </nav>
          </div>

          <Wordmark />

          <div className="flex items-center justify-end gap-0.5 md:gap-1">
            <span className="hidden lg:block">
              <IconButton label="Search" onClick={() => setSearchOpen(true)}>
                <Search size={20} aria-hidden="true" />
              </IconButton>
            </span>
            <Link
              to="/account"
              aria-label="Account"
              className="hidden size-10 items-center justify-center transition-colors hover:text-brand sm:flex"
            >
              <User size={20} aria-hidden="true" />
            </Link>
            <Link
              to="/wishlist"
              aria-label={`Wishlist, ${wishlist.length} items`}
              className="relative flex size-10 items-center justify-center transition-colors hover:text-brand"
            >
              <Heart size={20} aria-hidden="true" />
              <CountBadge count={wishlist.length} />
            </Link>
            <Link
              to="/cart"
              aria-label={`Shopping bag, ${cartCount} items`}
              className="relative -mr-2 flex size-10 items-center justify-center transition-colors hover:text-brand"
            >
              <ShoppingBag size={20} aria-hidden="true" />
              <CountBadge count={cartCount} />
            </Link>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
