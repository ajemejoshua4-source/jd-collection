import type { ReactNode } from 'react'
import { cn } from '@/utils'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'center' | 'left'
  action?: ReactNode
  tone?: 'light' | 'dark'
  as?: 'h1' | 'h2'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  action,
  tone = 'light',
  as: Heading = 'h2',
}: SectionHeadingProps) {
  const dark = tone === 'dark'
  return (
    <Reveal
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'items-start md:flex-row md:items-end md:justify-between',
      )}
    >
      <div className={cn('flex max-w-2xl flex-col gap-4', align === 'center' && 'items-center')}>
        {eyebrow && <p className={cn('eyebrow', dark ? 'text-gold' : 'text-brand')}>{eyebrow}</p>}
        <Heading
          className={cn(
            'text-balance text-4xl leading-[1.05] md:text-5xl lg:text-6xl',
            dark ? 'text-ivory' : 'text-brand-deep',
          )}
        >
          {title}
        </Heading>
        {description && (
          <p className={cn('text-pretty leading-relaxed', dark ? 'text-ivory/75' : 'text-brand-deep/70')}>
            {description}
          </p>
        )}
      </div>
      {action}
    </Reveal>
  )
}
