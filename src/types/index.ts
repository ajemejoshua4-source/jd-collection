export type CategorySlug =
  | 'lace-front-wigs'
  | 'body-wave'
  | 'straight-hair'
  | 'curly-hair'
  | 'hair-bundles'
  | 'closures-frontals'

export interface Category {
  slug: CategorySlug
  name: string
  description: string
  image: string
}

export type ProductBadge = 'Best Seller' | 'New' | 'Sale' | 'Limited'

export interface Product {
  id: string
  slug: string
  name: string
  categories: CategorySlug[]
  origin: string
  texture: string
  density: string
  laceType?: string
  price: number
  compareAtPrice?: number
  badge?: ProductBadge
  image: string
  rating: number
  reviewCount: number
  lengths: number[]
  description: string
  details: string[]
  isBestSeller: boolean
  isNew: boolean
  addedAt: string
}

export interface CartItem {
  productId: string
  length: number
  quantity: number
}

export interface Testimonial {
  id: string
  name: string
  location: string
  rating: number
  quote: string
  product: string
}

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating'
