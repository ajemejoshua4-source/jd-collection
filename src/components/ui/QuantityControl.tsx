import { Minus, Plus } from 'lucide-react'
import { cn } from '@/utils'

interface QuantityControlProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  label: string
  className?: string
}

export function QuantityControl({ value, onChange, min = 1, max = 10, label, className }: QuantityControlProps) {
  return (
    <div
      className={cn('inline-flex h-12 items-center border border-brand-deep/20 bg-paper', className)}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="flex size-12 items-center justify-center text-brand-deep transition-colors hover:text-brand disabled:opacity-30"
        aria-label="Decrease quantity"
      >
        <Minus size={16} aria-hidden="true" />
      </button>
      <span className="w-8 text-center text-sm font-medium tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className="flex size-12 items-center justify-center text-brand-deep transition-colors hover:text-brand disabled:opacity-30"
        aria-label="Increase quantity"
      >
        <Plus size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
