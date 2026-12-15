import { ArrowRight } from 'lucide-react'
import { useId, useState } from 'react'
import { cn } from '@/utils'

export function NewsletterForm({ tone = 'dark', compact = false }: { tone?: 'dark' | 'light'; compact?: boolean }) {
  const [submitted, setSubmitted] = useState(false)
  const id = useId()
  const light = tone === 'light'

  if (submitted) {
    return (
      <p role="status" className={cn('text-sm leading-relaxed', light ? 'text-ivory/85' : 'text-brand-deep/80')}>
        Thank you. You&apos;re on the list.{' '}
        <span className={light ? 'text-ivory/60' : 'text-brand-deep/55'}>
          (Preview: email delivery is not connected yet.)
        </span>
      </p>
    )
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(true)
      }}
      className={cn('flex w-full', compact ? 'flex-row' : 'flex-col gap-3 sm:flex-row sm:gap-0')}
    >
      <label htmlFor={id} className="sr-only">
        Email address
      </label>
      <input
        id={id}
        type="email"
        required
        autoComplete="email"
        placeholder="Your email address"
        className={cn(
          'h-12 min-w-0 flex-1 border px-4 text-sm focus:outline-none',
          light
            ? 'border-ivory/30 bg-transparent text-ivory placeholder:text-ivory/50 focus:border-gold'
            : 'border-brand-deep/20 bg-paper text-brand-deep placeholder:text-brand-deep/45 focus:border-brand',
        )}
      />
      {compact ? (
        <button
          type="submit"
          aria-label="Subscribe"
          className={cn('flex size-12 shrink-0 items-center justify-center', light ? 'bg-gold text-brand-deep' : 'bg-brand text-ivory')}
        >
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      ) : (
        <button type="submit" className={cn('btn shrink-0', light ? 'btn-light' : 'btn-primary')}>
          Subscribe
        </button>
      )}
    </form>
  )
}
