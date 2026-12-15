import { Star } from 'lucide-react'
import { cn } from '@/utils'

export function Stars({ rating, className, size = 14 }: { rating: number; className?: string; size?: number }) {
  return (
    <div className={cn('flex items-center gap-0.5', className)} role="img" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={size}
          aria-hidden="true"
          className={index < Math.round(rating) ? 'fill-gold text-gold' : 'fill-transparent text-gold/50'}
        />
      ))}
    </div>
  )
}
