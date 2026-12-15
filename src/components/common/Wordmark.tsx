import { Link } from 'react-router'
import { cn } from '@/utils'

export function Wordmark({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  return (
    <Link
      to="/"
      aria-label="JD Collection home"
      className={cn('flex flex-col items-center leading-none', tone === 'light' ? 'text-ivory' : 'text-brand-deep', className)}
    >
      <span className="font-serif text-3xl font-medium tracking-[0.08em] md:text-[2.1rem]">
        J<span className="text-gold">·</span>D
      </span>
      <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.5em] md:text-[10px]">Collection</span>
    </Link>
  )
}
