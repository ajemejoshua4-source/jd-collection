import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { getProductById } from '@/data/products'
import type { CartItem, Product } from '@/types'
import { priceForLength } from '@/utils'

interface Toast {
  id: number
  message: string
  product?: Product
}

interface ShopContextValue {
  cart: CartItem[]
  cartCount: number
  cartSubtotal: number
  addToCart: (product: Product, length?: number, quantity?: number) => void
  updateQuantity: (productId: string, length: number, quantity: number) => void
  removeFromCart: (productId: string, length: number) => void
  wishlist: string[]
  isWishlisted: (productId: string) => boolean
  toggleWishlist: (product: Product) => void
  quickViewProduct: Product | null
  openQuickView: (product: Product) => void
  closeQuickView: () => void
  isSearchOpen: boolean
  setSearchOpen: (open: boolean) => void
  toast: Toast | null
  dismissToast: () => void
}

const ShopContext = createContext<ShopContextValue | null>(null)

const MAX_QUANTITY = 10

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useLocalStorage<CartItem[]>('jd-cart', [])
  const [wishlist, setWishlist] = useLocalStorage<string[]>('jd-wishlist', [])
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)
  const [isSearchOpen, setSearchOpen] = useState(false)
  const [toast, setToast] = useState<Toast | null>(null)
  const toastTimer = useRef<number | undefined>(undefined)

  const showToast = useCallback((message: string, product?: Product) => {
    window.clearTimeout(toastTimer.current)
    setToast({ id: Date.now(), message, product })
    toastTimer.current = window.setTimeout(() => setToast(null), 3500)
  }, [])

  const dismissToast = useCallback(() => setToast(null), [])

  const addToCart = useCallback(
    (product: Product, length = product.lengths[0], quantity = 1) => {
      setCart((items) => {
        const existing = items.find((item) => item.productId === product.id && item.length === length)
        if (existing) {
          return items.map((item) =>
            item === existing
              ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + quantity) }
              : item,
          )
        }
        return [...items, { productId: product.id, length, quantity: Math.min(MAX_QUANTITY, quantity) }]
      })
      showToast('Added to your bag', product)
    },
    [setCart, showToast],
  )

  const updateQuantity = useCallback(
    (productId: string, length: number, quantity: number) => {
      setCart((items) =>
        items
          .map((item) =>
            item.productId === productId && item.length === length
              ? { ...item, quantity: Math.min(MAX_QUANTITY, quantity) }
              : item,
          )
          .filter((item) => item.quantity > 0),
      )
    },
    [setCart],
  )

  const removeFromCart = useCallback(
    (productId: string, length: number) => {
      setCart((items) => items.filter((item) => !(item.productId === productId && item.length === length)))
    },
    [setCart],
  )

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist])

  const toggleWishlist = useCallback(
    (product: Product) => {
      const exists = wishlist.includes(product.id)
      setWishlist((ids) => (exists ? ids.filter((id) => id !== product.id) : [...ids, product.id]))
      showToast(exists ? 'Removed from your wishlist' : 'Saved to your wishlist', exists ? undefined : product)
    },
    [wishlist, setWishlist, showToast],
  )

  const { cartCount, cartSubtotal } = useMemo(() => {
    let count = 0
    let subtotal = 0
    for (const item of cart) {
      const product = getProductById(item.productId)
      if (!product) continue
      count += item.quantity
      subtotal += priceForLength(product, item.length).price * item.quantity
    }
    return { cartCount: count, cartSubtotal: subtotal }
  }, [cart])

  const value: ShopContextValue = {
    cart,
    cartCount,
    cartSubtotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    wishlist,
    isWishlisted,
    toggleWishlist,
    quickViewProduct,
    openQuickView: setQuickViewProduct,
    closeQuickView: useCallback(() => setQuickViewProduct(null), []),
    isSearchOpen,
    setSearchOpen,
    toast,
    dismissToast,
  }

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export function useShop() {
  const context = useContext(ShopContext)
  if (!context) throw new Error('useShop must be used within ShopProvider')
  return context
}
