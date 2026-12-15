import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import type { Category } from '@/types'
import { cn } from '@/utils'

export function CategoryCard({ category, className }: { category: Category; className?: string }) {
  return (
    <Link
      to={`/shop?category=${category.slug}`}
      className={cn('group relative block overflow-hidden bg-brand-deep text-ivory', className)}
    >
      <img
        src={category.image}
        alt=""
        loading="lazy"
        className="absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/85 via-brand-deep/10 to-transparent" />
      <div className="relative flex h-full flex-col justify-end gap-2 p-5 md:p-7">
        <h3 className="text-2xl leading-tight md:text-3xl">{category.name}</h3>
        <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
          Explore Collection
          <ArrowUpRight size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  )
}
