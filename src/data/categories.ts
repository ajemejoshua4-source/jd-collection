import type { Category, CategorySlug } from '@/types'

export const categories: Category[] = [
  {
    slug: 'lace-front-wigs',
    name: 'Lace Front Wigs',
    description: 'Undetectable HD lace with a natural hairline, ready to wear straight from the box.',
    image: '/images/cat-lace-front.png',
  },
  {
    slug: 'body-wave',
    name: 'Body Wave',
    description: 'Soft, voluminous S-waves that hold their shape and move beautifully.',
    image: '/images/cat-body-wave.png',
  },
  {
    slug: 'straight-hair',
    name: 'Straight Hair',
    description: 'Silky, glass-like lengths with a refined natural lustre.',
    image: '/images/cat-straight.png',
  },
  {
    slug: 'curly-hair',
    name: 'Curly Hair',
    description: 'Defined curls and coils that celebrate every texture.',
    image: '/images/cat-curly.png',
  },
  {
    slug: 'hair-bundles',
    name: 'Hair Bundles',
    description: 'Single-donor virgin bundles for custom installs and sew-ins.',
    image: '/images/cat-bundles.png',
  },
  {
    slug: 'closures-frontals',
    name: 'Closures & Frontals',
    description: 'Pre-plucked HD lace pieces for a seamless, natural finish.',
    image: '/images/cat-closures.png',
  },
]

export function getCategory(slug: string | null | undefined) {
  return categories.find((category) => category.slug === slug)
}

export function isCategorySlug(value: string | null): value is CategorySlug {
  return categories.some((category) => category.slug === value)
}
