import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { Product } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const currency = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export function formatPrice(value: number) {
  return currency.format(value)
}

const LENGTH_STEP_PRICE = 20

export function priceForLength(product: Product, length: number) {
  const index = Math.max(0, product.lengths.indexOf(length))
  const uplift = index * LENGTH_STEP_PRICE
  return {
    price: product.price + uplift,
    compareAtPrice: product.compareAtPrice ? product.compareAtPrice + uplift : undefined,
  }
}

export const FREE_SHIPPING_THRESHOLD = 150
export const STANDARD_SHIPPING = 7.95
