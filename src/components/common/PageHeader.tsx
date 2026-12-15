import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { Reveal } from '@/components/ui/Reveal'

interface PageHeaderProps {
  title: string
  eyebrow?: string
  description?: string
  crumbs?: { label: string; to?: string }[]
}

export function PageHeader({ title, eyebrow, description, crumbs = [] }: PageHeaderProps) {
  return (
    <section className="border-b border-brand-deep/10 bg-paper">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-5 px-5 py-14 text-center md:px-8 md:py-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-brand-deep/55">
            <li>
              <Link to="/" className="hover:text-brand">
                Home
              </Link>
            </li>
            {crumbs.map((crumb) => (
              <li key={crumb.label} className="flex items-center gap-1.5">
                <ChevronRight size={12} aria-hidden="true" />
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-brand">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-brand-deep">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <Reveal className="flex flex-col items-center gap-4">
          {eyebrow && <p className="eyebrow text-brand">{eyebrow}</p>}
          <h1 className="text-balance text-4xl leading-tight md:text-6xl">{title}</h1>
          {description && <p className="max-w-xl text-pretty leading-relaxed text-brand-deep/70">{description}</p>}
        </Reveal>
      </div>
    </section>
  )
}
