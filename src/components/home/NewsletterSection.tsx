import { NewsletterForm } from '@/components/common/NewsletterForm'
import { Reveal } from '@/components/ui/Reveal'

export function NewsletterSection() {
  return (
    <section className="border-t border-brand-deep/10 bg-paper">
      <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-5 py-20 text-center md:py-28">
        <p className="eyebrow text-brand">The Inner Circle</p>
        <h2 className="text-balance text-4xl leading-tight md:text-5xl">Stay Beautiful. Stay Inspired.</h2>
        <p className="max-w-md leading-relaxed text-brand-deep/70">
          Join for styling tips, care rituals and first access to new collections. Plus 10% off your first order.
        </p>
        <div className="w-full max-w-lg pt-2">
          <NewsletterForm />
        </div>
        <p className="text-xs text-brand-deep/50">Unsubscribe at any time. We respect your inbox.</p>
      </Reveal>
    </section>
  )
}
