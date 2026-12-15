import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  text: string
  actionLabel?: string
  actionTo?: string
}

export function EmptyState({ icon: Icon, title, text, actionLabel = 'Continue Shopping', actionTo = '/shop' }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-5 py-20 text-center">
      <span className="flex size-20 items-center justify-center rounded-full border border-gold/60 text-brand">
        <Icon size={28} strokeWidth={1.3} aria-hidden="true" />
      </span>
      <h2 className="text-3xl md:text-4xl">{title}</h2>
      <p className="max-w-sm leading-relaxed text-brand-deep/70">{text}</p>
      <Link to={actionTo} className="btn btn-primary mt-2">
        {actionLabel}
      </Link>
    </div>
  )
}
